const endpoint = (process.env.APPWRITE_ENDPOINT || "https://sgp.cloud.appwrite.io/v1").replace(/\/$/, "");
const projectId = process.env.APPWRITE_PROJECT_ID || "6b028920001822cc5ab1";
const databaseId = process.env.APPWRITE_DATABASE_ID || "68b723f00006765dc8bd";
const apiKey = process.env.APPWRITE_API_KEY;
const webHosts = (process.env.APPWRITE_WEB_HOSTS || "localhost,127.0.0.1")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

const string = (key, size, required = false, extra = {}) => ({
  key,
  type: "varchar",
  size,
  required,
  ...extra,
});

const integer = (key, min, max, required = false, extra = {}) => ({
  key,
  type: "integer",
  required,
  min,
  max,
  ...extra,
});

const strings = (key, size, required = false, extra = {}) => ({
  key,
  type: "varchar",
  size,
  required,
  array: true,
  ...extra,
});

const tables = [
  {
    id: "userdata",
    name: "User data",
    permissions: ['read("users")', 'create("any")', 'update("users")', 'delete("users")'],
    columns: [
      string("email", 255, true),
      string("number", 32),
      string("name", 128),
      string("role", 32),
      string("avatar", 2048),
    ],
    indexes: [{ key: "idx_email", type: "key", attributes: ["email"] }],
  },
  {
    id: "listings",
    name: "Vehicle listings",
    permissions: ['read("any")', 'create("users")', 'update("users")', 'delete("users")'],
    columns: [
      string("title", 255),
      string("description", 10000),
      integer("price", 0, 100000000),
      integer("year", 1900, 2100),
      integer("kilometers", 0, 10000000),
      string("fuel", 32),
      string("brand", 64),
      string("vehicleType", 32),
      string("category", 32),
      string("engine", 32),
      string("transmission", 32),
      string("color", 32),
      string("vin", 64),
      integer("owners", 0, 10),
      string("registration", 64),
      string("insurance", 64),
      string("city", 64),
      string("sellerName", 128),
      string("sellerLocation", 128),
      strings("images", 2048, true),
      string("featured", 16, false, { default: "" }),
      strings("features", 128),
      string("batteryCapacity", 32),
      string("range", 32),
      string("chargingTime", 32),
      string("batteryWarranty", 64),
    ],
    indexes: [
      { key: "idx_featured", type: "key", attributes: ["featured"] },
      { key: "idx_vehicleType", type: "key", attributes: ["vehicleType"] },
      { key: "idx_category", type: "key", attributes: ["category"] },
    ],
  },
  {
    id: "sellenquiry",
    name: "Sell enquiries",
    permissions: ['read("users")', 'create("any")', 'update("users")', 'delete("users")'],
    columns: [
      string("vehicleType", 32),
      string("name", 128),
      string("email", 255),
      string("phone", 32),
      string("brand", 64),
      string("location", 128),
      string("vnumber", 32),
      string("model", 64),
      string("year", 16),
      string("kilometers", 32),
      string("price", 32),
      string("message", 10000),
      string("imageUrl", 2048),
    ],
    indexes: [{ key: "idx_email", type: "key", attributes: ["email"] }],
  },
];

async function api(method, path, body) {
  const response = await fetch(`${endpoint}${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      "x-appwrite-project": projectId,
      "x-appwrite-key": apiKey,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    const error = new Error(data.message || `${response.status} ${response.statusText}`);
    error.status = response.status;
    error.type = data.type;
    throw error;
  }

  return data;
}

const exists = (error) => error.status === 409 || /already exists/i.test(error.message);

async function ensureDatabase() {
  try {
    await api("GET", `/databases/${databaseId}`);
    console.log(`= database ${databaseId}`);
  } catch (error) {
    if (error.status !== 404) throw error;
    await api("POST", "/tablesdb", { databaseId, name: "secondmart" });
    console.log(`+ database ${databaseId}`);
  }
}

async function ensureTable(table) {
  const path = `/tablesdb/${databaseId}/tables/${table.id}`;
  try {
    await api("GET", path);
    console.log(`= table ${table.id} (already exists)`);
    return;
  } catch (error) {
    if (error.status !== 404) throw error;
  }

  try {
    await api("POST", `/tablesdb/${databaseId}/tables`, {
      tableId: table.id,
      name: table.name,
      permissions: table.permissions,
      rowSecurity: false,
      enabled: true,
      columns: table.columns,
      indexes: table.indexes,
    });
    console.log(`+ table ${table.id} (${table.columns.length} columns, ${table.indexes.length} indexes)`);
  } catch (error) {
    if (!exists(error)) throw error;
    console.log(`= table ${table.id}`);
  }
}

async function verifyLegacyAccess() {
  for (const table of tables) {
    const response = await fetch(`${endpoint}/databases/${databaseId}/collections/${table.id}/documents`, {
      headers: { "x-appwrite-project": projectId },
    });
    if (response.status === 200) {
      console.log(`= app can read ${table.id} through the Databases API`);
    } else if (response.status === 401 || response.status === 403) {
      console.log(`= ${table.id} requires a signed-in user (expected)`);
    } else {
      console.log(`! ${table.id} is not visible through the Databases API (${response.status})`);
    }
  }
}

async function ensurePlatforms() {
  let configured = [];
  try {
    const result = await api("GET", "/project/platforms");
    configured = (result.platforms || []).map((platform) => platform.hostname);
  } catch (error) {
    console.log(`! could not list platforms: ${error.message}`);
  }

  for (const hostname of webHosts) {
    if (configured.includes(hostname)) {
      console.log(`= web platform ${hostname}`);
      continue;
    }
    try {
      await api("POST", "/project/platforms/web", {
        platformId: "unique()",
        name: `Secondmart web (${hostname})`,
        hostname,
      });
      console.log(`+ web platform ${hostname}`);
    } catch (error) {
      if (exists(error) || /Additional platforms not allowed/i.test(error.message)) {
        console.log(`= web platform ${hostname} (plan limit reached)`);
      } else {
        throw error;
      }
    }
  }
}

async function enableAuthMethods() {
  try {
    await api("PATCH", "/project/auth-methods/email-password", { enabled: true });
    console.log("+ auth method email-password enabled");
  } catch (error) {
    console.log(`! could not set email-password auth method: ${error.message}`);
  }
}

async function main() {
  if (!apiKey) {
    console.error("APPWRITE_API_KEY is required. Create a server API key with these scopes:");
    console.error("databases.read, databases.write, tables.read, tables.write, columns.write, indexes.write, rows.write, platforms.write, project.write");
    process.exit(1);
  }

  console.log(`Project: ${projectId}`);
  console.log(`Database: ${databaseId}`);
  console.log(`Endpoint: ${endpoint}`);

  await ensureDatabase();
  for (const table of tables) {
    await ensureTable(table);
  }
  await verifyLegacyAccess();

  console.log("\n[auth]");
  await ensurePlatforms();
  await enableAuthMethods();

  console.log("\nManual steps in the Appwrite console:");
  console.log("1. Auth > Settings > Password recovery URL: add http://localhost:3000/Reset-password");
  console.log("2. Settings > Mail: configure SMTP so recovery emails can be delivered");
  console.log("3. Create the /Reset-password page (the recovery link currently points to a missing route)");
  console.log("4. Add the deployed domain as a Web platform if APPWRITE_WEB_HOSTS was not set");
  console.log("5. Images are uploaded to Cloudinary, not Appwrite Storage, so no bucket is required");
}

main().catch((error) => {
  console.error(`\nFailed: ${error.message}`);
  if (error.type === "general_unauthorized_scope") {
    console.error("The API key is missing a required scope. See the scope list printed with APPWRITE_API_KEY.");
  }
  process.exit(1);
});

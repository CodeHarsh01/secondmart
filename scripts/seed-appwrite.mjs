const endpoint = (process.env.APPWRITE_ENDPOINT || "https://sgp.cloud.appwrite.io/v1").replace(/\/$/, "");
const projectId = process.env.APPWRITE_PROJECT_ID || "6b028920001822cc5ab1";
const databaseId = process.env.APPWRITE_DATABASE_ID || "68b723f00006765dc8bd";
const apiKey = process.env.APPWRITE_API_KEY;

const image = (label, color = "1e3a8a") =>
  `https://placehold.co/1200x800/${color}/ffffff?text=${encodeURIComponent(label)}`;

const listings = [
  {
    rowId: "sample-listing-01",
    data: {
      title: "Honda Activa 6G",
      description: "Single owner, serviced on time, excellent mileage. Perfect for daily city commuting.",
      price: 78000,
      year: 2023,
      kilometers: 12000,
      fuel: "Petrol",
      brand: "Honda",
      vehicleType: "Bike",
      category: "Commuter",
      engine: "110",
      transmission: "Automatic",
      color: "Grey",
      vin: "MAEJG11012340001",
      owners: 1,
      registration: "MH12AB1234",
      insurance: "Valid till Jun 2027",
      city: "Pune",
      sellerName: "Rahul Sharma",
      sellerLocation: "Pune",
      images: [image("Honda Activa 6G"), image("Activa Side View", "0f766e")],
      featured: "true",
      features: ["Self start", "Alloy wheels", "Service history"],
    },
  },
  {
    rowId: "sample-listing-02",
    data: {
      title: "Royal Enfield Classic 350",
      description: "Well maintained cruiser with original paint and complete service records.",
      price: 185000,
      year: 2022,
      kilometers: 18000,
      fuel: "Petrol",
      brand: "Royal Enfield",
      vehicleType: "Bike",
      category: "Cruiser",
      engine: "350",
      transmission: "Manual",
      color: "Red",
      vin: "MEHCLA35022000112",
      owners: 1,
      registration: "MH02CD5678",
      insurance: "Valid till Dec 2026",
      city: "Mumbai",
      sellerName: "Arjun Mehta",
      sellerLocation: "Mumbai",
      images: [image("Classic 350"), image("Classic Rear", "7f1d1d")],
      featured: "true",
      features: ["ABS", "Original paint", "Touring seat"],
    },
  },
  {
    rowId: "sample-listing-03",
    data: {
      title: "Tata Nexon EV Max",
      description: "Top variant electric SUV with fast charging and full battery warranty.",
      price: 1250000,
      year: 2024,
      kilometers: 8000,
      fuel: "Electric",
      brand: "Tata",
      vehicleType: "EV",
      category: "SUV",
      engine: "30",
      transmission: "Automatic",
      color: "White",
      vin: "MATNEVMAX24000031",
      owners: 1,
      registration: "KA03EF9012",
      insurance: "Valid till Mar 2027",
      city: "Bangalore",
      sellerName: "Priya Nair",
      sellerLocation: "Bangalore",
      images: [image("Nexon EV Max", "065f46"), image("Nexon Interior", "1e40af")],
      featured: "true",
      features: ["Fast charging", "Sunroof", "Reverse camera"],
      batteryCapacity: "30 kWh",
      range: "312",
      chargingTime: "4.3",
      batteryWarranty: "8 years",
    },
  },
  {
    rowId: "sample-listing-04",
    data: {
      title: "Maruti Swift VXi",
      description: "Family hatchback in good condition with low running and clean interior.",
      price: 640000,
      year: 2021,
      kilometers: 45000,
      fuel: "Petrol",
      brand: "Maruti",
      vehicleType: "Car",
      category: "Hatchback",
      engine: "1200",
      transmission: "Manual",
      color: "Silver",
      vin: "MAKZC12001210045",
      owners: 2,
      registration: "DL04GH3456",
      insurance: "Valid till Aug 2026",
      city: "Delhi",
      sellerName: "Vikram Sethi",
      sellerLocation: "Delhi",
      images: [image("Maruti Swift"), image("Swift Interior", "374151")],
      featured: "",
      features: ["AC", "Power windows", "Bluetooth"],
    },
  },
  {
    rowId: "sample-listing-05",
    data: {
      title: "Hyundai Creta SX",
      description: "Feature loaded SUV, single owner, non-accidental with full service history.",
      price: 1420000,
      year: 2023,
      kilometers: 22000,
      fuel: "Diesel",
      brand: "Hyundai",
      vehicleType: "Car",
      category: "SUV",
      engine: "1500",
      transmission: "Automatic",
      color: "Black",
      vin: "MAHYCRETA23000789",
      owners: 1,
      registration: "TS09JK7890",
      insurance: "Valid till Nov 2026",
      city: "Hyderabad",
      sellerName: "Sandeep Reddy",
      sellerLocation: "Hyderabad",
      images: [image("Hyundai Creta", "1f2937"), image("Creta Dashboard", "0f766e")],
      featured: "",
      features: ["Sunroof", "Leather seats", "Cruise control"],
    },
  },
  {
    rowId: "sample-listing-06",
    data: {
      title: "Yamaha YZF-R15 V4",
      description: "Sport bike in excellent condition, always garage kept with racing kit.",
      price: 155000,
      year: 2023,
      kilometers: 9000,
      fuel: "Petrol",
      brand: "Yamaha",
      vehicleType: "Bike",
      category: "Sports",
      engine: "155",
      transmission: "Manual",
      color: "Blue",
      vin: "MDGYZR1523000019",
      owners: 1,
      registration: "UP16LM2345",
      insurance: "Valid till Feb 2027",
      city: "Noida",
      sellerName: "Karan Singh",
      sellerLocation: "Noida",
      images: [image("Yamaha R15", "1d4ed8"), image("R15 Front", "111827")],
      featured: "",
      features: ["ABS", "Slipper clutch", "LED headlight"],
    },
  },
];

const enquiries = [
  {
    rowId: "sample-enquiry-01",
    data: {
      vehicleType: "Bike",
      name: "Demo Seller",
      email: "demo@secondmart.test",
      phone: "9876543210",
      brand: "Bajaj",
      location: "Pune",
      vnumber: "MH12DE5678",
      model: "Pulsar 150",
      year: "2020",
      kilometers: "32000",
      price: "55000",
      message: "Single owner, well maintained, looking for a quick sale.",
      imageUrl: image("Bajaj Pulsar 150", "b91c1c"),
    },
  },
];

const demoEmail = "demo@secondmart.test";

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
    throw error;
  }

  return data;
}

async function seedRows(tableId, rows) {
  for (const row of rows) {
    try {
      await api("POST", `/tablesdb/${databaseId}/tables/${tableId}/rows`, row);
      console.log(`+ ${tableId}/${row.rowId}`);
    } catch (error) {
      if (error.status === 409) {
        console.log(`= ${tableId}/${row.rowId} already exists`);
      } else {
        console.log(`! ${tableId}/${row.rowId}: ${error.message}`);
      }
    }
  }
}

async function seedDemoAccount() {
  try {
    await api("POST", "/users", {
      userId: "sample-demo-user",
      email: demoEmail,
      password: "Demo@12345",
      name: "Demo User",
      emailVerification: true,
    });
    console.log("+ auth user demo@secondmart.test / Demo@12345");
  } catch (error) {
    if (error.status === 409) {
      console.log("= auth user demo@secondmart.test already exists");
    } else {
      console.log(`! auth user not created: ${error.message}`);
    }
  }

  await seedRows("userdata", [
    {
      rowId: "sample-userdata-01",
      data: {
        email: demoEmail,
        number: "9876543210",
        name: "Demo User",
        role: "user",
      },
    },
  ]);
}

async function verifyFeatured() {
  const query = encodeURIComponent(JSON.stringify({ method: "equal", attribute: "featured", values: ["true"] }));
  const response = await fetch(`${endpoint}/databases/${databaseId}/collections/listings/documents?queries[]=${query}`, {
    headers: { "x-appwrite-project": projectId },
  });
  const result = await response.json();
  console.log(`featured listings visible to the app: ${result.total ?? `HTTP ${response.status}`}`);
}

async function verifyDemoLogin() {
  const response = await fetch(`${endpoint}/account/sessions/email`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-appwrite-project": projectId },
    body: JSON.stringify({ email: demoEmail, password: "Demo@12345" }),
  });
  console.log(`demo login: ${response.status === 201 ? "ok" : `HTTP ${response.status}`}`);
}

async function main() {
  if (!apiKey) {
    console.error("APPWRITE_API_KEY is required");
    process.exit(1);
  }

  console.log(`Seeding project ${projectId}, database ${databaseId}`);
  await seedRows("listings", listings);
  await seedRows("sellenquiry", enquiries);
  await seedDemoAccount();

  const response = await fetch(`${endpoint}/databases/${databaseId}/collections/listings/documents`, {
    headers: { "x-appwrite-project": projectId },
  });
  const result = await response.json();
  console.log(`\nlistings visible to the app: ${result.total ?? "unknown"}`);
  await verifyFeatured();
  await verifyDemoLogin();
}

main().catch((error) => {
  console.error(`\nFailed: ${error.message}`);
  process.exit(1);
});

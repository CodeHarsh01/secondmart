import { Client, Databases, Storage, Account } from "appwrite";

const client = new Client();

client
    .setEndpoint("https://sgp.cloud.appwrite.io/v1") 
    .setProject("6b028920001822cc5ab1"); 

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

export default client;

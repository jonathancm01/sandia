import { Account, Client, Databases, Storage, TablesDB } from "appwrite";

const APPWRITE_CONFIG = {
  endpoint: "https://nyc.cloud.appwrite.io/v1",
  projectId: "6a2cc395000edb27f431",
  projectName: "Blogject",
  databaseId: "6a2cc59900186bb8b6a4",
  tableId: "drawings",
  userTableId: "usuario",
  bucketId: "6a2cc6e50032d5a4dec7",
};

const client = new Client()
  .setEndpoint(APPWRITE_CONFIG.endpoint)
  .setProject(APPWRITE_CONFIG.projectId);

const account = new Account(client);
const databases = new Databases(client);
const storage = new Storage(client);
const tablesDB = new TablesDB(client);

export { APPWRITE_CONFIG, account, client, databases, storage, tablesDB };

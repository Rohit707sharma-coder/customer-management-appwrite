import { Client, Databases, ID } from "appwrite";

export const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject("69512c7c0028bb0206c3");

export const databases = new Databases(client);
export { ID };

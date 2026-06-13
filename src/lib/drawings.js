import { ID, Permission, Query, Role } from "appwrite";
import { APPWRITE_CONFIG, account, storage, tablesDB } from "./appwrite";

const { databaseId, tableId, bucketId } = APPWRITE_CONFIG;

function getPublicOwnerPermissions(ownerId) {
  if (!ownerId) {
    return [Permission.read(Role.any())];
  }

  return [
    Permission.read(Role.any()),
    Permission.update(Role.user(ownerId)),
    Permission.delete(Role.user(ownerId)),
  ];
}

export function getDrawingImageUrl(fileId) {
  if (!fileId) return "";

  return storage.getFileView({
    bucketId,
    fileId,
  });
}

export function mapDrawingRow(row) {
  return {
    id: row.$id,
    title: row.title,
    description: row.description,
    accent: row.accent || "#00f2ff",
    publishedAt: row.publishedAt || row.$createdAt,
    imageUrl: getDrawingImageUrl(row.fileId),
    source: "appwrite",
  };
}

export async function listDrawings() {
  const result = await tablesDB.listRows({
    databaseId,
    tableId,
    queries: [Query.orderDesc("publishedAt"), Query.limit(50)],
  });

  return result.rows.map(mapDrawingRow);
}

export async function createDrawing({ title, description, accent, file }) {
  const owner = await account.get().catch(() => null);
  const permissions = getPublicOwnerPermissions(owner?.$id);

  const uploadedFile = await storage.createFile({
    bucketId,
    fileId: ID.unique(),
    file,
    permissions,
  });

  let row;

  try {
    row = await tablesDB.createRow({
      databaseId,
      tableId,
      rowId: ID.unique(),
      data: {
        title,
        description,
        accent,
        fileId: uploadedFile.$id,
        publishedAt: new Date().toISOString(),
      },
      permissions,
    });
  } catch (error) {
    await storage
      .deleteFile({ bucketId, fileId: uploadedFile.$id })
      .catch(() => {});
    throw error;
  }

  return mapDrawingRow(row);
}

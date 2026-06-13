import bcrypt from "bcryptjs";

const endpoint = (
  process.env.APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1"
).replace(/\/$/, "");
const projectId = process.env.APPWRITE_PROJECT_ID || "6a2cc395000edb27f431";
const databaseId = process.env.APPWRITE_DATABASE_ID || "6a2cc59900186bb8b6a4";
const tableId = process.env.APPWRITE_USER_TABLE_ID || "usuario";
const apiKey = process.env.APPWRITE_API_KEY;
const usuario =
  process.env.ADMIN_USER || process.env.VITE_ADMIN_USER || "admin";
const password = process.env.ADMIN_PASSWORD;
const rowId = process.env.ADMIN_ROW_ID || usuario.trim();

if (!apiKey) {
  console.error(
    "Falta APPWRITE_API_KEY con permiso rows.write en la tabla usuario.",
  );
  process.exit(1);
}

if (!password || password.length < 8) {
  console.error("Falta ADMIN_PASSWORD de al menos 8 caracteres.");
  process.exit(1);
}

const passwordhash = await bcrypt.hash(password, 12);

const response = await fetch(
  `${endpoint}/tablesdb/${databaseId}/tables/${tableId}/rows`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Appwrite-Key": apiKey,
      "X-Appwrite-Project": projectId,
    },
    body: JSON.stringify({
      rowId,
      data: {
        usuario: usuario.trim(),
        passwordhash,
      },
      permissions: ['read("users")'],
    }),
  },
);

const payload = await response.json().catch(() => ({}));

if (response.status === 409) {
  console.log(`El usuario admin ya existe en la tabla ${tableId}: ${usuario}`);
  process.exit(0);
}

if (!response.ok) {
  console.error(
    payload?.message ||
      `No se pudo crear el usuario admin (${response.status}).`,
  );
  process.exit(1);
}

console.log(`Usuario admin listo en ${tableId}: ${payload.usuario || usuario}`);

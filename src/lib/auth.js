import bcrypt from "bcryptjs";
import { Query } from "appwrite";
import { APPWRITE_CONFIG, account, tablesDB } from "./appwrite";

const ADMIN_STORAGE_KEY = "sandia-admin-session";

const DEFAULT_ADMIN_USER = "admin";

export const ADMIN_AUTH_CONFIG = {
  username: (import.meta.env.VITE_ADMIN_USER || DEFAULT_ADMIN_USER).trim(),
};

function normalizeUsername(value) {
  return value.trim();
}

function getStoredAdmin() {
  try {
    const stored = sessionStorage.getItem(ADMIN_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function setStoredAdmin(user) {
  sessionStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(user));
}

function clearStoredAdmin() {
  sessionStorage.removeItem(ADMIN_STORAGE_KEY);
}

async function ensureAppwriteSession() {
  try {
    return await account.get();
  } catch {
    try {
      await account.createAnonymousSession();
      return account.get();
    } catch {
      return null;
    }
  }
}

async function hashSha256(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyPassword(password, passwordhash) {
  const hash = passwordhash?.trim();

  if (!hash) return false;

  if (
    hash.startsWith("$2a$") ||
    hash.startsWith("$2b$") ||
    hash.startsWith("$2y$")
  ) {
    const bcryptHash = hash.startsWith("$2y$")
      ? hash.replace("$2y$", "$2a$")
      : hash;
    return bcrypt.compare(password, bcryptHash);
  }

  if (/^[a-f0-9]{64}$/i.test(hash)) {
    return hashSha256(password).then(
      (candidate) => candidate === hash.toLowerCase(),
    );
  }

  throw new Error("El formato de passwordhash no esta soportado.");
}

export async function logoutAdmin() {
  clearStoredAdmin();

  try {
    await account.deleteSession({ sessionId: "current" });
  } catch (error) {
    if (error?.code !== 401) throw error;
  }
}

function getLoginError(error) {
  if (error?.code === 401) {
    return new Error(
      "La tabla usuario no permite lectura desde el cliente. Dale permiso Read a users/any o mueve este login a una Appwrite Function.",
    );
  }

  if (error?.message === "Failed to fetch") {
    return new Error(
      "No se pudo conectar con Appwrite para validar el usuario.",
    );
  }

  return error;
}

export async function getAdminSession() {
  const storedAdmin = getStoredAdmin();
  if (!storedAdmin?.usuario) return null;

  try {
    await ensureAppwriteSession();
    return storedAdmin;
  } catch {
    clearStoredAdmin();
    return null;
  }
}

export async function loginAdmin({ usuario, password }) {
  const username = normalizeUsername(usuario);

  if (!username || !password) {
    throw new Error("Escribe usuario y contrasena.");
  }

  await ensureAppwriteSession();

  let result;

  try {
    result = await tablesDB.listRows({
      databaseId: APPWRITE_CONFIG.databaseId,
      tableId: APPWRITE_CONFIG.userTableId,
      queries: [Query.equal("usuario", username), Query.limit(1)],
    });
  } catch (error) {
    throw getLoginError(error);
  }

  const userRow = result.rows[0];

  if (!userRow) {
    throw new Error("Usuario o contrasena incorrectos.");
  }

  const isValid = await verifyPassword(password, userRow.passwordhash);

  if (!isValid) {
    throw new Error("Usuario o contrasena incorrectos.");
  }

  const adminUser = {
    id: userRow.$id,
    usuario: userRow.usuario,
  };

  setStoredAdmin(adminUser);
  return adminUser;
}

import { randomBytes, randomInt } from "crypto";
import bcrypt from "bcryptjs";
import { stripDangerousKeys } from "./fileRateLimit";
import { dataPath, readData, writeData, withLock } from "./store";

const FILE = dataPath("users.json");

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  role: "student";
  createdAt: string;
  applicationId?: string;
  emailVerified?: boolean;
}

export async function getUsers(): Promise<User[]> {
  try {
    const data = await readData(FILE);
    return stripDangerousKeys(JSON.parse(data)) as User[];
  } catch {
    return [];
  }
}

async function saveUsers(users: User[]) {
  await writeData(FILE, users);
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const users = await getUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export async function getUserById(id: string): Promise<User | null> {
  const users = await getUsers();
  return users.find((u) => u.id === id) ?? null;
}

export async function createUser(params: {
  email: string;
  password: string;
  name: string;
  applicationId?: string;
}): Promise<User> {
  return withLock(FILE, async () => {
    const users = await getUsers();
    const existing = users.find(
      (u) => u.email.toLowerCase() === params.email.toLowerCase()
    );
    if (existing) throw new Error("User with this email already exists");

    const maxId = users.reduce((m, u) => Math.max(m, parseInt(u.id) || 0), 0);
    const passwordHash = await bcrypt.hash(params.password, 12);

    const user: User = {
      id: String(maxId + 1),
      email: params.email.toLowerCase(),
      passwordHash,
      name: params.name,
      role: "student",
      createdAt: new Date().toISOString(),
      applicationId: params.applicationId,
    };

    users.push(user);
    await saveUsers(users);
    return user;
  });
}

/** Patch one user under the file lock. Returns false when the user does not exist. */
export async function updateUser(
  match: { id: string } | { email: string },
  patch: Partial<Pick<User, "passwordHash" | "emailVerified">>
): Promise<boolean> {
  return withLock(FILE, async () => {
    const users = await getUsers();
    const user = users.find((u) =>
      "id" in match ? u.id === match.id : u.email.toLowerCase() === match.email.toLowerCase()
    );
    if (!user) return false;
    Object.assign(user, patch);
    await saveUsers(users);
    return true;
  });
}

export async function verifyPassword(user: User, password: string): Promise<boolean> {
  return bcrypt.compare(password, user.passwordHash);
}

/** Generate a random readable password like "Drone#k3Xa9_Qz" */
export function generatePassword(): string {
  const words = ["Drone", "Pilot", "Solar", "Relay", "Chase"];
  const word = words[randomInt(words.length)];
  return `${word}#${randomBytes(6).toString("base64url")}`;
}

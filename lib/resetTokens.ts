import crypto from 'crypto';
import { dataPath, readData, writeData, withLock } from "./store";

const FILE = dataPath('reset-tokens.json');
const TTL_MS = 60 * 60 * 1000; // 1 hour

interface ResetToken {
  token: string;
  email: string;
  expiresAt: string;
}

async function getTokens(): Promise<ResetToken[]> {
  try {
    const data = await readData(FILE);
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveTokens(tokens: ResetToken[]) {
  await writeData(FILE, tokens);
}

export async function createResetToken(email: string): Promise<string> {
  return withLock(FILE, async () => {
    const tokens = await getTokens();
    // Remove existing tokens for this email
    const filtered = tokens.filter(t => t.email.toLowerCase() !== email.toLowerCase());
    const token = crypto.randomBytes(32).toString('hex');
    filtered.push({ token, email: email.toLowerCase(), expiresAt: new Date(Date.now() + TTL_MS).toISOString() });
    await saveTokens(filtered);
    return token;
  });
}

export async function verifyResetToken(token: string): Promise<string | null> {
  return withLock(FILE, async () => {
    const tokens = await getTokens();
    const entry = tokens.find(t => t.token === token);
    if (!entry) return null;
    if (new Date(entry.expiresAt) < new Date()) {
      // Expired — clean up
      await saveTokens(tokens.filter(t => t.token !== token));
      return null;
    }
    return entry.email;
  });
}

export async function deleteResetToken(token: string) {
  return withLock(FILE, async () => {
    const tokens = await getTokens();
    await saveTokens(tokens.filter(t => t.token !== token));
  });
}

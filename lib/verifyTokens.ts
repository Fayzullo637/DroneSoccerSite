import crypto from 'crypto';
import { dataPath, readData, writeData, withLock } from "./store";

const FILE = dataPath('verify-tokens.json');

interface VerifyToken {
  token: string;
  email: string;
  createdAt: string;
}

async function getTokens(): Promise<VerifyToken[]> {
  try {
    return JSON.parse(await readData(FILE));
  } catch {
    return [];
  }
}

async function saveTokens(tokens: VerifyToken[]) {
  await writeData(FILE, tokens);
}

export async function createVerifyToken(email: string): Promise<string> {
  return withLock(FILE, async () => {
    const tokens = await getTokens();
    const filtered = tokens.filter(t => t.email.toLowerCase() !== email.toLowerCase());
    const token = crypto.randomBytes(32).toString('hex');
    filtered.push({ token, email: email.toLowerCase(), createdAt: new Date().toISOString() });
    await saveTokens(filtered);
    return token;
  });
}

export async function consumeVerifyToken(token: string): Promise<string | null> {
  return withLock(FILE, async () => {
    const tokens = await getTokens();
    const entry = tokens.find(t => t.token === token);
    if (!entry) return null;
    await saveTokens(tokens.filter(t => t.token !== token));
    return entry.email;
  });
}

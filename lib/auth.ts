import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET as string | undefined;

export interface JwtPayload { userId: string; role?: 'user' | 'admin'; }

export function signJwt(payload: JwtPayload, expiresIn = '7d') {
  if (!JWT_SECRET) throw new Error('JWT secret not configured');
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyJwt(token: string): JwtPayload {
  if (!JWT_SECRET) throw new Error('JWT secret not configured');
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
}

export function getUserFromRequest(req: Request): JwtPayload {
  const hdr = req.headers.get('authorization') || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : '';
  if (!token) throw new Error('Unauthorized');
  try { return verifyJwt(token); } catch { throw new Error('Unauthorized'); }
}

export type Role = "user" | "admin";
const KEY = "role";

export function getRole(): Role | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(KEY);
  return v === "user" || v === "admin" ? v : null;
}

export function setRole(role: Role) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, role);
  window.dispatchEvent(new StorageEvent("storage", { key: KEY, newValue: role } as any));
}

export function clearRole() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new StorageEvent("storage", { key: KEY, newValue: null } as any));
}



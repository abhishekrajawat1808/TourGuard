import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET as string | undefined;

export interface AuthPayload { userId: string; role?: 'user' | 'admin'; }

export function signToken(payload: AuthPayload, expiresIn = '7d') {
  if (!JWT_SECRET) throw new Error('JWT secret not configured');
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyAuth(req: Request): AuthPayload | null {
  if (!JWT_SECRET) throw new Error('JWT secret not configured');
  const hdr = req.headers.get('authorization') || '';
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
  if (!token) return null;
  try { return jwt.verify(token, JWT_SECRET) as AuthPayload; } catch { return null; }
}

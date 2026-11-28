import jwt, { SignOptions } from 'jsonwebtoken';

export function generateToken(userId: string): string {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error('JWT_SECRET no está definida');
    }

    const expiresIn = (
        process.env.JWT_EXPIRES_IN || '24h'
    ) as SignOptions['expiresIn'];

    return jwt.sign(
        { userId },
        secret,
        { expiresIn }
    );
}
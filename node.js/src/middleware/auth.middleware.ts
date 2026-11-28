import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
    userId?: string;
}

export function authenticate(
    req: AuthRequest,
    res: Response,
    next: NextFunction
): void {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            message: 'Token de autenticación no proporcionado'
        });
        return;
    }

    const token = authHeader.substring(7);
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        res.status(500).json({
            message: 'Error de configuración del servidor'
        });
        return;
    }

    try {
        const decoded = jwt.verify(token, secret, {
            algorithms: ['HS256']
        });

        if (
            typeof decoded === 'string' ||
            typeof decoded.userId !== 'string'
        ) {
            res.status(401).json({
                message: 'Token no válido'
            });
            return;
        }

        req.userId = decoded.userId;

    } catch {
        res.status(401).json({
            message: 'Token inválido o expirado'
        });
        return;
    }

    next();
}
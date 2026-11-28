import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import { generateToken } from '../utils/jwt';
import { AuthRequest } from '../middleware/auth.middleware';

// REGISTRO DE USUARIOS
export async function register(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const { name, email, password } = req.body ?? {};

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            res.status(400).json({
                message: 'Todos los campos son obligatorios'
            });
            return;
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            res.status(400).json({
                message: 'El correo electrónico no es válido'
            });
            return;
        }

        if (
            password.length < 8 ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {
            res.status(400).json({
                message: 'La contraseña debe tener al menos 8 caracteres y un máximo de 72 bytes'
            });
            return;
        }

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            res.status(409).json({
                message: 'El correo electrónico ya está registrado'
            });
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        const token = generateToken(user._id.toString());

        res.status(201).json({
            message: 'Usuario registrado correctamente',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        if (
            typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === 11000
        ) {
            res.status(409).json({
                message: 'El correo electrónico ya está registrado'
            });
            return;
        }

        console.error('Error en el registro:', error);

        res.status(500).json({
            message: 'Error interno del servidor'
        });
    }
}

// INICIO DE SESIÓN
export async function login(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const { email, password } = req.body ?? {};

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {
            res.status(400).json({
                message: 'Correo o contraseña no válidos'
            });
            return;
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user) {
            res.status(401).json({
                message: 'Credenciales incorrectas'
            });
            return;
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            res.status(401).json({
                message: 'Credenciales incorrectas'
            });
            return;
        }

        const token = generateToken(user._id.toString());

        res.status(200).json({
            message: 'Sesión iniciada correctamente',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Error en el inicio de sesión:', error);

        res.status(500).json({
            message: 'Error interno del servidor'
        });
    }
}

// PERFIL DEL USUARIO
export async function getProfile(
    req: AuthRequest,
    res: Response
): Promise<void> {
    try {
        if (!req.userId) {
            res.status(401).json({
                message: 'Usuario no autenticado'
            });
            return;
        }

        const user = await User.findById(req.userId);

        if (!user) {
            res.status(404).json({
                message: 'Usuario no encontrado'
            });
            return;
        }

        res.status(200).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        });

    } catch (error) {
        console.error('Error al obtener el perfil:', error);

        res.status(500).json({
            message: 'Error interno del servidor'
        });
    }
}
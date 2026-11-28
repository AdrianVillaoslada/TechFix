import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes';

const app = express();

// Configuración de CORS
app.use(cors({
    origin: 'http://localhost:4200'
}));

// Permitir peticiones JSON
app.use(express.json());

// Comprobación del servidor
app.get('/api/health', (req, res) => {
    res.json({
        message: 'API de TechFix funcionando correctamente'
    });
});

// Rutas de autenticación
app.use('/api/auth', authRoutes);

export default app;
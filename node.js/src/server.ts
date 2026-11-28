import 'dotenv/config';
import app from './app';
import { connectDB } from './config/database';

const PORT = Number(process.env.PORT) || 3000;

async function startServer(): Promise<void> {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
}

startServer();
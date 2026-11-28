import mongoose, { Schema } from 'mongoose';

const repairSchema = new Schema(
    {
        device: {
            type: Schema.Types.ObjectId,
            ref: 'Device',
            required: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        diagnosis: {
            type: String,
            trim: true
        },
        status: {
            type: String,
            enum: [
                'Pendiente',
                'En diagnóstico',
                'En reparación',
                'Finalizada',
                'Entregada'
            ],
            default: 'Pendiente',
            required: true
        },
        price: {
            type: Number,
            default: 0,
            min: 0
        },
        notes: {
            type: String,
            trim: true
        },
        completedAt: {
            type: Date
        },
        deliveredAt: {
            type: Date
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model('Repair', repairSchema);
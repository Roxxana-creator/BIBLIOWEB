// backend/src/config/db.js
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log("🔍 Leyendo MONGODB_URI:", process.env.MONGODB_URI);

    if (!process.env.MONGODB_URI) {
      console.warn("⚠ MONGODB_URI no está definida. Continuando sin base de datos...");
      return;
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("🎉 Conectado a MongoDB exitosamente!");
  } catch (error) {
    console.error("⚠ No se pudo conectar a MongoDB (modo DEMO). Detalle:", error.message);
    console.warn("La API seguirá funcionando, pero las operaciones con base de datos pueden fallar.");
  }
};


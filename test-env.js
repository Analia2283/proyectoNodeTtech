import 'dotenv/config';

console.log("--- Probando carga de .env ---");
console.log("Tu clave secreta es:", process.env.JWT_SECRET);

if (process.env.JWT_SECRET) {
    console.log("✅ ÉXITO: El servidor detectó la clave correctamente.");
} else {
    console.log("❌ ERROR: No se encontró la variable JWT_SECRET.");
}
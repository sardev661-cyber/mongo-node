import express from "express";
import { fileURLToPath } from "url";
import path from "path";
import connectDB from "./src/db/database.js";
import dotenv from "dotenv";

dotenv.config(); // Carga las variables desde .env
 
// Rutas
import homeRoutes from "./src/routes/home.routes.js";
import postRoutes from "./src/routes/post.routes.js";
 
const app = express();

// Configuración para usar __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
 
// Configuración del motor de plantillas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));
 
// Middlewares
app.use(express.urlencoded({ extended: true })); // Para leer datos de formularios
app.use(express.json()); // Para leer JSON
app.use(express.static(path.join(__dirname, "src", "public"))); // Archivos estáticos (css, js, imgs)
 
// Uso de rutas
app.use("/", homeRoutes);
app.use("/posts", postRoutes);
 
// Conexión a la base de datos
connectDB(); 
 
const PORT = process.env.PORT || 3000;
 
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
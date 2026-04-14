import express from "express";
import 'dotenv/config.js';
import { fileURLToPath } from "url";
import path from "path";
import cors from "cors";

// ✅ FIXED: correct path to errorHandler
import errorHandler from "./Auth_System/middleware/errorHandler.js";

// ✅ FIXED: correct paths to routes
import productRoutes from "./Auth_System/routers/ProductRoutes.js";
import categoryRouters from "./Auth_System/routers/CategoryRoutes.js";
import userRoutes from "./Auth_System/routers/UserRoutes.js";
import cartRouter from "./Auth_System/routers/CartRoutes.js";
import orderRouter from "./Auth_System/routers/OrderRoutes.js";

// Initialize app
const app = express();

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CORS config
const corsOptions = {
    origin: process.env.ORIGIN || "*"
};

// Middlewares
app.use(express.json());
app.use(cors(corsOptions));

// Logger middleware
app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});

// Routes
app.use('/product', productRoutes);
app.use('/category', categoryRouters);
app.use('/user', userRoutes);
app.use('/cart', cartRouter);
app.use('/order', orderRouter);

// Static folder
app.use('/product/thumbnails', express.static(path.join(__dirname, "thumbnails")));

// Default route
app.get('/', (req, res) => {
    res.send('AIS Integrated System is running...');
});

// Global error handler (MUST be after routes)
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'No such endpoint exists'
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}...`);
});
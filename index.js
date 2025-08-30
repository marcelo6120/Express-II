require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));


const mainRouter = require("./src/routes/main.routes");
const productosRouter = require("./src/routes/productos.routes");

app.use("/", mainRouter);
app.use("/productos", productosRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
 
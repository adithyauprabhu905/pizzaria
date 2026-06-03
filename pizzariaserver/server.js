const express = require("express");

const cors = require("cors");

const connectDB = require("./config/db");

const pizzaRoutes = require("./routes/pizzaRoutes");

const ingredientRoutes = require("./routes/ingredientRoutes");

const cartRoutes = require("./routes/cartRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

const PORT = 3000;

connectDB();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.send("Pizzaria Backend Running");

});

app.use("/api/pizzas", pizzaRoutes);

app.use("/api/ingredients", ingredientRoutes);

app.use("/api/cart", cartRoutes);
app.use(  "/users", userRoutes);


app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
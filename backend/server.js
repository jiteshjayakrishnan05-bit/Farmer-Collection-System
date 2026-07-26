const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const collectionRoutes = require("./routes/collectionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Backend Updated!");
});

// Collection Routes
app.use("/api/collections", collectionRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
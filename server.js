const express = require("express");

const app = express();
const PORT = 3000;

const postRoutes = require("./routes/postRoutes");

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Blog REST API");
});

app.use("/", postRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
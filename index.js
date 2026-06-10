const express = require('express');
const app = express();

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    res.json({ message: "hello word" });
});

app.listen(PORT, () => {
    console.log(`server is running on port http://localhost:${PORT}`);
});
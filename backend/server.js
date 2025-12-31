
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/cars", (req, res) => {
  res.json([
    { name: "BMW M4", price: "₹85 Lakhs" },
    { name: "Audi R8", price: "₹2.3 Crore" },
    { name: "Tesla Model S", price: "₹1.5 Crore" }
  ]);
});

app.listen(5000, () => console.log("Backend running on port 5000"));

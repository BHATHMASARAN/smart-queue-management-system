const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const queueRoutes = require("./routes/queue");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/queueDB")
.then(()=> console.log("MongoDB Connected"))
.catch(err=> console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/queue", queueRoutes);

app.listen(5000, ()=>{
console.log("Server running on port 5000");
});
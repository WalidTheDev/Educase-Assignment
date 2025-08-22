const express = require("express");
const dotenv = require("dotenv");
const SchoolRoute = require("./router/schoolRoutes")

dotenv.config();
const app = express()
app.use(express.json());   

app.get("/" , (req,res)=>{
    return res.send("working");
})
app.use('' , SchoolRoute)

const PORT = process.env.PORT || 5000;
app.listen(PORT, (req,res)=>{
    console.log(`Server running at http://localhost:${PORT}`)
})
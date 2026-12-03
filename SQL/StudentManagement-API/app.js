const express = require("express");
const app =express();

//Middleware
app.use(express.json());

//Test route
app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Welcome to Student Management API"
    })
});
module.exports =app;
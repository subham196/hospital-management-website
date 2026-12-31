  
import express from "express";

const app=express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("server is running");



})
// app.post("./login",async(req,res)=>{

//     const{id,password}=res.body;
//     const result=await 

// })








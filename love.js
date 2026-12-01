import express from "express";
import mongoose from "mongoose";
import userRouter from "./routers/userRouter.js" 
import dns from "node:dns";
dns.setServers(["8.8.8.8","0.0.0.0"]);
import jwt from "jsonwebtoken"
import productRouter from "./routers/productRouter.js"
import cors from "cors"
import dotenv from "dotenv"  //රහස් තොරතුරු සහ සැකසුම් (settings) කේතයෙන් වෙන්ව ගබඩා කරන ෆයිල් එකක්.

dotenv.config()

const mongourl=process.env.mongodburl

const app = express();

mongoose.connect(mongourl).then(()=>{console.log("mongodb is connected")})

app.use(cors())        //allow all domains to access from the frontend(frontend-5173, backend-5000)

app.use(express.json()) //midleware-convert all thing to json format

app.use(                 //midleware- get encrepted token and decrept the token and send information to relewant endpoint
    (req,res,next) => {
    const authorizationHeader=req.header("Authorization") //අතරමගදී ලැබෙන tocken එක authorised(role එක් අනුව අදාල කෙනාට යැවීමට) variable එකකට = කරගන්‍යී

    if(authorizationHeader!=null){

        const token=authorizationHeader.replace("Bearer ","") // remove token's bearer keyword and space
        jwt.verify(token,process.env.jwt,   //import jwt from .env
            (error,content)=>{              //check the token is valid or not by reading token content

                if(content==null){
                    res.json({message:"token is invalid"})}

                else{
                    req.user=content //if the token is valid then give the non hiddencontent of the token to req.user and go to next middleware
                    next()    
                }})}
        else{
            next() //if the token is not given then go to next middleware
                }})
app.use("/user",userRouter)
app.use("/product",productRouter)
app.listen(5000, ()=>{console.log("server is running on port 5000")});







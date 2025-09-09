import express from "express";
import cors from "cors";
import routes from "./Routes/Blogs.js"
import BlogsConnect from "./db/BlogsConnect.js";



const CorsAutorisation={
    origin: ["http://localhost:5173"]
};

const app=express()
app.use(cors(CorsAutorisation));
app.use(express.json())
app.use(routes)
BlogsConnect()
app.listen(8080,()=>{
    console.log("Le serveur a demarer sur le port 8080")
})
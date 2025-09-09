import express from "express";
import cors from "cors";
import routes from "./Routes/Blogs.js"


const CorsAutorisation={
    origin: ["http://localhost:5173"]
};

const app=express()
app.use(cors(CorsAutorisation));
app.use(express.json())
app.use("/api",routes)

app.listen(8080,()=>{
    console.log("Le serveur a demarer sur le port 8080")
})
import express from "express";
import mongoose from "mongoose"
// connection a la base de donnee
const BlogsConnect =()=>(async()=>{
    const url= "mongodb://localhost/Blogs"
    try {
       await mongoose.connect(url);
        console.log("Connexion reuissi avec la db")
    } catch (error) {
        console.log(error)
    }
})()
 export default BlogsConnect


import express from "express";
import mongoose from "mongoose";
// creation du schema
const BlogSchema = mongoose.Schema({
    Titre: {
        type : String,
        required: true,
        uppercase: true
    },
    Auteur: {
        type : String,
        required: true,
        trim: true
    },
    Description:{
        type : String,
        required: true,
        trim:true
    },
    Date:{
        type:Date,
        default: Date.now()
    }
})

// creation du modele
const BlogModel= mongoose.model("Blog",BlogSchema)


export default BlogModel
import mongoose from "mongoose";
// importation de la collection depuis le models
import Blog from "../models/BlogsModel.js"
// ajout d'un blogs
export const AddBlogs = async(req,res)=>{
    const addblogs= await Blog.create({
        Titre: req.body.Titre,
        Auteur:req.body.Auteur,
        Description:req.body.Description
    })
    res.json({message: " Blogs ajouter avec success "})
}

// recuperation des blogs

export const GetBlogs=async(req,res)=>{
    const BlogItem= await Blog.find()
    res.json(BlogItem)
}

// modification du blogs

export const UpdateBlogs= async(req,res)=>{
    const blog= await Blog.findById(req.params.id);
    if (!blog) {
        res.status(400).json("Ceux Blogs n'existe pas merci !!")
    }
    const updateblogs= await Blog.findByIdAndUpdate(blog,req.body,
        {
            new: true
        }
    )
    res.json({message: " Blogs modifier avec success"})
}

// suppression d'un blogs 
export const DeleteBlogs= async(req,res)=>{
    const blog= await Blog.findById(req.params.id);
    if (!blog) {
        res.status(400).json("Ceux Blogs n'existe pas merci !!")
    }
    const updateblogs= await Blog.findByIdAndRemove(blog)
    res.json({message: " Blogs modifier avec success"})
}

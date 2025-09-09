import express from "express";
import { AddBlogs, DeleteBlogs, GetBlogs, UpdateBlogs } from "../Controllers/BlogsItem.js";
const routes = express.Router();
// routes d'ajout de blogs

routes.post("/", AddBlogs);

// routes de recuperation des blogs

routes.get("/blogitems", GetBlogs);

// route de la modification des donnee

routes.put("/updateblog/:id", UpdateBlogs);

routes.delete("/deleteblog/:id",DeleteBlogs)

export default routes;

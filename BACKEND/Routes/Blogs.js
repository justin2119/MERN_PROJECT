import express from "express";
import { Blogs } from "../Controllers/BlogsItem.js";
const routes = express.Router()

routes.get("/blogs",Blogs)


export default routes
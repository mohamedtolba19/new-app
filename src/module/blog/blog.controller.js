
import { Router } from "express";
import { createBlog, deleteBlog, getAllBlogs, getBlog, getUserBlogs, updateBlog } from "./blog.service.js";

const blogRouter = Router();




blogRouter.post("/create/:userId" , createBlog)
blogRouter.patch("/update/:id" ,updateBlog)
blogRouter.delete("/delete/:id" , deleteBlog)


blogRouter.get("/get-blog/:id" ,getBlog)
blogRouter.get("/user/:userId" , getUserBlogs)
blogRouter.get("/all/" , getAllBlogs)


export default blogRouter
import { Router } from "express";
import { createPost,getAllPost } from "../controller/post.controller.js";
import upload from "../config/multer.config.js";

const router = Router()

router.post("/create",upload.single("image"),createPost)
router.get("/getAllPost",getAllPost)

export default router
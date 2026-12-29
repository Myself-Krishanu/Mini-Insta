import postModel from "../models/post.model.js";
import { sendFiles } from "../services/storage.service.js";


export async function createPost(req,res){
    const {caption} = req.body
    const file = req.file

    if(!caption || ! file){
        return res.status(401).json({
            success:false,
            message:"fileds are required"
        })
    }
    const uploadedImage = await sendFiles(file.buffer,file.originalname)

    const post = await postModel.create({
        caption,
        image:uploadedImage.url
    })

    res.status(201).json({
        success:true,
        message:"post created successfully.",
        post
    })
}

export async function getAllPost(req,res){
    const allPost = await postModel.find()

    res.status(200).json({
        success:true,
        message:"all post are fetched successfully",
        data:allPost
    })

}
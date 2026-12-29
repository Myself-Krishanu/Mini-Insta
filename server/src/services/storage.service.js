import Imagekit from "imagekit"
import {IK_URL,IK_PUBLIC_KEY,IK_PRIVATE_KEY} from "../config/config.js"

const storageInstance = new Imagekit({
    urlEndpoint : IK_URL,
    publicKey: IK_PUBLIC_KEY,
    privateKey: IK_PRIVATE_KEY

})

export const sendFiles = async (file,fileName)=>{
    const obj = {
        file,
        fileName,
        folder: "mini-Insta"

    }
    return await storageInstance.upload(obj) 
}
import {UserTypeModel}  from "../models/UserModel.js"
export const checkAuthor = async(req, res, next) => {
    //get author Id
    const aid = req.body?.author || req.params?.authorId;
    
    let author=await UserTypeModel.findById(aid)
    // Verify author matches authenticated user
    if (!author ) {
        return res.status(403).json({ message: "Invalid Author" });
    }
    //if author found but role is different
    if(author.role !=="AUTHOR"){
        return res.status(401).json({message:"user is not an author"})
    }
    //if author blocked
    if(!author.isActive)
    {
        return res.status(403).json({message:"author blocked"});
    }

    
    next();
};
import exp from 'express'
export const userRoute = exp.Router()
import {authenticate, register} from '../services/authService.js'
import {checkAuthor} from '../middlewares/checkAuthor.js'
import {verifyToken} from '../middlewares/verifyToken.js'
import { UserTypeModel } from '../models/UserModel.js'
import {ArticleModel} from '../models/ArticalModel.js'  

// Register user
userRoute.post('/users', async(req, res) => {
    //get user obj from req
    let userObj=req.body;
    //call register
    const newUserObj=await register({...userObj,role:"USER"});
    res.status(201).json({message:"user created",payload:newUserObj});
})

// // Authenticate user
// userRoute.post('/login', async(req, res) => {
//     let userCred=req.body;
//     let {token,user}=await authenticate(userCred);
//     res.cookie("token",token,{
//         httpOnly:true,
//         sameSite: "lax",
//         secure:false
//     })
//     //send res
//     res.status(200).json({message:"login success",payload:user})
    
// })

// Read all articles (protected route)
userRoute.get("/articles", verifyToken, async (req, res) => {
  const articles = await ArticleModel.find(); // Fetch all articles from the service
  res.status(200).json({ message: "articles fetched", payload: articles }); // Send response with articles
});

//Add comments to article

userRoute.put('/articles/:articleId',async(req,res)=>{
    // get the articleId from url path
     let {articleId}=req.params;
     let {author,comment}=req.body;


     let articleOfDB=await ArticleModel.findById(articleId);
     if(!articleOfDB)
     {
           return res.status(401).json({message:"article not found"});
     }
      articleOfDB.comments.push({author,comment})
     let updatedArticle=await articleOfDB.save();
     res.status(200).json({message:"comment added succesfully",payload:updatedArticle})
})

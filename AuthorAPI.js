import exp from 'express'
import {register, authenticate} from '../services/authService.js';
import { UserTypeModel } from '../models/UserModel.js';
import {ArticleModel} from '../models/ArticalModel.js'
import {checkAuthor} from '../middlewares/checkAuthor.js'
import {verifyToken} from '../middlewares/verifyToken.js'

export const authorRoute=exp.Router()

//register author
authorRoute.post('/users', async(req, res) => {
    //get user obj from req
    let userObj=req.body;
    //call register
    const newUserObj=await register({...userObj,role:"AUTHOR"});
    res.status(201).json({message:"author created",payload:newUserObj});
})
//authenticate author
// authorRoute.post('/login', async(req, res) => {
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
//create article
authorRoute.post('/articles',async(req,res)=>{
    //get article from req
    let article=req.body;
    //check for the author
    let author=await UserTypeModel.findById(article.author)
    if(!author || author.role !=="AUTHOR"){
        res.status(401).json({message:"author not found",payload:author})
    }
    //create article document
    const articleDoc=new  ArticleModel(article);
    //save
    let createdArticleDoc=await articleDoc.save();
    //send res
    res.status(201).json({message:"article created",payload:createdArticleDoc})

})

// read article of author
authorRoute.get("/articles/:authorId",async(req,res)=>{
    //get author Id
    let authorId=req.params.authorId;
    //check the author
    let author=await UserTypeModel.findById(authorId)
    if(!author || author.role !=="AUTHOR"){
        res.status(401).json({message:"author not found"})
    }
    //read all articles by this author
    let articles=await ArticleModel.find({author:authorId,isArticalActive:true}).populate("author","firstName email")
    //send res
    res.status(200).json({message:"article can read",payload:articles})
})

//edit article
authorRoute.put("/articles",verifyToken ,checkAuthor,async (req, res) => {
  //get modified article from req
  let { articleId, title, category, content,author } = req.body;
  //find article
  let articleOfDB = await ArticleModel.findOne({_id:articleId,author:author});
  if (!articleOfDB) {
    return res.status(401).json({ message: "Article not found" });
  }
  
  //update the article
  let updatedArticle = await ArticleModel.findByIdAndUpdate(
    articleId,
    {
      $set: { title, category, content },
    },
    { new: true },
  );
  //send res(updated article)
  res.status(200).json({ message: "article updated", payload: updatedArticle });
});
//delete(soft delete) article
authorRoute.put('/article:id',async(req,res)=>{
    let deleteArticleId= req.params.id;
    let deleteArticle=await ArticleModel.findByIdAndDelete(deleteArticleId);
})
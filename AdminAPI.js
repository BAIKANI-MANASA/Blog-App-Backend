import exp from 'express'
import {checkAuthor} from '../middlewares/checkAuthor.js'
import {verifyToken} from '../middlewares/verifyToken.js'
import { UserTypeModel } from '../models/UserModel.js'


export const adminRoute=exp.Router()
//authenticate
//read all articles
// block/unblock roles


//blocking
adminRoute.put('/block/:id',async(req,res)=>{
    //get the user by id
    let blokingUserId=req.params.id;
    let blockingUser=await UserTypeModel.findByIdAndUpdate(blokingUserId,{$set:{isActive:false}})
    res.status(201).json({message:"User is blocked by Admin"})

})

adminRoute.put('/unblock/:id',async(req,res)=>{
    //get the user by id
    let blokingUserId=req.params.id;
    let blockingUser=await UserTypeModel.findByIdAndUpdate(blokingUserId,{$set:{isActive:true}})
    res.status(201).json({message:"User is unblocked by Admin"})    

})

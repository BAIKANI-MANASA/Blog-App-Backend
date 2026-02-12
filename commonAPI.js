import exp from 'express';
import {authenticate,register} from '../services/authService.js'
import {UserTypeModel} from '../models/UserModel.js'
import bcrypt from 'bcryptjs';
export const commonRoute=exp.Router()

//login
commonRoute.post("/login",async(req,res)=>{
    let userCred=req.body;
        let {token,user}=await authenticate(userCred);
        res.cookie("token",token,{
            httpOnly:true,
            sameSite: "lax",
            secure:false
        })
        //send res
        res.status(200).json({message:"login success",payload:user})
})

//logout
commonRoute.get("/logout",async(req,res)=>{
    //clear the cookie named token 
    res.clearCookie('token',{
        httpOnly:true,  //must match original settings
        secure:false,   //must match original settings
        sameSite:'lax'  //must match original settings
    })
    res.status(200).json({message:"logout successfully"})
})

// change password
commonRoute.put('/change-password',async(req,res)=>{
    // get current password and new password
    const {email,oldpassword,newpassword}=req.body
    const DBdata=await UserTypeModel.findOne({email})
    // check the current password is correct
    const comparePassword=bcrypt.compare(oldpassword,DBdata.password)
    if(!comparePassword){
        return res.status(400).json({message:"enter the correct password"})
    }
    // replace the current password with new password
    const hashedPassword=await bcrypt.hash(newpassword,10)
    DBdata.password=hashedPassword
    await DBdata.save();
    // send res
    res.status(200).json({message:"password updated successfully"})
})


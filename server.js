import exp from 'express'
import {connect} from 'mongoose'
import {config} from 'dotenv'
import {userRoute} from './APIs/UserAPI.js'
import {authorRoute} from './APIs/AuthorAPI.js'
import { adminRoute } from './APIs/AdminAPI.js'
import cookieParser from 'cookie-parser'
import { commonRoute } from './APIs/commonAPI.js'

config() //process.env

const app=exp()
//add body parser middleware
app.use(exp.json())
app.use(cookieParser())


//connect APIs
app.use('/user-api',userRoute)
app.use('/author-api',authorRoute)
app.use('/admin-api',adminRoute)
app.use('/common-api',commonRoute)
//connect to db
const connectDB=async()=>{
    try{
        await connect(process.env.DB_URL) //should not be double quotes
        console.log("DB connection success")
        app.listen(process.env.PORT,()=>console.log("server started"))
    }
    catch(err){
        console.log("ERROR in DB connection",err)
    }
}

connectDB()

//logout for user,author and admin
// app.post('/logout',(req,res)=>{
//     //clear the cookie named token 
//     res.clearCookie('token',{
//         httpOnly:true,  //must match original settings
//         secure:false,   //must match original settings
//         sameSite:'lax'  //must match original settings
//     })
//     res.status(200).json({message:"logout successfully"})
// })


//--->It should be place here only(after checking all the paths,
// if non of them match it will executes, it will executes)
//dealing with invalid path
app.use((req,res,next)=>{
    res.json({message:`${req.url} is Invalid path`});
})

//error handling middlewares
app.use((err,req,res,next)=>{
    console.log("err",err)
    res.json({message:"error",reason:err.message});
    })

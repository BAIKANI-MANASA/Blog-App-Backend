import { Schema,model } from "mongoose";

//create user comment schema
const userCommentschema=new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:'user'
    },
    comment:{
        type:String
    }
})
//create article Schema
const articalSchema=new Schema({
    author:{
        type:Schema.Types.ObjectId,
        ref:"user",
        required:[true,"Author is required"]
    },
    title:{
        type:String,
        required:[true,"Title is required"]
    },
    category:{
        type:String,
        required:[true,"Category is required"]
    },
    content:{
        type:String,
        required:[true,"content is required"]
    },
    comments:[userCommentschema],
    isArticalActive:{
        type:Boolean,
        default:true
    }
},
{
    timeseries:true,
    strict:"throw",
    versionKey:false
})

export const ArticleModel=model('authors',articalSchema)
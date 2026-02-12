import { Schema,model} from "mongoose";

const userSchema=new Schema({
    firstName:{
        type:String,
        required:[true,"FirstName is required"]
    },
    lastName:{
        type:String
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"email already existed"]
    },
    password:{
        type:String,
        required:[true,"password is required"]
    },
    profileImageUrl:{
        type:String
    },
    role:{
        type:String,
        enum:["AUTHOR","USER","ADMIN"],
        required:[true,"{Value} isInvalid role"]
    },
   isActive:{
    type:Boolean,
    default:true
   }
},
{
    strict:"throw",
    timestamps:true,
    versionKey:false
})

export const UserTypeModel=model("user",userSchema);
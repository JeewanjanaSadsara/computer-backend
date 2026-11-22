import mongoose from "mongoose"
const userSchema= new mongoose.Schema(
    {
      email:{
        type:String,
        required:true,
        unique:true
       
      },
      password:{
        type:String,
        required:true
      },
      firstName:{
        type:String,
        required:true
      },
      lastName:{
        type:String,
        required:true
      },
      role:{
        type:String,
        default:"customer"
      },
      isBlocked:{
        type:Boolean,
        default:false
      },
      isMailVerified:{
        type:Boolean,
        default:false
      },
      Image:{
        type:String,
        required:true,
        default:"/default.jpg"
      }
    }
)

const user=mongoose.model("user",userSchema)
export default user
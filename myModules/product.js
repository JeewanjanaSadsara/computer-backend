import mongoose from "mongoose";

const productSchema=new mongoose.Schema(

{
id:{type:String,
    required:true,
    unique:true
},
name:{type:String,
    required:true
},
altnames:{type:[String],
        default:[]
},
description:{type:String,
            required:true
},
price:{type:Number,
        required:true
},
lPrice:{type:Number,
        required:true
},
images:{type:[String],
        required:true
},
category:{type:String,
        required:true
},
brand:{type:String,
        required:true,
        default:"No brand"
},
stock:{type:Number,
        required:true,
        default:0
},
isAvailable:{
        type:Boolean,
        default:true
}

})

const product = mongoose.model("product",productSchema)
export default product
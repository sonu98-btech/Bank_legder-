import mongoose from "mongoose";

const accountSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:[true,"User is required"]
    },
    status:{
        type:String,
        enum:{
            values:["active","inactive","frozen"],
            message:"Status must be either active or inactive or frozen"
        },
        default:"active"
    },
    currency:{
        type:String,
        required:[true,"Currency is required"],
        default:"INR"
    }
},{
    timestamps:true
})
accountSchema.index({ user: 1, status: 1 })

const accountModel = mongoose.model("Account", accountSchema)
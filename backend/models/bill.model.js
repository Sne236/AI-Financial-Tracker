import mongoose from "mongoose";

const billSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },

    name:{
        type:String,
        required:true,
    },

    category:{
        type:String,
        default:"General",
    },

    amount:{
        type:Number,
        required:true,
    },

    dueDate:{
        type:Number,
        required:true,
    },

    frequency:{
        type:String,
        enum:["Monthly","Yearly"],
        default:"Monthly",
    },

    status:{
        type:String,
        enum:["Pending","Paid"],
        default:"Pending",
    },

    autoRenew:{
        type:Boolean,
        default:false,
    }

},
{
    timestamps:true,
}
);

export default mongoose.model("Bill",billSchema);
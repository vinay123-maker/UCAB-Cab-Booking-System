const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    driver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Driver",
        default:null
    },

    pickup:{
        type:String,
        required:true
    },

    destination:{
        type:String,
        required:true
    },

    cabType:{
        type:String,
        required:true
    },

    fare:{
        type:Number,
        required:true
    },

    status:{
        type:String,
        enum:[
            "Pending",
            "Accepted",
            "Completed"
        ],
        default:"Pending"
    }

},
{
    timestamps:true
});

module.exports=mongoose.model("Booking",bookingSchema);
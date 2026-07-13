const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    phone:{
        type:String,
        required:true
    },

    licenseNumber:{
        type:String,
        required:true
    },

    vehicleNumber:{
        type:String,
        required:true
    },

    cabType:{
        type:String,
        enum:["Mini","Sedan","SUV","Luxury"],
        default:"Mini"
    },

    password:{
        type:String,
        required:true
    },

    available:{
        type:Boolean,
        default:true
    }

},
{
    timestamps:true
});

module.exports=mongoose.model("Driver",driverSchema);
const mongoose=require('mongoose');

const otpSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
        unique:true
    },
    otpHash:{
        type:String,
        required:true
    },
    expiresAt:{
        type:Date,
        required:true,
        expires:0
    }
});


module.exports=mongoose.model('Otp',otpSchema);

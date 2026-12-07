const User=require('../model/User');
const Otp=require('../model/Otp');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const sendEmail=require('../utils/sendEmail');
const crypto=require('crypto');
const mongoose=require('mongoose');

const OTP_EXPIRY_MS=5*60*1000;

const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'30d'});
}

const hashOtp=(otp)=>{
    return crypto.createHmac('sha256',process.env.JWT_SECRET).update(otp).digest('hex');
};

const createAndSendOtp=async(user)=>{
    const otp=crypto.randomInt(100000,1000000).toString();
    await Otp.findOneAndUpdate(
        {userId:user._id},
        {otpHash:hashOtp(otp),expiresAt:new Date(Date.now()+OTP_EXPIRY_MS)},
        {upsert:true,new:true,runValidators:true}
    );

    const message=`Welcome to ShopNest, ${user.name}! Thank you for registration.
Your OTP for ShopNest registration is: ${otp}
This OTP expires in 5 minutes.`;

    await sendEmail(user.email,'Welcome to ShopNest - Your registration OTP',message);
};


const registerUser=async (req,res)=>{
    const {name,email,password}=req.body;
    try{
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:'User already exists'});
        }

        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const user=await User.create({name,email,password:hashedPassword});
        if(user){
            await createAndSendOtp(user);
            return res.status(201).json({
                message:'Registration successful. Verify your email using the OTP sent to you.',
                userId:user._id
            });
        }
        else{
            return res.status(400).json({message:'Invalid user data'});
        }
    }
    catch(error){
        console.error('Register User Error:',error);
        res.status(500).json({message:'Server error'});
    }
};

const verifyOtp = async (req, res) => {
  const { userId, otp } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.verified) return res.status(400).json({ message: 'User already verified' });

    const storedOtp = await Otp.findOne({ userId });
    if (!storedOtp || storedOtp.expiresAt < new Date()) {
      return res.status(400).json({ message: 'OTP expired or not found' });
    }

    if (hashOtp(otp) !== storedOtp.otpHash) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    user.verified = true;
    await user.save();
    await Otp.deleteOne({ userId });

    res.json({ message: 'Email verified successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


const resendOtp=async(req,res)=>{
    const {userId}=req.body;
    if(!mongoose.Types.ObjectId.isValid(userId)){
        return res.status(400).json({message:'Valid userId is required'});
    }

    try{
        const user=await User.findById(userId);
        if(!user){
            return res.status(404).json({message:'User not found'});
        }
        if(user.verified){
            return res.status(400).json({message:'User is already verified'});
        }

        await createAndSendOtp(user);
        return res.json({message:'A new OTP has been sent. It expires in 5 minutes.'});
    }
    catch(error){
        console.error('Resend OTP Error:',error);
        return res.status(500).json({message:'Server error'});
    }
};

const loginUser=async (req,res) =>{
    const {email,password}=req.body;
    try{
        const user=await User.findOne({email});
        if(user && (await bcrypt.compare(password,user.password)))
        {
            if(!user.verified){
                return res.status(403).json({
                    message:'Please verify your email before logging in',
                    userId:user._id
                });
            }
            res.json({
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                token:generateToken(user._id)
            });
        }
        else{
            res.status(400).json({message:'Invalid email or password'});
        }
    }
        catch(error){
            res.status(500).json({message:'Server Error'});
        }
    };

const getUsers=async (req,res)=>{
      try{
        const users=await User.find({}).select('-password');
        res.json(users);
      }
      catch(error){
        res.status(500).json({message:'Server Error'});
      }

};

module.exports={registerUser,verifyOtp,resendOtp,loginUser,getUsers};
const userSchema = require('../models/userModel')
const jwt = require('jsonwebtoken');


const jwtToken = (id) => {
  return jwt.sign(
    { id },                      // payload
    'Hii_token_is_need_to-long',  // secret key
    { expiresIn: '7d' }           // options
  );
};

exports.signUp = async(req ,res)=>{
    const name = req.body.name;
    const lastName = req.body.surname;
    const location = req.body.location;
    const email = req.body.email;
    const password = req.body.password;



    const userData = await userSchema.create({
        name,
        lastName,
        location,
        email,
        password
    })
    const token = jwtToken(userData._id)
    
    res.status(200).json({
        status:'Success',
        token,
        data:{
            userName:`${userData.name} `+ `${userData.lastName}`,
            location:userData.location,
            email:userData.email,
        }
    })
}
exports.signIn = async(req , res)=>{

    const email = req.body.email;
    const password =  req.body.password;

    const userData = await userSchema.findOne({email }).select('+password');
    const correctPassword = await userData.correctPassword(password,userData.password)
    console.log(userData)
    const token = jwtToken(userData._id)
    res.status(200).json({
        status:'success',
        token,
        data:{
            userName:`${userData.name} `+ `${userData.lastName}`,
            location:userData.location,
            email:userData.email,

        }
    })

}

exports.protect = (req,res) =>{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        token = req.headers.authorization.split('')[1]
    }

    const decoded = jwt.verify(token , 'Hii_token_is_need_to-long');
    req.user = decoded
}

exports.forgetPassword = async (req,res)=>{

    const user = userSchema.findOne({email});
    const resetToken = user.passwordResetExpires();
    await user.save({validationBeforeSave:false})
}

exports.resetPassword = (req, res)=>{
    
}
//  rQn3qNplq8eAu8z5
const mongoose = require('mongoose');
const bcrypt= require('bcryptjs');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
      
    },
    passwordResetToken: String,
    passwordResetExpires: Date

})



userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.correctPassword = async function(currentPassword,userPassword){
    return await bcrypt.compare(currentPassword,userPassword)
}
userSchema.methods.createPasswordRestToken = function(){
    const resetToken = crypto.randomBytes(32).toString('hex');
    this.passwordResetToken = crypto.hash('sha256').update(resetToken).digest('hex');
    this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

    return resetToken;
}
const User = mongoose.model('User', userSchema)
module.exports = User
// rQn3qNplq8eAu8z5
// mongosh "mongodb+srv://cluster0.nblke2g.mongodb.net/" --apiVersion 1 --username aj655151_db_user --password rQn3qNplq8eAu8z5
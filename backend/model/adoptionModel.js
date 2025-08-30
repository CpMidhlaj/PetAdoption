const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
    fullName:{
      type: String,
      required: [true,"enter your Full Name "],
    },
     email:{
        type:String,
        required: [true,"enter your email "],
    },
    phone:{
        type:Number,
        required: [true,"Enter your number"]
    },
    address:{
        type:String,
        required: [true,"Enter your address"]
    },
   petName: {
    type:String,
     required: true
    },
    reason:{
        type:String,
        required:[true]
    }
})
const Adoption = mongoose.model('Adoption',adoptionSchema);
module.exports = Adoption;
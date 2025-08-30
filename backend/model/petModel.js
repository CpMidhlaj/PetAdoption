const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
    
    petName: {
      type: String,
      required: true,
      trim: true,
       required: [true,"enter pet Name "],
    },
    species: {
      type: String,
      required: true,
      enum: ['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'],
    },
    breed: {
      type: String,
       required: [true,"enter bread "],
    },
    age: {
      type: Number,
      min: 0,
      max:10,
      required: [true,"enter pet age "],
    },
    gender: {
      type: String,
      enum: ['Male', 'Female'],
    },
    petDescription: {
      type: String,
       required: [true,"enter discription "],
    },
    petPhoto: {
      type: String,
    },
    // isAdopted: {
    //   type: Boolean,
    //   default: false,
    // },
    // createdAt: {
    //   type: Date,
    //   default: Date.now,
    // },
    status: {
     type: String,
     enum: ["available", "adopted"],
     default: "available"
}
  },
  { timestamps: true }
);
const Pet = mongoose.model('Pet', petSchema);
module.exports = Pet
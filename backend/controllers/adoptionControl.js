const Adoption = require('../model/adoptionModel');
const Pet = require('../model/petModel');

exports.adoptionDetials = async (req,res)=>{
    try {
         const {
      fullName,
      email,
      phone,
      address,
      petName,
      reason
    } = req.body;

    const adoptionData = new Adoption({
      fullName,
      email,
      phone,
      address,
      petName,
      reason
    });
    if (!fullName || !email || !phone|| !address || !petName || !reason ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const adoption = await Adoption.create(adoptionData);
     res.status(201).json({
            success:true,
            message:('Adoption request submitted successfully'),
            adoption
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
   
}
const Pet = require("../model/petModel");

exports.addPet = async(req , res)=>{
    try {

        const{petName,species,breed,age,gender,petDescription,petPhoto} = req.body;

        const petData ={
            petName,
            species,
            breed,
            age,
            gender,
            petDescription,
            petPhoto
        }
        
    if (!petName || !species || !age || !breed || !gender || !petDescription || !petPhoto) {
      return res.status(400).json({ message: "All fields are required" });
    }
        const pet = await Pet.create(petData);

        res.status(201).json({
            success:true,
            message:('add pet successfully'),
            pet
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
exports.updatePetStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const pet = await Pet.findById(id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: "Pet not found!",
      });
    }

    
    pet.status = pet.status === "available" ? "adopted" : "available";

    const updatedPet = await pet.save();

    res.status(200).json({
      success: true,
      message:"Pet status updated successfully!",
      pet: updatedPet,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
exports.deletePet = async(req,res)=>{
     try {
        const {id} = req.params;
            const pet = await Pet.findByIdAndDelete(id);
    
            if(!pet){
                  return res.status(404).json({
                    success:false,
                    message:"pet not found!",
                });
            }
    
                res.status(200).json({
                success:true,
                message:"pet deleted successfully!",
                product
            });
    
    
        } catch (error) {
             res.status(500).json({
                success:false,
                message:error.message,
            })
        }
}
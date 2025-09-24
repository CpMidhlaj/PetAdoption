const express = require('express');
const { userAuth } = require('../middleware/userAuth');
const { addPet, updatePetStatus, deletePet } = require('../controllers/petControl');

const router = express.Router();

router.route('/addpet').post(userAuth,addPet);
router.route('/update-pet-status/:id').put(updatePetStatus);
router.route('/delete-pet/:id').delete(userAuth,deletePet);


module.exports = router
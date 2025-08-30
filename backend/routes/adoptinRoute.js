const express = require('express');
const { adoptionDetials } = require('../controllers/adoptionControl');



const router = express.Router();
 
router.route('/submit').post(adoptionDetials)

module.exports = router
const express = require("express");
const { userAuth } = require("../middleware/userAuth");
const { addProduct, getAllProducts, editProduct, deleteProduct,   } = require("../controllers/productControl");



const router = express.Router();

router.route('/listallproduct').get(userAuth,getAllProducts);
router.route('/addproduct').post(userAuth,addProduct);
router.route('/edit-product/:id').put(userAuth,editProduct);
router.route('/delete-product/:id').delete(userAuth,deleteProduct);
module.exports = router
const express = require('express');
const { userRegister, userLogin, userLogout, getAllUsers, userProfileDelete, updateUserRole, updateUserStatus, deletedUserByAdmin, userProfileUpdate, editUser } = require('../controllers/userControl');
const { userAuth, userAuthorization } = require('../middleware/userAuth');

const router = express.Router();

router.route('/register').post(userRegister);
router.route('/login').post(userLogin);
router.route('/logout').post(userLogout);
router.route('/all').get(userAuth,userAuthorization(["admin"]),getAllUsers);
router.route('/profile').put(userAuth,userProfileUpdate).delete(userAuth,userProfileDelete);
router.route('/update-user-role/:id').put(userAuth,userAuthorization(["admin"]),updateUserRole);
router.route('/update-user-status/:id').put(userAuth,userAuthorization(["admin"]),updateUserStatus);
router.route('/deleted-user/:id').delete(userAuth,userAuthorization(["admin"]),deletedUserByAdmin);
router.route('/edit-user/:id').put(userAuth,userAuthorization(["admin"]),editUser);

module.exports = router
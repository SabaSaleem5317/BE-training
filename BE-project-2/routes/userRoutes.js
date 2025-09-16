const express=require('express');
const router=express.Router();
const userController=require('../controllers/userController');

router.get("/",userController.getAllUsers);
router.get("/search",userController.search);
router.get("/:id",userController.getTeambyUser);
router.post("/",userController.addUser);
router.delete("/:id",userController.deleteUser);
router.put("/:id",userController.updateUser);


module.exports=router;
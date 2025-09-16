const express=require('express');
const router=express.Router();
const teamController=require('../controllers/teamController');

router.get("/",teamController.getAllTeams);
router.get("/search",teamController.search);
router.get("/:id",teamController.getSpecificTeam);
router.post("/",teamController.addTeam);
router.delete("/:id",teamController.deleteTeam);
router.put("/:id",teamController.updateTeam);

module.exports=router;
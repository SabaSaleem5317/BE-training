const {User,Team,Department,sequelize}=require("../models");
const { Op } = require("sequelize");

 exports.getAllUsers=async(req,res)=>{
    try{
   const users=await User.findAll();
   res.json(users); 
    }
   catch(err){
    res.status(500).json({error:err.message});  
   }
 };

 exports.getTeambyUser=async(req,res)=>{
    try{
        const userId=req.params.id;
        const user=await User.findByPk(userId,{include:'Team'});
        if(!user){
            return res.status(404).json({error:"User not found"});
        }
        res.json(user);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
 };

 exports.addUser=async(req,res)=>{
  try{
    const {name,role,team_id}=req.body;
    const newUser=await User.create({name,role,team_id});
    res.status(201).json(newUser);

  }
  catch(err){
    res.status(500).json({error:err.message})
  }

 };

 exports.deleteUser=async(req,res)=>{
  try{
      const userId=req.params.id;
      const deleted=await User.destroy({where:{id:userId}}); 
      if(deleted){
        return res.json({message:"User deleted"});
      }
      res.status(404).json({error:"User not found"});
  }
  catch(err){
    res.status(500).json({error:err.message})
  }
 };


 exports.updateUser=async(req,res)=>{
  try{
    const userId=req.params.id;
    const {name,role,team_id}=req.body;
    const user=await User.findByPk(userId);
    if(!user){
        return res.status(404).json({error:"User not found"});
    }
    user.name=name?name:user.name;
    user.role=role?role:user.role;
    user.team_id=team_id?team_id:user.team_id;

    await user.save();
    res.json(user);
  }
  catch(err){
    res.status(500).json({error:err.message})
  }   
 };

 exports.search = async (req, res) => {
  try {
    const { teamName, departmentName, firstName, lastName, userName } = req.query;

    let userWhere = {};
    if (firstName) {
      userWhere.firstName = { [Op.like]: `%${firstName}%` };
    }
    if (lastName){
       userWhere.lastName = { [Op.like]: `%${lastName}%` };
   }

    if (userName){
      userWhere.userName = { [Op.like]: `%${userName}%` };
    }
    let teamWhere = {};
    if (teamName){
       teamWhere.name = { [Op.like]: `%${teamName}%` };
    }

    let departmentWhere = {};
    if (departmentName){
      departmentWhere.name = { [Op.like]: `%${departmentName}%` };
    }
    const users = await User.findAll({
      where: userWhere,
      include: [
        {
          model: Team,
          where: teamWhere,
          include: [
            {
              model: Department,
              where: departmentWhere,
            }
          ]
        }
      ]
    });

    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

const {Team,User,Department,sequelize}=require("../models");
const {Op}=require("sequelize");

 exports.getAllTeams=async(req,res)=>{
  try{
    const teams=await Team.findAll({include:User});
    res.json(teams);
  }
  catch(err){
    res.status(500).json({error:err.message});
  } 

 };

 exports.getSpecificTeam=async(req,res)=>{
    try{ 
        const teamId=req.params.id;
        const team=await Team.findByPk(teamId,{include:User});
        if(!team){
            return res.status(404).json({error:"Team not found"});
        }
        res.json(team);
     }
    catch(err){
      res.status(500).json({error:err.message});
    }          

 };

 exports.addTeam=async(req,res)=>{
    try{    
        const {name,department_id}=req.body;
        const newTeam=await Team.create({name,department_id});
        res.status(201).json(newTeam);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.deleteTeam=async(req,res)=>{
    try{
        const teamId=req.params.id;
        const deleted=await Team.destroy({where:{id:teamId}});
        if(deleted){
            return res.json({message:"Team deleted"});
        }
        res.status(404).json({error:"Team not found"});
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.updateTeam=async(req,res)=>{
    try{
        const teamId=req.params.id;
        const {name,department_id}=req.body;
        const team=await Team.findByPk(teamId);
        if(!team){
            return res.status(404).json({error:"Team not found"});
        }
        team.name=name;
        team.department_id=department_id;
        await team.save();
        res.json(team);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.search=async(req,res)=>{
    try{
       let {numOfUsersInTeam,departmentName,userName,firstName,lastName}=req.query;
    let userClause={};
    if(userName){
    userClause.user_name={[Op.like]:`%${userName}%`};
    }
    let departmentClause={};
    if(departmentName){
        departmentClause.name={[Op.like]:`%${departmentName}%`};
    }
    if(firstName){
        userClause.first_name={[Op.like]:`%${firstName}%`};
    }
    if(lastName){
        userClause.last_name={[Op.like]:`%${lastName}%`};
    }


    let query={ 
     attributes:['id','name'],
        include:[{
         model:User,
         attributes:['id','user_name','first_name','last_name','email','role'],
         where:userClause
        },
        {
         model:Department,
         attributes:['id','name'],
         where:departmentClause
        }
        ]
    }
    if(numOfUsersInTeam){
        numOfUsersInTeam=parseInt(numOfUsersInTeam);
       query.attributes.push([sequelize.fn('COUNT',sequelize.col('Users.id')),'userCount']);
        query.group=['Team.id'];
        query.having=sequelize.where(sequelize.fn('COUNT', sequelize.col('Users.id')),numOfUsersInTeam); 
    }

    const teams=await Team.findAll(query);
    res.json(teams);
  }
    catch(err){
        res.status(500).json({error:err.message});
    }

};

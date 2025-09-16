const sequelize=require('../config/db');
const User=require('./user');
const Team=require('./team');
const Manager=require('./manager');
const Department=require('./department');

Manager.hasMany(Department, { foreignKey: "manager_id" });
Department.belongsTo(Manager, { foreignKey: "manager_id" });

Department.hasMany(Team, { foreignKey: "department_id" });
Team.belongsTo(Department, { foreignKey: "department_id" });

Team.hasMany(User,{foreignKey:'team_id'});
User.belongsTo(Team,{foreignKey:'team_id'});



module.exports={sequelize,User,Team,Manager,Department};
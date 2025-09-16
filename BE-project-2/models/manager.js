const {DataTypes}=require('sequelize');
const sequelize=require('../config/db');
const Manager=sequelize.define('Manager',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    user_name:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false
    },
    first_name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    last_name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true,
        validate:{
            isEmail:true
        }
    },
    experience:{
        type:DataTypes.INTEGER,
        allowNull:false,
        check:{ min:0 },
    }
},
{
    tableName:'managers',
    underscored: true,
    timestamps:false
}
);
module.exports=Manager;
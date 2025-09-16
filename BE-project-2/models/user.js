const {DataTypes}=require('sequelize');
const sequelize=require('../config/db');

const User=sequelize.define('User',{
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
    role:{
        type:DataTypes.STRING,
        allowNull:false 
    },
    team_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        references:{
            model:'teams',
            key:'id'
        },
        onUpdate:'CASCADE',
        onDelete:'SET NULL'
    }
    },
    {
        tableName:'users',
        timestamps:false,
        underscored: true,
    }
);
module.exports=User;
const {DataTypes}=require('sequelize');
const sequelize=require('../config/db');

const Team=sequelize.define('Team',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    department_id:{
        type:DataTypes.INTEGER,
        allowNull:true,
        references:{
            model:'departments',
            key:'id'
        },
        onUpdate:'CASCADE',
        onDelete:'SET NULL'
    }
},
{
    tableName:'teams',
    timestamps:false,
    underscored: true
}
);
module.exports=Team;
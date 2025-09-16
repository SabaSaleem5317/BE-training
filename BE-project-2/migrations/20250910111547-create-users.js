'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('users',{
        id:{
            type:Sequelize.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        user_name:{
            type:Sequelize.STRING,
            unique:true,
            allowNull:false
        },
        first_name:{
            type:Sequelize.STRING,
            allowNull:false
        },
        last_name:{
            type:Sequelize.STRING,
            allowNull:false
        },
        email:{
            type:Sequelize.STRING,
            allowNull:false,
            unique:true,
            validate:{
                isEmail:true
            }
        },
        role:{
            type:Sequelize.STRING,
            allowNull:false
        },
        team_id:{
            type:Sequelize.INTEGER,
            allowNull:true,
            references:{
                model:'teams',
                key:'id'
            },
            onUpdate:'CASCADE',
            onDelete:'SET NULL'
        }
     },{
        engine: 'InnoDB'  
      });  
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  }
};

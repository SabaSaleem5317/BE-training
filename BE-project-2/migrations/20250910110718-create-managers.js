'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
  
     await queryInterface.createTable('managers',{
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
        experience:{
            type:Sequelize.INTEGER,
            allowNull:false,
            check:{ min:0 },
        }
     });  
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('managers');
  }
};

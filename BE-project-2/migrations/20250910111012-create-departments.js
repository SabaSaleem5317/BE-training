'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('departments',{
        id:{
            type:Sequelize.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        name:{
            type:Sequelize.STRING,
            allowNull:false
        },
        manager_id:{
            type:Sequelize.INTEGER,
            allowNull:true,
            references:{
                model:'managers',
                key:'id'
            },  
            onUpdate:'CASCADE',
            onDelete:'SET NULL'             
        }, 
     },{
        engine: 'InnoDB'  
      }
    );  
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('departments');
  }
};

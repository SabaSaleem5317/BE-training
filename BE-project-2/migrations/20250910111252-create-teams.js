'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('teams',{
        id:{
            type:Sequelize.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        name:{
            type:Sequelize.STRING,
            allowNull:false
        },
        department_id:{
            type:Sequelize.INTEGER,
            allowNull:true,
            references:{
                model:'departments',
                key:'id'
            },
            onUpdate:'CASCADE',
            onDelete:'SET NULL'
        }
     }, {
        engine: 'InnoDB'  
      });  
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('teams');
  }
};

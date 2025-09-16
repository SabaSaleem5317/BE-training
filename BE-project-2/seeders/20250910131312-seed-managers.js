'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.bulkInsert("managers", [
      {
        user_name: "Sheraz Bashir",
        first_name: "Sheraz",
        last_name: "Bashir",
        email: "sheraz@intechww.com",
        experience: 10,
      },
      {
        user_name: "Ayesha Khan",
        first_name: "Ayesha",
        last_name: "Khan",
        email: "ayesha.khan@intechww.com",
        experience: 5,
      },
      {
        user_name: "Ahmed Raza",
        first_name: "Ahmed",
        last_name: "Raza",
        email: "ahmed.raza@intechww.com",
        experience: 7,
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
   await queryInterface.bulkDelete('managers', null, {});
  }
};

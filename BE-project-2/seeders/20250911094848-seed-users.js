'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      const [teams] = await queryInterface.sequelize.query(
        `SELECT id, name FROM teams`,
        { transaction }
      );

      const teamMap = {};
      teams.forEach((team) => {
        teamMap[team.name] = team.id;
      });

      await queryInterface.bulkInsert(
        "users",
        [
          {
            user_name: "Hooria Nadeem",
            first_name: "Hooria",
            last_name: "Nadeem",
            email: "hooriaNadeem@intechww.com",
            role: "Associate Software Engineer",
            team_id: teamMap["Cynable"],
          },
          {
            user_name: "Wali Ahmed",
            first_name: "Wali",
            last_name: "Ahmed",
            email: "waliAhmed@intechww.com",
            role: "Senior Developer",
            team_id: teamMap["Cynable"],
          },
          { 
             user_name: "Hassan Amin",
            first_name: "Hassan",
            last_name: "Amin",
            email: "hassanAmin@intechww.com",
            role: "Software Engineer",
            team_id: teamMap["Cynable"],

          },
          {
            user_name: "Rida Zahra",
            first_name: "Rida",
            last_name: "Zahra",
            email: "ridaZahra@intechww.com",
            role: "Associate Software Engineer",
            team_id: teamMap["Empower GPT"],
          },
          {
            user_name: "Waleed Asim",
            first_name: "Waleed",
            last_name: "Asim",
            email: "waleedAsim@intechww.com",
            role: "Senior Developer",
            team_id: teamMap["Empower GPT"],
          },
          {
            user_name: "Zainab Ijaz",
            first_name: "Zainab",
            last_name: "Ijaz",
            email: "zainabIjaz@intechww.com",
            role: "Software Engineer",
            team_id: teamMap["Empower GPT"],
          },
          {
            user_name: "Bilal Amir",
            first_name: "Bilal",
            last_name: "Amir",
            email: "bilalAmir@intechww.com",
            role: "Lead Marketing",
            team_id: teamMap["Branding"],
          },
          {
            user_name: "Hamza Tahir",
            first_name: "Hamza",
            last_name: "Tahir",
            email: "hamzaTahir@intechww.com",
            role: "Trainee",
            team_id: teamMap["Branding"],
          },
          {
            user_name: "Fatima Khan",
            first_name: "Fatima",
            last_name: "Khan",
            email: "fatimaKhan@intechww.com",
            role: "Assistant Lead Marketing",
            team_id: teamMap["Branding"],

          }
        ],
        { transaction }
      );

      await transaction.commit();
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", null, {});
  },
};
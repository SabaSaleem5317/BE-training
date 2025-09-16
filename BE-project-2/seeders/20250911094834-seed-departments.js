'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      const [managers] = await queryInterface.sequelize.query(
        `SELECT id, user_name FROM managers`,
        { transaction }
      );

      const managerMap = {};
      managers.forEach((mgr) => {
        managerMap[mgr.user_name] = mgr.id;
      });

      await queryInterface.bulkInsert(
        "departments",
        [
          {
            name: "IIS",
            manager_id: managerMap["Sheraz Bashir"],
          },
          {
            name: "Marketing",
            manager_id: managerMap["Ayesha Khan"],
          },
          {
            name: "Cyber Security",
            manager_id: managerMap["Ahmed Raza"],
          },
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
    await queryInterface.bulkDelete("departments", null, {});
  },
};
'use strict';

/** @type {import('sequelize-cli').Migration} */
"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      const [departments] = await queryInterface.sequelize.query(
        `SELECT id, name FROM departments`,
        { transaction }
      );

      const deptMap = {};
      departments.forEach((dept) => {
        deptMap[dept.name] = dept.id;
      });

      await queryInterface.bulkInsert(
        "teams",
        [
          {
            name: "Cynable",
            department_id: deptMap["IIS"],
          },
          {
            name: "Empower GPT",
            department_id: deptMap["IIS"],
          },
          {
            name: "Branding",
            department_id: deptMap["Marketing"],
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
    await queryInterface.bulkDelete("teams", null, {});
  },
};


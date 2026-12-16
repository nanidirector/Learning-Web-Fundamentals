const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Enrollment = sequelize.define("Enrollment", {
    studentId: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    courseId: {
        type: DataTypes.INTEGER,
        primaryKey: true
    }
}, {
    tableName: "enrollments",
    timestamps: true
});

module.exports = Enrollment;
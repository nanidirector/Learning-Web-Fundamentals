const Student = require("./Student");
const Course = require("./Course");
const Enrollment = require("./Enrollment");

Student.belongsToMany(Course, {
    through: Enrollment,
    foreignKey: "studentId",
    otherKey: "courseId",
    onDelete: "CASCADE"
});

Course.belongsToMany(Student, {
    through: Enrollment,
    foreignKey: "courseId",
    otherKey: "studentId",
    onDelete: "CASCADE"
});

module.exports = {
    Student,
    Course,
    Enrollment
};
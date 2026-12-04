
require('dotenv').config();

const sequelize = require('./config/database');
const Student = require('./models/Student');

const {
    insertStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require('./operations/crud');

const startApp = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected!');

        await sequelize.sync();

        // INSERT
        await insertStudent();

        // READ
        await getAllStudents();
        await getStudentById(1);

        // UPDATE
        await updateStudent(1);

        // DELETE
         await deleteStudent(1);
         await getAllStudents();

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await sequelize.close();
    }
};

startApp();

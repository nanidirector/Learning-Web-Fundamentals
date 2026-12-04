
const Student = require('../models/Student');

// INSERT
const insertStudent = async () => {
    const student = await Student.create({
        name: 'MS Dhoni',
        email: 'virat@gmail.com',
        age: 45
    });

    console.log('Student inserted:', student.toJSON());
};

// READ ALL
const getAllStudents = async () => {
    const students = await Student.findAll();

    console.log('All students:', students.map(student => student.toJSON()));
};

// READ BY PRIMARY KEY
const getStudentById = async (id) => {
    const student = await Student.findByPk(id);

    console.log('Student found:', student ? student.toJSON() : 'Not found');
};

// UPDATE
const updateStudent = async (id) => {
    const [updatedRows] = await Student.update(
        { age: 46 },
        { where: { id } }
    );

    console.log('Updated rows:', updatedRows);
};

// DELETE
const deleteStudent = async (id) => {
    const deletedRows = await Student.destroy({
        where: { id }
    });

    console.log('Deleted rows:', deletedRows);
};

module.exports = {
    insertStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};

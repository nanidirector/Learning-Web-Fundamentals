const sequelize = require("./config/database");
const { Student, Course } = require("./models");

async function main() {
    try {
        await sequelize.authenticate();

        console.log("Database connected successfully.");

        await sequelize.sync();

        console.log("Tables created successfully.");

        await sequelize.transaction(async (transaction) => {
            const [student1] = await Student.findOrCreate({
                where: { email: "nikhil@example.com" },
                defaults: { name: "Nikhil" },
                transaction
            });

            const [student2] = await Student.findOrCreate({
                where: { email: "rahul@example.com" },
                defaults: { name: "Rahul" },
                transaction
            });

            const [course1] = await Course.findOrCreate({
                where: { name: "JavaScript" },
                defaults: {
                    description: "Learn JavaScript programming"
                },
                transaction
            });

            const [course2] = await Course.findOrCreate({
                where: { name: "MySQL" },
                defaults: {
                    description: "Learn relational databases"
                },
                transaction
            });

            await student1.addCourses(
                [course1, course2],
                { transaction }
            );

            await student2.addCourse(
                course1,
                { transaction }
            );
        });

        console.log("Enrollments created successfully.");

        const students = await Student.findAll({
            include: {
                model: Course,
                through: {
                    attributes: []
                }
            }
        });

        console.log(JSON.stringify(students, null, 2));

    } catch (error) {
        console.error("Error:", error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

main();
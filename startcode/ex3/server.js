const express = require("express");
const sequelize = require("./config/database");

const Student = require("./models/Student");
const Class = require("./models/Class");
const AttendanceRecord = require("./models/AttendanceRecord");

const attendanceRoutes = require("./routes/attendance");

const app = express();

app.use(express.json());


// Relationships

Student.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Student);

Class.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Class);


// Sample Data

async function startServer() {

    await sequelize.sync({ force: true });

    const student1 = await Student.create({
        name: "John"
    });

    const student2 = await Student.create({
        name: "Alice"
    });

    const class1 = await Class.create({
        className: "Database"
    });

    const class2 = await Class.create({
        className: "Web Programming"
    });

    await AttendanceRecord.create({
        StudentId: student1.id,
        ClassId: class1.id,
        date: "2025-06-17",
        status: "Present"
    });

    await AttendanceRecord.create({
        StudentId: student2.id,
        ClassId: class2.id,
        date: "2025-06-17",
        status: "Absent"
    });

    app.use("/", attendanceRoutes);

    app.listen(3000, () => {

        console.log("Server running at http://localhost:3000");

    });

}

startServer();
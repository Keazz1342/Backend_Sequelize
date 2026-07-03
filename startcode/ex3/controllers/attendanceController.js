const Student = require("../models/Student");
const Class = require("../models/Class");
const AttendanceRecord = require("../models/AttendanceRecord");

// Mark attendance
exports.markAttendance = async (req, res) => {

    try {

        const { studentId, classId, date, status } = req.query;

        const attendance = await AttendanceRecord.create({
            StudentId: studentId,
            ClassId: classId,
            date,
            status
        });

        res.json(attendance);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};


// Get attendance by date
exports.getAttendance = async (req, res) => {

    try {

        const { studentId, date } = req.query;

        const attendance = await AttendanceRecord.findOne({

            where: {
                StudentId: studentId,
                date
            },

            include: [Student, Class]

        });

        res.json(attendance);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};


// Attendance for one class
exports.getClassAttendance = async (req, res) => {

    try {

        const records = await AttendanceRecord.findAll({

            where: {
                ClassId: req.params.id
            },

            include: Student

        });

        res.json(records);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};


// Student attendance summary
exports.getStudentSummary = async (req, res) => {

    try {

        const records = await AttendanceRecord.findAll({

            where: {
                StudentId: req.params.id
            },

            include: Class

        });

        res.json(records);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};
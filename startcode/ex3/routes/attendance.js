const express = require("express");

const router = express.Router();

const attendanceController = require("../controllers/attendanceController");

router.post(
    "/attendance",
    attendanceController.markAttendance
);

router.get(
    "/attendance",
    attendanceController.getAttendance
);

router.get(
    "/classes/:id/attendance",
    attendanceController.getClassAttendance
);

router.get(
    "/students/:id/attendance",
    attendanceController.getStudentSummary
);

module.exports = router;
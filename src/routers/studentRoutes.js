const express = require('express');
const router = express.Router();
const { addStudent, getAllStudents, getStudentById, updateStudentGrade, deleteStudent, searchByName, classStrength, passFailCheck } = require('../controllers/studentController');


router.post('/students', addStudent);

router.get('/students', getAllStudents);

router.get('/students/:id', getStudentById);

router.put('/students/:id', updateStudentGrade);

router.delete('/students/:id', deleteStudent);

router.get('/students/search/:name', searchByName);

router.get('/students/count', classStrength);

router.get('/students/passfail/:id', passFailCheck);

module.exports = router;

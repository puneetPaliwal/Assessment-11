const express = require('express');

const router = express.Router();

const studentController = require('../controllers/studentController');


router.get('/students', studentController.getStudents);

router.get('/students/add', studentController.addForm);

router.post('/students/add', studentController.addStudent);

router.get('/students/view/:id', studentController.viewStudent);

router.get('/students/edit/:id', studentController.editForm);

router.put('/students/update/:id', studentController.updateStudent);

router.delete('/students/delete/:id', studentController.deleteStudent);


module.exports = router;
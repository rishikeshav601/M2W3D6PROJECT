let students = [];

//Add Student
const addStudent = (req, res) => {
    const { id, name, grade } = req.body;
    students.push({ id, name, grade });
    res.status(201).json({ message: 'Student added', student: { id, name, grade } });
};

//Get All Students
const getAllStudents = (req, res) => {
    res.json(students);
};

//Get Student by ID
const getStudentById = (req, res) => {
    const { id } = req.params;
    const student = students.find(s => s.id === id);
    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
};

//Update Student Grade
const updateStudentGrade = (req, res) => {
    const { id } = req.params;
    const { grade } = req.body;
    const student = students.find(s => s.id === id);
    if (student) {
        student.grade = grade;
        res.json({ message: 'Student grade updated', student });
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
};

//Delete Student by ID
const deleteStudent = (req, res) => {
    const { id } = req.params;
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students.splice(index, 1);
        res.json({ message: 'Student deleted' });
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
};

//Search by Name
const searchByName = (req, res) => {
    const { name } = req.params;
    const result = students.filter(s => s.name.toLowerCase().includes(name.toLowerCase()));
    res.json(result);
};

//Class Strength
const classStrength = (req, res) => {
    res.json({ count: students.length });
};

//PassFail Check (pass if grade >=50)
const passFailCheck = (req, res) => {
    const { id } = req.params;
    const student = students.find(s => s.id === id);
    if (student) {
        const passed = student.grade >= 50;
        res.json({ student, status: passed ? 'Pass' : 'Fail' });
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
};

module.exports = { addStudent, getAllStudents, getStudentById, updateStudentGrade, deleteStudent, searchByName, classStrength, passFailCheck };

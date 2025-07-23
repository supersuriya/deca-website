// Database utility functions for managing student points
const DB = {
    // Initialize the database if it doesn't exist
    init() {
        if (!localStorage.getItem('students')) {
            localStorage.setItem('students', JSON.stringify([]));
        }
        if (!localStorage.getItem('pointsHistory')) {
            localStorage.setItem('pointsHistory', JSON.stringify([]));
        }
    },

    // Get all students
    getStudents() {
        return JSON.parse(localStorage.getItem('students') || '[]');
    },

    // Add a new student
    addStudent(name, email) {
        const students = this.getStudents();
        const newStudent = {
            id: Date.now().toString(),
            name,
            email,
            points: 0,
            createdAt: new Date().toISOString()
        };
        students.push(newStudent);
        localStorage.setItem('students', JSON.stringify(students));
        return newStudent;
    },

    // Update student points
    updatePoints(studentId, newPoints, reason) {
        const students = this.getStudents();
        const student = students.find(s => s.id === studentId);
        if (student) {
            const oldPoints = student.points;
            student.points = newPoints;
            localStorage.setItem('students', JSON.stringify(students));
            
            // Add to history
            this.addToHistory(studentId, oldPoints, newPoints, reason);
            return true;
        }
        return false;
    },

    // Edit student details
    editStudent(studentId, newName, newEmail) {
        const students = this.getStudents();
        const student = students.find(s => s.id === studentId);
        if (student) {
            student.name = newName;
            student.email = newEmail;
            localStorage.setItem('students', JSON.stringify(students));
            return true;
        }
        return false;
    },

    // Delete student
    deleteStudent(studentId) {
        const students = this.getStudents();
        const index = students.findIndex(s => s.id === studentId);
        if (index !== -1) {
            students.splice(index, 1);
            localStorage.setItem('students', JSON.stringify(students));
            return true;
        }
        return false;
    },

    // Get points history
    getHistory() {
        return JSON.parse(localStorage.getItem('pointsHistory') || '[]');
    },

    // Add entry to points history
    addToHistory(studentId, oldPoints, newPoints, reason) {
        const history = this.getHistory();
        const student = this.getStudents().find(s => s.id === studentId);
        history.push({
            id: Date.now().toString(),
            studentId,
            studentName: student.name,
            oldPoints,
            newPoints,
            reason,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('pointsHistory', JSON.stringify(history));
    },

    // Get history for specific student
    getStudentHistory(studentId) {
        const history = this.getHistory();
        return history.filter(h => h.studentId === studentId);
    }
};

// Initialize database on load
DB.init(); 
 let students = [];
        let matricCounter = 100000;

        function generateMatricNo() {
            matricCounter++;
            const year = new Date().getFullYear();
            return `${year}${matricCounter}`;
        }

        document.getElementById('studentForm').addEventListener('submit', function (e) {
            e.preventDefault();

            const student = {
                matricNo: generateMatricNo(),
                firstName: document.getElementById('firstname').value,
                lastName: document.getElementById('lastname').value,
                email: document.getElementById('email').value,
                course: document.getElementById('courses').value,
                gender: document.getElementById('gender').value
            };

            students.push(student);
            displayStudents();
            this.reset();
        });

        function displayStudents() {
            const tableBody = document.getElementById('studentTable');
            const studentCount = document.getElementById('studentCount');

            if (students.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="7" class="no-records">No students registered yet</td></tr>';
                studentCount.textContent = 'Total Students: 0';
                return;
            }

            studentCount.textContent = `Total Students: ${students.length}`;

            tableBody.innerHTML = students.map((student, index) => `
                <tr>
                    <td>${student.matricNo}</td>
                    <td>${student.firstName}</td>
                    <td>${student.lastName}</td>
                    <td>${student.email}</td>
                    <td>${student.course}</td>
                    <td>${student.gender}</td>
                    <td>
                        <button class="btn-delete" onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
            `).join('');
        }

        function deleteStudent(index) {
            if (confirm('Are you sure you want to delete this student?')) {
                students.splice(index, 1);
                displayStudents();
            }
        }
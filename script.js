
// Load saved students when website opens
let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}
function addStudent() {
    document.getElementById("studentModal").style.display = "flex";
}

function closeStudentForm() {
    document.getElementById("studentModal").style.display = "none";
}

function saveStudentForm() {
    let name = document.getElementById("studentName").value.trim();
    let id = document.getElementById("studentId").value.trim();
    let course = document.getElementById("studentCourse").value.trim();
    let email = document.getElementById("studentEmail").value.trim();
    let phone = document.getElementById("studentPhone").value.trim();

    if (!name || !id || !course || !email || !phone) {
        alert("Please fill all fields!");
        return;
    }

    if (students.some(student => student.id.toLowerCase() === id.toLowerCase())) {
        alert("Student ID already exists!");
        return;
    }

    students.push({ name, id, course, email, phone });

    saveStudents();
    displayStudents();
    closeStudentForm();

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("studentCourse").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentPhone").value = "";

    alert("Student added successfully!");
}


function displayStudents() {
    let search = document.getElementById("search").value.toLowerCase();
    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach((student, index) => {
        if (
            student.name.toLowerCase().includes(search) ||
            student.id.toLowerCase().includes(search)
        ) {
            list.innerHTML += `
                <tr>
                    <td>${escapeHTML(student.name)}</td>
                    <td>${escapeHTML(student.id)}</td>
                    <td>${escapeHTML(student.course)}</td>
                    <td>${escapeHTML(student.email)}</td>
                    <td>${escapeHTML(student.phone)}</td>
                    <td>
                        <button onclick="deleteStudent(${index})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        }
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    saveStudents();
    displayStudents();
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Display saved students when page loads
displayStudents();

function displayStudents() {
    let search = document.getElementById("search").value.toLowerCase();
    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach((student, index) => {
        if (
            student.name.toLowerCase().includes(search) ||
            student.id.toLowerCase().includes(search)
        ) {
            list.innerHTML += `
                <tr>
                    <td>${escapeHTML(student.name)}</td>
                    <td>${escapeHTML(student.id)}</td>
                    <td>${escapeHTML(student.course)}</td>
                    <td>${escapeHTML(student.email)}</td>
                    <td>${escapeHTML(student.phone)}</td>
                    <td>
                        <button onclick="editStudent(${index})">Edit</button>
                        <button onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
            `;
        }
    });
    updateStats();
}

let editingIndex = null;

function editStudent(index) {
    editingIndex = index;

    let student = students[index];

    document.getElementById("editName").value = student.name;
    document.getElementById("editId").value = student.id;
    document.getElementById("editCourse").value = student.course;
    document.getElementById("editEmail").value = student.email;
    document.getElementById("editPhone").value = student.phone;

    document.getElementById("editModal").style.display = "flex";
}

function closeEditForm() {
    document.getElementById("editModal").style.display = "none";
}

function saveEditStudent() {
    let name = document.getElementById("editName").value.trim();
    let id = document.getElementById("editId").value.trim();
    let course = document.getElementById("editCourse").value.trim();
    let email = document.getElementById("editEmail").value.trim();
    let phone = document.getElementById("editPhone").value.trim();

    if (!name || !id || !course || !email || !phone) {
        alert("Please fill all fields!");
        return;
    }

    let duplicate = students.some((s, i) =>
        i !== editingIndex &&
        s.id.toLowerCase() === id.toLowerCase()
    );

    if (duplicate) {
        alert("Student ID already exists!");
        return;
    }

    students[editingIndex] = { name, id, course, email, phone };

    saveStudents();
    displayStudents();
    closeEditForm();

    alert("Student updated successfully!");
}

function updateStats() {
    document.getElementById("totalStudents").textContent =
        students.length;

    let courses = [...new Set(
        students.map(student => student.course.toLowerCase())
    )];

    document.getElementById("totalCourses").textContent =
        courses.length;
}

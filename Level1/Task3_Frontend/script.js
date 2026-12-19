
let students = [];

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");
const searchInput = document.getElementById("searchInput");

function displayStudents(data = students) {
    studentList.innerHTML = "";

    studentCount.textContent = students.length;

    data.forEach((student, index) => {
        const studentDiv = document.createElement("div");
        studentDiv.className = "student-item";

        const details = document.createElement("span");
        details.textContent =
            `${student.name} | ${student.email} | ${student.course}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            students.splice(index, 1);
            displayStudents();
        });

        studentDiv.appendChild(details);
        studentDiv.appendChild(deleteButton);

        studentList.appendChild(studentDiv);
    });
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const course = document.getElementById("studentCourse").value.trim();

    students.push({
        name: name,
        email: email,
        course: course
    });

    studentForm.reset();
    displayStudents();
});

searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText) ||
        student.course.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

displayStudents();

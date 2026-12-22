fetch("student.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load student data");
        }
        return response.json();
    })
    .then(data => {

        document.getElementById("studentName").textContent =
            data.name;

        document.getElementById("studentCourse").textContent =
            data.course;

        document.getElementById("aboutText").textContent =
            data.about;

        document.getElementById("educationText").textContent =
            data.education;

        document.getElementById("emailText").textContent =
            "Email: " + data.email;

        document.getElementById("locationText").textContent =
            "Location: " + data.location;

        const skillsList =
            document.getElementById("skillsList");

        data.skills.forEach(skill => {
            const li = document.createElement("li");
            li.textContent = skill;
            skillsList.appendChild(li);
        });

    })
    .catch(error => {
        console.error(error);
        document.getElementById("aboutText").textContent =
            "Student data could not be loaded.";
    });
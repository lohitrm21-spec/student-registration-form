
const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    const school = document.getElementById("school").value.trim();
    const tenth = document.getElementById("tenth").value;
    const college = document.getElementById("college").value.trim();
    const twelfth = document.getElementById("twelfth").value;

    const course = document.getElementById("course").value;
    const semester = document.getElementById("semester").value;

    const agree = document.getElementById("agree").checked;

    const message = document.getElementById("message");

    message.style.color = "red";

    if (
        !name || !dob || !gender || !email ||
        !phone || !address || !school || !tenth ||
        !college || !twelfth || !course || !semester
    ) {
        message.textContent = "Please fill in all required fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        message.textContent = "Enter a valid 10-digit mobile number.";
        return;
    }

    if (Number(tenth) < 0 || Number(tenth) > 100 ||
        Number(twelfth) < 0 || Number(twelfth) > 100) {
        message.textContent = "Percentage must be between 0 and 100.";
        return;
    }

    if (!agree) {
        message.textContent = "Please accept the declaration.";
        return;
    }

    message.style.color = "green";

    message.textContent =
        "Application submitted successfully!";

    console.log("Student Name:", name);
    console.log("Email:", email);
    console.log("Course:", course);
    console.log("Semester:", semester);

});

form.addEventListener("reset", function() {
    document.getElementById("message").textContent = "";
});

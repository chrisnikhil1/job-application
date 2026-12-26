function submitForm() {
    // Clear previous error message
    document.getElementById("errorMsg").innerText = "";

    // Get all input values
    const name = document.getElementById("name").value.trim();
    const firstName = document.getElementById("first_name").value.trim();
    const lastName = document.getElementById("last_name").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const mobile = document.getElementById("mobile_number").value.trim();
    const address = document.getElementById("address").value.trim();
    const fathersName = document.getElementById("fathers_name").value.trim();
    const email = document.getElementById("email").value.trim();
    const tenthMarks = document.getElementById("tenth_marks").value.trim();
    const interMarks = document.getElementById("inter_marks").value.trim();
    const btechGrade = document.getElementById("btech_grade").value.trim();
    const btechYear = document.getElementById("btech_year").value.trim();
    const country = document.getElementById("country").value;
    const language = document.getElementById("languages").value;
    const codingLang = document.querySelector('input[name="color_choice"]:checked');
    const declaration = document.getElementById("declaration").checked;

    // Validation
    if (!name || !firstName || !lastName) {
        showError("Please enter your full name.");
        return;
    }

    if (!gender) {
        showError("Please select your gender.");
        return;
    }

    if (!mobile || !/^\d{10}$/.test(mobile)) {
        showError("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (!address) {
        showError("Please enter your address.");
        return;
    }

    if (!fathersName) {
        showError("Please enter your father's name.");
        return;
    }

    if (!email || !validateEmail(email)) {
        showError("Please enter a valid email address.");
        return;
    }

    if (
        !tenthMarks ||
        isNaN(tenthMarks) ||
        tenthMarks < 0 ||
        tenthMarks > 100
    ) {
        showError("Please enter valid 10th marks (0-100).");
        return;
    }

    if (
        !interMarks ||
        isNaN(interMarks) ||
        interMarks < 0 ||
        interMarks > 100
    ) {
        showError("Please enter valid Inter marks (0-100).");
        return;
    }

    if (!btechGrade) {
        showError("Please enter your B Tech grade.");
        return;
    }

    if (!btechYear || !/^\d{4}$/.test(btechYear)) {
        showError("Please enter a valid 4-digit B Tech passing year.");
        return;
    }

    if (!country) {
        showError("Please select your country.");
        return;
    }

    if (!language) {
        showError("Please select your language.");
        return;
    }

    if (!codingLang) {
        showError("Please select your coding language.");
        return;
    }

    if (!declaration) {
        showError("Please accept the declaration.");
        return;
    }

    // Create data object
    const formData = {
        name: name,
        firstName: firstName,
        lastName: lastName,
        gender: gender.value,
        mobileNumber: mobile,
        address: address,
        fathersName: fathersName,
        email: email,
        tenthMarks: parseFloat(tenthMarks),
        interMarks: parseFloat(interMarks),
        btechGrade: btechGrade,
        btechYear: parseInt(btechYear),
        country: country,
        language: language,
        codingLanguage: codingLang.value,
        declarationAccepted: declaration
    };

    console.log("Submitting form data:", formData);

    // Send data to your local Node.js server
    fetch("/submit-form", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Server error");
            }
            return response.json();
        })
        .then(data => {
            alert(data.message);

            // Reset text inputs
            document.getElementById("name").value = "";
            document.getElementById("first_name").value = "";
            document.getElementById("last_name").value = "";
            document.getElementById("mobile_number").value = "";
            document.getElementById("address").value = "";
            document.getElementById("fathers_name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("tenth_marks").value = "";
            document.getElementById("inter_marks").value = "";
            document.getElementById("btech_grade").value = "";
            document.getElementById("btech_year").value = "";

            // Reset dropdowns
            document.getElementById("country").value = "";
            document.getElementById("languages").value = "";

            // Reset gender
            const genderChecked =
                document.querySelector('input[name="gender"]:checked');

            if (genderChecked) {
                genderChecked.checked = false;
            }

            // Reset coding language
            const codingChecked =
                document.querySelector('input[name="color_choice"]:checked');

            if (codingChecked) {
                codingChecked.checked = false;
            }

            // Reset declaration
            document.getElementById("declaration").checked = false;

            // Clear error message
            document.getElementById("errorMsg").innerText = "";
        })
        .catch(err => {
            console.error("Error:", err);
            showError("Failed to submit form. Make sure the server is running.");
        });
}

// Show validation error
function showError(msg) {
    document.getElementById("errorMsg").innerText = msg;
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
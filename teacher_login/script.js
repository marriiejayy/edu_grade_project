document.getElementById('email') = "block"

function loginPage() {
    let userName = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    userName = userName.trim();
    password = password.trim();

    // General validation
    if (userName === "" || password === "") {
        alert("Please fill in both username and password");
        return;
    }

    // Check for either teacher mode or student mode
    let isStudentMode = document.querySelector('h2').textContent === "Student Login";
    
    if (isStudentMode) {
        // Student login validation
        if (userName === "alice@example.com" && password === "student123") {
            console.log("Student login successful!");
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userName", userName);
            localStorage.setItem("userRole", "student");
            alert("Student login successful!");
            window.location.href = "";
        } else {
            alert("Wrong student ID or password. Please try again!");
            document.getElementById('password').value = "";
        }
    } else {
        // Teacher login validation
        if (userName === "admin" && password === "admin123") {
            console.log("Login successful!");
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userName", userName);
            localStorage.setItem("userRole", "teacher");
            alert("Login successful!");
            window.location.href = "dashboard.html";
        } else {
            alert("Wrong username or password. Please try again!");
            document.getElementById('password').value = "";
        }
    }
}

// This function switches between teacher and student login
function switchLoginTab() {
    let button = document.getElementById('button-loginTwo');
    
    // Change the button text
    button.textContent = "Login as Teacher";
    
    // Change the button color
    button.style.backgroundColor = 'white';
    
    // Change the page title to Student Login
    let title = document.querySelector('h2');
    title.textContent = "Student Login";
    
    // Change the description
    let description = document.querySelector('p');
    description.textContent = "Access your student portal.";
    
    // Change the username label
    let usernameLabel = document.querySelector('.username-details label');
    usernameLabel.textContent = "E-mail";
    
    console.log("Switched to student login");
}

// This makes the eye icon work to show/hide password
document.addEventListener('DOMContentLoaded', function() {
    // Get the eye icon and password input
    let eyeIcon = document.querySelector('.fa-eye');
    let passwordInput = document.getElementById('password');
    
    // When eye icon is clicked
    eyeIcon.addEventListener('click', function() {
        // If password is hidden, show it
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
        } else {
            // If password is visible, hide it
            passwordInput.type = 'password';
            eyeIcon.classList.remove('fa-eye-slash');
            eyeIcon.classList.add('fa-eye');
        }
    });
    
    // Allow pressing Enter key to login
    passwordInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            loginPage();
        }
    });
});
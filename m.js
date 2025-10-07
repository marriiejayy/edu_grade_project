
// function loginPage() {
//     let userName = document.getElementById('username').value.trim();
//     let password = document.getElementById('password').value.trim();

//     // validation
//     if (!userName || !password) {
//         showMessage("Kindly enter both username and password", "error");
//         return;
//     }
//     if (userName.length < 3 || password.length < 6) {
//         showMessage("Username must be at least 3 characters and password at least 6 characters", "error");
//         return;
//     }

//     if (userName === "admin" && password === "admin123") {
//         console.log("Login successful!");
        
//         //  localStorage 
//         const loginData = {
//             isLoggedIn: "true",
//             userName: userName,
//             loginTimestamp: new Date().toISOString(),
//             userRole: "admin"
//         };
        
//         // Store all data at once
//         Object.keys(loginData).forEach(key => {
//             localStorage.setItem(key, loginData[key]);
//         });
        
//         showMessage("Login successful! Redirecting...", "success");
        
//         setTimeout(() => {
//             window.location.href = "dashboard.html"; 
//         }, 1500);
        
//     } else {
//         console.warn(`Failed login attempt for username: ${userName}`);
//         showMessage("Invalid credentials, please try again!", "error");
        
//         // Clear password field for security
//         document.getElementById('password').value = "";
        
//         // Add focus back to username field
//         document.getElementById('username').focus();
//     }
// }

// // Helper function for displaying messages
// function showMessage(message, type) {
//     // Remove existing messages
//     const existingMessage = document.querySelector('.login-message');
//     if (existingMessage) {
//         existingMessage.remove();
//     }
    
//     // Create new message element
//     const messageDiv = document.createElement('div');
//     messageDiv.className = `login-message ${type}`;
//     messageDiv.textContent = message;
//     messageDiv.style.cssText = `
//         padding: 12px;
//         margin: 10px 0;
//         border-radius: 4px;
//         text-align: center;
//         font-weight: bold;
//         ${type === 'error' ? 'background-color: #ffeaea; color: #d63031; border: 1px solid #d63031;' : ''}
//         ${type === 'success' ? 'background-color: #eaffea; color: #00b894; border: 1px solid #00b894;' : ''}
//     `;
    
//     // Insert message above login form
//     const loginForm = document.querySelector('.login-form') || document.body;
//     loginForm.insertBefore(messageDiv, loginForm.firstChild);
    
//     // Auto-remove success messages after 3 seconds
//     if (type === 'success') {
//         setTimeout(() => {
//             messageDiv.remove();
//         }, 3000);
//     }
// }

// let currentLoginType = 'student'; // 'student' or 'teacher'

// function switchLoginTab() {
//     const button = document.getElementById('botton-loginTwo');
//     const formTitle = document.getElementById('login-title') || document.querySelector('h1');
//     const usernameLabel = document.getElementById('username-label') || document.querySelector('label[for="username"]');
    
//     // Toggle between student and teacher login
//     if (currentLoginType === 'student') {
//         // Switch to teacher login
//         currentLoginType = 'teacher';
//         button.textContent = "Login as Student";
//         button.style.color = '#3498db';
//         button.style.fontSize = '16px';
//         button.style.fontWeight = '600';
        
//         // Update form appearance
//         if (formTitle) formTitle.textContent = "Teacher Login";
//         if (usernameLabel) usernameLabel.textContent = "Teacher ID";
        
//         // Change button style to indicate active state
//         button.style.backgroundColor = '#f8f9fa';
//         button.style.border = '2px solid #3498db';
//         button.style.borderRadius = '4px';
//         button.style.padding = '8px 16px';
        
//         console.log("Switched to teacher login mode");
        
//     } else {
//         // Switch to student login
//         currentLoginType = 'student';
//         button.textContent = "Login as Teacher";
//         button.style.color = '#e74c3c';
//         button.style.fontSize = '16px';
//         button.style.fontWeight = '600';
        
//         // Update form appearance
//         if (formTitle) formTitle.textContent = "Student Login";
//         if (usernameLabel) usernameLabel.textContent = "Student ID";
        
//         // Change button style
//         button.style.backgroundColor = '#f8f9fa';
//         button.style.border = '2px solid #e74c3c';
//         button.style.borderRadius = '4px';
//         button.style.padding = '8px 16px';
        
//         console.log("Switched to student login mode");
//     }
    
//     // Clear form fields when switching
//     document.getElementById('username').value = "";
//     document.getElementById('password').value = "";
    
//     // Remove any existing messages
//     const existingMessage = document.querySelector('.login-message');
//     if (existingMessage) {
//         existingMessage.remove();
//     }
    
//     // Store current login type
//     localStorage.setItem('preferredLoginType', currentLoginType);
// }

// // Load preferred login type on page load
// document.addEventListener('DOMContentLoaded', function() {
//     const savedLoginType = localStorage.getItem('preferredLoginType');
//     if (savedLoginType === 'teacher') {
//         switchLoginTab(); // Switch to teacher view if that was the last used
//     }
// });



// // script.js
// let currentLoginType = 'teacher'; // Default is teacher
// let loginAttempts = 0;
// const maxAttempts = 5;
// const lockoutTime = 15 * 60 * 1000; // 15 minutes

// // Initialize on page load
// document.addEventListener('DOMContentLoaded', function() {
//     // Load saved login type preference
//     const savedLoginType = localStorage.getItem('preferredLoginType');
//     if (savedLoginType === 'student') {
//         switchLoginTab(); // Switch to student view if that was the last used
//     }
    
//     // Load login attempts from localStorage
//     const savedAttempts = localStorage.getItem('loginAttempts');
//     if (savedAttempts) {
//         loginAttempts = parseInt(savedAttempts);
//     }
    
//     // Add event listener for Enter key
//     document.getElementById('password').addEventListener('keypress', function(e) {
//         if (e.key === 'Enter') {
//             loginPage();
//         }
//     });
    
//     // Add eye icon functionality for password visibility
//     const eyeIcon = document.querySelector('.fa-eye');
//     const passwordInput = document.getElementById('password');
    
//     eyeIcon.addEventListener('click', function() {
//         if (passwordInput.type === 'password') {
//             passwordInput.type = 'text';
//             eyeIcon.classList.remove('fa-eye');
//             eyeIcon.classList.add('fa-eye-slash');
//         } else {
//             passwordInput.type = 'password';
//             eyeIcon.classList.remove('fa-eye-slash');
//             eyeIcon.classList.add('fa-eye');
//         }
//     });
    
//     // Check if user is already logged in
//     checkExistingLogin();
// });

// function loginPage() {
//     let userName = document.getElementById('username').value.trim();
//     let password = document.getElementById('password').value.trim();

//     // Check if user is temporarily locked out
//     const lockoutUntil = localStorage.getItem('loginLockoutUntil');
//     if (lockoutUntil && Date.now() < parseInt(lockoutUntil)) {
//         const minutesLeft = Math.ceil((parseInt(lockoutUntil) - Date.now()) / 60000);
//         showMessage(`Too many failed attempts. Try again in ${minutesLeft} minutes.`, "error");
//         return;
//     }

//     // Input validation
//     if (!userName || !password) {
//         showMessage("Kindly enter both username and password", "error");
//         return;
//     }

//     // Input sanitization (basic)
//     if (userName.length < 3 || password.length < 6) {
//         showMessage("Username must be at least 3 characters and password at least 6 characters", "error");
//         return;
//     }

//     // Prevent HTML injection
//     if (/<[^>]*>/.test(userName) || /<[^>]*>/.test(password)) {
//         showMessage("Invalid characters detected", "error");
//         return;
//     }

//     // Authentication logic based on login type
//     let isValidLogin = false;
//     let userRole = currentLoginType;
    
//     if (currentLoginType === 'teacher') {
//         // Teacher credentials
//         if (userName === "admin" && password === "admin123") {
//             isValidLogin = true;
//             userRole = "teacher";
//         }
//     } else {
//         // Student credentials (example - you can add actual student validation)
//         if (userName === "student" && password === "student123") {
//             isValidLogin = true;
//             userRole = "student";
//         }
//     }

//     if (isValidLogin) {
//         console.log("Login successful!");
        
//         // Enhanced localStorage management
//         const loginData = {
//             isLoggedIn: "true",
//             userName: userName,
//             userRole: userRole,
//             loginTimestamp: new Date().toISOString(),
//             loginType: currentLoginType
//         };
        
//         // Store all data at once
//         Object.keys(loginData).forEach(key => {
//             localStorage.setItem(key, loginData[key]);
//         });
        
//         // Reset login attempts on successful login
//         loginAttempts = 0;
//         localStorage.removeItem('loginAttempts');
//         localStorage.removeItem('loginLockoutUntil');
        
//         showMessage("Login successful! Redirecting...", "success");
        
//         // Add loading state to button
//         const loginBtn = document.getElementById('button-login');
//         loginBtn.disabled = true;
//         loginBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Logging in...';
        
//         // Add delay before redirect for better UX
//         setTimeout(() => {
//             if (userRole === 'teacher') {
//                 window.location.href = "teacher-dashboard.html";
//             } else {
//                 window.location.href = "student-dashboard.html";
//             }
//         }, 2000);
        
//     } else {
//         // Failed login handling
//         console.warn(`Failed login attempt for username: ${userName}`);
        
//         // Increment and track login attempts
//         loginAttempts++;
//         localStorage.setItem('loginAttempts', loginAttempts.toString());
        
//         if (loginAttempts >= maxAttempts) {
//             const lockoutUntil = Date.now() + lockoutTime;
//             localStorage.setItem('loginLockoutUntil', lockoutUntil.toString());
//             showMessage("Too many failed attempts. Account temporarily locked for 15 minutes.", "error");
//         } else {
//             showMessage(`Invalid credentials! ${maxAttempts - loginAttempts} attempts remaining.`, "error");
//         }
        
//         // Clear password field for security
//         document.getElementById('password').value = "";
        
//         // Add focus back to password field
//         document.getElementById('password').focus();
        
//         // Shake animation for error feedback
//         const inputs = document.querySelectorAll('input');
//         inputs.forEach(input => {
//             input.style.animation = 'shake 0.5s ease-in-out';
//             setTimeout(() => {
//                 input.style.animation = '';
//             }, 500);
//         });
//     }
// }

// function switchLoginTab() {
//     const button = document.getElementById('button-loginTwo');
//     const headerTitle = document.querySelector('.header-container h2');
//     const headerSubtitle = document.querySelector('.header-container p');
//     const usernameLabel = document.querySelector('.username-details label');
//     const loginButton = document.getElementById('button-login');
    
//     // Toggle between student and teacher login
//     if (currentLoginType === 'teacher') {
//         // Switch to student login
//         currentLoginType = 'student';
//         button.textContent = "Login as Teacher";
//         button.style.backgroundColor = '#4CAF50';
        
//         // Update form appearance
//         if (headerTitle) headerTitle.textContent = "Student Login";
//         if (headerSubtitle) headerSubtitle.textContent = "Access your student portal.";
//         if (usernameLabel) usernameLabel.textContent = "Student ID";
//         if (loginButton) loginButton.textContent = "Student Login";
        
//         console.log("Switched to student login mode");
        
//     } else {
//         // Switch to teacher login
//         currentLoginType = 'teacher';
//         button.textContent = "Login as Student";
//         button.style.backgroundColor = '#2196F3';
        
//         // Update form appearance
//         if (headerTitle) headerTitle.textContent = "Teacher Login";
//         if (headerSubtitle) headerSubtitle.textContent = "Access your student grade management portal.";
//         if (usernameLabel) usernameLabel.textContent = "Username";
//         if (loginButton) loginButton.textContent = "Login";
        
//         console.log("Switched to teacher login mode");
//     }
    
//     // Store current login type
//     localStorage.setItem('preferredLoginType', currentLoginType);
    
//     // Clear form fields when switching
//     document.getElementById('username').value = "";
//     document.getElementById('password').value = "";
    
//     // Remove any existing messages
//     const existingMessage = document.querySelector('.login-message');
//     if (existingMessage) {
//         existingMessage.remove();
//     }
    
//     // Reset focus to username
//     document.getElementById('username').focus();
// }

// // Helper function for displaying messages
// function showMessage(message, type) {
//     // Remove existing messages
//     const existingMessage = document.querySelector('.login-message');
//     if (existingMessage) {
//         existingMessage.remove();
//     }
    
//     // Create new message element
//     const messageDiv = document.createElement('div');
//     messageDiv.className = `login-message ${type}`;
//     messageDiv.innerHTML = `
//         <i class="fa-solid ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i>
//         ${message}
//     `;
    
//     messageDiv.style.cssText = `
//         padding: 12px 16px;
//         margin: 15px 0;
//         border-radius: 8px;
//         text-align: center;
//         font-weight: 500;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 8px;
//         ${type === 'error' ? 'background-color: #ffeaea; color: #d63031; border: 1px solid #ffcccc;' : ''}
//         ${type === 'success' ? 'background-color: #e8f5e8; color: #2e7d32; border: 1px solid #c8e6c9;' : ''}
//     `;
    
//     // Insert message above the form
//     const mainContainer = document.querySelector('.main-container');
//     const headerContainer = document.querySelector('.header-container');
//     mainContainer.insertBefore(messageDiv, headerContainer.nextSibling);
    
//     // Auto-remove success messages after 3 seconds
//     if (type === 'success') {
//         setTimeout(() => {
//             if (messageDiv.parentNode) {
//                 messageDiv.remove();
//             }
//         }, 3000);
//     }
// }

// // Check if user is already logged in
// function checkExistingLogin() {
//     const isLoggedIn = localStorage.getItem('isLoggedIn');
//     const userRole = localStorage.getItem('userRole');
    
//     if (isLoggedIn === 'true') {
//         const loginTime = localStorage.getItem('loginTimestamp');
//         const currentTime = new Date();
//         const loginDate = new Date(loginTime);
//         const hoursDiff = (currentTime - loginDate) / (1000 * 60 * 60);
        
//         // Auto-logout after 24 hours for security
//         if (hoursDiff < 24) {
//             showMessage(`Welcome back! You are already logged in as ${userRole}.`, "success");
            
//             // Auto-redirect after 2 seconds
//             setTimeout(() => {
//                 if (userRole === 'teacher') {
//                     window.location.href = "teacher-dashboard.html";
//                 } else {
//                     window.location.href = "student-dashboard.html";
//                 }
//             }, 2000);
//         } else {
//             // Session expired
//             localStorage.clear();
//         }
//     }
// }

// // Forgot password functionality
// document.getElementById('forgot')?.addEventListener('click', function(e) {
//     e.preventDefault();
//     const userName = document.getElementById('username').value.trim();
    
//     if (!userName) {
//         showMessage("Please enter your username to reset password", "error");
//         document.getElementById('username').focus();
//         return;
//     }
    
//     showMessage(`Password reset instructions have been sent to ${userName}@school.edu`, "success");
    
//     // Simulate API call for password reset
//     setTimeout(() => {
//         showMessage("Check your email for password reset instructions", "success");
//     }, 1000);
// });

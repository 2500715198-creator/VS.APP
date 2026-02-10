// Handle Login Form Submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const contact = document.getElementById('contact').value;
            
            // Store user data in localStorage
            localStorage.setItem('userName', name);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userContact', contact);
            localStorage.setItem('isLoggedIn', 'true');
            
            // Redirect to welcome page
            window.location.href = 'welcome.html';
        });
    }

    // Display user name on welcome page
    const userNameSpan = document.getElementById('userName');
    if (userNameSpan) {
        const userName = localStorage.getItem('userName');
        if (userName) {
            userNameSpan.textContent = userName;
        } else {
            // Redirect to login if not logged in
            window.location.href = 'login.html';
        }
    }

    // Logout functionality
    const logoutLinks = document.querySelectorAll('a[href="login.html"]');
    const welcomePage = document.querySelector('.welcome-section');
    if (welcomePage && Array.from(logoutLinks).some(link => link.parentElement.textContent.includes('Logout'))) {
        document.querySelectorAll('a[href="login.html"]').forEach(link => {
            if (link.parentElement.textContent.includes('Logout')) {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    localStorage.removeItem('userName');
                    localStorage.removeItem('userEmail');
                    localStorage.removeItem('userContact');
                    localStorage.removeItem('isLoggedIn');
                    window.location.href = 'login.html';
                });
            }
        });
    }
});

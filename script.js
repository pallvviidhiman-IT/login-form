// Add focus animations
const formGroups = document.querySelectorAll('.form-group');
formGroups.forEach(group => {
    const input = group.querySelector('input');
    input.addEventListener('focus', () => {
        group.classList.add('focused');
    });
    input.addEventListener('blur', () => {
        group.classList.remove('focused');
    });
});

// Form submission animation
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector('.login-btn');
    btn.innerHTML = 'Logging in...';
    btn.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        const container = document.querySelector('.login-container');
        container.innerHTML = `
            <div class="success-message">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <h2>Login Successful!</h2>
                <p>Welcome back! Redirecting you...</p>
            </div>
        `;
    }, 1500);
});

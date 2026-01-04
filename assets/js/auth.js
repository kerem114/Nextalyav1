// NEXTALYA Auth Page JavaScript

// Form switching functions - defined globally
window.switchToLogin = function() {
    document.getElementById('loginForm').classList.remove('d-none');
    document.getElementById('registerForm').classList.add('d-none');
    
    // Update URL without page reload
    const newUrl = window.location.pathname + '?mode=login';
    window.history.pushState({}, '', newUrl);
    
    // Add animation
    document.getElementById('loginForm').classList.add('slide-in-right');
    setTimeout(() => {
        document.getElementById('loginForm').classList.remove('slide-in-right');
    }, 600);
};

window.switchToRegister = function() {
    document.getElementById('loginForm').classList.add('d-none');
    document.getElementById('registerForm').classList.remove('d-none');
    
    // Update URL without page reload
    const newUrl = window.location.pathname + '?mode=register';
    window.history.pushState({}, '', newUrl);
    
    // Add animation
    document.getElementById('registerForm').classList.add('slide-in-right');
    setTimeout(() => {
        document.getElementById('registerForm').classList.remove('slide-in-right');
    }, 600);
};

// Password toggle functionality
window.togglePassword = function(inputId) {
    const passwordInput = document.getElementById(inputId);
    const toggleButton = passwordInput.nextElementSibling;
    const icon = toggleButton.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.className = 'bi bi-eye-slash';
    } else {
        passwordInput.type = 'password';
        icon.className = 'bi bi-eye';
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Check URL parameters for initial form mode
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get('mode');
    
    if (mode === 'register') {
        switchToRegister();
    }

    // Password strength checker
    const registerPassword = document.getElementById('registerPassword');
    const strengthBar = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.password-strength small');

    if (registerPassword && strengthBar) {
        registerPassword.addEventListener('input', function() {
            const password = this.value;
            const strength = calculatePasswordStrength(password);
            
            // Update strength bar
            strengthBar.style.width = strength.percentage + '%';
            
            // Update color based on strength
            if (strength.percentage < 30) {
                strengthBar.style.background = '#dc3545'; // Red
                strengthText.textContent = 'Zayıf şifre';
                strengthText.style.color = '#dc3545';
            } else if (strength.percentage < 60) {
                strengthBar.style.background = '#ffc107'; // Yellow
                strengthText.textContent = 'Orta güçlükte şifre';
                strengthText.style.color = '#ffc107';
            } else if (strength.percentage < 80) {
                strengthBar.style.background = '#28a745'; // Green
                strengthText.textContent = 'Güçlü şifre';
                strengthText.style.color = '#28a745';
            } else {
                strengthBar.style.background = '#20c997'; // Teal
                strengthText.textContent = 'Çok güçlü şifre';
                strengthText.style.color = '#20c997';
            }
        });
    }

    function calculatePasswordStrength(password) {
        let score = 0;
        let feedback = [];

        // Length check
        if (password.length >= 8) score += 25;
        else feedback.push('En az 8 karakter');

        // Uppercase check
        if (/[A-Z]/.test(password)) score += 25;
        else feedback.push('büyük harf');

        // Lowercase check
        if (/[a-z]/.test(password)) score += 25;
        else feedback.push('küçük harf');

        // Number check
        if (/\d/.test(password)) score += 25;
        else feedback.push('rakam');

        // Special character bonus
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 10;

        return {
            percentage: Math.min(score, 100),
            feedback: feedback
        };
    }

    // Password confirmation validation
    const confirmPassword = document.getElementById('confirmPassword');
    if (confirmPassword && registerPassword) {
        confirmPassword.addEventListener('input', function() {
            if (this.value !== registerPassword.value) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else {
                this.classList.add('is-valid');
                this.classList.remove('is-invalid');
            }
        });
    }

    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(this.value)) {
                this.classList.add('is-valid');
                this.classList.remove('is-invalid');
            } else if (this.value) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            }
        });
    });

    // Username validation
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.addEventListener('input', function() {
            // Remove invalid characters and convert to lowercase
            this.value = this.value.toLowerCase().replace(/[^a-z0-9_]/g, '');
            
            // Check length
            if (this.value.length >= 3 && this.value.length <= 20) {
                this.classList.add('is-valid');
                this.classList.remove('is-invalid');
            } else if (this.value.length > 0) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            }
        });
    }

    // Form submission handling
    const loginForm = document.querySelector('#loginForm form');
    const registerForm = document.querySelector('#registerForm form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin(this);
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister(this);
        });
    }

    function handleLogin(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        const email = form.querySelector('#loginEmail').value;
        const password = form.querySelector('#loginPassword').value;
        const rememberMe = form.querySelector('#rememberMe').checked;

        // Add loading state
        submitButton.classList.add('loading');
        submitButton.disabled = true;
        submitButton.textContent = 'Giriş yapılıyor...';

        // Simulate API call
        setTimeout(() => {
            // Reset button state
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            submitButton.textContent = 'Giriş Yap';

            // For demo purposes, accept any email/password
            if (email && password) {
                // Store user session (in real app, this would be handled by backend)
                localStorage.setItem('user', JSON.stringify({
                    email: email,
                    rememberMe: rememberMe,
                    loginTime: new Date().toISOString()
                }));

                // Show success message
                showNotification('Giriş başarılı! Yönlendiriliyorsunuz...', 'success');
                
                // Redirect to main app
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showNotification('Lütfen tüm alanları doldurun.', 'error');
            }
        }, 2000);
    }

    function handleRegister(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        const firstName = form.querySelector('#firstName').value;
        const lastName = form.querySelector('#lastName').value;
        const email = form.querySelector('#registerEmail').value;
        const username = form.querySelector('#username').value;
        const password = form.querySelector('#registerPassword').value;
        const confirmPassword = form.querySelector('#confirmPassword').value;
        const agreeTerms = form.querySelector('#agreeTerms').checked;

        // Validation
        if (!firstName || !lastName || !email || !username || !password || !confirmPassword) {
            showNotification('Lütfen tüm zorunlu alanları doldurun.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showNotification('Şifreler eşleşmiyor.', 'error');
            return;
        }

        if (!agreeTerms) {
            showNotification('Kullanım koşullarını kabul etmelisiniz.', 'error');
            return;
        }

        // Add loading state
        submitButton.classList.add('loading');
        submitButton.disabled = true;
        submitButton.textContent = 'Hesap oluşturuluyor...';

        // Simulate API call
        setTimeout(() => {
            // Reset button state
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            submitButton.textContent = 'Hesap Oluştur';

            // Store user session
            localStorage.setItem('user', JSON.stringify({
                firstName: firstName,
                lastName: lastName,
                email: email,
                username: username,
                registerTime: new Date().toISOString()
            }));

            // Show success message
            showNotification('Hesabınız başarıyla oluşturuldu! Yönlendiriliyorsunuz...', 'success');
            
            // Redirect to main app
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 2000);
    }

    // Social login handlers
    const socialButtons = document.querySelectorAll('.social-login .btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.textContent.includes('Google') ? 'Google' : 
                           this.textContent.includes('Facebook') ? 'Facebook' : 'Twitter';
            
            // Add loading state
            this.classList.add('loading');
            this.disabled = true;
            
            // Simulate social login
            setTimeout(() => {
                this.classList.remove('loading');
                this.disabled = false;
                showNotification(`${platform} ile giriş yakında aktif olacak!`, 'info');
            }, 1500);
        });
    });

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="bi bi-${getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="bi bi-x"></i>
                </button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            background: ${getNotificationColor(type)};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
            animation: slideInRight 0.3s ease-out;
            max-width: 400px;
        `;

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    function getNotificationIcon(type) {
        switch (type) {
            case 'success': return 'check-circle-fill';
            case 'error': return 'exclamation-triangle-fill';
            case 'warning': return 'exclamation-circle-fill';
            default: return 'info-circle-fill';
        }
    }

    function getNotificationColor(type) {
        switch (type) {
            case 'success': return '#28a745';
            case 'error': return '#dc3545';
            case 'warning': return '#ffc107';
            default: return '#17a2b8';
        }
    }

    // Add notification animations to head
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100%);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100%);
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 0.25rem;
            border-radius: 4px;
            margin-left: auto;
        }
        
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    `;
    document.head.appendChild(style);

    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(e) {
        const urlParams = new URLSearchParams(window.location.search);
        const mode = urlParams.get('mode');
        
        if (mode === 'register') {
            switchToRegister();
        } else {
            switchToLogin();
        }
    });

    // Auto-focus first input
    const firstInput = document.querySelector('#loginForm input:first-of-type');
    if (firstInput) {
        firstInput.focus();
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Alt + L for login form
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            switchToLogin();
        }
        
        // Alt + R for register form
        if (e.altKey && e.key === 'r') {
            e.preventDefault();
            switchToRegister();
        }
    });

    console.log('NEXTALYA Auth Page loaded successfully! 🔐');
});
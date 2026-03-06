// Application State
let currentScreen = 'splash-screen';
let analysisProgress = 0;
let analysisStep = 0;

// DOM Elements
const screens = {
    splash: document.getElementById('splash-screen'),
    login: document.getElementById('login-screen'),
    home: document.getElementById('home-screen'),
    analysis: document.getElementById('analysis-screen'),
    results: document.getElementById('results-screen')
};

const elements = {
    loginForm: document.querySelector('.login-form'),
    takePhotoBtn: document.getElementById('take-photo-btn'),
    uploadPhotoBtn: document.getElementById('upload-photo-btn'),
    fileInput: document.getElementById('file-input'),
    progressPercentage: document.getElementById('progress-percentage'),
    progressRing: document.querySelector('.progress-ring-circle'),
    moreInfoBtn: document.getElementById('more-info-btn'),
    newAnalysisBtn: document.getElementById('new-analysis-btn'),
    togglePassword: document.querySelector('.toggle-password')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    // Show splash screen for 3 seconds
    setTimeout(() => {
        navigateToScreen('login-screen');
    }, 3000);
}

function setupEventListeners() {
    // Login form submission
    if (elements.loginForm) {
        elements.loginForm.addEventListener('submit', handleLogin);
    }

    // Photo capture buttons
    if (elements.takePhotoBtn) {
        elements.takePhotoBtn.addEventListener('click', handleTakePhoto);
    }

    if (elements.uploadPhotoBtn) {
        elements.uploadPhotoBtn.addEventListener('click', handleUploadPhoto);
    }

    // File input change
    if (elements.fileInput) {
        elements.fileInput.addEventListener('change', handleFileSelect);
    }

    // Results screen buttons
    if (elements.moreInfoBtn) {
        elements.moreInfoBtn.addEventListener('click', handleMoreInfo);
    }

    if (elements.newAnalysisBtn) {
        elements.newAnalysisBtn.addEventListener('click', handleNewAnalysis);
    }

    // Password toggle
    if (elements.togglePassword) {
        elements.togglePassword.addEventListener('click', togglePasswordVisibility);
    }

    // Prevent form submission on enter in input fields
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.type !== 'submit') {
                e.preventDefault();
            }
        });
    });
}

// Navigation Functions
function navigateToScreen(screenId) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        if (screen) {
            screen.classList.remove('active');
        }
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenId;
    }
}

// Event Handlers
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!email || !password) {
        showNotification('يرجى ملء جميع الحقول', 'error');
        return;
    }

    // Add loading state
    const submitBtn = e.target.querySelector('.btn-primary');
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'جاري تسجيل الدخول...';

    // Simulate login process
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> تسجيل الدخول';
        navigateToScreen('home-screen');
    }, 1500);
}

function handleTakePhoto() {
    // In a real app, this would open camera
    showNotification('سيتم فتح الكاميرا...', 'info');
    setTimeout(() => {
        startAnalysis();
    }, 1000);
}

function handleUploadPhoto() {
    elements.fileInput.click();
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        showNotification('تم رفع الصورة بنجاح', 'success');
        setTimeout(() => {
            startAnalysis();
        }, 1000);
    } else {
        showNotification('يرجى اختيار ملف صورة صحيح', 'error');
    }
}

function handleMoreInfo() {
    showNotification('سيتم عرض معلومات إضافية...', 'info');
}

function handleNewAnalysis() {
    // Reset analysis state
    analysisProgress = 0;
    analysisStep = 0;
    resetAnalysisUI();
    navigateToScreen('home-screen');
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = elements.togglePassword.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    }
}

// Analysis Functions
function startAnalysis() {
    navigateToScreen('analysis-screen');
    resetAnalysisUI();
    
    // Start progress animation
    setTimeout(() => {
        animateProgress();
    }, 500);
}

function resetAnalysisUI() {
    analysisProgress = 0;
    analysisStep = 0;
    
    if (elements.progressPercentage) {
        elements.progressPercentage.textContent = '0%';
    }
    
    if (elements.progressRing) {
        elements.progressRing.style.strokeDashoffset = '565'; // Updated for larger circle
        elements.progressRing.classList.remove('active');
    }
    
    // Reset steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('completed');
    });
    
    // Reset dots
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === 0);
    });
}

function animateProgress() {
    const progressInterval = setInterval(() => {
        analysisProgress += Math.random() * 15 + 5; // Random increment between 5-20
        
        if (analysisProgress >= 100) {
            analysisProgress = 100;
            clearInterval(progressInterval);
            
            // Complete final step
            completeStep(3);
            
            // Navigate to results after a short delay
            setTimeout(() => {
                navigateToScreen('results-screen');
            }, 1500);
        }
        
        updateProgressUI();
        updateSteps();
        
    }, 800); // Update every 800ms
}

function updateProgressUI() {
    // Update percentage text
    if (elements.progressPercentage) {
        elements.progressPercentage.textContent = `${Math.round(analysisProgress)}%`;
    }
    
    // Update progress ring
    if (elements.progressRing) {
        const circumference = 2 * Math.PI * 90; // radius = 90 for larger circle
        const offset = circumference - (analysisProgress / 100) * circumference;
        elements.progressRing.style.strokeDashoffset = offset;
        
        if (analysisProgress > 0) {
            elements.progressRing.classList.add('active');
        }
    }
}

function updateSteps() {
    if (analysisProgress >= 30 && analysisStep < 1) {
        completeStep(1);
        updateDots(1);
    }
    
    if (analysisProgress >= 70 && analysisStep < 2) {
        completeStep(2);
        updateDots(2);
    }
    
    if (analysisProgress >= 100 && analysisStep < 3) {
        completeStep(3);
        updateDots(0); // Reset to first dot for completion
    }
}

function completeStep(stepNumber) {
    const step = document.getElementById(`step-${stepNumber}`);
    if (step && !step.classList.contains('completed')) {
        step.classList.add('completed');
        analysisStep = stepNumber;
        
        // Add completion animation
        step.style.transform = 'scale(1.05)';
        setTimeout(() => {
            step.style.transform = 'scale(1)';
        }, 200);
    }
}

function updateDots(activeIndex) {
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === activeIndex);
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: getNotificationColor(type),
        color: 'white',
        padding: '12px 16px',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        zIndex: '1000',
        fontSize: '14px',
        fontWeight: '600',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#10B981';
        case 'error': return '#EF4444';
        case 'warning': return '#F59E0B';
        default: return '#2563EB';
    }
}

// Add smooth scrolling for better UX
function smoothScrollTo(element) {
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Handle screen orientation changes
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        // Recalculate any position-dependent elements
        updateProgressUI();
    }, 100);
});

// Handle visibility change (when user switches tabs)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause any animations if needed
    } else {
        // Resume animations if needed
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key to go back
    if (e.key === 'Escape') {
        if (currentScreen === 'results-screen') {
            handleNewAnalysis();
        } else if (currentScreen === 'analysis-screen') {
            navigateToScreen('home-screen');
        }
    }
    
    // Enter key for primary actions
    if (e.key === 'Enter' && !e.target.matches('input')) {
        const primaryBtn = document.querySelector(`#${currentScreen} .btn-primary`);
        if (primaryBtn && !primaryBtn.disabled) {
            primaryBtn.click();
        }
    }
});

// Touch gesture support for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', function(e) {
    if (!touchStartX || !touchStartY) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const deltaX = touchStartX - touchEndX;
    const deltaY = touchStartY - touchEndY;
    
    // Swipe right to go back (only if horizontal swipe is dominant)
    if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX < -50) {
        if (currentScreen === 'results-screen') {
            handleNewAnalysis();
        } else if (currentScreen === 'analysis-screen') {
            navigateToScreen('home-screen');
        }
    }
    
    touchStartX = 0;
    touchStartY = 0;
});

// Performance optimization: Debounce resize events
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Handle resize-dependent updates
        updateProgressUI();
    }, 250);
});

// Initialize service worker for offline support (if needed)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment if you want to add offline support
        // navigator.serviceWorker.register('/sw.js');
    });
}


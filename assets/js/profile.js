// NEXTALYA Profile page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize profile page if on that page
    if (window.location.pathname.includes('profile.html')) {
        initializeProfilePage();
    }
});

// Profile Page Functionality
function initializeProfilePage() {
    // Profile tab switching
    const profileTabs = document.querySelectorAll('.profile-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    profileTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Remove active class from all tabs
            profileTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(content => content.classList.add('d-none'));
            // Show target tab content
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.remove('d-none');
            }
        });
    });
    
    // Profile actions
    initializeProfileActions();
    
    // Settings modal
    initializeSettingsModal();
}

// Initialize profile actions
function initializeProfileActions() {
    // Follow/Unfollow buttons
    document.querySelectorAll('.btn-follow').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleFollow(this);
        });
    });
    
    // Like buttons
    document.querySelectorAll('.btn-like').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleLike(this);
        });
    });
    
    // Share buttons
    document.querySelectorAll('.btn-share').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            sharePost(this);
        });
    });
    
    // Report buttons
    document.querySelectorAll('.btn-report').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            reportPost(this);
        });
    });
}

// Toggle follow status
function toggleFollow(button) {
    const isFollowing = button.classList.contains('btn-primary');
    
    if (isFollowing) {
        button.classList.remove('btn-primary');
        button.classList.add('btn-outline-primary');
        button.innerHTML = '<i class="bi bi-person-plus me-1"></i>Takip Et';
    } else {
        button.classList.remove('btn-outline-primary');
        button.classList.add('btn-primary');
        button.innerHTML = '<i class="bi bi-person-check me-1"></i>Takip Ediliyor';
    }
    
    // Update follower count
    const followerCount = document.querySelector('.follower-count');
    if (followerCount) {
        const currentCount = parseInt(followerCount.textContent);
        followerCount.textContent = isFollowing ? currentCount - 1 : currentCount + 1;
    }
}

// Toggle like status
function toggleLike(button) {
    const isLiked = button.classList.contains('btn-danger');
    
    if (isLiked) {
        button.classList.remove('btn-danger');
        button.classList.add('btn-outline-danger');
        button.innerHTML = '<i class="bi bi-heart me-1"></i>Beğen';
    } else {
        button.classList.remove('btn-outline-danger');
        button.classList.add('btn-danger');
        button.innerHTML = '<i class="bi bi-heart-fill me-1"></i>Beğenildi';
    }
    
    // Update like count
    const likeCount = button.closest('.post-card').querySelector('.like-count');
    if (likeCount) {
        const currentCount = parseInt(likeCount.textContent);
        likeCount.textContent = isLiked ? currentCount - 1 : currentCount + 1;
    }
}

// Share post
function sharePost(button) {
    const postCard = button.closest('.post-card');
    const postTitle = postCard.querySelector('.post-title')?.textContent || 'Paylaşım';
    
    if (navigator.share) {
        navigator.share({
            title: postTitle,
            text: 'Bu paylaşımı kontrol et!',
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('Başarılı', 'Link panoya kopyalandı!', 'success');
        });
    }
}

// Report post
function reportPost(button) {
    if (confirm('Bu paylaşımı şikayet etmek istediğinizden emin misiniz?')) {
        showToast('Bilgi', 'Şikayetiniz alındı, incelenecek.', 'info');
    }
}

// Initialize settings modal
function initializeSettingsModal() {
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    
    if (settingsBtn && settingsModal) {
        settingsBtn.addEventListener('click', function() {
            const modal = new bootstrap.Modal(settingsModal);
            modal.show();
        });
    }
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            toggleTheme(this.checked);
        });
    }
    
    // Notification settings
    const notificationToggles = document.querySelectorAll('.notification-toggle');
    notificationToggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            updateNotificationSetting(this.dataset.setting, this.checked);
        });
    });
}

// Toggle theme
function toggleTheme(isDark) {
    if (isDark) {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    }
}

// Update notification setting
function updateNotificationSetting(setting, enabled) {
    console.log(`Notification setting ${setting}: ${enabled}`);
    showToast('Başarılı', 'Bildirim ayarları güncellendi.', 'success');
}

// Show toast notification
function showToast(title, message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'primary'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <strong>${title}</strong><br>
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}



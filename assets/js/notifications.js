// NEXTALYA Notifications Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching
    const tabs = document.querySelectorAll('.notification-tab');
    const notifications = document.querySelectorAll('.notification-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');

            const tabType = this.dataset.tab;
            // Show/hide notifications based on tab
            notifications.forEach(notification => {
                if (tabType === 'all') {
                    notification.style.display = 'flex';
                } else {
                    const notificationType = notification.dataset.type;
                    if (tabType === 'likes' && notificationType === 'like') {
                        notification.style.display = 'flex';
                    } else if (tabType === 'comments' && notificationType === 'comment') {
                        notification.style.display = 'flex';
                    } else if (tabType === 'follows' && notificationType === 'follow') {
                        notification.style.display = 'flex';
                    } else {
                        notification.style.display = 'none';
                    }
                }
            });
        });
    });

    // Mark all as read
    const markAllReadBtn = document.getElementById('markAllReadBtn');
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', function() {
            notifications.forEach(notification => {
                notification.classList.remove('unread');
                notification.classList.add('read');
            });
            // Update badge counts
            document.querySelectorAll('.notification-tab .badge').forEach(badge => {
                badge.textContent = '0';
                badge.classList.remove('bg-warning');
                badge.classList.add('bg-secondary');
            });
        });
    }

    // Clear all notifications
    const clearAllBtn = document.getElementById('clearAllBtn');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', function() {
            if (confirm('Tüm bildirimleri silmek istediğinizden emin misiniz?')) {
                const list = document.getElementById('notificationsList');
                if (list) list.innerHTML = '';
                const empty = document.getElementById('emptyState');
                if (empty) empty.classList.remove('d-none');
                const loadMore = document.getElementById('loadMoreNotifications');
                if (loadMore) loadMore.style.display = 'none';
            }
        });
    }

    // Mark individual notification as read when clicked
    notifications.forEach(notification => {
        notification.addEventListener('click', function() {
            this.classList.remove('unread');
            this.classList.add('read');
        });
    });

    // Load more notifications
    const loadMoreBtn = document.getElementById('loadMoreNotifications');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.textContent = 'Yükleniyor...';
            this.disabled = true;
            setTimeout(() => {
                this.textContent = 'Daha Fazla Bildirim Göster';
                this.disabled = false;
                // In a real app, you would load more notifications here
            }, 1000);
        });
    }

    console.log('Notifications page initialized');
});




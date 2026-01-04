// NEXTALYA Collections page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize collections page if on that page
    if (window.location.pathname.includes('collections.html')) {
        initializeCollectionsPage();
    }
});

// Collections Page Functionality
function initializeCollectionsPage() {
    // Collection view switching
    const viewToggle = document.getElementById('viewToggle');
    const gridView = document.getElementById('gridView');
    const listView = document.getElementById('listView');
    
    if (viewToggle) {
        viewToggle.addEventListener('change', function() {
            if (this.checked) {
                // List view
                if (gridView) gridView.classList.add('d-none');
                if (listView) listView.classList.remove('d-none');
            } else {
                // Grid view
                if (gridView) gridView.classList.remove('d-none');
                if (listView) listView.classList.add('d-none');
            }
        });
    }
    
    // Collection actions
    initializeCollectionActions();
    
    // Load more collections
    const loadMoreBtn = document.getElementById('loadMoreCollections');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreCollections);
    }
}

// Initialize collection actions
function initializeCollectionActions() {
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
    
    // Collection delete buttons
    document.querySelectorAll('.btn-delete-collection').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            deleteCollection(this);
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
    const followerCount = button.closest('.collection-card').querySelector('.follower-count');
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
    const likeCount = button.closest('.collection-card').querySelector('.like-count');
    if (likeCount) {
        const currentCount = parseInt(likeCount.textContent);
        likeCount.textContent = isLiked ? currentCount - 1 : currentCount + 1;
    }
}

// Delete collection
function deleteCollection(button) {
    if (confirm('Bu koleksiyonu silmek istediğinizden emin misiniz?')) {
        const collectionCard = button.closest('.collection-card');
        if (collectionCard) {
            collectionCard.style.opacity = '0.5';
            collectionCard.style.pointerEvents = 'none';
            
            // Simulate API call
            setTimeout(() => {
                collectionCard.remove();
                showToast('Başarılı', 'Koleksiyon başarıyla silindi.', 'success');
            }, 1000);
        }
    }
}

// Load more collections
function loadMoreCollections() {
    const loadMoreBtn = document.getElementById('loadMoreCollections');
    if (loadMoreBtn) {
        loadMoreBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Yükleniyor...';
        loadMoreBtn.disabled = true;
    }
    
    // Simulate loading more collections
    setTimeout(() => {
        if (loadMoreBtn) {
            loadMoreBtn.innerHTML = 'Daha Fazla Göster';
            loadMoreBtn.disabled = false;
        }
        // Add more collections here
    }, 1500);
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



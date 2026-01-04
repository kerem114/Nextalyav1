// NEXTALYA Saved page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize saved page if on that page
    if (window.location.pathname.includes('saved.html')) {
        initializeSavedPage();
    }
});

// Saved Page Functionality
function initializeSavedPage() {
    // Remove from saved functionality
    document.querySelectorAll('.btn-remove-saved').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            removeFromSaved(this);
        });
    });
    
    // Move to collection functionality
    document.querySelectorAll('.btn-move-to-collection').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showMoveToCollectionModal(this);
        });
    });
    
    // Bulk actions
    initializeBulkActions();
}

// Remove from saved
function removeFromSaved(button) {
    const savedItem = button.closest('.saved-product-card');
    if (savedItem) {
        savedItem.style.opacity = '0.5';
        savedItem.style.pointerEvents = 'none';
        
        // Simulate API call
        setTimeout(() => {
            savedItem.remove();
            showToast('Başarılı', 'Ürün kaydedilenlerden kaldırıldı.', 'success');
        }, 1000);
    }
}

// Show move to collection modal
function showMoveToCollectionModal(button) {
    // This would open a modal to select collection
    console.log('Move to collection:', button);
    showToast('Bilgi', 'Koleksiyon seçme özelliği yakında eklenecek.', 'info');
}

// Initialize bulk actions
function initializeBulkActions() {
    const selectAllCheckbox = document.getElementById('selectAll');
    const itemCheckboxes = document.querySelectorAll('.item-checkbox');
    const bulkActions = document.getElementById('bulkActions');
    
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            itemCheckboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
            updateBulkActions();
        });
    }
    
    itemCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateBulkActions);
    });
    
    // Bulk delete
    const bulkDeleteBtn = document.getElementById('bulkDelete');
    if (bulkDeleteBtn) {
        bulkDeleteBtn.addEventListener('click', bulkDelete);
    }
    
    // Bulk move to collection
    const bulkMoveBtn = document.getElementById('bulkMove');
    if (bulkMoveBtn) {
        bulkMoveBtn.addEventListener('click', bulkMoveToCollection);
    }
}

// Update bulk actions visibility
function updateBulkActions() {
    const checkedItems = document.querySelectorAll('.item-checkbox:checked');
    const bulkActions = document.getElementById('bulkActions');
    
    if (checkedItems.length > 0) {
        bulkActions.classList.remove('d-none');
    } else {
        bulkActions.classList.add('d-none');
    }
}

// Bulk delete
function bulkDelete() {
    const checkedItems = document.querySelectorAll('.item-checkbox:checked');
    
    if (checkedItems.length === 0) return;
    
    if (confirm(`${checkedItems.length} ürünü kaydedilenlerden kaldırmak istediğinizden emin misiniz?`)) {
        checkedItems.forEach(checkbox => {
            const savedItem = checkbox.closest('.saved-product-card');
            if (savedItem) {
                savedItem.style.opacity = '0.5';
                savedItem.style.pointerEvents = 'none';
                
                setTimeout(() => {
                    savedItem.remove();
                }, 500);
            }
        });
        
        showToast('Başarılı', `${checkedItems.length} ürün kaydedilenlerden kaldırıldı.`, 'success');
    }
}

// Bulk move to collection
function bulkMoveToCollection() {
    const checkedItems = document.querySelectorAll('.item-checkbox:checked');
    
    if (checkedItems.length === 0) return;
    
    showToast('Bilgi', `${checkedItems.length} ürün için koleksiyon seçme özelliği yakında eklenecek.`, 'info');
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



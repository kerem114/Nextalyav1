// NEXTALYA Create Product page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize product creation page if on that page
    if (window.location.pathname.includes('create-product.html')) {
        initializeProductCreationPage();
    }
});

// Product Creation Page Functionality
function initializeProductCreationPage() {
    const methodSelection = document.getElementById('methodSelection');
    const excelProductPage = document.getElementById('excelProductPage');
    const newProductPage = document.getElementById('newProductPage');
    
    if (!methodSelection || !excelProductPage || !newProductPage) return;
    
    // Method selection handlers
    const excelMethodBtn = document.getElementById('excelMethodBtn');
    const newProductMethodBtn = document.getElementById('newProductMethodBtn');
    
    if (excelMethodBtn) {
        excelMethodBtn.addEventListener('click', () => {
            methodSelection.classList.add('d-none');
            excelProductPage.classList.remove('d-none');
            excelProductPage.classList.add('fade-in');
        });
    }
    
    if (newProductMethodBtn) {
        newProductMethodBtn.addEventListener('click', () => {
            methodSelection.classList.add('d-none');
            newProductPage.classList.remove('d-none');
            newProductPage.classList.add('fade-in');
        });
    }
    
    // Back button handlers
    const backToMethodsBtn1 = document.getElementById('backToMethodsBtn1');
    const backToMethodsBtn2 = document.getElementById('backToMethodsBtn2');
    
    if (backToMethodsBtn1) {
        backToMethodsBtn1.addEventListener('click', () => {
            excelProductPage.classList.add('d-none');
            methodSelection.classList.remove('d-none');
            methodSelection.classList.add('fade-in');
        });
    }
    
    if (backToMethodsBtn2) {
        backToMethodsBtn2.addEventListener('click', () => {
            newProductPage.classList.add('d-none');
            methodSelection.classList.remove('d-none');
            methodSelection.classList.add('fade-in');
        });
    }
    
    // Initialize Excel upload functionality
    initializeExcelUpload();
    
    // Initialize new product form
    initializeNewProductForm();
}

// Excel Upload Functionality
function initializeExcelUpload() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('excelFileInput');
    
    if (!uploadZone || !fileInput) return;
    
    // Drag and drop handlers
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });
    
    uploadZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
    });
    
    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });
    
    // File input change handler
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });
    
    // Click to upload
    uploadZone.addEventListener('click', () => {
        fileInput.click();
    });
}

// Handle file upload
function handleFileUpload(file) {
    // Validate file type
    const allowedTypes = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel'
    ];
    
    if (!allowedTypes.includes(file.type)) {
        showToast('Hata', 'Sadece Excel dosyaları (.xlsx, .xls) yükleyebilirsiniz.', 'error');
        return;
    }
    
    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
        showToast('Hata', 'Dosya boyutu 10MB\'dan büyük olamaz.', 'error');
        return;
    }
    
    // Show loading state
    const uploadZone = document.getElementById('uploadZone');
    const originalContent = uploadZone.innerHTML;
    
    uploadZone.innerHTML = '<div class="loading-overlay"><div class="loading-spinner"></div></div><div style="opacity: 0.5;">' + originalContent + '</div>';
    
    // Simulate file processing
    setTimeout(() => {
        uploadZone.innerHTML = '<div class="upload-success"><i class="bi bi-check-circle display-4 text-success"></i><h6 class="mt-2 text-success">Dosya Yüklendi</h6><p class="text-muted small">' + file.name + '</p><button class="btn btn-outline-secondary btn-sm" onclick="resetUploadZone()"><i class="bi bi-arrow-clockwise me-1"></i>Yeni Dosya Yükle</button></div>';
        
        showToast('Başarılı', 'Excel dosyası başarıyla yüklendi.', 'success');
        
        // Update products table with sample data
        updateProductsTable();
    }, 2000);
}

// Reset upload zone
function resetUploadZone() {
    const uploadZone = document.getElementById('uploadZone');
    uploadZone.innerHTML = '<div class="upload-icon"><i class="bi bi-cloud-upload display-4 text-muted"></i></div><h6 class="upload-title">Dosyanızı buraya sürükleyin</h6><p class="upload-subtitle text-muted">veya dosya seçmek için tıklayın</p><button class="btn btn-warning" onclick="document.getElementById(\'excelFileInput\').click()"><i class="bi bi-folder2-open me-2"></i>Dosya Seç</button><div class="upload-info mt-3"><small class="text-muted"><i class="bi bi-info-circle me-1"></i>Desteklenen formatlar: .xlsx, .xls (Max: 10MB)</small></div>';
}

// Update products table
function updateProductsTable() {
    console.log('Products table updated with Excel data');
}

// New Product Form Functionality
function initializeNewProductForm() {
    const form = document.getElementById('newProductForm');
    const titleInput = document.getElementById('productTitle');
    const categorySelect = document.getElementById('productCategory');
    const priceInput = document.getElementById('productPrice');
    const descriptionTextarea = document.getElementById('productDescription');
    const imageInput = document.getElementById('productImageInput');
    const imageUploadArea = document.getElementById('imageUploadArea');
    
    if (!form) return;
    
    // Real-time preview updates
    if (titleInput) {
        titleInput.addEventListener('input', updatePreview);
    }
    
    if (categorySelect) {
        categorySelect.addEventListener('change', updatePreview);
    }
    
    if (priceInput) {
        priceInput.addEventListener('input', updatePreview);
    }
    
    if (descriptionTextarea) {
        descriptionTextarea.addEventListener('input', () => {
            updatePreview();
            updateCharacterCount();
        });
    }
    
    // Image upload functionality
    if (imageUploadArea && imageInput) {
        imageUploadArea.addEventListener('click', () => {
            imageInput.click();
        });
        
        imageInput.addEventListener('change', handleImageUpload);
        
        // Drag and drop for images
        imageUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            imageUploadArea.style.borderColor = 'var(--primary-color)';
            imageUploadArea.style.backgroundColor = 'rgba(255, 193, 7, 0.05)';
        });
        
        imageUploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            imageUploadArea.style.borderColor = 'var(--border-color)';
            imageUploadArea.style.backgroundColor = '#fafafa';
        });
        
        imageUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            imageUploadArea.style.borderColor = 'var(--border-color)';
            imageUploadArea.style.backgroundColor = '#fafafa';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleImageFiles(files);
            }
        });
    }
    
    // Form submission
    form.addEventListener('submit', handleProductFormSubmit);
    
    // Add feature button
    const addFeatureBtn = document.getElementById('addFeatureBtn');
    if (addFeatureBtn) {
        addFeatureBtn.addEventListener('click', addFeatureField);
    }
}

// Update product preview
function updatePreview() {
    const title = document.getElementById('productTitle')?.value || 'Ürün Adı';
    const category = document.getElementById('productCategory')?.selectedOptions[0]?.text || 'Kategori';
    const price = document.getElementById('productPrice')?.value || '0';
    const description = document.getElementById('productDescription')?.value || 'Ürün açıklaması burada görünecek...';
    
    // Update preview elements
    const previewTitle = document.getElementById('previewTitle');
    const previewCategory = document.getElementById('previewCategory');
    const previewPrice = document.getElementById('previewPrice');
    const previewDescription = document.getElementById('previewDescription');
    
    if (previewTitle) previewTitle.textContent = title;
    if (previewCategory) previewCategory.textContent = category;
    if (previewPrice) previewPrice.textContent = '₺' + price;
    if (previewDescription) previewDescription.textContent = description;
    
    // Update features
    updatePreviewFeatures();
}

// Update preview features
function updatePreviewFeatures() {
    const feature1 = document.getElementById('productFeature1')?.value;
    const feature2 = document.getElementById('productFeature2')?.value;
    const previewFeatures = document.getElementById('previewFeatures');
    
    if (!previewFeatures) return;
    
    let featuresHtml = '';
    
    if (feature1) {
        featuresHtml += '<div class="preview-feature"><i class="bi bi-check-circle-fill"></i><span>' + feature1 + '</span></div>';
    }
    
    if (feature2) {
        featuresHtml += '<div class="preview-feature"><i class="bi bi-check-circle-fill"></i><span>' + feature2 + '</span></div>';
    }
    
    previewFeatures.innerHTML = featuresHtml;
}

// Update character count
function updateCharacterCount() {
    const textarea = document.getElementById('productDescription');
    const counter = document.getElementById('descriptionCharCount');
    
    if (textarea && counter) {
        const count = textarea.value.length;
        counter.textContent = count;
        
        if (count > 450) {
            counter.style.color = '#dc3545';
        } else if (count > 400) {
            counter.style.color = '#ffc107';
        } else {
            counter.style.color = 'var(--primary-color)';
        }
    }
}

// Handle image upload
function handleImageUpload(e) {
    const files = e.target.files;
    if (files.length > 0) {
        handleImageFiles(files);
    }
}

// Handle image files
function handleImageFiles(files) {
    const maxFiles = 5;
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (files.length > maxFiles) {
        showToast('Hata', 'En fazla ' + maxFiles + ' görsel yükleyebilirsiniz.', 'error');
        return;
    }
    
    for (let file of files) {
        if (!file.type.startsWith('image/')) {
            showToast('Hata', 'Sadece görsel dosyaları yükleyebilirsiniz.', 'error');
            return;
        }
        
        if (file.size > maxSize) {
            showToast('Hata', 'Görsel boyutu 5MB\'dan büyük olamaz.', 'error');
            return;
        }
    }
    
    // Process first image for preview
    const firstFile = files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const previewImage = document.getElementById('productPreviewImage');
        if (previewImage) {
            previewImage.src = e.target.result;
        }
        
        // Update upload area to show success
        const uploadArea = document.getElementById('imageUploadArea');
        if (uploadArea) {
            uploadArea.innerHTML = '<div class="upload-success"><i class="bi bi-check-circle display-4 text-success"></i><h6 class="mt-2 text-success">' + files.length + ' Görsel Yüklendi</h6><p class="text-muted small">Değiştirmek için tıklayın</p></div>';
        }
    };
    
    reader.readAsDataURL(firstFile);
    
    showToast('Başarılı', files.length + ' görsel başarıyla yüklendi.', 'success');
}

// Add feature field
function addFeatureField() {
    const featuresContainer = document.querySelector('.features-container .row');
    if (!featuresContainer) return;
    
    const featureCount = featuresContainer.querySelectorAll('input').length;
    if (featureCount >= 6) {
        showToast('Uyarı', 'En fazla 6 özellik ekleyebilirsiniz.', 'warning');
        return;
    }
    
    const newFeatureDiv = document.createElement('div');
    newFeatureDiv.className = 'col-md-6 mb-2';
    newFeatureDiv.innerHTML = '<div class="input-group"><input type="text" class="form-control" placeholder="Özellik ' + (featureCount + 1) + '"><button class="btn btn-outline-danger" type="button" onclick="removeFeatureField(this)"><i class="bi bi-trash"></i></button></div>';
    
    featuresContainer.appendChild(newFeatureDiv);
    
    // Add event listener for preview update
    const newInput = newFeatureDiv.querySelector('input');
    newInput.addEventListener('input', updatePreviewFeatures);
}

// Remove feature field
function removeFeatureField(button) {
    const featureDiv = button.closest('.col-md-6');
    if (featureDiv) {
        featureDiv.remove();
        updatePreviewFeatures();
    }
}

// Handle product form submission
function handleProductFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const productData = {
        title: formData.get('productTitle'),
        category: formData.get('productCategory'),
        brand: formData.get('productBrand'),
        price: formData.get('productPrice'),
        description: formData.get('productDescription'),
        link: formData.get('productLink'),
        features: []
    };
    
    // Collect features
    const featureInputs = document.querySelectorAll('.features-container input');
    featureInputs.forEach(input => {
        if (input.value.trim()) {
            productData.features.push(input.value.trim());
        }
    });
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Kaydediliyor...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        showToast('Başarılı', 'Ürün başarıyla oluşturuldu!', 'success');
        
        // Reset form
        e.target.reset();
        updatePreview();
        
        // Reset image upload area
        const uploadArea = document.getElementById('imageUploadArea');
        if (uploadArea) {
            uploadArea.innerHTML = '<div class="upload-placeholder"><i class="bi bi-image display-4 text-muted"></i><h6 class="mt-2">Görsel Yükle</h6><p class="text-muted small">Sürükle bırak veya tıkla</p></div>';
        }
        
        // Reset preview image
        const previewImage = document.getElementById('productPreviewImage');
        if (previewImage) {
            previewImage.src = 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop';
        }
        
    }, 2000);
}

// Show toast notification
function showToast(title, message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast align-items-center text-white bg-' + (type === 'error' ? 'danger' : type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'primary') + ' border-0';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = '<div class="d-flex"><div class="toast-body"><strong>' + title + '</strong><br>' + message + '</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>';
    
    // Add to page
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    
    // Show toast
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove from DOM after hiding
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

// Export functions for global access
window.resetUploadZone = resetUploadZone;
window.removeFeatureField = removeFeatureField;

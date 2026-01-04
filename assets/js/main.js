// NEXTALYA Main JavaScript File

// Global variables
let currentPage = 1;
let isLoading = false;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    
    // Initialize product creation page if on that page
    if (window.location.pathname.includes('create-product.html')) {
        initializeProductCreationPage();
    }

    // Flash Products Countdown Timer
    function updateCountdown() {
        const now = new Date().getTime();
        const endTime = now + (12 * 60 * 60 * 1000) + (34 * 60 * 1000) + (47 * 1000); // 12:34:47 from now
        
        const distance = endTime - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
        if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
    }
    
    // Update countdown every second
    if (document.getElementById('hours')) {
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // Trend Search Items Click Handler
    document.querySelectorAll('.trend-search-item').forEach(item => {
        item.addEventListener('click', function() {
            const searchTerm = this.querySelector('.fw-bold').textContent;
            console.log('Trend search clicked:', searchTerm);
            // Here you would implement search functionality
        });
    });

    // Follow Button Handlers
    document.querySelectorAll('.btn-outline-primary, .btn-primary').forEach(button => {
        if (button.textContent.includes('Takip')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                if (this.classList.contains('btn-outline-primary')) {
                    this.classList.remove('btn-outline-primary');
                    this.classList.add('btn-primary');
                    this.textContent = 'Takip Ediliyor';
                } else {
                    this.classList.remove('btn-primary');
                    this.classList.add('btn-outline-primary');
                    this.textContent = 'Takip Et';
                }
            });
        }
    });
});

// Product Creation Page Functionality
function initializeProductCreationPage() {
    const methodSelection = document.getElementById('methodSelection');
    const excelProductPage = document.getElementById('excelProductPage');
    const newProductPage = document.getElementById('newProductPage');
    
    const excelMethodBtn = document.getElementById('excelMethodBtn');
    const newProductMethodBtn = document.getElementById('newProductMethodBtn');
    const backToMethodsBtn1 = document.getElementById('backToMethodsBtn1');
    const backToMethodsBtn2 = document.getElementById('backToMethodsBtn2');
    
    if (!methodSelection || !excelProductPage || !newProductPage) return;
    
    // Method selection handlers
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
    
    uploadZone.innerHTML = `
        <div class="loading-overlay">
            <div class="loading-spinner"></div>
        </div>
        <div style="opacity: 0.5;">
            ${originalContent}
        </div>
    `;
    
    // Simulate file processing
    setTimeout(() => {
        uploadZone.innerHTML = `
            <div class="upload-success">
                <i class="bi bi-check-circle display-4 text-success"></i>
                <h6 class="mt-2 text-success">Dosya Yüklendi</h6>
                <p class="text-muted small">${file.name}</p>
                <button class="btn btn-outline-secondary btn-sm" onclick="resetUploadZone()">
                    <i class="bi bi-arrow-clockwise me-1"></i>Yeni Dosya Yükle
                </button>
            </div>
        `;
        
        showToast('Başarılı', 'Excel dosyası başarıyla yüklendi.', 'success');
        
        // Update products table with sample data
        updateProductsTable();
    }, 2000);
}

// Reset upload zone
function resetUploadZone() {
    const uploadZone = document.getElementById('uploadZone');
    uploadZone.innerHTML = `
        <div class="upload-icon">
            <i class="bi bi-cloud-upload display-4 text-muted"></i>
        </div>
        <h6 class="upload-title">Dosyanızı buraya sürükleyin</h6>
        <p class="upload-subtitle text-muted">veya dosya seçmek için tıklayın</p>
        <button class="btn btn-warning" onclick="document.getElementById('excelFileInput').click()">
            <i class="bi bi-folder2-open me-2"></i>Dosya Seç
        </button>
        <div class="upload-info mt-3">
            <small class="text-muted">
                <i class="bi bi-info-circle me-1"></i>
                Desteklenen formatlar: .xlsx, .xls (Max: 10MB)
            </small>
        </div>
    `;
}

// Update products table
function updateProductsTable() {
    // This would normally fetch data from the uploaded Excel file
    // For now, we'll just show the existing sample data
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
    if (previewPrice) previewPrice.textContent = `₺${price}`;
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
        featuresHtml += `
            <div class="preview-feature">
                <i class="bi bi-check-circle-fill"></i>
                <span>${feature1}</span>
            </div>
        `;
    }
    
    if (feature2) {
        featuresHtml += `
            <div class="preview-feature">
                <i class="bi bi-check-circle-fill"></i>
                <span>${feature2}</span>
            </div>
        `;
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
        showToast('Hata', `En fazla ${maxFiles} görsel yükleyebilirsiniz.`, 'error');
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
            uploadArea.innerHTML = `
                <div class="upload-success">
                    <i class="bi bi-check-circle display-4 text-success"></i>
                    <h6 class="mt-2 text-success">${files.length} Görsel Yüklendi</h6>
                    <p class="text-muted small">Değiştirmek için tıklayın</p>
                </div>
            `;
        }
    };
    
    reader.readAsDataURL(firstFile);
    
    showToast('Başarılı', `${files.length} görsel başarıyla yüklendi.`, 'success');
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
    newFeatureDiv.innerHTML = `
        <div class="input-group">
            <input type="text" class="form-control" placeholder="Özellik ${featureCount + 1}">
            <button class="btn btn-outline-danger" type="button" onclick="removeFeatureField(this)">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    `;
    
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
            uploadArea.innerHTML = `
                <div class="upload-placeholder">
                    <i class="bi bi-image display-4 text-muted"></i>
                    <h6 class="mt-2">Görsel Yükle</h6>
                    <p class="text-muted small">Sürükle bırak veya tıkla</p>
                </div>
            `;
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

// Product Creation Page Functions
function initializeProductCreationPage() {
    const excelMethodBtn = document.getElementById('excelMethodBtn');
    const newProductMethodBtn = document.getElementById('newProductMethodBtn');
    const backToMethodsBtn1 = document.getElementById('backToMethodsBtn1');
    const backToMethodsBtn2 = document.getElementById('backToMethodsBtn2');
    
    const methodSelection = document.getElementById('methodSelection');
    const excelProductPage = document.getElementById('excelProductPage');
    const newProductPage = document.getElementById('newProductPage');
    
    // Method selection buttons
    if (excelMethodBtn) {
        excelMethodBtn.addEventListener('click', function() {
            methodSelection.classList.add('d-none');
            excelProductPage.classList.remove('d-none');
        });
    }
    
    if (newProductMethodBtn) {
        newProductMethodBtn.addEventListener('click', function() {
            methodSelection.classList.add('d-none');
            newProductPage.classList.remove('d-none');
        });
    }
    
    // Back buttons
    if (backToMethodsBtn1) {
        backToMethodsBtn1.addEventListener('click', function() {
            excelProductPage.classList.add('d-none');
            methodSelection.classList.remove('d-none');
        });
    }
    
    if (backToMethodsBtn2) {
        backToMethodsBtn2.addEventListener('click', function() {
            newProductPage.classList.add('d-none');
            methodSelection.classList.remove('d-none');
        });
    }
    
    // Initialize new product form
    initializeNewProductForm();
    
    // Initialize Excel upload
    initializeExcelUpload();
}

function initializeNewProductForm() {
    const form = document.getElementById('newProductForm');
    const titleInput = document.getElementById('productTitle');
    const categorySelect = document.getElementById('productCategory');
    const descriptionTextarea = document.getElementById('productDescription');
    const priceInput = document.getElementById('productPrice');
    const feature1Input = document.getElementById('productFeature1');
    const feature2Input = document.getElementById('productFeature2');
    
    // Preview elements
    const previewTitle = document.getElementById('previewTitle');
    const previewCategory = document.getElementById('previewCategory');
    const previewDescription = document.getElementById('previewDescription');
    const previewPrice = document.getElementById('previewPrice');
    
    // Character counter for description
    const descriptionCharCount = document.getElementById('descriptionCharCount');
    
    if (descriptionTextarea && descriptionCharCount) {
        descriptionTextarea.addEventListener('input', function() {
            const count = this.value.length;
            descriptionCharCount.textContent = count;
            
            if (count > 450) {
                descriptionCharCount.style.color = '#dc3545';
            } else {
                descriptionCharCount.style.color = '#6c757d';
            }
        });
    }
    
    // Real-time preview updates
    if (titleInput && previewTitle) {
        titleInput.addEventListener('input', function() {
            previewTitle.textContent = this.value || 'Ürün Adı';
        });
    }
    
    if (categorySelect && previewCategory) {
        categorySelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            previewCategory.textContent = selectedOption.text === 'Kategori seçin' ? 'Kategori' : selectedOption.text;
        });
    }
    
    if (descriptionTextarea && previewDescription) {
        descriptionTextarea.addEventListener('input', function() {
            previewDescription.textContent = this.value || 'Ürün açıklaması burada görünecek...';
        });
    }
    
    if (priceInput && previewPrice) {
        priceInput.addEventListener('input', function() {
            const price = parseFloat(this.value) || 0;
            previewPrice.textContent = `₺${price.toFixed(2)}`;
        });
    }
    
    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect form data
            const formData = {
                title: titleInput?.value,
                category: categorySelect?.value,
                description: descriptionTextarea?.value,
                price: priceInput?.value,
                feature1: feature1Input?.value,
                feature2: feature2Input?.value,
                link: document.getElementById('productLink')?.value
            };
            
            // Validate required fields
            if (!formData.title || !formData.category) {
                showToast('Lütfen gerekli alanları doldurun', 'error');
                return;
            }
            
            // Simulate product creation
            showToast('Ürün başarıyla oluşturuldu!', 'success');
            
            // Redirect to profile after 2 seconds
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 2000);
        });
    }
}

function initializeExcelUpload() {
    const fileInput = document.getElementById('excelFileInput');
    const uploadArea = document.querySelector('.upload-area');
    
    if (uploadArea && fileInput) {
        // Click to upload
        uploadArea.addEventListener('click', function() {
            fileInput.click();
        });
        
        // Drag and drop
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#ffc107';
            this.style.backgroundColor = 'rgba(255, 193, 7, 0.1)';
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '#dee2e6';
            this.style.backgroundColor = 'transparent';
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '#dee2e6';
            this.style.backgroundColor = 'transparent';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleExcelFile(files[0]);
            }
        });
        
        // File input change
        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                handleExcelFile(this.files[0]);
            }
        });
    }
}

function handleExcelFile(file) {
    // Validate file type
    const allowedTypes = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel'
    ];
    
    if (!allowedTypes.includes(file.type)) {
        showToast('Lütfen geçerli bir Excel dosyası seçin (.xlsx, .xls)', 'error');
        return;
    }
    
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showToast('Dosya boyutu 10MB\'dan küçük olmalıdır', 'error');
        return;
    }
    
    // Show loading state
    showToast('Excel dosyası işleniyor...', 'info');
    
    // Simulate file processing
    setTimeout(() => {
        showToast('Excel dosyası başarıyla yüklendi!', 'success');
        // Here you would normally process the Excel file
        // and update the products table
    }, 2000);
}
// Initialize Application
function initializeApp() {
    // Initialize all components
    initializePostCreation();
    initializeProductModals();
    initializeComments();
    initializeInteractions();
    initializeCollections();
    initializeProfile();
    initializeSearch();
    initializeProductCreationPage();
    initializeLoadMore();
    initializeSearchPage();
    initializeBusinessAccount();
}

// Post Creation Functions
function initializePostCreation() {
    const createPostBtn = document.getElementById('createPostBtn');
    const postModal = document.getElementById('createPostModal');
    
    if (createPostBtn && postModal) {
        createPostBtn.addEventListener('click', function() {
            const modal = new bootstrap.Modal(postModal);
            modal.show();
        });
    }

    // Post type tabs
    const postTypeTabs = document.querySelectorAll('.post-type-tab');
    postTypeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const type = this.dataset.type;
            switchPostType(type);
        });
    });

    // Photo upload
    const photoUpload = document.getElementById('photoUpload');
    if (photoUpload) {
        photoUpload.addEventListener('change', handlePhotoUpload);
    }

    // Poll options
    const addPollOptionBtn = document.getElementById('addPollOption');
    if (addPollOptionBtn) {
        addPollOptionBtn.addEventListener('click', addPollOption);
    }

    // Submit post
    const submitPostBtn = document.getElementById('submitPost');
    if (submitPostBtn) {
        submitPostBtn.addEventListener('click', submitPost);
    }
}

function switchPostType(type) {
    // Hide all content areas
    document.querySelectorAll('.post-content-area').forEach(area => {
        area.classList.add('d-none');
    });

    // Show selected content area
    const selectedArea = document.getElementById(type + 'Content');
    if (selectedArea) {
        selectedArea.classList.remove('d-none');
    }

    // Update active tab
    document.querySelectorAll('.post-type-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-type="${type}"]`).classList.add('active');
}

function handlePhotoUpload(event) {
    const files = event.target.files;
    const preview = document.getElementById('photoPreview');
    
    if (files.length > 0 && preview) {
        preview.innerHTML = '';
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'img-thumbnail me-2 mb-2';
                img.style.width = '100px';
                img.style.height = '100px';
                img.style.objectFit = 'cover';
                preview.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
    }
}

function addPollOption() {
    const pollOptions = document.getElementById('pollOptions');
    const optionCount = pollOptions.children.length;
    
    if (optionCount < 4) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'poll-option mb-2';
        optionDiv.innerHTML = `
            <div class="input-group">
                <span class="input-group-text">${String.fromCharCode(65 + optionCount)}</span>
                <input type="text" class="form-control" placeholder="Seçenek ${optionCount + 1}">
                <button class="btn btn-outline-danger" type="button" onclick="removePollOption(this)" ${optionCount < 2 ? 'disabled' : ''}>
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
        pollOptions.appendChild(optionDiv);
    }
}

function removePollOption(button) {
    const pollOptions = document.getElementById('pollOptions');
    if (pollOptions.children.length > 2) {
        button.closest('.poll-option').remove();
        updatePollOptionLabels();
    }
}

function updatePollOptionLabels() {
    const pollOptions = document.querySelectorAll('.poll-option');
    pollOptions.forEach((option, index) => {
        const label = option.querySelector('.input-group-text');
        if (label) {
            label.textContent = String.fromCharCode(65 + index);
        }
    });
}

function submitPost() {
    // Get form data
    const postData = {
        type: document.querySelector('.post-type-tab.active').dataset.type,
        title: document.getElementById('postTitle').value,
        description: document.getElementById('postDescription').value,
        category: document.getElementById('postCategory').value
    };

    // Validate required fields
    if (!postData.title.trim()) {
        alert('Lütfen bir başlık girin.');
        return;
    }

    // Show loading state
    const submitBtn = document.getElementById('submitPost');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Paylaşılıyor...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Reset form
        document.getElementById('createPostForm').reset();
        document.getElementById('photoPreview').innerHTML = '';
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('createPostModal'));
        modal.hide();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showToast('Post başarıyla paylaşıldı!', 'success');
        
        // Refresh feed (in a real app, you'd add the new post to the feed)
        location.reload();
    }, 2000);
}

// Product Modal Functions
function initializeProductModals() {
    // Product detail buttons
    document.addEventListener('click', function(e) {
        const button = e.target.closest('.open-product-detail-btn');
        if (button) {
            openProductDetail(button);
        }
    });
}

function openProductDetail(button) {
    // Eğer button parametresi yoksa, event'ten bulmaya çalış
    if (!button) {
        console.error('openProductDetail: Button parametresi bulunamadı');
        return;
    }

    // Tüm olası data attribute kombinasyonlarını kontrol et
    const productData = {
        id: getDataAttribute(button, ['productId', 'id']) || '1',
        title: getDataAttribute(button, ['productTitle', 'title']) || 'Ürün',
        price: getDataAttribute(button, ['productPrice', 'price']) || '₺0',
        category: getDataAttribute(button, ['productCategory', 'category']) || 'Genel',
        brand: getDataAttribute(button, ['productBrand', 'brand']) || 'Marka',
        image: getDataAttribute(button, ['productImage', 'image']) || 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
        description: getDataAttribute(button, ['productDescription', 'description']) || 'Ürün açıklaması mevcut değil.',
        likes: getDataAttribute(button, ['productLikes', 'likes']) || '0',
        comments: getDataAttribute(button, ['productComments', 'comments']) || '0'
    };

    console.log('Product Data:', productData); // Debug için

    // Update modal content
    const elements = {
        title: document.getElementById('productDetailTitle'),
        image: document.getElementById('productDetailImage'),
        category: document.getElementById('productCategory'),
        brand: document.getElementById('productBrand'),
        price: document.getElementById('productPrice'),
        description: document.getElementById('productDetailDescription'),
        likes: document.getElementById('productLikes'),
        comments: document.getElementById('productComments')
    };

    // Elementleri güvenli şekilde güncelle
    if (elements.title) elements.title.textContent = productData.title;
    if (elements.image) elements.image.src = productData.image;
    if (elements.category) elements.category.textContent = productData.category;
    if (elements.brand) elements.brand.textContent = productData.brand;
    if (elements.price) elements.price.textContent = productData.price;
    if (elements.description) elements.description.textContent = productData.description;
    if (elements.likes) elements.likes.textContent = productData.likes;
    if (elements.comments) elements.comments.textContent = productData.comments;

    // Standart özellikler - tüm ürünler için aynı
    const defaultFeatures = [
        'Yüksek kalite malzeme',
        'Uzun ömürlü kullanım', 
        'Kolay kurulum',
        'Garanti dahil',
        'Ücretsiz kargo'
    ];
    
    defaultFeatures.forEach((feature, index) => {
        const featureElement = document.getElementById(`feature${index + 1}`);
        if (featureElement) {
            featureElement.textContent = feature;
        }
    });

    // Modal'ı göster
    const modalElement = document.getElementById('productDetailModal');
    if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
    } else {
        console.error('Product detail modal bulunamadı');
    }
}

// Data attribute'ları almak için yardımcı fonksiyon
function getDataAttribute(element, attributeNames) {
    if (!element || !element.dataset) return null;
    
    for (const name of attributeNames) {
        const value = element.dataset[name];
        if (value !== undefined && value !== null && value !== '') {
            return value;
        }
    }
    return null;
}

// Business Account System
function initializeBusinessAccount() {
    // Business account application
    const submitBtn = document.getElementById('submitBusinessApplication');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const form = document.getElementById('businessAccountForm');
            if (form.checkValidity()) {
                // Simulate application submission
                showToast('Başvurunuz alındı! 2-3 iş günü içinde e-posta ile bilgilendirileceksiniz.', 'success');
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('businessAccountModal'));
                modal.hide();
                
                // Simulate approval after 3 seconds (for demo)
                setTimeout(() => {
                    convertToBusinessAccount();
                }, 3000);
            } else {
                form.reportValidity();
            }
        });
    }
    
    // Create product functionality
    const saveProductBtn = document.getElementById('saveProduct');
    if (saveProductBtn) {
        saveProductBtn.addEventListener('click', function() {
            const form = document.getElementById('createProductForm');
            if (form.checkValidity()) {
                // Simulate product creation
                showToast('Ürün başarıyla eklendi!', 'success');
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('createProductModal'));
                modal.hide();
                
                // Reset form
                form.reset();
            } else {
                form.reportValidity();
            }
        });
    }
}

// Convert to business account
function convertToBusinessAccount() {
    // Show business account features
    const productsTabBtn = document.getElementById('productsTabBtn');
    const businessBtn = document.querySelector('[data-bs-target="#businessAccountModal"]');
    
    if (productsTabBtn) {
        productsTabBtn.classList.remove('d-none');
    }
    
    if (businessBtn) {
        businessBtn.innerHTML = '<i class="bi bi-briefcase-fill me-2"></i>İşletme Hesabı';
        businessBtn.classList.remove('btn-outline-primary');
        businessBtn.classList.add('btn-success');
        businessBtn.disabled = true;
    }
    
    // Add business badge to profile
    const profileName = document.querySelector('.profile-details h2');
    if (profileName && !profileName.querySelector('.badge')) {
        profileName.innerHTML += ' <span class="badge bg-primary ms-2">İşletme</span>';
    }
    
    showToast('Tebrikler! İşletme hesabınız aktif edildi.', 'success');
}

// Comments Functions
function initializeComments() {
    // Toggle comments
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.toggle-comments-btn')) {
            toggleComments(e.target.closest('.toggle-comments-btn'));
        }
        
        if (e.target && e.target.closest('.toggle-product-comments-btn')) {
            toggleProductComments();
        }
    });

    // Add comment
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.add-comment-btn')) {
            addComment(e.target.closest('.add-comment-btn'));
        }
    });

    // Edit comment
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.edit-comment-btn')) {
            editComment(e.target.closest('.edit-comment-btn'));
        }
    });

    // Save comment
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.save-comment-btn')) {
            saveComment(e.target.closest('.save-comment-btn'));
        }
    });

    // Cancel edit
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.cancel-edit-btn')) {
            cancelEdit(e.target.closest('.cancel-edit-btn'));
        }
    });

    // Delete comment
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.delete-comment-btn')) {
            deleteComment(e.target.closest('.delete-comment-btn'));
        }
    });
}

function toggleComments(button) {
    const postCard = button.closest('.post-card');
    const commentsSection = postCard.querySelector('.comments-section');
    
    if (commentsSection) {
        commentsSection.classList.toggle('d-none');
        button.classList.toggle('active');
    }
}

function toggleProductComments() {
    const commentsSection = document.getElementById('productCommentsSection');
    if (commentsSection) {
        commentsSection.classList.toggle('d-none');
    }
}

function addComment(button) {
    const commentInput = button.previousElementSibling;
    const commentText = commentInput.value.trim();
    
    if (commentText) {
        // Create new comment element
        const commentItem = document.createElement('div');
        commentItem.className = 'comment-item d-flex mb-3';
        commentItem.innerHTML = `
            <img src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=30&h=30&fit=crop" 
                 alt="User" class="rounded-circle me-2" width="30" height="30">
            <div class="flex-grow-1">
                <div class="d-flex align-items-center justify-content-between">
                    <small class="fw-bold">admin</small>
                    <div class="comment-actions">
                        <button class="btn btn-link btn-sm p-0 me-2 edit-comment-btn">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-link btn-sm p-0 delete-comment-btn">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
                <small class="text-muted comment-text">${commentText}</small>
                <div class="comment-edit-form d-none mt-2">
                    <div class="input-group input-group-sm">
                        <input type="text" class="form-control edit-comment-input" value="${commentText}">
                        <button class="btn btn-warning btn-sm save-comment-btn">Kaydet</button>
                        <button class="btn btn-secondary btn-sm cancel-edit-btn">İptal</button>
                    </div>
                </div>
            </div>
        `;
        
        // Add to comments list
        const commentsList = button.closest('.comments-section').querySelector('.comments-list');
        commentsList.appendChild(commentItem);
        
        // Clear input
        commentInput.value = '';
        
        // Update comment count
        updateCommentCount(button);
    }
}

function editComment(button) {
    const commentItem = button.closest('.comment-item');
    const commentText = commentItem.querySelector('.comment-text');
    const editForm = commentItem.querySelector('.comment-edit-form');
    const actions = commentItem.querySelector('.comment-actions');
    
    commentText.classList.add('d-none');
    editForm.classList.remove('d-none');
    actions.classList.add('d-none');
}

function saveComment(button) {
    const commentItem = button.closest('.comment-item');
    const commentText = commentItem.querySelector('.comment-text');
    const editForm = commentItem.querySelector('.comment-edit-form');
    const editInput = commentItem.querySelector('.edit-comment-input');
    const actions = commentItem.querySelector('.comment-actions');
    
    commentText.textContent = editInput.value;
    commentText.classList.remove('d-none');
    editForm.classList.add('d-none');
    actions.classList.remove('d-none');
}

function cancelEdit(button) {
    const commentItem = button.closest('.comment-item');
    const commentText = commentItem.querySelector('.comment-text');
    const editForm = commentItem.querySelector('.comment-edit-form');
    const actions = commentItem.querySelector('.comment-actions');
    
    commentText.classList.remove('d-none');
    editForm.classList.add('d-none');
    actions.classList.remove('d-none');
}

function deleteComment(button) {
    if (confirm('Bu yorumu silmek istediğinizden emin misiniz?')) {
        const commentItem = button.closest('.comment-item');
        commentItem.remove();
        updateCommentCount(button);
    }
}

function updateCommentCount(button) {
    const commentsSection = button.closest('.comments-section');
    const commentsList = commentsSection.querySelector('.comments-list');
    const commentCount = commentsList.children.length;
    
    // Update comment count in post
    const postCard = commentsSection.closest('.post-card');
    const commentBtn = postCard.querySelector('.toggle-comments-btn span');
    if (commentBtn) {
        commentBtn.textContent = commentCount;
    }
}

// Interaction Functions
function initializeInteractions() {
    // Like buttons
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.like-btn')) {
            toggleLike(e.target.closest('.like-btn'));
        }
    });

    // Save buttons
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.save-btn')) {
            toggleSave(e.target.closest('.save-btn'));
        }
    });

    // Repost buttons
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.repost-btn')) {
            toggleRepost(e.target.closest('.repost-btn'));
        }
    });

    // Follow buttons
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.follow-user-btn')) {
            toggleFollow(e.target.closest('.follow-user-btn'));
        }
    });
}

function toggleLike(button) {
    const icon = button.querySelector('i');
    const count = button.querySelector('span');
    let currentCount = parseInt(count.textContent);
    
    if (icon.classList.contains('bi-heart')) {
        icon.classList.remove('bi-heart');
        icon.classList.add('bi-heart-fill');
        button.style.color = '#dc3545';
        count.textContent = currentCount + 1;
    } else {
        icon.classList.remove('bi-heart-fill');
        icon.classList.add('bi-heart');
        button.style.color = '';
        count.textContent = currentCount - 1;
    }
}

function toggleSave(button) {
    const icon = button.querySelector('i');
    
    if (icon.classList.contains('bi-bookmark')) {
        icon.classList.remove('bi-bookmark');
        icon.classList.add('bi-bookmark-fill');
        button.style.color = '#ffc107';
        showToast('Ürün kaydedildi!', 'success');
    } else {
        icon.classList.remove('bi-bookmark-fill');
        icon.classList.add('bi-bookmark');
        button.style.color = '';
        showToast('Ürün kayıtlardan kaldırıldı!', 'info');
    }
}

function toggleRepost(button) {
    const icon = button.querySelector('i');
    const count = button.querySelector('span');
    let currentCount = parseInt(count.textContent);
    
    if (button.style.color === 'rgb(40, 167, 69)') {
        button.style.color = '';
        count.textContent = currentCount - 1;
        showToast('Repost geri alındı!', 'info');
    } else {
        button.style.color = '#28a745';
        count.textContent = currentCount + 1;
        showToast('Post repost edildi!', 'success');
    }
}

function toggleFollow(button) {
    if (button.classList.contains('btn-outline-primary')) {
        button.classList.remove('btn-outline-primary');
        button.classList.add('btn-primary');
        button.innerHTML = '<i class="bi bi-person-check me-1"></i>Takip Ediliyor';
        showToast('Kullanıcı takip edildi!', 'success');
    } else {
        button.classList.remove('btn-primary');
        button.classList.add('btn-outline-primary');
        button.innerHTML = '<i class="bi bi-person-plus me-1"></i>Takip Et';
        showToast('Kullanıcı takipten çıkarıldı!', 'info');
    }
}

// Collections Functions
function initializeCollections() {
    // Collection navigation
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.view-user-collections-btn')) {
            viewUserCollections(e.target.closest('.view-user-collections-btn'));
        }
        
        if (e.target && e.target.closest('.view-collection-detail-btn')) {
            viewCollectionDetail(e.target.closest('.view-collection-detail-btn'));
        }
    });

    // Breadcrumb navigation
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.breadcrumb-item a')) {
            e.preventDefault();
            const target = e.target.getAttribute('href');
            if (target === '#users') {
                showUsersView();
            } else if (target === '#collections') {
                showUserCollectionsView();
            }
        }
    });
}

function viewUserCollections(button) {
    const userData = {
        id: button.dataset.userId,
        name: button.dataset.userName,
        avatar: button.dataset.userAvatar
    };

    // Update breadcrumb
    updateBreadcrumb([
        { text: 'Kullanıcılar', href: '#users' },
        { text: userData.name, active: true }
    ]);

    // Update user info
    document.getElementById('userCollectionsAvatar').src = userData.avatar;
    document.getElementById('userCollectionsName').textContent = userData.name;
    document.getElementById('userCollectionsUsername').textContent = '@' + userData.id;

    // Generate sample collections
    generateUserCollections(userData.id);

    // Show collections view
    showUserCollectionsView();
}

function generateUserCollections(userId) {
    const collectionsGrid = document.getElementById('userCollectionsGrid');
    const collections = [
        {
            id: 1,
            title: 'Teknoloji Ürünleri',
            description: 'En yeni teknoloji ürünleri koleksiyonum',
            productCount: 15,
            viewCount: 1200,
            likeCount: 45,
            coverImage: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
        },
        {
            id: 2,
            title: 'Ev Dekorasyonu',
            description: 'Evim için seçtiğim dekorasyon ürünleri',
            productCount: 8,
            viewCount: 856,
            likeCount: 23,
            coverImage: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
        },
        {
            id: 3,
            title: 'Spor Ayakkabıları',
            description: 'Favori spor ayakkabı koleksiyonum',
            productCount: 12,
            viewCount: 2100,
            likeCount: 67,
            coverImage: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
        }
    ];

    collectionsGrid.innerHTML = collections.map(collection => `
        <div class="col-lg-4 col-md-6">
            <div class="card collection-card">
                <img src="${collection.coverImage}" class="card-img-top" alt="${collection.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h6 class="card-title fw-bold">${collection.title}</h6>
                    <p class="card-text text-muted small">${collection.description}</p>
                    <div class="d-flex align-items-center mb-3">
                        <span class="badge bg-light text-dark me-2">
                            <i class="bi bi-box me-1"></i>${collection.productCount} Ürün
                        </span>
                        <span class="badge bg-light text-dark me-2">
                            <i class="bi bi-eye me-1"></i>${collection.viewCount} Görüntüleme
                        </span>
                        <span class="badge bg-light text-dark">
                            <i class="bi bi-heart me-1"></i>${collection.likeCount} Beğeni
                        </span>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="d-flex gap-2">
                            <button class="btn btn-outline-danger btn-sm like-collection-btn">
                                <i class="bi bi-heart me-1"></i>${collection.likeCount}
                            </button>
                        </div>
                        <button class="btn btn-warning btn-sm view-collection-detail-btn" 
                                data-collection-id="${collection.id}"
                                data-collection-title="${collection.title}"
                                data-collection-description="${collection.description}"
                                data-collection-products="${collection.productCount}"
                                data-collection-views="${collection.viewCount}"
                                data-collection-likes="${collection.likeCount}">
                            İncele
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function viewCollectionDetail(button) {
    const collectionData = {
        id: button.dataset.collectionId,
        title: button.dataset.collectionTitle,
        description: button.dataset.collectionDescription,
        products: button.dataset.collectionProducts,
        views: button.dataset.collectionViews,
        likes: button.dataset.collectionLikes
    };

    // Update breadcrumb
    updateBreadcrumb([
        { text: 'Kullanıcılar', href: '#users' },
        { text: 'Koleksiyonlar', href: '#collections' },
        { text: collectionData.title, active: true }
    ]);

    // Update collection info
    document.getElementById('collectionDetailTitle').textContent = collectionData.title;
    document.getElementById('collectionDetailDescription').textContent = collectionData.description;
    document.getElementById('collectionProductCount').innerHTML = `<i class="bi bi-box me-1"></i>${collectionData.products} Ürün`;
    document.getElementById('collectionViewCount').innerHTML = `<i class="bi bi-eye me-1"></i>${collectionData.views} Görüntüleme`;
    document.getElementById('collectionLikeCount').innerHTML = `<i class="bi bi-heart me-1"></i>${collectionData.likes} Beğeni`;

    // Generate sample products
    generateCollectionProducts();

    // Show collection detail view
    showCollectionDetailView();
}

function generateCollectionProducts() {
    const productsGrid = document.getElementById('collectionProductsGrid');
    const products = [
        {
            id: 1,
            title: 'iPhone 15 Pro',
            price: '₺45.999',
            category: 'Elektronik',
            brand: 'Apple',
            image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
        },
        {
            id: 2,
            title: 'MacBook Air M2',
            price: '₺32.999',
            category: 'Elektronik',
            brand: 'Apple',
            image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
        },
        {
            id: 3,
            title: 'AirPods Pro',
            price: '₺8.999',
            category: 'Elektronik',
            brand: 'Apple',
            image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
        }
    ];

    productsGrid.innerHTML = products.map(product => `
        <div class="col-lg-4 col-md-6">
            <div class="card collection-item-card">
                <img src="${product.image}" class="card-img-top" alt="${product.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <small class="text-muted">${product.category}</small>
                    <h6 class="card-title fw-bold">${product.title}</h6>
                    <small class="text-muted">${product.brand}</small>
                    <p class="price-tag fw-bold text-warning mb-3">${product.price}</p>
                    <button class="btn btn-warning btn-sm w-100 open-product-detail-btn"
                            data-product-id="${product.id}"
                            data-product-title="${product.title}"
                            data-product-price="${product.price}"
                            data-product-category="${product.category}"
                            data-product-brand="${product.brand}"
                            data-product-image="${product.image}"
                            data-product-description="Bu ürün hakkında detaylı bilgi..."
                            data-product-likes="45"
                            data-product-comments="12">
                        İncele
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateBreadcrumb(items) {
    const breadcrumb = document.getElementById('collectionBreadcrumb');
    breadcrumb.innerHTML = items.map(item => {
        if (item.active) {
            return `<li class="breadcrumb-item active">${item.text}</li>`;
        } else {
            return `<li class="breadcrumb-item"><a href="${item.href}">${item.text}</a></li>`;
        }
    }).join('');
}

function showUsersView() {
    document.getElementById('usersListView').classList.remove('d-none');
    document.getElementById('userCollectionsView').classList.add('d-none');
    document.getElementById('collectionDetailView').classList.add('d-none');
    
    updateBreadcrumb([
        { text: 'Kullanıcılar', active: true }
    ]);
}

function showUserCollectionsView() {
    document.getElementById('usersListView').classList.add('d-none');
    document.getElementById('userCollectionsView').classList.remove('d-none');
    document.getElementById('collectionDetailView').classList.add('d-none');
}

function showCollectionDetailView() {
    document.getElementById('usersListView').classList.add('d-none');
    document.getElementById('userCollectionsView').classList.add('d-none');
    document.getElementById('collectionDetailView').classList.remove('d-none');
}

// Profile Functions
function initializeProfile() {
    // Profile tabs
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.profile-tab')) {
            switchProfileTab(e.target.closest('.profile-tab'));
        }
    });

    // Profile photo upload
    const profilePhotoInput = document.getElementById('profilePhotoInput');
    if (profilePhotoInput) {
        profilePhotoInput.addEventListener('change', function(e) {
            handleProfilePhotoUpload(e, 'profilePhotoPreview');
        });
    }

    // Cover photo upload
    const coverPhotoInput = document.getElementById('coverPhotoInput');
    if (coverPhotoInput) {
        coverPhotoInput.addEventListener('change', function(e) {
            handleProfilePhotoUpload(e, 'coverPhotoPreview');
        });
    }

    // Bio character count
    const bioTextarea = document.getElementById('bio');
    if (bioTextarea) {
        bioTextarea.addEventListener('input', function() {
            const charCount = document.getElementById('bioCharCount');
            if (charCount) {
                charCount.textContent = this.value.length;
            }
        });
    }

    // Save profile button
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', saveProfile);
    }
}

function switchProfileTab(tab) {
    const tabType = tab.dataset.tab;
    
    // Update active tab
    document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Show corresponding content
    document.querySelectorAll('.profile-content').forEach(content => {
        content.classList.add('d-none');
    });
    
    const targetContent = document.getElementById(tabType + 'Content');
    if (targetContent) {
        targetContent.classList.remove('d-none');
    }
}

function handleProfilePhotoUpload(event, previewId) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById(previewId);
            if (preview) {
                preview.src = e.target.result;
            }
        };
        reader.readAsDataURL(file);
    }
}

function saveProfile() {
    const saveBtn = document.getElementById('saveProfileBtn');
    const originalText = saveBtn.textContent;
    
    // Show loading state
    saveBtn.textContent = 'Kaydediliyor...';
    saveBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        saveBtn.textContent = originalText;
        saveBtn.disabled = false;
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('editProfileModal'));
        modal.hide();
        
        // Show success message
        showToast('Profil başarıyla güncellendi!', 'success');
        
        // Update profile info on page (in a real app, you'd update from API response)
        updateProfileInfo();
    }, 2000);
}

function updateProfileInfo() {
    const fullName = document.getElementById('fullName').value;
    const bio = document.getElementById('bio').value;
    
    // Update profile display
    const profileName = document.querySelector('.profile-details h2');
    const profileBio = document.querySelector('.profile-bio');
    
    if (profileName) profileName.textContent = fullName;
    if (profileBio) profileBio.textContent = bio;
}
// Search Functions
function initializeSearch() {
    const searchInputs = document.querySelectorAll('input[placeholder*="Ara"]');
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            if (query.length >= 2) {
                // Redirect to search page with query
                window.location.href = `search.html?q=${encodeURIComponent(query)}`;
            }
        });
        
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query.length >= 2) {
                    window.location.href = `search.html?q=${encodeURIComponent(query)}`;
                }
            }
        });
    });
    
    // Search button click
    const searchButtons = document.querySelectorAll('#searchButton');
    searchButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const query = input.value.trim();
            if (query.length >= 2) {
                window.location.href = `search.html?q=${encodeURIComponent(query)}`;
            }
        });
    });
}

// Search Page Functions
function initializeSearchPage() {
    // Only run on search page
    if (!window.location.pathname.includes('search.html')) return;
    
    // Get search query from URL
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    
    if (query) {
        document.getElementById('searchInput').value = query;
        document.getElementById('searchQuery').textContent = `"${query}"`;
        performSearch(query);
    }
    
    // Search tabs
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.search-tab')) {
            switchSearchTab(e.target.closest('.search-tab'));
        }
    });
    
    // Popular search links
    document.addEventListener('click', function(e) {
        if (e.target && e.target.closest('.popular-search-link')) {
            e.preventDefault();
            const query = e.target.closest('.popular-search-link').dataset.query;
            document.getElementById('searchInput').value = query;
            document.getElementById('searchQuery').textContent = `"${query}"`;
            performSearch(query);
        }
    });
    
    // Apply filters
    document.getElementById('applyFilters')?.addEventListener('click', function() {
        const query = document.getElementById('searchInput').value;
        if (query) {
            performSearch(query);
        }
    });
}

function performSearch(query) {
    if (query.length < 2) return;
    
    // Show loading
    document.getElementById('searchLoading').classList.remove('d-none');
    document.getElementById('noResults').classList.add('d-none');
    
    // Hide all result sections
    document.querySelectorAll('.search-results').forEach(section => {
        section.classList.add('d-none');
    });
    
    // Simulate API call
    setTimeout(() => {
        generateSearchResults(query);
        document.getElementById('searchLoading').classList.add('d-none');
    }, 1000);
}

function generateSearchResults(query) {
    // Generate sample users
    const users = [
        {
            id: 1,
            username: 'sarah_tech',
            fullName: 'Sarah Johnson',
            bio: 'Teknoloji tutkunu ve ürün incelemecisi',
            avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
            followers: 1200,
            posts: 45,
            isFollowing: false
        },
        {
            id: 2,
            username: 'mehmet_home',
            fullName: 'Mehmet Demir',
            bio: 'Ev dekorasyonu ve yaşam tarzı',
            avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
            followers: 856,
            posts: 23,
            isFollowing: true
        }
    ];
    
    // Generate sample products
    const products = [
        {
            id: 1,
            title: 'iPhone 15 Pro',
            price: '₺45.999',
            category: 'Elektronik',
            brand: 'Apple',
            image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
            likes: 156,
            comments: 34
        },
        {
            id: 2,
            title: 'Air Max 270',
            price: '₺2.199',
            category: 'Ayakkabı',
            brand: 'Nike',
            image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
            likes: 89,
            comments: 12
        }
    ];
    
    // Generate sample posts
    const posts = [
        {
            id: 1,
            user: {
                username: 'admin',
                fullName: 'abdullah balkıçı',
                avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop'
            },
            title: 'En İyi Teknoloji Ürünleri 2025',
            description: 'Bu yıl çıkan en iyi teknoloji ürünlerini inceledim. Hangi ürünler gerçekten satın almaya değer?',
            type: 'discussion',
            category: 'Teknoloji',
            likes: 45,
            comments: 12,
            saves: 8,
            timeAgo: '2 saat önce'
        }
    ];
    
    // Generate sample collections
    const collections = [
        {
            id: 1,
            title: 'Teknoloji Ürünleri',
            description: 'En yeni teknoloji ürünleri koleksiyonum',
            user: {
                username: 'admin',
                fullName: 'abdullah balkıçı',
                avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop'
            },
            productCount: 15,
            viewCount: 1200,
            likeCount: 45,
            coverImage: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
        }
    ];
    
    // Update counts
    document.getElementById('usersCount').textContent = users.length;
    document.getElementById('productsCount').textContent = products.length;
    document.getElementById('postsCount').textContent = posts.length;
    document.getElementById('collectionsCount').textContent = collections.length;
    
    // Populate results
    populateUsersResults(users);
    populateProductsResults(products);
    populatePostsResults(posts);
    populateCollectionsResults(collections);
    
    // Show first tab results
    document.getElementById('usersResults').classList.remove('d-none');
    
    // Show load more buttons if needed
    if (users.length >= 10) {
        document.getElementById('loadMoreUsers').classList.remove('d-none');
    }
}

function populateUsersResults(users) {
    const grid = document.getElementById('usersGrid');
    grid.innerHTML = users.map(user => `
        <div class="col-lg-6 col-md-12">
            <div class="card user-collection-card">
                <div class="card-body">
                    <div class="d-flex align-items-center mb-3">
                        <img src="${user.avatar}" alt="Profile" class="rounded-circle me-3" width="60" height="60">
                        <div class="flex-grow-1">
                            <h6 class="mb-1 fw-bold">${user.fullName}</h6>
                            <small class="text-muted">@${user.username}</small>
                            <p class="text-muted small mb-2">${user.bio}</p>
                            <div class="d-flex align-items-center">
                                <span class="badge bg-light text-dark me-2">
                                    <i class="bi bi-people me-1"></i>${user.followers} Takipçi
                                </span>
                                <span class="badge bg-light text-dark">
                                    <i class="bi bi-file-post me-1"></i>${user.posts} Gönderi
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <button class="btn ${user.isFollowing ? 'btn-primary' : 'btn-outline-primary'} btn-sm follow-user-btn">
                            <i class="bi ${user.isFollowing ? 'bi-person-check' : 'bi-person-plus'} me-1"></i>
                            ${user.isFollowing ? 'Takip Ediliyor' : 'Takip Et'}
                        </button>
                        <a href="profile.html?user=${user.username}" class="btn btn-warning btn-sm">
                            Profili Gör
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function populateProductsResults(products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="col-lg-4 col-md-6">
            <div class="card product-card">
                <img src="${product.image}" class="card-img-top" alt="${product.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <small class="text-muted">${product.category}</small>
                    <h6 class="card-title fw-bold">${product.title}</h6>
                    <small class="text-muted">${product.brand}</small>
                    <p class="price-tag fw-bold text-warning mb-3">${product.price}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center">
                            <button class="btn btn-link p-0 me-3 interaction-btn like-btn">
                                <i class="bi bi-heart me-1"></i>${product.likes}
                            </button>
                            <button class="btn btn-link p-0 interaction-btn">
                                <i class="bi bi-chat me-1"></i>${product.comments}
                            </button>
                        </div>
                        <button class="btn btn-warning btn-sm open-product-detail-btn"
                                data-product-id="${product.id}"
                                data-product-title="${product.title}"
                                data-product-price="${product.price}"
                                data-product-category="${product.category}"
                                data-product-brand="${product.brand}"
                                data-product-image="${product.image}"
                                data-product-description="Bu ürün hakkında detaylı bilgi..."
                                data-product-likes="${product.likes}"
                                data-product-comments="${product.comments}">
                            İncele
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function populatePostsResults(posts) {
    const grid = document.getElementById('postsGrid');
    grid.innerHTML = posts.map(post => `
        <div class="card post-card mb-4">
            <div class="card-header">
                <div class="d-flex align-items-center">
                    <img src="${post.user.avatar}" alt="Profile" class="rounded-circle me-3" width="40" height="40">
                    <div class="flex-grow-1">
                        <h6 class="mb-0 fw-bold">${post.user.fullName}</h6>
                        <small class="text-muted">@${post.user.username} • ${post.timeAgo}</small>
                    </div>
                    <span class="badge bg-primary">${post.type === 'discussion' ? 'Tartışma' : 'Ürün'}</span>
                </div>
            </div>
            <div class="card-body">
                <h5 class="card-title">${post.title}</h5>
                <p class="card-text text-muted">${post.description}</p>
                <span class="badge bg-light text-dark">${post.category}</span>
            </div>
            <div class="card-footer">
                <div class="d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <button class="btn btn-link p-0 me-3 interaction-btn like-btn">
                            <i class="bi bi-heart me-1"></i>${post.likes}
                        </button>
                        <button class="btn btn-link p-0 me-3 interaction-btn">
                            <i class="bi bi-chat me-1"></i>${post.comments}
                        </button>
                        <button class="btn btn-link p-0 me-3 interaction-btn">
                            <i class="bi bi-arrow-repeat me-1"></i>
                        </button>
                    </div>
                    <div class="d-flex align-items-center">
                        <button class="btn btn-link p-0 me-2 interaction-btn save-btn">
                            <i class="bi bi-bookmark me-1"></i>${post.saves}
                        </button>
                        <button class="btn btn-link p-0 interaction-btn">
                            <i class="bi bi-share"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function populateCollectionsResults(collections) {
    const grid = document.getElementById('collectionsGrid');
    grid.innerHTML = collections.map(collection => `
        <div class="col-lg-6 col-md-12">
            <div class="card collection-card">
                <img src="${collection.coverImage}" class="card-img-top" alt="${collection.title}" style="height: 150px; object-fit: cover;">
                <div class="card-body">
                    <h6 class="card-title fw-bold">${collection.title}</h6>
                    <p class="card-text text-muted small">${collection.description}</p>
                    <div class="d-flex align-items-center mb-3">
                        <img src="${collection.user.avatar}" alt="Profile" class="rounded-circle me-2" width="24" height="24">
                        <small class="text-muted">@${collection.user.username}</small>
                    </div>
                    <div class="d-flex align-items-center mb-3">
                        <span class="badge bg-light text-dark me-2">
                            <i class="bi bi-box me-1"></i>${collection.productCount} Ürün
                        </span>
                        <span class="badge bg-light text-dark me-2">
                            <i class="bi bi-eye me-1"></i>${collection.viewCount} Görüntüleme
                        </span>
                        <span class="badge bg-light text-dark">
                            <i class="bi bi-heart me-1"></i>${collection.likeCount} Beğeni
                        </span>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <button class="btn btn-outline-danger btn-sm like-collection-btn">
                            <i class="bi bi-heart me-1"></i>${collection.likeCount}
                        </button>
                        <a href="collections.html?collection=${collection.id}" class="btn btn-warning btn-sm">
                            İncele
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function switchSearchTab(tab) {
    const tabType = tab.dataset.tab;
    
    // Update active tab
    document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Show corresponding results
    document.querySelectorAll('.search-results').forEach(results => {
        results.classList.add('d-none');
    });
    
    const targetResults = document.getElementById(tabType + 'Results');
    if (targetResults) {
        targetResults.classList.remove('d-none');
    }
    
    // Show/hide load more buttons
    document.querySelectorAll('[id^="loadMore"]').forEach(btn => {
        btn.classList.add('d-none');
    });
    
    const loadMoreBtn = document.getElementById('loadMore' + tabType.charAt(0).toUpperCase() + tabType.slice(1));
    if (loadMoreBtn) {
        loadMoreBtn.classList.remove('d-none');
    }
}

// Update the existing performSearch function
function performSearchOld(query) {
    if (query.length < 2) return;
    console.log('Searching for:', query);
}

// Load More Functions
function initializeLoadMore() {
    const loadMoreButtons = document.querySelectorAll('.btn-load-more');
    loadMoreButtons.forEach(button => {
        button.addEventListener('click', function() {
            loadMoreContent(this);
        });
    });
}

function loadMoreContent(button) {
    if (isLoading) return;
    
    isLoading = true;
    const originalText = button.textContent;
    button.textContent = 'Yükleniyor...';
    button.disabled = true;
    
    // Simulate loading
    setTimeout(() => {
        // Reset button
        button.textContent = originalText;
        button.disabled = false;
        isLoading = false;
        
        // In a real app, you would load more content here
        showToast('Daha fazla içerik yüklendi!', 'info');
    }, 1500);
}

// Utility Functions
function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    // Create toast element
    const toastId = 'toast-' + Date.now();
    const toastHtml = `
        <div id="${toastId}" class="toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    
    // Show toast
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement, {
        autohide: true,
        delay: 5000
    });
    toast.show();
    
    // Remove toast element after it's hidden
    toastElement.addEventListener('hidden.bs.toast', function() {
        toastElement.remove();
    });
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function timeAgo(date) {
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Az önce';
    if (diffInSeconds < 3600) return Math.floor(diffInSeconds / 60) + ' dakika önce';
    if (diffInSeconds < 86400) return Math.floor(diffInSeconds / 3600) + ' saat önce';
    if (diffInSeconds < 2592000) return Math.floor(diffInSeconds / 86400) + ' gün önce';
    if (diffInSeconds < 31536000) return Math.floor(diffInSeconds / 2592000) + ' ay önce';
    return Math.floor(diffInSeconds / 31536000) + ' yıl önce';
}

// Export functions for global access
window.openProductDetail = openProductDetail;
window.toggleLike = toggleLike;
window.toggleSave = toggleSave;
window.toggleRepost = toggleRepost;
window.toggleFollow = toggleFollow;
window.addPollOption = addPollOption;
window.removePollOption = removePollOption;
// NEXTALYA Search page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize search page if on that page
    if (window.location.pathname.includes('search.html')) {
        initializeSearchPage();
    }
});

// Search Page Functionality
function initializeSearchPage() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const searchTabs = document.querySelectorAll('.search-tab');
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Tab switching
    searchTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            searchTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update search results based on tab
            const tabType = this.dataset.tab;
            updateSearchResults(tabType);
        });
    });
    
    // Load more functionality
    const loadMoreBtn = document.getElementById('loadMoreResults');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreResults);
    }
}

// Handle search input
function handleSearch(e) {
    const query = e.target.value.trim();
    
    if (query.length < 2) {
        clearSearchResults();
        return;
    }
    
    // Debounce search
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
        performSearch(query);
    }, 300);
}

// Perform search
function performSearch(query) {
    // Show loading state
    const searchResults = document.getElementById('searchResults');
    if (searchResults) {
        searchResults.innerHTML = '<div class="text-center py-4"><div class="spinner-border text-primary" role="status"></div><p class="mt-2 text-muted">Aranıyor...</p></div>';
    }
    
    // Simulate API call
    setTimeout(() => {
        displaySearchResults(query);
    }, 1000);
}

// Display search results
function displaySearchResults(query) {
    const searchResults = document.getElementById('searchResults');
    if (!searchResults) return;
    
    // Mock search results
    const mockResults = [
        { type: 'product', title: 'iPhone 15 Pro', price: '₺45.999', image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop' },
        { type: 'product', title: 'Samsung Galaxy S24', price: '₺38.999', image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop' },
        { type: 'user', name: 'Ahmet Yılmaz', followers: '1.2K', image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop' }
    ];
    
    let resultsHtml = '';
    mockResults.forEach(result => {
        if (result.type === 'product') {
            resultsHtml += `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card h-100">
                        <img src="${result.image}" class="card-img-top" alt="${result.title}">
                        <div class="card-body">
                            <h6 class="card-title">${result.title}</h6>
                            <p class="card-text text-primary fw-bold">${result.price}</p>
                        </div>
                    </div>
                </div>
            `;
        } else if (result.type === 'user') {
            resultsHtml += `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card h-100">
                        <div class="card-body text-center">
                            <img src="${result.image}" class="rounded-circle mb-3" width="80" height="80" alt="${result.name}">
                            <h6 class="card-title">${result.name}</h6>
                            <p class="card-text text-muted">${result.followers} takipçi</p>
                            <button class="btn btn-outline-primary btn-sm">Takip Et</button>
                        </div>
                    </div>
                </div>
            `;
        }
    });
    
    searchResults.innerHTML = resultsHtml;
}

// Clear search results
function clearSearchResults() {
    const searchResults = document.getElementById('searchResults');
    if (searchResults) {
        searchResults.innerHTML = '';
    }
}

// Update search results based on tab
function updateSearchResults(tabType) {
    console.log('Switching to tab:', tabType);
    // Implement tab-specific search logic here
}

// Load more results
function loadMoreResults() {
    const loadMoreBtn = document.getElementById('loadMoreResults');
    if (loadMoreBtn) {
        loadMoreBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Yükleniyor...';
        loadMoreBtn.disabled = true;
    }
    
    // Simulate loading more results
    setTimeout(() => {
        if (loadMoreBtn) {
            loadMoreBtn.innerHTML = 'Daha Fazla Göster';
            loadMoreBtn.disabled = false;
        }
        // Add more results here
    }, 1500);
}



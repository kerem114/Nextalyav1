// NEXTALYA Home (index) page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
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



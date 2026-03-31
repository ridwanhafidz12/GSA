document.addEventListener('DOMContentLoaded', () => {
    // Set Target Date to April 1, 2026, 00:00:00 (Local Time)
    // You can customize the date here: Year, Month (0-indexed so 3 is April), Day, Hours, Minutes, Seconds
    const targetDate = new Date(2026, 3, 1, 0, 0, 0).getTime();

    // DOM Elements
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Make smooth initial load
    let intervalId;

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        // Base case: Countdown finished
        if (distance < 0) {
            clearInterval(intervalId);
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            document.querySelector('.countdown-wrapper h3').textContent = 'Pengumuman Telah Dibuka!';
            return;
        }

        // Time calculations
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update DOM with zero-padding
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // Initialize display immediately
    updateCountdown();

    // Run every second
    intervalId = setInterval(updateCountdown, 1000);
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const book = document.getElementById('book');
    const scene = document.querySelector('.scene');
    const toggleBtn = document.getElementById('toggleBook');

    // 1. Auto-Open on Load
    setTimeout(() => {
        if (book) book.classList.add('open');
    }, 1500);

    // 2. Click to Toggle
    const toggleOpen = () => {
        if (book) book.classList.toggle('open');
    };

    if (scene) scene.addEventListener('click', toggleOpen);
    if (toggleBtn) toggleBtn.addEventListener('click', toggleOpen);

    // 3. Advanced Interactive Tilt
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const moveX = (x - centerX) / 40;
        const moveY = (y - centerY) / 40;

        // Apply gentle rotation only if the book is in view
        if (scene) {
            scene.style.transform = `rotateX(${10 - moveY}deg) rotateY(${moveX}deg)`;
        }
    });

    // 4. Smooth Scrolling for Nav Links (Restored)
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Key navigation
document.addEventListener('keydown', (e) => {
    const book = document.getElementById('book');
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        if (book) book.classList.toggle('open');
    }
});

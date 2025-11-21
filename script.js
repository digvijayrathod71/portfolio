// Initialize AOS
AOS.init();

// GSAP Animations
gsap.from("header", { y: -100, opacity: 0, duration: 1 });
gsap.from("#hero h2", { x: -100, opacity: 0, duration: 1.5 });
gsap.from("#hero p", { x: 100, opacity: 0, duration: 1.5 });

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.dataset.theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
});

// Project Filtering
const buttons = document.querySelectorAll('.filter-buttons button');
const projects = document.querySelectorAll('.project-card');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        projects.forEach(project => {
            project.style.display = (filter === 'all' || project.dataset.category === filter) ? 'block' : 'none';
        });
    });
});
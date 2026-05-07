// Smooth scrolling effect

const links = document.querySelectorAll('nav a');

links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Welcome message

window.addEventListener('load', () => {
    console.log('Welcome to Yasmin Portfolio Website');
});

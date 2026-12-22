const theme = document.querySelector('#theme');
theme.addEventListener('click', () => {
    const light = document.documentElement.classList.toggle('light');
    theme.setAttribute('aria-pressed', String(!light));
});

document.querySelectorAll('.accordion-header, .projetos-btn').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls')) || button.nextElementSibling;
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
        panel.hidden = !panel.hidden;
        button.setAttribute('aria-expanded', String(!panel.hidden));
    });
});

const revealSections = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.classList.add('enter-section');
        revealSections.unobserve(target);
    }
});
document.querySelectorAll('.section, #projetos-container, .accordion-content')
    .forEach(section => revealSections.observe(section));

const actions = document.querySelector('nav');
let previous = 0;
window.addEventListener('scroll', () => {
    if (Math.abs(scrollY - previous) < 12 && scrollY > 80) return;
    actions.classList.toggle('folded', scrollY > 80 && scrollY > previous);
    previous = scrollY;
}, {passive:true});

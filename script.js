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

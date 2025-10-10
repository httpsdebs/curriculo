    function toggleProjetos() {
        const container = document.getElementById('projetos-container');
        container.style.display = container.style.display === 'none' ? 'block' : 'none';
    }
    
    document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('.accordion-header').forEach(button => {
            button.addEventListener('click', () => {
                const content = button.nextElementSibling;
                content.style.display = content.style.display === 'block' ? 'none' : 'block';
            });
        });
    });
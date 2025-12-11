document.addEventListener('DOMContentLoaded', function() {

    // 1. Validação de Formulário do Bootstrap (Mantida)
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // 2. NOVA INTERAÇÃO: Mostrar/Ocultar Senha
    // Seleciona todos os inputs de senha que queremos afetar
    const passwordFields = document.querySelectorAll('#loginPassword, #registerPassword');

    passwordFields.forEach(field => {
        // Encontra o elemento pai 'form-floating'
        const parent = field.closest('.form-floating');
        if (!parent) return;

        // Cria o ícone de "olho" dinamicamente
        const eyeIcon = document.createElement('i');
        eyeIcon.classList.add('bi', 'bi-eye-slash-fill', 'password-toggle-icon');
        
        // Adiciona um estilo básico para posicionar o ícone
        eyeIcon.style.position = 'absolute';
        eyeIcon.style.top = '50%';
        eyeIcon.style.right = '1rem';
        eyeIcon.style.transform = 'translateY(-50%)';
        eyeIcon.style.cursor = 'pointer';
        eyeIcon.style.zIndex = '100'; // Garante que fique acima do input
        eyeIcon.style.color = '#6c757d'; // Cor secundária do Bootstrap

        // Adiciona o ícone dentro do 'form-floating'
        parent.appendChild(eyeIcon);

        // Adiciona o evento de clique ao ícone
        eyeIcon.addEventListener('click', () => {
            // Verifica o tipo atual do campo
            const isPassword = field.type === 'password';
            
            // Alterna o tipo do campo
            field.type = isPassword ? 'text' : 'password';
            
            // Alterna a classe do ícone (olho aberto vs. olho fechado)
            eyeIcon.classList.toggle('bi-eye-slash-fill');
            eyeIcon.classList.toggle('bi-eye-fill');
        });
    });

});
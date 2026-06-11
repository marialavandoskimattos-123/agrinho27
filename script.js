document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. GERENCIAMENTO DE TEMA (CLARO/ESCURO)
    // ==========================================
    const toggleThemeCheckbox = document.querySelector('.theme-switch input[type="checkbox"]');
    const savedTheme = localStorage.getItem('theme');

    // Inicializa o tema baseado no histórico do usuário
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'dark') {
            toggleThemeCheckbox.checked = true;
        }
    }

    // Listener para o gatilho de mudança de tema
    toggleThemeCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }    
    });

    // ==========================================
    // 2. LOGICA INTERATIVA DO MODAL
    // ==========================================
    const modalElement = document.getElementById("modalInscricao");
    const openModalTriggers = document.querySelectorAll(".cta-button, .btn-contato");
    const closeModalTrigger = document.querySelector(".close-button");
    const interactionForm = document.getElementById("formSustentavel");

    // Abre o modal ao clicar em qualquer gatilho mapeado
    openModalTriggers.forEach(trigger => {
        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            modalElement.style.display = "block";
            modalElement.setAttribute('aria-hidden', 'false');
            document.getElementById("nome").focus(); // Melhora acessibilidade focando no input
        });
    });

    // Função de fechamento padrão
    const closeModal = () => {
        modalElement.style.display = "none";
        modalElement.setAttribute('aria-hidden', 'true');
    };

    closeModalTrigger.addEventListener("click", closeModal);

    // Fecha o modal ao clicar fora da caixa interna
    window.addEventListener("click", (event) => {
        if (event.target === modalElement) {
            closeModal();
        }
    });

    // Controla o envio do formulário de forma assíncrona/simulada
    interactionForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const userName = document.getElementById("nome").value;
        
        // Exibe feedback limpo ao usuário
        alert(`Obrigado pelo contato, ${userName}! Nossos engenheiros ambientais retornarão em breve.`);
        
        interactionForm.reset();
        closeModal();
    });

    // ==========================================
    // 3. ROLAGEM SUAVE (SMOOTH SCROLL)
    // ==========================================
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchorLink => {
        anchorLink.addEventListener('click', function(event) {
            const targetId = this.getAttribute('href');
            if (targetId !== "#") {
                event.preventDefault();
                const destinationSection = document.querySelector(targetId);
                if (destinationSection) {
                    destinationSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

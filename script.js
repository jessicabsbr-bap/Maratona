// Inicializa os ícones da biblioteca Lucide
lucide.createIcons();

// Controle do Menu Mobile
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Fecha o menu ao clicar em qualquer link interno
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Controle das Abas de Roteiro (Sexta, Sábado, Domingo)
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');

        // Atualiza aparência dos botões
        tabButtons.forEach(btn => {
            btn.classList.remove('active', 'bg-white', 'text-slate-900', 'shadow-sm');
            btn.classList.add('text-slate-600');
        });
        button.classList.add('active', 'bg-white', 'text-slate-900', 'shadow-sm');
        button.classList.remove('text-slate-600');

        // Exibe apenas o conteúdo correspondente
        tabContents.forEach(content => {
            if (content.id === `tab-${targetTab}`) {
                content.classList.remove('hidden');
            } else {
                content.classList.add('hidden');
            }
        });
    });
});

// Feedback simples do formulário de contato
const leadForm = document.getElementById('lead-form');
const formFeedback = document.getElementById('form-feedback');

if (leadForm && formFeedback) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formFeedback.classList.remove('hidden');
        leadForm.reset();
    });
}

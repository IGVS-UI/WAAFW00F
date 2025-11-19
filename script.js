/* ========================================
   OBJETO DE TRADUÇÕES (i18n)
   ======================================== */

const translations = {
    // Português
    'pt': {
        'nav-about': 'Início',
        'nav-features': 'O que é',
        'nav-works': 'Para que serve',
        'hero-title': 'Cyber Security',
        'hero-subtitle': 'Sua rede de segurança digital no piloto automático. Inteligência artificial aplicada em segurança, sem barulho.',
        'btn-try': 'Experimentar WAFW00F',
        'btn-learn': 'Saber Mais',
        'about-title': 'O que é WAFW00F?',
        'about-subtitle': 'Em uma era onde as ameaças são constantes e em evolução, acreditamos que seu sistema de defesa deve ser tão dinâmico quanto elas.',
        'about-card1-title': 'Segurança Avançada',
        'about-card1-text': 'WAFW00F é um identificador de Firewall de Aplicação Web (WAF). Detecta e identifica diferentes tipos de firewalls para melhorar sua estratégia de segurança.',
        'about-card2-title': 'Baseado em IA',
        'about-card2-text': 'Utiliza modelos de aprendizado de máquina para identificar padrões e comportamentos de WAFs com alta precisão e baixas taxas de falso positivo.',
        'about-card3-title': 'Detecção Rápida',
        'about-card3-text': 'Com algoritmos otimizados e processamento paralelo, WAFW00F pode identificar WAFs em segundos, não horas.',
        'features-title': 'Recursos Principais',
        'features-subtitle': 'Funcionalidades que fazem WAFW00F ser a solução mais completa do mercado',
        'features-card1-title': 'Detecção em Tempo Real',
        'features-card1-text': 'Monitora e identifica WAFs continuamente, permitindo que você sempre saiba qual tecnologia está protegendo seu alvo.',
        'features-card2-title': 'Análise Detalhada',
        'features-card2-text': 'Fornece relatórios completos com informações técnicas sobre o WAF detectado, seus pontos fortes e fracos.',
        'features-card3-title': 'Integração Fácil',
        'features-card3-text': 'API simples e documentada, permitindo integração rápida com suas ferramentas de teste de penetração e segurança.',
        'features-card4-title': 'Cobertura Global',
        'features-card4-text': 'Identifica mais de 35 diferentes tipos de WAF, desde os mais populares até tecnologias especializadas.',
        'howitworks-title': 'Como Funciona',
        'howitworks-subtitle': 'Um processo simples, mas poderoso, em 4 etapas',
        'howitworks-card1-title': 'Enviar Requisição',
        'howitworks-card1-text': 'Você envia uma requisição HTTP para o alvo que deseja analisar, contendo os parâmetros de teste.',
        'howitworks-card2-title': 'Analisar Resposta',
        'howitworks-card2-text': 'WAFW00F analisa a resposta do servidor, verificando cabeçalhos, conteúdo e características específicas.',
        'howitworks-card3-title': 'Comparar Padrões',
        'howitworks-card3-text': 'Compara os dados coletados com assinaturas conhecidas de diferentes WAFs em sua base de dados.',
        'howitworks-card4-title': 'Identificar WAF',
        'howitworks-card4-text': 'Identifica o WAF com alta precisão e fornece informações detalhadas sobre a tecnologia detectada.',
        'stats-title': 'Números que Falam',
        'stats-label1': 'Ataques Bloqueados no Ano Passado',
        'stats-label2': 'Tempo Médio de Resposta',
        'stats-label3': 'Integrações de Segurança',
        'stats-label4': 'Taxa de Detecção Precisa',
        'usecases-title': 'Casos de Uso',
        'usecases-subtitle': 'Veja como WAFW00F é usado em diferentes cenários',
        'usecases-card1-title': 'Empresas de Segurança',
        'usecases-card1-text': 'Equipes de segurança usam WAFW00F para reconhecimento e bypass de WAFs durante testes de penetração.',
        'usecases-card2-title': 'Pentesting',
        'usecases-card2-text': 'Profissionais de teste de penetração identificam qual WAF está em uso antes de desenvolver estratégias de teste.',
        'usecases-card3-title': 'Educação em Segurança',
        'usecases-card3-text': 'Usado em treinamentos e cursos de segurança para ensinar sobre detecção de WAFs e técnicas de bypass.',
        'usecases-card4-title': 'DevSecOps',
        'usecases-card4-text': 'Integrado em pipelines de CI/CD para validação contínua de arquitetura de segurança.',
        'installation-title': 'Como Instalar e Usar',
        'installation-subtitle': 'Primeiros passos com WAFW00F',
        'installation-card1-title': '1. Instalação via pip',
        'installation-card2-title': '2. Verificar WAF',
        'installation-card3-title': '3. Modo Agressivo',
        'installation-card4-title': '4. Salvar Resultado',
        'waf-title': 'WAFs Detectáveis',
        'waf-subtitle': 'WAFW00F pode identificar mais de 35 diferentes tipos de WAF',
        'waf-desc': 'WAF de alta performance',
        'footer-text': '© 2025 WAFW00F. Desenvolvido com ❤️ para a comunidade de segurança'
    },
    // Inglês
    'en': {
        'nav-about': 'Home',
        'nav-features': 'What is it',
        'nav-works': 'What for',
        'hero-title': 'Cyber Security',
        'hero-subtitle': 'Your digital safety net on autopilot. Intelligence-driven cybersecurity, without the noise.',
        'btn-try': 'Try WAFW00F',
        'btn-learn': 'Learn More',
        'about-title': 'What is WAFW00F?',
        'about-subtitle': 'In an era where threats are constant and evolving, we believe your defense system should be just as dynamic.',
        'about-card1-title': 'Advanced Security',
        'about-card1-text': 'WAFW00F is a Web Application Firewall (WAF) identifier. It detects and identifies different types of firewalls to improve your security strategy.',
        'about-card2-title': 'AI-Powered',
        'about-card2-text': 'Uses machine learning models to identify WAF patterns and behaviors with high accuracy and low false positive rates.',
        'about-card3-title': 'Fast Detection',
        'about-card3-text': 'With optimized algorithms and parallel processing, WAFW00F can identify WAFs in seconds, not hours.',
        'features-title': 'Main Features',
        'features-subtitle': 'Features that make WAFW00F the most complete solution on the market',
        'features-card1-title': 'Real-Time Detection',
        'features-card1-text': 'Monitors and identifies WAFs continuously, allowing you to always know what technology is protecting your target.',
        'features-card2-title': 'Detailed Analysis',
        'features-card2-text': 'Provides comprehensive reports with technical information about the detected WAF, its strengths and weaknesses.',
        'features-card3-title': 'Easy Integration',
        'features-card3-text': 'Simple and documented API, allowing quick integration with your penetration testing and security tools.',
        'features-card4-title': 'Global Coverage',
        'features-card4-text': 'Identifies more than 35 different types of WAF, from the most popular to specialized technologies.',
        'howitworks-title': 'How It Works',
        'howitworks-subtitle': 'A simple but powerful process in 4 steps',
        'howitworks-card1-title': 'Send Request',
        'howitworks-card1-text': 'You send an HTTP request to the target you want to analyze, containing test parameters.',
        'howitworks-card2-title': 'Analyze Response',
        'howitworks-card2-text': 'WAFW00F analyzes the server response, checking headers, content and specific characteristics.',
        'howitworks-card3-title': 'Compare Patterns',
        'howitworks-card3-text': 'Compares collected data with known signatures of different WAFs in its database.',
        'howitworks-card4-title': 'Identify WAF',
        'howitworks-card4-text': 'Identifies the WAF with high accuracy and provides detailed information about the detected technology.',
        'stats-title': 'Numbers That Speak',
        'stats-label1': 'Attacks Blocked Last Year',
        'stats-label2': 'Average Response Time',
        'stats-label3': 'Security Integrations',
        'stats-label4': 'Accurate Detection Rate',
        'usecases-title': 'Use Cases',
        'usecases-subtitle': 'See how WAFW00F is used in different scenarios',
        'usecases-card1-title': 'Security Companies',
        'usecases-card1-text': 'Security teams use WAFW00F for reconnaissance and WAF bypass during penetration tests.',
        'usecases-card2-title': 'Pentesting',
        'usecases-card2-text': 'Penetration testing professionals identify which WAF is in use before developing testing strategies.',
        'usecases-card3-title': 'Security Education',
        'usecases-card3-text': 'Used in security training and courses to teach about WAF detection and bypass techniques.',
        'usecases-card4-title': 'DevSecOps',
        'usecases-card4-text': 'Integrated into CI/CD pipelines for continuous validation of security architecture.',
        'installation-title': 'How to Install and Use',
        'installation-subtitle': 'First steps with WAFW00F',
        'installation-card1-title': '1. Install via pip',
        'installation-card2-title': '2. Check WAF',
        'installation-card3-title': '3. Aggressive Mode',
        'installation-card4-title': '4. Save Result',
        'waf-title': 'Detectable WAFs',
        'waf-subtitle': 'WAFW00F can identify more than 35 different types of WAF',
        'waf-desc': 'High-performance WAF',
        'footer-text': '© 2025 WAFW00F. Developed with ❤️ for the security community'
    }
};

/* ========================================
   GERENCIAMENTO DE IDIOMA
   ======================================== */

// Função para obter o idioma armazenado ou padrão
function getCurrentLanguage() {
    return localStorage.getItem('language') || 'pt';
}

// Função para mudar o idioma
function toggleLanguage() {
    const currentLang = getCurrentLanguage();
    const newLang = currentLang === 'pt' ? 'en' : 'pt';
    
    localStorage.setItem('language', newLang);
    updateLanguage(newLang);
    updateTranslateButton(newLang);
}

// Função para atualizar todo o conteúdo para um idioma específico
function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = translations[lang][key];
    });
    
    document.documentElement.lang = lang;
}

// Função para atualizar o ícone do botão de tradução
function updateTranslateButton(lang) {
    const translateBtn = document.getElementById('translateBtn');
    translateBtn.textContent = lang === 'pt' ? '🇺🇸' : '🇧🇷';
}

/* ========================================
   GERENCIAMENTO DE TEMA CLARO/ESCURO
   ======================================== */

// Função para obter o tema armazenado ou padrão
function getCurrentTheme() {
    return localStorage.getItem('theme') || 'light';
}

// Função para alternar entre tema claro e escuro
function toggleDarkMode() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
}

// Função para aplicar um tema específico
function applyTheme(theme) {
    const body = document.body;
    
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        document.getElementById('themeToggle').innerHTML = `
            <svg class="icon" viewBox="0 0 24 24">
                <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91l1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z"/>
            </svg>
        `;
    } else {
        body.classList.remove('dark-mode');
        document.getElementById('themeToggle').innerHTML = `
            <svg class="icon" viewBox="0 0 24 24">
                <path d="M9.37,5.51C9.19,6.15,9.1,6.82,9.1,7.5c0,4.08,3.32,7.4,7.4,7.4c0.68,0,1.35-0.09,1.99-0.27C17.45,17.19,14.93,19,12,19 c-3.86,0-7-3.14-7-7C5,9.07,6.81,6.55,9.37,5.51z M12,3c-4.97,0-9,4.03-9,9s4.03,9,9,9s9-4.03,9-9c0-0.46-0.04-0.92-0.1-1.36 c-0.98,1.37-2.58,2.26-4.4,2.26c-2.98,0-5.4-2.42-5.4-5.4c0-1.81,0.89-3.42,2.26-4.4C12.92,3.04,12.46,3,12,3L12,3z"/>
            </svg>
        `;
    }
}

/* ========================================
   ANIMAÇÕES AO SCROLL
   ======================================== */

// Função para observar elementos ao fazer scroll
function observeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Para elementos em grid, adiciona um delay progressivo
                if (entry.target.parentElement.classList.contains('cards-grid') || 
                    entry.target.parentElement.classList.contains('stats-grid')) {
                    const siblings = Array.from(entry.target.parentElement.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    const scrollElements = document.querySelectorAll('.card, .stat-item');
    
    scrollElements.forEach(element => {
        observer.observe(element);
    });
}

/* ========================================
   INTERAÇÕES DO ROBÔ
   ======================================== */

// Função para seguir o mouse com os olhos do robô
function followMouse(event) {
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    
    const eyeLeft = document.getElementById('eyeLeft');
    const eyeRight = document.getElementById('eyeRight');
    
    const eyeDefaultX = 90;
    const eyeDefaultY = 35;
    const eyeDefaultRightX = 110;
    
    const maxDistance = 3;
    
    const distX = mouseX - (eyeDefaultX * window.innerWidth / 200);
    const distY = mouseY - (eyeDefaultY * window.innerHeight / 300);
    const distance = Math.sqrt(distX * distX + distY * distY);
    const angle = Math.atan2(distY, distX);
    
    const moveX = Math.cos(angle) * Math.min(maxDistance, distance / 100);
    const moveY = Math.sin(angle) * Math.min(maxDistance, distance / 100);
    
    eyeLeft.setAttribute('cx', eyeDefaultX + moveX);
    eyeLeft.setAttribute('cy', eyeDefaultY + moveY);
    
    eyeRight.setAttribute('cx', eyeDefaultRightX + moveX);
    eyeRight.setAttribute('cy', eyeDefaultY + moveY);
}

// Função para animar o robô ao passar o mouse
function robotHover() {
    const armLeft = document.getElementById('armLeft');
    const armRight = document.getElementById('armRight');
    
    armLeft.style.transform = 'rotate(45deg)';
    armRight.style.transform = 'rotate(-45deg)';
    
    const robotScreen = document.querySelector('.robot-screen');
    if (robotScreen) {
        robotScreen.style.opacity = '1';
        robotScreen.style.filter = 'brightness(1.5)';
    }
}

// Função para voltar o robô ao normal
function robotNormal() {
    const armLeft = document.getElementById('armLeft');
    const armRight = document.getElementById('armRight');
    
    armLeft.style.transform = 'rotate(0deg)';
    armRight.style.transform = 'rotate(0deg)';
    
    const robotScreen = document.querySelector('.robot-screen');
    if (robotScreen) {
        robotScreen.style.opacity = '0.5';
        robotScreen.style.filter = 'brightness(1)';
    }
}

/* ========================================
   INICIALIZAÇÃO
   ======================================== */

// Função chamada quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    // Aplica o tema armazenado
    const theme = getCurrentTheme();
    applyTheme(theme);
    
    // Atualiza o idioma armazenado
    const language = getCurrentLanguage();
    updateLanguage(language);
    updateTranslateButton(language);
    
    // Inicia as animações de scroll
    observeScrollAnimations();
    
    // Adiciona listener para o mouse acompanhar o robô
    document.addEventListener('mousemove', followMouse);
    
    // Adiciona eventos aos botões
    document.getElementById('translateBtn').addEventListener('click', toggleLanguage);
    document.getElementById('themeToggle').addEventListener('click', toggleDarkMode);
    document.querySelector('.account-btn').addEventListener('click', () => {
        alert('Funcionalidade em desenvolvimento');
    });
    
    // Adiciona eventos ao robô
    const robot = document.getElementById('robot');
    robot.addEventListener('mouseover', robotHover);
    robot.addEventListener('mouseout', robotNormal);
    
    // Adiciona eventos aos botões da hero
    document.querySelector('.btn-primary').addEventListener('click', () => {
        alert('Funcionalidade em desenvolvimento - Experimentar WAFW00F');
    });
    
    document.querySelector('.btn-secondary').addEventListener('click', () => {
        alert('Funcionalidade em desenvolvimento - Saber Mais');
    });
});
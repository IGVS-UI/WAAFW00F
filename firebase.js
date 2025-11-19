// firebase.js

// --- CONFIGURAÇÃO DO FIREBASE ---
// Importações para o Firebase SDK v9+
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js';
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    GoogleAuthProvider, // Importa o provedor Google
    GithubAuthProvider, // Importa o provedor GitHub
    signInWithPopup     // Importa a função para login com popup
} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js';

const firebaseConfig = {
    apiKey: "AIzaSyCmEITgMN4TrRzoXm1zVWCtuJ5GMK2fi4A",
    authDomain: "waafw00f.firebaseapp.com",
    projectId: "waafw00f",
    storageBucket: "waafw00f.firebasestorage.app",
    messagingSenderId: "316626787917",
    appId: "1:316626787917:web:921e41ac25efbade5c8604",
    measurementId: "G-YGJ65EC2XB"
};

// Inicialize o Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Obtém a instância de autenticação

// --- FUNÇÃO UTILITÁRIA: EXIBIR MENSAGENS NA TELA ---
window.showMessage = function(msg, isError = true) {
    const messageDisplay = document.getElementById('message');
    if (messageDisplay) {
        messageDisplay.textContent = msg;
        messageDisplay.style.color = isError ? 'red' : 'green';
    } else {
        console.warn("Elemento 'message' não encontrado na página para exibir:", msg);
    }
};

// --- FUNÇÕES DE AUTENTICAÇÃO CHAMADAS PELAS PÁGINAS HTML ---

window.signupUser = async function(email, password) {
    window.showMessage('');
    try {
        await createUserWithEmailAndPassword(auth, email, password); // Usa o auth obtido
        window.showMessage('Usuário registrado com sucesso!', false);
    } catch (error) {
        window.showMessage(`Erro ao registrar: ${error.message}`);
    }
};

window.loginUser = async function(email, password) {
    window.showMessage('');
    try {
        await signInWithEmailAndPassword(auth, email, password); // Usa o auth obtido
        window.showMessage('Login efetuado com sucesso!', false);
    } catch (error) {
        window.showMessage(`Erro ao fazer login: ${error.message}`);
    }
};

window.logoutUser = async function() {
    window.showMessage('');
    try {
        await signOut(auth); // Usa o auth obtido
        window.showMessage('Você saiu da sua conta.', false);
    } catch (error) {
        window.showMessage(`Erro ao sair: ${error.message}`);
    }
};

// --- NOVAS FUNÇÕES PARA LOGIN COM PROVEDORES SOCIAIS ---

// Login com Google
window.signInWithGoogle = async function() {
    window.showMessage('');
    const provider = new GoogleAuthProvider(); // Instancia o provedor Google
    try {
        await signInWithPopup(auth, provider); // Usa signInWithPopup
        window.showMessage('Login com Google efetuado com sucesso!', false);
    } catch (error) {
        window.showMessage(`Erro ao fazer login com Google: ${error.message}`);
        console.error(error);
    }
};

// Login com GitHub
// PRÉ-REQUISITO: Você precisa habilitar o GitHub como provedor no console do Firebase
// e configurar as credenciais OAuth do GitHub.
window.signInWithGitHub = async function() {
    window.showMessage('');
    const provider = new GithubAuthProvider(); // Instancia o provedor GitHub
    try {
        await signInWithPopup(auth, provider);
        window.showMessage('Login com GitHub efetuado com sucesso!', false);
    } catch (error) {
        window.showMessage(`Erro ao fazer login com GitHub: ${error.message}`);
        console.error(error);
    }
};


// --- OUVINTE DE ESTADO DE AUTENTICAÇÃO (onAuthStateChanged) ---
onAuthStateChanged(auth, (user) => {
    const currentPath = window.location.pathname;

    if (user) {
        if (currentPath.includes('index.html') || currentPath.includes('cadastro.html') || currentPath === '/') {
            window.location.href = 'pagina-segura.html';
        } else if (currentPath.includes('pagina-segura.html')) {
            const userEmailDisplay = document.getElementById('userEmailDisplay');
            if (userEmailDisplay) {
                userEmailDisplay.textContent = user.email;
            }
        }
    } else {
        if (currentPath.includes('pagina-segura.html')) {
            window.location.href = 'index.html';
        }
    }
});

// --- EVENT LISTENERS PARA BOTÕES DE LOGIN ---
// É importante que esses listeners sejam adicionados *depois* que o DOM esteja carregado,
// e *depois* que as funções de autenticação estejam definidas.
document.addEventListener('DOMContentLoaded', () => {
    // Event listener para o formulário de login (email/senha)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            await window.loginUser(email, password);
        });
    }

    // Event listener para o botão de login com Google
    const googleSignInBtn = document.getElementById('googleSignInBtn');
    if (googleSignInBtn) {
        googleSignInBtn.addEventListener('click', window.signInWithGoogle);
    }

    // Event listener para o botão de login com GitHub
    const githubSignInBtn = document.getElementById('githubSignInBtn');
    if (githubSignInBtn) {
        githubSignInBtn.addEventListener('click', window.signInWithGitHub);
    }
});

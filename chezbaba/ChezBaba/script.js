window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('pageLoader').classList.add('hidden'), 300);
});

// ======================================
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const total = cart.reduce((sum, item) => sum + parseInt(item.quantity || 1), 0);
    document.querySelectorAll('#cartCount').forEach(b => {
        b.textContent = total;
        b.style.display = total > 0 ? 'flex' : 'none';
    });
}
window.addEventListener('load', updateCartBadge);

// ============================================
// GESTION NAVIGATION MOBILE - UNIFIÉE
// ============================================

// Menu mobile overlay
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileCategoryIcon = document.getElementById('mobileCategoryIcon');
const mobileCloseBtn = document.getElementById('mobileCloseBtn');

// Modals
const modals = {
    login: document.getElementById('loginModal'),
    register: document.getElementById('registerModal'),
    sellerRegister: document.getElementById('sellerRegisterModal'),
};

// Ouvrir le menu mobile
if (mobileCategoryIcon) {
    mobileCategoryIcon.addEventListener('click', function(e) {
        e.preventDefault();
        openMobileOverlay();
    });
}

// Fermer le menu mobile
if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', function(e) {
        e.preventDefault();
        closeMobileOverlay();
    });
}

// Fermer en cliquant à l'extérieur
if (mobileOverlay) {
    mobileOverlay.addEventListener('click', function(e) {
        if (e.target === mobileOverlay) {
            closeMobileOverlay();
        }
    });
}

// Fermer avec la touche Échap
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileOverlay.classList.contains('active')) {
        closeMobileOverlay();
    }
});

function openMobileOverlay() {
    if (mobileOverlay) {
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeMobileOverlay() {
    if (mobileOverlay) {
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Navigation dans le menu mobile
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        closeMobileOverlay();
    });
});

// ============================================
// RECHERCHE MOBILE - UNIFIÉE
// ============================================

// Recherche avec l'icône mobile
document.querySelectorAll('.search-icon-mobile').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const searchInput = this.closest('.search_input_button').querySelector('.search_input');
        const searchTerm = searchInput.value.trim();
        
        if (searchTerm) {
            window.location.href = `produits.html?search=${encodeURIComponent(searchTerm)}`;
        } else {
            searchInput.focus();
        }
    });
});

// Recherche avec le bouton (desktop)
document.querySelectorAll('.search_button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const searchInput = this.closest('.search_input_button').querySelector('.search_input');
        const searchTerm = searchInput.value.trim();
        
        if (searchTerm) {
            window.location.href = `produits.html?search=${encodeURIComponent(searchTerm)}`;
        }
    });
});

// Recherche avec Entrée
document.querySelectorAll('.search_input').forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const searchTerm = this.value.trim();
            
            if (searchTerm) {
                window.location.href = `produits.html?search=${encodeURIComponent(searchTerm)}`;
            }
        }
    });
});

// ============================================
// MODALS - UNIFIÉES
// ============================================

function openModal(modalName) {
    closeAllModals();
    closeMobileOverlay();
    if (modals[modalName]) {
        modals[modalName].classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeAllModals() {
    Object.values(modals).forEach(modal => {
        if (modal) modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

// Gestion des modals de connexion/inscription
document.addEventListener('DOMContentLoaded', function() {
    // Boutons de connexion
    document.querySelectorAll('#loginBtn, #mobileLoginBtn').forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                openModal('login');
            });
        }
    });

    // Boutons d'inscription
    document.querySelectorAll('#registerBtn, #mobileRegisterBtn').forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                openModal('register');
            });
        }
    });

    // Bouton vendre
    const vendreBtn = document.getElementById('vendreBtn');
    if (vendreBtn) {
        vendreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('sellerRegister');
        });
    }

    // Bouton sell dans hero
    const sellBtn = document.getElementById('sellBtn');
    if (sellBtn) {
        sellBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('sellerRegister');
        });
    }

    // Bouton explore
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'categorie.html';
        });
    }
});

// Switches entre les modals
document.getElementById('switchToRegister')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('register');
});

document.getElementById('switchToLogin')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('login');
});

document.getElementById('switchToLoginFromSeller')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('login');
});

document.getElementById('registerAsSeller')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('sellerRegister');
});

// Fermer les modals
document.querySelectorAll('.modal-close').forEach(closeBtn => {
    closeBtn.addEventListener('click', closeAllModals);
});

window.addEventListener('click', (e) => {
    Object.values(modals).forEach(modal => {
        if (e.target === modal) {
            closeAllModals();
        }
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllModals();
        closeMobileOverlay();
    }
});

// ============================================
// ANIMATIONS
// ============================================

// Animation au défilement
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.slide-in').forEach(el => {
    observer.observe(el);
});

// Animation du logo
document.querySelector('.logo_link')?.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1) rotate(2deg)';
});

document.querySelector('.logo_link')?.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
});

// ============================================
// GESTION DES FORMULAIRES (CONNECTÉ AU BACK-END)
// ============================================

const API_URL = "http://localhost:5000";

// Fonction pour afficher les messages
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `alert-message ${type}`;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}

// Fonction pour sauvegarder l'utilisateur connecté
function saveUserData(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    updateUIForLoggedInUser(user);
}

// Fonction pour mettre à jour l'interface utilisateur
function updateUIForLoggedInUser(user) {
    // Mettre à jour le texte de bienvenue
    const welcomeText = document.querySelector('.navBar_connexion_inscrption_text');
    if (welcomeText) {
        welcomeText.innerHTML = `
            Bonjour <strong>${user.nom}</strong>!
            <a href="profil-acheteur.html" class="connexion_link">Mon compte</a>
            <a href="#" class="aide_link" id="logoutBtn">Déconnexion</a>
        `;
        
        // Ajouter l'événement de déconnexion
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// Fonction de déconnexion
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    showMessage('Déconnexion réussie!');
    setTimeout(() => location.reload(), 1500);
}

// Vérifier si l'utilisateur est connecté au chargement
window.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        updateUIForLoggedInUser(user);
    }
});

// ============================================
// 1. FORMULAIRE DE CONNEXION
// ============================================
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const motdepasse = document.getElementById('loginPassword').value;

    // Validation basique
    if (!email || !motdepasse) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, motdepasse })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage(`Bienvenue ${data.user.nom}!`, 'success');
            saveUserData(data.token, data.user);
            
            // Fermer le modal et rediriger
            setTimeout(() => {
                closeAllModals();
                // Rediriger selon le rôle
                if (data.user.role === 'vendor') {
                    window.location.href = 'dashboard-profil-acheteur.html';
                } else {
                    window.location.href = 'index.html';
                }
            }, 1500);
        } else {
            showMessage(data.error || 'Email ou mot de passe incorrect', 'error');
        }
    } catch (error) {
        console.error('Erreur de connexion:', error);
        showMessage('Impossible de se connecter au serveur', 'error');
    }
});

// ============================================
// 2. FORMULAIRE D'INSCRIPTION CLIENT
// ============================================
document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nom = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const motdepasse = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    // Validations
    if (!nom || !email || !motdepasse || !confirmPassword) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }

    if (motdepasse !== confirmPassword) {
        showMessage('Les mots de passe ne correspondent pas', 'error');
        return;
    }

    if (motdepasse.length < 6) {
        showMessage('Le mot de passe doit contenir au moins 6 caractères', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nom,
                email,
                motdepasse,
                role: 'client' // Role client par défaut
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage(`Compte créé avec succès! Bienvenue ${data.user.nom}!`, 'success');
            saveUserData(data.token, data.user);
            
            // Fermer le modal et rediriger
            setTimeout(() => {
                closeAllModals();
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage(data.error || 'Erreur lors de l\'inscription', 'error');
        }
    } catch (error) {
        console.error('Erreur d\'inscription:', error);
        showMessage('Impossible de se connecter au serveur', 'error');
    }
});

// ============================================
// 3. FORMULAIRE D'INSCRIPTION VENDEUR
// ============================================
document.getElementById('sellerRegisterForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nom = document.getElementById('sellerName').value.trim();
    const email = document.getElementById('sellerEmail').value.trim();
    const telephone = document.getElementById('sellerPhone').value.trim();
    const shopName = document.getElementById('shopName').value.trim();
    const motdepasse = document.getElementById('sellerPassword').value;
    const confirmPassword = document.getElementById('sellerConfirmPassword').value;

    // Validations
    if (!nom || !email || !telephone || !shopName || !motdepasse || !confirmPassword) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }

    if (motdepasse !== confirmPassword) {
        showMessage('Les mots de passe ne correspondent pas', 'error');
        return;
    }

    if (motdepasse.length < 6) {
        showMessage('Le mot de passe doit contenir au moins 6 caractères', 'error');
        return;
    }

    try {
        // Étape 1 : Créer le compte vendeur
        const registerResponse = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nom,
                email,
                motdepasse,
                role: 'vendor' // Role vendeur
            })
        });

        const registerData = await registerResponse.json();

        if (!registerResponse.ok) {
            showMessage(registerData.error || 'Erreur lors de l\'inscription', 'error');
            return;
        }

        // Sauvegarder le token temporairement
        const token = registerData.token;

        // Étape 2 : Créer la boutique
        const shopResponse = await fetch(`${API_URL}/shops/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                nom: shopName,
                description: `Boutique de ${nom}`,
                logo: 'https://via.placeholder.com/150' // Logo par défaut
            })
        });

        const shopData = await shopResponse.json();

        if (shopResponse.ok) {
            showMessage(`Boutique "${shopName}" créée avec succès! En attente de validation.`, 'success');
            saveUserData(token, registerData.user);
            
            // Fermer le modal et rediriger
            setTimeout(() => {
                closeAllModals();
                window.location.href = 'dashboard-vendeur.html';
            }, 2000);
        } else {
            showMessage(shopData.error || 'Compte créé mais erreur lors de la création de la boutique', 'error');
            saveUserData(token, registerData.user);
        }
    } catch (error) {
        console.error('Erreur d\'inscription vendeur:', error);
        showMessage('Impossible de se connecter au serveur', 'error');
    }
});
const slides = document.querySelectorAll(".slide");
const pagination = document.querySelector(".pagination");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const pauseBtn = document.getElementById("pause");

let index = 0;
let playing = true;
let interval;

// Create pagination bullets
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => goToSlide(i));
  pagination.appendChild(dot);
});

const bullets = pagination.querySelectorAll("span");

// Display a slide
function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  bullets.forEach(dot => dot.classList.remove("active"));

  slides[i].classList.add("active");
  bullets[i].classList.add("active");
}

// Go to a specific slide
function goToSlide(i) {
  index = i;
  showSlide(index);
}

// Next slide
function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

// Previous slide
function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

// Auto play function
function startAuto() {
  interval = setInterval(nextSlide, 3000);
}

function stopAuto() {
  clearInterval(interval);
}

pauseBtn.addEventListener("click", () => {
  if (playing) {
    stopAuto();
    pauseBtn.textContent = "▶";
  } else {
    startAuto();
    pauseBtn.textContent = "⏸";
  }
  playing = !playing;
});

next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

// Init
showSlide(index);
startAuto();


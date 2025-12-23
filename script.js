/**
 * CELEB INC | Core Banking Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Reveal Animations
    // This triggers the smooth fade-in effect for the hero section
    const revealElements = document.querySelectorAll('.reveal');
    
    // Small timeout to ensure the browser has painted the initial state
    setTimeout(() => {
        revealElements.forEach(el => {
            el.classList.add('active');
        });
    }, 100);
});

/**
 * MODAL SYSTEM
 * Displays alerts in a centered modal per user requirements.
 */
function showAlert(message) {
    const overlay = document.getElementById('modalOverlay');
    const messageContainer = document.getElementById('modalMessage');
    const modalBox = document.getElementById('modalBox');

    // Set the message text
    messageContainer.innerText = message;

    // Show the overlay first (hidden to flex)
    overlay.classList.remove('hidden');

    // Trigger animation in the next frame
    requestAnimationFrame(() => {
        overlay.classList.add('active');
        modalBox.style.opacity = "1";
        modalBox.style.transform = "scale(1)";
    });
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    const modalBox = document.getElementById('modalBox');

    // Start closing animation
    overlay.classList.remove('active');
    modalBox.style.opacity = "0";
    modalBox.style.transform = "scale(0.9)";

    // Wait for animation to finish before hiding element
    setTimeout(() => {
        overlay.classList.add('hidden');
    }, 300);
}

// Close modal if user clicks on the backdrop/overlay
window.addEventListener('click', (event) => {
    const overlay = document.getElementById('modalOverlay');
    if (event.target === overlay) {
        closeModal();
    }
});

// Accessibility: Close modal on 'Escape' key press
window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeModal();
    }
});


// Toggle for Mobile Sidebar Drawer
function toggleMobileMenu() {
    const drawer = document.getElementById('drawerContent');
    const backdrop = document.getElementById('drawerBackdrop');
    const drawerContainer = document.getElementById('mobileDrawer');

    if (drawer.classList.contains('-translate-x-full')) {
        // Open
        drawerContainer.classList.remove('pointer-events-none');
        drawer.classList.remove('-translate-x-full');
        backdrop.classList.add('opacity-100');
        backdrop.classList.add('pointer-events-auto');
    } else {
        // Close
        drawer.classList.add('-translate-x-full');
        backdrop.classList.remove('opacity-100');
        backdrop.classList.remove('pointer-events-auto');
        setTimeout(() => {
            drawerContainer.classList.add('pointer-events-none');
        }, 300);
    }
}

// Ensure elements reveal when scrolling
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));




        const codeSnippet = [
            "> INITIALIZING CELEB_INC_PROTECT_V4...",
            "> LOADING RSA_4096 BIT ARCHITECTURE...",
            "> GENERATING EPHEMERAL KEYS FOR TRANSACTION...",
            " ",
            "class CelebEncryption {",
            "  constructor(vaultID) {",
            "    this.client = 'CELEB_INC_PRIVATE';",
            "    this.entropy = Math.random() * Date.now();",
            "    this.status = 'ENCRYPTED';",
            "  }",
            " ",
            "  async fetchSovereignNode() {",
            "    return await Proxy.connect('CH_ALPS_VAULT');",
            "  }",
            " ",
            "  async encrypt(assets) {",
            "    const key = await this.fetchSovereignNode();",
            "    console.log('PROTECTING ASSET: ' + assets.id);",
            "    return btoa(this.entropy + assets.value);",
            "  }",
            "}",
            " ",
            "> HANDSHAKE SUCCESSFUL.",
            "> PROTOCOL: AES-256-GCM ACTIVE.",
            "> STATUS: SOVEREIGNTY SECURED."
        ];

        function showAlert(msg) {
            // Check if user is asking for API Docs to run the code animation
            if (msg.toLowerCase().includes('api documentation')) {
                runEncryptionSimulation();
            } else {
                // Standard alert in modal
                const container = document.getElementById('terminalContent');
                container.innerHTML = `<div class="text-blue-400 mb-4">> SYSTEM NOTIFICATION</div><div class="text-white text-lg">${msg}</div>`;
                document.getElementById('modalFooter').classList.remove('hidden');
                showModal();
            }
        }

        function runEncryptionSimulation() {
            const container = document.getElementById('terminalContent');
            container.innerHTML = "";
            document.getElementById('modalFooter').classList.add('hidden');
            showModal();

            let line = 0;
            function typeLine() {
                if (line < codeSnippet.length) {
                    const div = document.createElement('div');
                    div.className = "mb-1 opacity-0 transition-opacity duration-300";
                    div.innerText = codeSnippet[line];
                    container.appendChild(div);
                    
                    // Small delay to trigger CSS transition
                    setTimeout(() => div.classList.remove('opacity-0'), 10);
                    
                    line++;
                    setTimeout(typeLine, 120); 
                } else {
                    document.getElementById('modalFooter').classList.remove('hidden');
                }
            }
            typeLine();
        }

        function showModal() {
            const overlay = document.getElementById('modalOverlay');
            const box = document.getElementById('modalBox');
            overlay.classList.remove('hidden');
            overlay.classList.add('flex');
            setTimeout(() => {
                box.classList.remove('scale-95', 'opacity-0');
            }, 10);
        }

        function closeModal() {
            const overlay = document.getElementById('modalOverlay');
            const box = document.getElementById('modalBox');
            box.classList.add('scale-95', 'opacity-0');
            setTimeout(() => {
                overlay.classList.add('hidden');
                overlay.classList.remove('flex');
            }, 300);
        }




        // --- AUTHENTICATION ENGINE ---

// 1. Handle Login
function handleLogin() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;

    // Hardcoded "Master Account" Check
    if (email === "JoshHopkins@gmail.com" && pass === "JoshHopkins001") {
        saveSession("Josh Hopkins", "JoshHopkins@gmail.com");
        return;
    }

    // Check LocalStorage for custom users
    const users = JSON.parse(localStorage.getItem('obsidian_users') || "[]");
    const userFound = users.find(u => u.email === email && u.pass === pass);

    if (userFound) {
        saveSession(userFound.name, userFound.email);
    } else {
        showCenteredModalAlert(`
            <div class="p-10 text-center">
                <i class="fas fa-user-lock text-red-500 text-3xl mb-4"></i>
                <h3 class="text-white font-black uppercase italic">Access Denied</h3>
                <p class="text-gray-500 text-[9px] uppercase tracking-widest mt-2">Invalid credentials for this terminal node.</p>
                <button onclick="closeCenteredModal()" class="mt-8 w-full py-4 bg-white/5 text-gray-400 rounded-xl font-black uppercase text-[8px]">Retry</button>
            </div>
        `);
    }
}

// 2. Handle Registration
function handleRegister() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-pass').value;

    // Rule: Cannot use Josh's email
    if (email.toLowerCase() === "joshhopkins@gmail.com") {
        showCenteredModalAlert(`
            <div class="p-10 text-center">
                <i class="fas fa-shield-virus text-red-500 text-3xl mb-4"></i>
                <h3 class="text-white font-black uppercase italic">Email Occupied</h3>
                <p class="text-gray-500 text-[9px] uppercase tracking-widest mt-2">This identity is already registered with a Tier 1 Obsidian Vault.</p>
                <button onclick="closeCenteredModal()" class="mt-8 w-full py-4 bg-white/5 text-gray-400 rounded-xl font-black uppercase text-[8px]">Use Different Mail</button>
            </div>
        `);
        return;
    }

    if (!name || !email || !pass) {
        showAlert("All fields are mandatory for encryption.");
        return;
    }

    // Save to LocalStorage
    let users = JSON.parse(localStorage.getItem('obsidian_users') || "[]");
    users.push({ name, email, pass });
    localStorage.setItem('obsidian_users', JSON.stringify(users));

    showCenteredModalAlert(`
        <div class="p-10 text-center">
            <i class="fas fa-check-circle text-green-500 text-3xl mb-4"></i>
            <h3 class="text-white font-black uppercase italic">Account Created</h3>
            <p class="text-gray-500 text-[9px] uppercase tracking-widest mt-2">Terminal access granted for ${name}.</p>
            <button onclick="toggleAuth('login'); closeCenteredModal();" class="mt-8 w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase text-[8px]">Proceed to Login</button>
        </div>
    `);
}

// 3. Helper: Save Session and Boot Dashboard
function saveSession(name, email) {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('obsidian_user_name', name);
    localStorage.setItem('obsidian_user_email', email);
    
    // Animate transition and load the app
    location.reload(); // Quickest way to trigger the new name across all UI components
}

// 4. Form Toggler
function toggleAuth(mode) {
    const login = document.getElementById('login-form');
    const reg = document.getElementById('register-form');
    if (mode === 'reg') {
        login.classList.add('hidden');
        reg.classList.remove('hidden');
    } else {
        login.classList.remove('hidden');
        reg.classList.add('hidden');
    }
}// Run this on page load
const displayName = localStorage.getItem('obsidian_user_name') || 'Guest User';

// Inside your dashboard sidebar/header:
const profileHTML = `
    <p class="text-white font-bold text-sm italic uppercase">${displayName}</p>
    <p class="text-white font-bold text-sm italic uppercase truncate opacity-60">${displayName}</p>
`;
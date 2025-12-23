function renderAuthPage() {
    const mainContainer = document.getElementById('main-app-container'); // Change to your main ID
    mainContainer.innerHTML = `
    <div class="min-h-screen flex items-center justify-center bg-[#05070a] px-6 animate-fade-in">
        <div class="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div class="hidden md:block">
                <h1 class="text-7xl font-black italic text-white uppercase tracking-tighter mb-4">Obsidian</h1>
                <p class="text-blue-500 font-black uppercase tracking-[0.5em] text-xs italic">Private Wealth Terminal</p>
                <div class="mt-12 space-y-4 opacity-30">
                    <p class="text-[8px] text-gray-500 font-mono uppercase tracking-widest leading-relaxed">
                        Authorized access only. All connections are routed through secondary Swiss nodes. Encryption: AES-256-GCM.
                    </p>
                </div>
            </div>

            <div class="bg-[#0a0f1a] border border-white/5 p-12 rounded-[3.5rem] shadow-2xl">
                <div id="auth-form-container">
                    <div id="login-form" class="space-y-6">
                        <h2 class="text-2xl font-black italic text-white uppercase tracking-tighter mb-8">System Login</h2>
                        <input type="email" id="login-email" placeholder="ACCESS EMAIL" class="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white font-mono text-sm focus:border-blue-500 outline-none transition-all">
                        <input type="password" id="login-pass" placeholder="SECURITY KEY" class="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white font-mono text-sm focus:border-blue-500 outline-none transition-all">
                        <button onclick="handleLogin()" class="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-500 shadow-xl shadow-blue-600/20 transition-all">Authorize Entry</button>
                        <p class="text-center text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-6 cursor-pointer hover:text-white" onclick="toggleAuth('reg')">Request New Terminal Access</p>
                    </div>

                    <div id="register-form" class="hidden space-y-6">
                        <h2 class="text-2xl font-black italic text-white uppercase tracking-tighter mb-8">Register Terminal</h2>
                        <input type="text" id="reg-name" placeholder="FULL LEGAL NAME" class="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white font-mono text-sm focus:border-blue-500 outline-none transition-all">
                        <input type="email" id="reg-email" placeholder="EMAIL ADDRESS" class="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white font-mono text-sm focus:border-blue-500 outline-none transition-all">
                        <input type="password" id="reg-pass" placeholder="CREATE SECURITY KEY" class="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white font-mono text-sm focus:border-blue-500 outline-none transition-all">
                        <button onclick="handleRegister()" class="w-full py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 hover:text-white transition-all">Create Account</button>
                        <p class="text-center text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-6 cursor-pointer hover:text-white" onclick="toggleAuth('login')">Return to Login</p>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
}
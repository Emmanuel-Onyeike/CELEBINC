function updateView(viewName) {
    const title = document.getElementById('viewTitle');
    const container = document.getElementById('dynamicContent');
    
    title.innerText = viewName;
    
    // Update Active States in Sidebar
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.innerText.trim().includes(viewName)) item.classList.add('active');
    });

    let content = '';

    switch(viewName) {
case 'Overview':
case 'Portfolio':
    // 1. DATA RECOVERY
    const currentBalance = parseFloat(localStorage.getItem('obsidian_balance') || 1382091.50);
    const savedActivities = JSON.parse(localStorage.getItem('obsidian_activities') || "[]");
    const savedTransactions = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    
    // Check for notifications safely
    const activeNotifs = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");
    const hasNotifs = activeNotifs.length > 0;

    content = `
        <div class="space-y-8 animate-fade-in">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 p-10 rounded-[3rem] bg-gradient-to-br from-blue-600 to-indigo-950 shadow-2xl relative overflow-hidden group">
                    <div class="relative z-10">
                        <div class="flex justify-between items-start mb-2">
                            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-blue-200 italic">Total Portfolio Value</p>
                            
                            <div class="relative cursor-pointer group/bell p-2 -m-2" onclick="toggleNotificationModal(true)">
                                <i class="fas fa-bell text-blue-200/50 group-hover/bell:text-white transition-all text-xl"></i>
                                ${hasNotifs ? `
                                    <span class="absolute top-1.5 right-1.5 w-3 h-3 bg-red-500 border-2 border-[#1e3a8a] rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
                                ` : ''}
                            </div>
                        </div>

                        <h2 id="mainBalanceDisplay" class="text-5xl md:text-6xl font-black italic tracking-tighter text-white mb-8">
                            $${currentBalance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </h2>
                        
                        <div class="flex flex-wrap gap-4">
                            <button onclick="updateView('Transfers')" class="bg-white/10 border border-white/20 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/20 transition-all active:scale-95">
                                <i class="fas fa-external-link-alt mr-2"></i> Move Funds
                            </button>
                        </div>
                    </div>
                    <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-white/10 transition-all duration-700"></div>
                </div>

                <div class="bg-[#0a0f1a] border border-white/5 p-8 rounded-[3rem] flex flex-col h-full">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6 italic">Market Pulse</h4>
                    <div class="space-y-4 font-mono text-xs flex-1">
                        <div class="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                            <span class="text-gray-400">BITCOIN</span>
                            <span class="text-green-500 font-bold">$94,201.00 <i class="fas fa-caret-up ml-1"></i></span>
                        </div>
                        <div class="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                            <span class="text-gray-400">GOLD</span>
                            <span class="text-green-500 font-bold">$2,654.40 <i class="fas fa-caret-up ml-1"></i></span>
                        </div>
                        <div class="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                            <span class="text-gray-400">S&P 500</span>
                            <span class="text-red-400 font-bold">5,982.12 <i class="fas fa-caret-down ml-1"></i></span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div class="bg-[#0a0f1a] border border-white/5 p-8 rounded-[3rem]">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-8 italic flex items-center gap-2">
                        <span class="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span> Live Activity
                    </h4>
                    <div id="activityFeed" class="space-y-6 h-[250px] overflow-y-auto no-scrollbar pr-2">
                        ${savedActivities.map(a => renderActivityItem(a.icon || 'fas fa-exchange-alt', a.cat, a.title, a.time)).join('')}
                        ${renderActivityItem('fas fa-shield-check', 'Security', 'Obsidian node synchronized from Zurich IP', '2m ago')}
                    </div>
                </div>

                <div class="bg-[#0a0f1a] border border-white/5 p-8 rounded-[3rem]">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-8 italic">Asset Allocation</h4>
                    <div class="space-y-6">
                        ${renderProgressBar('Real Estate', '45%', 'bg-blue-500')}
                        ${renderProgressBar('Equities', '30%', 'bg-indigo-500')}
                        ${renderProgressBar('Liquid Cash', '15%', 'bg-emerald-500')}
                    </div>
                </div>
            </div>

            <div class="bg-[#0a0f1a] border border-white/5 rounded-[3.5rem] overflow-hidden flex flex-col h-[400px]">
                <div class="p-8 border-b border-white/5 flex justify-between items-center bg-[#0a0f1a]">
                    <h3 class="text-xl font-black italic text-white uppercase tracking-tighter">Vault Ledger</h3>
                </div>
                <div class="overflow-y-auto no-scrollbar flex-1">
                    <table class="w-full text-left border-collapse">
                        <thead class="bg-white/5 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 sticky top-0 z-10 backdrop-blur-md">
                            <tr>
                                <th class="px-8 py-4">Status</th>
                                <th class="px-8 py-4">Recipient / Description</th>
                                <th class="px-8 py-4">Category</th>
                                <th class="px-8 py-4 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody id="ledgerBody" class="divide-y divide-white/5">
                            ${savedTransactions.map(t => renderTransactionRow(t.status, t.recipient, t.category, t.amount, t.color || 'text-red-400')).join('')}
                            ${renderTransactionRow('Completed', 'Private Jet Fuel', 'Luxury', '-$12,400.00', 'text-red-400')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>`;
    break;

function toggleNotificationModal(show) {
    const modal = document.getElementById('notifModal');
    if (show) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        renderNotifs(); // This populates the offers
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function renderNotifs() {
    const container = document.getElementById('notifContainer');
    const notifications = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");

    if (notifications.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-10 opacity-20">
                <i class="fas fa-bullhorn text-4xl mb-4"></i>
                <p class="text-[10px] font-black uppercase tracking-[0.3em]">No Active Offers</p>
            </div>`;
        return;
    }

    container.innerHTML = notifications.map(n => `
        <div class="p-6 bg-white/5 border border-white/10 rounded-3xl mb-4 animate-slide-up">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <span class="text-[8px] font-black text-blue-500 uppercase tracking-widest">Incoming Bid</span>
                    <h5 class="text-white font-black text-xs uppercase italic">${n.title}</h5>
                </div>
                <p class="text-green-500 font-mono font-bold">$${n.price.toLocaleString()}</p>
            </div>
            <div class="flex gap-2">
                <button onclick="acceptOffer(${n.notifId}, '${n.assetId}', ${n.price})" class="flex-1 py-3 bg-white text-black rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all">Accept</button>
                <button onclick="denyOffer(${n.notifId})" class="flex-1 py-3 bg-white/5 text-gray-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:text-white transition-all">Deny</button>
            </div>
        </div>
    `).join('');
}

case 'Transfers':
case 'Secure Wire':
    content = `
        <div class="max-w-2xl mx-auto animate-fade-in space-y-6 pb-20">
            <div class="flex justify-between items-center px-4">
                <h2 class="text-3xl font-black italic text-white uppercase tracking-tighter">Secure Wire</h2>
                <div class="text-right">
                    <p class="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">Authorization Node</p>
                    <p class="text-[10px] text-blue-500 font-mono font-bold">ZURICH_NODE_4.9</p>
                </div>
            </div>

            <div class="bg-[#0a0f1a] border border-white/5 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div class="absolute top-0 right-0 p-8 opacity-5">
                    <i class="fas fa-paper-plane text-8xl text-white"></i>
                </div>

                <div class="grid grid-cols-2 gap-4 mb-8 relative z-10">
                    <button id="btnFiat" onclick="switchTransferMode('fiat')" class="p-4 rounded-2xl border border-blue-500 bg-blue-500/10 text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                        <i class="fas fa-university"></i> SWIFT / IBAN
                    </button>
                    <button id="btnCrypto" onclick="switchTransferMode('crypto')" class="p-4 rounded-2xl border border-white/5 bg-white/5 text-gray-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:border-blue-500/50 transition-all">
                        <i class="fas fa-bitcoin-sign"></i> Digital Wallet
                    </button>
                </div>

                <div class="space-y-4 relative z-10">
                    <div class="relative">
                        <label id="addrLabel" class="absolute left-5 top-2 text-[8px] font-black text-gray-500 uppercase tracking-widest">Recipient Details</label>
                        <input type="text" id="transferAddress" oninput="handleAddressInput(this.value)" placeholder="CH-88 0000 0000 0000 0000" class="w-full bg-white/5 border border-white/10 pt-7 pb-4 px-5 rounded-2xl outline-none focus:border-blue-500 text-white font-mono text-sm transition-all">
                        
                        <div id="recipientDisplay" class="mt-2 ml-2 h-4 opacity-0 transition-opacity duration-300">
                             <span class="text-[9px] font-black text-blue-400 uppercase italic tracking-widest flex items-center gap-2">
                                <i class="fas fa-check-double text-[8px]"></i> Verified: <span id="detectedName" class="text-white">---</span>
                             </span>
                        </div>
                    </div>
                    
                    <div class="relative">
                        <label class="absolute left-5 top-2 text-[8px] font-black text-gray-500 uppercase tracking-widest">Amount (USD)</label>
                        <input type="number" id="transferAmount" placeholder="0.00" class="w-full bg-white/5 border border-white/10 pt-7 pb-4 px-5 rounded-2xl outline-none focus:border-blue-500 text-white font-mono text-lg transition-all">
                    </div>
                </div>

                <button onclick="initiateSecureWireProcess()" class="w-full mt-8 py-6 bg-blue-600 hover:bg-blue-500 text-white rounded-[2rem] font-black uppercase text-[11px] tracking-[0.3em] shadow-xl shadow-blue-600/20 transition-all active:scale-[0.98]">
                    Authorize Secure Wire
                </button>
            </div>
            
            <div class="flex items-center gap-4 px-10 py-4 bg-white/5 rounded-2xl border border-white/5">
                <i class="fas fa-info-circle text-blue-500 text-xs"></i>
                <p class="text-[8px] text-gray-500 font-black uppercase tracking-widest leading-relaxed">Wires exceeding $1M require dual-node biometric validation. Transfers are irreversible once broadcast to the ledger.</p>
            </div>
        </div>`;
    break;



    case 'The Private Exchange':
case 'Acquisitions':
    const purchaseList = [
        { id: 'phantom_25', name: '2025 Rolls-Royce Phantom VIII', cat: 'Automotive', val: 540000, seller: "Rolls-Royce Bespoke", img: 'https://images.unsplash.com/photo-1631214548472-358045617435?auto=format&fit=crop&w=600' },
        { id: 'patek_5711', name: 'Patek Philippe Nautilus 5711/1A', cat: 'Horology', val: 145000, seller: "Avi & Co.", img: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=600' },
        { id: 'monaco_apt', name: 'Monte Carlo Penthouse', cat: 'Real Estate', val: 12500000, seller: "Sotheby's", img: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600' },
        { id: 'red_raptor', name: 'RED V-Raptor XL 8K Package', cat: 'Production', val: 55000, seller: "Otto Nemenz", img: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=600' }
    ];

    content = `
        <div class="space-y-8 animate-fade-in">
            <div class="flex justify-between items-end">
                <div>
                    <h2 class="text-3xl font-black italic text-white uppercase tracking-tighter">The Private Exchange</h2>
                    <p class="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-2">Verified Sellers Only • Secure Fulfillment</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${purchaseList.map(item => `
                    <div class="bg-[#0a0f1a] border border-white/5 rounded-[2.5rem] overflow-hidden group">
                        <div class="h-48 relative">
                            <img src="${item.img}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700">
                            <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] to-transparent"></div>
                        </div>
                        <div class="p-8">
                            <div class="flex justify-between items-start mb-4">
                                <div>
                                    <p class="text-[8px] font-black text-blue-500 uppercase tracking-widest mb-1">${item.cat}</p>
                                    <h4 class="text-white font-black text-xs uppercase italic">${item.name}</h4>
                                </div>
                                <p class="text-white font-mono font-bold">$${item.val.toLocaleString()}</p>
                            </div>
                            <p class="text-[8px] text-gray-600 uppercase font-bold mb-6 tracking-widest">Seller: ${item.seller}</p>
                            <button onclick="buyAsset('${item.id}', '${item.name}', ${item.val}, '${item.cat}', '${item.img}')" class="w-full py-4 bg-white text-black rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all">
                                Authorize Purchase
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
    break;

    function buyAsset(id, name, price, cat, img) {
    let balance = parseFloat(localStorage.getItem('obsidian_balance') || 1382091.50);

    if (balance < price) {
        showAlert("Transaction Declined: Insufficient Vault Liquidity.");
        return;
    }

    // 1. Deduct funds
    balance -= price;
    localStorage.setItem('obsidian_balance', balance);

    // 2. Add to Purchased Assets Collection
    let myCustomAssets = JSON.parse(localStorage.getItem('obsidian_purchased_assets') || "[]");
    myCustomAssets.push({ id, name, cat, val: price, img });
    localStorage.setItem('obsidian_purchased_assets', JSON.stringify(myCustomAssets));

    // 3. Record Activity & Ledger
    recordActivity('fas fa-shopping-cart', 'The Exchange', `Acquired ${name}`);
    
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    ledger.unshift({
        status: 'Completed',
        recipient: `Broker: ${name}`,
        category: 'Acquisition',
        amount: `-$${price.toLocaleString()}`,
        color: 'text-red-400'
    });
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 15)));

    // 4. Success Alert (Centered Modal)
    showAlert(`Asset Secured. ${name} is now visible in your vault.`);
    
    setTimeout(() => location.reload(), 1500);
}

case 'Assets':
case 'Luxury Assets':
    // 1. BASE COLLECTION (Josh Hopkins Signature Assets)
    const baseAssets = [
        { id: 'arri_35', name: 'ARRI Alexa 35 Cinema Package', cat: 'Production', val: 78500, img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600' },
        { id: 'porsche_911', name: '1967 Porsche 911 S', cat: 'Automotive', val: 185000, img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600' },
        { id: 'hills_villa', name: 'Hollywood Hills Creative Retreat', cat: 'Real Estate', val: 2450000, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600' },
        { id: 'leica_m6', name: 'Leica M6 Titanium Edition', cat: 'Collectibles', val: 12500, img: 'https://images.unsplash.com/photo-1519638831568-d9897f54ed69?auto=format&fit=crop&w=600' },
        { id: 'red_vaptor', name: 'RED V-Raptor XL 8K', cat: 'Production', val: 45000, img: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=600' },
        { id: 'malibu_edge', name: 'Malibu Coastal Studio', cat: 'Real Estate', val: 3200000, img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=600' }
    ];

    // 2. ACQUIRED ASSETS (Items bought from The Private Exchange)
    const purchasedAssets = JSON.parse(localStorage.getItem('obsidian_purchased_assets') || "[]");
    
    // 3. COMBINE ALL OWNED ITEMS
    const allOwnedAssets = [...baseAssets, ...purchasedAssets];

    // 4. ESCROW FILTER (Items currently listed for sale)
    const saleItems = JSON.parse(localStorage.getItem('obsidian_sale_items') || "[]");
    const availableAssets = allOwnedAssets.filter(asset => !saleItems.some(item => item.id === asset.id));

    content = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            ${availableAssets.length > 0 ? availableAssets.map(asset => `
                <div class="bg-[#0a0f1a] border border-white/5 rounded-[2.5rem] overflow-hidden group">
                    <div class="h-48 overflow-hidden relative">
                        <img src="${asset.img}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-transparent to-transparent"></div>
                        <div class="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                            <p class="text-[9px] font-mono text-white">$${asset.val.toLocaleString()}</p>
                        </div>
                    </div>
                    <div class="p-6">
                        <p class="text-[8px] font-black text-blue-500 uppercase tracking-[0.2em] mb-1">${asset.cat}</p>
                        <h4 class="text-white font-black italic uppercase tracking-tighter mb-4">${asset.name}</h4>
                        <button onclick="initiateSale('${asset.id}', '${asset.name}', ${asset.val})" class="w-full py-3 bg-white/5 border border-white/10 hover:border-red-500/50 hover:text-red-500 text-gray-400 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">
                            Initiate Sale
                        </button>
                    </div>
                </div>
            `).join('') : `
                <div class="col-span-full py-20 text-center">
                    <p class="text-gray-600 font-black uppercase text-[10px] tracking-[0.3em]">Vault Empty • Use The Private Exchange to acquire assets</p>
                </div>
            `}
        </div>`;
    break;


 case 'Private Jet':
case 'Jet Booking':
    const jetStatus = localStorage.getItem('obsidian_jet_status') || "In Hangar";
    const arrivalTime = localStorage.getItem('obsidian_arrival_time');
    const isFlying = jetStatus === "In Flight";
    
    // Calculate real-time remaining for the HUD
    let timeRemainingStr = 'READY FOR DEPARTURE';
    if (isFlying && arrivalTime) {
        const diff = Math.max(0, Math.floor((parseInt(arrivalTime) - Date.now()) / 1000 / 60));
        timeRemainingStr = diff > 0 ? `ETE: ${diff} MINUTES` : "DESCENDING / FINAL APPROACH";
    }

    content = `
        <div class="space-y-8 animate-fade-in">
            <div class="p-12 bg-gradient-to-br ${isFlying ? 'from-indigo-950 to-black' : 'from-[#0a0f1a] to-black'} border border-white/5 rounded-[3.5rem] relative overflow-hidden group shadow-2xl">
                <div class="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div class="text-center md:text-left">
                        <div class="flex items-center justify-center md:justify-start gap-3 mb-4">
                            <span class="w-2 h-2 ${isFlying ? 'bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.5)]' : 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]'} rounded-full"></span>
                            <p class="text-[10px] font-black uppercase tracking-[0.3em] ${isFlying ? 'text-blue-400' : 'text-green-500'} italic">
                                ${isFlying ? 'Active Flight Plan: KTEB ➔ KVNY' : 'Status: Grounded • Post-Flight Check Clear'}
                            </p>
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black italic text-white uppercase tracking-tighter mb-2">Gulfstream G700</h2>
                        <p class="text-[11px] text-gray-600 font-mono tracking-[0.4em] uppercase">Tail: N700JH • Obsidian Aviation Group</p>
                    </div>
                    
                    <div class="flex flex-col items-center md:items-end">
                        <p class="text-[9px] text-gray-600 font-black uppercase tracking-widest mb-1 italic">VHF Ground Comms</p>
                        <p class="text-xl font-mono text-blue-500 font-bold tracking-tighter">121.500 MHz</p>
                        <div class="mt-4 px-4 py-1 border border-white/10 rounded-full bg-white/5">
                             <p class="text-[9px] font-black text-white uppercase tracking-widest">${timeRemainingStr}</p>
                        </div>
                    </div>
                </div>
                <div class="absolute inset-0 opacity-10 pointer-events-none" style="background-image: radial-gradient(circle, #ffffff 1px, transparent 1px); background-size: 40px 40px;"></div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 bg-[#05070a] border border-white/5 p-10 rounded-[3rem] shadow-inner relative overflow-hidden">
                    <div class="flex justify-between items-center mb-10 relative z-10">
                        <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-500 italic">Flight Telemetry</h4>
                        <span class="text-[9px] font-mono text-blue-400/50 uppercase tracking-widest">Global Hawk Link: Stable</span>
                    </div>
                    
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 relative z-10">
                        ${renderJetStat('Ground Speed', isFlying ? '525 kts' : '0 kts', 'fas fa-tachometer-alt', isFlying ? 'text-blue-400' : 'text-white')}
                        ${renderJetStat('Fuel Load', isFlying ? '82%' : '100%', 'fas fa-gas-pump', 'text-green-500')}
                        ${renderJetStat('Altitude', isFlying ? 'FL450' : '0 ft', 'fas fa-mountain', isFlying ? 'text-blue-400' : 'text-white')}
                        ${renderJetStat('Cabin PSI', '10.2', 'fas fa-compress-arrows-alt', 'text-white')}
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                        ${isFlying ? `
                            <button class="py-6 bg-white/5 border border-white/10 text-gray-600 rounded-3xl font-black uppercase text-[10px] tracking-widest cursor-not-allowed flex items-center justify-center gap-3">
                                <i class="fas fa-satellite-dish animate-spin text-[8px]"></i> Flight in Progress
                            </button>
                        ` : `
                            <button onclick="initiateFlight()" class="py-6 bg-white text-black rounded-3xl font-black uppercase text-[10px] tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-2xl active:scale-95">
                                <i class="fas fa-plane-takeoff mr-2"></i> Request Takeoff
                            </button>
                        `}
                        <button onclick="charterJet()" class="py-6 bg-white/5 border border-white/5 text-gray-400 rounded-3xl font-black uppercase text-[10px] tracking-widest hover:text-green-400 hover:border-green-500/30 transition-all active:scale-95">
                            <i class="fas fa-hand-holding-usd mr-2"></i> Charter Asset
                        </button>
                    </div>
                </div>

                <div class="bg-[#0a0f1a] border border-white/5 p-10 rounded-[3rem] flex flex-col">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-500 italic mb-8">Passenger Manifest</h4>
                    <div class="space-y-6 flex-1">
                        <div class="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                            <div class="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-black italic shadow-lg shadow-blue-500/20 text-lg">JH</div>
                            <div>
                                <p class="text-xs text-white font-black uppercase italic tracking-tighter">Josh Hopkins</p>
                                <p class="text-[8px] text-blue-500 uppercase font-black tracking-widest">Primary Owner</p>
                            </div>
                        </div>
                        
                        <div class="pt-6 border-t border-white/5">
                            <div class="flex justify-between items-center mb-4">
                                <p class="text-[8px] text-gray-500 uppercase font-black tracking-widest italic">Catering: Omakase Box</p>
                                <p class="text-[8px] text-green-500 font-black uppercase">Prepared</p>
                            </div>
                            <div class="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                <div class="bg-blue-500 h-full w-[85%]"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-8 p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
                        <p class="text-[7px] text-blue-400 font-black uppercase tracking-[0.2em] leading-relaxed">
                            Notice: Gulfstream N700JH is equipped with Starlink Maritime for uninterrupted connectivity.
                        </p>
                    </div>
                </div>
            </div>
        </div>`;
    break;

    function renderJetStat(label, value, icon, colorClass = "text-white") {
    return `
        <div class="bg-white/5 p-5 rounded-[2rem] border border-white/5 flex flex-col items-center text-center">
            <i class="${icon} text-gray-600 text-xs mb-3"></i>
            <p class="text-[7px] uppercase text-gray-500 font-black tracking-widest mb-1">${label}</p>
            <p class="text-xs font-black italic uppercase ${colorClass}">${value}</p>
        </div>`;
}


case 'Real Estate':
case 'Global Realty':
    const properties = JSON.parse(localStorage.getItem('obsidian_assets_re')) || [
        { id: 're_belair', name: 'Bel Air Estate', location: 'Los Angeles, CA', value: 85000000, yield: '+12.4%', status: 'Occupied', occupancy: '100%', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800' },
        { id: 're_nyc', name: 'Penthouse V', location: 'Manhattan, NY', value: 42000000, yield: '+8.1%', status: 'Private Use', occupancy: 'N/A', img: 'https://images.unsplash.com/photo-1567496898905-af413988d4d3?auto=format&fit=crop&w=800' },
        { id: 're_swiss', name: 'Alpine Vault', location: 'St. Moritz, CH', value: 28500000, yield: '+5.2%', status: 'Secured', occupancy: 'N/A', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800' },
        { id: 're_dubai', name: 'The Palm Axis', location: 'Dubai, UAE', value: 55000000, yield: '+15.8%', status: 'Leased', occupancy: '94%', img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=800' },
        { id: 're_tokyo', name: 'Ginza Tower', location: 'Tokyo, JP', value: 112000000, yield: '+4.9%', status: 'Occupied', occupancy: '100%', img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800' },
        { id: 're_london', name: 'Mayfair Mews', location: 'London, UK', value: 34000000, yield: '+7.2%', status: 'Renovating', occupancy: '0%', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800' }
    ];

    const totalEquity = properties.reduce((sum, p) => sum + p.value, 0);

    content = `
        <div class="space-y-10 animate-fade-in pb-20">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="md:col-span-2 p-10 bg-gradient-to-br from-blue-900/20 to-black border border-white/5 rounded-[3.5rem] flex justify-between items-center">
                    <div>
                        <p class="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-2">Total Managed Equity</p>
                        <h3 class="text-5xl font-black italic text-white tracking-tighter">$${totalEquity.toLocaleString()}</h3>
                    </div>
                    <div class="hidden md:block text-right">
                        <p class="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1 italic">Global Portfolio Standing</p>
                        <p class="text-green-500 font-mono font-bold text-xl">Tier 1 Sovereign</p>
                    </div>
                </div>
                <div class="p-10 bg-[#0a0f1a] border border-white/5 rounded-[3.5rem] flex flex-col justify-center">
                    <p class="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-2 text-center">Active Portfolios</p>
                    <div class="flex justify-around">
                        <div class="text-center"><p class="text-white font-black italic text-xl">06</p><p class="text-[7px] text-gray-600 uppercase">Assets</p></div>
                        <div class="text-center"><p class="text-green-500 font-black italic text-xl">03</p><p class="text-[7px] text-gray-600 uppercase">Leased</p></div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${properties.map(p => `
                    <div class="group relative bg-[#05070a] border border-white/5 rounded-[3rem] overflow-hidden transition-all duration-500 hover:border-blue-500/40">
                        <div class="h-56 overflow-hidden relative">
                            <img src="${p.img}" class="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000">
                            <div class="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-transparent"></div>
                            
                            <div class="absolute top-6 left-6 flex gap-2">
                                <span class="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-[7px] font-black text-white uppercase tracking-widest">${p.status}</span>
                                ${p.occupancy !== 'N/A' ? `<span class="px-3 py-1 bg-blue-500/20 backdrop-blur-md rounded-full border border-blue-500/20 text-[7px] font-black text-blue-400 uppercase tracking-widest">${p.occupancy} OCC</span>` : ''}
                            </div>
                        </div>

                        <div class="p-8">
                            <div class="flex justify-between items-start mb-6">
                                <div>
                                    <h4 class="text-xl font-black italic text-white uppercase tracking-tighter group-hover:text-blue-400 transition-colors">${p.name}</h4>
                                    <p class="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1"><i class="fas fa-map-marker-alt mr-1 text-blue-500"></i> ${p.location}</p>
                                </div>
                                <div class="text-right">
                                    <p class="text-sm font-mono font-black text-white italic">$${(p.value / 1000000).toFixed(1)}M</p>
                                    <p class="text-[7px] text-green-500 font-black uppercase tracking-widest mt-1">${p.yield} YR</p>
                                </div>
                            </div>

                            <div class="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                                <button onclick="initiatePropertySale('${p.id}', '${p.name}', ${p.value})" class="py-4 bg-white text-black rounded-2xl text-[8px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all active:scale-95">
                                    Liquidate
                                </button>
                                <button onclick="showAlert('System Encrypted: Live feed for ${p.name} established.')" class="py-4 bg-white/5 border border-white/10 text-gray-500 rounded-2xl text-[8px] font-black uppercase tracking-widest hover:text-white transition-all">
                                    Security
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
    break;

case 'Events':
case 'Elite Events':
    const events = [
        { id: 'ev_met', name: 'Met Gala Afterparty', loc: 'Carlyle Hotel, NYC', date: 'May 05', cost: 75000, tier: 'Ultra-Exclusive', type: 'Social' },
        { id: 'ev_f1', name: 'F1 Paddock Club', loc: 'Monte Carlo, MC', date: 'May 26', cost: 45000, tier: 'VIP Access', type: 'Sporting' },
        { id: 'ev_davos', name: 'World Economic Forum', loc: 'Davos, CH', date: 'Jan 15', cost: 120000, tier: 'Delegate', type: 'Political' },
        { id: 'ev_cannes', name: 'Cannes Film Festival', loc: 'French Riviera', date: 'May 14', cost: 85000, tier: 'Black Label', type: 'Film' },
        { id: 'ev_art', name: 'Art Basel VIP', loc: 'Miami, USA', date: 'Dec 02', cost: 30000, tier: 'Collector', type: 'Art' },
        { id: 'ev_necker', name: 'Necker Island Summit', loc: 'British Virgin Isles', date: 'Aug 10', cost: 250000, tier: 'Founder', type: 'Business' },
        { id: 'ev_space', name: 'SpaceX Launch Viewing', loc: 'Starbase, TX', date: 'Q3 2026', cost: 50000, tier: 'Orbital Club', type: 'Tech' },
        { id: 'ev_superbowl', name: 'Super Bowl LIX Suite', loc: 'New Orleans, USA', date: 'Feb 09', cost: 180000, tier: 'Owner Suite', type: 'Sporting' },
        { id: 'ev_wimbledon', name: 'Wimbledon Center Court', loc: 'London, UK', date: 'July 01', cost: 25000, tier: 'Royal Box', type: 'Sporting' }
    ];

    content = `
        <div class="space-y-8 animate-fade-in pb-20">
            <div class="p-10 bg-[#05070a] border border-white/5 rounded-[3.5rem] flex flex-col md:flex-row justify-between items-center gap-6">
                <div class="flex items-center gap-6">
                    <div class="w-16 h-16 rounded-3xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                        <i class="fas fa-concierge-bell text-2xl"></i>
                    </div>
                    <div>
                        <h3 class="text-2xl font-black italic text-white uppercase tracking-tighter">Concierge Desk</h3>
                        <p class="text-[9px] text-gray-500 font-black uppercase tracking-[0.3em]">Josh Hopkins • Obsidian Black Membership</p>
                    </div>
                </div>
                <div class="flex gap-8">
                    <div class="text-center">
                        <p class="text-[8px] text-gray-600 uppercase font-black mb-1">Status</p>
                        <p class="text-green-500 font-mono text-sm font-bold">Priority-1</p>
                    </div>
                    <div class="text-center">
                        <p class="text-[8px] text-gray-600 uppercase font-black mb-1">Passes</p>
                        <p class="text-white font-mono text-sm font-bold">${JSON.parse(localStorage.getItem('obsidian_itinerary') || "[]").length}</p>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                ${events.map(e => {
                    const isBooked = JSON.parse(localStorage.getItem('obsidian_itinerary') || "[]").some(item => item.id === e.id);
                    return `
                    <div class="group p-8 bg-[#0a0f1a] border border-white/5 rounded-[2.5rem] hover:border-blue-500/30 transition-all duration-500 flex justify-between items-center">
                        <div class="space-y-2">
                            <div class="flex items-center gap-3">
                                <span class="text-[7px] font-black px-2 py-0.5 bg-blue-500/10 text-blue-500 rounded uppercase tracking-widest border border-blue-500/20">${e.type}</span>
                                <span class="text-[7px] font-black text-gray-600 uppercase tracking-widest">${e.tier}</span>
                            </div>
                            <h4 class="text-lg font-black italic text-white uppercase tracking-tighter group-hover:text-blue-400 transition-all">${e.name}</h4>
                            <p class="text-[9px] text-gray-500 font-bold uppercase tracking-widest">
                                <i class="fas fa-map-marker-alt mr-1 text-blue-800"></i> ${e.loc} • ${e.date}
                            </p>
                        </div>
                        <div class="text-right flex flex-col items-end gap-3">
                            <p class="text-sm font-mono font-black text-white italic">$${e.cost.toLocaleString()}</p>
                            ${isBooked ? `
                                <button class="px-6 py-2 bg-green-500/10 border border-green-500/20 text-green-500 text-[8px] font-black uppercase rounded-xl tracking-widest cursor-default">
                                    Confimed
                                </button>
                            ` : `
                                <button onclick="bookEliteEvent('${e.id}', '${e.name}', ${e.cost})" class="px-6 py-3 bg-white text-black text-[8px] font-black uppercase rounded-xl tracking-widest hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-lg">
                                    Secure Pass
                                </button>
                            `}
                        </div>
                    </div>
                `}).join('')}
            </div>
        </div>`;
    break;



   case 'AI Advisor':
case 'AI Wealth':
    const signals = [
        { asset: 'Rare Earth Metals', trend: 'Bullish', confidence: '94%', impact: '+$2.4M', ticker: 'REMX', class: 'Commodity' },
        { asset: 'Dubai Real Estate', trend: 'Bullish', confidence: '81%', impact: '+$1.1M', ticker: 'DXB.P', class: 'Property' },
        { asset: 'Sovereign Debt', trend: 'Bearish', confidence: '76%', impact: '-$800K', ticker: 'US10Y', class: 'Fixed Income' },
        { asset: 'Quantum Computing', trend: 'Bullish', confidence: '89%', impact: '+$3.7M', ticker: 'QTUM', class: 'Tech' },
        { asset: 'Carbon Credits', trend: 'Stable', confidence: '68%', impact: '+$450K', ticker: 'CRBN', class: 'ESG' },
        { asset: 'Blue Chip Art', trend: 'Bullish', confidence: '92%', impact: '+$1.2M', ticker: 'SOTHY', class: 'Alternative' },
        { asset: 'Neural Biotech', trend: 'Bullish', confidence: '85%', impact: '+$2.9M', ticker: 'NRLINK', class: 'Healthcare' },
        { asset: 'Sub-Saharan Tech', trend: 'Bullish', confidence: '74%', impact: '+$900K', ticker: 'AFRI.X', class: 'Emerging' },
        { asset: 'Lithium Reserves', trend: 'Bearish', confidence: '82%', impact: '-$1.5M', ticker: 'LI.V', class: 'Commodity' },
        { asset: 'Space Infrastructure', trend: 'Bullish', confidence: '91%', impact: '+$5.0M', ticker: 'STARL', class: 'Defense' }
    ];

    content = `
        <div class="space-y-8 animate-fade-in pb-20">
            <div class="p-10 bg-gradient-to-br from-blue-900/20 to-black border border-white/5 rounded-[3.5rem] relative overflow-hidden">
                <div class="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
                    <div>
                        <div class="flex items-center gap-3 mb-3">
                            <span class="relative flex h-3 w-3">
                                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span class="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                            </span>
                            <p class="text-[10px] font-black uppercase tracking-[0.5em] text-blue-400 italic">Neural Engine: Gemini Prime 4.2</p>
                        </div>
                        <h2 class="text-6xl font-black italic text-white uppercase tracking-tighter">Wealth Intelligence</h2>
                        <p class="text-[11px] text-gray-500 font-mono tracking-[0.3em] uppercase mt-2">Active Signal Monitoring: 10 Nodes Connected</p>
                    </div>
                    
                    <div class="flex gap-6">
                        <div class="px-8 py-4 bg-white/5 rounded-3xl border border-white/5 text-center">
                            <p class="text-[8px] text-gray-600 font-black uppercase tracking-widest mb-1">Risk Offset</p>
                            <p class="text-xl font-black text-green-500 italic">Optimized</p>
                        </div>
                        <div class="px-8 py-4 bg-white/5 rounded-3xl border border-white/5 text-center">
                            <p class="text-[8px] text-gray-600 font-black uppercase tracking-widest mb-1">Signal Strength</p>
                            <p class="text-xl font-black text-blue-500 italic">98.4%</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div class="xl:col-span-2 space-y-4">
                    <div class="flex justify-between items-center px-6 mb-2">
                        <h4 class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Alpha-Gen Signal Feed</h4>
                        <span class="text-[8px] font-mono text-gray-700">UTC: ${new Date().toISOString().slice(11, 19)}</span>
                    </div>
                    
                    <div class="space-y-3 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
                        ${signals.map(s => `
                            <div class="p-6 bg-[#05070a] border border-white/5 rounded-[2.5rem] flex justify-between items-center group hover:border-blue-500/30 transition-all duration-300">
                                <div class="flex items-center gap-5">
                                    <div class="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                                        <i class="fas ${s.trend === 'Bullish' ? 'fa-arrow-trend-up' : s.trend === 'Bearish' ? 'fa-arrow-trend-down' : 'fa-arrows-left-right'}"></i>
                                    </div>
                                    <div>
                                        <div class="flex items-center gap-2">
                                            <p class="text-[8px] text-blue-500 font-black uppercase tracking-widest">${s.ticker}</p>
                                            <span class="text-[7px] text-gray-700 uppercase font-bold">• ${s.class}</span>
                                        </div>
                                        <h5 class="text-lg font-black italic text-white uppercase tracking-tighter">${s.asset}</h5>
                                    </div>
                                </div>
                                
                                <div class="flex gap-8 items-center">
                                    <div class="hidden md:block text-right">
                                        <p class="text-[7px] text-gray-600 font-black uppercase">Confidence</p>
                                        <p class="text-white font-mono font-bold text-xs">${s.confidence}</p>
                                    </div>
                                    <div class="text-right min-w-[80px]">
                                        <p class="text-[7px] text-gray-600 font-black uppercase">Impact</p>
                                        <p class="${s.trend === 'Bullish' ? 'text-green-500' : s.trend === 'Bearish' ? 'text-red-500' : 'text-gray-400'} font-black text-sm italic">${s.impact}</p>
                                    </div>
                                    <button onclick="executeTrade('${s.asset}', '${s.impact}')" class="px-5 py-2.5 bg-white text-black text-[8px] font-black uppercase rounded-xl tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95">
                                        Execute
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="space-y-6">
                    <div class="bg-[#0a0f1a] border border-white/5 p-8 rounded-[3.5rem] relative overflow-hidden">
                        <h4 class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-6">Neural Rationale</h4>
                        <div class="p-6 bg-blue-500/5 border-l-2 border-blue-500 rounded-r-3xl mb-6">
                            <p class="text-[11px] text-blue-400 font-mono italic leading-relaxed">
                                "Aggregated sentiment from 4,000 global data points suggests a major rotation into Space Infrastructure. Recommend leveraging existing liquidity to front-run the Q1 orbital contracts."
                            </p>
                        </div>
                        
                        <div class="space-y-4">
                            <p class="text-[9px] font-black text-gray-600 uppercase tracking-widest">Active Computations</p>
                            <div class="space-y-2">
                                ${['Sentiment Mapping', 'Political Risk Adj.', 'Black Swan Variance'].map(task => `
                                    <div class="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                                        <span class="text-[9px] text-white font-bold uppercase">${task}</span>
                                        <span class="text-[8px] text-green-500 font-mono">COMPLETE</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="bg-black border border-white/5 p-8 rounded-[3.5rem]">
                        <p class="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-4 italic">Neural Live Log</p>
                        <div class="font-mono text-[8px] space-y-2 opacity-60">
                            <p class="text-blue-500">> [SYSTEM] DATA REFRESH SUCCESSFUL</p>
                            <p class="text-white">> [GEO] ANALYZING BRICS CURRENCY FLOWS</p>
                            <p class="text-white">> [MARKET] N700JH FLIGHT PATH LOGGED</p>
                            <p class="text-green-500">> [ALPHA] NEW OPPORTUNITY DETECTED: STARL</p>
                            <p class="text-gray-700">> [SYNC] CLOUD ENCRYPTION: ACTIVE</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    break;




       case 'Encryption':
case 'Security Hub':
    const hasPin = localStorage.getItem('obsidian_pin') !== null;
    const userName = localStorage.getItem('obsidian_user_name') || 'Josh Hopkins';
    const userImg = localStorage.getItem('obsidian_user_img') || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=200';

    content = `
        <div class="max-w-5xl mx-auto space-y-10 animate-fade-in pb-20">
            <div class="p-10 bg-[#05070a] border border-white/5 rounded-[3.5rem] flex flex-col md:flex-row items-center gap-8 shadow-2xl">
                <div class="relative group">
                    <img id="hub-profile-img" src="${userImg}" class="w-32 h-32 rounded-[2.5rem] object-cover border-2 border-blue-500/20 group-hover:border-blue-500 transition-all shadow-2xl">
                    <button onclick="updateProfilePic()" class="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center border-4 border-[#05070a] text-white text-xs hover:bg-blue-400">
                        <i class="fas fa-camera"></i>
                    </button>
                </div>
                <div class="text-center md:text-left flex-1">
                    <div class="flex items-center justify-center md:justify-start gap-4 mb-2">
                        <h2 id="hub-user-name" class="text-4xl font-black italic text-white uppercase tracking-tighter">${userName}</h2>
                        <button onclick="updateUserName()" class="text-gray-600 hover:text-blue-500 transition-colors"><i class="fas fa-edit text-sm"></i></button>
                    </div>
                    <p class="text-[10px] text-blue-500 font-black uppercase tracking-[0.4em]">Obsidian Black Cardholder • Tier 1</p>
                </div>
                <div class="flex gap-4">
                    <div class="text-center px-6 py-4 bg-white/5 rounded-3xl border border-white/5">
                        <p class="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">Status</p>
                        <p class="text-green-500 font-mono text-sm font-bold">VERIFIED</p>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="p-10 bg-[#0a0f1a] border border-white/5 rounded-[3.5rem] hover:border-blue-500/30 transition-all">
                    <div class="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/20">
                        <i class="fas fa-shield-halved text-blue-500 text-xl"></i>
                    </div>
                    <h3 class="text-xl font-black italic text-white uppercase tracking-tighter mb-2">Bank PIN Gateway</h3>
                    <p class="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-8">
                        ${hasPin ? 'PIN protection is ACTIVE for all capital transfers.' : 'Unauthorized transfers detected? Set a 4-digit PIN now.'}
                    </p>
                    <button onclick="triggerPinSetup()" class="w-full py-4 ${hasPin ? 'bg-white/5 text-gray-500' : 'bg-white text-black'} rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">
                        ${hasPin ? 'Change Master PIN' : 'Initialize Secure PIN'}
                    </button>
                </div>

                <div class="p-10 bg-[#0a0f1a] border border-white/5 rounded-[3.5rem] hover:border-purple-500/30 transition-all">
                    <div class="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-8 border border-purple-500/20">
                        <i class="fas fa-bell text-purple-500 text-xl"></i>
                    </div>
                    <h3 class="text-xl font-black italic text-white uppercase tracking-tighter mb-2">Neural Alerts</h3>
                    <p class="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-8">Push notifications for market bids & concierge.</p>
                    <button onclick="showAlert('Neural notification sync complete.')" class="w-full py-4 bg-white/5 border border-white/10 text-gray-400 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:text-white transition-all">Enable Ghost Mode</button>
                </div>

                <div class="p-10 bg-[#0a0f1a] border border-white/5 rounded-[3.5rem] flex justify-between items-center group">
                    <div>
                        <h3 class="text-white font-black italic uppercase tracking-tighter">Biometric Vault</h3>
                        <p class="text-[8px] text-green-500 font-bold uppercase tracking-widest mt-1">Fingerprint & Retina: SYNCED</p>
                    </div>
                    <i class="fas fa-fingerprint text-4xl text-gray-800 group-hover:text-green-500 transition-colors"></i>
                </div>

                <div class="p-10 bg-red-950/20 border border-red-500/10 rounded-[3.5rem] group hover:bg-red-950/40 transition-all">
                    <h3 class="text-red-500 font-black italic uppercase tracking-tighter text-xl mb-2">Terminal Termination</h3>
                    <p class="text-gray-600 text-[9px] font-bold uppercase tracking-widest mb-8 leading-relaxed">Instantly wipe all ledger history, assets, and encrypted keys. This cannot be undone.</p>
                    <button onclick="initiateSelfDestruct()" class="text-[9px] font-black uppercase text-red-500 hover:text-red-400 tracking-[0.3em]">
                        Deactivate Account <i class="fas fa-chevron-right ml-2 text-[8px]"></i>
                    </button>
                </div>
            </div>
        </div>`;
    break;

        default:
            content = `<div class="py-40 text-center text-gray-700 uppercase font-black tracking-widest italic animate-pulse">Initializing Module...</div>`;
    }

    container.innerHTML = content;
}

// Helper: Grid Card for Assets
function renderAssetCard(name, cat, id, img) {
    return `
        <div class="bg-[#0a0f1a] border border-white/5 p-6 rounded-[2.5rem] hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="h-48 rounded-[2rem] mb-6 overflow-hidden relative">
                <img src="${img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000">
                <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] to-transparent opacity-60"></div>
            </div>
            <p class="text-[8px] font-black text-blue-500 uppercase tracking-[0.2em] mb-1">${cat}</p>
            <h3 class="text-white font-black italic uppercase tracking-tighter text-lg">${name}</h3>
            <p class="text-gray-600 text-[9px] font-bold uppercase tracking-widest mt-2">${id}</p>
        </div>`;
}

// Helper: List Row for Events
function renderEventRow(name, loc, date) {
    return `
        <div class="flex items-center gap-6 p-6 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/10 transition-all cursor-pointer group">
            <div class="w-14 h-14 bg-blue-600 rounded-2xl flex flex-col items-center justify-center font-black italic shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
                <span class="text-[10px] uppercase leading-none">${date.split(' ')[0]}</span>
                <span class="text-lg leading-none mt-1">${date.split(' ')[1]}</span>
            </div>
            <div>
                <h3 class="text-white font-black italic uppercase tracking-tighter text-sm md:text-base">${name}</h3>
                <p class="text-gray-500 text-[9px] font-bold uppercase tracking-widest mt-1">${loc} • EXCLUSIVE ACCESS</p>
            </div>
            <i class="fas fa-chevron-right ml-auto text-gray-800 group-hover:text-blue-500 transition-colors"></i>
        </div>`;
}
// Helper: Activity Feed Item
function renderActivityItem(icon, title, desc, time) {
    return `
        <div class="flex items-start gap-4">
            <div class="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-xs text-blue-400">
                <i class="${icon}"></i>
            </div>
            <div class="flex-1">
                <div class="flex justify-between items-center">
                    <p class="text-[10px] font-black text-white uppercase italic tracking-tighter">${title}</p>
                    <span class="text-[8px] text-gray-600 font-bold uppercase">${time}</span>
                </div>
                <p class="text-[10px] text-gray-500 font-medium leading-relaxed mt-0.5">${desc}</p>
            </div>
        </div>`;
}

// Helper: Progress Bar for Allocation
function renderProgressBar(label, percent, colorClass) {
    return `
        <div class="space-y-2">
            <div class="flex justify-between text-[9px] font-black uppercase tracking-widest">
                <span class="text-gray-400">${label}</span>
                <span class="text-white">${percent}</span>
            </div>
            <div class="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div class="${colorClass} h-full rounded-full" style="width: ${percent}"></div>
            </div>
        </div>`;
}

// Helper: Ledger Transaction Row
function renderTransactionRow(status, desc, cat, amt, color) {
    return `
        <tr class="hover:bg-white/5 transition-colors cursor-default">
            <td class="px-8 py-6">
                <span class="text-[8px] font-black px-3 py-1 rounded-full border border-white/10 uppercase tracking-widest text-gray-400">${status}</span>
            </td>
            <td class="px-8 py-6 text-sm font-bold text-white italic uppercase tracking-tighter">${desc}</td>
            <td class="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">${cat}</td>
            <td class="px-8 py-6 text-right font-mono font-bold ${color}">${amt}</td>
        </tr>`;
}

// Alert Modal Functions (Centered as requested)
function showAlert(message) {
    const modal = document.getElementById('alertModal');
    const overlay = document.getElementById('alertOverlay');
    const box = document.getElementById('alertBox');
    const msgPara = document.getElementById('alertMsg');

    msgPara.innerText = message;
    modal.classList.remove('invisible');
    setTimeout(() => {
        overlay.classList.add('opacity-100');
        box.classList.remove('scale-90', 'opacity-0');
        box.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeAlert() {
    const overlay = document.getElementById('alertOverlay');
    const box = document.getElementById('alertBox');
    overlay.classList.remove('opacity-100');
    box.classList.add('scale-90', 'opacity-0');
    setTimeout(() => {
        document.getElementById('alertModal').classList.add('invisible');
    }, 300);
}

// Initialize with Overview
window.onload = () => updateView('Overview');



//// for the tranfers 
function initiateTransfer() {
    // 1. Show the standard biometric alert
    showAlert("Biometric Identity Verification Required...");
    
    // 2. Simulate the process and add to activity feed
    setTimeout(() => {
        const feed = document.getElementById('activityFeed');
        if (feed) {
            const notice = renderActivityItem(
                'fas fa-paper-plane', 
                'Transfer', 
                'Outbound wire initialized to Recipient Account', 
                'Just now'
            );
            
            feed.insertAdjacentHTML('afterbegin', `<div class="animate-pulse-once bg-blue-500/5 p-2 rounded-2xl mb-4">${notice}</div>`);
            feed.scrollTop = 0;
        }
    }, 2000);
}


//// for the transafers 
// Global State Initializer
let userBalance = localStorage.getItem('obsidian_balance') 
    ? parseFloat(localStorage.getItem('obsidian_balance')) 
    : 1382091.50;
let transferMode = 'fiat';

function switchTransferMode(mode) {
    transferMode = mode;
    const addrInput = document.getElementById('transferAddress');
    const addrLabel = document.getElementById('addrLabel');
    const btnFiat = document.getElementById('btnFiat');
    const btnCrypto = document.getElementById('btnCrypto');

    if (mode === 'crypto') {
        addrLabel.innerText = "Wallet ID / ENS";
        addrInput.placeholder = "0x71C... or name.eth";
        btnCrypto.className = "p-4 rounded-2xl border border-blue-500 bg-blue-500/10 text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2";
        btnFiat.className = "p-4 rounded-2xl border border-white/5 bg-white/5 text-gray-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2";
    } else {
        addrLabel.innerText = "Recipient IBAN";
        addrInput.placeholder = "CH-88 0000 0000 0000 0000";
        btnFiat.className = "p-4 rounded-2xl border border-blue-500 bg-blue-500/10 text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2";
        btnCrypto.className = "p-4 rounded-2xl border border-white/5 bg-white/5 text-gray-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2";
    }
}

function processSecureTransfer() {
    const amount = parseFloat(document.getElementById('transferAmount').value);
    const address = document.getElementById('transferAddress').value;

    if (!amount || amount <= 0 || !address) {
        showAlert("Invalid Transfer Parameters");
        return;
    }

    if (amount > userBalance) {
        showAlert("Insufficient Liquidity in Vault");
        return;
    }

    // Modal centered with loading (Using your central modal rule)
    const msgPara = document.getElementById('alertMsg');
    msgPara.innerHTML = `
        <div class="text-center py-4">
            <i class="fas fa-circle-notch animate-spin text-blue-500 text-3xl mb-4"></i>
            <p class="font-black uppercase text-[10px] tracking-widest text-white">Encrypting Tunnel...</p>
            <p class="text-[8px] text-gray-500 mt-2">VERIFYING NODE: SWISS-ZH-04</p>
        </div>
    `;
    showAlert(""); // Trigger the modal

    setTimeout(() => {
        // Generate Fake Name
        const names = ["A. Sterling", "X-Corp Holdings", "V. Draganov", "Monaco Harbour Authority", "S. Nakamoto"];
        const fakeName = names[Math.floor(Math.random() * names.length)];
        
        // Deduct Balance
        userBalance -= amount;
        localStorage.setItem('obsidian_balance', userBalance);

        // Success State in Modal
        msgPara.innerHTML = `
            <div class="text-center py-4 animate-fade-in">
                <div class="w-12 h-12 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-check"></i>
                </div>
                <p class="font-black uppercase text-[10px] tracking-widest text-white">Transfer Successful</p>
                <p class="text-[8px] text-gray-500 mt-2 italic">Recipient: ${fakeName}</p>
                <button onclick="location.reload()" class="mt-6 px-6 py-2 bg-white text-black text-[9px] font-black uppercase rounded-lg">Return to Vault</button>
            </div>
        `;

        // Update Activity Feed
        saveActivity(`Wire Transfer to ${fakeName}`, `-${amount.toLocaleString()}`, 'Transfer');
        
        // Update Ledger
        saveLedgerTransaction(fakeName, transferMode === 'crypto' ? 'Digital Asset' : 'Secure Wire', `-$${amount.toLocaleString()}`);

    }, 3000);
}

// Logic to keep things on refresh
function saveActivity(title, desc, cat) {
    let activities = JSON.parse(localStorage.getItem('obsidian_activities') || "[]");
    activities.unshift({title, desc, cat, time: 'Just now'});
    localStorage.setItem('obsidian_activities', JSON.stringify(activities.slice(0, 10)));
}

function saveLedgerTransaction(recipient, category, amount) {
    let transactions = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    transactions.unshift({recipient, category, amount, status: 'Completed'});
    localStorage.setItem('obsidian_ledger', JSON.stringify(transactions.slice(0, 15)));
}
// Inside Overview Case for Balance:
const currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 1382091.50).toLocaleString();

// Inside Overview Case for Activity Feed:
const savedActivities = JSON.parse(localStorage.getItem('obsidian_activities') || "[]");
let activityHTML = savedActivities.map(a => renderActivityItem('fas fa-exchange-alt', a.cat, a.title, a.time)).join('');

// Inside Overview Case for Ledger Table:
const savedLedger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
let ledgerHTML = savedLedger.map(t => renderTransactionRow(t.status, t.recipient, t.category, t.amount, 'text-red-400')).join('');


// Helper to save a new transaction permanently
function recordTransaction(recipient, category, amount) {
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    
    const newEntry = {
        status: 'Completed',
        recipient: recipient,
        category: category,
        amount: `-$${parseFloat(amount).toLocaleString()}`,
        color: 'text-red-400'
    };

    ledger.unshift(newEntry); // Add to top
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger));
}

// Helper to save activity logs permanently
function recordActivity(icon, cat, title) {
    let activities = JSON.parse(localStorage.getItem('obsidian_activities') || "[]");
    activities.unshift({ icon, cat, title, time: 'Just now' });
    localStorage.setItem('obsidian_activities', JSON.stringify(activities.slice(0, 15)));
}
let currentDetectedName = "";

function handleAddressInput(val) {
    const display = document.getElementById('recipientDisplay');
    const nameSpan = document.getElementById('detectedName');
    
    if (val.length >= 10) {
        const fakeNames = ["Alexander Sterling", "X-Corp Global", "Victor Draganov", "Harbour Logistics LLC", "Satoshi Vault"];
        // Pick name based on the first character to make it feel consistent
        currentDetectedName = fakeNames[val.length % fakeNames.length];
        
        nameSpan.innerText = currentDetectedName;
        display.classList.remove('opacity-0');
        display.classList.add('opacity-100');
    } else {
        display.classList.add('opacity-0');
        display.classList.remove('opacity-100');
        currentDetectedName = "";
    }
}

function processSecureTransfer() {
    const amount = parseFloat(document.getElementById('transferAmount').value);
    const balance = parseFloat(localStorage.getItem('obsidian_balance') || 1382091.50);

    if (!amount || amount <= 0 || !currentDetectedName) {
        showAlert("Invalid Transfer Parameters or Recipient");
        return;
    }

    if (amount > balance) {
        showAlert("Insufficient Vault Liquidity");
        return;
    }

    // Modal with Loading State
    const msgPara = document.getElementById('alertMsg');
    msgPara.innerHTML = `
        <div class="text-center py-6">
            <div class="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p class="font-black uppercase text-[10px] tracking-widest text-white italic">Processing Encryption Node...</p>
        </div>`;
    
    // Show Modal (Centered per your rule)
    document.getElementById('alertModal').classList.remove('invisible');
    document.getElementById('alertBox').classList.add('opacity-100', 'scale-100');

    setTimeout(() => {
        // PERMANENT DEDUCTION
        const newBalance = balance - amount;
        localStorage.setItem('obsidian_balance', newBalance);

        // Update Activity Feed Persistent Storage
        let activities = JSON.parse(localStorage.getItem('obsidian_activities') || "[]");
        activities.unshift({
            icon: 'fas fa-paper-plane',
            cat: 'Wire Transfer',
            title: `Outbound to ${currentDetectedName}`,
            time: 'Just now'
        });
        localStorage.setItem('obsidian_activities', JSON.stringify(activities.slice(0, 10)));

        // Update Ledger Persistent Storage
        let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
        ledger.unshift({
            status: 'Completed',
            recipient: currentDetectedName,
            category: 'Financial',
            amount: `-$${amount.toLocaleString()}`,
            color: 'text-red-400'
        });
        localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 15)));

        // Success Message
        msgPara.innerHTML = `
            <div class="text-center py-6 animate-fade-in">
                <i class="fas fa-check-circle text-green-500 text-4xl mb-4"></i>
                <p class="font-black uppercase text-[11px] tracking-widest text-white">Transfer Authorized</p>
                <p class="text-[9px] text-gray-500 mt-2 uppercase tracking-tighter">Balance Updated: $${newBalance.toLocaleString()}</p>
                <button onclick="location.reload()" class="mt-8 px-8 py-3 bg-white text-black font-black text-[9px] uppercase rounded-xl tracking-widest">Back to Dashboard</button>
            </div>`;
    }, 3000);
}


// Persistent Sale State
let itemsForSale = JSON.parse(localStorage.getItem('obsidian_sale_items') || "[]");

function toggleSaleModal(show) {
    const modal = document.getElementById('saleSlideModal');
    if (show) {
        modal.classList.remove('translate-x-full');
    } else {
        modal.classList.add('translate-x-full');
    }
}


function initiateSale(id, name, value) {
    // 1. Add to Sale Array
    itemsForSale.push({ id, name, value });
    localStorage.setItem('obsidian_sale_items', JSON.stringify(itemsForSale));

    // 2. Add to Live Activity
    recordActivity('fas fa-tag', 'Market', `Placed ${name} for sale`);

    // 3. Refresh UI
    renderSaleModalItems();
    updateView('Assets'); // Refresh the asset grid
    toggleSaleModal(true);
}

function cancelSale(id) {
    itemsForSale = itemsForSale.filter(item => item.id !== id);
    localStorage.setItem('obsidian_sale_items', JSON.stringify(itemsForSale));
    
    renderSaleModalItems();
    updateView('Assets');
}

function renderSaleModalItems() {
    const container = document.getElementById('saleItemsContainer');
    if (itemsForSale.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center mt-20 opacity-20">
                <i class="fas fa-box-open text-4xl mb-4 text-gray-500"></i>
                <p class="text-gray-500 text-[10px] uppercase font-black tracking-widest">Marketplace Idle</p>
            </div>`;
        return;
    }

    container.innerHTML = itemsForSale.map(item => `
        <div class="bg-white/5 border border-white/10 p-6 rounded-[2.5rem] animate-fade-in">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h4 class="text-white font-black text-xs uppercase tracking-tight">${item.name}</h4>
                    <p class="text-blue-500 font-bold text-lg mt-1 italic">$${item.value.toLocaleString()}</p>
                </div>
                <div class="text-right">
                    <span class="text-[7px] bg-orange-500/10 text-orange-500 border border-orange-500/20 px-3 py-1 rounded-full font-black uppercase tracking-widest animate-pulse">In Escrow</span>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
         
<button disabled class="py-3 bg-white/5 border border-white/10 text-gray-600 cursor-not-allowed rounded-xl text-[8px] font-black uppercase tracking-widest">
    <i class="fas fa-lock mr-2"></i> Awaiting Buyer
</button>
                <button onclick="cancelSale('${item.id}')" class="py-3 bg-white/5 border border-white/10 text-gray-400 hover:text-white rounded-xl text-[8px] font-black uppercase tracking-widest transition-all">
                    Cancel Listing
                </button>
            </div>
        </div>
    `).join('');
}
document.addEventListener('DOMContentLoaded', () => {
    // Force render on startup
    renderSaleModalItems();
    
    // If we are on Overview, ensure balance is accurate
    const balDisplay = document.getElementById('mainBalanceDisplay');
    if (balDisplay) {
        const currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 1382091.50);
        balDisplay.innerText = `$${currentBal.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    }
});

// Ensure modal items render on page load
renderSaleModalItems();


function finalizeSale(id) {
    const item = itemsForSale.find(i => i.id === id);
    if (!item) return;

    // 1. Calculate New Balance
    let currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 1382091.50);
    currentBal += item.value;
    
    // 2. Persist New Balance
    localStorage.setItem('obsidian_balance', currentBal);

    // 3. Remove from Sale Market
    itemsForSale = itemsForSale.filter(i => i.id !== id);
    localStorage.setItem('obsidian_sale_items', JSON.stringify(itemsForSale));

    // 4. Record Activity & Ledger
    recordActivity('fas fa-check-double', 'Disbursement', `Funds released for ${item.name}`);
    
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    ledger.unshift({
        status: 'Completed',
        recipient: 'Market Sale Liquidation',
        category: 'Asset Liquidation',
        amount: `+$${item.value.toLocaleString()}`,
        color: 'text-green-500'
    });
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 15)));

    // 5. Success Alert
    showAlert(`$${item.value.toLocaleString()} has been successfully disbursed into your Vault.`);
    
    // 6. Refresh UI
    renderSaleModalItems();
    if(document.getElementById('mainBalanceDisplay')) {
        document.getElementById('mainBalanceDisplay').innerText = `$${currentBal.toLocaleString()}`;
    }
}



let notifications = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");

function initiateSale(id, name, value) {
    itemsForSale.push({ id, name, value });
    localStorage.setItem('obsidian_sale_items', JSON.stringify(itemsForSale));
    
    recordActivity('fas fa-tag', 'Market', `Listed ${name} on Global Exchange`);
    updateView('Assets'); 
    toggleSaleModal(true);

    // SYSTEM: Trigger a buyer offer after a delay (Set to 5s for testing, change to 300000 for 5 mins)
    setTimeout(() => {
        generateBuyerOffer(id, name, value);
    }, 5000); 
}

function generateBuyerOffer(id, name, baseValue) {
  const buyers = [
    "Silas Vane", "Aterna Holdings", "Elena Rossi", "Kuro Capital", // Originals
    "Al-Maktoum Private Office", "Sterling & Croft", "Xavier Dupont", 
    "Vanguard Equities", "Sotheby's Private Client", "Julian Thorne", 
    "Nordic Sovereign Fund", "Aurelius Group", "Clara Ben-Ari", "The Idris Estate"
];
    const buyer = buyers[Math.floor(Math.random() * buyers.length)];
    const offerPrice = baseValue * (0.95 + Math.random() * 0.15); // Offer within +/- 15%

    const newNotif = {
        notifId: Date.now(),
        assetId: id,
        type: 'OFFER',
        title: `Purchase Offer: ${name}`,
        message: `${buyer} has submitted a bid for your asset.`,
        price: offerPrice,
        buyer: buyer
    };

    notifications.unshift(newNotif);
    localStorage.setItem('obsidian_notifs', JSON.stringify(notifications));
    updateNotifUI();
}

// --- NOTIFICATION & MARKET LOGIC ---

function acceptOffer(notifId, assetId, price) {
    // 1. Update Balance
    let currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 1382091.50);
    currentBal += price;
    localStorage.setItem('obsidian_balance', currentBal);

    // 2. Remove from "Market" (Escrow)
    let saleItems = JSON.parse(localStorage.getItem('obsidian_sale_items') || "[]");
    saleItems = saleItems.filter(item => item.id !== assetId);
    localStorage.setItem('obsidian_sale_items', JSON.stringify(saleItems));

    // 3. Remove from "Owned Assets" (Purchased Items)
    let purchasedAssets = JSON.parse(localStorage.getItem('obsidian_purchased_assets') || "[]");
    purchasedAssets = purchasedAssets.filter(asset => asset.id !== assetId);
    localStorage.setItem('obsidian_purchased_assets', JSON.stringify(purchasedAssets));

    // 4. Remove the notification
    let notifs = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");
    notifs = notifs.filter(n => n.notifId !== notifId);
    localStorage.setItem('obsidian_notifs', JSON.stringify(notifs));

    // 5. Log to Ledger
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    ledger.unshift({
        status: 'Completed',
        recipient: 'Asset Liquidation',
        category: 'Market Sale',
        amount: `+$${price.toLocaleString()}`,
        color: 'text-green-500'
    });
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 15)));

    // 6. Record Activity
    recordActivity('fas fa-handshake', 'Market', `Sold asset for $${price.toLocaleString()}`);

    // 7. Feedback & Refresh
    toggleNotificationModal(false);
    showAlert(`Sale confirmed. $${price.toLocaleString()} has been wired to your vault.`);
    
    // Refresh view to update balance and assets
    setTimeout(() => {
        updateView('Overview');
        // If your balance is displayed elsewhere, update it here
    }, 1000);
}

function denyOffer(notifId) {
    let notifs = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");
    notifs = notifs.filter(n => n.notifId !== notifId);
    localStorage.setItem('obsidian_notifs', JSON.stringify(notifs));
    
    renderNotifs(); // Refresh modal content
    
    if (notifs.length === 0) {
        toggleNotificationModal(false);
    }
}


function toggleNotificationModal(show) {
    if(show) {
        document.getElementById('notifModal').classList.remove('hidden');
        renderNotifs();
    } else {
        document.getElementById('notifModal').classList.add('hidden');
    }
}

function renderNotifs() {
    const container = document.getElementById('notifContainer');
    const notifications = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");

    if (notifications.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-16 opacity-20">
                <i class="fas fa-satellite-dish text-5xl mb-6 text-white"></i>
                <p class="text-[10px] font-black uppercase tracking-[0.4em] text-white">Encrypted Inbox Empty</p>
            </div>`;
        return;
    }

    container.innerHTML = notifications.map(n => `
        <div class="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] mb-6 animate-slide-up hover:border-blue-500/30 transition-all group">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <span class="text-[7px] font-black text-blue-500 uppercase tracking-[0.2em] block mb-1">Incoming Purchase Request</span>
                    <h5 class="text-white font-black text-sm uppercase italic tracking-tighter">${n.title}</h5>
                    <p class="text-[9px] text-gray-500 font-bold uppercase mt-1">From: <span class="text-blue-200">${n.buyer || 'Private Collector'}</span></p>
                </div>
                <div class="text-right">
                    <p class="text-green-400 font-mono text-lg font-black">$${n.price.toLocaleString()}</p>
                    <p class="text-[7px] text-gray-600 uppercase font-black tracking-widest mt-1">Cash Offer</p>
                </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4">
                <button onclick="acceptOffer(${n.notifId}, '${n.assetId}', ${n.price})" class="py-4 bg-white text-black rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all shadow-lg active:scale-95">
                    Accept Bid
                </button>
                <button onclick="denyOffer(${n.notifId})" class="py-4 bg-white/5 border border-white/10 text-gray-500 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-red-500/20 hover:text-red-500 transition-all active:scale-95">
                    Decline
                </button>
            </div>
        </div>
    `).join('');
}

function denyOffer(notifId) {
    notifications = notifications.filter(n => n.notifId !== notifId);
    localStorage.setItem('obsidian_notifs', JSON.stringify(notifications));
    
    // Smoothly re-render or close if empty
    renderNotifs();
    if(notifications.length === 0) {
        document.getElementById('notifBadge').classList.add('hidden');
    }
}
const availableForPurchase = [
    { id: 'yacht_01', name: 'Mangusta 165E Yacht', cat: 'Marine', val: 18500000, img: '...' },
    { id: 'island_01', name: 'Blue Lagoon Cay (Bahamas)', cat: 'Real Estate', val: 42000000, img: '...' }
];

function purchaseAsset(asset) {
    let bal = parseFloat(localStorage.getItem('obsidian_balance'));
    if (bal < asset.val) {
        showAlert("Insufficient liquidity for this transaction.");
        return;
    }

    // 1. Deduct funds
    bal -= asset.val;
    localStorage.setItem('obsidian_balance', bal);

    // 2. Add to Assets (assuming you have a 'purchased_assets' storage)
    let myAssets = JSON.parse(localStorage.getItem('obsidian_custom_assets') || "[]");
    myAssets.push(asset);
    localStorage.setItem('obsidian_custom_assets', JSON.stringify(myAssets));

    // 3. Log it
    recordActivity('fas fa-shopping-bag', 'Purchase', `Acquired ${asset.name}`);
    showAlert(`${asset.name} has been added to your vault.`);
    location.reload();
}

// --- AVIATION COMMAND CENTER ---
// --- AVIATION & CHARTER ENGINE ---

function initiateFlight() {
    const balance = parseFloat(localStorage.getItem('obsidian_balance') || 0);
    const fuelCost = 12500; 

    if (balance < fuelCost) {
        showAlert("Ground Ops Denied: Insufficient funds for Jet A-1 Fuel ($12,500).");
        return;
    }

    // 1. Deduct Fuel Cost & Update Ledger
    const newBal = balance - fuelCost;
    localStorage.setItem('obsidian_balance', newBal);
    
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    ledger.unshift({
        status: 'Completed',
        recipient: 'Global Aviation Fuel',
        category: 'Travel',
        amount: `-$${fuelCost.toLocaleString()}`,
        color: 'text-red-400'
    });
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 15)));

    // 2. Set Real-Time Distance (30 minutes for cross-country feel)
    const flightDurationMinutes = 30; 
    const arrivalTimestamp = Date.now() + (flightDurationMinutes * 60 * 1000);

    localStorage.setItem('obsidian_jet_status', 'In Flight');
    localStorage.setItem('obsidian_arrival_time', arrivalTimestamp);

    // 3. Activity Logging
    recordActivity('fas fa-plane-departure', 'Aviation', `N700JH Airborne: KTEB ➔ KVNY`);
    
    showAlert(`Flight Authorized. N700JH is wheels up. ETE: ${flightDurationMinutes}m.`);
    updateView('Private Jet');
}

function charterJet() {
    // Prevent chartering if already in flight
    const status = localStorage.getItem('obsidian_jet_status');
    if (status === 'In Flight') {
        showAlert("Cannot charter asset while currently in transit.");
        return;
    }

    showAlert("N700JH listed on the Global Charter Exchange. Monitoring broker frequencies...");
    recordActivity('fas fa-coins', 'Revenue', 'G700 listed for 12-hour charter block');

    // Simulate high-end broker bid arriving after 45 seconds
    setTimeout(() => {
        const charterBid = {
            notifId: Date.now(),
            assetId: 'g700_charter',
            title: 'Charter Bid: $55,000',
            price: 55000, 
            buyer: 'Aterna Holdings',
            message: 'Client: Executive transit to Tokyo (HND).'
        };

        let notifs = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");
        notifs.unshift(charterBid);
        localStorage.setItem('obsidian_notifs', JSON.stringify(notifs));
        
        // Update view to show the red pulse on the bell
        updateView('Overview'); 
    }, 45000); 
}

// --- GLOBAL HEARTBEAT (Runs every 5s) ---
setInterval(() => {
    const status = localStorage.getItem('obsidian_jet_status');
    const arrival = localStorage.getItem('obsidian_arrival_time');

    if (status === 'In Flight' && arrival) {
        const now = Date.now();
        
        if (now > arrival) {
            // TRIGGER LANDING SEQUENCE
            localStorage.setItem('obsidian_jet_status', 'In Hangar');
            localStorage.removeItem('obsidian_arrival_time');

            const arrivalNotif = {
                notifId: Date.now(),
                assetId: 'jet_landed',
                title: 'N700JH Landed: KVNY',
                price: 0,
                buyer: 'Obsidian Concierge',
                message: 'Aircraft safely at FBO. Ground transport ready.'
            };

            let notifs = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");
            notifs.unshift(arrivalNotif);
            localStorage.setItem('obsidian_notifs', JSON.stringify(notifs));
            
            // Log arrival activity
            recordActivity('fas fa-plane-arrival', 'Aviation', 'N700JH arrived at Van Nuys (KVNY)');
            
            showAlert("Touchdown confirmed. Welcome to Los Angeles, Mr. Hopkins.");
            updateView('Private Jet');
        }
    }
}, 5000);


function initiatePropertySale(assetId, assetName, value) {
    // 1. Initial Handshake
    showAlert(`Broker Protocol Active: Marketing ${assetName} to Tier-1 Sovereign Wealth Funds...`);
    recordActivity('fas fa-building', 'Real Estate', `Liquidation protocol engaged for ${assetName}.`);

    // 2. Market Pulse (Simulated Realism - 30 seconds in)
    setTimeout(() => {
        showAlert(`Market Update: 3 Institutional Buyers performing due diligence on ${assetName}...`);
    }, 30000);

    // 3. Final Offer Generation (120 seconds in)
    setTimeout(() => {
        // Institutional Volatility: Price fluctuates based on "Market Sentiment"
        const sentiment = (0.97 + Math.random() * 0.08); // 97% to 105% of value
        const offerPrice = Math.floor(value * sentiment);
        const fee = Math.floor(offerPrice * 0.015); // 1.5% Broker Fee

        const propertyOffer = {
            notifId: Date.now(),
            assetId: assetId,
            title: `Acquisition Bid: ${assetName}`,
            price: offerPrice,
            buyer: 'Vanguard Realty Group',
            message: `Official Cash Offer. Note: A 1.5% broker fee ($${fee.toLocaleString()}) will be deducted upon closing.`,
            type: 'REAL_ESTATE_OFFER'
        };

        // Inject into the Notification Node
        let notifs = JSON.parse(localStorage.getItem('obsidian_notifs') || "[]");
        notifs.unshift(propertyOffer);
        localStorage.setItem('obsidian_notifs', JSON.stringify(notifs));
        
        // Visual Cues
        if (typeof updateView === 'function') updateView('Overview');
        
        // TRIGGER CENTERED MODAL ALERT
        // According to your rules: All alerts must be in a modal at the center of the page.
        showCenteredModalAlert(`
            <div class="text-center p-6">
                <i class="fas fa-file-invoice-dollar text-4xl text-blue-500 mb-4"></i>
                <h2 class="text-xl font-black uppercase italic text-white mb-2">Offer Received</h2>
                <p class="text-gray-400 text-xs mb-6 uppercase tracking-widest">Brokerage successfully secured a buyer for ${assetName}.</p>
                <div class="bg-white/5 p-4 rounded-2xl border border-white/10 mb-6">
                    <p class="text-[10px] text-gray-500 uppercase font-black">Offer Amount</p>
                    <p class="text-2xl font-mono text-green-500 font-bold">$${offerPrice.toLocaleString()}</p>
                </div>
                <button onclick="toggleNotificationModal(true); closeCenteredModal();" class="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-blue-500 transition-all">Review Contract</button>
            </div>
        `);
        
    }, 120000); 
}

// --- CENTRAL MODAL ENGINE ---
function showCenteredModalAlert(htmlContent) {
    let modal = document.getElementById('obsidian-centered-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'obsidian-centered-modal';
        modal.className = 'fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-xl animate-fade-in px-4';
        document.body.appendChild(modal);
    }
    modal.innerHTML = `
        <div class="bg-[#05070a] border border-white/10 w-full max-w-md rounded-[3.5rem] shadow-[0_0_100px_rgba(59,130,246,0.1)] overflow-hidden">
            ${htmlContent}
        </div>
    `;
    modal.style.display = 'flex';
}

function closeCenteredModal() {
    const modal = document.getElementById('obsidian-centered-modal');
    if (modal) modal.style.display = 'none';
}
function bookEliteEvent(eventId, eventName, cost) {
    // 1. Get current balance and ensure it's a number
    let currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 0);

    if (currentBal < cost) {
        showCenteredModalAlert(`
            <div class="text-center p-10">
                <i class="fas fa-exclamation-circle text-4xl text-red-500 mb-6"></i>
                <h3 class="text-white font-black uppercase italic text-xl mb-2">Liquidity Failure</h3>
                <p class="text-gray-500 text-[10px] uppercase tracking-[0.2em] leading-relaxed">
                    Account balance insufficient for ${eventName}.<br>Clearance of $${cost.toLocaleString()} required.
                </p>
                <button onclick="closeCenteredModal()" class="mt-8 w-full py-5 bg-white/5 border border-white/10 text-gray-400 rounded-2xl font-black uppercase text-[9px] tracking-widest hover:text-white transition-all">Close Terminal</button>
            </div>
        `);
        return;
    }

    // 2. Execution Phase: Deduct and Store
    const newBalance = currentBal - cost;
    localStorage.setItem('obsidian_balance', newBalance);

    // 3. Update Itinerary (Persistent Storage)
    let itinerary = JSON.parse(localStorage.getItem('obsidian_itinerary') || "[]");
    itinerary.push({ id: eventId, name: eventName, timestamp: new Date().toISOString() });
    localStorage.setItem('obsidian_itinerary', JSON.stringify(itinerary));

    // 4. Update Ledger (Bank Statement)
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    ledger.unshift({
        status: 'Confirmed',
        recipient: 'Global Concierge',
        category: 'Lifestyle',
        amount: `-$${cost.toLocaleString()}`,
        color: 'text-red-500'
    });
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 10)));

    // 5. Log Activity for Dashboard
    recordActivity('fas fa-ticket-alt', 'Lifestyle', `Confirmed Access: ${eventName}`);

    // 6. Center Modal Success Message
    showCenteredModalAlert(`
        <div class="text-center p-10">
            <div class="w-20 h-20 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas fa-check text-2xl text-blue-500"></i>
            </div>
            <h3 class="text-white font-black uppercase italic text-2xl mb-2">Access Secured</h3>
            <p class="text-gray-500 text-[10px] uppercase tracking-widest mb-8">Digital credentials for ${eventName} sent to your device.</p>
            
            <div class="bg-white/5 p-6 rounded-3xl border border-white/5 text-left mb-8">
                <div class="flex justify-between items-center mb-1">
                    <p class="text-[7px] text-gray-500 font-black uppercase tracking-widest">Authorized Expense</p>
                    <p class="text-[7px] text-blue-500 font-black uppercase">Approved</p>
                </div>
                <p class="text-xl font-mono text-white font-bold">$${cost.toLocaleString()}</p>
            </div>

            <button onclick="closeCenteredModal(); refreshUIAfterPurchase();" class="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] shadow-2xl hover:bg-blue-500 transition-all active:scale-95">Return to Hub</button>
        </div>
    `);
}

// 7. Critical: This makes the UI update without reloading the page
function refreshUIAfterPurchase() {
    // Update the balance display on the main dashboard if it exists
    const balDisplay = document.getElementById('main-balance');
    if (balDisplay) {
        const currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 0);
        balDisplay.innerText = `$${currentBal.toLocaleString()}`;
    }
    
    // Refresh the current view
    if (typeof updateView === 'function') {
        updateView('Events'); 
    }
}


/**
 * NEURAL WEALTH ENGINE - EXECUTION LOGIC
 * Handles institutional trades and high-frequency balance updates.
 */

function executeTrade(assetName, projectedImpact) {
    // 1. Handshake & Risk Assessment
    const isBullish = !projectedImpact.includes('-');
    
    // According to your rules: All alerts must be in a modal at the center
    showCenteredModalAlert(`
        <div class="text-center p-10">
            <div class="w-20 h-20 bg-blue-600/10 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <i class="fas fa-microchip text-2xl text-blue-500 animate-pulse"></i>
            </div>
            <h3 class="text-white font-black uppercase italic text-2xl mb-2">Neural Authorization</h3>
            <p class="text-gray-500 text-[10px] uppercase tracking-[0.2em] leading-relaxed mb-8">
                Confirm execution for <span class="text-white">${assetName}</span>?<br>
                AI Sentiment: <span class="${isBullish ? 'text-green-500' : 'text-red-500'} font-bold">${isBullish ? 'BULLISH' : 'BEARISH'}</span>
            </p>
            
            <div class="flex gap-4">
                <button onclick="closeCenteredModal()" class="flex-1 py-5 bg-white/5 border border-white/10 text-gray-500 rounded-2xl font-black uppercase text-[9px] tracking-widest hover:text-white transition-all">Abort</button>
                <button onclick="processTradeFinal('${assetName}', '${projectedImpact}')" class="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-[9px] tracking-widest hover:bg-blue-500 transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)]">Confirm Order</button>
            </div>
        </div>
    `);
}

function processTradeFinal(assetName, impact) {
    // 1. Calculate Numerical Impact
    // Converts "+$2.4M" into 2400000
    const rawValue = parseFloat(impact.replace(/[^0-9.]/g, ''));
    const multiplier = impact.includes('M') ? 1000000 : 1000;
    const isGain = impact.includes('+');
    
    let tradeResult = rawValue * multiplier;
    
    // 2. Add "Market Volatility" (Small chance the AI is slightly off)
    const volatility = 0.9 + (Math.random() * 0.2); // 90% to 110% of projection
    tradeResult = Math.floor(tradeResult * (isGain ? volatility : -volatility));

    // 3. Update Balance
    const currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 0);
    const newBal = currentBal + tradeResult;
    localStorage.setItem('obsidian_balance', newBal);

    // 4. Update Ledger (Bank History)
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    ledger.unshift({
        status: 'Executed',
        recipient: 'Neural Wealth LP',
        category: 'Investment',
        amount: `${tradeResult >= 0 ? '+' : '-'}$${Math.abs(tradeResult).toLocaleString()}`,
        color: tradeResult >= 0 ? 'text-green-400' : 'text-red-400'
    });
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 15)));

    // 5. Success Feedback (Centered Modal)
    showCenteredModalAlert(`
        <div class="text-center p-10">
            <div class="w-20 h-20 ${tradeResult >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'} border border-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas ${tradeResult >= 0 ? 'fa-chart-line' : 'fa-chart-area'} text-2xl"></i>
            </div>
            <h3 class="text-white font-black uppercase italic text-2xl mb-2">${tradeResult >= 0 ? 'Trade Profit' : 'Position Loss'}</h3>
            <p class="text-gray-500 text-[10px] uppercase tracking-widest mb-8">
                Execution complete for ${assetName}.
            </p>
            
            <div class="bg-white/5 p-6 rounded-3xl border border-white/5 text-left mb-8">
                <p class="text-[7px] text-gray-500 font-black uppercase tracking-widest mb-1 italic">Net Balance Delta</p>
                <p class="text-2xl font-mono ${tradeResult >= 0 ? 'text-green-500' : 'text-red-500'} font-bold italic">
                    ${tradeResult >= 0 ? '+' : '-'}$${Math.abs(tradeResult).toLocaleString()}
                </p>
            </div>

            <button onclick="closeCenteredModal(); updateView('AI Advisor');" class="w-full py-5 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all">Verify & Close</button>
        </div>
    `);
    
    // 6. Record globally
    recordActivity('fas fa-robot', 'AI Trade', `Position closed on ${assetName}: ${tradeResult >= 0 ? '+' : '-'}$${Math.abs(tradeResult).toLocaleString()}`);
}

// --- PROFILE & IDENTITY ENGINE ---
function updateUserName() {
    showCenteredModalAlert(`
        <div class="p-10 text-center">
            <h3 class="text-white font-black uppercase italic text-xl mb-6">Modify Identity</h3>
            <input type="text" id="new-name-input" placeholder="Enter Full Name" class="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-center mb-6">
            <button onclick="saveIdentity()" class="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px]">Update Profile</button>
        </div>
    `);
}

function saveIdentity() {
    const newName = document.getElementById('new-name-input').value;
    if (newName) {
        localStorage.setItem('obsidian_user_name', newName);
        closeCenteredModal();
        updateView('Security Hub');
        // Update top-bar name instantly
        const navName = document.getElementById('nav-user-name');
        if (navName) navName.innerText = newName;
    }
}

function updateProfilePic() {
    const newUrl = prompt("Enter Image URL:");
    if (newUrl) {
        localStorage.setItem('obsidian_user_img', newUrl);
        updateView('Security Hub');
        // Update top-bar image instantly
        const navImg = document.getElementById('nav-user-img');
        if (navImg) navImg.src = newUrl;
    }
}

// --- PIN & TRANSACTION GATEKEEPER ---
function triggerPinSetup() {
    showCenteredModalAlert(`
        <div class="p-10 text-center">
            <i class="fas fa-key text-3xl text-blue-500 mb-6"></i>
            <h3 class="text-white font-black uppercase italic text-xl mb-2">Bank PIN Setup</h3>
            <p class="text-gray-500 text-[10px] uppercase tracking-widest mb-8">Enter 4-digits for transaction clearance</p>
            <input type="password" id="pin-entry" maxlength="4" class="w-32 bg-white/5 border border-white/10 text-center text-2xl text-white py-4 rounded-2xl mb-8 tracking-[0.5em]">
            <button onclick="savePin()" class="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px]">Secure Account</button>
        </div>
    `);
}

function savePin() {
    const pin = document.getElementById('pin-entry').value;
    if (pin.length === 4) {
        localStorage.setItem('obsidian_pin', pin);
        closeCenteredModal();
        updateView('Security Hub');
    }
}

// --- THE TRANSFER CHALLENGE ---
// Wrap your transfer function with this
function secureTransfer(amount, recipient) {
    const savedPin = localStorage.getItem('obsidian_pin');
    if (!savedPin) {
        // If no PIN set, just proceed
        executeActualTransfer(amount, recipient);
        return;
    }

    showCenteredModalAlert(`
        <div class="p-10 text-center">
            <i class="fas fa-user-shield text-3xl text-blue-500 mb-6"></i>
            <h3 class="text-white font-black uppercase italic text-xl mb-2">Enter PIN</h3>
            <p class="text-gray-500 text-[10px] uppercase mb-8 italic">Authorizing $${amount.toLocaleString()} to ${recipient}</p>
            <input type="password" id="challenge-pin" maxlength="4" class="w-32 bg-white/5 border border-white/10 text-center text-2xl text-white py-4 rounded-2xl mb-8 tracking-[0.5em]">
            <button onclick="verifyAndExecute(${amount}, '${recipient}')" class="w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px]">Authorize</button>
        </div>
    `);
}

function verifyAndExecute(amount, recipient) {
    const entered = document.getElementById('challenge-pin').value;
    if (entered === localStorage.getItem('obsidian_pin')) {
        closeCenteredModal();
        executeActualTransfer(amount, recipient);
    } else {
        showAlert("INVALID PIN. Access Denied.");
        closeCenteredModal();
    }
}

// --- SELF DESTRUCT ---
function initiateSelfDestruct() {
    if (confirm("WARNING: All data will be permanently wiped. Proceed?")) {
        localStorage.clear();
        location.reload();
    }
}



// --- WIRE TRANSFER LOGIC ---

let currentTransferMode = 'fiat';

function switchTransferMode(mode) {
    currentTransferMode = mode;
    const btnFiat = document.getElementById('btnFiat');
    const btnCrypto = document.getElementById('btnCrypto');
    const input = document.getElementById('transferAddress');
    
    if (mode === 'fiat') {
        btnFiat.className = 'p-4 rounded-2xl border border-blue-500 bg-blue-500/10 text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all';
        btnCrypto.className = 'p-4 rounded-2xl border border-white/5 bg-white/5 text-gray-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:border-blue-500/50 transition-all';
        input.placeholder = "CH-88 0000 0000 0000 0000";
    } else {
        btnCrypto.className = 'p-4 rounded-2xl border border-blue-500 bg-blue-500/10 text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all';
        btnFiat.className = 'p-4 rounded-2xl border border-white/5 bg-white/5 text-gray-500 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:border-blue-500/50 transition-all';
        input.placeholder = "0x... or BTC Address";
    }
}

function handleAddressInput(val) {
    const display = document.getElementById('recipientDisplay');
    const nameSpan = document.getElementById('detectedName');
    
    // Simulate "Known Entity" detection
    const entities = {
        'Vanguard': 'Vanguard Realty Group',
        '0x71': 'Private Swiss Custody',
        'CH-88': 'Credit Suisse Vault',
        'Cannes': 'Film Festival Concierge'
    };

    let found = false;
    for (let key in entities) {
        if (val.includes(key)) {
            nameSpan.innerText = entities[key];
            display.style.opacity = '1';
            found = true;
            break;
        }
    }
    if (!found) display.style.opacity = '0';
}

function initiateSecureWireProcess() {
    const amount = parseFloat(document.getElementById('transferAmount').value);
    const recipient = document.getElementById('transferAddress').value;

    if (!amount || amount <= 0 || !recipient) {
        showCenteredModalAlert(`
            <div class="p-10 text-center">
                <i class="fas fa-exclamation-triangle text-red-500 text-3xl mb-4"></i>
                <h3 class="text-white font-black uppercase italic">Missing Parameters</h3>
                <p class="text-gray-500 text-[9px] uppercase tracking-widest mt-2">Enter valid amount and destination.</p>
                <button onclick="closeCenteredModal()" class="mt-8 w-full py-4 bg-white/5 text-gray-400 rounded-xl font-black uppercase text-[8px]">Back</button>
            </div>
        `);
        return;
    }

    // Call the Security Engine (from the Security Hub)
    // This will handle the PIN challenge if a PIN exists!
    secureTransfer(amount, recipient);
}

// This function is called by the Security Engine after PIN is verified
function executeActualTransfer(amount, recipient) {
    const currentBal = parseFloat(localStorage.getItem('obsidian_balance') || 0);

    if (currentBal < amount) {
        showCenteredModalAlert(`
            <div class="p-10 text-center">
                <i class="fas fa-university text-red-500 text-3xl mb-4"></i>
                <h3 class="text-white font-black uppercase italic">Wire Rejected</h3>
                <p class="text-gray-500 text-[9px] uppercase tracking-widest mt-2">Insufficient Liquidity in main vault.</p>
                <button onclick="closeCenteredModal()" class="mt-8 w-full py-4 bg-white/5 text-gray-400 rounded-xl font-black uppercase text-[8px]">Acknowledge</button>
            </div>
        `);
        return;
    }

    // 1. Process Deduction
    localStorage.setItem('obsidian_balance', currentBal - amount);

    // 2. Add to Ledger
    let ledger = JSON.parse(localStorage.getItem('obsidian_ledger') || "[]");
    ledger.unshift({
        status: 'Completed',
        recipient: recipient.substring(0, 15) + '...',
        category: currentTransferMode.toUpperCase(),
        amount: `-$${amount.toLocaleString()}`,
        color: 'text-red-500'
    });
    localStorage.setItem('obsidian_ledger', JSON.stringify(ledger.slice(0, 15)));

    // 3. Activity
    recordActivity('fas fa-paper-plane', 'Wire', `Dispatched $${amount.toLocaleString()} to ${recipient}`);

    // 4. Centered Success Modal
    showCenteredModalAlert(`
        <div class="p-10 text-center">
            <div class="w-20 h-20 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas fa-check text-2xl text-green-500"></i>
            </div>
            <h3 class="text-white font-black uppercase italic text-2xl mb-2">Wire Dispatched</h3>
            <p class="text-gray-500 text-[10px] uppercase tracking-widest mb-8">Funds are now in transit via ${currentTransferMode.toUpperCase()} network.</p>
            <button onclick="closeCenteredModal(); updateView('Overview');" class="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest">Return to Dashboard</button>
        </div>
    `);
}




        // --- 1. SESSION & PROFILE ENGINE ---
        const displayName = localStorage.getItem('obsidian_user_name') || 'Josh Hopkins';

        const profileHTML = `
            <p class="text-white font-bold text-sm italic uppercase">${displayName}</p>
            <p class="text-white font-bold text-sm italic uppercase truncate opacity-60">${displayName}</p>
        `;

        const headerHTML = `
            <p class="text-white font-bold text-sm italic uppercase">${displayName}</p>
            <p id="currentDate" class="text-[9px] text-gray-500 font-bold uppercase tracking-widest">${new Date().toLocaleDateString()}</p>
        `;

        // Injecting the content into your exact slots
        document.getElementById('sidebarProfileSlot').innerHTML = profileHTML;
        document.getElementById('headerProfileSlot').innerHTML = headerHTML;

        // --- 2. AUTHENTICATION LOGIC ---
        function checkAuth() {
            const loggedIn = localStorage.getItem('isLoggedIn');
            if (!loggedIn) {
                document.getElementById('authOverlayContainer').classList.remove('hidden');
                showLogin();
            }
        }

        function showLogin() {
            document.getElementById('authBox').innerHTML = `
                <h3 class="text-2xl font-black text-white italic uppercase mb-8">System Access</h3>
                <div class="space-y-4">
                    <input type="email" id="logEmail" placeholder="EMAIL" class="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none">
                    <input type="password" id="logPass" placeholder="PASSWORD" class="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none">
                    <button onclick="handleLogin()" class="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest">Authorize</button>
                    <p class="text-center text-[9px] text-gray-500 uppercase font-bold mt-4 cursor-pointer hover:text-white" onclick="showRegister()">Request New Terminal</p>
                </div>
            `;
        }

        function showRegister() {
            document.getElementById('authBox').innerHTML = `
                <h3 class="text-2xl font-black text-white italic uppercase mb-8">Register Terminal</h3>
                <div class="space-y-4">
                    <input type="text" id="regName" placeholder="FULL NAME" class="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none">
                    <input type="email" id="regEmail" placeholder="EMAIL" class="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none">
                    <input type="password" id="regPass" placeholder="PASSWORD" class="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none">
                    <button onclick="handleRegister()" class="w-full py-4 bg-white text-black rounded-xl font-black uppercase text-[10px] tracking-widest">Create Identity</button>
                    <p class="text-center text-[9px] text-gray-500 uppercase font-bold mt-4 cursor-pointer hover:text-white" onclick="showLogin()">Back to Login</p>
                </div>
            `;
        }

        function handleLogin() {
            const email = document.getElementById('logEmail').value;
            const pass = document.getElementById('logPass').value;

            if (email === "JoshHopkins@gmail.com" && pass === "JoshHopkins001") {
                loginSuccess("Josh Hopkins", email);
            } else {
                const users = JSON.parse(localStorage.getItem('obsidian_users') || "[]");
                const user = users.find(u => u.email === email && u.pass === pass);
                if (user) loginSuccess(user.name, user.email);
                else showAlert("Access Denied: Invalid Credentials");
            }
        }

        function handleRegister() {
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const pass = document.getElementById('regPass').value;

            if (email === "JoshHopkins@gmail.com") {
                showAlert("Mail already used. Access denied.");
                return;
            }

            let users = JSON.parse(localStorage.getItem('obsidian_users') || "[]");
            users.push({ name, email, pass });
            localStorage.setItem('obsidian_users', JSON.stringify(users));
            showAlert("Identity Created. Proceed to login.");
            showLogin();
        }

        function loginSuccess(name, email) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('obsidian_user_name', name);
            location.reload();
        }

        // Run check on load
        window.onload = checkAuth;

        // --- 3. ALERT SYSTEM (Centered Modal) ---
        function showAlert(msg) {
            const modal = document.getElementById('alertModal');
            document.getElementById('alertMsg').innerText = msg;
            modal.classList.remove('invisible');
            document.getElementById('alertOverlay').classList.replace('opacity-0', 'opacity-100');
            document.getElementById('alertBox').classList.replace('scale-90', 'scale-100');
            document.getElementById('alertBox').classList.replace('opacity-0', 'opacity-100');
        }

        function closeAlert() {
            const modal = document.getElementById('alertModal');
            document.getElementById('alertOverlay').classList.replace('opacity-100', 'opacity-0');
            document.getElementById('alertBox').classList.replace('scale-100', 'scale-90');
            document.getElementById('alertBox').classList.replace('opacity-100', 'opacity-0');
            setTimeout(() => modal.classList.add('invisible'), 300);
        }

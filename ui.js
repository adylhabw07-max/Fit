export function initBG() {
    new Granim({
        element: '#liquid-canvas', direction: 'diagonal', isPausedWhenNotInView: true,
        states: { "default-state": { gradients: [['#0ea5e9', '#2c1d5c'], ['#5b21b6', '#1e3a8a'], ['#1e40af', '#0ea5e9']], transitionSpeed: 7000 } }
    });
}
export function render(p) {
    const app = document.getElementById('app');
    app.innerHTML = p ? buildDash(p) : buildSetup();
    const v = app.querySelector('.fade-in-target');
    if (v) v.classList.add('fade-in');
}
function buildSetup() {
    return `
    <div id="setupView" class="fade-in-target pt-12 space-y-6">
        <div class="text-center animate-float">
            <h1 class="text-4xl font-black italic">FAYOUD <span class="text-sky-500">AI G7</span></h1>
            <p class="text-slate-500 text-xs mt-2">المنظومة الذكية للتحول الجسدي</p>
        </div>
        <div class="glass-card p-6 space-y-4">
            <div class="input-group"><input type="text" id="in_name" placeholder="الاسم"></div>
            <div class="grid grid-cols-2 gap-3 input-group">
                <input type="number" id="in_w" placeholder="الوزن (كجم)">
                <input type="number" id="in_h" placeholder="الطول (سم)">
                <input type="number" id="in_age" placeholder="العمر">
                <select id="in_gender"><option value="male">ذكر</option><option value="female">أنثى</option></select>
                <input type="number" id="in_waist" placeholder="الخصر (سم)">
                <input type="number" id="in_neck" placeholder="الرقبة (سم)">
            </div>
            <div class="input-group">
                <select id="in_act">
                    <option value="1.2">خامل</option>
                    <option value="1.375">نشاط خفيف</option>
                    <option value="1.55" selected>نشاط متوسط</option>
                    <option value="1.725">نشاط عالي</option>
                </select>
            </div>
            <div class="input-group">
                <select id="in_goal">
                    <option value="-500">تنشيف حاد</option>
                    <option value="-300">تنشيف تدريجي</option>
                    <option value="0">ثبات</option>
                    <option value="300">بناء عضل</option>
                    <option value="500">تضخيم</option>
                </select>
            </div>
            <button onclick="dispatch('calc')" class="w-full py-4 bg-sky-600 rounded-2xl font-black text-lg shadow-lg shadow-sky-900/40">إطلاق التحليل الذكي</button>
        </div>
    </div>`;
}
function buildDash(p) {
    const days = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
    const today = (new Date().getDay() + 1) % 7;
    return `
    <div id="dashView" class="fade-in-target space-y-6 pt-6">
        <div class="flex justify-between items-center">
            <h2 class="text-2xl font-black italic">أهلاً، <span class="text-sky-500">${p.name}</span></h2>
            <div class="flex gap-2">
                <button id="installBtn" class="hidden p-2 glass-card text-sky-500 text-[10px] font-bold">تثبيت</button>
                <button onclick="dispatch('reset')" class="p-2 glass-card text-rose-500">✕</button>
            </div>
        </div>
        <div class="glass-card p-5 grid grid-cols-2 gap-4 text-center">
            <div class="bg-white/5 p-3 rounded-2xl"><p class="text-[10px] text-slate-500 uppercase">السعرات</p><p class="text-2xl font-black text-sky-500">${p.targetCals}</p></div>
            <div class="bg-white/5 p-3 rounded-2xl"><p class="text-[10px] text-slate-500 uppercase">الدهون %</p><p class="text-2xl font-black">${p.bf}%</p></div>
            <div class="bg-white/5 p-3 rounded-2xl"><p class="text-[10px] text-slate-500 uppercase">البروتين</p><p class="text-xl font-black">${p.macros.p}g</p></div>
            <div class="bg-white/5 p-3 rounded-2xl"><p class="text-[10px] text-slate-500 uppercase">الكارب</p><p class="text-xl font-black">${p.macros.c}g</p></div>
        </div>

        <div class="grid grid-cols-2 gap-4">
            <button onclick="dispatch('toggleFasting')" class="glass-card p-4 flex flex-col items-center justify-center gap-2 ${window.appState.getState('isFasting') ? 'border-amber-500 bg-amber-500/10' : ''}">
                <span class="text-2xl">${window.appState.getState('isFasting') ? '🌙' : '☀️'}</span>
                <span class="text-[10px] font-black uppercase">${window.appState.getState('isFasting') ? 'صائم اليوم' : 'نظام عادي'}</span>
            </button>
            <div class="glass-card p-4 flex flex-col items-center justify-center gap-2">
                <div class="flex items-center gap-2">
                    <button onclick="dispatch('water', -1)" class="text-sky-500 font-bold">-</button>
                    <span class="text-xl">💧</span>
                    <button onclick="dispatch('water', 1)" class="text-sky-500 font-bold">+</button>
                </div>
                <span class="text-[10px] font-black uppercase">${window.appState.getState('water')} / ${Math.ceil(p.weight * 0.04 / 0.25)} كوب</span>
            </div>
        </div>
        ${buildSupps(p.goalMod < 0)}
        <div>
            <h3 class="text-sm font-black text-slate-400 mb-3 uppercase">الجدول الغذائي الأسبوعي</h3>
            <div class="flex gap-2 overflow-x-auto no-scrollbar mb-4">
                ${days.map((d, i) => `<button onclick="dispatch('day', ${i})" class="day-btn px-5 py-2 rounded-xl text-xs font-black shrink-0 ${today === i ? 'bg-sky-600' : 'bg-white/5 text-slate-500'}">${d}</button>`).join('')}
            </div>
            <div id="meals" class="space-y-4">${buildMeals(today, p)}</div>
        </div>
    </div>`;
}
function buildSupps(isCut) {
    const s = [
        {n:"أوميغا 3", t:"مع الإفطار", i:"💊", a:"سمك السلمون/السردين"},
        {n:"كرياتين", t:"5 جرام يومياً", i:"⚡", a:"اللحوم الحمراء"},
        isCut ? {n:"كافيين", t:"قبل التمرين", i:"🔥", a:"قهوة سوداء"} : {n:"واي بروتين", t:"بعد التمرين", i:"🥛", a:"200جم صدور دجاج"}
    ];
    return `<div class="glass-card p-5 space-y-3">
        <h3 class="text-[10px] font-black text-slate-500 uppercase">المكملات والبدائل الطبيعية</h3>
        ${s.map(x => `<div class="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
            <span class="text-xl">${x.i}</span>
            <div class="flex-1"><p class="text-xs font-bold">${x.n}</p><p class="text-[9px] text-sky-400">${x.t}</p></div>
            <div class="text-left"><p class="text-[8px] text-slate-500">البديل: ${x.a}</p></div>
        </div>`).join('')}
    </div>`;
}
export function buildMeals(day, p) {
    const isFasting = window.appState.getState('isFasting');
    const plan = isFasting ? [
        {n:"وجبة الإفطار", p:0.5, c:0.5, f:0.5, t:"post"},
        {n:"وجبة السحور", p:0.5, c:0.5, f:0.5, t:"balanced"}
    ] : [
        {n:"الإفطار", p:0.3, c:0.3, f:0.3, t:"balanced"},
        {n:"قبل التمرين", p:0.35, c:0.45, f:0.1, t:"pre"},
        {n:"بعد التمرين", p:0.35, c:0.25, f:0.6, t:"post"}
    ];
    return plan.map((m, i) => {
        const pF = window.appState.getFood('protein', day, i, window.appState.getSwapCount(day, i, 'p'));
        const cF = window.appState.getFood('carb', day, i, window.appState.getSwapCount(day, i, 'c'));
        const fF = window.appState.getFood('fat', day, i, window.appState.getSwapCount(day, i, 'f'));
        const pG = Math.round(p.macros.p * m.p);
        const cG = Math.round(p.macros.c * m.c);
        const fG = Math.round(p.macros.f * m.f);
        return `<div class="glass-card p-5 space-y-4 border-l-4 ${m.t==='pre'?'border-amber-500':'border-sky-500'}">
            <div class="flex justify-between items-center">
                <h4 class="font-black text-sm">${m.n}</h4>
                <div class="flex gap-1">
                    <button onclick="dispatch('swap', {d:${day}, m:${i}, c:'p'})" class="text-[8px] bg-white/10 px-2 py-1 rounded">🔄 بروتين</button>
                    <button onclick="dispatch('swap', {d:${day}, m:${i}, c:'c'})" class="text-[8px] bg-white/10 px-2 py-1 rounded">🔄 كارب</button>
                </div>
            </div>
            <div class="grid grid-cols-3 gap-2 text-center">
                <div class="bg-black/20 p-2 rounded-xl"><p class="text-[8px] text-sky-400 truncate">${pF.name_ar}</p><p class="text-lg font-black">${Math.round(pG/(pF.macros.p/100))}g</p></div>
                <div class="bg-black/20 p-2 rounded-xl"><p class="text-[8px] text-indigo-400 truncate">${cF.name_ar}</p><p class="text-lg font-black">${Math.round(cG/(cF.macros.c/100))}g</p></div>
                <div class="bg-black/20 p-2 rounded-xl"><p class="text-[8px] text-amber-400 truncate">${fF.name_ar}</p><p class="text-lg font-black">${Math.round(fG/(fF.macros.f/100))}g</p></div>
            </div>
        </div>`;
    }).join('');
}

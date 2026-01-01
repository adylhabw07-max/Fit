import * as UI from './ui.js';
import * as State from './state.js';
import * as Calcs from './calculations.js';

function calculate() {
    const i = {
        name: document.getElementById('in_name').value || "كابتن",
        weight: parseFloat(document.getElementById('in_w').value),
        height: parseFloat(document.getElementById('in_h').value),
        age: parseInt(document.getElementById('in_age').value),
        gender: document.getElementById('in_gender').value,
        waist: parseFloat(document.getElementById('in_waist').value),
        neck: parseFloat(document.getElementById('in_neck').value),
        activity: parseFloat(document.getElementById('in_act').value),
        goalMod: parseFloat(document.getElementById('in_goal').value)
    };

    if (!i.weight || !i.height || !i.age) return alert('يرجى إدخال البيانات الأساسية');

    const bf = Calcs.calculateBodyFat(i);
    const bmr = Calcs.calculateBMR(i, bf);
    const tdee = Calcs.calculateTDEE(bmr, i.activity);
    const targetCals = Math.round(tdee + i.goalMod);

    const isCut = i.goalMod < 0;
    const pR = isCut ? 2.2 : 2.0;
    const fR = isCut ? 0.7 : 0.9;

    const p = Math.round(i.weight * pR);
    const f = Math.round(i.weight * fR);
    const c = Math.round((targetCals - (p * 4) - (f * 9)) / 4);

    const profile = { ...i, bf: bf.toFixed(1), targetCals, macros: { p, c, f } };
    State.save(profile);
    UI.render(profile);
}

window.dispatch = (action, payload) => {
    const p = State.getState('profile');
    if (action === 'calc') calculate();
    if (action === 'reset') State.reset();
    if (action === 'day') {
        window.currentDay = payload;
        document.querySelectorAll('.day-btn').forEach((b, i) => {
            b.classList.toggle('bg-sky-600', i === payload);
            b.classList.toggle('bg-white/5', i !== payload);
            b.classList.toggle('text-slate-500', i !== payload);
        });
        document.getElementById('meals').innerHTML = UI.buildMeals(payload, p);
    }
    if (action === 'swap') {
        State.incrementSwap(payload.d, payload.m, payload.c);
        document.getElementById('meals').innerHTML = UI.buildMeals(payload.d, p);
    }
    if (action === 'water') {
        const current = State.getState('water');
        State.setWater(Math.max(0, current + payload));
        UI.render(p);
    }
    if (action === 'toggleFasting') {
        State.toggleFasting();
        UI.render(p);
    }
};

let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = document.getElementById('installBtn');
    if (btn) btn.classList.remove('hidden');
});

document.addEventListener('DOMContentLoaded', async () => {
    UI.initBG();
    await State.loadDB();
    window.appState = State;
    window.currentDay = (new Date().getDay() + 1) % 7;
    const p = State.load();
    UI.render(p);

    document.addEventListener('click', async (e) => {
        if (e.target.id === 'installBtn' && deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                e.target.classList.add('hidden');
            }
            deferredPrompt = null;
        }
    });
});

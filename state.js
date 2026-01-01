const KEY = 'fayoud_g7_data';
let state = { profile: null, foodDB: [], swaps: {}, water: 0, isFasting: false };
export function load() {
    const s = localStorage.getItem(KEY);
    if (s) { 
        const d = JSON.parse(s); 
        state.profile = d.profile; 
        state.swaps = d.swaps || {}; 
        state.water = d.water || 0;
        state.isFasting = d.isFasting || false;
    }
    return state.profile;
}
export function save(p) { state.profile = p; sync(); }
export function sync() { 
    localStorage.setItem(KEY, JSON.stringify({ 
        profile: state.profile, 
        swaps: state.swaps, 
        water: state.water, 
        isFasting: state.isFasting 
    })); 
}
export function reset() { localStorage.removeItem(KEY); location.reload(); }
export async function loadDB() {
    const r = await fetch('foods.db.json');
    state.foodDB = await r.json();
}
export function getFood(cat, day, meal, swapCount) {
    const items = state.foodDB.filter(f => f.cat === cat);
    const idx = (day + meal + swapCount) % items.length;
    return items[idx];
}
export function incrementSwap(day, meal, cat) {
    const k = `${day}-${meal}-${cat}`;
    state.swaps[k] = (state.swaps[k] || 0) + 1;
    sync();
}
export function getSwapCount(day, meal, cat) { return state.swaps[`${day}-${meal}-${cat}`] || 0; }
export function getState(k) { return state[k]; }
export function setWater(v) { state.water = v; sync(); }
export function toggleFasting() { state.isFasting = !state.isFasting; sync(); }

export function calculateBodyFat(p) {
    if (!p.waist || !p.neck) return p.gender === 'male' ? 15 : 22;
    const logW = Math.log10(p.waist - p.neck);
    const logH = Math.log10(p.height);
    let bf = p.gender === 'male' 
        ? 495 / (1.0324 - 0.19077 * logW + 0.15456 * logH) - 450
        : 495 / (1.29579 - 0.35004 * logW + 0.22100 * logH) - 450;
    return Math.max(5, Math.min(50, bf));
}
export function calculateBMR(p, bf) {
    const lbm = p.weight * (1 - (bf / 100));
    return 370 + (21.6 * lbm); // Katch-McArdle
}
export function calculateTDEE(bmr, activity) { return bmr * activity; }

export const triggerHaptic = () => {
    if (typeof window !== 'undefined' && window.navigator.vibrate) {
        // iPhone (iOS) Safari hozircha buni to'liq qo'llamaydi, 
        // lekin Android va kelajakdagi iOS yangilanishlari uchun muhim
        window.navigator.vibrate(10); 
    }
}
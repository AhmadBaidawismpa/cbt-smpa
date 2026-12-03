// ============================================================================
// KONFIGURASI SUPABASE - SMP AL FALAH
// Ambil dari Supabase Dashboard -> Project Settings -> API
// ============================================================================
window.SUPABASE_CONFIG = {
  url: 'https://aisysiunurmiphmpxbff.supabase.co',
  anonKey: 'sb_publishable_pSiPG2_66E_-wWz0BvsIDA_Dy56iIrw'
};

window.sbClient = window.supabase.createClient(
  window.SUPABASE_CONFIG.url,
  window.SUPABASE_CONFIG.anonKey
);

window.formatWIBTimestamp = function () {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
};

const KEY='tikora.wallpaper.preferences.v1';
const defaults={selectedId:null,favorites:[],fit:'cover',rotation:false};
export function readPreferences(storage=globalThis.localStorage) {
 try { const value=JSON.parse(storage?.getItem(KEY)??'null'); return {...defaults,...(value&&typeof value==='object'?value:{})}; }
 catch { return {...defaults}; }
}
export function writePreferences(value,storage=globalThis.localStorage) {
 const clean={...defaults,...value,favorites:[...new Set(value.favorites??[])]};
 storage?.setItem(KEY,JSON.stringify(clean)); return clean;
}
export function resetPreferences(storage=globalThis.localStorage) { storage?.removeItem(KEY); return {...defaults}; }

import catalog from '../catalog/catalog.json' with { type: 'json' };
export const wallpaperCatalog = catalog.items;
export const wallpaperCategories = [...new Set(wallpaperCatalog.map(x => x.category))];
export function filterWallpapers({query='', category='All', favorites=[], onlyFavorites=false}={}) {
 const q=query.trim().toLocaleLowerCase();
 return wallpaperCatalog.filter(item =>
  (!q || (item.name+' '+item.category+' '+item.id).toLocaleLowerCase().includes(q)) &&
  (category==='All' || item.category===category) &&
  (!onlyFavorites || favorites.includes(item.id))
 );
}
export function getWallpaper(id) { return wallpaperCatalog.find(item => item.id===id) ?? null; }

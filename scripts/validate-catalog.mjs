import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const data=JSON.parse(fs.readFileSync(path.join(root,'catalog/catalog.json'),'utf8'));
if(data.schemaVersion!==1||!Array.isArray(data.items)||data.items.length===0) throw new Error('Invalid catalog schema');
const ids=new Set();
for(const item of data.items){
 if(!item.id||ids.has(item.id)) throw new Error('Missing or duplicate id: '+item.id); ids.add(item.id);
 if(!item.name||!item.category||!item.asset) throw new Error('Incomplete item: '+item.id);
 if(!item.asset.startsWith('assets/wallpapers/')) throw new Error('Wallpaper asset outside approved folder: '+item.asset);
 if(item.status==='ready'&&!fs.existsSync(path.join(root,item.asset))) throw new Error('Missing released asset: '+item.asset);
}
console.log('Wallpaper catalog valid:',data.items.length,'entries; ready:',data.items.filter(x=>x.status==='ready').length);

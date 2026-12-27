import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../catalog/catalog.json',import.meta.url),'utf8'));
if(data.schemaVersion!==1||!Array.isArray(data.items)||data.items.length===0) throw new Error('Invalid catalog schema');
const ids=new Set();
for(const item of data.items){if(!item.id||ids.has(item.id)) throw new Error('Missing or duplicate item id: '+item.id);ids.add(item.id);if(!item.name||!item.category||!item.asset) throw new Error('Incomplete catalog item: '+item.id);if(item.status==='ready'&&!fs.existsSync(new URL('../'+item.asset,import.meta.url))) throw new Error('Missing released asset: '+item.asset);}
console.log('Catalog valid:',data.product,data.items.length,'entries');

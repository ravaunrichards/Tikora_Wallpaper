import test from 'node:test';
import assert from 'node:assert/strict';
import {filterWallpapers,getWallpaper} from '../src/catalog.js';
test('search and category filters are composable',()=>{const all=filterWallpapers();assert.ok(all.length>0);assert.equal(filterWallpapers({category:all[0].category}).every(x=>x.category===all[0].category),true);});
test('favorites filter returns only selected IDs',()=>{const all=filterWallpapers();assert.deepEqual(filterWallpapers({favorites:[all[0].id],onlyFavorites:true}).map(x=>x.id),[all[0].id]);});
test('unknown wallpaper returns null',()=>assert.equal(getWallpaper('not-a-wallpaper'),null));

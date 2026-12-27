import fs from 'node:fs';import assert from 'node:assert';
const cloud=fs.readFileSync(new URL('../cloud.js',import.meta.url),'utf8');
const creator=fs.readFileSync(new URL('../creator-area.js',import.meta.url),'utf8');
const rules=fs.readFileSync(new URL('../firestore.rules',import.meta.url),'utf8');
const ver=JSON.parse(fs.readFileSync(new URL('../version.json',import.meta.url),'utf8'));
assert.equal(ver.version,190);
assert.match(cloud,/role!=='chefe'&&role!=='vice-chefe'&&role!=='gerente'/);
assert.match(cloud,/Vice-dono\/vice-chefe, abaixo da Amanda chefe e acima da gerente/);
assert.match(cloud,/Sem apagar, rebaixar ou revogar a chefe/);
assert.match(creator,/vice-chefe/);
assert.match(rules,/isViceChefe/);assert.match(rules,/isAdmin\(\) \{ return isChefe\(\) \|\| isViceChefe\(\) \|\| isGerente\(\)/);
assert.match(rules,/allow update, delete: if isChefe\(\);/); // vice nao apaga registro/chefe
assert.ok(!/rhuanvitor812|amandinhafonseca|lunexialunia@gmail/.test(cloud+creator+rules),'sem e-mail admin no bundle');
console.log('vice-chefe v190 ok');

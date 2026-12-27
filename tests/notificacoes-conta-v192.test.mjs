import fs from 'node:fs';import assert from 'node:assert';
const n=fs.readFileSync(new URL('../notifications.js',import.meta.url),'utf8');
const st=fs.readFileSync(new URL('../settings.js',import.meta.url),'utf8');
const ver=JSON.parse(fs.readFileSync(new URL('../version.json',import.meta.url),'utf8'));
assert.equal(ver.version,192);assert.equal(ver.cache,'lunexia-v192');
// so depois da conta criada
assert.match(n,/function accountId\(\)/);
assert.match(n,/var id=accountId\(\);if\(!id\)return; \/\* sem conta criada/);
assert.match(n,/function panel\(\)\{if\(!accountId\(\)\)return;/);
assert.match(n,/var vk=verKey\(\);if\(!vk\)return;/);
// so da conta de cada usuario: chave por conta + uid gravado e filtrado
assert.match(n,/return id\?LEGACY_KEY\+'\.'\+id:null/);
assert.match(n,/a\.unshift\(\{id:rid,uid:id,/);
assert.match(n,/String\(n\.uid\|\|''\)===id/);
// legado global (pre-conta) apagado, nao vaza para uma conta
assert.match(n,/localStorage\.removeItem\(LEGACY_KEY\)/);
assert.match(n,/dropLegacy\(\);paint\(\);seed\(\);/);
// configuracoes: permissao/teste tambem so com conta
assert.equal((st.match(/LunexiaNotifications\.accountId\(\)/g)||[]).length,2);
assert.ok(!/rhuanvitor812|amandinhafonseca/.test(n+st),'sem e-mail admin no bundle');
console.log('notificacoes conta v192 ok');

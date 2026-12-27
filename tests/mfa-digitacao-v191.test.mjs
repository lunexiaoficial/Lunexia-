import fs from 'node:fs';import assert from 'node:assert';
const cloud=fs.readFileSync(new URL('../cloud.js',import.meta.url),'utf8');
const ver=JSON.parse(fs.readFileSync(new URL('../version.json',import.meta.url),'utf8'));
assert.equal(ver.version,191);assert.equal(ver.cache,'lunexia-v191');
// redesenho comum adiado enquanto digita (foco ou senha/codigo digitado)
assert.match(cloud,/function panelEditing\(\)/);
assert.match(cloud,/if\(!force&&panelEditing\(\)\)return;/);
assert.match(cloud,/inp\.type==='password'\|\|inp\.name==='code'/);
// redesenho forcado preserva valor, foco e cursor
assert.match(cloud,/var saved=capturePanelFields\(box\);/);
assert.match(cloud,/restorePanelFields\(box,saved\);/);
assert.match(cloud,/el\.setSelectionRange\(s\.start,s\.end\)/);
// fim de acao (erro/sucesso) redesenha forcado sem perder o digitado nem travar botoes
assert.match(cloud,/\}\)\.then\(function\(\)\{renderPanels\(true\)\}\)\}\}/);
// feedback parceiro limpa apos enviar (nao restaura texto ja enviado)
assert.match(cloud,/if\(ta\)ta\.value='';msg\(L\('Feedback enviado\./);
assert.ok(!/rhuanvitor812|amandinhafonseca|lunexialunia@gmail/.test(cloud),'sem e-mail admin no bundle');
console.log('mfa digitacao v191 ok');

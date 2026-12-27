import fs from 'node:fs';import assert from 'node:assert';
const c=fs.readFileSync(new URL('../cloud.js',import.meta.url),'utf8');
const st=fs.readFileSync(new URL('../settings.js',import.meta.url),'utf8');
const ver=JSON.parse(fs.readFileSync(new URL('../version.json',import.meta.url),'utf8'));
assert.equal(ver.version,193);assert.equal(ver.cache,'lunexia-v193');
// bloco visivel no topo da conta + dentro do MFA (inclusive carregando/indisponivel)
assert.match(c,/function emailVerifyHtml\(\)/);
assert.match(c,/h\+=emailVerifyHtml\(\);\n  h\+=mfaPanelHtml\(\);/);
assert.ok((c.match(/emailVerifyHtml\(\)/g)||[]).length>=5,'helper usado topo+mfa+loading+unavailable');
// botoes claros
assert.match(c,/Reenviar verificação/);assert.match(c,/Já verifiquei — conferir/);
assert.match(c,/data-email-check/);
// todos os botoes ligados (duplicados entre paineis), nao so o primeiro
assert.match(c,/querySelectorAll\('\[data-mfa-verify-email\]'\)\.forEach/);
assert.match(c,/querySelectorAll\('\[data-email-check\]'\)\.forEach/);
// reenvio confere antes (reload) e avisa spam; conferir atualiza estado
assert.match(c,/modAuth\.currentUser\.reload\(\)\.then\(function\(\)\{\n    if\(modAuth\.currentUser\.emailVerified\)/);
assert.match(c,/spam\/lixo eletrônico/);
assert.match(c,/mfaStatusCache=null;adminStatusCache=null;partnerStatusCache=null;/);
// secao Seguranca/MFA visivel em Configuracoes + painel injetado nela
assert.match(st,/\{key:'security',group:'account'/);
assert.match(st,/Segurança \/ MFA/);
assert.match(st,/if\(key==='security'\)return/);
assert.match(c,/data-lx-settings-panel="security"/);
assert.ok(!/rhuanvitor812|amandinhafonseca/.test(c+st),'sem e-mail admin no bundle');
console.log('verificacao mfa v193 ok');
// alternativas quando o e-mail nao chega: recuperacao real, sem SMS falso
assert.match(c,/Não chegou o e-mail\? Use uma alternativa:/);
assert.match(c,/verifyBeforeUpdateEmail\(modAuth\.currentUser,email\)/);
assert.match(c,/data-recovery-email-send/);assert.match(c,/data-recovery-phone-help/);
assert.match(c,/name="recoveryEmailInput"/);assert.match(c,/name="recoveryPhoneInput"/);
assert.match(c,/Não enviamos código por SMS/);
assert.match(c,/wa\.me\/5538997407316/);
assert.match(c,/querySelectorAll\('\[data-recovery-email-send\]'\)\.forEach/);
assert.match(c,/querySelectorAll\('\[data-recovery-phone-help\]'\)\.forEach/);
assert.match(c,/inp\.name==='recoveryEmailInput'\|\|inp\.name==='recoveryPhoneInput'/,'digitar recuperacao nao apaga no redesenho');
assert.match(c,/lunexia\/invalid-recovery-email/);assert.match(c,/lunexia\/invalid-recovery-phone/);
assert.ok(!/signInWithPhoneNumber|PhoneAuthProvider/.test(c),'sem promessa de SMS Firebase');
console.log('recuperacao verificacao v193 ok');

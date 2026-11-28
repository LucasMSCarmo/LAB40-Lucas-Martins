const test = require('node:test');
const assert = require('node:assert/strict');
const feature = require('../src/features/feature16');
test('Gera iniciais de nome completo', () => {
assert.equal(feature.execute({ nome: 'João Silva Santos' }).iniciais, 'JSS');
});
test('Ignora espaços repetidos e converte para maiúsculas', () => {
assert.equal(feature.execute({ nome: ' joão Silva santos ' }).iniciais, 'JSS');
assert.equal(feature.execute({ nome: ' João   Silva  Santos' }).iniciais, 'JSS');
});
test('Rejeita nome vazio e tipo incorreto', () => {
for (const nome of ['', ' ', 123])
assert.throws(() => feature.execute({ nome }), { name: 'Error' });
});

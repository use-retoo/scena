import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function loadCjsBundle(relativePath) {
	const filePath = fileURLToPath(new URL(relativePath, import.meta.url));
	const source = readFileSync(filePath, 'utf-8');
	const module = { exports: {} };

	new Function('exports', 'module', source)(module.exports, module);

	return module.exports;
}

for (const entry of ['../dist/scena.es.js', '../dist/scena.min.es.js']) {
	const mod = await import(entry);

	assert.equal(typeof mod.useScena, 'function', `${entry}: useScena should be exported`);

	assert.equal(
		typeof mod.defineScenaElement,
		'function',
		`${entry}: defineScenaElement should be exported`
	);

	assert.equal(
		typeof mod.getScenaElement,
		'function',
		`${entry}: getScenaElement should be exported`
	);

	assert.equal(
		mod.getScenaElement(),
		undefined,
		`${entry}: getScenaElement should return undefined in SSR`
	);

	assert.doesNotThrow(
		() => mod.defineScenaElement(),
		`${entry}: defineScenaElement should not throw in SSR`
	);

	const scena = mod.useScena();

	assert.throws(
		() => scena.mount({ video: { src: '' } }),
		/browser environment/i,
		`${entry}: mount should throw ScenaError in SSR`
	);
}

for (const entry of ['../dist/scena.cjs.js', '../dist/scena.min.cjs.js']) {
	const mod = loadCjsBundle(entry);

	assert.equal(typeof mod.useScena, 'function', `${entry}: useScena should be exported`);

	assert.doesNotThrow(
		() => mod.defineScenaElement(),
		`${entry}: defineScenaElement should not throw in SSR`
	);
}

console.log('SSR bundle check passed.');

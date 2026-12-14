import test from 'ava';
import {generatePassword} from '../source/utils/generatePassword.js';
import {generatePIN} from '../source/utils/generatePIN.js';
import {generatePassphrase} from '../source/utils/generatePassphrase.js';
import {getWords} from '../source/utils/getWords.js';
import {
	LETTERS,
	NUMBERS,
	SYMBOLS,
} from '../source/utils/consts/generationConsts.js';

const onlyFrom = (value: string, allowed: string) =>
	[...value].every(char => allowed.includes(char));

test('generatePassword returns the requested length', t => {
	for (const length of [12, 16, 32]) {
		t.is(generatePassword(length).length, length);
	}
});

test('generatePassword uses only letters when symbols and numbers are off', t => {
	const password = generatePassword(300, false, false);
	t.true(onlyFrom(password, LETTERS));
});

test('generatePassword adds numbers but no symbols when only numbers are on', t => {
	const password = generatePassword(500, false, true);
	t.true(onlyFrom(password, LETTERS + NUMBERS));
	t.true([...password].some(char => NUMBERS.includes(char)));
});

test('generatePassword adds symbols but no numbers when only symbols are on', t => {
	const password = generatePassword(500, true, false);
	t.true(onlyFrom(password, LETTERS + SYMBOLS));
	t.true([...password].some(char => SYMBOLS.includes(char)));
});

test('generatePassword returns different values on repeated calls', t => {
	const values = new Set(Array.from({length: 100}, () => generatePassword(16)));
	t.is(values.size, 100);
});

test('generatePIN uses six digits by default', t => {
	const pin = generatePIN();
	t.is(pin.length, 6);
	t.true(onlyFrom(pin, NUMBERS));
});

test('generatePIN returns the requested length with digits only', t => {
	for (const length of [6, 8, 10]) {
		const pin = generatePIN(length);
		t.is(pin.length, length);
		t.true(onlyFrom(pin, NUMBERS));
	}
});

test('generatePIN can produce every digit', t => {
	const seen = new Set(generatePIN(500));
	t.is(seen.size, NUMBERS.length);
});

test('getWords returns a non-empty list without empty entries', t => {
	const words = getWords();
	t.true(words.length > 1000);
	t.true(words.every(word => word.length > 0));
});

test('generatePassphrase returns the requested number of words', t => {
	for (const count of [3, 5, 9] as const) {
		t.is(generatePassphrase(count, ' ').split(' ').length, count);
	}
});

test('generatePassphrase uses the chosen separator', t => {
	const phrase = generatePassphrase(4, '.');
	t.is(phrase.split('.').length, 4);
	t.false(phrase.includes(' '));
});

test('generatePassphrase only uses words from the word list', t => {
	const words = new Set(getWords());
	for (const word of generatePassphrase(9, ' ').split(' ')) {
		t.true(words.has(word));
	}
});

test('generatePassphrase capitalizes every word when asked', t => {
	const words = generatePassphrase(6, ' ', true).split(' ');
	for (const word of words) {
		t.is(word[0], word[0]!.toUpperCase());
		t.is(word.slice(1), word.slice(1).toLowerCase());
	}
});

test('generatePassphrase adds exactly one digit when numbers are on', t => {
	for (let run = 0; run < 20; run++) {
		const digits = generatePassphrase(4, ' ', false, true).match(/\d/g) ?? [];
		t.is(digits.length, 1);
	}
});

test('generatePassphrase has no digits when numbers are off', t => {
	t.false(/\d/.test(generatePassphrase(9, ' ', false, false)));
});

test.serial('generators do not use Math.random', t => {
	const original = Math.random;
	Math.random = () => {
		throw new Error('Math.random must not be used for credentials');
	};

	try {
		t.notThrows(() => generatePassword(16));
		t.notThrows(() => generatePIN(8));
		t.notThrows(() => generatePassphrase(4, '-', true, true));
	} finally {
		Math.random = original;
	}
});

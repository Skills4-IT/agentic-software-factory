import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { registreerDeclaratie, haalDeclaratie, DeclaratieFout, DubbeleDeclaratieFout, _resetVoorTests } from '../src/declaraties/declaratie.js';

const declaratie = {
  personeelsnummer: 'P-123456',
  iban: 'NL91ABNA0417164300',
  omschrijving: 'Lunch met klant na de workshop in Apeldoorn.',
  bedrag: 27.5,
  bon: true,
};

beforeEach(() => _resetVoorTests());

test('declaratie met bon wordt ingediend', () => {
  const { declaratieId, status } = registreerDeclaratie(declaratie);
  assert.equal(declaratieId, 'DC-1001');
  assert.equal(status, 'ingediend');
});

test('declaratie zonder bon boven 50 euro wacht op de bon', () => {
  const { status } = registreerDeclaratie({ ...declaratie, bedrag: 75, bon: false });
  assert.equal(status, 'bon-nodig');
});

test('ingediende declaratie is op te halen', () => {
  const { declaratieId } = registreerDeclaratie(declaratie);
  assert.equal(haalDeclaratie(declaratieId).personeelsnummer, 'P-123456');
});

test('ongeldig personeelsnummer wordt geweigerd', () => {
  assert.throws(() => registreerDeclaratie({ ...declaratie, personeelsnummer: '123' }), DeclaratieFout);
});

test('te korte omschrijving wordt geweigerd', () => {
  assert.throws(() => registreerDeclaratie({ ...declaratie, omschrijving: 'lunch' }), DeclaratieFout);
});

// US-103: geen IBAN in de logs, en dezelfde declaratie binnen 24 uur wordt geweigerd.
const UUR = 60 * 60 * 1000;
const start = new Date('2026-12-07T09:00:00Z');
const na = (ms) => ({ nu: new Date(start.getTime() + ms) });

test('US-103: de log bevat geen IBAN, wel personeelsnummer en declaratieId', (t) => {
  const log = t.mock.method(console, 'log', () => {});
  const { declaratieId } = registreerDeclaratie(declaratie);
  const regels = log.mock.calls.map((c) => c.arguments.join(' '));
  assert.ok(regels.length > 0, 'er wordt wel iets gelogd');
  for (const regel of regels) {
    assert.ok(!regel.includes('NL91'), `IBAN-begin in log: ${regel}`);
    assert.ok(!regel.includes('0417164300'), `IBAN-nummer in log: ${regel}`);
    assert.ok(!/iban/i.test(regel), `veld iban in log: ${regel}`);
  }
  assert.ok(regels.some((r) => r.includes('P-123456') && r.includes(declaratieId)));
});

test('US-103: dezelfde declaratie direct opnieuw wordt geweigerd', () => {
  registreerDeclaratie(declaratie, na(0));
  assert.throws(() => registreerDeclaratie(declaratie, na(1000)), (err) => {
    assert.ok(err instanceof DubbeleDeclaratieFout);
    assert.ok(err instanceof DeclaratieFout);
    assert.equal(err.message, 'Deze declaratie is al ingediend');
    return true;
  });
});

test('US-103: 23:59:59 later is nog dubbel, precies 24 uur later niet', () => {
  registreerDeclaratie(declaratie, na(0));
  assert.throws(() => registreerDeclaratie(declaratie, na(24 * UUR - 1000)), DubbeleDeclaratieFout);
  assert.equal(registreerDeclaratie(declaratie, na(24 * UUR)).status, 'ingediend');
});

test('US-103: ander bedrag, andere omschrijving of andere medewerker is geen dubbele declaratie', () => {
  registreerDeclaratie(declaratie, na(0));
  assert.doesNotThrow(() => registreerDeclaratie({ ...declaratie, bedrag: 27.51 }, na(1)));
  assert.doesNotThrow(() => registreerDeclaratie({ ...declaratie, omschrijving: 'Lunch met klant na de training in Zwolle.' }, na(2)));
  assert.doesNotThrow(() => registreerDeclaratie({ ...declaratie, personeelsnummer: 'P-654321' }, na(3)));
});

test('US-103: spaties rond de omschrijving maken een declaratie niet anders', () => {
  registreerDeclaratie(declaratie, na(0));
  assert.throws(() => registreerDeclaratie({ ...declaratie, omschrijving: `  ${declaratie.omschrijving} ` }, na(1)), DubbeleDeclaratieFout);
});

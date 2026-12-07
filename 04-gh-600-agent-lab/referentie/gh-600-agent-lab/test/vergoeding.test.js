import { test } from 'node:test';
import assert from 'node:assert/strict';
import { berekenVergoeding, vergoedeKilometers, parseBedrag, VergoedingFout } from '../src/vergoeding/bereken.js';

test('maaltijd onder het maximum wordt volledig vergoed', () => {
  const { uitTeKeren } = berekenVergoeding({ categorie: 'maaltijd', bedrag: 18.5 });
  assert.equal(uitTeKeren, 18.5);
});

test('nul kilometer geeft geen vergoeding', () => {
  assert.equal(vergoedeKilometers(0), 0);
});

test('maximaal 150 kilometer per declaratie', () => {
  assert.equal(vergoedeKilometers(200), 150);
});

// BUG-101: elke gereden kilometer telt mee, tot het maximum van 150 km per declaratie.
for (const [gereden, vergoed] of [[1, 1], [10, 10], [149, 149], [150, 150], [151, 150]]) {
  test(`BUG-101: ${gereden} km geeft ${vergoed} vergoede kilometers`, () => {
    assert.equal(vergoedeKilometers(gereden), vergoed);
  });
}

test('BUG-101: 10 km wordt vergoed als € 2,30', () => {
  const { uitTeKeren, opbouw } = berekenVergoeding({ categorie: 'kilometers', kilometers: 10 });
  assert.equal(uitTeKeren, 2.3);
  assert.equal(opbouw.vergoedeKilometers, 10);
});

test('bedrag met een komma wordt goed gelezen', () => {
  assert.equal(parseBedrag('12,50'), 12.5);
});

test('euroteken en spaties worden genegeerd', () => {
  assert.equal(parseBedrag(' € 7,95'), 7.95);
});

test('maaltijd boven het maximum wordt afgetopt, ov niet', () => {
  const maaltijd = berekenVergoeding({ categorie: 'maaltijd', bedrag: 45 });
  assert.equal(maaltijd.uitTeKeren, 30);
  assert.equal(maaltijd.opbouw.afgetopt, true);
  assert.equal(berekenVergoeding({ categorie: 'ov', bedrag: 45 }).uitTeKeren, 45);
});

test('onbekende categorie wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'cadeau', bedrag: 20 }), VergoedingFout);
});

test('bedrag van nul wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'hotel', bedrag: '0,00' }), VergoedingFout);
});

// US-102: goedkeuringsniveau op het uit te keren bedrag, na het maximum per categorie.
for (const [omschrijving, declaratie, niveau] of [
  ['precies € 250,00', { categorie: 'ov', bedrag: 250 }, 'teamleider'],
  ['€ 250,01', { categorie: 'ov', bedrag: 250.01 }, 'manager'],
  ['hotelnota € 300, afgetopt tot € 250', { categorie: 'hotel', bedrag: 300 }, 'teamleider'],
  ['opleiding € 1.000', { categorie: 'opleiding', bedrag: 1000 }, 'manager'],
  ['200 km, afgetopt tot 150 km', { categorie: 'kilometers', kilometers: 200 }, 'teamleider'],
  ['tekstinvoer "250,01"', { categorie: 'ov', bedrag: '250,01' }, 'manager'],
]) {
  test(`US-102: ${omschrijving} geeft goedkeuring door ${niveau}`, () => {
    assert.equal(berekenVergoeding(declaratie).opbouw.goedkeuring, niveau);
  });
}

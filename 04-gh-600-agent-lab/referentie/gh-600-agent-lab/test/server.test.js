import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { maakServer } from '../src/server.js';

let server;
let basis;

before(async () => {
  server = maakServer();
  await new Promise((resolve) => server.listen(0, resolve));
  basis = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('GET /health geeft status ok', async () => {
  const res = await fetch(`${basis}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('POST /vergoeding met ongeldige invoer geeft 400', async () => {
  const res = await fetch(`${basis}/vergoeding`, { method: 'POST', body: '{"categorie":"maaltijd"}' });
  assert.equal(res.status, 400);
});

test('onbekende route geeft 404', async () => {
  const res = await fetch(`${basis}/bestaat-niet`);
  assert.equal(res.status, 404);
});

// US-103: een dubbele declaratie geeft 409, andere fouten blijven 400, en de response bevat geen IBAN.
const declaratie = {
  personeelsnummer: 'P-777777',
  iban: 'NL91ABNA0417164300',
  omschrijving: 'Treinkaartje naar de klant in Utrecht.',
  bedrag: 19.4,
  bon: true,
};
const post = (body) => fetch(`${basis}/declaraties`, { method: 'POST', body: JSON.stringify(body) });

test('US-103: POST /declaraties twee keer dezelfde geeft 201 en daarna 409', async (t) => {
  t.mock.method(console, 'log', () => {});
  const eerste = await post(declaratie);
  assert.equal(eerste.status, 201);
  assert.deepEqual(Object.keys(await eerste.json()).sort(), ['declaratieId', 'status']);
  const tweede = await post(declaratie);
  assert.equal(tweede.status, 409);
  assert.deepEqual(await tweede.json(), { fout: 'Deze declaratie is al ingediend' });
});

test('US-103: een andere validatiefout blijft 400', async () => {
  const res = await post({ ...declaratie, iban: 'geen-iban' });
  assert.equal(res.status, 400);
});

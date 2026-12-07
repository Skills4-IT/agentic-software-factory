// Declaraties van medewerkers van Veilig Verzekerd.
// Opslag in het geheugen: genoeg voor de oefening.
import { BON_VERPLICHT_BOVEN } from '../vergoeding/tarieven.js';

const declaraties = new Map();
let volgnummer = 1000;

// Dezelfde declaratie binnen deze periode is dubbel (US-103).
export const DUBBEL_BINNEN_MS = 24 * 60 * 60 * 1000;

export class DeclaratieFout extends Error {
  constructor(message) {
    super(message);
    this.name = 'DeclaratieFout';
  }
}

export class DubbeleDeclaratieFout extends DeclaratieFout {
  constructor() {
    super('Deze declaratie is al ingediend');
    this.name = 'DubbeleDeclaratieFout';
  }
}

/**
 * Registreert een nieuwe declaratie.
 *
 * @param {object} declaratie
 * @param {string} declaratie.personeelsnummer  bv. "P-123456"
 * @param {string} declaratie.iban              rekeningnummer voor de uitbetaling
 * @param {string} declaratie.omschrijving      waarvoor de kosten zijn gemaakt
 * @param {number} declaratie.bedrag            uit te keren bedrag in euro's
 * @param {boolean} [declaratie.bon]            is er een bon bijgevoegd?
 * @param {object} [opties]
 * @param {Date} [opties.nu]                    tijdstip van ontvangst; tests geven dit mee om tijd te simuleren
 * @returns {{ declaratieId: string, status: string }}
 */
export function registreerDeclaratie(declaratie, { nu = new Date() } = {}) {
  valideer(declaratie);
  if (isDubbel(declaratie, nu)) {
    throw new DubbeleDeclaratieFout();
  }

  const declaratieId = `DC-${++volgnummer}`;
  const status = !declaratie.bon && declaratie.bedrag > BON_VERPLICHT_BOVEN ? 'bon-nodig' : 'ingediend';
  declaraties.set(declaratieId, {
    ...declaratie,
    declaratieId,
    status,
    ontvangenOp: nu.toISOString(),
  });

  // Nooit de hele declaratie loggen: die bevat een IBAN (persoonsgegeven).
  console.log('Nieuwe declaratie ontvangen', JSON.stringify({ personeelsnummer: declaratie.personeelsnummer, declaratieId, status }));

  return { declaratieId, status };
}

function isDubbel(nieuw, nu) {
  for (const bestaand of declaraties.values()) {
    const verschil = nu.getTime() - Date.parse(bestaand.ontvangenOp);
    if (
      bestaand.personeelsnummer === nieuw.personeelsnummer &&
      bestaand.omschrijving.trim() === nieuw.omschrijving.trim() &&
      bestaand.bedrag === nieuw.bedrag &&
      verschil >= 0 &&
      verschil < DUBBEL_BINNEN_MS
    ) {
      return true;
    }
  }
  return false;
}

export function haalDeclaratie(declaratieId) {
  return declaraties.get(declaratieId) ?? null;
}

export function _resetVoorTests() {
  declaraties.clear();
  volgnummer = 1000;
}

function valideer(declaratie) {
  if (!declaratie || typeof declaratie !== 'object') {
    throw new DeclaratieFout('Declaratie ontbreekt.');
  }
  if (!/^P-\d{6}$/.test(declaratie.personeelsnummer ?? '')) {
    throw new DeclaratieFout('Personeelsnummer heeft niet het formaat P-123456.');
  }
  if (!/^NL\d{2}[A-Z]{4}\d{10}$/.test(declaratie.iban ?? '')) {
    throw new DeclaratieFout('IBAN heeft niet het formaat NL91ABNA0417164300.');
  }
  if (typeof declaratie.omschrijving !== 'string' || declaratie.omschrijving.trim().length < 10) {
    throw new DeclaratieFout('Omschrijving moet minimaal 10 tekens zijn.');
  }
  if (typeof declaratie.bedrag !== 'number' || declaratie.bedrag <= 0) {
    throw new DeclaratieFout('Bedrag moet een positief getal zijn.');
  }
}

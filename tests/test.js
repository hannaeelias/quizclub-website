import {
  getTot,
  medaille,
  winnaar,
  aantalGeslaagden,
  gemiddelde
} from '../stats.js';

function check(naam, gekregen, verwacht) {
  if (Object.is(gekregen, verwacht)) {
    console.log('OK ' + naam);
  } else {
    console.log('FOUT ' + naam + ': verwacht ' + JSON.stringify(verwacht) +
      ', kreeg ' + JSON.stringify(gekregen));
    process.exitCode = 1;
  }
}

check('totaal is de som van beide rondes', getTot({ r1: 12, r2: 8 }), 20);
check('gemiste ronde telt als 0', getTot({ r1: 18, r2: 0 }), 18);

check('goud vanaf 35', medaille(35), 'goud');
check('zilver vanaf 30', medaille(30), 'zilver');
check('brons vanaf 25', medaille(25), 'brons');
check('geen medaille onder 25', medaille(24), '');

check(
  'winnaar bij gelijk totaal heeft hoogste score in ronde 2',
  winnaar([
    { naam: 'A', r1: 20, r2: 10 },
    { naam: 'B', r1: 15, r2: 15 }
  ]).naam,
  'B'
);
check(
  'eerste speler wint als totaal en ronde 2 gelijk zijn',
  winnaar([
    { naam: 'A', r1: 18, r2: 12 },
    { naam: 'B', r1: 18, r2: 12 }
  ]).naam,
  'A'
);

check(
  'aantal geslaagden telt totalen vanaf 20',
  aantalGeslaagden([
    { r1: 10, r2: 10 },
    { r1: 19, r2: 0 },
    { r1: 15, r2: 10 }
  ]),
  2
);
check(
  'gemiddelde van drie spelers',
  gemiddelde([
    { r1: 12, r2: 8 },
    { r1: 15, r2: 15 },
    { r1: 6, r2: 4 }
  ]),
  20
);

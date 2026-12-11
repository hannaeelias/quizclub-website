export function getTot(p) {
  return p.r1 + p.r2;
}

export function medaille(t) {
  if (t >= 35) {
    return 'goud';
  } else if (t >= 30) {
    return 'zilver';
  } else if (t >= 25) {
    return 'brons';
  }
  return '';
}

export function winnaar(lijst) {
  let w = lijst[0];
  for (let i = 0; i < lijst.length; i++) {
    let x = getTot(lijst[i]);
    if (x > getTot(w) || (x === getTot(w) && lijst[i].r2 > w.r2)) {
      w = lijst[i];
    }
  }
  return w;
}

export function aantalGeslaagden(lijst) {
  let geslaagd = 0;
  for (let i = 0; i < lijst.length; i++) {
    let t = getTot(lijst[i]);
    if (t >= 20) geslaagd++;
  }
  return geslaagd;
}

export function gemiddelde(lijst) {
  let s = 0;
  for (let i = 0; i < lijst.length; i++) {
    s = s + lijst[i].r1 + lijst[i].r2;
  }
  return s / lijst.length;
}

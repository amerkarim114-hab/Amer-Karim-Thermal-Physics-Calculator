const T = require('./lib.js');
const a = require('assert');
const close = (x, y, e) => a.ok(Math.abs(x - y) < (e || 1e-9), x + ' != ' + y);

// sensible heat
close(T.heat(2, 4200, 10), 84000);
close(T.heat(0.5, 900, -20), -9000);
close(T.heat(1, 4186, 100), 418600);

// mixtures: equal masses of water and aluminium
close(T.mixture(1, 4200, 20, 1, 4200, 80), 50);
const tf = T.mixture(2, 4200, 10, 1, 900, 100);
a.ok(tf > 10 && tf < 100);
close(T.mixture(2, 4200, 10, 1, 900, 100), (2 * 4200 * 10 + 1 * 900 * 100) / (2 * 4200 + 900));

// latent heat
close(T.latent(0.5, 334000), 167000);
close(T.latent(2, 2260000), 4520000);

// expansion
close(T.linearExpansion(1, 12e-6, 50), 6e-4);
close(T.areaExpansion(1, 12e-6, 50), 1.2e-3);
close(T.volumeExpansion(1, 12e-6, 50), 1.8e-3);

// temperature scales
close(T.celsiusToKelvin(0), 273.15);
close(T.kelvinToCelsius(273.15), 0);
close(T.kelvinToCelsius(T.celsiusToKelvin(37)), 37);

// ideal gas: one mole at 273.15 K in 0.022414 m3 is one atmosphere
close(T.idealGasPressure(1, 273.15, 0.022414), 101325, 5);
close(T.gasMoles(44, 44), 1);
close(T.gasMoles(36, 18), 2);

// gas laws
close(T.boyle(2, 1, 0.5), 4);
close(T.charles(1, 300, 600), 2);
close(T.combinedGas(1, 1, 300, 600, 1), 2);
close(T.combinedGas(2, 3, 300, 300, 1), 6);

// efficiency
close(T.efficiency(250, 1000), 0.25);
a.throws(() => T.efficiency(1200, 1000));

// validation
a.throws(() => T.heat(0, 4200, 10));
a.throws(() => T.heat(1, 0, 10));
a.throws(() => T.idealGasPressure(1, 0, 1));
a.throws(() => T.charles(1, -5, 300));
a.throws(() => T.kelvinToCelsius(-1));
a.throws(() => T.mixture(0, 4200, 10, 1, 900, 100));

// random: energy balance, the gas law identity, and expansion ratios
let seed = 11;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let i = 0; i < 500; i++) {
  const m = 0.1 + rnd() * 5, c = 100 + rnd() * 4000, dT = (rnd() - 0.5) * 200;
  close(T.heat(m, c, dT), m * c * dT, 1e-9);
  // mixing conserves the weighted mean temperature
  const m1 = 0.1 + rnd() * 3, c1 = 400 + rnd() * 3800, t1 = rnd() * 100;
  const m2 = 0.1 + rnd() * 3, c2 = 400 + rnd() * 3800, t2 = rnd() * 100;
  const tm = T.mixture(m1, c1, t1, m2, c2, t2);
  close((m1 * c1 + m2 * c2) * tm, m1 * c1 * t1 + m2 * c2 * t2, 1e-9);
  a.ok(tm >= Math.min(t1, t2) - 1e-9 && tm <= Math.max(t1, t2) + 1e-9);
  // pV = nRT round trip
  const n = 0.01 + rnd(), TK = 200 + rnd() * 400, V = 0.001 + rnd();
  close(T.idealGasPressure(n, TK, V) * V, n * T.R * TK, 1e-9);
  // Boyle: p1 V1 = p2 V2
  const p1 = 0.5 + rnd() * 5, V1 = 0.1 + rnd(), V2 = 0.1 + rnd();
  close(T.boyle(p1, V1, V2) * V2, p1 * V1, 1e-9);
  // expansion: area is twice and volume three times the linear change for the same base
  const L = 0.1 + rnd() * 10, al = 1e-6 + rnd() * 3e-5, d = (rnd() - 0.5) * 120;
  close(T.areaExpansion(L, al, d), 2 * T.linearExpansion(L, al, d), 1e-9);
  close(T.volumeExpansion(L, al, d), 3 * T.linearExpansion(L, al, d), 1e-9);
  // efficiency stays inside [0,1]
  const input = 100 + rnd() * 900, useful = rnd() * input;
  const eff = T.efficiency(useful, input);
  a.ok(eff >= 0 && eff <= 1);
}
console.log('thermal tests passed (500 random cases)');

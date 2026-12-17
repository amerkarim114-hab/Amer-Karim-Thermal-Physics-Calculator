<!-- ak-author -->
<p align="center">
  <a href="https://eng-amer-karim.vercel.app"><img src="author.png" width="88" height="88" alt="Eng. Amer Karim"></a><br>
  <a href="https://eng-amer-karim.vercel.app"><b>Eng. Amer Karim</b> — Senior 2027 · One Day or Day One</a>
</p>

---

# Amer Karim Thermal Physics Calculator

Thermal physics for secondary-school students: specific heat, mixtures, latent heat, thermal expansion, the gas laws and efficiency.

## What it does

- **Sensible heat:** `Q = m c ΔT` in joules and kilojoules, with the common specific heats listed (water 4200, aluminium 900, iron 450, copper 390 J/kg·K).
- **Mixtures:** the final temperature when two bodies at different temperatures are mixed, plus the heat each one gains or loses, so the balance `q1 + q2 = 0` is visible.
- **Latent heat and expansion:** `Q = m L`, the linear expansion `ΔL = L0 α ΔT`, and the area and volume expansions (twice and three times the linear change).
- **Gas laws:** `pV = nRT` in pascals, Boyle's law, Charles's law, the combined gas law, and the Celsius to kelvin conversion with a warning that the gas laws need kelvin.
- **Efficiency:** useful energy over input energy, with the energy lost.

## Files

| File | Purpose |
|---|---|
| `index.html` | the page (Arabic, right to left) |
| `lib.js` | the physics: heat, mixtures, expansion, gas laws, efficiency |
| `test.js` | Node tests: known values plus 500 random cases |

## Tests

```
node test.js
```

Checks 2 kg of water warmed by 10 K, mixing equal masses, the latent heat of melting ice, the expansion of a 1 m steel bar over 50 K, the freezing and boiling points on the kelvin scale, one mole of gas at 273.15 K in 22.414 L giving one atmosphere, Boyle and Charles, the combined gas law and the efficiency bounds. Then 500 random cases check that mixing conserves the weighted mean temperature and stays between the two starting temperatures, that `pV = nRT` holds both ways, that Boyle's law keeps `pV` constant, that the area and volume expansions stay twice and three times the linear one, and that efficiency stays inside 0 to 1.

## Live

https://amerkarim114-hab.github.io/Amer-Karim-Thermal-Physics-Calculator/

## Author

Amer Karim. Unofficial student tool.

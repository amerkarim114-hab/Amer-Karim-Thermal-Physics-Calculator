// Amer Karim Thermal Physics Calculator (no DOM, SI)
(function (root) {
  'use strict';
  var R = 8.314462618; // J/(mol K)

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function pos(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function nonneg(v, name) {
    var n = real(v, name);
    if (n < 0) throw new Error('القيمة ' + name + ' لازم تكون موجبة أو صفر');
    return n;
  }

  function heat(mass, specificHeat, dTemp) {
    return pos(mass, 'الكتلة') * pos(specificHeat, 'الحرارة النوعية') * real(dTemp, 'فرق الحرارة');
  }

  // Final temperature when two bodies at different temperatures are mixed (no loss)
  function mixture(m1, c1, t1, m2, c2, t2) {
    m1 = pos(m1, 'm1'); c1 = pos(c1, 'c1'); m2 = pos(m2, 'm2'); c2 = pos(c2, 'c2');
    t1 = real(t1, 'T1'); t2 = real(t2, 'T2');
    return (m1 * c1 * t1 + m2 * c2 * t2) / (m1 * c1 + m2 * c2);
  }

  function latent(mass, latentHeat) { return pos(mass, 'الكتلة') * pos(latentHeat, 'الحرارة الكامنة'); }

  function linearExpansion(length0, alpha, dTemp) {
    return pos(length0, 'الطول الابتدائي') * pos(alpha, 'معامل التمدد') * real(dTemp, 'فرق الحرارة');
  }
  function areaExpansion(area0, alpha, dTemp) {
    return pos(area0, 'المساحة الابتدائية') * 2 * pos(alpha, 'معامل التمدد') * real(dTemp, 'فرق الحرارة');
  }
  function volumeExpansion(volume0, alpha, dTemp) {
    return pos(volume0, 'الحجم الابتدائي') * 3 * pos(alpha, 'معامل التمدد') * real(dTemp, 'فرق الحرارة');
  }

  function celsiusToKelvin(t) { return real(t, 'الحرارة') + 273.15; }
  function kelvinToCelsius(t) {
    var k = real(t, 'الحرارة');
    if (k < 0) throw new Error('الحرارة المطلقة لا تكون سالبة');
    return k - 273.15;
  }

  function idealGasPressure(moles, tempK, volume) {
    moles = pos(moles, 'عدد المولات'); volume = pos(volume, 'الحجم');
    var T = real(tempK, 'الحرارة');
    if (T <= 0) throw new Error('الحرارة المطلقة لازم تكون أكبر من صفر');
    return moles * R * T / volume;
  }
  function gasMoles(mass, molarMass) { return pos(mass, 'الكتلة') / pos(molarMass, 'الكتلة المولية'); }

  function boyle(p1, v1, v2) { return pos(p1, 'p1') * pos(v1, 'V1') / pos(v2, 'V2'); }
  function charles(v1, t1, t2) {
    if (real(t1, 'T1') <= 0 || real(t2, 'T2') <= 0) throw new Error('الحرارة المطلقة لازم تكون أكبر من صفر');
    return pos(v1, 'V1') * real(t2, 'T2') / real(t1, 'T1');
  }
  function combinedGas(p1, v1, t1, t2, p2) {
    if (real(t1, 'T1') <= 0 || real(t2, 'T2') <= 0) throw new Error('الحرارة المطلقة لازم تكون أكبر من صفر');
    return pos(p1, 'p1') * pos(v1, 'V1') * real(t2, 'T2') / (real(t1, 'T1') * pos(p2, 'p2'));
  }

  function efficiency(useful, input) {
    input = pos(input, 'الطاقة الداخلة');
    var u = nonneg(useful, 'الطاقة المفيدة');
    if (u > input) throw new Error('الطاقة المفيدة أكبر من الداخلة، راجع القيم');
    return u / input;
  }

  var api = {
    R: R, heat: heat, mixture: mixture, latent: latent, linearExpansion: linearExpansion,
    areaExpansion: areaExpansion, volumeExpansion: volumeExpansion,
    celsiusToKelvin: celsiusToKelvin, kelvinToCelsius: kelvinToCelsius,
    idealGasPressure: idealGasPressure, gasMoles: gasMoles,
    boyle: boyle, charles: charles, combinedGas: combinedGas, efficiency: efficiency
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ThermCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

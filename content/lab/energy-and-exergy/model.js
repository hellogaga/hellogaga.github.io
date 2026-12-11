const kelvinOffset = 273.15;

export function exergyFraction(ambient, temperature) {
  if (![ambient, temperature].every(Number.isFinite) || ambient <= -kelvinOffset) {
    throw new RangeError('Enter finite temperatures above absolute zero.');
  }
  if (temperature < ambient) {
    throw new RangeError('Heat supply temperature must be at least as high as ambient temperature.');
  }
  return 1 - (ambient + kelvinOffset) / (temperature + kelvinOffset);
}

export function calculate({ energy, ambient, temperature }) {
  if (!Number.isFinite(energy) || energy <= 0) {
    throw new RangeError('Enter an energy quantity greater than zero.');
  }
  const fraction = exergyFraction(ambient, temperature);
  const thermalExergy = energy * fraction;
  return {
    energy, ambient, temperature,
    ambientKelvin: ambient + kelvinOffset,
    temperatureKelvin: temperature + kelvinOffset,
    electricalExergy: energy,
    thermalExergy,
    thermalAnergy: energy - thermalExergy,
    thermalExergyPercent: 100 * fraction
  };
}

export function describe({ ambient, temperature, thermalExergyPercent }) {
  if (temperature === ambient) {
    return 'At ambient temperature the heat has no work potential relative to that environment. The electricity retains its full work potential.';
  }
  return `At ${temperature} °C with a ${ambient} °C environment, ${thermalExergyPercent.toFixed(1)}% of the heat could ideally become work. The heat may still be useful for heating when it can meet the end-use temperature.`;
}

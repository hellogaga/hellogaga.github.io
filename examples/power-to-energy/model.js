export function calculate({ power, duration }) {
  return { duration, energy: power * duration };
}

export function describe({ energy }) {
  return `Energy used: ${energy.toFixed(1)} kWh`;
}

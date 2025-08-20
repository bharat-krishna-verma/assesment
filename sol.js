const fs = require('fs');
const data = JSON.parse(fs.readFileSync('test2.json', 'utf-8'));
function convertToBigInt(baseStr, valueStr) {
  const base = parseInt(baseStr, 10);
  const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
  valueStr = valueStr.toLowerCase();
  let result = BigInt(0);
  const baseBig = BigInt(base);

  for (const char of valueStr) {
    const digitValue = BigInt(digits.indexOf(char));
    if (digitValue < BigInt(0) || digitValue >= baseBig) {
      throw new Error(`Invalid character ${char} for base ${base}`);
    }
    result = result * baseBig + digitValue;
  }
  return result;
}
const points = [];
for (const key in data) {
  if (key !== 'keys' && !isNaN(parseInt(key))) {
    const x = BigInt(key);
    const obj = data[key];
    const y = convertToBigInt(obj.base, obj.value);
    points.push({ x, y });
  }
}
points.sort((a, b) => (a.x < b.x ? -1 : 1));
function lagrangeInterpolation(points, x) {
  let result = BigInt(0);
  const n = points.length;

  for (let i = 0; i < n; i++) {
    let term = points[i].y;
    for (let j = 0; j < n; j++) {
      if (j !== i) {
        const numerator = x - points[j].x;
        const denominator = points[i].x - points[j].x;
        const frac = Number(numerator) / Number(denominator);
        term = BigInt(Math.round(Number(term) * frac));
      }
    }
    result += term;
  }
  return result;
}
const secret_c = lagrangeInterpolation(points, BigInt(0));

// console.log("Decoded points (x, y):");
// points.forEach(p => {
//   console.log(`x: ${p.x.toString()}, y: ${p.y.toString()}`);
// });
console.log("Secret constant term c =", secret_c.toString());

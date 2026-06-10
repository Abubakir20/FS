const array = [1, 2, 2, 3, 3, 3];

const count = {};

array.forEach(item => count[item] = (count[item] || 0) + 1);

console.log(Object.entries(count).sort((a, b) => b[1] - a[1])[0][0]);
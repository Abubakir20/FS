const set1 = new Set([1, 2, 3]);
const set2 = new Set([3, 4, 5]);

console.log(new Set([...set1, ...set2]));
console.log(new Set([...set1].filter(item => set2.has(item))));
console.log(new Set([...set1].filter(item => !set2.has(item))));
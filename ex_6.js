const map1 = new Map([["a", 1], ["b", 2]]);
const map2 = new Map([["b", 3], ["c", 4]]);

console.log([...map1.keys()].filter(item => map2.has(item)));
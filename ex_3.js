const text = "hello";

const map = new Map();

for (const item of text) map.set(item, (map.get(item) || 0) + 1);

console.log(map);
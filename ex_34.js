const text = "js js html css js";

const map = new Map();

text.split(" ").forEach(item => map.set(item, (map.get(item) || 0) + 1));

console.log(map);
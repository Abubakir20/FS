const obj1 = {};
const obj2 = {};

const set = new WeakSet();

set.add(obj1);

console.log(set.has(obj1));
console.log(set.has(obj2));
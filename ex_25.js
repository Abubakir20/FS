const product1 = { name: "Phone" };
const product2 = { name: "Laptop" };

const set = new WeakSet();

set.add(product1);

console.log(set.has(product1));
console.log(set.has(product2));
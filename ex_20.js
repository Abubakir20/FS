const product1 = { name: "Phone" };
const product2 = { name: "Laptop" };

const map = new WeakMap();

map.set(product1, 10);
map.set(product2, 25);

console.log(map.get(product1));
console.log(map.get(product2));
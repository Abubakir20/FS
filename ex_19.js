const emp1 = { name: "John" };
const emp2 = { name: "Mike" };

const map = new WeakMap();

map.set(emp1, "EMP001");
map.set(emp2, "EMP002");

console.log(map.get(emp1));
console.log(map.get(emp2));
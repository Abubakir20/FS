const user1 = { name: "Ali" };
const user2 = { name: "Vali" };

const map = new WeakMap();

map.set(user1, "2026-06-01");
map.set(user2, "2026-06-10");

console.log(map.get(user1));
console.log(map.get(user2));
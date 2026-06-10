const user1 = { name: "Ali" };
const user2 = { name: "Vali" };

const map = new WeakMap();

map.set(user1, 10);
map.set(user2, 20);

console.log(map.get(user1) > map.get(user2) ? user1 : user2);
const user1 = { name: "Ali" };
const user2 = { name: "Vali" };

const map = new WeakMap();

map.set(user1, 4.5);
map.set(user2, 5);

console.log(map.get(user1) > map.get(user2) ? user1 : user2);
const user1 = { name: "Ali" };
const user2 = { name: "Vali" };

const set = new WeakSet();

set.add(user1);

console.log(set.has(user1));
console.log(set.has(user2));
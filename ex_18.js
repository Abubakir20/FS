const book1 = { name: "JS" };
const book2 = { name: "Python" };

const map = new WeakMap();

map.set(book1, true);
map.set(book2, false);

console.log(map.get(book1));
console.log(map.get(book2));
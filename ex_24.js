const doc1 = { id: 1 };
const doc2 = { id: 2 };

const set = new WeakSet();

set.add(doc1);

console.log(set.has(doc1));
console.log(set.has(doc2));
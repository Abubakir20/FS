const array = [{ name: "Ali", score: 90, age: 20 }];

const [{ name, ...rest }] = array;

console.log(name);
console.log(rest);
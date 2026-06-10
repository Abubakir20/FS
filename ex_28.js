const obj = { user: { name: "Ali", address: { city: "Tashkent" } } };

const { user: { address: { city } } } = obj;

console.log(city);
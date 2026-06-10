const array = [{ name: "Phone", price: 500 }];

console.log(array.map(({ name, ...rest }) => rest));
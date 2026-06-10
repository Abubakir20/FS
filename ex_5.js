const array = [{login: "ali", age: 20}, {login: "vali", age: 25}];

console.log(new Map(array.map(item => [item.login, item.age])));
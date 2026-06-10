const array = [2, 3, 4];

console.log(new Map(array.map(item => [item, item ** 2])));
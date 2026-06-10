const array1 = [1, 2, 3, 4];
const array2 = [3, 4, 5];

console.log(array1.filter(item => new Set(array2).has(item)));
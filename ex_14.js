const array1 = [1, 2, 3];
const array2 = [3, 2, 1];

console.log([...new Set(array1)].every(item => array2.includes(item)));
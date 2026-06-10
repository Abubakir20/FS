function sum(...array) {
    return array.reduce((acc, item) => acc += item);
}

console.log(sum(1, 2, 3, 4));
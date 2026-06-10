const map = new Map([["Phone", 500], ["Pen", 20], ["Book", 120]]);

console.log([...map].filter(item => item[1] > 100));
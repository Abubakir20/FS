const map = new Map([["Ali", 90], ["Vali", 95], ["Sami", 80]]);

console.log([...map].sort((a, b) => b[1] - a[1])[0]);
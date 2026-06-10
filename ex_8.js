const map = new Map([["Ali", "111"], ["Vali", "222"]]);

console.log([...map].find(item => item[1] === "222")[0]);
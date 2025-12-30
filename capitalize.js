// function sum(a, b) {
//     return a + b;
// }
// module.exports = sum;

function capitalize(string) {
    let char = string.slice(0, 1);
    let rest = string.slice(1);
    char = char.toUpperCase();
    
    let result = char.concat(rest);

    return result;
}

// console.log(reverseString('apple'));
module.exports = capitalize;
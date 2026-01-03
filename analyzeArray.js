function sortingArr(arr) {
    let right = [];
    let result = [];

    if(arr.length <= 1) {
        return arr;
    } else {
        if(arr.length % 2 === 0) {
            right = arr.splice((arr.length/2));
        } else if (arr.length % 2 !== 0) {
            right = arr.splice(Math.round((arr.length/2)));
        }
    }

    let leftArr = sortingArr(arr);
    let rightArr = sortingArr(right);

    while(leftArr.length > 0 && rightArr.length > 0) {
        if(leftArr[0] <= rightArr[0]) {
            result.push(leftArr.shift());
        } else {
            result.push(rightArr.shift());
        }
    }

    return result.concat(leftArr, rightArr);
}

function analyzeArray(arr) {
    let sortedArr = [];
    let obj = {};
    let result = 0;

    sortedArr= sortingArr(arr);
    
    sortedArr.forEach(element => {
        result += element;
    });

    obj.average = result/sortedArr.length;
    obj.min = sortedArr[0];
    obj.max = sortedArr[sortedArr.length-1];
    obj.length = sortedArr.length;



    return obj;
}

// const test = sortingArr([1, 8, 3, 4, 2, 6]);
// console.log(test);
// const object = analyzeArray([1, 8, 3, 4, 2, 6]);
// console.log(object);

module.exports = analyzeArray;
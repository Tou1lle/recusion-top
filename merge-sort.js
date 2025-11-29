function mergeSort(arr) {
  if (arr.length === 1 || arr.length === 0) {
    return arr;
  }

  const leftHalf = arr.slice(0, Math.floor(arr.length / 2));
  const rightHalf = arr.slice(Math.floor(arr.length / 2));

  const leftArr = mergeSort(leftHalf);
  const rightArr = mergeSort(rightHalf);

  const sortedArr = [];
  let emptied = false;

  while (!emptied) {
    const smaller =
      leftArr[0] < rightArr[0] ? leftArr.shift() : rightArr.shift();
    sortedArr.push(smaller);

    if (leftArr.length === 0 || rightArr.length === 0) {
      emptied = true;
      leftArr.length === 0
        ? sortedArr.push(...rightArr)
        : sortedArr.push(...leftArr);
    }
  }

  return sortedArr;
}

console.log("Empty Array:");
console.log(mergeSort([]));
console.log("1 item Array:");
console.log(mergeSort([1]));
console.log("---------------");
console.log(mergeSort([4, 2, 10, 5, 20, 22, 40]));
console.log(mergeSort([20, 2, 10, 1, 222, 32, 2, 1321, 2, 1]));

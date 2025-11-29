function fibsIter(n) {
  const fibSequence = [];

  for (let i = 0; i <= n; i++) {
    if (i === 0 || i === 1) {
      fibSequence.push(i);
    } else {
      fibSequence.push(fibSequence[i-1] + fibSequence[i-2]);
    }
  }

  return fibSequence;
}

function fibsReq(n) {
  if (n <= 1) {
    return [0, 1];
  }

  const before = fibsReq(n-1);
  const currentFib = before[n-2] + before[n-1];
  before.push(currentFib);
  
  console.log(n);
  console.log(before);
  console.log(currentFib);
  console.log("---------");

  return before;
}

// Testing out
console.log(fibsIter(8));
console.log(fibsReq(8));
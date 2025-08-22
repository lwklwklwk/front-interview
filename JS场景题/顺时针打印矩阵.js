function f(array) {
  let xS = 0;
  let xE = arr[0].length - 1;
  let yE = arr.length - 1;
  let yS = 0;

  while (true) {
    for (let i = xS; i <= xE; i++) {
      console.log(arr[yS][i]);
    }
    yS++;
    if (yS > yE) {
      break;
    }

    for (let i = yS; i <= yE; i++) {
      console.log(arr[i][xE]);
    }
    xE--;
    if (xS > xE) {
      break;
    }

    for (let i = xE; i >= xS; i--) {
      console.log(arr[yE][i]);
    }
    yE--;
    if (yS > yE) {
      break;
    }

    for (let i = yE; i >= yS; i--) {
      console.log(arr[i][xS]);
    }
    xS++;
    if (xS > xE) {
      break;
    }
  }
}

const arr = [
  [1, 2, 3, 4],
  [12, 13, 14, 5],
  [11, 16, 15, 6],
  [10, 9, 8 ,7]
];

f(arr);

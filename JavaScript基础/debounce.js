function debounce(fun, time, isImmediately) {
  let timeFlag = null;
  let isFirstRunning = false;
  function setTimeFlag(...params) {
    return setTimeout(() => {
      if (!isFirstRunning) {
        fun(...params);
      }
      isFirstRunning = false;
      clearTimeout(timeFlag);
    }, time);
  }
  return (...params) => {
    if (timeFlag) {
      clearTimeout(timeFlag);
    } else if (isImmediately) {
      fun(...params);
      isFirstRunning = true;
    }
    timeFlag = setTimeFlag(...params);
  };
}

function buttonClick(params) {
  console.log("click button " + params);
}

const buttonClickDebounce = debounce(buttonClick, 1000, true);
buttonClickDebounce(Date());
buttonClickDebounce(Date());
buttonClickDebounce(Date());
buttonClickDebounce(Date());
buttonClickDebounce(Date());
setTimeout(() => {
  buttonClickDebounce(Date());
}, 1300);

function throttle(fun, time) {
    let timeFlag = null;
    return (...params) => {
        if(!timeFlag) {
            fun(...params)
            timeFlag = setTimeout(() => {
                clearTimeout(timeFlag)
                timeFlag = null
            }, time)
        }
    }
}

function buttonClick(params) {
    console.log("click button " + params)
}
const throttleClick = throttle(buttonClick, 1000)
throttleClick(1)
throttleClick(2)
throttleClick(3)
throttleClick()
throttleClick()
throttleClick()
setTimeout(() => throttleClick(1), 2000)
function myCall(fun, targetThis, ...params) {
    const symbol = Symbol()
    targetThis[symbol] = fun
    return targetThis[symbol](...params)
}

function myApply(fun, targetThis, params) {
    const symbol = Symbol()
    targetThis[symbol] = fun
    return targetThis[symbol](...params)
}

function add(c, d) {
    return this.a + this.b + c + d
}

console.log(myCall(add, { a: 1, b: 2}, 3, 4))
console.log(myApply(add, { a: 1, b: 2}, [3, 4]))

function MyBind(fun, targetThis, ...params) {
    let symbol = Symbol() // 防止属性与target里属性重名
    targetThis[symbol] = fun
    return (...restParams) => targetThis[symbol](...[...params, ...restParams])
}

function add(a, b) {
    return a + b
}

let newAdd = MyBind(add, {}, 1)
console.log(newAdd(2))

function thisAdd(c, d) {
    return this.a + this.b + c + d
}
let newThisAdd = MyBind(thisAdd, { a: 1, b: 2}, 3)
console.log(newThisAdd(4))
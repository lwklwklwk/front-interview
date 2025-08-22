function myNew(constructor, ...params) {

    // 第一步，绑定原型链属性
    // 以前的写法
    // let target = {}
    // target.__proto__ = constructor.prototype

    // 更现代化的写法
    let target = Object.create(constructor.prototype)


    // 第二步，绑定this

    // 用属性方式绑定this
    // target.constructor = constructor
    // let res = target.constructor(...params)
    // delete target.constructor

    // 用apply的形式绑定this
    let res = constructor.apply(target, params)

    // 第三步，返回值判断
    return res !==null && ['object', 'function'].includes(typeof res) ? res : target
}

function A(name, age) {
    this.name = name
    this.age = age
    // return function() {}  假设返回了函数，也是一个合法的this，会作为new的返回值
}

A.prototype.log = function () {
    console.log(this.name, this.age)
}

let mya = myNew(A, "a", 1)
let a = new A("a", 1)
console.log(mya)
console.log(a)
mya.log()
a.log()
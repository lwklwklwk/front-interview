class Subject {
    constructor() {
        this.observerList = new Set()
    }

    add(observer) {
        this.observerList.add(observer)
    }

    remove(observer) {
        this.observerList.delete(observer)
    }

    update(message) {
        this.observerList.forEach(item => {
            item.onUpdate(message)
        })
    }
}

class Observer {
    
    constructor(callback) {
     this.onUpdateCallback = callback
    }
    onUpdate(message) {
        this.onUpdateCallback?.()
        console.log(message)
    }
}
let s = new Subject()

let o1 = new Observer(() => { console.log("o1")})
let o2 = new Observer()

s.add(o1)
s.add(o2)
s.remove(o1)
s.update("hello")

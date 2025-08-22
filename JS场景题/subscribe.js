class Publisher {
    constructor () {
        this.subscriberMap = {}
    }

    subscribe(eventName, callback) {
        if(!this.subscriberMap[eventName]) {
            this.subscriberMap[eventName] = []
        }
        this.subscriberMap[eventName].push(callback)
    }

    publish(eventName, ...params) {
        const target = this.subscriberMap[eventName]
        if(target) {
            target.forEach(item => item(...params))
        }
    }
}
let p = new Publisher()

p.subscribe("click", (btnName) => { console.log(btnName)})
p.publish("click", "确认")
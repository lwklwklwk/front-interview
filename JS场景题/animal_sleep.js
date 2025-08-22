class Animal {
  name = "";
  tasks = [];
  constructor(name) {
    this.name = name;
    this.hello();
    this.init();
  }

  init() {
    Promise.resolve().then(async () => {
      for (let item of this.tasks) {
        await item();
      }
    });
  }

  hello = () => {
    this.tasks.push(() => {
      console.log(this.name);
    });
    return this
  };

  eat = (food) => {
    this.tasks.push(() => {
      console.log(`eat ${food}`);
    });
    return this
  };

  sleep = (time) => {
    this.tasks.push(() => {
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log(`${time}s后醒了`);
          resolve();
        }, time * 1000);
      });
    });
    return this
  };

  beforeAll = (time) => {
    this.tasks.unshift(() => {
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log(`${time}s后开始`);
          resolve();
        }, time * 1000);
      });
    });
    return this
  };
}

let a = new Animal("a");
a.sleep(1).eat("apple").sleep(1).eat("banana").beforeAll(1)

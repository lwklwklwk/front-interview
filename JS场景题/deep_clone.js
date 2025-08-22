function deepClone(target, map = new WeakMap()) {
  if (typeof target !== "object" || target === null) {
    return target;
  }
  if (map.has(target)) {
    return map.get(target);
  }

  const result = Array.isArray(target) ? [] : {}
  map.set(target, result)
  for(let key in target) {
    if(target.hasOwnProperty(key)) {
        result[key] = deepClone(target[key], map)
    }
  }
  
  
  return result;
}

const target = {
  field1: 1,
  field2: undefined,
  field3: {
    child: "child",
  },
  field4: [2, 4, 8],
  empty: null,
  bool: new Boolean(true),
  num: new Number(2),
  str: new String(2),
  func1: () => {
    let t = 0;
    console.log("coder", t++);
  },
  func2: function (a, b) {
    return a + b;
  },
};
target.target = target
//测试代码
const test1 = deepClone(target);
target.field4.push(9);
console.log("test1: ", test1);
// 深拷贝的实现：
// 1. 用JSON.stringfy 和JSON.parse
// 2. 用循环自己实现
// 3. 用js最新的特性： structuredCLone
// 4. 用lodash库

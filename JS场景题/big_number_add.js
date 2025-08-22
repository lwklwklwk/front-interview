function bigNum(a, b) {
    const maxLength = Math.max(a.length, b.length)
    let carry = 0
    let result = ""
    a = a.padStart(maxLength, 0)
    b= b.padStart(maxLength, 0)
    for(let i = maxLength -1; i>=0 ;i--) {
        let nowResult = Number(a[i]) + Number(b[i]) + carry
        result = `${nowResult % 10}${result}`
        if(nowResult >= 10) {
            carry = 1
        }
        else {
            carry = 0
        }
    }
    if(carry === 1) {
        result = `1${result}`
    }
    return result
}

console.log(bigNum("100", "900"))

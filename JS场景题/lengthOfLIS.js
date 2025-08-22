function lengthOfLIS(nums) {
    if(!nums.length) {
        return 0
    }
    let resultList = []
    for (let j = 0; j < nums.length; j++) {
        let target = nums[j]
        let nowSum = 1
        for (let i = 0; i < j; i++) {
            if (target > nums[i]) {
                nowSum = Math.max(resultList[i] + 1, nowSum)
            }
        }
        resultList[j] = nowSum
        console.log(resultList)
    }
    return resultList.reduce((pre, now) => Math.max(pre, now), resultList[0])
};

console.log(lengthOfLIS([10,9,2,5,3,7,101,18]))
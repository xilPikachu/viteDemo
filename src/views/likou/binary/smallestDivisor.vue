<script setup lang="ts">

function smallestDivisor(nums: number[], threshold: number): number {
    const maxValue = Math.max(...nums)
    // for (let i = 2; i <= maxValue; i++) {
    //     let sum = 0
    //     for (let j = 0; j < nums.length; j++) {
    //         sum += Math.ceil(nums[j] / i)
    //     }
    //     if (sum <= threshold) return i
    // }
    // return 0
    let left = 0
    let right = maxValue
    while (left < right) {
        let mid = Math.floor((left + right) / 2)
        let sum = 0
        for (let j = 0; j < nums.length; j++) {
            sum += Math.ceil(nums[j] / mid)
        }
        if (sum <= threshold) right = mid
        else left = mid + 1
    }
    return left
};

const nums = [1, 2, 5, 9]
const threshold = 6
// const nums = [2, 3, 5, 7, 11]
// const threshold = 11
const result = smallestDivisor(nums, threshold)
</script>
<template>
    {{ result }}<br /><br />
    1283. 使结果不超过阈值的最小除数
    算术评级: 5
    第 166 场周赛
    Q3
    同步题目状态

    1542
    相关标签
    premium lock icon
    相关企业
    提示
    <br /><br />
    给你一个整数数组 nums 和一个正整数 threshold ，你需要选择一个正整数作为除数，然后将数组里每个数都除以它，并对除法结果求和。
    <br />
    请你找出能够使上述结果小于等于阈值 threshold 的除数中 最小 的那个。
    <br />
    每个数除以除数后都向上取整，比方说 7/3 = 3 ， 10/2 = 5 。
    <br />
    题目保证一定有解。


    <br /><br />
    示例 1：
    <br />
    输入：nums = [1,2,5,9], threshold = 6<br />
    输出：5<br />
    解释：如果除数为 1 ，我们可以得到和为 17 （1+2+5+9）。
    如果除数为 4 ，我们可以得到和为 7 (1+1+2+3) 。如果除数为 5 ，和为 5 (1+1+1+2)。
    <br />
    示例 2：
    <br />
    输入：nums = [2,3,5,7,11], threshold = 11<br />
    输出：3<br />
    示例 3：<br />

    输入：nums = [19], threshold = 5<br />
    输出：4<br />
</template>
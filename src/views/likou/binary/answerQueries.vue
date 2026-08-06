<script setup lang="ts">

/**
 * 给你一个长度为 n 的整数数组 nums ，和一个长度为 m 的整数数组 queries 。

返回一个长度为 m 的数组 answer ，其中 answer[i] 是 nums 中 元素之和小于等于 queries[i] 的 子序列 的 最大 长度  。

子序列 是由一个数组删除某些元素（也可以不删除）但不改变剩余元素顺序得到的一个数组。

 

示例 1：

输入：nums = [4,5,2,1], queries = [3,10,21]
输出：[2,3,4]
解释：queries 对应的 answer 如下：
- 子序列 [2,1] 的和小于或等于 3 。可以证明满足题目要求的子序列的最大长度是 2 ，所以 answer[0] = 2 。
- 子序列 [4,5,1] 的和小于或等于 10 。可以证明满足题目要求的子序列的最大长度是 3 ，所以 answer[1] = 3 。
- 子序列 [4,5,2,1] 的和小于或等于 21 。可以证明满足题目要求的子序列的最大长度是 4 ，所以 answer[2] = 4 。
示例 2：

输入：nums = [2,3,4,5], queries = [1]
输出：[0]
解释：空子序列是唯一一个满足元素和小于或等于 1 的子序列，所以 answer[0] = 0 。
1,2,4,5
 */
// const nums = [4, 5, 2, 1]
// const queries = [3, 10, 21]
var nums = [736411,184882,914641,37925,214915]
const queries = [331244,273144,118983,118252,305688,718089,665450]
function answerQueries(nums: number[], queries: number[]): number[] {
    let answer: Array<number> = []
    nums.sort((a, b) => a - b)
    let prefix = []
    let sum = 0
    for(let item of nums){
        sum +=item
        prefix.push(sum)
    }
    for (let target of queries) {
        let left = 0
        let right = nums.length - 1
        while (left <= right) {
            let mid = Math.floor((left + right) / 2)
            if (prefix[mid] <= target) left = mid + 1
            else right = mid - 1
        }
        answer.push(left)
    }
    return answer
};
const result = answerQueries(nums, queries)
</script>
<template>{{nums}}{{ result }}</template>
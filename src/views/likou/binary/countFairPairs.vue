<script setup lang="ts">
/**
 * 给你一个下标从 0 开始、长度为 n 的整数数组 nums ，和两个整数 lower 和 upper ，返回 公平数对的数目 。

如果 (i, j) 数对满足以下情况，则认为它是一个 公平数对 ：

0 <= i < j < n，且
lower <= nums[i] + nums[j] <= upper
 

示例 1：

输入：nums = [0,1,7,4,4,5], lower = 3, upper = 6
输出：6
解释：共计 6 个公平数对：(0,3)、(0,4)、(0,5)、(1,3)、(1,4) 和 (1,5) 。
示例 2：

输入：nums = [1,7,9,2,5], lower = 11, upper = 11
输出：1
解释：只有单个公平数对：(2,3) 。
 */
const nums = [0, 1, 7, 4, 4, 5]
const lower = 3
const upper = 6

function countFairPairs(nums: number[], lower: number, upper: number): number {
    let sum = 0
    nums.sort((a, b) => a - b)
    for (let i = 0; i < nums.length; i++) {
        let target = nums[i]
        const min = lower - target
        const max = upper - target
        const maxIndex = lowerBound(nums, max + 1, i + 1)
        const minIndex = lowerBound(nums, min, i + 1)
        sum += maxIndex - minIndex
    }
    return sum
};
function lowerBound(arr: number[], target: number, left: number) {
    let right = arr.length - 1
    while (left <= right) {
        let mid = Math.floor((left + right) / 2)
        if (arr[mid] < target) left = mid + 1
        else right = mid - 1
    }
    return left
}
const result = countFairPairs(nums, lower, upper)
</script>
<template>{{ result }}<br />{{nums.sort((a, b) => a - b)}}</template>
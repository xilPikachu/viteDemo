<script setup lang="ts">
function earliestSecondToMarkIndices(nums: number[], changeIndices: number[]): number {
    let left = 1
    let right = changeIndices.length
    while (left <= right) {
        let mid = Math.floor((right + left) / 2)
        if (isFinish(nums, changeIndices, mid)) right = mid - 1
        else left = mid + 1
    }
    return left > changeIndices.length ? -1 : left
};
function isFinish(nums: number[], indices: number[], right: number) {
    // 判断是否包含所有下标
    // 获取最后下标
    let map = new Map()
    for (let i = 0; i < right; i++) {
        map.set(indices[i] - 1, i)
    }
    if(map.size !== nums.length) return false
    let space = 0
    for (let i = 0; i < right; i++) {
        let index = map.get(indices[i] - 1)
        if (index != i) {
            space++
        } else {
            space -= nums[indices[index] - 1]
        }
        if (space < 0) return false
    }
    return true
}
var nums = [2, 2, 0], changeIndices = [2, 2, 2, 2, 3, 2, 2, 1]
// nums = [0, 1], changeIndices = [2, 2, 2]
nums = [1, 3], changeIndices = [1, 1, 1, 2, 1, 1, 1]
nums = [0], changeIndices = [1, 1, 1]
nums = [0, 2], changeIndices = [2, 1, 2, 2, 1]
const answer = earliestSecondToMarkIndices(nums, changeIndices)
</script>
<template>
    {{ answer }}
    <pre>
        3048. 标记所有下标的最早秒数 I
算术评级: 7
第 386 场周赛
Q3
 同步题目状态

2263
相关标签
premium lock icon
相关企业
提示
给你两个下标从 1 开始的整数数组 nums 和 changeIndices ，数组的长度分别为 n 和 m 。

一开始，nums 中所有下标都是未标记的，你的任务是标记 nums 中 所有 下标。

从第 1 秒到第 m 秒（包括 第 m 秒），对于每一秒 s ，你可以执行以下操作 之一 ：

选择范围 [1, n] 中的一个下标 i ，并且将 nums[i] 减少 1 。
如果 nums[changeIndices[s]] 等于 0 ，标记 下标 changeIndices[s] 。
什么也不做。
请你返回范围 [1, m] 中的一个整数，表示最优操作下，标记 nums 中 所有 下标的 最早秒数 ，如果无法标记所有下标，返回 -1 。

 

示例 1：

输入：nums = [2,2,0], changeIndices = [2,2,2,2,3,2,2,1]
输出：8
解释：这个例子中，我们总共有 8 秒。按照以下操作标记所有下标：
第 1 秒：选择下标 1 ，将 nums[1] 减少 1 。nums 变为 [1,2,0] 。
第 2 秒：选择下标 1 ，将 nums[1] 减少 1 。nums 变为 [0,2,0] 。
第 3 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [0,1,0] 。
第 4 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [0,0,0] 。
第 5 秒，标​​​​​记 changeIndices[5] ，也就是标记下标 3 ，因为 nums[3] 等于 0 。
第 6 秒，标​​​​​记 changeIndices[6] ，也就是标记下标 2 ，因为 nums[2] 等于 0 。
第 7 秒，什么也不做。
第 8 秒，标记 changeIndices[8] ，也就是标记下标 1 ，因为 nums[1] 等于 0 。
现在所有下标已被标记。
最早可以在第 8 秒标记所有下标。
所以答案是 8 。
示例 2：

输入：nums = [1,3], changeIndices = [1,1,1,2,1,1,1]
输出：6
解释：这个例子中，我们总共有 7 秒。按照以下操作标记所有下标：
第 1 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [1,2] 。
第 2 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [1,1] 。
第 3 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [1,0] 。
第 4 秒：标​​​​​记 changeIndices[4] ，也就是标记下标 2 ，因为 nums[2] 等于 0 。
第 5 秒：选择下标 1 ，将 nums[1] 减少 1 。nums 变为 [0,0] 。
第 6 秒：标​​​​​记 changeIndices[6] ，也就是标记下标 1 ，因为 nums[1] 等于 0 。
现在所有下标已被标记。
最早可以在第 6 秒标记所有下标。
所以答案是 6 。
示例 3：

Input: nums = [0,1], changeIndices = [2,2,2]
Output: -1
Explanation: 这个例子中，无法标记所有下标，因为下标 1 不在 changeIndices 中。
所以答案是 -1 。
    </pre>
</template>
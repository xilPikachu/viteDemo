<script setup lang="ts">
function minEatingSpeed(piles: number[], h: number): number {
    // 吃香蕉的速度k， 求最小k，k最大为香蕉堆最大数
    const maxValue = Math.max(...piles)
    let left = 1
    let right = maxValue
    while (left <= right) {
        let mid = Math.floor((left + right) / 2)
        // 计算当前吃掉所有香蕉用时多久
        let hours = 0
        for (let i = 0; i < piles.length; i++) {
            let num = Math.ceil(piles[i] / mid)
            hours += num
        }
        if (hours <= h) right = mid - 1
        else left = mid + 1
    }
    return left
};
// const piles = [3, 6, 7, 11], h = 8
// const piles = [30,11,23,4,20], h = 5
const piles = [30,11,23,4,20], h = 6
const result = minEatingSpeed(piles, h)
</script>
<template>
    {{ result }}<br />
    875. 爱吃香蕉的珂珂
    算术评级: 5
    第 94 场周赛
    Q3
    同步题目状态

    1766
    相关标签
    premium lock icon
    相关企业
    珂珂喜欢吃香蕉。这里有 n 堆香蕉，第 i 堆中有 piles[i] 根香蕉。警卫已经离开了，将在 h 小时后回来。

    珂珂可以决定她吃香蕉的速度 k （单位：根/小时）。每个小时，她将会选择一堆香蕉，从中吃掉 k 根。如果这堆香蕉少于 k 根，她将吃掉这堆的所有香蕉，然后这一小时内不会再吃更多的香蕉。

    珂珂喜欢慢慢吃，但仍然想在警卫回来前吃掉所有的香蕉。

    返回她可以在 h 小时内吃掉所有香蕉的最小速度 k（k 为整数）。



    示例 1：

    输入：piles = [3,6,7,11], h = 8
    输出：4
    示例 2：

    输入：piles = [30,11,23,4,20], h = 5
    输出：30
    示例 3：

    输入：piles = [30,11,23,4,20], h = 6
    输出：23
</template>
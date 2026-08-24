<script setup lang="ts">
function repairCars(ranks: number[], cars: number): number {
    const minRank = Math.min(...ranks)
    const maxT = minRank * cars * cars
    let left = 0
    let right = maxT
    while (left < right) {
        let mid = Math.floor((left + right) / 2)
        if (getCarNumByTime(mid) >= cars) right = mid
        else left = mid + 1
    }
    return left

    // 在固定时间内修好了几辆车
    function getCarNumByTime(time: number): number {
        let num = 0
        for (const rank of ranks) {
            num += Math.floor(Math.sqrt(time / rank))
        }
        return num
    }
};
var ranks = [4, 2, 3, 1], cars = 10
ranks = [5,1,8], cars = 6
const answer = repairCars(ranks, cars)
</script>
<template>
    {{ answer }}
    <pre>
2594. 修车的最少时间
算术评级: 6
第 100 场双周赛
Q4
 同步题目状态

1915
相关标签
premium lock icon
相关企业
提示
给你一个整数数组 ranks ，表示一些机械工的 能力值 。ranksi 是第 i 位机械工的能力值。能力值为 r 的机械工可以在 r * n² 分钟内修好 n 辆车。

同时给你一个整数 cars ，表示总共需要修理的汽车数目。

请你返回修理所有汽车 最少 需要多少时间。

注意：所有机械工可以同时修理汽车。

 

示例 1：

输入：ranks = [4,2,3,1], cars = 10
输出：16
解释：
- 第一位机械工修 2 辆车，需要 4 * 2 * 2 = 16 分钟。
- 第二位机械工修 2 辆车，需要 2 * 2 * 2 = 8 分钟。
- 第三位机械工修 2 辆车，需要 3 * 2 * 2 = 12 分钟。
- 第四位机械工修 4 辆车，需要 1 * 4 * 4 = 16 分钟。
16 分钟是修理完所有车需要的最少时间。
示例 2：

输入：ranks = [5,1,8], cars = 6
输出：16
解释：
- 第一位机械工修 1 辆车，需要 5 * 1 * 1 = 5 分钟。
- 第二位机械工修 4 辆车，需要 1 * 4 * 4 = 16 分钟。
- 第三位机械工修 1 辆车，需要 8 * 1 * 1 = 8 分钟。
16 分钟时修理完所有车需要的最少时间。
    </pre>
</template>

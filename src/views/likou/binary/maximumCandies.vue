<script setup lang="ts">
function maximumCandies(candies: number[], k: number): number {
    const maxValue = Math.max(...candies)
    let left = 0
    let right = maxValue
    while (left < right) {
        let mid = Math.ceil((left + right) / 2)
        // 计算当前值可以分给几个小朋友
        let sum = 0
        for (let i = 0; i < candies.length; i++) {
            sum += Math.floor(candies[i] / mid)
        }
        // 堆数>=小朋友时符合条件，减少堆数 = 向右移动
        if (sum >= k) left = mid
        else right = mid - 1
    }
    return left
};
// const candies = [5, 8, 6], k = 3
const candies = [2,5], k = 11
const result = maximumCandies(candies, k)
</script>
<template>
    {{ result }}<br />
    2226. 每个小孩最多能分到多少糖果
    算术评级: 5
    第 287 场周赛
    Q3
    同步题目状态

    1646
    相关标签
    premium lock icon
    相关企业
    提示
    给你一个 下标从 0 开始 的整数数组 candies 。数组中的每个元素表示大小为 candies[i] 的一堆糖果。你可以将每堆糖果分成任意数量的 子堆 ，但 无法 再将两堆合并到一起。

    另给你一个整数 k 。你需要将这些糖果分配给 k 个小孩，使每个小孩分到 相同 数量的糖果。每个小孩可以拿走 至多一堆 糖果，有些糖果可能会不被分配。

    返回每个小孩可以拿走的 最大糖果数目 。



    示例 1：

    输入：candies = [5,8,6], k = 3
    输出：5
    解释：可以将 candies[1] 分成大小分别为 5 和 3 的两堆，然后把 candies[2] 分成大小分别为 5 和 1 的两堆。现在就有五堆大小分别为 5、5、3、5 和 1 的糖果。可以把 3 堆大小为 5 的糖果分给
    3 个小孩。可以证明无法让每个小孩得到超过 5 颗糖果。
    示例 2：

    输入：candies = [2,5], k = 11
    输出：0
    解释：总共有 11 个小孩，但只有 7 颗糖果，但如果要分配糖果的话，必须保证每个小孩至少能得到 1 颗糖果。因此，最后每个小孩都没有得到糖果，答案是 0 。
</template>
<script setup lang="ts">
function findSpecialInteger(arr: number[]): number {
    let map = new Map()
    for (let i of arr) {
        let a = map.get(i) || 0
        a++
        if (a > arr.length / 4) return i
        map.set(i, a)
    }
    return 0
};
const arr = [1, 2, 2, 6, 6, 6, 6, 7, 10]
const result = findSpecialInteger(arr)
</script>
<template>
    {{ result }}
    1287. 有序数组中出现次数超过25%的元素<br />
    算术评级: 3<br />
    第 15 场双周赛<br />
    Q1<br />
    同步题目状态<br />
    <br />
    1179<br />
    相关标签<br />
    premium lock icon<br />
    相关企业<br />
    提示<br />
    给你一个非递减的 有序 整数数组，已知这个数组中恰好有一个整数，它的出现次数超过数组元素总数的 25%。<br />

    请你找到并返回这个整数



    示例：

    输入：arr = [1,2,2,6,6,6,6,7,10]
    输出：6
</template>
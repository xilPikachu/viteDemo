<script setup lang="ts">
/**
 * 
 * 给你一个 环形 数组 nums 和一个数组 queries 。

对于每个查询 i ，你需要找到以下内容：

数组 nums 中下标 queries[i] 处的元素与 任意 其他下标 j（满足 nums[j] == nums[queries[i]]）之间的 最小 距离。如果不存在这样的下标 j，则该查询的结果为 -1 。
返回一个数组 answer，其大小与 queries 相同，其中 answer[i] 表示查询i的结果。

 

示例 1：

输入： nums = [1,3,1,4,1,3,2], queries = [0,3,5]

输出： [2,-1,3]

解释：

查询 0：下标 queries[0] = 0 处的元素为 nums[0] = 1 。最近的相同值下标为 2，距离为 2。
查询 1：下标 queries[1] = 3 处的元素为 nums[3] = 4 。不存在其他包含值 4 的下标，因此结果为 -1。
查询 2：下标 queries[2] = 5 处的元素为 nums[5] = 3 。最近的相同值下标为 1，距离为 3（沿着循环路径：5 -> 6 -> 0 -> 1）。
示例 2：

输入： nums =[1,2,3,4] , queries = [0,1,2,3]

输出： [-1,-1,-1,-1]

解释：

数组 nums 中的每个值都是唯一的，因此没有下标与查询的元素值相同。所有查询的结果均为 -1。

 */
const nums = [1,3,1,4,1,3,2]
const queries = [0,3,5]
function solveQueries(nums: number[], queries: number[]): number[] {
    let answer: number[] = []
    let positions = new Map<number, number[]>()
    let len = nums.length
    for (let i = 0; i < nums.length; i++) {
        let indexes = positions.get(nums[i]) ?? []
        indexes.push(i)
        positions.set(nums[i], indexes)
    }
    for (let i = 0; i < queries.length; i++) {
        let indexes: number[] | undefined = positions.get(nums[queries[i]])
        if (!indexes || indexes.length <= 1) {
            answer.push(-1)
            continue;
        }
        let target = queries[i]
        const min = getFirstMaxOrEqual(indexes, target) - 1
        const max = getFirstMaxOrEqual(indexes, target + 1)
        const minIndex = (min + indexes.length) % indexes.length
        const maxIndex = (max + indexes.length) % indexes.length
        const prev = indexes[minIndex]
        const next = indexes[maxIndex]
        const leftDis = (target - prev + len) % len
        const rightDis = (next - target + len) % len
        answer.push(Math.min(leftDis, rightDis))
    }
    return answer
};
function getFirstMaxOrEqual(arr: number[], target: number): number {
    let left = 0
    let right = arr.length - 1
    while (left <= right) {
        let mid = Math.floor((left + right) / 2)
        if (arr[mid] >= target) right = mid - 1
        else left = mid + 1
    }
    return left
}

const result = solveQueries(nums, queries)





const width = ref(0)
const widthText = ref('0%')
watch(
    () => width.value,
    (val) => {
        widthText.value = val + '%'
    }
)
function reset() {
    clearInterval(interval)
    width.value = 0
}
let interval: number
function start() {
    interval = setInterval(() => {
        width.value++
        if (width.value >= 100) {
            clearInterval(interval)
        }
    }, 100)
    // width.value = 100
}
</script>
<template>{{ result }}<br />nums: {{ nums }}{{ nums }}{{ nums }}<br />queries: {{ queries }}
    <div class="bg">
        <div :style="{ width: widthText }" class="progress"></div>
    </div>
    <button class="reset" @click="reset">reset</button>
    <button class="start" @click="start">start</button>
</template>
<style scoped>
.bg {
    width: 10rem;
    height: 10px;
    border-radius: 20px;
    background: #999
}

.progress {
    height: 10px;
    border-radius: 20px;
    background: red;
    transition: width 100ms linear;
    will-change: width;
}
</style>

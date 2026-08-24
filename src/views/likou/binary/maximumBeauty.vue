<script setup lang="ts">
function maximumBeauty(items: number[][], queries: number[]): number[] {
    let answer: number[] = []
    items.sort((a, b) => a[0] - b[0])
    // console.log(items)
    let max = 0
    let beautyArr = []
    let map = new Map()
    for (let i = 0; i < items.length; i++) {
        max = Math.max(max, items[i][1])
        // console.log(i, max, items[i][0], items[i][1])
        if (!map.has(items[i][0])) beautyArr.push(items[i][0])
        map.set(items[i][0], max)
    }
    // console.log(beautyArr)
    for (let i = 0; i < queries.length; i++) {
        let left = getMaxEqual(beautyArr, queries[i])
        // console.log(left, map.get(beautyArr[left]))
        if (left < 0) answer.push(0)
        else answer.push(map.get(beautyArr[left]))
    }

    return answer

    function getMaxEqual(arr: number[], target: number) {
        let left = 0
        let right = arr.length - 1
        // 获取<=target并且最近的下标
        while (left <= right) {
            let mid = Math.ceil((left + right) / 2)
            if (arr[mid] <= target) left = mid + 1
            else right = mid - 1
        }
        return right
    }
};
// const items = [[1, 2], [3, 2], [2, 4], [5, 6], [3, 5]]
// const queries = [1, 2, 3, 4, 5, 6]
const items = [[10,1000]]
const queries = [5]
const result = maximumBeauty(items, queries)
</script>
<template>
    {{ result }}<br />
    2070. 每一个查询的最大美丽值
    算术评级: 5
    第 65 场双周赛
    Q3
    同步题目状态

    1724
    相关标签
    premium lock icon
    相关企业
    提示
    给你一个二维整数数组 items ，其中 items[i] = [pricei, beautyi] 分别表示每一个物品的 价格 和 美丽值 。

    同时给你一个下标从 0 开始的整数数组 queries 。对于每个查询 queries[j] ，你想求出价格小于等于 queries[j] 的物品中，最大的美丽值 是多少。如果不存在符合条件的物品，那么查询的结果为 0 。

    请你返回一个长度与 queries 相同的数组 answer，其中 answer[j]是第 j 个查询的答案。



    示例 1：

    输入：items = [[1,2],[3,2],[2,4],[5,6],[3,5]], queries = [1,2,3,4,5,6]
    输出：[2,4,5,5,6,6]
    解释：
    - queries[0]=1 ，[1,2] 是唯一价格 <= 1 的物品。所以这个查询的答案为 2 。 - queries[1]=2 ，符合条件的物品有 [1,2] 和 [2,4] 。 它们中的最大美丽值为 4 。 -
        queries[2]=3 和 queries[3]=4 ，符合条件的物品都为 [1,2] ，[3,2] ，[2,4] 和 [3,5] 。 它们中的最大美丽值为 5 。 - queries[4]=5 和
        queries[5]=6 ，所有物品都符合条件。 所以，答案为所有物品中的最大美丽值，为 6 。 示例 2： 输入：items=[[1,2],[1,2],[1,3],[1,4]], queries=[1] 输出：[4]
        解释： 每个物品的价格均为 1 ，所以我们选择最大美丽值 4 。 注意，多个物品可能有相同的价格和美丽值。 示例 3： 输入：items=[[10,1000]], queries=[5] 输出：[0] 解释：
        没有物品的价格小于等于 5 ，所以没有物品可以选择。 因此，查询的结果为 0 。 示例 2： 输入：items=[[1,2],[1,2],[1,3],[1,4]], queries=[1] 输出：[4] 解释：
        每个物品的价格均为 1 ，所以我们选择最大美丽值 4 。 注意，多个物品可能有相同的价格和美丽值。 示例 3： 输入：items=[[10,1000]], queries=[5] 输出：[0] 解释： 没有物品的价格小于等于
        5 ，所以没有物品可以选择。 因此，查询的结果为 0 。 </template>
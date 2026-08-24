<script setup lang="ts">
function minimumTime(time: number[], totalTrips: number): number {
    // let t = 1
    // while (t) {
    //     let sum = 0
    //     for (let i = 0; i < time.length; i++) {
    //         sum += Math.floor(t / time[i])
    //     }
    //     if (sum >= totalTrips) break
    //     t++
    // }
    let minTime = Math.min(...time)
    let maxLen = totalTrips * minTime
    let left = 0
    let right = maxLen
    while (left < right) {
        let mid = Math.floor((left + right) / 2)
        let sum = 0
        for (let i = 0; i < time.length; i++) {
            sum += Math.floor(mid / time[i])
            if (sum >= totalTrips) break
        }

        if (sum >= totalTrips) right = mid
        else left = mid + 1
    }
    return left
};
const time = [1, 2, 3]
const totalTrips = 5
// const time = [2]
// const totalTrips = 1
const result = minimumTime(time, totalTrips)
</script>
<template>
    {{ result }}<br />
    2187. 完成旅途的最少时间
    算术评级: 5
    第 282 场周赛
    Q3
    同步题目状态

    1641
    相关标签
    premium lock icon
    相关企业
    提示
    <br /><br />
    给你一个数组 time ，其中 time[i] 表示第 i 辆公交车完成 一趟旅途 所需要花费的时间。
    <br />
    每辆公交车可以 连续 完成多趟旅途，也就是说，一辆公交车当前旅途完成后，可以 立马开始 下一趟旅途。每辆公交车 独立 运行，也就是说可以同时有多辆公交车在运行且互不影响。
    <br />
    给你一个整数 totalTrips ，表示所有公交车 总共 需要完成的旅途数目。请你返回完成 至少 totalTrips 趟旅途需要花费的 最少 时间。


    <br />
    示例 1：
    <br />
    输入：time = [1,2,3], totalTrips = 5<br />
    输出：3<br />
    解释：<br />
    - 时刻 t = 1 ，每辆公交车完成的旅途数分别为 [1,0,0] 。
    已完成的总旅途数为 1 + 0 + 0 = 1 。<br />
    - 时刻 t = 2 ，每辆公交车完成的旅途数分别为 [2,1,0] 。
    已完成的总旅途数为 2 + 1 + 0 = 3 。<br />
    - 时刻 t = 3 ，每辆公交车完成的旅途数分别为 [3,1,1] 。
    已完成的总旅途数为 3 + 1 + 1 = 5 。<br />
    所以总共完成至少 5 趟旅途的最少时间为 3 。<br />
    示例 2：
    <br />
    输入：time = [2], totalTrips = 1
    输出：2<br />
    解释：<br />
    只有一辆公交车，它将在时刻 t = 2 完成第一趟旅途。<br />
    所以完成 1 趟旅途的最少时间为 2 。<br />
</template>
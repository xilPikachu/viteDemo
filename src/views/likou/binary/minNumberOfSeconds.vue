<script setup lang="ts">
function minNumberOfSeconds(mountainHeight: number, workerTimes: number[]): number {
    const maxT = Math.max(...workerTimes)
    const maxTime = maxT * mountainHeight * (mountainHeight + 1) / 2
    let left = 0
    let right = maxTime
    while (left < right) {
        let mid = Math.floor((right + left) / 2)
        if (getHeightByTime(mid)) right = mid
        else left = mid + 1
    }
    return left

    function getHeightByTime(time: number): boolean {
        let h = 0
        for (let i = 0; i < workerTimes.length; i++) {
            // worker*(1+...+h) = t
            // x**h(h+1)/2 = t
            // h*h+h = 2t/worder
            // h*h+h - 2t/worker = 0
            // h = -1+Math.sqrt(1+8t/worker)/2
            let temp = Math.floor((-1 + Math.sqrt(1 + 8 * time / workerTimes[i])) / 2)
            h += temp
            if(h >= mountainHeight) return true
        }
        return false
    }
};

// const mountainHeight = 4, workerTimes = [2, 1, 1]
// const mountainHeight = 10, workerTimes = [3, 2, 2, 4]
// const mountainHeight = 5, workerTimes = [1]
const mountainHeight = 100000, workerTimes = [100000]
const answer = minNumberOfSeconds(mountainHeight, workerTimes)

</script>
<template>
    <pre>
        {{ answer }}
        3296. 移山所需的最少秒数
算术评级: 5
第 416 场周赛
Q2
 同步题目状态

1695
相关标签
premium lock icon
相关企业
提示
给你一个整数 mountainHeight 表示山的高度。

同时给你一个整数数组 workerTimes，表示工人们的工作时间（单位：秒）。

工人们需要 同时 进行工作以 降低 山的高度。对于工人 i :

山的高度降低 1，需要 workerTimes[i] 秒。
山的高度降低 2，需要 workerTimes[i] * 2 秒。
...
山的高度降低 x，需要 workerTimes[i] * x 秒。
工人 i 所花费的总时间是所有 x 单位所需时间的总和。由于所有工人同时操作，所需的总时间是任何工人花费的 最大 时间。

返回一个整数，表示工人们使山的高度降低到 0 所需的 最少 秒数。

 

示例 1：

输入： mountainHeight = 4, workerTimes = [2,1,1]

输出： 3

解释：

将山的高度降低到 0 的一种方式是：

工人 0 将高度降低 1，花费 workerTimes[0] = 2 秒。
工人 1 将高度降低 2，花费 workerTimes[1] + workerTimes[1] * 2 = 3 秒。
工人 2 将高度降低 1，花费 workerTimes[2] = 1 秒。
因为工人同时工作，所需的最少时间为 max(2, 3, 1) = 3 秒。

示例 2：

输入： mountainHeight = 10, workerTimes = [3,2,2,4]

输出： 12

解释：

工人 0 将高度降低 2，花费 workerTimes[0] + workerTimes[0] * 2 = 9 秒。
工人 1 将高度降低 3，花费 workerTimes[1] + workerTimes[1] * 2 + workerTimes[1] * 3 = 12 秒。
工人 2 将高度降低 3，花费 workerTimes[2] + workerTimes[2] * 2 + workerTimes[2] * 3 = 12 秒。
工人 3 将高度降低 2，花费 workerTimes[3] + workerTimes[3] * 2 = 12 秒。
所需的最少时间为 max(9, 12, 12, 12) = 12 秒。

示例 3：

输入： mountainHeight = 5, workerTimes = [1]

输出： 15

解释：

这个示例中只有一个工人，所以答案是 workerTimes[0] + workerTimes[0] * 2 + workerTimes[0] * 3 + workerTimes[0] * 4 + workerTimes[0] * 5 = 15 秒。
    </pre>
</template>
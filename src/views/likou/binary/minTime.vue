<script setup lang="ts">
function minTime(s: string, order: number[], k: number): number {
    const n = s.length
    const totalChild = n * (n + 1) / 2
    let left = 0
    let right = n - 1
    while (left < right) {
        let mid = Math.floor((left + right) / 2)
        if (getChildNum(mid) >= k) right = mid
        else left = mid + 1
    }
    return getChildNum(right) >= k ? right : -1

    // 计算子字符串的数量
    function getChildNum(mid: number): number {
        let arr1 = s.split('')
        for (let i = 0; i <= mid; i++) {
            arr1[order[i]] = '*'
        }

        let str = arr1.join('').split('*')
        let num = 0
        for (let i = 0; i < str.length; i++) {
            let len = str[i].length
            num += len * (len + 1) / 2
        }
        return totalChild - num
    }
};
// const s = "abc", order = [1, 0, 2], k = 2
// const s = "cat", order = [0, 2, 1], k = 6
// const s = "itk", order = [2, 0, 1], k = 4
// const s = "cat", order = [0, 2, 1], k = 6
const s = "xy", order = [0,1], k = 4
const answer = minTime(s, order, k)
</script>
<template>
    {{ answer }}
    <pre>
3639. 变为活跃状态的最小时间
算术评级: 5
第 461 场周赛
Q3
 同步题目状态

1853
相关标签
premium lock icon
相关企业
提示
给你一个长度为 n 的字符串 s 和一个整数数组 order，其中 order 是范围 [0, n - 1] 内数字的一个 排列。

从时间 t = 0 开始，在每个时间点，将字符串 s 中下标为 order[t] 的字符替换为 '*'。

如果 子字符串 包含 至少 一个 '*' ，则认为该子字符串有效。

如果字符串中 有效子字符串 的总数大于或等于 k，则称该字符串为 活跃 字符串。

返回字符串 s 变为 活跃 状态的最小时间 t。如果无法变为活跃状态，返回 -1。

 

示例 1:

输入: s = "abc", order = [1,0,2], k = 2

输出: 0

解释:

t	order[t]	修改后的 s	有效子字符串	计数	激活状态
(计数 >= k)
0	1	"a*c"	"*", "a*", "*c", "a*c"	4	是
字符串 s 在 t = 0 时变为激活状态。因此，答案是 0。

示例 2:

输入: s = "cat", order = [0,2,1], k = 6

输出: 2

解释:

t	order[t]	修改后的 s	有效子字符串	计数	激活状态
(计数 >= k)
0	0	"*at"	"*", "*a", "*at"	3	否
1	2	"*a*"	"*", "*a", "*a*", "a*", "*"	5	否
2	1	"***"	所有子字符串(包含 '*')	6	是
字符串 s 在 t = 2 时变为激活状态。因此，答案是 2。

示例 3:

输入: s = "xy", order = [0,1], k = 4

输出: -1

解释:

即使完成所有替换，也无法得到 k = 4 个有效子字符串。因此，答案是 -1。
    </pre>
</template>
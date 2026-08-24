<script setup lang="ts">
function maximumLength(s: string): number {
    // 包含哪些字母，某一个字母至少要包含三个才能满足下一步条件
    const wMap = new Map<string, number[]>()
    let temp = 0
    let tc = s[0]
    for (let i = 0; i < s.length; i++) {
        const char = s[i]
        if (tc == char) {
            temp++
        } else {
            let arr = wMap.get(tc) || []
            arr.push(temp)
            wMap.set(tc, arr)
            temp = 1
            tc = char
        }
        if (i == s.length - 1) {
            let arr = wMap.get(tc) || []
            arr.push(temp)
            wMap.set(tc, arr)
        }
    }
    let answer = 0
    for (let char of wMap.keys()) {
        let right = s.length
        console.log('right ' + right)
        let left = 0
        while (left < right) {
            let mid = Math.ceil((left + right) / 2)
            console.log('mid ' + mid)
            if (getStrNum(wMap.get(char) || [], mid) >= 3) left = mid
            else right = mid - 1
        }
        answer = Math.max(answer, left)
    }
    return answer || -1
};
// 获取字符串中包含某个固定长度字符的个数
function getStrNum(arr: number[], num: number) {
    let answer = 0
    arr.map(a=>{
        if(a>=num){
            answer += a - num + 1
        }
    })
    console.log(arr, num, answer)
    return answer
}
var s = "aaaa"
s = "abcdef"
// s = "abbcabbab"
const answer = maximumLength(s)
</script>
<template>
    {{ answer }}
    <pre>
2982. 找出出现至少三次的最长特殊子字符串 II
算术评级: 5
第 378 场周赛
Q3
 同步题目状态

1773
相关标签
premium lock icon
相关企业
提示
给你一个仅由小写英文字母组成的字符串 s 。

如果一个字符串仅由单一字符组成，那么它被称为 特殊 字符串。例如，字符串 "abc" 不是特殊字符串，而字符串 "ddd"、"zz" 和 "f" 是特殊字符串。

返回在 s 中出现 至少三次 的 最长特殊子字符串 的长度，如果不存在出现至少三次的特殊子字符串，则返回 -1 。

子字符串 是字符串中的一个连续 非空 字符序列。

 

示例 1：

输入：s = "aaaa"
输出：2
解释：出现三次的最长特殊子字符串是 "aa" ：子字符串 "aaaa"、"aaaa" 和 "aaaa"。
可以证明最大长度是 2 。
示例 2：

输入：s = "abcdef"
输出：-1
解释：不存在出现至少三次的特殊子字符串。因此返回 -1 。
示例 3：

输入：s = "abcaba"
输入：s = "abbcabbab"
输出：1
解释：出现三次的最长特殊子字符串是 "a" ：子字符串 "abcaba"、"abcaba" 和 "abcaba"。
可以证明最大长度是 1 。

    </pre>
</template>
<script setup lang="ts">
/**
 * 定义一个函数 f(s)，统计 s  中（按字典序比较）最小字母的出现频次 ，其中 s 是一个非空字符串。

例如，若 s = "dcce"，那么 f(s) = 2，因为字典序最小字母是 "c"，它出现了 2 次。

现在，给你两个字符串数组待查表 queries 和词汇表 words 。对于每次查询 queries[i] ，需统计 words 中满足 f(queries[i]) < f(W) 的 词的数目 ，W 表示词汇表 words 中的每个词。

请你返回一个整数数组 answer 作为答案，其中每个 answer[i] 是第 i 次查询的结果。

 

示例 1：

输入：queries = ["cbd"], words = ["zaaaz"]
输出：[1]
解释：查询 f("cbd") = 1，而 f("zaaaz") = 3 所以 f("cbd") < f("zaaaz")。
示例 2：

输入：queries = ["bbb","cc"], words = ["a","aa","aaa","aaaa"]
输出：[1,2]
解释：第一个查询 f("bbb") < f("aaaa")，第二个查询 f("aaa") 和 f("aaaa") 都 > f("cc")。
 */
// const queries = ["bbb", "cc"]
// const words = ["a", "aa", "aaa", "aaaa"]
const queries = ["bba","abaaaaaa","aaaaaa","bbabbabaab","aba","aa","baab","bbbbbb","aab","bbabbaabb"]
const words = ["aaabbb","aab","babbab","babbbb","b","bbbbbbbbab","a","bbbbbbbbbb","baaabbaab","aa"]
function f(str: string) {
    let arr = str.split('').sort()
    let count = 1
    for (let i = 1; i < arr.length && arr[i] == arr[0]; i++) count++
    return count
}
function numSmallerByFrequency(queries: string[], words: string[]): number[] {
    let answer: Array<number> = []
    let arr = words.map(a => f(a)).sort((a,b)=>a-b)
    for (let item of queries) {
        let p = f(item)
        let left = 0
        let right = arr.length - 1
        while (left <= right) {
            let mid = Math.floor((left + right) / 2)
            if (arr[mid] <= p) left = mid + 1
            else right = mid - 1
        }
        answer.push(words.length - left)
    }
    return answer
};
const result = numSmallerByFrequency(queries, words)
</script>
<template>{{ result }}</template>
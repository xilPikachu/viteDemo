<script setup lang="ts">
/**
 * 给你一个字符数组 letters，该数组按 非递减顺序 排序，以及一个字符 target。letters 里至少有两个不同的字符。

返回 letters 中大于 target 的最小的字符。如果不存在这样的字符，则返回 letters 的第一个字符。

 

示例 1：

输入: letters = ['c', 'f', 'j'], target = 'a'
输出: 'c'
解释：letters 中字典上比 'a' 大的最小字符是 'c'。
示例 2:

输入: letters = ['c','f','j'], target = 'c'
输出: 'f'
解释：letters 中字典顺序上大于 'c' 的最小字符是 'f'。
示例 3:

输入: letters = ['x','x','y','y'], target = 'z'
输出: 'x'
解释：letters 中没有一个字符在字典上大于 'z'，所以我们返回 letters[0]。
 */
const letters = ['e','e','g','g']
const target = 'g'
function nextGreatestLetter(letters: string[], target: string): string {
  let str = String.fromCharCode(target.charCodeAt(0) + 1)
  let left = 0
  let right = letters.length - 1
  while (left <= right) {
    let mid = Math.floor((left + right) / 2)
    if(str == letters[mid]) return letters[mid]
    if (str < letters[mid]) right = mid - 1
    if (str > letters[mid]) left = mid + 1
  }
  return letters[left] || letters[0]
}
const result = nextGreatestLetter(letters, target)
</script>
<template>{{ result }}</template>

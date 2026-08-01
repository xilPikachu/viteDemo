<script setup lang="ts">
/**
 * 给你一个按 非递减顺序 排列的数组 nums ，返回正整数数目和负整数数目中的最大值。

换句话讲，如果 nums 中正整数的数目是 pos ，而负整数的数目是 neg ，返回 pos 和 neg二者中的最大值。
注意：0 既不是正整数也不是负整数。

 

示例 1：
1,2,3,4,5,7,8,9,0
输入：nums = [-2,-1,-1,1,2,3]
输出：3
解释：共有 3 个正整数和 3 个负整数。计数得到的最大值是 3 。
示例 2：

输入：nums = [-3,-2,-1,0,0,1,2]
输出：3
解释：共有 2 个正整数和 3 个负整数。计数得到的最大值是 3 。
示例 3：

输入：nums = [5,20,66,1314]
输出：4
解释：共有 4 个正整数和 0 个负整数。计数得到的最大值是 4 
 */
const nums = [-3,-2,-1,0,0,1,2]
function maximumCount(nums: number[]): number {
  let zeroleft = getIndex(0)
  let zeroright = nums.length - getIndex2(0)
  return Math.max(zeroleft, zeroright)
  function getIndex(target: number) {
    let left = 0
    let right = nums.length - 1
    while (left <= right) {
      let mid = Math.floor((left + right) / 2)
      if (nums[mid] < target) left = mid + 1
      else right = mid - 1
    }
    console.log(left)
    return left
  }
  function getIndex2(target: number) {
    let left = 0
    let right = nums.length - 1
    while (left <= right) {
      let mid = Math.floor((left + right) / 2)
      if (nums[mid] <= target) left = mid + 1
      else right = mid - 1
    }
    console.log(right)
    return right
  }
}
const result = maximumCount(nums)
</script>
<template>
  {{ result }}
</template>

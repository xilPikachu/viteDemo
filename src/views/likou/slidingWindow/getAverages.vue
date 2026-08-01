<script setup lang="ts">
/**
 * 给你一个下标从 0 开始的数组 nums ，数组中有 n 个整数，另给你一个整数 k 。

半径为 k 的子数组平均值 是指：nums 中一个以下标 i 为 中心 且 半径 为 k 的子数组中所有元素的平均值，即下标在 i - k 和 i + k 范围（含 i - k 和 i + k）内所有元素的平均值。如果在下标 i 前或后不足 k 个元素，那么 半径为 k 的子数组平均值 是 -1 。

构建并返回一个长度为 n 的数组 avgs ，其中 avgs[i] 是以下标 i 为中心的子数组的 半径为 k 的子数组平均值 。

x 个元素的 平均值 是 x 个元素相加之和除以 x ，此时使用截断式 整数除法 ，即需要去掉结果的小数部分。

例如，四个元素 2、3、1 和 5 的平均值是 (2 + 3 + 1 + 5) / 4 = 11 / 4 = 2.75，截断后得到 2 。


输入：nums = [100000], k = 0
输出：[100000]
解释：
- 中心为下标 0 且半径 0 的子数组的元素总和是：100000 。
  avg[0] = 100000 / 1 = 100000 。
 */

const result = ref()
const nums = [100000]
const k = 0
// const nums = [7, 4, 3, 9, 1, 8, 5, 2, 6]
// const k = 3

function getAverages(nums: number[], k: number): number[] {
  let arr: number[] = Array(nums.length).fill(-1)
  let len = 2 * k + 1
  if (len > nums.length) return arr
  let sum = 0
  for (let i = 0; i < len - 1; i++) {
    sum += nums[i]
  }
  for (let i = k; i < nums.length - k; i++) {
    sum += nums[i + k]
    console.log(sum, i)
    arr[i] = Math.floor(sum / len)
    sum -= nums[i - k]
  }
  return arr
}

// function getAverages(nums: number[], k: number): number[] {
//   let arr: number[] = Array(nums.length).fill(-1)
//   let sum = 0
//   for (let i = 0 - 2 * k; i < nums.length - 2 * k; i++) {
//     sum += nums[i + 2 * k] || 0
//     if (i < 0 - k) continue
//     if (i >= 0 - k && i < 0) {
//       continue
//     }
//     arr[i + k] = Math.floor(sum / (2 * k + 1))
//     sum -= nums[i]
//   }
//   return arr
// }
// function getAverages(nums: number[], k: number): number[] {
//   let arr: number[] = []
//   let sum = 0
//   for (let i = 0; i < nums.length; i++) {
//     if (i - k < 0 || i + k >= nums.length) {
//       sum += nums[i] + nums[i + k + 1] || 0
//       arr.push(-1)
//       continue
//     }
//     sum += nums[i]
//     arr.push(Math.floor(sum / (k * 2 + 1)))
//     sum -= nums[i + 1]
//     sum -= nums[i - k]
//     sum += nums[i + k + 1]
//   }
//   return arr
// }
result.value = getAverages(nums, k)

/**
 * i j sum
 * -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9
 * 0 1 2 3 4 5 6
 */
</script>

<template>
  {{ nums }}<br />
  {{ result }}
</template>

<style scoped lang="less"></style>

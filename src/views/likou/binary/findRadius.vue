<script setup lang="ts">
// function findRadius(houses: number[], heaters: number[]): number {
//     // 最大加热半径
//     houses.sort((a, b) => a - b)
//     const maxDis = Math.max(Math.max(...houses), Math.max(...heaters))
//     let left = 0
//     let right = maxDis
//     while (left <= right) {
//         let mid = Math.floor((right + left) / 2)
//         if (isCover(mid)) right = mid - 1
//         else left = mid + 1
//     }
//     // console.log(isCover(17313461))
//     return left
//     // 计算当前半径下是否可以覆盖掉所有房子
//     function isCover(radius = 1): boolean {
//         let arr = Array(houses.length).fill(false)
//         for (let i = 0; i < heaters.length; i++) {
//             // 第一个>=heaters[i]-radius
//             // 最后一个<=heaters[i]+radius = 第一个>=heaters[i]+radius+1
//             let left = lowerBound(heaters[i] - radius)
//             let right = lowerBound(heaters[i] + radius + 1) - 1
//             if (left > right) continue
//             for (let j = left; j <= right; j++) {
//                 arr[j] = true
//             }
//         }
//         return !Boolean(arr.filter(a => !a).length > 0)
//     }
//     function lowerBound(target: number): number {
//         let left = 0
//         let right = houses.length - 1
//         while (left <= right) {
//             let mid = Math.floor((right + left) / 2)
//             if (houses[mid] >= target) right = mid - 1
//             else left = mid + 1
//         }
//         return left
//     }
// };
function findRadius(houses: number[], heaters: number[]): number {
    heaters.sort((a, b) => a - b)
    const len = heaters.length - 1
    let ans = 0
    for (const house of houses) {
        let max = lowerBound(heaters, house)
        let min = max - 1
        let leftDis = min < 0 ? Infinity : house - heaters[min]
        let rightDis = max > len ? Infinity : heaters[max] - house
        ans = Math.max(ans, Math.min(leftDis, rightDis))
    }
    return ans

    function lowerBound(nums: number[], target: number): number {
        let left = 0
        let right = nums.length - 1
        while (left <= right) {
            let mid = Math.floor((right + left) / 2)
            if (nums[mid] >= target) right = mid - 1
            else left = mid + 1
        }
        return left
    }
}
var houses = [1, 2, 3], heaters = [2]
houses = [1, 2, 3, 4], heaters = [1, 4]
houses = [1, 5], heaters = [2]
houses = [1, 5], heaters = [10]
houses = [282475249, 622650073, 984943658, 144108930, 470211272, 101027544, 457850878, 458777923]
heaters = [823564440, 115438165, 784484492, 74243042, 114807987, 137522503, 441282327, 16531729, 823378840, 143542612]
// 161834419
const answer = findRadius(houses, heaters)
</script>
<template>
    {{ answer }}
    <pre>

        475. 供暖器
算术评级: 5
 同步题目状态

中等
相关标签
premium lock icon
相关企业
冬季已经来临。 你的任务是设计一个有固定加热半径的供暖器向所有房屋供暖。

在加热器的加热半径范围内的每个房屋都可以获得供暖。

现在，给出位于一条水平线上的房屋 houses 和供暖器 heaters 的位置，请你找出并返回可以覆盖所有房屋的最小加热半径。

注意：所有供暖器 heaters 都遵循你的半径标准，加热的半径也一样。

 

示例 1:

输入: houses = [1,2,3], heaters = [2]
输出: 1
解释: 仅在位置 2 上有一个供暖器。如果我们将加热半径设为 1，那么所有房屋就都能得到供暖。
示例 2:

输入: houses = [1,2,3,4], heaters = [1,4]
输出: 1
解释: 在位置 1, 4 上有两个供暖器。我们需要将加热半径设为 1，这样所有房屋就都能得到供暖。
示例 3：

输入：houses = [1,5], heaters = [2]
输出：3
    </pre>
</template>
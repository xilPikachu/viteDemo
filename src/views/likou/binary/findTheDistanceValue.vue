<script setup lang="ts">
/**
 * 
 * @param arr1 给你两个整数数组 arr1 ， arr2 和一个整数 d ，请你返回两个数组之间的 距离值 。

「距离值」 定义为符合此距离要求的元素数目：对于元素 arr1[i] ，不存在任何元素 arr2[j] 满足 |arr1[i]-arr2[j]| <= d 。

 

示例 1：

输入：arr1 = [4,5,8], arr2 = [10,9,1,8], d = 2
输出：2
解释：
对于 arr1[0]=4 我们有：
|4-10|=6 > d=2 
|4-9|=5 > d=2 
|4-1|=3 > d=2 
|4-8|=4 > d=2 
所以 arr1[0]=4 符合距离要求

对于 arr1[1]=5 我们有：
|5-10|=5 > d=2 
|5-9|=4 > d=2 
|5-1|=4 > d=2 
|5-8|=3 > d=2
所以 arr1[1]=5 也符合距离要求

对于 arr1[2]=8 我们有：
|8-10|=2 <= d=2
|8-9|=1 <= d=2
|8-1|=7 > d=2
|8-8|=0 <= d=2
存在距离小于等于 2 的情况，不符合距离要求 

故而只有 arr1[0]=4 和 arr1[1]=5 两个符合距离要求，距离值为 2
示例 2：

输入：arr1 = [1,4,2,3], arr2 = [-4,-3,6,10,20,30], d = 3
输出：2
示例 3：

输入：arr1 = [2,1,100,3], arr2 = [-5,-2,10,-3,7], d = 6
输出：1
 */
const arr1 = [909,121,-296]
const arr2 = [817,1,-723,187,128,577,-787,-344,-920,-168,-851,-222,773,614,-699,696,-744,-302,-766,259,203,601,896,-226,-844,168,126,-542,159,-833,950,-454,-253,824,-395,155,94,894,-766,-63,836,-433,-780,611,-907,695,-395,-975,256,373,-971,-813,-154,-765,691,812,617,-919,-616,-510,608,201,-138,-669,-764,-77,-658,394,-506,-675,523,730,-790,-109,865,975,-226,651,987,111,862,675,-398,126,-482,457,-24,-356,-795,-575,335,-350,-919,-945,-979,611]
// const arr1 = [-3, -3, 11, -1, -10]
// const arr2 = [7, 10]
// const arr1 = [1, 4, 2, 3]
// const arr2 = [-4, -3, 6, 10, 20, 30]
const d = 12
var sortedArr2: Array<number> = []
function findTheDistanceValue(arr1: number[], arr2: number[], d: number): number {
    sortedArr2 = arr2.sort((a, b) => a - b)
    let count = 0
    for (let target of arr1) {
        let left = 0
        let right = sortedArr2.length - 1
        let c = 0
        while (left <= right && c < 200) {
            c++
            let mid = Math.floor((left + right) / 2)

            if (target - sortedArr2[mid] > d) left = mid + 1
            else if (sortedArr2[mid] - target > d) right = mid - 1
            else {
                count--
                break
            }
        }
        console.log(right, sortedArr2[right])
        count++
    }
    return count
}
// function findTheDistanceValue(arr1: number[], arr2: number[], d: number): number {
//     arr2.sort((a, b) => a - b);

//     let distance = 0;

//     for (const item of arr1) {
//         let left = 0;
//         let right = arr2.length;

//         while (left < right) {
//             const index = (left + right) >> 1;
//             if (arr2[index] < item - d) {
//                 left = index + 1;
//             } else if (arr2[index] > item + d) {
//                 right = index;
//             } else {
//                 distance--;
//                 break;
//             }
//         }

//         distance++;
//     }

//     return distance;
// };

const result = findTheDistanceValue(arr1, arr2, d)
</script>
<template>{{ arr2 }}{{ result }}
    <div>{{ sortedArr2 }}</div>
</template>
<style></style>

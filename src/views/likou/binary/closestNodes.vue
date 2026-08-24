<script setup lang="ts">
/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
class TreeNode {
    val: number
    left: TreeNode | null
    right: TreeNode | null
    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.left = (left === undefined ? null : left)
        this.right = (right === undefined ? null : right)
    }
}
// const root = [6, 2, 13, 1, 4, 9, 15, null, null, null, null, null, null, 14]
// const queries = [2, 5, 16]
const root = [4, null, 9]
const queries = [3]
function closestNodes(root: TreeNode | null, queries: number[]): number[][] {
    const arr: number[] = []
    inorder(root as TreeNode)
    // 递归遍历二叉树
    function inorder(node: TreeNode | null) {
        if(node==null) return
        inorder(node.left)
        arr.push(node.val)
        inorder(node.right)
    }
    console.log(arr)
    let answer: number[][] = []
    for (let i = 0; i < queries.length; i++) {
        let max = lowerBound(queries[i])
        let min = lowerBound(queries[i] + 1) - 1
        answer.push([arr[min] || -1, arr[max] || -1])
    }
    // 寻找大于等于目标值的下标值
    function lowerBound(target: number) {
        let left = 0
        let right = arr.length - 1
        while (left <= right) {
            let mid = (left + right) >> 1
            if (arr[mid] >= target) right = mid - 1
            else left = mid + 1
        }
        return left
    }
    return answer
};

// 转成treenode
function intree(arr: (number | null)[], index: number): TreeNode {
    let node = new TreeNode()
    if (arr[index]) {
        node.val = arr[index]
        if (index * 2 + 1 < arr.length) {
            node.left = intree(arr, index * 2 + 1)
        }
        if (index * 2 + 2 < arr.length) {
            node.right = intree(arr, index * 2 + 2)
        }
    }
    return node

}
const tree = intree(root, 0)
const result = closestNodes(tree, queries)
</script>
<template>
    {{ result }} <br />
    2476. 二叉搜索树最近节点查询
    算术评级: 4
    第 320 场周赛
    Q2
    同步题目状态

    1597
    相关标签
    premium lock icon
    相关企业
    提示
    给你一个 二叉搜索树 的根节点 root ，和一个由正整数组成、长度为 n 的数组 queries 。

    请你找出一个长度为 n 的 二维 答案数组 answer ，其中 answer[i] = [mini, maxi] ：

    mini 是树中小于等于 queries[i] 的 最大值 。如果不存在这样的值，则使用 -1 代替。
    maxi 是树中大于等于 queries[i] 的 最小值 。如果不存在这样的值，则使用 -1 代替。
    返回数组 answer 。

    输入：root = [6,2,13,1,4,9,15,null,null,null,null,null,null,14], queries = [2,5,16]
    输出：[[2,2],[4,6],[15,-1]]
    解释：按下面的描述找出并返回查询的答案：
    - 树中小于等于 2 的最大值是 2 ，且大于等于 2 的最小值也是 2 。所以第一个查询的答案是 [2,2] 。
    - 树中小于等于 5 的最大值是 4 ，且大于等于 5 的最小值是 6 。所以第二个查询的答案是 [4,6] 。
    - 树中小于等于 16 的最大值是 15 ，且大于等于 16 的最小值不存在。所以第三个查询的答案是 [15,-1] 。

    输入：root = [4,null,9], queries = [3]
    输出：[[-1,4]]
    解释：树中不存在小于等于 3 的最大值，且大于等于 3 的最小值是 4 。所以查询的答案是 [-1,4] 。
</template>
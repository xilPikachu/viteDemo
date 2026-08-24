<script setup lang="ts">

/**
 * 请你设计一个数据结构来高效管理网络路由器中的数据包。每个数据包包含以下属性：

source：生成该数据包的机器的唯一标识符。
destination：目标机器的唯一标识符。
timestamp：该数据包到达路由器的时间戳。
实现 Router 类：

Router(int memoryLimit)：初始化路由器对象，并设置固定的内存限制。

memoryLimit 是路由器在任意时间点可以存储的 最大 数据包数量。
如果添加一个新数据包会超过这个限制，则必须移除 最旧的 数据包以腾出空间。
bool addPacket(int source, int destination, int timestamp)：将具有给定属性的数据包添加到路由器。

如果路由器中已经存在一个具有相同 source、destination 和 timestamp 的数据包，则视为重复数据包。
如果数据包成功添加（即不是重复数据包），返回 true；否则返回 false。
int[] forwardPacket()：以 FIFO（先进先出）顺序转发下一个数据包。

从存储中移除该数据包。
以数组 [source, destination, timestamp] 的形式返回该数据包。
如果没有数据包可以转发，则返回空数组。
int getCount(int destination, int startTime, int endTime)：

返回当前存储在路由器中（即尚未转发）的，且目标地址为指定 destination 且时间戳在范围 [startTime, endTime]（包括两端）内的数据包数量。
注意：对于 addPacket 的查询会按照 timestamp 的非递减顺序进行。

 

示例 1：

输入：
["Router", "addPacket", "addPacket", "addPacket", "addPacket", "addPacket", "forwardPacket", "addPacket", "getCount"]
[[3], [1, 4, 90], [2, 5, 90], [1, 4, 90], [3, 5, 95], [4, 5, 105], [], [5, 2, 110], [5, 100, 110]]

输出：
[null, true, true, false, true, true, [2, 5, 90], true, 1]

解释：

Router router = new Router(3); // 初始化路由器，内存限制为 3。
router.addPacket(1, 4, 90); // 数据包被添加，返回 True。
router.addPacket(2, 5, 90); // 数据包被添加，返回 True。
router.addPacket(1, 4, 90); // 这是一个重复数据包，返回 False。
router.addPacket(3, 5, 95); // 数据包被添加，返回 True。
router.addPacket(4, 5, 105); // 数据包被添加，[1, 4, 90] 被移除，因为数据包数量超过限制，返回 True。
router.forwardPacket(); // 转发数据包 [2, 5, 90] 并将其从路由器中移除。
router.addPacket(5, 2, 110); // 数据包被添加，返回 True。
router.getCount(5, 100, 110); // 唯一目标地址为 5 且时间在 [100, 110] 范围内的数据包是 [4, 5, 105]，返回 1。
示例 2：

输入：
["Router", "addPacket", "forwardPacket", "forwardPacket"]
[[2], [7, 4, 90], [], []]

输出：
[null, true, [7, 4, 90], []]

解释：

Router router = new Router(2); // 初始化路由器，内存限制为 2。
router.addPacket(7, 4, 90); // 返回 True。
router.forwardPacket(); // 返回 [7, 4, 90]。
router.forwardPacket(); // 没有数据包可以转发，返回 []。

 */
/**
 * Your Router object will be instantiated and called as such:
 * var obj = new Router(memoryLimit)
 * var param_1 = obj.addPacket(source,destination,timestamp)
 * var param_2 = obj.forwardPacket()
 * var param_3 = obj.getCount(destination,startTime,endTime)
 */
class Router {
    private memoryLimit: number
    packets: Array<number[]> = []
    set = new Set<string>()
    head: number = 0
    map = new Map<number, number[]>()
    mapHead = new Map<number, number>()
    constructor(memoryLimit: number) {
        this.memoryLimit = memoryLimit
    }

    addPacket(source: number, destination: number, timestamp: number): boolean {
        const key = `${source}#${destination}#${timestamp}`
        const arr = [source, destination, timestamp]
        const timeArr = this.map.get(destination) || []
        // 重复 包含返回false
        if (this.set.has(key)) return false
        if (this.packets.length - this.head >= this.memoryLimit) {
            const removePocket = this.packets[this.head]
            if (removePocket) {
                let timeHead = this.mapHead.get(removePocket[1]) || 0
                this.set.delete(removePocket.join('#'))
                this.head++
                this.mapHead.set(removePocket[1], ++timeHead)
            }
        }
        this.packets.push(arr)
        this.set.add(key)
        timeArr.push(timestamp)
        this.map.set(destination, timeArr)
        return true
    }

    forwardPacket(): number[] {
        if (this.packets.length - this.head <= 0) return []
        let arr = this.packets[this.head]
        let destinationHead = (this.mapHead.get(arr[1])|| 0) + 1
        this.mapHead.set(arr[1], destinationHead)
        this.head++
        this.set.delete(arr.join('#'))
        return arr
    }

    getCount(destination: number, startTime: number, endTime: number): number {
        let arr = this.map.get(destination) || []
        let left = this.mapHead.get(destination) || 0
        let min = this.lowerBound(arr, startTime, left)
        let max = this.lowerBound(arr, endTime+1, left)
        return max - min
    }
    private lowerBound(arr: number[], target: number, left:number): number {
        let right = arr.length - 1
        while (left <= right) {
            let mid = (left + right) >> 1
            let midValue = Number(arr[mid])
            if (midValue < target) left = mid + 1
            else right = mid - 1
        }
        return left
    }
}
const methods = ["Router", "addPacket", "addPacket", "addPacket", "addPacket", "addPacket", "forwardPacket", "addPacket", "getCount"]
const data = [[3], [1, 4, 90], [2, 5, 90], [1, 4, 90], [3, 5, 95], [4, 5, 105], [], [5, 2, 110], [5, 100, 110]]
// const methods = ["Router","addPacket","getCount"]
// const data = [[4],[4,5,1],[5,1,1]]
const router = new Router(data[0][0]); // 初始化路由器，内存限制为 3。
for (let i = 1; i < methods.length; i++) {
    if (methods[i] == 'addPacket')
        console.log(router.addPacket(...(data[i] as [number, number, number])))
    else if (methods[i] == 'forwardPacket')
        console.log(router.forwardPacket())
    else if (methods[i] == 'getCount')
        console.log(router.getCount(...(data[i] as [number, number, number])))
}
console.log(router.packets)
console.log(router.set)
</script>
<template></template>
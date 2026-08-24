<script setup lang="ts">
class TopVotedCandidate {
    private persons: number[]
    private times: number[]
    private mapPerson = new Map<number, number>()
    private leaders: number[] = []
    constructor(persons: number[], times: number[]) {
        this.persons = persons
        this.times = times
        let prevWin = -1
        let prevWinCount = 0
        for (let i = 0; i < this.persons.length; i++) {
            const curPerson = (this.mapPerson.get(this.persons[i]) || 0) + 1
            this.mapPerson.set(this.persons[i], curPerson)
            if (curPerson >= prevWinCount) {
                prevWinCount = curPerson
                prevWin = this.persons[i]
            }
            this.leaders.push(prevWin)
        }
        console.log(this.mapPerson)
        console.log(this.leaders)
    }

    q(t: number): number {
        let left = 0
        let right = this.times.length - 1
        while (left < right) {
            let mid = Math.ceil((left + right) / 2)
            if (this.times[mid] <= t) left = mid
            else right = mid - 1
        }
        console.log(t, this.times[left])
        return this.leaders[left] || 0
    }
}

// const persons = ["TopVotedCandidate", "q", "q", "q", "q", "q", "q", "q", "q", "q", "q"]
// const times = [[[0, 0, 1, 1, 2], [0, 67, 69, 74, 87]], [4], [62], [100], [88], [70], [73], [22], [75], [29], [10]]
const persons = ["TopVotedCandidate", "q", "q", "q", "q", "q", "q"]
const times = [[[0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30]], [3], [12], [25], [15], [24], [8]]
// const persons = ["TopVotedCandidate", "q", "q", "q", "q", "q", "q", "q", "q", "q", "q"]
// const times = [[[0, 1, 2, 2, 1], [20, 28, 29, 54, 56]], [28], [53], [57], [29], [29], [28], [30], [20], [56], [55]]
const topVotedCandidate = new TopVotedCandidate(times[0][0] as number[], times[0][1] as number[])
let answer: number[] = []
for (let i = 1; i < persons.length; i++) {
    answer.push(topVotedCandidate.q(times[i][0] as number))
}
/**
 * Your TopVotedCandidate object will be instantiated and called as such:
 * var obj = new TopVotedCandidate(persons, times)
 * var param_1 = obj.q(t)
 */
</script>
<template>
    {{ answer }}<br />

    [null,0,0,1,1,0,0,0,1,0,0]
    911. 在线选举
    算术评级: 7
    第 103 场周赛
    Q4
    同步题目状态

    2001
    相关标签
    premium lock icon
    相关企业
    给你两个整数数组 persons 和 times 。在选举中，第 i 张票是在时刻为 times[i] 时投给候选人 persons[i] 的。

    对于发生在时刻 t 的每个查询，需要找出在 t 时刻在选举中领先的候选人的编号。

    在 t 时刻投出的选票也将被计入我们的查询之中。在平局的情况下，最近获得投票的候选人将会获胜。

    实现 TopVotedCandidate 类：

    TopVotedCandidate(int[] persons, int[] times) 使用 persons 和 times 数组初始化对象。
    int q(int t) 根据前面描述的规则，返回在时刻 t 在选举中领先的候选人的编号。

    示例：

    输入：
    ["TopVotedCandidate", "q", "q", "q", "q", "q", "q"]
    [[[0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30]], [3], [12], [25], [15], [24], [8]]
    输出：
    [null, 0, 1, 1, 0, 0, 1]

    解释：
    TopVotedCandidate topVotedCandidate = new TopVotedCandidate([0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30]);
    topVotedCandidate.q(3); // 返回 0 ，在时刻 3 ，票数分布为 [0] ，编号为 0 的候选人领先。
    topVotedCandidate.q(12); // 返回 1 ，在时刻 12 ，票数分布为 [0,1,1] ，编号为 1 的候选人领先。
    topVotedCandidate.q(25); // 返回 1 ，在时刻 25 ，票数分布为 [0,1,1,0,0,1] ，编号为 1 的候选人领先。（在平局的情况下，1 是最近获得投票的候选人）。
    topVotedCandidate.q(15); // 返回 0
    topVotedCandidate.q(24); // 返回 0
    topVotedCandidate.q(8); // 返回 1

    [null,1,2,1,2,2,1,2,0,1,2]


    提示：

    1 <= persons.length <=5000 times.length==persons.length 0 <=persons[i] < persons.length 0 <=times[i] <=109 times
        是一个严格递增的有序数组 times[0] <=t <=109 每个测试用例最多调用 104 次 q </template>
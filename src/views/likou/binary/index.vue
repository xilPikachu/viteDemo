<script setup lang="ts">
const arr = [0, 1, 3, 5, 7, 7, 7, 8, 8, 10, 11]
const left = ref(0)
const mid = ref(0)
const right = ref(arr.length - 1)
const target = 5
const result = ref<number | null>(null)
const finished = ref(false)
type BinaryGenerator = Generator<void, number, unknown>
type SearchMethod = 'confirm' | 'lastMin' | 'lastMinOrEqual' | 'firstMax' | 'firstMaxOrEqual'
const currentMethod = ref<SearchMethod>('lastMinOrEqual')

// 获取确认数
function* getConfirmNum(
    arr: number[],
    target: number,
): BinaryGenerator {
    while (left.value <= right.value) {
        mid.value = Math.floor((left.value + right.value) / 2)
        // 中间值等于目标值，找到，返回下标
        yield
        if (arr[mid.value] == target) return mid.value
        // 中间值小于目标值，范围缩到中间值右侧，且不包含当前中间值
        else if (arr[mid.value] < target) left.value = mid.value + 1
        else right.value = mid.value - 1
        yield
    }
    // 未找到返回-1
    return -1
}

// 获取距离目标值最近并且小于目标值的数
function* getLastMin(arr: number[], target: number): BinaryGenerator {
    // while (left.value < right.value) {
    //     mid.value = Math.floor((left.value + right.value) / 2)
    //     yield
    //     if (arr[mid.value] < target) left.value = mid.value + 1
    //     else right.value = mid.value
    //     yield
    // }
    let result: number = yield* lowerBound(arr, target)
    return result - 1
}

function* getLastMinOrEqual(arr: number[], target: number): BinaryGenerator {
    let re: number = yield* lowerBound(arr, target + 1)
    return re - 1
}

// 获取第一个大于目标值的数
function* getFirstMax(arr: number[], target: number): BinaryGenerator {
    // 这一套正常使用没有问题，但如果target大于最大值时，返回的是最大值
    // 下面那套返回的是最大值的下一个下标
    // 具体需要看需要获得什么结果
    // while (left.value < right.value) {
    //     mid.value = Math.floor((left.value + right.value) / 2)
    //     yield
    //     if (arr[mid.value] <= target) left.value = mid.value + 1
    //     else right.value = mid.value
    //     yield
    // }
    // while (left.value <= right.value) {
    //     mid.value = Math.floor((left.value + right.value) / 2)
    //     yield
    //     if (arr[mid.value] <= target) left.value = mid.value + 1
    //     else right.value = mid.value - 1
    //     yield
    // }
    // return left.value
    let re = yield* lowerBound(arr, target + 1)
    return re
}

// 获取第一个大于或等于目标值的数
function* lowerBound(arr: number[], target: number): BinaryGenerator {
    // 两个方法
    // while (left.value <= right.value) {
    //     mid.value = Math.floor((left.value + right.value) / 2)
    //     yield
    //     if (arr[mid.value] < target) left.value = mid.value + 1
    //     else right.value = mid.value - 1
    //     yield
    // }
    while (left.value < right.value) {
        mid.value = Math.floor((left.value + right.value) / 2)
        yield
        // if (arr[mid.value] < target) left.value = mid.value + 1
        // else right.value = mid.value
        if (arr[mid.value] >= target) right.value = mid.value
        else left.value = mid.value + 1
        yield
    }
    return left.value
}

function createGenerator(method: SearchMethod): BinaryGenerator {
    if (method === 'lastMin') return getLastMin(arr, target)
    if(method === 'lastMinOrEqual') return getLastMinOrEqual(arr, target)
    if (method === 'firstMax') return getFirstMax(arr, target)
    if (method === 'firstMaxOrEqual') return lowerBound(arr, target)
    return getConfirmNum(arr, target)
}

let binaryGenerator = createGenerator(currentMethod.value)

function startBinary(method: SearchMethod) {
    currentMethod.value = method
    left.value = 0
    right.value = arr.length - 1
    mid.value = 0
    result.value = null
    finished.value = false
    binaryGenerator = createGenerator(method)
}

function nextBinary() {
    const step = binaryGenerator.next()
    if (step.done) {
        result.value = step.value
        finished.value = true
    }
}

</script>
<template class="index">
    <div>{{ arr }}, target: {{ target }}</div>
    <div class="methods">
        <van-button type="warning" @click="startBinary('confirm')">查找确切值</van-button>
        <van-button type="warning" @click="startBinary('lastMin')">最后一个小于 target</van-button>
        <van-button type="warning" @click="startBinary('lastMinOrEqual')">最后一个小于等于 target</van-button>
        <van-button type="warning" @click="startBinary('firstMax')">第一个大于 target</van-button>
        <van-button type="warning" @click="startBinary('firstMaxOrEqual')">第一个大于等于 target</van-button>
    </div>
    <div>当前方法：{{ currentMethod }}</div>
    <div>left: {{ left }}，right: {{ right }}</div>
    <div v-if="left > right">搜索区间已经为空（left 已越过 right）</div>
    <template v-for="(num, index) in arr" :key="index">
        <div class="circle-box">
            <div>{{ index }}</div>
            <div class="circle" :class="{
                red: index >= left && index <= right,
                result: finished && index === result,
            }">
                {{ num }}
            </div>
            <div v-if="index == left" class="zhizhen">left</div>
            <div v-if="index == right" class="zhizhen">right</div>
            <div v-if="index == mid" class="zhizhen">mid</div>
        </div>
    </template>
    <!-- <button :disabled="finished" @click="nextBinary"></button> -->
    <van-button :disabled="finished" @click="nextBinary" type="primary">下一步</van-button>
    <div v-if="finished">
        结果下标：{{ result }}，对应值：{{ result !== null && result >= 0 && result < arr.length ? arr[result] : '不存在' }} </div>
</template>
        <style>
        .circle-box {
            display: inline-block;
            margin-right: .3rem;
            vertical-align: top;
            text-align: center;
            margin-top: 1rem;
        }

        .circle {
            width: 1rem;
            height: 1rem;
            line-height: 1rem;
            text-align: center;
            border-radius: 50%;
            border: 1px solid #333;
            flex-shrink: 0;
        }

        .red {
            background: #f56c6c;
        }

        .result {
            background: #f56c6c;
            box-shadow: 0 0 0 2px #b42318;
        }

        .zhizhen {
            margin-top: .3rem;
        }

        .methods {
            margin: .5rem 0;
        }

        .methods button {
            margin-right: .3rem;
        }











    </style>
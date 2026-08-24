import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Index',
    meta: { title: '首页' },
    component: () => import('@/views/index.vue'),
  },
  {
    path: '/axios',
    name: 'Axios',
    meta: { title: '首页' },
    component: () => import('@/views/axios.vue'),
  },
  {
    path: '/question',
    name: 'Question',
    meta: { title: '问题', parent: '/' },
    component: () => import('@/views/question/index.vue'),
    children: [
      {
        path: 'oa',
        name: 'OA',
        meta: { title: 'OA', parent: '/question' },
        component: () => import('@/views/question/oa.vue'),
      },
    ],
  },
  {
    path: '/numofSubArrays',
    name: 'NumofSubArrays',
    component: ()=>import('@/views/likou/slidingWindow/numofSubArrays.vue')
  },
  {
    path: '/minimumRecolors',
    name: 'MinimumRecolors',
    component: ()=>import('@/views/likou/slidingWindow/minimumRecolors.vue')
  },
  {
    path: '/getAverages',
    name: 'GetAverages',
    component: ()=>import('@/views/likou/slidingWindow/getAverages.vue')
  },
  {
    path: '/maxSum',
    name: 'MaxSum',
    component: ()=>import('@/views/likou/slidingWindow/maxSum.vue')
  },
  {
    path: '/maximumSubarraySum',
    name: 'MaximumSubarraySum',
    component: ()=>import('@/views/likou/slidingWindow/maximumSubarraySum.vue')
  },
  {
    path: '/maxScore',
    name: 'MaxScore',
    component: ()=>import('@/views/likou/slidingWindow/maxScore.vue')
  },
  {
    path: '/binary',
    name: 'BinaryIndex',
    component: ()=>import('@/views/likou/binary/index.vue')
  },
  {
    path: '/binary/searchRange',
    name: 'SearchRange',
    component: ()=>import('@/views/likou/binary/searchRange.vue')
  },
  {
    path: '/binary/searchInsert',
    name: 'SearchInsert',
    component: ()=>import('@/views/likou/binary/searchInsert.vue')
  },
  {
    path: '/binary/search',
    name: 'Search',
    component: ()=>import('@/views/likou/binary/search.vue')
  },
  {
    path: '/binary/nextGreatestLetter',
    name: 'NextGreatestLetter',
    component: ()=>import('@/views/likou/binary/nextGreatestLetter.vue')
  },
  {
    path: '/binary/maximumCount',
    name: 'MaximumCount',
    component: ()=>import('@/views/likou/binary/maximumCount.vue')
  },
  {
    path: '/binary/findTheDistanceValue',
    name: 'FindTheDistanceValue',
    component: ()=>import('@/views/likou/binary/findTheDistanceValue.vue')
  },
  {
    path: '/binary/numSmallerByFrequency',
    name: 'NumSmallerByFrequency',
    component: ()=>import('@/views/likou/binary/numSmallerByFrequency.vue')
  },
  {
    path: '/binary/successfulPairs',
    name: 'SuccessfulPairs',
    component: ()=>import('@/views/likou/binary/successfulPairs.vue')
  },
  {
    path: '/binary/answerQueries',
    name: 'AnswerQueries',
    component: ()=>import('@/views/likou/binary/answerQueries.vue')
  },
  {
    path: '/binary/rangeFreqQuery',
    name: 'RangeFreqQuery',
    component: ()=>import('@/views/likou/binary/rangeFreqQuery.vue')
  },
  {
    path: '/binary/solveQueries',
    name: 'SolveQueries',
    component: ()=>import('@/views/likou/binary/solveQueries.vue')
  },
  {
    path: '/binary/countFairPairs',
    name: 'CountFairPairs',
    component: ()=>import('@/views/likou/binary/countFairPairs.vue')
  },
  {
    path: '/binary/snapshotArray',
    name: 'SnapshotArray',
    component: ()=>import('@/views/likou/binary/snapshotArray.vue')
  },
  {
    path: '/binary/timeMap',
    name: 'TimeMap',
    component: ()=>import('@/views/likou/binary/timeMap.vue')
  },
  {
    path: '/binary/router',
    name: 'Router',
    component: ()=>import('@/views/likou/binary/router.vue')
  },
  // 后续要重新写，二分定区间
  {
    path: '/binary/findClosestElements',
    name: 'FindClosestElements',
    component: ()=>import('@/views/likou/binary/findClosestElements.vue')
  },
  {
    path: '/binary/minLengthAfterRemovals',
    name: 'MinLengthAfterRemovals',
    component: ()=>import('@/views/likou/binary/minLengthAfterRemovals.vue')
  },
  {
    path: '/binary/findSpecialInteger',
    name: 'FindSpecialInteger',
    component: ()=>import('@/views/likou/binary/findSpecialInteger.vue')
  },
  {
    path: '/binary/closestNodes',
    name: 'ClosestNodes',
    component: ()=>import('@/views/likou/binary/closestNodes.vue')
  },
  {
    path: '/binary/maximumBeauty',
    name: 'MaximumBeauty',
    component: ()=>import('@/views/likou/binary/maximumBeauty.vue')
  },
  {
    path: '/binary/topVotedCandidate',
    name: 'TopVotedCandidate',
    component: ()=>import('@/views/likou/binary/topVotedCandidate.vue')
  },
  {
    path: '/binary/minimumTime',
    name: 'MinimumTime',
    component: ()=>import('@/views/likou/binary/minimumTime.vue')
  },
  {
    path: '/binary/smallestDivisor',
    name: 'SmallestDivisor',
    component: ()=>import('@/views/likou/binary/smallestDivisor.vue')
  },
  {
    path: '/binary/minSpeedOnTime',
    name: 'MinSpeedOnTime',
    component: ()=>import('@/views/likou/binary/minSpeedOnTime.vue')
  },
  {
    path: '/binary/shipWithinDays',
    name: 'ShipWithinDays',
    component: ()=>import('@/views/likou/binary/shipWithinDays.vue')
  },
  {
    path: '/binary/minEatingSpeed',
    name: 'MinEatingSpeed',
    component: ()=>import('@/views/likou/binary/minEatingSpeed.vue')
  },
  {
    path: '/binary/maximumCandies',
    name: 'MaximumCandies',
    component: ()=>import('@/views/likou/binary/maximumCandies.vue')
  },
  {
    path: '/binary/maximumRemovals',
    name: 'MaximumRemovals',
    component: ()=>import('@/views/likou/binary/maximumRemovals.vue')
  },
  {
    path: '/binary/minAbsoluteSumDiff',
    name: 'MinAbsoluteSumDiff',
    component: ()=>import('@/views/likou/binary/minAbsoluteSumDiff.vue')
  },
  {
    path: '/binary/getTriggerTime',
    name: 'GetTriggerTime',
    component: ()=>import('@/views/likou/binary/getTriggerTime.vue')
  },
  {
    path: '/binary/minimumK',
    name: 'MinimumK',
    component: ()=>import('@/views/likou/binary/minimumK.vue')
  },
  {
    path: '/binary/minNumberOfSeconds',
    name: 'MinNumberOfSeconds',
    component: ()=>import('@/views/likou/binary/minNumberOfSeconds.vue')
  },
  {
    path: '/binary/minTime',
    name: 'MinTime',
    component: ()=>import('@/views/likou/binary/minTime.vue')
  },
  {
    path: '/binary/findRadius',
    name: 'FindRadius',
    component: ()=>import('@/views/likou/binary/findRadius.vue')
  },
  {
    path: '/binary/repairCars',
    name: 'RepairCars',
    component: ()=>import('@/views/likou/binary/repairCars.vue')
  },
  {
    path: '/binary/minDays',
    name: 'MinDays',
    component: ()=>import('@/views/likou/binary/minDays.vue')
  },
  {
    path: '/binary/separateSquares',
    name: 'SeparateSquares',
    component: ()=>import('@/views/likou/binary/separateSquares.vue')
  },
  {
    path: '/binary/earliestSecondToMarkIndices',
    name: 'EarliestSecondToMarkIndices',
    component: ()=>import('@/views/likou/binary/earliestSecondToMarkIndices.vue')
  },
  {
    path: '/binary/hIndex',
    name: 'HIndex',
    component: ()=>import('@/views/likou/binary/hIndex.vue')
  },
  {
    path: '/binary/maxNumOfMarkedIndices',
    name: 'MaxNumOfMarkedIndices',
    component: ()=>import('@/views/likou/binary/maxNumOfMarkedIndices.vue')
  },
  {
    path: '/binary/maximumLength',
    name: 'maximumLength',
    component: ()=>import('@/views/likou/binary/maximumLength.vue')
  },
]

const router = createRouter({
  routes,
  history: createWebHashHistory(),
})

router.afterEach((to) => {
  // 设置title
  document.title = typeof to.meta.title == 'string' ? to.meta.title : ''
})

export default router

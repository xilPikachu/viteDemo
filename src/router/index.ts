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

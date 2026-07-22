import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Index',
    meta: { title: '首页' },
    component: () => import('@/views/index.vue'),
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
]

const router = createRouter({
  routes,
  history: createWebHistory(import.meta.env.BASE_URL),
})

router.afterEach((to) => {
  // 设置title
  document.title = typeof to.meta.title == 'string' ? to.meta.title : ''
})

export default router

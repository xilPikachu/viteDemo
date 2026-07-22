declare module '*.vue'{
    import type { DefineComponent } from 'vue'
    const component: DefineComponent<{},{},any>
    export default component
}
/**
 * <{},{},any>
 * props---父组件传进来的属性
 * emits---子组件发出的事件
 * slots---其它插槽等
 */
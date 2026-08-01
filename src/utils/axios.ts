import axios, { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";

const baseUrl = 'http://16.163.9.142:9587/oa-admin'
const token = 'eyJhbGciOiJIUzUxMiJ9.eyJsb2dpbl9wYXlyZXBheV91c2VyX2tleSI6IjBkYjMwZGZhLTRjNDQtNGZhZi1iN2Y2LTM2ODcyYzY1YTUzNCJ9.tdPxRAZe3aV_9yzY_-YveIboT0PWE4UfvDQmmenkcqnvHvsRmEber25RY_oG2M-XmEJ_KwutwbuMlGnEwcy6Eg'

let instance = axios.create({
    baseURL: baseUrl,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    },
})

instance.interceptors.request.use(baseInterceptorsRequest, (error: AxiosError) => {
    console.error(error.message)
    return Promise.reject(error)
})

instance.interceptors.response.use(baseInterceptorsResponse, (error: AxiosError) => {
    console.error(error?.status, error?.message)
    return Promise.reject(error)
})

function baseInterceptorsRequest(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    // 处理数据类型，如果是formdata，要去掉"application/json"，formdata会放在data中
    if (Object.prototype.toString.call(config.data) === '[object FormData]') {
        delete config.headers["Content-Type"]
    }
    // 接口中headers另外传isToken时，不添加token，其它时候都加入token
    if (config.headers.isToken != false) {
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
}

// 响应统一处理
function baseInterceptorsResponse(response: AxiosResponse) {
    const { data } = response
    const { code, msg } = data
    if (code === 200) {
        return data
    } else if (code === 401) {
        console.log('重新登录')
    } else {
        console.log(code, msg)
    }
    return Promise.reject(new Error(msg || 'Error'))
}

// 第二个实例
let otherInstance = axios.create({
    baseURL: 'https://www.baidu.com',
    timeout: 100,
})
otherInstance.interceptors.request.use(config => {
    config = baseInterceptorsRequest(config)
    // 添加其它业务逻辑
    console.log('otherInstance')
    return config
}, (error: AxiosError) => Promise.reject(error))
otherInstance.interceptors.response.use(baseInterceptorsResponse, (error: AxiosError) => Promise.reject(error))

// 文件上传
export function uploadFile(url: string, file: File, fileName = 'file', data: Record<string, any> = {}) {
    const formdata = new FormData()
    formdata.append(fileName, file)
    Object.keys(data).forEach(key => {
        formdata.append(key, data[key])
    })
    return instance.request({
        url,
        method: 'post',
        data: formdata
    })
}


export { instance, otherInstance }

/**
 * @baseURL
 * @isToken
 * baseURL默认共用一个
 * 如果某个接口需要有自己的baseurl，可以在请求头中添加，会将默认值覆盖掉
 * 如果某个接口不需要传token，则添加isToken: false，在拦截器中进行判断
 * axios.request({
 *   url: '/captchaImage',
 *   method: 'post',
 *   headers: {
 *     isToken: false,
 *   },
 *   baseURL: 'other BaseUrl',
 *   data: params
 * })
 */

/**
 * @instance
 * 默认文件会暴露一个实例instance，
 * 如果有多个baseURL或者配置不同，可以另外创建一个实例，多个实例暴露出去，分别调用即可
 * 每个示例对应自己的拦截器，需要各自拦截
 * 共同的业务逻辑可以抽出来封装成一个公共方法，公共方法返回拦截的参数config
 * 
 * 每个实例的拦截逻辑，调用公共方法后，config赋值，在下面继续添加相应逻辑
 */
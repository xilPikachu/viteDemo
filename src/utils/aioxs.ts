/**
 * aioxs - 异步工具集
 * 包含防抖、节流、延时器等常用工具函数
 */

// ==================== Debounce 防抖 ====================

export interface DebounceOptions {
  /** 防抖等待时间（毫秒），默认 300 */
  delay?: number
  /** 立即执行：在等待开始前立即执行一次 */
  immediate?: boolean
}

/**
 * 防抖函数
 * 在指定的延迟时间内，只有没有新触发时才执行
 */
export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  options: DebounceOptions = {}
): {
  (...args: Parameters<T>): void
  cancel(): void
  flush(): void
} {
  const { delay = 300, immediate = false } = options
  let timer: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null
  let lastThis: unknown = null

  const result = function (this: unknown, ...args: Parameters<T>) {
    lastArgs = args
    lastThis = this

    if (timer === null) {
      // 首次调用
      if (immediate) {
        fn.apply(this, args)
      }
      timer = setTimeout(() => {
        fn.apply(lastThis, lastArgs!)
        timer = null
      }, delay)
    } else {
      clearTimeout(timer)
      timer = setTimeout(() => {
        fn.apply(lastThis, lastArgs!)
        timer = null
      }, delay)
    }
  } as any

  // 取消方法
  result.cancel = function () {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
  }

  // 立即执行方法
  result.flush = function () {
    if (timer !== null) {
      if (!immediate) {
        fn.apply(lastThis, lastArgs!)
      }
      clearTimeout(timer)
      timer = null
    }
  }

  return result
}

// ==================== Throttle 节流 ====================

export interface ThrottleOptions {
  /** 节流间隔时间（毫秒），默认 300 */
  interval?: number
  /** leading: 是否在开始时就执行，默认 true */
  leading?: boolean
  /** trailing: 是否在结束时执行，默认 true */
  trailing?: boolean
}

/**
 * 节流函数
 * 在指定的间隔时间内，最多只执行一次
 */
export function throttle<T extends (...args: any[]) => void>(
  fn: T,
  options: ThrottleOptions = {}
): {
  (...args: Parameters<T>): void
  cancel(): void
  flush(): void
} {
  const {
    interval = 300,
    leading = true,
    trailing = true,
  } = options

  let timer: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null
  let lastThis: unknown = null
  let lastExecTime: number = 0
  let isExecuting = false

  const result = function (this: unknown, ...args: Parameters<T>) {
    lastArgs = args
    lastThis = this

    const now = Date.now()
    const remaining = interval - (now - lastExecTime)

    if (remaining <= 0 || remaining > interval) {
      // 可以执行
      if (timer !== null) {
        clearTimeout(timer)
        timer = null
      }

      if (lastExecTime === 0 && !leading) {
        // 第一次不执行，等待 trailing
        lastExecTime = now
      } else {
        fn.apply(this, args)
        lastExecTime = now
      }
    } else if (trailing && timer === null) {
      // 等待区间结束后执行
      timer = setTimeout(() => {
        fn.apply(lastThis, lastArgs!)
        timer = null
        lastExecTime = Date.now()
      }, remaining)
    }
  } as any

  result.cancel = function () {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    lastExecTime = 0
    isExecuting = false
  }

  result.flush = function () {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    fn.apply(lastThis, lastArgs!)
    lastExecTime = Date.now()
  }

  return result
}

// ==================== Sleep 延时器 ====================

/**
 * 返回 Promise 的延时函数
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// ==================== Abortable 可取消的 Promise ====================

export interface AbortableOptions {
  signal?: AbortSignal
}

/**
 * 将普通 Promise 包装为可取消的版本
 * @example
 *   const { promise, abort } = abortable(fetchData())
 *   abort() // 取消
 */
export function abortable<T>(
  promise: Promise<T>,
  options: AbortableOptions = {}
): { promise: Promise<T> } & { abort: (reason?: Error) => void; cancelled: Promise<Error> } {
  let cancel: (reason?: Error) => void
  const cancelled = new Promise<Error>((_, reject) => {
    cancel = reject
  })

  const originalAbort = options.signal?.addEventListener
  if (originalAbort) {
    options.signal.addEventListener('abort', () => cancel!(new Error('Aborted by signal')))
  }

  const wrappedPromise = promise.then(
    (result) => result,
    (error) => {
      if (error?.name !== 'AbortError' && !(error instanceof DOMException) && error!.message !== 'Aborted by signal') {
        throw error
      }
      return Promise.reject(error)
    }
  )

  return {
    promise: wrappedPromise,
    abort: cancel!,
    cancelled,
  }
}

// ==================== Retry 重试 ====================

export interface RetryOptions {
  /** 最大重试次数，默认 3 */
  maxRetries?: number
  /** 每次重试的间隔（毫秒），默认 1000 */
  interval?: number
  /** 是否指数退避，默认 false */
  exponentialBackoff?: boolean
}

/**
 * 异步重试
 * @example
 *   const data = await retry(async () => {
 *     const res = await fetch('/api/data')
 *     if (!res.ok) throw new Error('failed')
 *     return res.json()
 *   }, { maxRetries: 3 })
 */
export async function retry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxRetries = 3,
    interval = 1000,
    exponentialBackoff = false,
  } = options

  let lastError: unknown
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error
      if (i < maxRetries) {
        const waitTime = exponentialBackoff
          ? interval * Math.pow(2, i)
          : interval
        await sleep(waitTime)
      }
    }
  }
  throw lastError
}

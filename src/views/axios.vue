<script setup lang="ts">
import {
  instance as request,
  otherInstance as otherInstance,
  uploadFile,
} from '@/utils/axios'
const img = ref()
const params = new FormData()
params.append('username', 'name')
params.append('num', '1')
request
  .request({
    url: '/captchaImage',
    method: 'post',
    headers: {
      isToken: false,
    },
    data: params,
  })
  .then((res) => console.log(res))
// otherInstance.request({
//     url: '/captchaImage',
//     method: 'get',
// })
// .then(res=>{
//     img.value = res.data.img
// })
function upload(event: Event) {
  const input = event.target as HTMLInputElement
  const files = input?.files
  if (!files || files.length <= 0) return
  const file = files[0]
  console.log(file)
  uploadFile('/file/upload', file).then(res=>{
    console.log(res)
  })
}
</script>
<template>
  <img :src="'data:image/gif;base64,' + img" alt="" />
  <input type="file" name="" id="" @change="upload" />
</template>

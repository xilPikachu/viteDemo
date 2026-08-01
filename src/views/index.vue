<script setup>
const Img = ref(null)
async function copyImg() {
  let url = 'https://oahand.s3.ap-south-1.amazonaws.com/png/480216348367278081.png'
  try {
    const blob = await fetch(url, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      referrerPolicy: "no-referrer",
      headers: {
        Accept: "image/*,*/*;q=0.8",
      }
    }).then((response) => response.blob())
    const image = await createImageBitmap(blob)
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth || image.width;
    canvas.height = image.naturalHeight || image.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);
    const pngblob = await new Promise((resolve, reject) => {
      canvas.toBlob(
        result => result
          ? resolve(result)
          : reject(new Error('PNG 转换失败')),
        'image/png',
      )
    })
    await navigator.clipboard.write([new ClipboardItem({ ['image/png']: pngblob })])
    console.log('图片已复制')
  } catch (error) {
    console.log(error)
    console.log('复制失败，请检查浏览器权限')
  }
}
</script>

<template>
  <div class="component-name" @click="copyImg">复制</div>
  <img ref="Img" src="https://oahand.s3.ap-south-1.amazonaws.com/png/480216348367278081.png" alt="">
</template>

<style scoped>
.component-name {}
</style>

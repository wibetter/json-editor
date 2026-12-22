/*
 * 定义图片字段的初始地址和显示尺寸，默认锁定宽高比，上传后保存图片资源地址。
 */

export const initIMGData = {
  title: '图片',
  type: 'image',
  default: '', // 默认值
  description: '上传图片', // 字段项的说明和描述
  imgWidth: 200, // 图片默认的宽度，单位默认px
  imgHeight: 200, // 图片默认的高度，单位默认px
  imgRatioReadOnly: true, // 图片宽高比例是否可调整
};

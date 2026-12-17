# joye-g6s2

《佳宜时光》六年级下学期（G6-S2），35 篇原创儿童校园成长故事。骨架来自 joye-g6s1。

## 这一册讲什么

- 三月一日开学，寒假功课只有一样：带一个最好的问题来。问题银行开出最后一季的账本；陈老师也开始兑现那句存了一年的承诺——“等你们毕业那天，我答。”
- 春分那天再量一次影子：八十一厘米半。春分、夏至、秋分、冬至，再加上这一年的春分——一条影子，画完了一个圆。
- 毕业课程一页一页开始：毕业树、同学录、毕业照、最后一堂课；三比三的两所学校，问题银行开分行的约定一天一天近了。
- 家里的弟弟于清华从两岁九个月长到三岁：六月一日三岁生日，问题本写到第三册，他开始问“姐姐走了，谁给我上课”。
- 六月，毕业考试、毕业典礼、结业式；陈老师带完这届就退休；七封信，一封一封收进那个空盒子。
- 最后一页：什么带走，什么留下。问题银行暑假对账，初中的门在九月等着。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5184
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4184
```

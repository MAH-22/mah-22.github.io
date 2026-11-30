# ZDYZ Unofficial

曾都一中（曾都区第一高级中学）的非官方学生站点。

- 线上：<https://hizdyz.github.io/>
- 纯静态，GitHub Pages 直接托管，无构建、无后端、无账号
- 维护者是学生，**与学校官方无关**；信息以学校正式通知为准

做这个站的起因很简单：住读生一周摸不到手机，老师发在群里的调课、放假、考试安排常常传不到；校园墙上的失物招领刷两天就沉了。把这些整理到一页上，手机能开，教室大屏也能开。

---

## 目录结构

```
index.html        首页（放假倒计时 + 天气 + 今日 + 通知 + 入口）
notices.html      通知列表（按 7 天内 / 更早分组）
timetable.html    课表（按班级）
materials.html    资料
lost.html         失物招领（7 天自动隐藏）
search.html       全站搜索
about.html        关于
poster.html       宣传长图（截图用，不在导航里）
404.html          404

theme.css         设计变量（配色/圆角/间距/字体）
base.css          通用组件（卡片、列表、标签、导航）
board.css         大屏断点（≥1200px，希沃一体机等）
mail-guide.css/js 发邮件分步引导
page-nav.js       页面切换动画 + 主题记忆

data/             所有内容都在这里，改内容不用碰代码
assets/lost/      失物图片
```

---

## 数据文件

改内容只需要动 `data/` 下的 JSON。

| 文件 | 管什么 |
|---|---|
| `site.json` | 站名、投稿邮箱、放假配置、年级、网址 |
| `notices.json` | 今日事项、通知、小道消息 |
| `schedule.json` | 班级课表 |
| `materials.json` | 资料 |
| `lost.json` | 失物招领 |

### site.json

```json
{
  "contact": { "mail": "suyulin1596@gmail.com" },
  "holiday": {
    "name": "月休",
    "start": "2026-11-30T10:45:00+08:00",
    "return": "2026-12-02T12:30:00+08:00",
    "termStart": "2026-09-01T08:00:00+08:00"
  },
  "grades": [
    { "id": "g1", "name": "高一", "holiday": { "text": "12 月 12–13 日", "start": "2026-12-12" } },
    { "id": "g3", "name": "高三", "default": true }
  ],
  "url": { "primary": "hizdyz.github.io", "backup": "", "repo": "https://github.com/..." }
}
```

- `holiday.start` 留空 = 首页显示「未得到放假通知」
- 时间是**字面时间**：写 `10:45` 就显示 10:45，不跟着访客时区变
- 各年级单独安排写在 `grades[].holiday`，没写的年级显示「暂无消息」

### notices.json

```json
{
  "updated": "2026-11-30",
  "today": [
    { "tag": "放假", "text": "高三月休：第 3 节后走", "note": "第 3 节 10:00–10:45", "end": "10:45", "warn": false }
  ],
  "news": [
    {
      "id": "n0",
      "tag": "校方",
      "title": "本次月休安排：11 月 30 日放假，12 月 2 日返校",
      "source": "学校",
      "date": "11-30",
      "grade": "高三",
      "summary": "一、放假时间……\n二、返校时间……",
      "link": "https://mp.weixin.qq.com/…"
    }
  ],
  "rumors": [
    { "text": "据说 1 月 30 号放假", "src": "班主任群", "date": "11-29" }
  ]
}
```

### schedule.json

```json
{
  "days": ["周一", "周二", "周三", "周四", "周五"],
  "periods": ["第1节", "第2节", "…"],
  "classes": [
    { "id": "g3-1", "grade": "高三", "name": "高三(1)班",
      "rows": [["语文", "数学|英语", "物理", "化学", "生物"]] }
  ]
}
```

### materials.json

```json
{
  "items": [
    { "title": "高三数学一轮复习讲义", "subject": "数学", "grade": "高三",
      "type": "讲义", "size": "PDF · 3.2MB", "date": "11-26", "url": "https://…" }
  ]
}
```

### lost.json

```json
{
  "note": "定期同步校园墙（墙墙）· 也接受邮件投稿",
  "items": [
    { "kind": "寻找", "title": "白色围脖", "place": "后山 · 挂在树上",
      "date": "11-29", "contact": "捡到请联系墙墙", "status": "进行中",
      "imgs": ["assets/lost/scarf-1.jpg"], "note": "原主已回武汉，回校再取" }
  ]
}
```

---

## 录入规范

### 通用

- **只录能确认的**。来源说不清、时间说不清的，进 `rumors`，不进 `news`
- 日期统一 `MM-DD`；跨年自己核对一下年份
- 联系方式**只留班级或姓名**，不写手机号、不写身份证号
- 图片压到 200KB 以内、宽度 1000px 够用；露脸照片一律打码或只截物品
- 不收录：成绩排名、对老师的点名评价、任何需要账号密码的内容

### 通知（news）

- 标题写清「什么事 + 什么时候」，别用《关于……的通知》这种只有格式没有信息的写法
- `summary` 保留原文的条目结构（一、二、三），删掉「尊敬的家长朋友」这类客套
- `grade` 标范围：`全校` / `高三` / `高一高二`。不写按全校算
- 放假、调课、月考这类**默认只当某一届**，除非通知里明确说全校
- 有原文链接的放 `link`，展开后会显示「查看原文」

### 小道消息（rumors）

- **必须**写 `src`（来源：班主任群 / 贴吧 / 家长群）和 `date`
- 页面上会自动加「以上均未经证实，仅供参考」，不要自己写「据说」「可能有」

### 课表（schedule）

- 一个班一条，`rows` 是「节次 × 天」的二维数组
- 走班的那节写成 `"物理|化学"`，页面会渲染成两个色块
- 没录的班 `rows: []`，页面显示「暂未得到信息」，不要填假课表

### 资料（materials）

- 必须能说清来源；`url` 暂时没有就写 `"#"`
- 版权归作者，收到下架请求立刻删——页面底部的说明就是承诺

### 失物（lost）

- `date` 决定什么时候消失：**只显示 7 天内**，过期自动隐藏，不用手动删
- `kind` 只有两个值：`寻找` / `拾到`
- `imgs` 是数组，可以多张；**不点开不加载**，所以放心放图
- `contact` 写「送到高二(8)班」这种可执行的，别写「请联系失主」
- `note` 用来补充进展（比如「原主已回武汉」），会显示成橙色小字

---

## 怎么改

**方式一：网页改（推荐）**

1. 打开 <https://github.com/hizdyz/hizdyz.github.io>
2. 进 `data/`，点对应 JSON 文件 → 右上角铅笔图标
3. 改完拉到下面点 `Commit changes`

一分钟内 GitHub Pages 自动重新部署，刷新页面就生效。

**方式二：本地改**

```bash
git clone git@github.com:hizdyz/hizdyz.github.io.git
# 改文件
git commit -am "content: …"
git push origin main
```

JSON 语法错一个逗号整页就没数据，改完最好在浏览器里刷一眼。

---

## 技术说明

- 无构建步骤，改完直接推
- 设计变量集中在 `theme.css`，换配色/圆角只改这一个文件，详见 [THEME.md](THEME.md)
- 断点：手机默认，`≥1200px` 进大屏模式（三栏首页、全宽课表、胶囊导航、关闭毛玻璃）
- 首页天气来自 [Open-Meteo](https://open-meteo.com/)（免费、无需 key），体感温度，缓存 1 小时
- 访客数据一律不采集，没有埋点

## 已知问题

- GitHub Pages 在国内时快时慢，偶尔打不开，属于线路问题。备用托管（腾讯 EdgeOne Pages）在准备中

# 漫游·校园 · 燕园十景

第十八组互动展览　｜　2026 年 12 月 17 日融合版

[打开在线展览](https://richardnove.github.io/roaming-campus/) · [开始燕园十景](https://richardnove.github.io/roaming-campus/journey/) · [观看三分钟宣传片](https://richardnove.github.io/roaming-campus/media/walk.mp4?v=1217ex)

离线使用时，将整个文件夹解压后，用 Chrome 或 Edge 打开 [index.html](index.html)。展览、游戏和宣传片可离线运行。资料出处链接需要联网。

## 试玩

- 进入「开始漫游」后，直接选「自动漫步」可以从二教一路走到西校门，首次全程约五分钟。想先看新场景，可以点第三张图「燕南暖光」，选择服装后进入漫游。按 E 或停留片刻，仙草面前的竹径会亮起一圈圈灯光。
- 方向键或 A / D 行走，V 切换步速，Shift 临时加速，空格切换自动漫步。E 与猫互动，M 打开选景与照片，数字键 1–9 和 0 直达十景，P 保存原画面，H 收起界面。手机可按住屏幕上的方向键，轻点猫咪或互动按钮，横屏能看见更宽的风景。
- 在「选景」中可直接换景，在「我的照片」中可重看已收集的画面。手记内还有通往相邻展区的按钮，在分区手记里可以回到十景。四格图标用于更换角色或路线，房子图标返回展览。
- 从指定站点出发会更新位置与天色，保留已拍照片。十张集齐后，可在选站页点「自动重游全程」。重游保留第一次拍到的照片。「重新散步」二次确认后才清空该路线的手记。

## 展示与材料

在展览目录中打开「展览手记」阅读策展原文。「空间设计」包含展览结构、场地图、动线、各单元的互动与音效，点击示意图可看大图。

| 内容 | 入口 |
| --- | --- |
| 三分钟宣传片 | [陪猫走到天黑](media/walk.mp4)，1280 × 720，24 fps，H.264 + AAC |
| 十景游戏 | [进入十景](journey/index.html)，含五只猫、燕南园环灯与西校门夜景 |
| 分区漫游 | [进入分区](walk/index.html)，包括未名湖畔、教学楼外、北大的猫 |
| 实机档案 | 展览目录 → 素材档案 → 十景实录，点选照片可跳转到游戏 |
| 十景数据 | [CSV](media/route.csv) · [JSON](media/route.json)，记录地点、猫、动作及实机截图，JSON 另含手记 |
| 早期设计 | [四十幅习作](studies/index.html) · [构图数据](media/studies.csv) · [原八景版](eight/index.html) |
| 展陈资料 | [主视觉](media/poster.jpg) · [空间方案](media/venue.jpg) · [互动与音画清单](media/scenes.csv) |

宣传片以十景游戏的自动漫步为基础，程序按互动时刻选取片段，切换三套服装，叠加地点、字幕和片头片尾，配乐沿用合成的《湖边散步》。游戏允许自由停留，游玩时长和影片时长不同。

## 版本说明

十景采用 psychologister 的 [weiming-gallery 主分支提交 c0d29b2](https://github.com/psychologister/weiming-gallery/tree/c0d29b2a42f8c0c771a56a325af46eb116b8dc12/walk)，保留新版画层、人物动作、五只猫的行为、灯光和声音。融合部分包括角色外观、选站、展区往返、重游、图集及影片。可查阅[猫与地标的来源](https://github.com/psychologister/weiming-gallery/blob/c0d29b2a42f8c0c771a56a325af46eb116b8dc12/walk/fieldnotes.md)。

三展区在 [b33530e](https://github.com/psychologister/weiming-gallery/tree/b33530ea6d9c0cb40fe6411a789a4c9f51abcab2) 基础上扩展，八景保留 [df75942](https://github.com/psychologister/weiming-gallery/tree/df75942ab78fa6018bc425a14bc6052da51ebef7/walk)。十一景版的站点和结尾不同，原版独立留存。此包使用十景主线，终点为西校门。

手记存于当前浏览器。十景使用独立的存档名，旧十一景照片不会自动迁入。不同设备、浏览器、离线文件或线上地址之间不保证共享进度。若浏览器限制本地存储，可用相机按钮另存照片。

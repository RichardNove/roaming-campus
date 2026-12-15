// Text and per-room configuration. Replace the working exhibition copy here.
window.rooms=[
 ['lake','未名湖畔','frame0','沿着湖岸走过六处风景。轻触水面，听鱼跃出水的声音，和橘猫等到第一颗星出现。'],
 ['ginkgo','教学楼外','frame4','下课铃声渐渐远了。在两排树之间停一会儿，看风把一片银杏叶送到掌心。'],
 ['garden','北大的猫','frame6','在草坪边放慢脚步。橘子、墨点和桂皮各自守着一段小路，等一位愿意蹲下来的朋友。']
]
window.chapters=[
 ['about','展览手记','book'],['poster','主视觉','art'],['film','宣传短片','play'],['data','素材档案','stack'],
 ['plan','空间设计','map'],['walk','互动漫游','paw'],['ai','AI 创作录','spark'],['audio','声音收集','sound']
]
window.pages={
 about:`<h2 id="sectionTitle">我们为什么想散步</h2>
 <p>上一次穿过校园，却没有赶着去哪里，是什么时候？</p>
 <img src="media/frame9.jpg" alt="傍晚的湖心岛与鲁斯亭">
 <h3>把课表之外的几分钟，还给自己</h3>
 <p>同一条路，早八时只记得红绿灯和还有多远，下课后却会发现猫把尾巴搭在了长椅上。我们想把这些容易错过的片刻，留给在校园里忙碌的人，也留给第一次走进燕园的人。</p>
 <p>《漫游：校园》借鉴了 teamLab Borderless 自由游览的思路。三个单元不设先后顺序，猫会出现在不同的地方。你可以停下、折返，或只是坐在屏幕前，看湖水一点点变暗。</p>
 <div class="three">${rooms.map(([key,name,img,text],i)=>`<section><img src="media/${img}.jpg" alt="${name}"><h3>${name}</h3><p>${text}</p><button data-room="${i}" class="link">走进这里 ↗</button></section>`).join('')}</div>
 <h3>十次停步，五位朋友</h3>
 <img src="media/stop-Y61.jpg" alt="燕南园六十一号院，仙草在亮灯的竹径边等候">
 <p>从二教的花架下出发，跟着扭蛋机去校史馆看蜻蜓。在燕南园蹲下来时，仙草面前的小灯会沿着竹径一盏盏亮起。再往前，丑橘在塔影里等你，山花守着荷叶下的鱼。最后一站是西校门，银杏叶落在吹雪的脚边。</p>
 <button class="link" data-page="ten">翻阅十景实录 →</button>
 <p class="fine">十景中的猫取材于不同时期的校园记忆，游戏对时间、地点与互动做了艺术编排。</p>
 <a class="link" href="https://github.com/psychologister/weiming-gallery/blob/18d3e22b64194ef3f8c98b19dc835e7627aa6998/walk/fieldnotes.md" target="_blank" rel="noopener">查看猫咪与地标资料 ↗</a>
 <h3>从选片到行走</h3>
 <p>最初的 40 张构图让我们可以分开讨论色彩、树影和人在画面里的尺度。小组觉得背书包的人看起来还在赶课，于是人物换上轻便的衣服。之后把地标、岸线、草木和人物分别绘制，让远处的塔移动得慢一点，近处的草掠过得快一点。把人物画进水里的最后一步，留给每一帧去做。</p>
 <div class="note"><p>湖畔的日照随走过的最远距离推进，折返时天色不会倒流。光源、地标间距和转弯方向经过艺术编排，分区漫游中的猫名与行为为虚构设定。</p></div>
 <h3>第十八组 · 协作分工</h3><p>策展组负责策展框架、主视觉与空间方案。技术组负责网页、游戏、宣传短片、声音和数据整合。全组共同整理素材与 AI 使用记录。</p>
 <p class="fine">以上为小组约定的分工。展览版中的海报、配乐、演示片与空间图为依据现有材料制作的方案稿。</p>`,
 poster:`<div class="split"><a href="media/poster.jpg" target="_blank"><img src="media/poster.jpg" alt="漫游校园主视觉海报"></a><div><h2 id="sectionTitle">湖边的最后一束光</h2><h3>展览主视觉</h3><p>远处是博雅塔，近处是一只等着被摸头的橘猫。夕阳把桥和岸边的两道影子连在一起。我们选了人蹲下来的瞬间，作为这场散步的邀请。</p><p class="fine">基于 E08 的分层重绘 · 1800 × 2550 px</p><a class="go" download="漫游校园-主视觉.jpg" href="media/poster.jpg">下载海报 ↓</a></div></div>`,
 film:`<h2 id="sectionTitle">陪猫走到天黑</h2><p>从二教的花架到西门的银杏，五只猫陪你走过燕园的十处风景。</p><video playsinline controls preload="metadata" poster="media/cover.jpg?v=18d3e22" src="media/walk.mp4?v=18d3e22" aria-label="漫游校园三分钟游戏宣传片"></video><div class="row"><a class="link" href="media/walk.mp4?v=18d3e22" download="漫游校园-宣传片.mp4">下载影片 ↓</a><button class="link" data-page="walk">亲自走一走 →</button></div><p class="fine">03:00　·　1280 × 720　·　24 fps　·　燕园十景实机画面剪辑，采用合成配乐。</p>`,
 plan:`<h2 id="sectionTitle">一条可以折返的路</h2><p>沿展厅的长轴展开。入口处先听到湖水，经过银杏叶投影，再来到猫常出没的草地。三个单元之间保留通路，观众可以从中段进入。</p>
 <img src="media/plan.svg" alt="建议路线由湖畔到教学楼再到草坪，允许沿途折返">
 <p class="fine">空间概念图 · 三个单元相互连通，金色线条表示建议路线。现场尺寸以实地测量为准。</p>
 <a class="link" download href="media/plan.svg">下载分区示意图 ↓</a>
 <div class="three"><section><h3>01　未名湖畔</h3><p>约 2 分钟。弧墙前的空地保留给停步的人。下侧墙面投出长卷，地面沿墙投水纹，靠近时水鸟飞起。</p></section><section><h3>02　教学楼外</h3><p>约 1–2 分钟。北侧长墙展现红窗灰瓦，顶置投影在通路洒下银杏。位置传感器将一片叶子落在停留者身旁。</p></section><section><h3>03　北大的猫</h3><p>约 2–3 分钟。右端墙面延展草坪，地投呈现猫的活动。停留即可触发靠近，不方便蹲下的观众也能参与。</p></section></div>
 <div class="note"><p>空间演示使用键盘或触摸代替现场位置输入。拟在投影上方布置深度传感器，按区定向播放环境声。实体安装前仍需现场复核投距、照度、通行净宽和疏散口。</p></div>`,
 ai:`<h2 id="sectionTitle">人怎样参与一张画</h2><p>同一种树影，可以用来遮住路口，也可以让人停下来。小组把讨论留在了每一次取舍里。</p>
 <div class="split"><img src="studies/images/E08.jpg" alt="原构图中的背包学生"><img src="media/frame0.jpg" alt="重绘后轻装的角色"></div>
 <p class="fine">左图为原始选片 E08，右图为湖畔实机画面。两个取景点不同，重点比较人物造型。</p>
 <h3>构思与选片</h3><p>小组在策展讨论中使用 GPT 辅助构思。组员选择自由漫游的交互方式，在候选画面中确认绘本式光影，提出去掉书包、调整肤色、增加服装选择，并参考助教意见把注意力放在猫身上。</p>
 <h3>从图层到互动</h3><p>本次整合使用 OpenAI Codex 阅读群聊、课程文件与 GitHub 仓库。根据组员提醒，检查协作分支，沿用已有的步态、湖景、水面反射和手记。新增教学楼、草坪、服装、展览页面、合成音轨及演示片。程序绘景使用 Node.js、Canvas 和 SVG。互动由本地规则驱动，无需在线模型。</p>
 <h3>十景版的整合与核对</h3><p>协作者重新编排了校史馆、燕南园和湖岸的顺序。Codex 依据主分支的站点编号接入三套服装与分区漫游，按游戏中的实际停步时刻记录十张画面，整理对应的地点、互动和猫名。自动测试检查十站的相册计数与重载结果。旧版照片留在原路线，避免把风车的照片记成新竹径。</p>
 <h3>我们保留了哪些限制</h3><p>太阳与景物为构图服务。三个展区的猫咪为创作设定，声音由程序合成。短片用程序控制自动漫步，截取十段游戏画面，添加字幕并配乐。本页只描述已知讨论与本次制作，个人工具、采纳情况和反思应以各自的记录为准。</p>
 <a class="link" href="https://github.com/psychologister/weiming-gallery/tree/18d3e22b64194ef3f8c98b19dc835e7627aa6998" target="_blank" rel="noopener">协作项目与绘画源码 ↗</a>`,
 audio:`<h2 id="sectionTitle">闭上眼，听一会儿</h2><p>风、鸟和水声之间，偶尔能听见一串琴音。打开环境声，或分别试听四种回应。</p>
 <img src="media/frame1.jpg" alt="树影里飞出的白燕">
 <div class="row"><button class="go" id="env">开启环境声</button><button class="link" data-cue="lamps">竹径亮灯</button><button class="link" data-cue="bird">白燕</button><button class="link" data-cue="fish">水花</button><button class="link" data-cue="pet">猫的呼噜</button></div>
 <h3>短片配乐 · 湖边散步</h3><audio controls preload="none" src="media/score.mp3"></audio><p class="fine">本版使用 Web Audio 与数值合成的声音，没有使用校园实录。配乐含五声音阶旋律、风声、鸟鸣与呼噜声。</p><a class="link" download href="media/score.mp3">下载配乐 ↓</a>`
}


window.routeNotes=[["T02", "花架初晴", "二教 · 下沉庭院", "蹲下等扭蛋机", "扭蛋机"], ["H01", "荷池照影", "校史馆 · 荷花池", "和扭蛋机看蜻蜓", "扭蛋机"], ["Y61", "燕南暖光", "燕南园 · 61 号院", "和仙草点亮小径", "仙草"], ["A05", "塔影初见", "西岸望塔", "摸摸丑橘", "丑橘"], ["B07", "林隙惊燕", "西南岸 · 钟亭下", "和丑橘看燕子", "丑橘"], ["C01", "莲叶听鱼", "西南湾 · 远望北岸四斋", "和山花看鱼", "山花"], ["C06", "蓝荫寻伴", "南岸林径", "向仙草招手", "仙草"], ["E07", "柳岸归舟", "东北岸 · 岛桥与石舫", "和仙草听晚钟", "仙草"], ["D05", "一岛秋光", "北岸 · 回望湖心岛", "接一片落叶", "仙草"], ["W01", "西门秋灯", "西校门 · 银杏树下", "向吹雪伸手", "吹雪"]];

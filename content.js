// The waveform columns are measured from the audio that is played, one row per clip.
const soundList = {"lake":{"label":"单元一 · 背景音","title":"未名湖畔","short":"湖水与鸟鸣","bars":[9,14,12,11,14,14,13,7,5,5,5,6,6,5,5,13,12,11,10,11,15,12,11,10,9,6,6,5,5,5,11,12,11,11,14,11,11,5,5,6,5,5,6,10,12,11,11,13,11,11,10,5,5,6,5,5,8,13,13,4],"length":20.062},"garden":{"label":"单元二 · 背景音","title":"北大的猫","short":"风声与呼噜","bars":[2,3,5,6,7,13,13,10,9,13,11,11,10,8,12,10,11,8,15,13,9,9,7,6,8,6,6,5,4,6,5,8,9,10,9,6,6,6,6,7,7,7,7,7,7,6,5,7,7,7,8,7,14,10,7,6,4,5,3,2],"length":15.047},"ginkgo":{"label":"单元三 · 背景音","title":"教学楼外","short":"风声与鸟鸣","bars":[11,12,12,14,12,10,11,11,12,9,11,13,13,12,13,12,11,11,11,11,10,12,13,12,12,13,14,13,13,12,10,11,11,12,10,13,11,14,12,11,10,12,11,11,11,11,12,13,11,11,12,12,11,12,15,13,6,6,5,3],"length":7.053},"H01":{"label":"荷池照影 · 互动","title":"蜻蜓振翅","short":"蜻蜓振翅","bars":[2,5,8,9,10,10,10,11,10,11,10,12,12,9,10,12,10,11,12,15,14,14,15,12,11,15,13,13,10,13,10,10,10,10,11,10,12,10,10,11,13,12,14,12,12,11,10,10,13,13,8,10,11,12,14,11,10,8,6,2],"length":5.747},"B07":{"label":"林隙惊燕 · 互动","title":"燕子叫","short":"燕子叫","bars":[2,2,2,2,2,2,4,5,4,3,6,10,4,9,6,3,6,5,12,14,6,9,15,9,11,5,3,2,2,2,2,2,3,8,7,6,4,8,14,8,10,11,6,4,10,8,7,4,4,7,4,2,5,5,3,3,6,3,2,2],"length":3.892}}
function listeningRow(key,compact=false){
 const item=soundList[key]
 if(!item)return ''
 const bars=item.bars.map((v,i)=>'<path d="M'+(i*4+2)+' '+(16-v)+'v'+(2*v)+'"/>').join('')
 const wave='<svg viewBox="0 0 240 32" preserveAspectRatio="none" aria-hidden="true">'+bars+'</svg>'
 const title=compact?item.short:item.title
 return `<div class="track ${compact?'mini':''}" data-track="${key}">
  <button class="listen" aria-label="播放${item.title}" aria-pressed="false">
   <i aria-hidden="true"></i><span>${compact?'':'<small>'+item.label+'</small>'}<strong>${title}</strong></span></button>
  <div class="scrub">${wave}<div class="played">${wave}</div>
   <input type="range" min="0" max="${item.length}" step="0.1" value="0" aria-label="${item.title}播放进度">
  </div>
  <span class="elapsed">${clockTime(item.length)}</span>
  <audio preload="none" src="${CampusAudio.path(key)}" aria-label="${item.title}"></audio>
 </div>`
}
function clockTime(seconds){
 const n=Math.round(seconds)
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
}

// Exhibition copy and digital room configuration.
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
 about:`<div class="essay">
 <span class="kicker">展览手记　／　第十八组</span>
 <h2 id="sectionTitle">漫游·校园</h2>
 <p class="sub">展览主题的呈现与思考</p>
 <img class="spread" src="media/stop-E07.jpg?v=1217ex" alt="柳岸归舟，夕霞映在未名湖的水面上">
 <div class="prose"><h3>选题背景</h3><p>大学生日常面临较多的学业与生活压力。在校园中，大部分空间被赋予了明确的功能，比如教室用于上课、道路用于通行。而本展览的核心目的，是为大学生提供一个纯粹放松的治愈空间。我们希望观众放下日常的焦虑，以“无目的”的状态重新走进校园里那些美丽的非功能空间。</p><p>为了实现这种治愈体验，本展览借鉴了 teamLab《Borderless》的理念，做到“无地图、无固定路线、无任务”，将北大校园抽象为扁平空间，观众以“靠近”和“停留”作为极低门槛的互动，在自由探索中舒缓心情。</p>
 <h3>目标观众</h3><p>由于本展览主要以北大的场景为设计理念，所以展览首先面向的是北大的学生；另外，依据本展览的理念，其他任何希望获得放松体验的人群也都是目标观众。</p><h3>观看体验</h3><p>本展览的核心理念是放松以及治愈，所以我们希望观众在自由探索中放空自己，舒缓平时紧绷的情绪，在熟悉的场景中留意到一些随性的小美好（只是我们设计了一些小美好，并不强制观众留意到），感受漫游带来的放松感。</p>
 <div class="row"><button data-page="plan" class="go">查看空间设计 →</button><button class="link" data-page="poster">欣赏主视觉</button></div></div></div>`,
 poster:`<div class="artwork">
 <a class="print" href="media/poster.jpg?v=1217ex" target="_blank" rel="noopener" aria-label="查看原图，漫游·校园主视觉"><img src="media/poster.jpg?v=1217ex" alt="一场没有边界的校园漫游。林间阳光穿过树冠，女孩和橘猫仰望飞鸟，脚下倒影落在水面。"></a>
 <div><span class="kicker">第十八组　／　主视觉海报</span>
 <h2 id="sectionTitle">漫游·校园</h2><p class="sub">一场没有边界的校园漫游</p>
 <p>以“无目的”的状态重新走进校园里那些美丽的非功能空间</p>
 <p class="fine">JPG　·　1546 × 2245 px</p>
 <div class="row"><a class="go" download="漫游·校园-主视觉.jpg" href="media/poster.jpg?v=1217ex">下载海报 ↓</a><a class="link" href="media/poster.jpg?v=1217ex" target="_blank" rel="noopener">查看原图 ↗</a></div></div></div>`,
 film:`<h2 id="sectionTitle">陪猫走到天黑</h2><p>从二教的花架到西门的银杏，五只猫陪你走过燕园的十处风景。</p><video playsinline controls preload="metadata" poster="media/cover.jpg?v=1217ex" src="media/walk.mp4?v=1217ex" aria-label="漫游校园三分钟游戏宣传片"></video><div class="row"><a class="link" href="media/walk.mp4?v=1217ex" download="漫游校园-宣传片.mp4">下载影片 ↓</a><button class="link" data-page="walk">亲自走一走 →</button></div><p class="fine">03:00　·　1280 × 720　·　24 fps　·　燕园十景实机画面剪辑，采用合成配乐。</p>`,
 plan:`<div class="venue">
 <span class="kicker">空间设计　／　漫游·校园</span><h2 id="sectionTitle">展览内容与结构</h2>
 <p>三个单元由两处过渡区相连。你可以在任意一处停留，也可以随时折返。</p>
 <div class="venueIndex" role="group" aria-label="跳到各单元"><button data-jump="lake"><b>03</b>未名湖畔 ↓</button><button data-jump="cats"><b>04</b>北大的猫 ↓</button><button data-jump="hall"><b>05</b>教学楼外 ↓</button></div>
 <section id="floor" tabindex="-1" class="floor"><figure><a href="media/venue.jpg" target="_blank" rel="noopener" aria-label="查看大图，展区平面图，1 入口、2 出口、3 未名湖畔、4 北大的猫、5 教学楼外、6 和 7 过渡区"><img src="media/venue.jpg" alt="展区平面图，1 入口、2 出口、3 未名湖畔、4 北大的猫、5 教学楼外、6 和 7 过渡区"></a><figcaption>展区布局　／　原始场地图　·　<a href="media/venue.jpg" target="_blank" rel="noopener">查看大图 ↗</a></figcaption></figure>
 <div><h3>场地设置</h3>
 <h4>观展动线</h4><p>① 入口　② 出口</p><p>不设固定观展路线。入口处展示整体布局，方便观众选择想去的展区。</p>
 <h4>展区布局</h4><p>③ 未名湖畔　④ 北大的猫　⑤ 教学楼外</p>
 <h4>自然过渡区</h4><p>⑥ 衔接草地和小路，⑦ 衔接草地和通路。墙面和地面的投影让相邻场景自然过渡。</p>
 <a class="link" download="漫游·校园-展区布局.jpg" href="media/venue.jpg">下载场地图 ↓</a></div></section>
 <div class="note"><p>展厅以投影为主，用图像、影像与声音营造氛围。长椅、玩偶和地毯方便观众停留休息。下方三幅图由 AI 辅助生成，用于说明展陈设想。网页中的分区漫游可体验相应主题，互动细节与展厅方案有所不同。</p></div>
 <section id="lake" class="unit" tabindex="-1"><div class="unitTitle"><div><span class="kicker">单元一　／　展区 03</span><h3>未名湖畔</h3></div><button data-jump="floor">返回场地图 ↑</button></div>
 <div class="composition"><figure><a href="media/venue-lake.webp" target="_blank" rel="noopener" aria-label="查看大图，日落时的环形湖面投影，观众俯身触碰水纹，两把长椅朝向博雅塔"><img src="media/venue-lake.webp" alt="日落时的环形湖面投影，观众俯身触碰水纹，两把长椅朝向博雅塔"></a><figcaption>未名湖畔　／　AI 展馆示意图　·　<a href="media/venue-lake.webp" target="_blank" rel="noopener">查看大图 ↗</a></figcaption></figure><div><p>墙面投影未名湖与博雅塔的扁平剪影，颜色随时间缓慢变化（场景呈现晨、午、昏、临近夜晚的不同色彩）。观众走近博雅塔时，水鸟投影从博雅塔方向飞过。观众靠近未名湖，水面泛起涟漪，观众走远后涟漪自然消散。</p><p>单元中另设置2只猫咪（仙草、丑橘）的投影，随机出现。单元内根据背景放两把长椅（设计参考北大未名湖边长椅）。</p><p class="soundline"><b>音效设置</b>　鸟鸣、水浪和树叶轻轻晃动的声音。</p>${listeningRow('lake',true)}<button class="link" data-room="0">体验分区漫游 →</button></div></div></section>
 <section id="cats" class="unit" tabindex="-1"><div class="unitTitle"><div><span class="kicker">单元二　／　展区 04</span><h3>北大的猫</h3></div><button data-jump="floor">返回场地图 ↑</button></div>
 <div class="composition"><figure><a href="media/venue-cats.webp" target="_blank" rel="noopener" aria-label="查看大图，竹林和草地的投影环绕观众，角落里有两只大型猫咪玩偶"><img src="media/venue-cats.webp" alt="竹林和草地的投影环绕观众，角落里有两只大型猫咪玩偶"></a><figcaption>北大的猫　／　AI 展馆示意图　·　<a href="media/venue-cats.webp" target="_blank" rel="noopener">查看大图 ↗</a></figcaption></figure><div><p>单元内设置大草坪、竹林以及教学楼的综合场景，地面墙面投影配合，墙面可以延展草坪和竹林的投影。设置7只猫咪投影，2只投影在墙上，5只地投，呈现猫咪的活动场景。观众停留可触发猫咪投影的靠近与互动。</p><p>猫咪设计主要参考雪风、雷雨、大狸、墨云、夕云、麻糖、蒜香鸡，但互动会与它们的实际性格有出入，猫咪的互动和靠近有一部分是两脚兽的臆想！</p><p>单元二设计暖光，使该单元整体温度略高，营造温暖的氛围。单元内放置两只大型猫咪玩偶，观众可以触摸、倚靠。单元内放置软草地地毯（材质偏软即可，比如青绿色毛绒地毯，不用真草地）。</p><p class="soundline"><b>音效设置</b>　风吹过草地和竹林，伴着猫咪的呼噜声。</p>${listeningRow('garden',true)}<button class="link" data-room="2">体验分区漫游 →</button></div></div></section>
 <section id="hall" class="unit" tabindex="-1"><div class="unitTitle"><div><span class="kicker">单元三　／　展区 05</span><h3>教学楼外</h3></div><button data-jump="floor">返回场地图 ↑</button></div>
 <div class="composition"><figure><a href="media/venue-hall.webp" target="_blank" rel="noopener" aria-label="查看大图，教学楼前的银杏落叶投影，白帆绕着观众和树干活动"><img src="media/venue-hall.webp" alt="教学楼前的银杏落叶投影，白帆绕着观众和树干活动"></a><figcaption>教学楼外　／　AI 展馆示意图　·　<a href="media/venue-hall.webp" target="_blank" rel="noopener">查看大图 ↗</a></figcaption></figure><div><p>呈现教学楼外的景观，教学楼，通路以及树（银杏树以及其他树都有）的结合场景。顶置投影在通路洒下银杏叶。位置传感器将一片叶子落在停留者身旁。此单元设置1只猫咪（白帆），在银杏树下活动，靠近会绕着银杏树以及人转圈。</p><p>单元内放置一把长椅，位于银杏树投影附近。</p><p class="soundline"><b>音效设置</b>　树叶随风而动，配以舒缓的背景音。</p>${listeningRow('ginkgo',true)}<button class="link" data-room="1">体验分区漫游 →</button></div></div></section></div>`,
 ai:`<h2 id="sectionTitle">人怎样参与一张画</h2><p>同一种树影，可以用来遮住路口，也可以让人停下来。小组把讨论留在了每一次取舍里。</p>
 <div class="split"><img src="studies/images/E08.jpg" alt="原构图中的背包学生"><img src="media/frame0.jpg" alt="重绘后轻装的角色"></div>
 <p class="fine">左图为原始选片 E08，右图为湖畔实机画面。两个取景点不同，重点比较人物造型。</p>
 <h3>构思与选片</h3><p>小组在策展讨论中使用 GPT 辅助构思。组员选择自由漫游的交互方式，在候选画面中确认绘本式光影，提出去掉书包、调整肤色、增加服装选择，并参考助教意见把注意力放在猫身上。</p>
 <h3>从风格素材到展馆示意图</h3><p>小组用 ChatGPT 和即梦制作风格素材及展馆示意图。组员以已有的风格图和预期展陈效果为参考，每轮查看生成结果，调整描述，再从候选图中选出空间设计页的三幅示意图。</p>
 <h3>展览手记的文字整理</h3><p>组员向 ChatGPT 说明展览理念，请它精简展览背景的表述。小组再对照原意修改文字，确定手记中的选题背景。</p>
 <h3>从图层到互动</h3><p>本次整合使用 OpenAI Codex 阅读群聊、课程文件与 GitHub 仓库。根据组员提醒，检查协作分支，沿用已有的步态、湖景、水面反射和手记。新增教学楼、草坪、服装、展览页面、合成音轨及演示片。程序绘景使用 Node.js、Canvas 和 SVG。互动由本地规则驱动，无需在线模型。</p>
 <h3>十景版的整合与核对</h3><p>协作者更新了十景路线、柳岸夕霞、人物步态和选景相册，加入三档步速。Codex 依据主分支的站点编号接入三套服装与分区漫游，按游戏中的实际停步时刻记录十张画面，整理对应的地点、互动和猫名。自动测试检查十站的相册计数与重载结果。旧版照片留在原路线，避免把风车的照片记成新竹径。</p>
 <h3>把声音放回场景</h3><p>组员提供声音并标明单元和互动位置。Codex 依据展览手记匹配场景，提取试听波形，并在游戏中调整循环接缝和相对音量。声音收集页保留了五段素材原声。</p>
 <h3>我们保留了哪些限制</h3><p>太阳与景物为构图服务。网页分区漫游中的猫咪为创作设定，组员提供了三段背景音和两段互动音效。脚步、竹径亮灯等提示音由程序合成。短片用程序控制自动漫步，截取十段游戏画面，添加字幕并配乐。本页只描述已知讨论与本次制作，个人工具、采纳情况和反思应以各自的记录为准。</p>
 <a class="link" href="https://github.com/psychologister/weiming-gallery/tree/c0d29b2a42f8c0c771a56a325af46eb116b8dc12" target="_blank" rel="noopener">协作项目与绘画源码 ↗</a> <a class="link" href="https://github.com/psychologister/weiming-gallery/blob/c0d29b2a42f8c0c771a56a325af46eb116b8dc12/walk/fieldnotes.md" target="_blank" rel="noopener">十景游戏的猫咪与地标 ↗</a>`,
 audio:`<span class="kicker">声音收集　／　漫游·校园</span>
 <h2 id="sectionTitle">听见燕园</h2>
 <p class="soundIntro">听湖水拍岸，听草地边的呼噜声，也听一只蜻蜓掠过荷叶。点击播放，拖动波形可以回听。</p>
 <h3 class="audioHeading"><small>01</small>单元背景音</h3>
 <div>${['lake','garden','ginkgo'].map(key=>listeningRow(key)).join('')}</div>
 <h3 class="audioHeading"><small>02</small>场景互动音效</h3>
 <div>${['H01','B07'].map(key=>listeningRow(key)).join('')}</div>
 <p class="fine">以上五段由第十八组提供。漫游时背景音随场景切换，蜻蜓振翅和燕子叫在对应的互动中响起。</p>
 <h3 class="audioHeading"><small>03</small>游戏合成音效</h3>
 <p class="fine">点下方音效，听听它和首页环境声搭配的效果。<button id="env"></button></p>
 <div class="row soundControls"><button class="link" data-cue="lamps">竹径亮灯</button><button class="link" data-cue="bird">白燕</button><button class="link" data-cue="fish">水花</button><button class="link" data-cue="pet">猫的呼噜</button></div>
 <h3 class="audioHeading"><small>04</small>短片配乐 · 湖边散步</h3>
 <audio controls preload="none" src="media/score.mp3" aria-label="短片配乐，湖边散步"></audio>
 <p class="fine">三分钟合成配乐，五声音阶的旋律中穿插着风声、鸟鸣和呼噜声。</p><a class="link" download href="media/score.mp3">下载配乐 ↓</a>`
}


window.routeNotes=[["T02", "花架初晴", "二教 · 下沉庭院", "蹲下等扭蛋机", "扭蛋机"], ["H01", "荷池照影", "校史馆 · 荷花池", "和扭蛋机看蜻蜓", "扭蛋机"], ["Y61", "燕南暖光", "燕南园 · 61 号院", "和仙草点亮小径", "仙草"], ["A05", "塔影初见", "西岸望塔", "摸摸丑橘", "丑橘"], ["B07", "林隙惊燕", "西南岸 · 钟亭下", "和丑橘看燕子", "丑橘"], ["C01", "莲叶听鱼", "西南湾 · 远望北岸四斋", "和山花看鱼", "山花"], ["C06", "蓝荫寻伴", "南岸林径", "向仙草招手", "仙草"], ["E07", "柳岸归舟", "东北岸 · 岛桥与石舫", "和仙草听晚钟", "仙草"], ["D05", "一岛秋光", "北岸 · 回望湖心岛", "接一片落叶", "仙草"], ["W01", "西门秋灯", "西校门 · 银杏树下", "向吹雪伸手", "吹雪"]];

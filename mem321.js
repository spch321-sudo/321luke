/* 321聖經講義 · 記在心裡（mem321.js，路加福音）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["馬利亞怎樣回應天使的話？",38,38], cloze: ["使女","照你的話"],
       keys: [["信","馬利亞聽見天使的話，願意相信並順服","1:26–38"],["讚","馬利亞與撒迦利亞都開口讚美神","1:46–55, 68–79"],["開","撒迦利亞的口開了，稱頌神","1:57–66"]],
       pic: "一位年輕女子低頭站在微光中，雙手放在胸前，面前有天使的光，窗外是拿撒勒的小城。" },
  2: { ask: ["天使說，牧羊人要看見的記號是甚麼？",12,12], cloze: ["大衛的城","救主"],
       keys: [["生","救主生在大衛的城，臥在馬槽裡","2:1–14"],["傳","牧羊人把天使的話傳開，歸榮耀與神","2:15–20"],["長","耶穌的智慧和身量，並神和人喜愛他的心都增長","2:40–52"]],
       pic: "夜晚的野地，牧羊人抬頭看見天上的光，遠處伯利恆的馬槽裡，有一個包著布的嬰孩。" },
  3: { ask: ["天上來的聲音說甚麼？",22,22], cloze: ["愛子","喜悅"],
       keys: [["悔","約翰呼召人悔改，結出與悔改相稱的果子","3:3–14"],["洗","耶穌受洗，聖靈降臨，天開了","3:21–22"],["愛","父神說：你是我的愛子，我喜悅你","3:22"]],
       pic: "約旦河邊，耶穌從水中上來，天開了一道光，一隻鴿子形狀的光落在他身上。" },
  4: { ask: ["耶穌讀完經卷，對會堂裡的人說甚麼？",21,21], cloze: ["今天","應驗"],
       keys: [["試","耶穌在曠野受試探，用神的話回答","4:1–13"],["靈","主的靈在我身上，用膏膏我","4:18"],["釋","被擄的得釋放，受壓制的得自由","4:18–19"]],
       pic: "拿撒勒的會堂裡，耶穌手持展開的以賽亞書卷，眾人定睛看他，窗外有光照進來。" },
  5: { ask: ["耶穌對長大痲瘋的人說甚麼？",13,13], cloze: ["不要怕","得人"],
       keys: [["網","依從耶穌的話，把網撒在水深之處","5:1–11"],["潔","耶穌伸手摸大痲瘋，說「我肯，你潔淨了吧」","5:12–16"],["起","癱子被罪赦免，起來拿褥子回家","5:17–26"]],
       pic: "湖上兩隻船裝滿了魚，網幾乎要裂開，西門伏在耶穌膝前，遠處是晨光。" },
  6: { ask: ["耶穌說，我們要怎樣像天父一樣？",36,36], cloze: ["慈悲","你們的父"],
       keys: [["主","人子是安息日的主，在安息日行善","6:1–11"],["愛","愛仇敵，善待他們，要慈悲像天父","6:27–36"],["基","聽了耶穌的話就去行，根基立在磐石上","6:46–49"]],
       pic: "平地上許多人圍著耶穌，遠處有一間蓋在磐石上的房子，大水沖過來，卻屹立不動。" },
  7: { ask: ["耶穌對那個女人說甚麼，赦免她？",48,48], cloze: ["赦免","愛多"],
       keys: [["信","百夫長只要耶穌說一句話，僕人就好了","7:1–10"],["憐","耶穌憐憫寡婦，使她的兒子復活","7:11–17"],["愛","罪人的女人用眼淚與香膏愛耶穌","7:36–50"]],
       pic: "法利賽人家的席上，一個女人跪在耶穌腳前，淚水落在他的腳上，香膏瓶打開，滿屋是香氣。" },
  8: { ask: ["耶穌說，落在好土裡的是怎樣的人？",15,15], cloze: ["誠實善良","忍耐"],
       keys: [["土","撒種的比喻，四種土代表四種心","8:4–15"],["風","耶穌斥責風浪，風浪就平靜了","8:22–25"],["起","耶穌拉著睚魯女兒的手：女兒，起來吧","8:40–56"]],
       pic: "一塊翻鬆的好土上，麥苗結出滿滿的穗子，旁邊有路旁的飛鳥、磐石與荊棘。" },
  9: { ask: ["耶穌說，甚麼樣的人不配進神的國？",62,62], cloze: ["定意","耶路撒冷"],
       keys: [["餵","耶穌用五個餅兩條魚餵飽五千人","9:10–17"],["認","彼得說：你是神所立的基督","9:18–22"],["向","耶穌定意向耶路撒冷去，也呼召人跟從","9:23–27,51"]],
       pic: "山坡上，五千人一排排坐在草地，耶穌舉起五個餅，遠處的山路通向耶路撒冷。" },
  10: { ask: ["律法師說誰是那位鄰舍，耶穌對他說甚麼？",37,37], cloze: ["只有一件","上好的福分"],
       keys: [["差","主差遣七十個人兩個兩個出去","10:1–20"],["鄰","好撒馬利亞人，動了慈心，上前照應","10:25–37"],["一","不可少的只有一件，就是坐在主腳前聽他的道","10:38–42"]],
       pic: "一條下耶利哥的山路，一位旅人用油和酒包紮倒地的傷者，另一邊屋裡馬利亞坐在耶穌腳前。" },
  11: { ask: ["耶穌教導的禱告中，求甚麼飲食？",3,3], cloze: ["好東西","聖靈"],
       keys: [["禱","求主教導我們禱告，我們在天上的父","11:1–4"],["求","祈求、尋找、叩門，天父要將聖靈給求他的人","11:5–13"],["光","眼睛是身上的燈，要省察裡頭的光","11:33–36"]],
       pic: "一個孩子向父親伸手，父親把一個熱騰騰的餅放進他手中，窗外有一道光照進屋裡。" },
  12: { ask: ["耶穌說，你們的財寶在哪裡，你們的心也怎樣？",34,34], cloze: ["不要懼怕","樂意"],
       keys: [["防","防備法利賽人的酵，就是假冒為善","12:1–12"],["財","財主只為自己積財，神卻稱他無知","12:13–21"],["貴","你們比飛鳥貴重，不要憂慮，只要求他的國","12:22–34"]],
       pic: "一位財主站在漲滿的倉房前，旁邊田野上烏鴉自在飛翔，百合花在風中開著。" },
  13: { ask: ["耶穌對那個彎腰十八年的女人說甚麼？",12,12], cloze: ["亞伯拉罕","解開她的綁"],
       keys: [["悔","你們若不悔改，都要如此滅亡；無花果樹再給一年","13:1–9"],["解","耶穌解開彎腰十八年婦人的綁","13:10–17"],["窄","你們要努力進窄門","13:22–30"]],
       pic: "會堂裡，一位彎腰多年的婦人在耶穌的手下慢慢直起身來，臉上有光。" },
  14: { ask: ["耶穌說，若不撇下一切所有的，就不能作甚麼？",33,33], cloze: ["自高","自卑"],
       keys: [["位","被請的時候坐末位，自卑的必升為高","14:7–11"],["宴","擺設筵席要請貧窮的人；大筵席的比喻","14:12–24"],["算","作門徒要先坐下算計花費","14:25–33"]],
       pic: "一張長桌，末位的座位上坐著一位客人，主人正笑著請他往上座；門外有人被領進來。" },
  15: { ask: ["小兒子醒悟過來，決定要向父親說甚麼？",18,19], cloze: ["死而復活","失而又得"],
       keys: [["羊","牧人撇下九十九隻，去找失去的一隻","15:1–7"],["錢","婦人點燈打掃，細細地找失落的一塊錢","15:8–10"],["子","父親迎接回頭的小兒子，為他設宴","15:11–32"]],
       pic: "一條長路的盡頭，一位老父親張開雙臂跑向衣衫破爛的兒子，遠處桌上擺著宴席。" },
  16: { ask: ["財主和亞伯拉罕之間，有甚麼限定？",26,26], cloze: ["最小的事","忠心"],
       keys: [["忠","在最小的事上忠心，在大事上也忠心","16:10–12"],["主","不能事奉兩個主，不能又事奉神又事奉瑪門","16:13"],["聽","摩西和先知的話可以聽從","16:29–31"]],
       pic: "一扇門外，拉撒路坐在台階旁，門內是擺滿食物的長桌，兩邊的光亮形成強烈對比。" },
  17: { ask: ["耶穌問，潔淨了的有幾個人？",17,17], cloze: ["十個人","那九個"],
       keys: [["饒","弟兄懊悔，就饒恕他，一天七次也要饒恕","17:3–4"],["謝","十個痲瘋病人得潔淨，只有一個回來感謝","17:11–19"],["國","神的國來到不是眼所能見的","17:20–21"]],
       pic: "一條鄉間路，十個人遠遠站著，其中一人折返跪在耶穌腳前，其餘九人的背影越走越遠。" },
  18: { ask: ["瞎子對耶穌說他要甚麼？",41,41], cloze: ["捶著胸","可憐我"],
       keys: [["求","寡婦不斷地來求，要人常常禱告不灰心","18:1–8"],["卑","稅吏謙卑禱告，反倒被算為義","18:9–14"],["見","瞎子呼叫耶穌，說：我要能看見","18:35–43"]],
       pic: "殿裡，稅吏遠遠站在角落低頭捶胸，前面法利賽人昂首站著，一道光落在稅吏身上。" },
  19: { ask: ["撒該對主說，他要怎樣處理自己所有的？",8,8], cloze: ["尋找","拯救"],
       keys: [["找","耶穌尋找撒該，今天救恩到了這家","19:1–10"],["錠","僕人各領一錠銀子，要做生意直到主人回來","19:11–27"],["王","奉主名來的王，騎驢進耶路撒冷","19:28–40"]],
       pic: "耶利哥街上，一棵桑樹上的矮個子男人被樹下的耶穌抬頭叫住，眾人驚訝地看著。" },
  20: { ask: ["那些奸細問耶穌甚麼問題？",22,22], cloze: ["活人的神","人都是活的"],
       keys: [["權","耶穌的權柄來自神，不被人問倒","20:1–8"],["稅","凱撒的物歸給凱撒，神的物歸給神","20:20–26"],["活","神是活人的神，在他那裡人都是活的","20:27–40"]],
       pic: "殿的院子裡，耶穌手拿一枚銀錢向眾人展示，旁邊的文士皺著眉，遠處陽光照著殿的石柱。" },
  21: { ask: ["耶穌說，有人冒他的名來，門徒不要怎樣？",8,8], cloze: ["挺身昂首","得贖"],
       keys: [["獻","窮寡婦把一切養生的都投上了","21:1–4"],["醒","要謹慎、時時警醒，常常祈求","21:34–36"],["昂","你們就當挺身昂首，得贖的日子近了","21:25–28"]],
       pic: "殿裡的奉獻箱前，一位窮寡婦把兩個小錢輕輕放下，耶穌在一旁抬頭看她，背後是夕陽。" },
  22: { ask: ["耶穌對彼得說，你回頭以後要做甚麼？",32,32], cloze: ["祈求","堅固"],
       keys: [["餅","耶穌擘餅、遞杯，設立記念","22:14–20"],["求","主為彼得祈求，叫他不至於失了信心","22:31–34"],["禱","橄欖山上懇切禱告：只要成就你的意思","22:39–46"]],
       pic: "橄欖山的夜裡，耶穌跪在石頭旁禱告，遠處的門徒睡著，天使的光輕輕落在他肩上。" },
  23: { ask: ["百夫長看見所成的事，說甚麼？",47,47], cloze: ["今日","樂園"],
       keys: [["赦","父啊，赦免他們，因為他們不曉得","23:34"],["記","求你記念我，一個犯人最簡單的禱告","23:42"],["樂","今日你要同我在樂園裡了","23:43"]],
       pic: "髑髏地上三個十字架，中間那個上方有牌子，旁邊十字架上的人轉頭望向耶穌，天空一片黑暗。" },
  24: { ask: ["耶穌從哪裡起，為門徒講解聖經？",27,27], cloze: ["講解聖經","火熱"],
       keys: [["空","空墳墓：為甚麼在死人中找活人","24:1–12"],["火","講解聖經的時候，我們的心豈不是火熱的","24:13–35"],["證","你們就是這些事的見證","24:36–49"]],
       pic: "通往以馬忤斯的黃昏路上，兩位旅人與一位同行者圍著一張桌子，桌上有擘開的餅，三個人的臉都被燈火照亮。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^路/, '路加福音 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '路加福音 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【路加福音 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321路加福音講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}

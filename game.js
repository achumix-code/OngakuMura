'use strict';
const $=id=>document.getElementById(id),app=$('app'),pop=$('pop'),music=$('bgm');
const paths={bell:'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5ZM10 20q2 3 4 0M12 3V2',wallet:'M20 7H5a2 2 0 0 1 0-4h13v4M3 5v13a2 2 0 0 0 2 2h15V7M21 11h-5a2.5 2.5 0 0 0 0 5h5ZM16.5 13.5h.1',play:'M7 4L20 12 7 20Z',book:'M12 6Q6 2 2 5V20Q7 17 12 20Q17 17 22 20V5Q17 2 12 6V20',music:'M9 18V5L21 3V16M9 9L21 7M9 18a3.5 2.8 0 1 1 0-.1M21 16a3.5 2.8 0 1 1 0-.1',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01',vol:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',save:'M4 3H17L21 7V21H3V3ZM8 3V9H16V3M7 21V14H17V21',
star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',home:'M2 11L12 3L22 11M5 9V21H19V9M10 21V14H14V21',people:'M15 20v-2a6 5 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 4 0 7M18 14q4 1 4 6',
piano:'M2 5H22V19H2ZM7 5V13M12 5V13M17 5V13M7 16V19M12 16V19M17 16V19',
coffee:'M3 7H17V14Q17 18 13 18H7Q3 18 3 14ZM17 8H19A3 3 0 0 1 19 14H17M2 21H19M7 2V4M12 2V4',
heart:'M12 21L3 12C-2 4 8 0 12 7C16 0 26 4 21 12Z',calendar:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M7 14H9M14 14H16M7 17H9',
bag:'M2 7H22V20H2ZM8 7V3H16V7M2 12H22M12 11V14',send:'M2 3L22 12L2 21L6 12ZM6 12H22',moon:'M21 14A9.5 9.5 0 1 1 10 3A8.5 8.5 0 0 0 21 14Z',menu:'M3 6H21M3 12H21M3 18H21',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6V12L16 14',cup:'M7 3H17V9Q17 15 12 15Q7 15 7 9ZM7 5H3Q3 12 7 12M17 5H21Q21 12 17 12M12 15V21M7 21H17'};
const ic=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>';
const esc=x=>String(x??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
const btn=(label,doit,cls='line',dis=false)=>'<button type="button" class="'+cls+'" onclick="'+doit+'" '+(dis?'disabled':'')+'>'+label+'</button>';
const icon=(label,doit,path,cls='round')=>'<button type="button" aria-label="'+label+'" title="'+label+'" onclick="'+doit+'" class="icon '+cls+'">'+ic(path)+'</button>';
const mentors=[['風間 奏介','自由に試す','雑談から持ち味を引き出す。表現力とやる気が伸びる。','まず、君が好きな音を聞かせてよ。……コーヒー飲んでいい？'],['一ノ瀬 律','一音を磨く','課題の復習には厳しい。個人練習のあとなら練習経験値が多くもらえる。','一度できたね。じゃあ、もう一度。今と同じように。'],['柊 怜司','耳を澄ます','少し謎めいた先生。音楽科目を学ぶと、教えの意味がわかる。','目を閉じて。さっき最後まで響いていたのは、誰の音？']];
const artOrder='サックス 打楽器 フルート クラリネット オーボエ ファゴット ホルン トランペット トロンボーン ユーフォニアム チューバ ヴァイオリン ヴィオラ チェロ コントラバス ハープ ピアノ 声楽'.split(' ');
const percussion=['スネア','マリンバ'];
const inst=artOrder.flatMap(x=>x==='打楽器'?percussion:[x]);
const isPercussion=major=>percussion.includes(major);
const otherDrum=major=>major==='スネア'?'マリンバ':'スネア';
const isPractice=k=>k==='practice'||k==='secondPractice';
const practiceMajor=k=>k==='secondPractice'?otherDrum(s.major):s.major;
const drumPair=major=>'本専攻は'+major+'。'+otherDrum(major)+'も練習し、実技試験では両方を演奏するよ。';
const drumExam=i=>isPercussion(s.major)&&[15,39,47,55,63,71].includes(i)&&!(i===55&&s.flags.general);
function nextDrumExam(){return Object.keys(exams).map(Number).find(n=>n>=s.i&&drumExam(n))}
function practiceChoice(){
 if(!isPercussion(s.major)||s.plan.length>=2)return;
 const choices=['practice','secondPractice'].map(k=>{
  const major=practiceMajor(k),primary=k==='practice',count=Number(s.drums?.[k])||0;
  return btn(majorArt(major)+'<span><b>'+major+'</b> <em>'+(primary?'本専攻':'もう一つの課題')+'</em><small>'+(major==='スネア'?'左右の粒とロール':'音板の響きと和音')+'　累計 '+count+'回</small></span>',"add('"+k+"')",'line option drumChoice')
 }).join('');
 const exam=nextDrumExam();
 const prep=exam===undefined?'':'<div class="note"><b>'+exams[exam][0]+'の準備</b><p>'+['practice','secondPractice'].map(k=>practiceMajor(k)+(s.drums?.[k+'Ready']?' ✓':s.plan.includes(k)?' 予定あり':' 未練習')).join('　')+'</p>両方を１回ずつ練習すると評価に＋2点。試験ごとに準備しよう。</div>';
 popup('どっちを練習する？','<div class="col">'+choices+'<small>１枠につき１楽器。どちらも演奏技術の経験値が貯まるよ。</small>'+prep+'</div>')
}
function trainDrum(k){
 const d=s.drums??={};
 d[k]=(Number(d[k])||0)+1;d[k+'Ready']=true;
 const instrument=practiceMajor(k);
 return instrument==='スネア'?'スティックの跳ね返りを感じながら、小さな音でもロールが途切れないようにした。':'マレットの間隔を調整して、和音の中から旋律が浮かび上がるまで弾いた。'
}
// Pre-split saves keep their state and generic scheduled practice becomes the chosen primary.
function pickOldMajor(i,a){
 const snapshot=JSON.stringify(a);
 const options=percussion.map((name,n)=>btn(majorArt(name)+'<span>'+name+'専攻<small>'+otherDrum(name)+'も練習する</small></span>','confirmOldMajor('+n+')','line option drumChoice')).join('');
 popup('本専攻を選ぼう','<div class="col"><b>記録 '+(i+1)+'　'+esc(a.name)+'</b><p>今の技術・経験値と進み具合はそのまま。予定に入っている個人練習は、選んだ本専攻の練習になるよ。</p>'+options+btn('戻る','slots(false)')+'</div>');
 oldMajorChoice={i,snapshot}
}
let oldMajorChoice=null;
function confirmOldMajor(n){
 if(!oldMajorChoice||![0,1].includes(n))return;
 const {i,snapshot}=oldMajorChoice;oldMajorChoice=null;
 const a=read(i,null);
 if(!a||a.major!=='打楽器'||JSON.stringify(a)!==snapshot)return slots(false);
 resume(i,{...a,major:percussion[n]})
}
const names={t:'演奏技術',x:'表現力',u:'音楽性',h:'体力',v:'やる気',m:'メンタル',n:'人脈',e:'誠実さ',j:'師匠の信頼',r:'先輩の信頼',b:'同期との絆',z:'知名度',d:'指導経験',g:'合奏経験',w:'本番実績',c:'所持金',p:'副ピ',a:'聴音・視唱',l:'楽典',k:'和声',y:'音楽史',o:'発信経験',q:'仕事実績',f:'研究経験',love:'親密度'};
const course=['p','a','l','k','y'],eight=['h','v','t','x','u','m','n','e'],stages=['譜読み','片手ずつ','両手で通す','本番練習'];
const endings=[
['世界的ソリスト','独奏力と表現力、本番実績','海外の舞台。鳴りやまない拍手に、もう一度ステージへ。アンコールには、高校の練習室で何度も止まったあの曲を選んだ。'],
['オーケストラ正団員','技術、合奏経験、公開審査','自分の席に、名前の入った封筒が置いてあった。指揮棒が上がる。一斉に息を吸う音に包まれる。この響きの中で、今日から働く。'],
['人気アンサンブル奏者','合奏経験と仲間との絆','小さな教室から始まったグループが、今夜は満席のホールへ。最初の合図だけは、あのころの目配せのままだ。'],
['売れっ子フリーランス奏者','仕事実績と誠実さ','「来年の春も、お願いできますか？」手帳には、また同じ名前が並んだ。最初の依頼の電話を思い出しながら、日付に丸をつける。'],
['音楽大学教授','研究、指導経験、音楽性','それから長い年月が過ぎた。研究室に来た教え子が、別の学校を受けたいと切り出す。「どんな音に出会いたいの？」自分の先生と、同じ言葉が出た。'],
['人気音楽講師','指導経験と誠実さ','発表会。ずっと苦手だったところを、一人の子が初めて最後まで通した。客席で思わず両手を握る。先生もこんな気持ちだったのかな。'],
['音楽系インフルエンサー','発信経験と知名度','公開収録を終えた帰り道。「あなたの動画で楽器を始めたんです」と声をかけられた。画面の向こうにも練習室があった。'],
['音楽を愛する会社員','いつでも選べる道','金曜の退勤後、仲間が待つ練習室へ。ドアの向こうから、懐かしい笑い声が聞こえた。明日は自主公演。大人になった今も、音楽が大好きだ。']];
const key='ongaku.v1.',mem={};let durable=true,s=null,slot=0,draft={},timer;
function read(k,f){try{return JSON.parse(localStorage.getItem(key+k))??mem[k]??f}catch{durable=false;return mem[k]??f}}
function write(k,v){mem[k]=JSON.parse(JSON.stringify(v));try{localStorage.setItem(key+k,JSON.stringify(v))}catch{durable=false}}
function save(){if(!s)return;write(slot,s);if(!durable)toast('端末保存ができません。記録から書き出してください。')}
function toast(txt){clearTimeout(timer);$('toast').textContent=txt;timer=setTimeout(()=>$('toast').textContent='',3500)}
function popup(title,html){pop.innerHTML='<div class="pad"><div class="between pophead"><h2>'+title+'</h2>'+icon('閉じる','closePop()','', 'close').replace(ic(''),'×')+'</div>'+html+'</div>';if(!pop.open)pop.showModal();pop.scrollTop=0}
function closePop(){pop.close()}
function show(html){closePop();app.innerHTML=html;window.scrollTo(0,0)}
function soundBtn(){return icon(music.paused?'音楽を再生':'音楽を止める','sound()',music.paused?'mute':'vol','round sound')}
async function sound(){music.volume=.33;try{if(music.paused)await music.play();else music.pause()}catch{toast('音楽を再生できませんでした')}document.querySelectorAll('.sound').forEach(x=>x.outerHTML=soundBtn())}
function bar(txt){return '<div class="bar"><h2>'+txt+'</h2><div class="row">'+soundBtn()+icon('遊び方','guide()','help')+icon('メニュー','menu()','menu')+'</div></div>'}
function lookClasses(a,adult){
 const female=a.sex==='指定しない'?a.girl:a.sex==='女性';
 // The original art uses two alternate sheets. New sets have tie, bow and adult rows.
 if(a.styleId===1||a.styleId===2){
  return (female?'f ':'')+(a.styleId===1?'ink':'sun')+(adult?' uni':a.uniform==='リボン'?' bow':'')
 }
 const alternate=!adult&&female!==(a.uniform==='リボン');
 return (female?'f ':'')+(adult?'uni':alternate?'alternate':'')
}
const avatar=(a,adult=false)=>'<div aria-hidden="true" class="avatar sprite '+lookClasses(a,adult)+'"></div>';
const face=i=>'<span class="mentor m'+i+'"></span>';
function home(){s=null;let has=[0,1,2].some(i=>read(i,null));
show('<div class="cover"><img class="keyart" alt="" src="spring.webp"><div class="tools">'+soundBtn()+icon('遊び方','guide()','help')+'</div>'+Array.from({length:16},(_,i)=>'<i class="petal" style="left:'+((i*29)%110-12)+'%;animation-duration:'+(9+i%6)+'s;animation-delay:-'+(i*1.54)+'s"></i>').join('')+'<div class="brand"><h1>音楽村</h1><p>目指せプロ演奏家！</p></div><div class="homebtns">'+btn(ic('play')+'はじめから','start()','btn')+btn(ic('book')+'つづきから','slots(false)','light',!has)+'</div><div class="homefoot">'+btn(ic('star')+' 思い出帳','album()','row')+btn(ic('save')+' セーブ管理','slots(false)','row')+'</div></div>')}
function guide(){popup('遊び方','<div class="col"><b>１　今の予定を２つ選ぼう</b><p>先に選んだ行動から順に実行。選んだ枠をタップすると取り消せるよ。同じ行動を２回選んでもOK。小窓の演出はスキップできるよ。結果画面でステータスの増減を見て、OKを押すと次に進むよ。</p><b>演奏技術の伸ばし方</b><p>個人練習でもらえる練習経験値は基本4pt。楽典を学ぶ、やる気を80以上に保つ、続けて練習することで、それぞれ1ptずつ加わるよ。レッスンやイベントでも貯まることがあるよ。</p><p>演奏技術を1上げるのに必要な経験値は、最初は4pt。技術40から5pt、60から8pt、80から14pt、90から20pt。余った分は持ち越せるよ。</p><p>個人練習を始めるときに体力が12〜29だと、まれに調子を崩して演奏技術が1下がるよ。体力が12未満だと保健室で休むよ。</p><b>打楽器の本専攻</b><p>スネア専攻もマリンバ専攻も両方の楽器を演奏するよ。個人練習で楽器を選ぼう。両方を練習しておくと、次の実技試験や進級演奏会で＋2点。副ピは別に準備してね。</p><b>２　予定表で試験の準備</b><p>音高１年は３週間前から試験などをお知らせ。ベルを押すと予定表が開くよ。実技は技術・表現力・音楽性・メンタルと体力が大切。副科は４回で仕上がるよ。先生たちから拍手が起こるのは、音高の実技試験で80点以上、大学の学内選抜で95点以上のときだけだよ。</p><b>３　誘いの返事は自分で決める</b><p>演奏の準備が間に合わないときは早めの辞退も大切。師匠の推薦のほか、公開審査から仕事をつかむ道もあるよ。</p><b>４　15歳の春から、その先へ</b><p>音高１年は１か月４週。２年から大学卒業までは季節ごと、卒業後は１年ずつ進むよ。全80ターン。途中で閉じても同じブラウザで再開できるよ。セーブ管理から記録を１つずつ削除できるよ。</p><small>人物と出来事はフィクション。音は画面上部で切り替えられます。</small></div>')}
function album(){let got=read('ends',[]);popup('思い出帳　'+got.length+' / 8',endings.map(([t,h],i)=>'<div class="log"><b>'+(got.includes(i)?'★ ':'◇ ')+t+'</b><br>'+h+(got.includes(i)?'<p>'+endings[i][2]+'</p>':'')+'</div>').join(''))}
function menu(){popup('メニュー','<div class="col">'+(s?btn('性別・見た目','editLook()')+btn('セーブ管理・書き出し','slots(false)'):'')+btn('思い出帳','album()')+btn('遊び方','guide()')+btn('タイトルへ','home()')+'<small>３つの記録はこの端末のブラウザに保存。別端末では書き出した記録を読み込めます。</small></div>')}
function start(){let free=[0,1,2].find(i=>!read(i,null));if(free===undefined)slots(true);else make(free)}
function slots(fresh){eraseTarget=null;oldMajorChoice=null;let h=[0,1,2].map(i=>{let a=read(i,null);return '<div class="log"><b>記録 '+(i+1)+'　'+(a?esc(a.name)+'・'+esc(a.major):'空き')+'</b><p>'+(a?stamp(a):'')+'</p><div class="row wrap">'+(!fresh&&a?btn('再開','resume('+i+')','btn')+btn('書き出す','download('+i+')'):'')+btn(a?'上書きして新規':'新しく遊ぶ','make('+i+')','line')+(a?btn('削除','askErase('+i+','+!!fresh+')','eraseLink'):'')+'</div></div>'}).join('');
popup(fresh?'使う記録を選ぶ':'セーブ管理','<p class="muted">'+(durable?'行動や選択のたびに自動保存。':'保存不可。書き出して保管してください。')+'</p>'+h+'<label class="line" style="cursor:pointer;margin-top:12px">記録を読み込む<input type="file" hidden accept=".json" onchange="upload(this)"></label>')}
function resume(i,a=read(i,null)){
 if(!a)return slots(false);
 if(a.major==='打楽器')return pickOldMajor(i,a);
 s=a;slot=i;
 // Older saves used the same flag for the uniform and the character.
 if(!['ネクタイ','リボン'].includes(s.uniform)){
  s.uniform=s.girl||(s.sex==='女性'&&!s.lookChosen)?'リボン':'ネクタイ';
 }
 if(!['男性','女性'].includes(s.sex))s.sex='指定しない';
 s.girl=s.sex==='指定しない'?!!s.girl:s.sex==='女性';
 if(![0,1,2].includes(s.styleId))s.styleId=0;
 render()
}
function download(i){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(read(i,null))],{type:'application/json'}));a.download='ongakumura-'+(i+1)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
let imported;
async function upload(el){try{const file=el.files[0];if(!file)return;if(file.size>500000)throw 0;let a=JSON.parse(await file.text());if(a.format!==1||(!inst.includes(a.major)&&a.major!=='打楽器')||![0,1,2].includes(a.teacher)||!Number.isInteger(a.i)||a.i<0||a.i>80||!Object.keys(names).every(k=>Number.isFinite(a.val[k]))||typeof a.name!=='string'||(a.summary&&(!Array.isArray(a.summary)||a.summary.some(x=>!x||!x.ds)))||!Array.isArray(a.logs)||(a.pending&&(a.mode!=='play'||a.i>=80||!Number.isInteger(a.pending.logStart)||a.pending.logStart<0||a.pending.logStart>a.logs.length-2||!Object.keys(names).every(k=>Number.isFinite(a.pending.before?.[k]))))||a.logs.some(x=>!x||!x.ds)||!Array.isArray(a.plan)||!a.plan.every(k=>Object.hasOwn(acts,k)&&(k!=='secondPractice'||isPercussion(a.major)))||(a.drums!=null&&(typeof a.drums!=='object'||Array.isArray(a.drums)))||!a.flags||!Array.isArray(a.queue)||!a.queue.every(ev=>Array.isArray(ev.opts)&&ev.opts.every(x=>Array.isArray(x)))||!['play','pick','end'].includes(a.mode)||!Number.isInteger(a.end)||a.end<0||a.end>7)throw 0;imported=a;popup('読み込み先','<div class="col">'+esc(a.name)+'　'+stamp(a)+[0,1,2].map(i=>btn('記録 '+(i+1)+(read(i,null)?' を上書き':' に保存'),'loadHere('+i+')')).join('')+'</div>')}catch{popup('読み込めません','音楽村から書き出した記録を選んでください。')}}
function loadHere(i){if(read(i,null)&&!confirm('現在の記録を上書きしますか？'))return;write(i,imported);resume(i)}
function make(i){s=null;slot=i;draft={name:'',girl:false,sex:'指定しない',uniform:'ネクタイ',styleId:0,major:'',teacher:null};profileForm()}
const styleLabels=[['ふんわりヘア','黒髪メガネ','銀髪ショート'],['ゆるふわロング','ボブメガネ','ポニーテール']];
function lookName(a){return (a.girl?'女の子':'男の子')+'・'+styleLabels[Number(a.girl)][a.styleId]}
const lookPreview=(a,adult=false)=>'<div id="lookPreview" role="img" aria-label="'+lookName(a)+'・'+(adult?'私服':a.uniform)+'">'+avatar(a,adult)+'</div>';
function styleOptions(a,adult){
 const groups=a.sex==='指定しない'?[false,true]:[a.girl];
 return groups.map(girl=>styleLabels[Number(girl)].map((name,styleId)=>{
  const opt={...a,girl,styleId};
  return '<button type="button" class="styleChoice" aria-label="'+lookName(opt)+'" aria-pressed="'+(a.girl===girl&&a.styleId===styleId)+'" onclick="chooseStyle('+girl+','+styleId+')"><span class="portrait '+lookClasses(opt,adult)+'"></span></button>'
 }).join('')).join('')
}
function lookFields(a,adult=false){
 const sex='<div><label for="sex">性別</label>'+select('sex',['指定しない','男性','女性'],a.sex,'updateLook()')+'</div>';
 const uniform='<div><label for="uniform">制服スタイル</label>'+select('uniform',['ネクタイ','リボン'],a.uniform,'updateLook()')+'</div>';
 return (adult?sex:'<div class="grid">'+sex+uniform+'</div>')+
 '<div><div class="between styleTitle"><b>主人公の見た目</b><small class="muted" id="lookName" aria-live="polite">'+lookName(a)+'</small></div><div id="styleOptions" role="group" aria-label="主人公の見た目">'+styleOptions(a,adult)+'</div></div>'
}
let lookDraft;
function refreshLook(model,adult){
 $('lookPreview').outerHTML=lookPreview(model,adult);
 $('lookName').textContent=lookName(model);
 $('styleOptions').innerHTML=styleOptions(model,adult)
}
function chooseStyle(girl,styleId){
 const model=pop.open?lookDraft:draft;
 if(model.sex!=='指定しない'&&girl!==(model.sex==='女性'))return;
 model.girl=girl;model.styleId=styleId;
 refreshLook(model,pop.open&&s.i>=56);
 document.querySelectorAll('#styleOptions [aria-pressed=true]')[0]?.focus({preventScroll:true})
}
function updateLook(){
 const model=pop.open?lookDraft:draft,adult=pop.open&&s.i>=56;
 model.sex=$('sex').value;
 if(model.sex!=='指定しない')model.girl=model.sex==='女性';
 if(!adult)model.uniform=$('uniform').value;
 refreshLook(model,adult)
}
function editLook(){
 const adult=s.i>=56;
 lookDraft={sex:s.sex,girl:s.girl,uniform:s.uniform,styleId:s.styleId};
 popup('性別・見た目','<div class="col"><div class="stage" style="height:174px;--size:150px">'+lookPreview(lookDraft,adult)+'</div>'+lookFields(lookDraft,adult)+'<small class="muted">この記録の主人公だけに反映されます。予定やステータスは変わりません。</small>'+btn('変更を保存','saveLook()','btn')+'</div>')
}
function saveLook(){
 if(!s||!lookDraft)return;
 const scroll=window.scrollY;
 Object.assign(s,lookDraft,{lookChosen:true});lookDraft=null;
 render();window.scrollTo(0,scroll)
}
// The two illustration sheets share three columns. Their row boundaries differ.
// Scalable keyboard and graduated resonators for the small practice badge.
function marimbaArt(){
 const keys=Array.from({length:15},(_,j)=>{
  const x=9+7*j,y=22+j*.37,h=36-j*1.35;
  const raised=[0,1,3,4,5].includes(j%7);
  return '<g transform="translate('+x+' '+y+')"><rect x=".8" y="6" width="5" height="'+h+'" rx="1.5" fill="#ae712c"/><rect x="2" y="8" width="1.6" height="'+(h-2)+'" fill="#ffda83"/><path d="M0 0h6.6L4 13h-6.6Z" fill="#70351f" stroke="#321d19" stroke-width=".55"/><path d="M.3 1H6L4 11H-2Z" fill="#bc632d"/>'+(raised?'<path d="M4 -8h6L8 2H2Z" fill="#69301c" stroke="#351e1a" stroke-width=".7"/><path d="M5 -7h4" stroke="#edaa61"/>':'')+'</g>'
 }).join('');
 return '<svg class="majorArt marimba" viewBox="0 0 120 80" aria-hidden="true"><path d="M11 33l1 36 14-4M12 69l19-35M108 40v22l-11-1M108 62L92 38M15 60l90-6" stroke="#232738" stroke-width="4" fill="none" stroke-linejoin="round"/>'+keys+'<path d="M5 33l109 6-1 5L5 39Z" fill="#372122"/><path d="M6 34l107 6" stroke="#edaf5c" stroke-width="1.5"/><g fill="#222633"><circle cx="12" cy="72" r="4"/><circle cx="26" cy="67" r="3"/><circle cx="108" cy="65" r="3.5"/><circle cx="97" cy="63" r="3"/></g></svg>'
}
function majorArt(major){
 if(major==='マリンバ')return marimbaArt();
 const i=artOrder.indexOf(major==='スネア'?'打楽器':major),row=Math.floor(i%9/3);
 const edges=i<9?[0,418,836,1254]:[0,393,829,1254], y=edges[row];
 const file=i<9?'winds.webp':'orchestra.webp';
 return '<svg class="majorArt" aria-hidden="true" viewBox="'+(i%3*418)+' '+y+' 418 '+(edges[row+1]-y)+'" preserveAspectRatio="none"><image href="'+file+'" width="1254" height="1254"/></svg>'
}
function enrollmentReady(){
 return inst.includes(draft.major)&&[0,1,2].includes(draft.teacher)
}
function mentorHeading(){
 const {major,teacher}=draft;
 if(!major)return '<h3>師匠を選ぼう</h3><span class="muted">先に専攻を選んでね</span>';
 const ready=enrollmentReady();
 return '<div class="duo">'+(ready?face(teacher):'')+majorArt(major)+'</div><div><div class="eyebrow">'+major+'専攻</div><h3>'+(ready?'選んだ師匠':'師匠を選ぼう')+'</h3><div class="chosen">'+(ready?mentors[teacher][0]+' 先生':'下の3人から選んでね')+'</div></div>'
}
function refreshEnrollment(){
 $('mentorHeading').innerHTML=mentorHeading();
 $('drumInfo').hidden=!isPercussion(draft.major);
 $('drumInfo').textContent=isPercussion(draft.major)?drumPair(draft.major):'';
 $('teachers').hidden=!draft.major;
 $('enrollBtn').disabled=!enrollmentReady();
 document.querySelectorAll('#teachers button').forEach((button,i)=>{
  button.classList.toggle('active',i===draft.teacher);
  button.setAttribute('aria-pressed',String(i===draft.teacher))
 })
}
function chooseMentor(n){
 if(!inst.includes(draft.major)||![0,1,2].includes(n))return;
 draft.teacher=n;
 refreshEnrollment()
}
function changeMajor(major){
 draft.major=inst.includes(major)?major:'';
 if(!draft.major)draft.teacher=null;
 refreshEnrollment()
}
function profileForm(){
 const a=draft;
 const choices=mentors.map((m,i)=>btn(face(i)+'<span>'+m[0]+'　<small>'+m[1]+'</small><small>'+m[2]+'</small></span>','chooseMentor('+i+')','line option')).join('');
 show('<div class="shell">'+bar('新入生プロフィール')+'<div class="sheet enrol"><div class="preview">'+lookPreview(a)+'<div style="text-align:center"><div class="ribbon">東京奏楽大学附属高校</div><h2>15歳の春</h2></div></div><div class="form"><div><label for="name">名前</label><input class="input" id="name" maxlength="12" placeholder="例　奏（かなで）" value="'+esc(a.name)+'" oninput="draft.name=this.value"></div>'+lookFields(a)+
 '<div><label for="major">専攻</label><select id="major" required class="input" onchange="changeMajor(this.value)"><option value="">専攻を選んでください</option>'+artOrder.map(x=>x==='打楽器'?'<optgroup label="打楽器">'+percussion.map(name=>'<option value="'+name+'">打楽器（'+name+'専攻）</option>').join('')+'</optgroup>':'<option>'+x+'</option>').join('')+'</select></div>'+
 '<div class="note" id="drumInfo" aria-live="polite" hidden></div><div id="mentorHeading" aria-live="polite" aria-atomic="true"></div>'+
 '<div class="col" id="teachers" hidden><small class="muted">どの専攻でも好きな先生を選べるよ。</small>'+choices+'</div>'+
 '<button id="enrollBtn" type="button" class="btn" onclick="enroll()" disabled>'+ic('music')+'入学する</button></div></div></div>');
 refreshEnrollment()
}
function select(id,l,v,fn){return '<select id="'+id+'" class="input" onchange="'+fn+'">'+l.map(x=>'<option '+(x===v?'selected':'')+'>'+x+'</option>').join('')+'</select>'}
function enroll(){
 if(!enrollmentReady())return;
 if(read(slot,null)&&!confirm('記録 '+(slot+1)+' を上書きして入学しますか？'))return;
s={...draft,name:draft.name.trim()||'奏',format:1,i:0,mode:'play',val:Object.fromEntries(Object.keys(names).map(k=>[k,0])),plan:[],queue:[],logs:[],flags:{},end:0};
Object.assign(s.val,{h:90,v:65,m:50,t:22,x:22,u:22,e:40,n:8,j:10,c:8000});
event('入学式のあと','「'+s.name+'、今日からよろしく。'+[mentors[0][3],'ここでは一音ずつ聴くよ。次のレッスンの前に、個人練習をしておいで。','さっき廊下で聴こえた音、何の楽器だったかわかる？'][s.teacher]+'」', [['まずは一曲、聴いてください！',{v:6,j:3}],['先生の演奏、近くで聴きたいです',{u:3,j:2}]],s.teacher);render()}
const acts={
 practice:['個人練習','技術・体力消費','music',{t:4,h:-14,v:-2}],
 lesson:['レッスン','師匠の信頼','book',{j:6,h:-10}],
 ensemble:['合奏','音楽性・人脈','people',{u:3,n:3,b:4,g:1,h:-12}],
 piano:['副ピ','課題の練習','piano',{p:1,u:1,h:-7}],
 a:['聴音・視唱','耳を鍛える','music',{a:1,u:3,h:-6}],
 l:['楽典','初見に強く','book',{l:1,t:2,u:1,h:-6}],
 k:['和声','合奏に強く','people',{k:1,u:2,x:1,h:-6}],
 y:['音楽史','曲の解釈','book',{y:1,x:3,h:-6}],
 friends:['友達と過ごす','人脈・気分転換','heart',{n:4,b:7,r:3,h:11,v:8,m:4}],
 hand:['舞台を手伝う','信用・先輩','heart',{e:6,r:8,n:3,h:-8}],
 study:['音楽科目','科目を選ぶ','book',{}],
 outing:['演奏会へ','表現・800円','star',{x:5,c:-800,v:6,m:3}],
 video:['動画を投稿','知名度・発信','send',{z:7,o:1,x:2,h:-8}],
 rest:['休養','体力回復','moon',{h:44,m:7,v:6}],
 extra:['活動を選ぶ','交流・発信など','star',{}],
 offer:['演奏の仕事','実力と準備','bag',{}],
 teach:['後輩の指導','指導・誠実さ','people',{d:1,e:4,m:3,u:2,h:-7}],
 research:['研究室へ','研究・解釈','book',{f:1,x:3,u:3,h:-8}],
 part:['アルバイト','収入・体力消費','bag',{c:4200,e:2,h:-17,m:1}],
 exam:['公開審査','合格なら本番','cup',{}]};
const money=n=>n.toLocaleString('ja-JP')+'円';
function date(i){if(i<48)return '音高１年　'+((3+Math.floor(i/4))%12+1)+'月 第'+(i%4+1)+'週';
if(i<72){let y=Math.floor((i-48)/4)+2;return (y<=3?'音高'+y:s.flags.general?'一般大'+(y-3):s.flags.abroad?'音楽院'+(y-3):'音大'+(y-3))+'年　'+['春','夏','秋','冬'][i%4]}
return '卒業後　'+(i-50)+'歳'}
function stamp(a){if(a.mode==='end')return endings[a.end][0];if(a.mode==='pick')return '進路選択';let old=s;s=a;let str=date(Math.min(a.i,79));s=old;return str}
const lab=k=>k==='techXP'?'練習経験値':k==='p'&&s.major==='ピアノ'?'副科実技':names[k];
const teacher=()=>mentors[s.teacher][0].split(' ')[0]+'先生';
acts.secondPractice=acts.practice;
const label=k=>isPractice(k)&&isPercussion(s.major)?practiceMajor(k)+'練習':k==='piano'?lab('p'):acts[k][0];
const testScore=()=>Math.round(s.val.t*.38+s.val.x*.22+s.val.u*.22+s.val.m*.18-(s.val.h<20?15:0));
const academic=()=>s.val.a+s.val.l+s.val.k+s.val.y;
const costOk=ds=>!ds.c||ds.c>=0||s.val.c>=-ds.c;
// Positive technique rewards are practice XP. Only completed levels count in exams.
function xpNeeded(level){return level<40?4:level<60?5:level<80?8:level<90?14:20}
function bankedXP(){
 return Number.isInteger(s.techXP)&&s.techXP>0&&s.techXP<xpNeeded(s.val.t)?s.techXP:0
}
function earnTechnique(points,changes){
 const start=s.val.t;
 if(start>=100)return;
 let level=start,bank=bankedXP(),remaining=points;
 while(remaining>0&&level<100){
  const take=Math.min(remaining,xpNeeded(level)-bank);
  bank+=take;remaining-=take;
  if(bank>=xpNeeded(level)){level++;bank=0}
 }
 s.techXP=bank;s.val.t=Math.min(100,level);
 changes.techXP=points-remaining;
 if(s.val.t!==start)changes.t=s.val.t-start
}
function techniqueProgress(){
 if(s.val.t>=100)return '<div class="xpLine"><b>演奏技術　100</b>　最高レベル達成！</div>';
 const need=xpNeeded(s.val.t),xp=bankedXP();
 return '<div class="xpLine"><span>演奏技術 ＋1まで</span><span class="track"><i style="width:'+xp*100/need+'%"></i></span><b>あと'+(need-xp)+'pt</b></div>'
}
function apply(ds){
 let changes={};
 for(let [k,v] of Object.entries(ds||{})){
  if(!Object.hasOwn(names,k)||!Number.isFinite(v))continue;
  if(k==='t'&&v>0){earnTechnique(v,changes);continue}
  const old=s.val[k],n=Math.max(0,Math.min(k==='c'?9999999:k==='p'?4:100,old+v));
  // Keep partial progress when a drop crosses a level band.
  if(k==='t'&&n<old)s.techXP=Math.min(bankedXP(),xpNeeded(n)-1);
  s.val[k]=n;if(n!==old)changes[k]=n-old
 }
 return changes
}
function log(title,desc,ds={}){s.logs.unshift({date:date(Math.min(79,s.i)),title,desc,ds})}
function event(title,txt,opts,who=-1){s.queue.push({title,txt,opts,who,turn:s.i})}
const go=(title,txt,ds={},who=-1)=>event(title,txt,[['次へ',ds]],who);
const exams={10:['副科試験',4],11:['音楽科目の小テスト',3],15:['夏の実技試験',42],26:['文化祭のステージ',50],34:['冬の副科試験',4],35:['音楽科目の期末試験',7],39:['冬の実技試験',56],47:['進級演奏会',60],55:['進学試験',65],63:['学内選抜',69],71:['卒業演奏会',73]};
const dates={2:'新入生歓迎演奏会',5:'専攻別の課題',8:'練習室の争奪戦',13:'師匠の講評',17:'夏の講習会',21:'特待生の発表',24:'文化祭の準備',29:'先輩からの誘い',32:'冬の演奏会',37:'追加レッスン',42:'春の合同演奏会',48:'新しい後輩',50:'門下の演奏会',52:'進路面談',54:'受験前の相談',56:'大学生活の始まり',57:'夏の演奏会',58:'打ち上げ',59:'冬の代役',62:'秋の演奏会',66:'後輩の相談',68:'卒業後の進路',72:'初めての春',75:'仲間からの電話',79:'30歳の春へ'};
function examData(i){
 let [title,goal]=exams[i],v=s.val;let score=testScore(),unit='点',hint='技術・表現力・音楽性・メンタルを磨こう。体力20未満で15点減点。';
 if(i===10||i===34){score=v.p;unit='段階';title=lab('p')+'試験';hint='練習１回で１段階。前日までに４回練習しよう。'}
 if(i===11||i===35){score=academic();unit='回';hint='４つの音楽科目の合計学習回数。得意な科目を重ねてもOK。'}
 if(i===26){score+=Math.min(v.g*2+v.k,15);hint='合奏と和声の経験が加点されるよ。'}
 if(i===55){if(s.flags.general){score=academic()*6+Math.floor(v.m*.4);hint='一般大学は学習回数×６とメンタルの４割で判定。'}else{score+=Math.min(academic(),10);hint='音楽科目１回につき１点、最大10点加算。'}}
 let pairBonus=0;
 if(drumExam(i)){
  if(i===nextDrumExam()&&s.drums?.practiceReady&&s.drums?.secondPracticeReady)pairBonus=2;
  score+=pairBonus;
  hint+='本専攻の'+s.major+'と課題の'+otherDrum(s.major)+'をそれぞれ個人練習すると＋2点。'
 }
 return {title,goal,score,unit,hint,pairBonus}}
// Summer and winter belong to the high school. The campus selection is after matriculation.
const applauseScore={15:80,39:80,63:95};
const fatigueLimit=30,slumpChance=0.15;
function examReaction(i,score){
 if(Object.hasOwn(applauseScore,i)){
  if(score>=applauseScore[i])return '最後の一音が消えた。審査の先生が一人、鉛筆を置いて手を叩いた。やがて、ほかの先生からも拍手が起きた。';
  if(i===15)return '「はい、結構です」。一礼して試験室を出る。扉が閉まる直前まで、鉛筆の走る音が聞こえた。';
  if(i===39)return '最後の音を伸ばし切って、一礼した。先生たちは黙って採点用紙に書き込んでいる。';
  return '審査員が小さくうなずく。「次の方、どうぞ」。廊下に出て、ようやく肩の力が抜けた。'
 }
 return '最後の一音が消えるまで客席は静かだった。そのあと、拍手が来た。'
}
function run(k){
 let v=s.val,f=s.flags,d={...acts[k][3]},msg='',uni=s.i>=56;
 if(isPractice(k)&&v.h>=12){
  msg=isPercussion(s.major)?trainDrum(k):'難しいところをゆっくり繰り返した。';
  if(v.l)d.t++;if(v.v>=80)d.t++;
  if(isPractice(f.last)){
   d.t++;d.h-=8;
   msg=isPercussion(s.major)?msg+' 続けて練習したので、腕はくたくた。':'あと一回、が止まらない。くたくただけど、苦手なところをじっくりさらえた。'
  }
  // Draw once during play. The pending result and journal retain this outcome on reload.
  if(v.h<fatigueLimit&&v.t>0&&f.lastSlump!==s.i&&Math.random()<slumpChance){
   d.t=-1;f.lastSlump=s.i;
   msg='疲れが残るまま繰り返すうちに、いつもできるところまで力んでしまった。次は休んでから、ゆっくりさらおう。'
  }
  f.prep=true
 }
 if(k==='lesson'){
 if(s.teacher===0){msg='「今の音、好きだな。そこ、もう一度自由にやってみて」';Object.assign(d,{x:5,v:6,t:1})}
 if(s.teacher===1){msg=f.prep?'「……うん。よくなった」あの一言で、一週間分の疲れが飛んだ。':'「前回の宿題は？」次は先に個人練習をしておこう。';Object.assign(d,f.prep?{t:7,v:14,m:5,j:10}:{m:-5,t:2,j:2})}
 if(s.teacher===2){let deep=academic()>=2;msg=deep?'「聞こえたね」残響の中で誰の音が続くのか、やっとわかった。':'「いったん、音を出すのをやめてみて」音楽科目を２回学べば、何かわかるかも。';Object.assign(d,deep?{u:5,x:4,m:4}:{u:3,m:2})}
 if(isPercussion(s.major))msg='本専攻の'+s.major+'を聴いてもらい、続いて'+otherDrum(s.major)+'の課題へ。'+msg;
 f.prep=false}
 if(k==='piano'){msg=v.p===4?'仕上げの通し。人前でも慌てない。':stages[v.p]+'を終えた。';if(v.p===4)d.m=4}
 if(k==='ensemble'){d.u+=Math.min(v.k,3);msg='隣の呼吸を聴いて、音を重ねた。'}
 if(k==='outing'&&v.y)d.x+=2;
 if(k==='offer'||k==='exam'){
 let audition=k==='exam',need=uni?69:49,score=testScore()+Math.min(v.a+v.l,8),via=v.j>=40||v.n>=35||v.r>=30||f.call;
 if(!audition&&!via&&!f.independent){d={e:4,n:4,h:-4};msg='まだ紹介は来ていない。舞台を手伝った。人脈35・先輩30・師匠40のどれかで依頼が来る。公開審査なら今すぐ挑戦できる。'}
 else if(score>=need){d={w:1,z:5,m:4,h:-14,n:3,e:3};if(audition){f.pass=true;msg='公開審査を通過！ 名前を伏せて送った演奏が選ばれた。'}else{d.c=v.e>=65?7500:4200;d.q=1;msg=v.e>=65?'前の現場から指名で再依頼。今回の謝礼も届いた。':'代役を務めた。終演後に楽屋で謝礼を受け取った。'}}
 else{d={m:-4,h:-9,t:2};msg=(audition?'公開審査は落選。':'紹介を受けたけど準備が追いつかなかった。')+'評価'+score+'点／必要'+need+'点。聴音と楽典も加点になる。'}}
 if(v.h<12&&d.h<0){if(k!=='offer'&&k!=='exam'){d={h:24,m:1};msg='体力が足りず、保健室で休んだ。課題は次回に。'}}
 if(!costOk(d)){d={m:3,h:6};msg='残高が足りず、無料の学内公演を見学した。'}
 f.last=k;log(label(k),msg,apply(d))
}
function advance(animate=false){
 if(s.mode!=='play'||s.plan.length!==2||s.queue.length||s.pending)return;
 clearTimeout(timer);$('toast').textContent='';
 s.pending={before:{...s.val},logStart:s.logs.length};
 let v=s.val,i=s.i,f=s.flags;
 const actions=s.plan.slice();
 for(const k of actions)run(k);
 s.plan=[];
 s.summary=s.logs.slice(0,2).reverse();
 if(exams[i]){
 let {title,goal,score,unit,hint,pairBonus}=examData(i),ok=score>=goal,txt='評価 '+score+unit+' ／ 目標 '+goal+unit+'。';
 if(drumExam(i)){
  txt='本専攻の'+s.major+'を演奏し、続いて'+otherDrum(s.major)+'の課題を披露した。'+txt+(pairBonus?'両方の練習で＋2点（評価に加算済み）。':'');
  if(s.drums){s.drums.practiceReady=false;s.drums.secondPracticeReady=false}
 }
 if([10,11,34,35].includes(i)){
 if(ok)go(title+'・合格',txt+'「落ち着いてできたね」先生が丸をつけた。',{m:5,v:7});
 else event(title+'・補習',txt+'補習で再挑戦。放課後の予定をどうしよう？',[['先生と復習して再試験',{h:-12,u:3,e:3},'retry'],['友達と教え合って再試験',{h:-9,b:6,m:2},'retry']]);
 if(i===10||i===34)v.p=0;
 }else{
 if(i===55&&!ok){f.general=false;f.route='追加募集で進学'}
 if(i===55&&ok&&f.route==='海外の音楽院に留学')f.abroad=true;
 if(i===55&&ok&&f.newTeacher!==undefined){s.teacher=f.newTeacher;v.j=15;f.prep=false;}
 if(i===55)txt+=ok?'合格通知が届いた。次の春は、新しい教室だ。':'第一志望には届かなかった。追加募集でもう一度演奏し、音大に進学した。';
 else txt+=ok?examReaction(i,score):'思うように届かなかった。でも、次に練習する場所はわかった。'+hint;
 go(title+(ok?'・達成':'・再出発'),txt,ok?{w:1,z:5,m:4,j:4,v:6}:{m:-4,t:3,v:2},s.teacher)
 }}
 story(i);
 if(animate&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
  save();playWeek(actions)
 }else render()
}
// Only OK moves the calendar. Keep the pre-action snapshot until then, including through event choices and reloads.
function nextBonus(i){
 if(i<47)return (i+1)%4===0?{c:1800,h:9}:null;
 return i<79?{h:12,c:i<56?2000:1000}:null
}
function confirmReport(){
 if(!s||!s.pending||s.queue.length||s.mode!=='play')return;
 const bonus=nextBonus(s.i);
 delete s.pending;
 s.i++;
 if(bonus)log(s.i<48?'月初のおこづかい':'新しい季節の準備','所持金と体力を補充した。',apply(bonus));
 render()
}
function report(){
 const i=s.i,v=s.val,old=s.pending.before;
 const period=i<48?'今週':i<72?'今季':'今年';
 const next=i===79?'進路選択':i===47?'高校２年の春':i===71?'卒業後':i<48?'次週':i<72?'次の季節':'翌年';
 const rows=s.logs.slice(0,s.logs.length-s.pending.logStart).reverse();
 const changed=Object.keys(names).filter(k=>k!=='c'&&!eight.includes(k)&&v[k]!==old[k]);
 function diff(k){
  const n=v[k]-old[k];
  return n?'<span class="shift '+(n>0?'plus':'minus')+'">'+(n>0?'+':'−')+Math.abs(n).toLocaleString('ja-JP')+(k==='c'?'円':'')+'</span>':'';
 }
 const vals=eight.map(k=>'<div class="resultStat"><div class="resultLine"><span>'+lab(k)+'</span><strong>'+v[k]+'</strong>'+diff(k)+'</div><div class="meter"><i style="width:'+Number(v[k])+'%"></i></div></div>').join('');
 const extra=changed.map(k=>'<span>'+lab(k)+' <b>'+v[k]+'</b> '+diff(k)+'</span>').join('');
 const detail=rows.map((a,j)=>'<div class="log"><b>'+(j<2?(i<48?['平日','週末']:['前半','後半'])[j]+'　':'')+esc(a.title)+'</b><p>'+esc(a.desc)+'</p>'+delta(a.ds)+'</div>').join('');
 const bonus=nextBonus(i),inc=bonus?Math.min(100-v.h,bonus.h):0;
 const bonusText=bonus?'<p class="resultBonus">'+next+'の開始時に所持金 ＋'+money(bonus.c)+(inc?'、体力 ＋'+inc:'')+'</p>':'';
 show('<div class="shell reportShell">'+bar(date(i))+'<section class="sheet report" aria-labelledby="resultTitle">'+
 '<div class="resultHero">'+avatar(s,i>=56)+'<div><h2 id="resultTitle">'+period+'はこうでした！</h2><p>'+rows.slice(0,2).map(x=>esc(x.title)).join(' ＋ ')+'</p></div></div>'+
 '<div class="resultBody"><div class="resultStats">'+vals+'</div>'+techniqueProgress()+'<div class="resultMoney">'+ic('bag')+'所持金 <b>'+money(v.c)+'</b>'+diff('c')+'</div>'+
 (rows.some(row=>row.ds.t<0)?'<div class="resultEvents">'+ic('moon')+'<span>疲れがたまったまま練習して、演奏技術が1下がった。次は休養を挟もう。</span></div>':'')+
 (extra?'<div class="resultExtra">'+extra+'</div>':'')+
 (rows.length>2?'<div class="resultEvents">'+ic('star')+'<span>'+rows.slice(2).map(x=>esc(x.title)).join(' ／ ')+'</span></div>':'')+
 '<details><summary>行動ごとの結果を見る</summary>'+detail+'</details>'+bonusText+
 btn('OK　'+next+'へ','confirmReport()','btn resultOK')+'</div></section></div>')
}
function story(i){
 let v=s.val,f=s.flags,who=s.teacher,maj=s.major;
 let tasks=[
 ['リードが割れた！','合奏まで15分。ケースにはまだ試していないリードが１枚。','予備を調整する','先輩に選び方を聞く'],
 null, // Percussion has a different assignment for each primary instrument.
 ['ペダルの濁り','ホールのピアノはいつもと響きが違う。','踏み替えを工夫する','客席で聴いてもらう'],
 ['風の音ばかり','静かな出だし。息の音が笛の音より先に客席へ届く。','頭部管だけで試す','先輩に客席で聴いてもらう'],
 ['小指が迷子','音域をまたぐたび、ほんの少し音が途切れる。','左右の小指の使い分けを試す','隣の席の先輩と運指を比べる'],
 ['全員がこっちを見てる','初めての合奏。みんなが私のラの音を待っている。','落ち着いて息を整える','先輩と基準の音を確かめる'],
 ['低音の追いかけっこ','チェロと同じ動きのはずが、速いところでずれてしまう。','ゆっくり指をさらう','チェロの子と二人で合わせる'],
 ['舞台裏の一音','長い休みのあとに、たったひとりで入る高い音がある。','音を頭の中で歌ってみる','ほかのパートに合図をお願いする'],
 ['ファンファーレの一拍目','最初の一音が三人そろわない。次の本番までもうすぐだ。','出だしを録音して聴く','三人で息を吸うタイミングを合わせる'],
 ['スライドの距離','伸ばした和音が微妙にうなる。さて、どうしよう。','ポジションを少しずつ探る','和音を一人ずつ重ねて聴く'],
 ['歌う中低音','ソロを任された。たった四小節、どこまで一息で歌おう？','歌ってフレーズを決める','伴奏の子に流れを相談する'],
 ['低音が遅い？','指揮者が「もっと前へ」。自分の席ではぴったりなのに。','発音を録って確かめる','打楽器と二人で合わせる'],
 ['弓が足りない！','ゆっくりした旋律。最後の二音はもう弓先ぎりぎり。','弓の配分を決める','先輩のボウイングを聞く'],
 ['ハ音記号の初見','初めての四重奏。譜面を追うだけで精いっぱいだ。','目印になる音を書き込む','内声を二人で合わせる'],
 ['床がつるつる','リハーサル室で、エンドピンがじわじわ前へ滑っていく。','自分のストッパーを調整する','先輩に予備を借りる'],
 ['ふたりで刻む一拍','ピッツィカートがティンパニの音より少し遅れて聴こえる。','弦を離す瞬間を研究する','打楽器室で一緒に試す'],
 ['両足が忙しい','転調の連続。休符の間にペダルを踏み替えたい。','譜面に手順を書き込む','先輩に左右の順番を相談する'],
 ['伴奏合わせ','言葉とピアノの呼吸が合わない。','母音をつないで歌う','伴奏者と歌詞を読み直す']];
 // The piano task precedes the winds here, while its icon is on the second sheet.
 const taskOrder=['サックス','打楽器','ピアノ',...artOrder.slice(2,16),'声楽'];
 let task=tasks[taskOrder.indexOf(maj)];
 if(isPercussion(maj))task=maj==='スネア'?
  ['スティックを置いて','スネアのロールを終えると、先生がマレットを差し出した。「今の響き、マリンバでもつなげられる？」','マリンバで旋律をつなぐ','凪に２つの音を聴き比べてもらう']:
  ['マレットからスティックへ','マリンバの課題を通したら、次はスネア。「さっきの旋律を、今度は一つの太鼓で歌ってみよう」','スネアで強弱をつけて歌う','凪にマリンバの旋律を弾いてもらう'];
 const duo=(t,desc,a,da,b,db,teacher=-1)=>event(t,desc,[[a,da],[b,db]],teacher);
 switch(i){
 case 2:duo('ようこそ、音楽村へ','先輩の湊が舞台袖から手を振る。「譜面台、あと３本だけお願い！」','一緒に運ぶ',{r:12,e:5,n:4,h:-6},'同期の凪と客席で聴く',{b:8,x:4});break;
 case 5:duo(task[0],task[1],task[2],{t:5,m:2},task[3],{n:4,r:6,u:3});break;
 case 8:duo('ピアノ室、あと１コマ','「あ、狙ってたの同じ時間？」凪と同時に予約表に手を伸ばした。空きはあとひとつ。',lab('p')+'をさらう',{p:1,h:-3},'凪に譲って譜読み',{b:6,e:6,l:1});break;
 case 13:duo('放課後の相談',teacher()+'「'+mentors[who][3]+'」','苦手なところを正直に話す',{j:6,e:4,t:2},'自分の解釈を試す',{x:4,v:4},who);break;
 case 17:duo('夏の講習会','駅前のホールで公開レッスンが開かれる。','受講する（2,000円）',{c:-2000,u:5,j:5,x:4},'無料の聴講席へ',{u:2,m:4});break;
 case 19:go('卵焼きが一つ多い','「はい、お弁当。今日、聴きに行くね」母はそう言って、いつもの包みを渡した。',{h:15,v:8});break;
 case 21:event('特待生に選ばれたのは','掲示板に凪の名前。隣に本人が立っている。昨日まで、一緒に練習していたのに。',[['おめでとう！', {b:14,e:6,v:v.b>=15?10:-3}],['先に練習室に行くね',{v:12,t:6,h:-18}],['あとで師匠に相談する',{j:5,m:7}]]);break;
 case 24:duo('文化祭の係決め','「ステージに出る人も、何かひとつお願い！」','後輩の相談に乗る',{d:1,e:4},'公演の告知動画を作る',{z:6,o:1});break;
 case 29:event('先輩からの誘い',v.r>=10?'「春に手伝ってくれたよね。次は一緒に演奏しない？」':'湊が出演者を探している。謝礼は出ないらしい。',[['参加する（交通費1,200円）',{n:10,r:9,c:-1200,h:-9},'gig'],['準備の日程を相談する',{e:6,r:5,n:4},'gig'],['試験があるから早めに断る',{e:6,m:4}]]);break;
 case 32:event(f.gig?'また無償の依頼？':'冬の演奏会','「今回、謝礼は出せないんだけど……」楽器の維持費も気になる。',[['今度も参加する（1,500円）',{c:-1500,h:-9,n:9,w:1}],['交通費を相談する',{e:5,n:4,r:4}],['別の奏者を紹介する',{b:7,e:6}]]);break;
 case 37:if(v.j>=25)go('師匠からの一言',['「今の、君にしか出せない音だね」','「……いいね。ちゃんと聴こえたよ」','「あ、気づいたね。ずいぶん遠くまで聴こえるようになった」'][who],{v:24,m:8},who);else go('空き教室で','自分の演奏を録音して気づいた。最初の一音に力が入りすぎている。',{t:4,u:3});break;
 case 42:duo('春の合同演奏会','湊が引退する。最後に、いっしょに何をしよう？','ふたりで演奏する',{g:1,r:8,u:4},'思い出の写真をまとめる',{r:5,b:7,o:1});break;
 case 47:go('進級おめでとう！','春から２年生。これからは季節ごとに、取り組みたいことを２つずつ決める。３年の春は進路面談だ。',{h:40});break;
 case 48:duo('はじめての後輩','「先輩、ここ、どう数えてますか？」新入生の澪が差し出した譜面は、鉛筆の書き込みでびっしりだ。','譜読みを教える',{d:1,n:4,e:6},'一緒に音を出す',{g:1,u:4,n:3});break;
 case 50:duo('門下の演奏会','先生の推薦枠と、誰でも応募できる枠がある。','推薦を相談',{j:6,n:3},'匿名の録音審査へ',{t:5,e:5});break;
 case 52:event('高３の春、進路面談','「大学でも私のところで続けるつもりかな？」廊下の向こうで、凪の音がする。',[['内部進学・同じ門下',{j:10,m:6},'stay'],['内部進学・門下を替える',{n:8},'change'],['外部受験を相談する',{e:8},'external'],['先に外部の体験レッスンへ',{t:5},'secret'],['留学に挑戦（8,000円）',{c:-8000,x:8,u:5},'abroad'],['一般大学を受験',{m:8},'general']],who);break;
 case 54:if(f.secret)duo('音楽村に秘密はない','「昨日、あいつから電話が来たよ。学生時代の室内楽仲間でね」','学びたいことを打ち明ける',{e:7,j:4},'話題を変える',{j:-12,m:-5},who);else if(f.general)go('願書の締切','凪から連絡が来た。「どこに行っても、うちの演奏会には出てよね」',{b:9,m:5});else go('願書の締切',f.external?'「先方とは昔からの仲間でね。この曲を持っていくといい」':'「どこにいても、君が磨いてきた音は君のものだよ」',{j:5,v:8},who);break;
 case 56:go('私服で迎えた、春',f.route+'。学食の前で湊に会った。「今度、仕事を手伝ってみない？」指導、研究、アルバイトも活動に追加された。',{h:28,n:7});break;
 case 57:duo('学外のステージ','「高校のピアノ室、覚えてる？今度は一緒に舞台、どう？」凪が室内楽を企画している。','一緒に演奏する',{g:2,b:9},'裏方と広報を引き受ける',{o:2,e:5,z:6});break;
 case 58:event('打ち上げのすみっこ','隣に座ったのは、憧れの演奏家、橘 環。「今日、最後まで片付けてた子だよね？」',[['練習の悩みを相談する',{n:10,u:5},'call'],['一緒に舞台の話で盛り上がる',{n:12,m:4},'call'],['明日のために先に帰る',{h:22,t:4}]]);break;
 case 59:if(f.call||v.j>=40||v.r>=30){let ok=testScore()+Math.min(v.a+v.l,8)>=68;event('冬の代役', (f.call?'「この前の君、来週空いてる？」打ち上げで隣だった演奏家だ。':'「君を推薦しておいたよ」紹介の電話が来た。')+'譜面を開く。難しい。',[['引き受ける',{},ok?'winwork':'losework'],['早めに辞退して仲間を紹介',{e:8,b:7}]])}else go('電話が鳴らない','紹介の仕事がなくても公開審査は受けられる。匿名で参加できる募集を見つけた。',{m:6});break;
 case 61:duo('駅までの遠回り','凪「今日、一緒に帰らない？」','ちょっとだけ遠回りする',{love:1,m:8,b:4},'仲間を誘ってごはんへ',{b:8,n:4});break;
 case 62:event('秋の演奏会・誰の紹介？','「どこの門下？」受付でそう聞かれた。隣の掲示板には、名前を伏せて演奏を審査する公募もある。',[['師匠に推薦をお願いする',v.j>=40?{w:1,n:8,j:4}:{j:6,m:-2}],['自分で応募し、共演者との約束を守る',{e:6,h:-6},'openstage'],['今回は客席で聴く',{x:5,v:5}]]);break;
 case 66:duo('教える側に立つ','澪「先輩、何度やっても、ここで止まるんです」','練習方法を一緒に考える',{d:2,e:5},'資料を調べて研究ノートにする',{f:2,u:4});break;
 case 68:duo('卒業後を考える','演奏と並行して、新しいことを始めよう。','大学院の研究室を見学',{f:1,u:6},'録音と発信に力を入れる',{o:2,z:10});break;
 case 71:go('卒業の日','「いつかまた、一緒にやろう」ここからは年ごとに２つの活動を選ぶ。メニューの進路帳で未来の条件を確認しよう。',{h:42});break;
 case 72:duo('最初の春','生活費も、練習時間も必要だ。','教室で教えながら演奏',{d:2,c:6000},'仲間と自主公演を開く',{g:2,b:7,n:4});break;
 case 75:go('久しぶりの声',v.r>=12?'「あの日、譜面台を運んでくれたよね」湊からの仕事の電話だった。':'大学の仲間から、小さな演奏会に誘われた。',v.r>=12?{q:1,c:6500,w:1}:{g:1,b:8});break;
 case 77:duo('かつての自分へ','母校の生徒から「音楽の仕事ってどうですか？」と聞かれた。','レッスンと研究を紹介する',{f:1,d:1},'演奏会の舞台裏を動画にする',{o:1,z:8});break;
 default:if(i<47&&Math.random()<.16){const alt=[['雨の練習室','窓を打つ雨がメトロノームみたい。',{u:2,m:2}],['忘れ物','譜面の忘れ物を届けた。顔と名前を覚えてもらった。',{e:3,r:2}],['放課後の差し入れ','凪がパンを半分くれた。',{h:9,b:3}],['帰りの電車','好きな演奏を思い浮かべていたら、練習したくなってきた。',{v:6}]];let a=alt[Math.floor(Math.random()*alt.length)];log(a[0],a[1],apply(a[2]))}
 }}
function choose(i){
 let ev=s.queue[0];if(!ev||!ev.opts[i])return;
 let [title,ds,op]=ev.opts[i];if(!costOk(ds))return;
 s.queue.shift();let diff=apply(ds);log(ev.title,title==='次へ'?ev.txt:title,diff);s.logs[0].date=date(ev.turn??s.i);
 if(op){
 if(['winwork','losework'].includes(op)){go(op==='winwork'?'次もお願いできる？':'合わせに追いつけない',op==='winwork'?'初見の練習が役に立った。本番後、次の仕事の連絡が届いた。':'紹介で舞台に立つ機会を得たけど、難所の準備が追いつかなかった。次は聴音と楽典もさらってから。',op==='winwork'?{w:2,q:1,c:8000,e:6}:{m:-6,t:3})}
 if(op==='openstage'){let ok=s.val.e>=60&&testScore()>=65;
 if(ok){s.flags.pass=true;s.flags.independent=true;go('名前を知らない審査員から','「この音が欲しかったんです」。本番の後、約束どおり譜面を返しに行くと、共演者から次の仕事の相談まで受けた。',{q:1,w:1,c:6000,m:7})}
 else go('審査を終えて','演奏評価65点と誠実さ60が目標。今回は届かなかった。次の公開審査に向けて、練習を続けよう。',{t:3,u:3})}
 if(op==='retry')go('再試験・合格','つまずいた場所を一つずつやり直して、今度は最後までやり切った。',{v:4});
 if(['call','gig','secret','external','general'].includes(op))s.flags[op]=true;
 if(['stay','change','external','secret','abroad','general'].includes(op)){
 s.flags.route={stay:'内部進学で同じ門下へ',change:'内部進学で新しい門下へ',external:'外部受験で別の音大へ',secret:'外部受験で別の音大へ',abroad:'海外の音楽院に留学',general:'一般大学の演奏サークルへ'}[op];
 if(['change','external','secret','abroad'].includes(op))event('新しい門下','合格したら、誰のもとで学びたい？ 今の師匠との思い出は日誌に残る。',mentors.flatMap((m,k)=>k===s.teacher?[]:[[m[0]+' ・ '+m[1],{},'switch'+k]]))}
 if(/^switch[012]$/.test(op))s.flags.newTeacher=+op.at(-1)}
 render();if(!s.pending&&Object.keys(diff).length&&!s.queue.length)toast(Object.entries(diff).slice(0,3).map(([k,v])=>lab(k)+(v>0?'＋':'')+v).join('　'))
}
function goals(){
 let v=s.val;
 return [[['t',80],['x',75],['w',5]],[['t',75],['g',4],['u',65],['pass',1]],[['g',6],['b',35],['u',60]],[['q',3],['e',65],['t',62]],[['f',4],['d',3],['u',75]],[['d',4],['e',60]],[['o',5],['z',50]],[]].map((req,i)=>{
 let n=k=>k==='pass'?Number(!!s.flags.pass):v[k];
 return {title:endings[i][0],ok:req.every(([k,x])=>n(k)>=x),tip:req.map(([k,x])=>(k==='pass'?'公開審査':lab(k))+' '+n(k)+'/'+x).join('　')||'いつでも選べる道'}})}
function future(pick=false){return goals().map((g,i)=>'<div class="log"><b>'+(g.ok?'★ ':'◇ ')+g.title+'</b><p class="muted">'+g.tip+'</p>'+(g.ok&&pick?btn('この道へ進む','finish('+i+')','btn'):'')+'</div>').join('')}
function finish(n){if(!goals()[n].ok||s.mode!=='pick')return;s.mode='end';s.end=n;write('ends',[...new Set([...read('ends',[]),n])]);render()}
function portrait(uni){return '<div class="portrait '+lookClasses(s,uni)+'"></div>'}
function render(){
 if(s.queue.length){let q=s.queue[0],guest=guestFor(q);save();
 show('<div class="shell">'+bar('音楽村')+'<div class="scene sheet encounter"><div class="scenePic"><div class="flourish" aria-hidden="true"><i>✦</i><i>♪</i><i>✧</i><i>♫</i></div>'+(guest?guestArt(guest,(q.turn??s.i)>=56):Number.isInteger(q.who)&&mentors[q.who]?face(q.who):portrait(s.pending?s.i>=56:s.i>56))+'</div><div class="pad col"><div class="sceneMeta"><span class="eyebrow">'+(guest?guests[guest][0]:mentors[q.who]?mentors[q.who][0]:'音楽村のひとこま')+'</span><span class="sceneWallet">'+ic('wallet')+'主人公の所持金 <b>'+money(s.val.c)+'</b></span></div><h2>'+esc(q.title)+'</h2><p>'+esc(q.txt)+'</p>'+q.opts.map(([t,d],i)=>btn(esc(t)+(costOk(d)?'':'（残高不足）'),'choose('+i+')',q.opts.length===1?'btn':'line',!costOk(d))).join('')+'</div></div></div>');return}
 if(s.pending){save();report();return}
 if(s.i>=80&&s.mode==='play')s.mode='pick';save();
 if(s.mode==='pick'){show('<div class="shell">'+bar('30歳の春')+'<div class="sheet"><h2>これから、どんな音楽人生を送る？</h2><p>★ のついた道から一つ選ぼう。</p>'+future(true)+'</div></div>');return}
 if(s.mode==='end'){
 let e=endings[s.end];show('<div class="shell">'+bar('エピローグ')+'<div class="scene sheet"><div class="scenePic">'+portrait(true)+'</div><div class="pad col"><div class="eyebrow">'+esc(s.name)+'　／　'+s.major+'　・　'+teacher()+'</div><h2>'+e[0]+'</h2><p class="serif" style="line-height:1.95">'+e[2]+'</p><p>'+ (s.val.love?'今も大事な本番の前には、凪から短いメッセージが届く。':'')+'</p><div class="note">'+esc(s.flags.route)+(s.flags.independent?'<br>門下の推薦を使わず、秋の公募で次の仕事をつかんだ。':'')+'<br>本番実績 '+s.val.w+'　仕事実績 '+s.val.q+'　知名度 '+s.val.z+'</div>'+btn('日誌を読み返す','journal()')+btn('思い出帳','album()')+btn('タイトルへ','home()','btn')+'</div></div></div>');return}
 board()
}
function delta(d){return '<div class="change">'+Object.entries(d).map(([k,v])=>'<span class="'+(v<0?'down':'')+'">'+esc(lab(k))+' '+(v>0?'+':'')+Number(v)+'</span>').join('')+'</div>'}
function stats(keys){return '<div class="stats">'+keys.map(k=>'<div class="stat"><span>'+lab(k)+'</span><div class="track"><i style="width:'+s.val[k]+'%;'+(k==='h'?'background:'+(s.val.h<=25?'#d4665c':'#35a58b'):k==='v'?'background:#e59636':'')+'"></i></div><em>'+s.val[k]+'</em></div>').join('')+'</div>'}
function agenda(brief=false){
 let list=Object.keys({...dates,...exams}).map(Number).filter(n=>n>=s.i);
 if(brief){let i=list[0],test=Object.keys(exams).map(Number).find(k=>k>=s.i),e=test!=null?examData(test):null;
 return '<div class="note"><div class="between"><b>'+(i===s.i?'今回':date(i))+'　'+(dates[i]||e?.title||'')+'</b>'+btn('予定表','calendar()','smallbutton')+'</div>'+(e?'<div class="small">'+(test===s.i?'今回の目標':date(test))+'　'+e.title+'　'+e.score+' / '+e.goal+e.unit+'</div>':'<div class="small">進路帳で将来の条件を確認しよう</div>')+'</div>'}
 return list.map(n=>{let e=exams[n]?examData(n):null;return '<div class="log"><b>'+date(n)+'　'+(e?e.title:dates[n])+'</b>'+(e?'<p>'+e.score+' / '+e.goal+e.unit+'　'+e.hint+'</p>':'')+'</div>'}).join('')}
const nav=()=>'<nav class="tabs">'+[['人物帳','relations','people'],['予定表','calendar','calendar'],['日誌','journal','book'],['進路帳','goalsPop','star']].map(([t,f,icn])=>btn(ic(icn)+t,f+'()','')).join('')+'</nav>';
function summaryPop(){popup('前回の練習記録',s.summary.map(o=>'<div class="log"><b>'+esc(o.title)+'</b><p>'+esc(o.desc)+'</p>'+delta(o.ds)+'</div>').join('')+btn('日誌を見る','journal()'))}
function journal(){popup('音楽日誌',s.logs.map(o=>'<div class="log"><small>'+esc(o.date)+'</small><br><b>'+esc(o.title)+'</b>　'+esc(o.desc)+delta(o.ds)+'</div>').join('')||'最初の一歩を踏み出そう。')}
function goalsPop(){popup('進路帳','<p>未来の条件を満たすと★に変わるよ。最後は自分で選べる。</p>'+future())}
function calendar(){popup('予定表','<p class="note">'+date(s.i)+'　／　'+lab('p')+' '+s.val.p+' / 4<br>'+course.slice(1).map(k=>lab(k)+' '+s.val[k]).join('　')+'</p>'+agenda())}
function relations(){popup('人物帳','<div class="col">'+mentors.map((m,i)=>'<div class="row">'+face(i)+'<div><b>'+m[0]+(i===s.teacher?'・師匠':'')+'</b><p>'+m[2]+'</p></div></div>').join('')+stats(['j','r','b','z'])+guestBook()+'</div>')}
function details(k){
 if(isPractice(k))return (s.val.t>=100?'演奏技術は最高レベル。':'練習経験値は基本4pt。楽典の学習・やる気80以上・連続練習で各＋1pt。')+'体力 −14（連続なら −22）　やる気 −2。体力12〜29で練習すると、まれに技術 −1。';
 if(k==='study')return '４科目の学習回数を別々に記録';
 if(k==='extra')return '手伝い・演奏会・仕事など';
 if(k==='lesson')return teacher()+'　'+mentors[s.teacher][2];
 if(k==='piano')return s.val.p>=4?'仕上げ済み。さらに通すとメンタルも伸びる。':'次は「'+stages[s.val.p]+'」　体力 −7';
 if(k==='offer'||k==='exam')return '演奏評価 '+(testScore()+Math.min(s.val.a+s.val.l,8))+' / '+(s.i>=56?69:49)+'点'+(k==='offer'?'。紹介には人脈35・先輩30・師匠40のいずれか、打ち上げの縁、または秋の公募で得た信用が必要。':'。人脈条件なし。');
 return Object.entries(acts[k][3]).map(([id,x])=>lab(id==='t'?'techXP':id)+' '+(x>0?'+':'')+x).join('　')
}
function actionList(study){
 let a=study?['a','l','k','y']:['hand','outing','video','exam','offer',...(s.i>=48?['teach']:[]),...(s.i>=56?['part','research']:[])];
 popup(study?'音楽科目':'学外・その他の活動','<div class="col">'+a.map(k=>btn(ic(acts[k][2])+'<span>'+label(k)+(study?'　'+s.val[k]+'回':'')+'<small>'+details(k)+'</small></span>',"add('"+k+"')",'line option',k==='outing'&&s.val.c<800)).join('')+'</div>')}
function add(k){
 if(k==='drumPicker')return practiceChoice();
 if(k==='secondPractice'&&!isPercussion(s.major))return;
 if(k==='study'||k==='extra')return actionList(k==='study');
 if(s.plan.length>=2)return toast('予定の枠を押すと選び直せるよ');
 s.plan.push(k);save();closePop();board(false)}
function removePlan(i){s.plan.splice(i,1);save();board(false)}
function board(reset=true){
 let v=s.val,uni=s.i>=56,plan=s.plan,latest=s.logs[0],period=s.i<48?'今週':s.i<72?'今季':'今年';
 function actionButton(k){
  const drum=k==='drumPicker',a=acts[drum?'practice':k];
  const title=drum?'個人練習':label(k);
  const caption=drum?'楽器を選ぶ':k==='piano'?v.p+' / 4 段階':k==='study'?'合計 '+academic()+' 回':a[1];
  return btn(ic(a[2])+title+'<small>'+caption+'</small>',"add('"+k+"')",'act '+((drum?plan.some(isPractice):plan.includes(k))?'mark':''),plan.length===2||k==='outing'&&v.c<800)
 }
 const actions=[isPercussion(s.major)?'drumPicker':'practice','lesson','ensemble','piano','study','friends','rest',uni?'offer':'outing','extra'];
 let line=v.h<20?'疲れたな。ちょっと休もう。':s.i===0?'春だ！ 何から始めよう？':s.teacher===1&&s.flags.prep?'宿題、先生に聴いてほしい！':v.v>=90?'今日はすごくいい音がする！':s.i>=72?'次はどんな舞台に立とう？':s.i<11&&v.p<4?'副科の練習も忘れずにね。':['合奏の時間、楽しみだな。','練習室、空いてるかな？','お昼は凪と食べようかな。','あの音、もう一度出したいな。'][s.i%4];
 let slots=[0,1].map(i=>btn('<span><small>'+(s.i<48?['平日','週末'][i]:['前半','後半'][i])+'</small>'+(plan[i]?label(plan[i])+' ×':'＋ 予定を選択')+'</span>',plan[i]?'removePlan('+i+')':"toast('下の行動から選んでね')",'line '+(plan[i]?'filled':''))).join('');
 let html='<div class="shell">'+bar(date(s.i))+'<div class="board"><div class="col">'+notices()+'<div class="stage">'+avatar(s,uni)+'<div class="bubble">'+line+'</div><div class="plate">'+esc(s.name)+'　'+s.major+(isPercussion(s.major)?'専攻':'')+'</div></div><div class="sheet col"><div class="between"><b>'+teacher()+'</b><span class="small">所持金　'+money(v.c)+'</span></div>'+stats(eight)+techniqueProgress()+(s.summary?'<div style="font-size:.83rem" class="between"><b>'+s.summary.map(a=>esc(a.title)).join(' ＋ ')+'</b>'+btn('前回の結果','summaryPop()','smallbutton')+'</div>':'')+'</div>'+nav()+'</div><div class="sheet col task">'+agenda(true)+'<div class="between"><h3>'+period+'の予定</h3><small>行動を２つ選択</small></div><div class="grid plans">'+slots+'</div><div class="acts">'+actions.map(actionButton).join('')+'</div>'+(plan.length?'<small class="muted">'+details(plan.at(-1))+'</small>':'')+btn(ic('play')+period+'を始める','advance(true)','btn',plan.length<2)+(latest?'<div class="log"><div class="between"><b>'+esc(latest.title)+'</b>'+btn('結果を読む','journal()','smallbutton')+'</div>'+esc(latest.desc)+delta(latest.ds)+'</div>':'')+'</div>'+nav()+'</div></div>';
 if(reset)show(html);else{let top=window.scrollY;app.innerHTML=html;window.scrollTo(0,top)}
}
// Keep cast assignments independent of the save format, including events saved in v7.
const guests={
 minato:['湊','先輩','舞台袖でいつも走り回っている。忙しいときに手を貸してくれた人のことは、何年たっても忘れない。',0],
 nagi:['凪','同期・ライバル','朝一番の練習室の常連。負けず嫌いだけど、いい演奏を聴くと真っ先に拍手する。',1],
 mio:['澪','後輩','譜面いっぱいに鉛筆でメモする努力家。「どうして？」と聞かれて、こちらが教わることも。',2],
 tamaki:['橘 環','演奏家','いくつもの舞台を掛け持ちする人気奏者。打ち上げでは、舞台裏で働く人にも必ず声をかける。',3],
 mom:['お母さん','','',3]
};
const castByScene=new Map([
 ['ようこそ、音楽村へ','minato'],['先輩からの誘い','minato'],['春の合同演奏会','minato'],['私服で迎えた、春','minato'],
 ['ピアノ室、あと１コマ','nagi'],['特待生に選ばれたのは','nagi'],['学外のステージ','nagi'],['駅までの遠回り','nagi'],
 ['はじめての後輩','mio'],['教える側に立つ','mio'],['打ち上げのすみっこ','tamaki'],['卵焼きが一つ多い','mom']
]);
function guestFor(q){
 if(q.title==='願書の締切'&&q.txt.includes('凪'))return 'nagi';
 if(q.title==='久しぶりの声'&&q.txt.includes('湊'))return 'minato';
 if(q.title==='冬の代役'&&s.flags.call)return 'tamaki';
 return castByScene.get(q.title)
}
function guestArt(id,adult){
 const campus=id==='tamaki'||(id!=='mom'&&adult);
 return '<div class="portrait guest '+(campus?'campus':'school')+' tile'+guests[id][3]+'" aria-hidden="true"></div>'
}
function guestBook(){
 return ['minato','nagi','mio','tamaki'].map(id=>{
 const [name,role,bio]=guests[id];
 return '<div class="row friend"><div class="cameo">'+guestArt(id,s.i>=56)+'</div><div><b>'+name+'</b>　<small>'+role+'</small><p>'+bio+'</p></div></div>'
 }).join('')
}
function notices(){
 const soon=[];
 for(let d=0;d<=3;d++){
  const i=s.i+d;
  if(!exams[i]&&!dates[i])continue;
  const when=i<48?['今週','来週','2週間後','3週間後'][d]:
   i<72&&s.i>=48?['今季','次の季節',date(i),date(i)][d]:
   s.i>=72?['今年','来年','2年後','3年後'][d]:date(i);
  const title=exams[i]?examData(i).title:dates[i];
  soon.push({i,line:when+'は'+title+'だよ！'})
 }
 if(!soon.length)return '';
 const important=soon.find(a=>exams[a.i])||soon[0];
 const more=soon.filter(a=>a!==important).map(a=>'<small>'+a.line+'</small>').join('');
 return btn(ic('bell')+'<span>'+important.line+more+'</span><span aria-hidden="true">›</span>','calendar()','notice')
}
let weekAnimation=null;
function playWeek(plan){
 const ms=1280;
 const state=weekAnimation={};
 const times=s.i<48?['平日','週末']:['前半','後半'];
 pop.innerHTML='<div class="movie"><div class="between"><b>'+date(s.i)+'</b>'+btn('スキップ','finishWeek()','skip')+'</div><div id="actionStage"></div><div class="grid">'+plan.map((k,j)=>'<div id="step'+j+'" class="step"><small>'+times[j]+'</small>'+label(k)+'</div>').join('')+'</div></div>';
 pop.oncancel=e=>{e.preventDefault();finishWeek()};
 function step(j){
  if(state!==weekAnimation)return;
  if(j===2)return finishWeek();
  const k=plan[j],rest=k==='rest',study=['l','k','y','research','teach'].includes(k);
  const signs=rest?['Z','z','z']:study?['✦','✎','✧']:k==='friends'?['♥','✦','♥']:['♪','♫','♩'];
  const prop=isPractice(k)?majorArt(practiceMajor(k)):ic(acts[k][2]);
  $('step0').className='step '+(j?'done':'current');
  $('step1').className='step '+(j?'current':'');
  $('actionStage').innerHTML='<div class="actionRoom '+(rest?'night':study?'reading':'beat')+'"><div class="actionTitle" role="status">'+times[j]+'　'+label(k)+'</div>'+avatar(s,s.i>=56)+'<div class="prop">'+prop+'</div><div class="accents" aria-hidden="true">'+signs.map(x=>'<i>'+x+'</i>').join('')+'</div><div class="meter" style="animation-duration:'+ms+'ms"></div></div>';
  state.timer=setTimeout(()=>step(j+1),ms)
 }
 step(0);pop.showModal();pop.scrollTop=0
}
function finishWeek(){
 if(!weekAnimation)return;
 clearTimeout(weekAnimation.timer);weekAnimation=null;pop.oncancel=null;
 closePop();render()
}
let eraseTarget=null;
function askErase(i,fresh){
 const a=read(i,null);if(!a||![0,1,2].includes(i))return;
 eraseTarget={i,fresh,snapshot:JSON.stringify(a)};
 popup('この記録を削除する？','<div class="col"><div class="note"><b>記録 '+(i+1)+'　'+esc(a.name)+'・'+esc(a.major)+'</b><br>'+esc(stamp(a))+'</div><p>削除すると元に戻せません。ほかの記録と思い出帳は残ります。'+(s&&i===slot?'プレイ中の記録なので、削除後はタイトルに戻ります。':'')+'</p>'+btn('キャンセル','slots('+fresh+')','btn')+btn('この記録を削除','eraseSlot()','eraseNow')+'</div>');
 pop.querySelector('.btn')?.focus()
}
function eraseSlot(){
 if(!eraseTarget)return;
 const {i,fresh,snapshot}=eraseTarget;eraseTarget=null;
 try{
  const now=localStorage.getItem(key+i);
  if((now??JSON.stringify(mem[i]))!==snapshot){
   popup('記録が変わりました','<p>削除を中止しました。もう一度記録を確認してください。</p>'+btn('セーブ管理へ','slots(false)','btn'));return
  }
  localStorage.removeItem(key+i);delete mem[i]
 }catch{
  popup('削除できませんでした','<p>ブラウザの保存設定を確認してください。</p>'+btn('セーブ管理へ','slots(false)','btn'));return
 }
 if(s&&slot===i)home();
 else{if(!s&&app.querySelector('.cover'))home();slots(fresh)}
 toast('記録 '+(i+1)+' を削除しました')
}

home();

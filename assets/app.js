// 働き方診断（3問）: 回答はブラウザ内でのみ処理し、送信・保存しない
(function(){
  var answers={};
  var questions=document.querySelectorAll('[data-question]');
  var result=document.getElementById('diagnosis-result');
  if(!questions.length||!result) return;
  function showStep(n){
    questions.forEach(function(q,i){ q.style.display=(i===n)?'block':'none'; });
  }
  showStep(0);
  questions.forEach(function(q,qi){
    q.querySelectorAll('.choice').forEach(function(btn){
      btn.addEventListener('click',function(){
        answers[q.getAttribute('data-question')]=btn.getAttribute('data-value');
        if(qi+1<questions.length){ showStep(qi+1); }
        else { showResult(); }
      });
    });
  });
  function showResult(){
    questions.forEach(function(q){ q.style.display='none'; });
    var type,desc,cta;
    if(answers.style==='spot'){
      type='単発・派遣で柔軟に働くタイプ';
      desc='常勤に縛られず、働ける日から選ぶ働き方が合っています。単発・派遣・常勤まで扱う相談先で、まず自分のエリアの案件の有無を確認するのが近道です。';
      cta='mc';
    }else if(answers.night==='none'||answers.priority==='life'){
      type='夜勤なし・生活リズム優先タイプ';
      desc='クリニック、訪問看護、日勤のみの病棟など、夜勤のない求人は公開求人だけでは見つけにくいことがあります。条件を伝えて探してもらう転職エージェント型の相談が向いています。';
      cta='levawell';
    }else if(answers.priority==='career'){
      type='キャリアアップ・専門性タイプ';
      desc='急性期や専門分野で経験を積みたい場合は、職場の教育体制や症例の幅まで確認できる相談先が重要です。求人数の多い大手と、職場情報に強い相談先を比べるのがおすすめです。';
      cta='mynavi';
    }else{
      type='条件を整理して比べるタイプ';
      desc='まずは希望条件（夜勤回数、休日、給与の内訳）を整理し、複数の相談先で求人の出方を比べるのが失敗の少ない進め方です。';
      cta='levawell';
    }
    document.getElementById('result-type').textContent=type;
    document.getElementById('result-desc').textContent=desc;
    result.querySelectorAll('[data-result-cta]').forEach(function(el){
      el.style.display=(el.getAttribute('data-result-cta')===cta)?'inline-block':'none';
    });
    result.classList.add('show');
    result.scrollIntoView({behavior:'smooth',block:'start'});
  }
  var retry=document.getElementById('diagnosis-retry');
  if(retry) retry.addEventListener('click',function(){
    answers={}; result.classList.remove('show'); showStep(0);
  });
})();

// 夜勤手当かんたん計算
(function(){
  var per=document.getElementById('calc-per'),times=document.getElementById('calc-times'),out=document.getElementById('calc-out');
  if(!per||!times||!out) return;
  function calc(){
    var v=(parseFloat(per.value)||0)*(parseFloat(times.value)||0);
    out.textContent='月額の目安：'+v.toLocaleString('ja-JP')+'円';
  }
  per.addEventListener('input',calc); times.addEventListener('input',calc); calc();
})();

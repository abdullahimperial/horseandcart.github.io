/* English and Urdu share one set of chapter records. Keep user text out of HTML. */
(() => {
  'use strict';
  const model = window.StageModel;
  const root = document.getElementById('stages');
  const storageKey = 'pf-course-stages-v1';
  const $ = s => root.querySelector(s);
  const esc = value => String(value ?? '').replace(/[<>&"']/g, x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]));
  const urlFor = n => '#chapter-'+n;
  const indexOfChapter = () => Number(/^#chapter-([1-7])$/.exec(location.hash)?.[1]) || 0;
  let ur = false, chapters = window.MoneyChapters, available = true;
  const t = (en, translated) => ur ? translated : en;
  const num = n => String(n).padStart(2, '0');
  const copy = s => ur ? esc(s).replace(/[$]?\d[\d,]*(?:[.]\d+)?%?/g, '<bdi dir="ltr">$&</bdi>') : esc(s);
  const link = (href, label, cls='') => `<a class="${cls}" href="${href}">${label}</a>`;
  const arrow = '<span aria-hidden="true" class="mc-arrow">→</span>';
  const heading = () => t('My action plan','میرا عملی منصوبہ');
  const menu = () => t('All chapters','تمام ابواب');
  const planUrl = '#plan';
  const next = n => n ? urlFor(n) : planUrl;
  const read = key => {
    try { return localStorage.getItem(key); }
    catch (_) { available=false; return null; }
  };
  function parse(raw) {
    try { return model.restore(JSON.parse(raw)); }
    catch (_) { return model.restore(); }
  }
  let snapshot = read(storageKey);
  const data = parse(snapshot);
  function warning() {
    const box = document.getElementById('chapter-storage');
    box.hidden=available;
    if (!available) box.textContent=t('Storage is unavailable. Keep this page open and download your plan before leaving.','محفوظ کرنے کی سہولت دستیاب نہیں۔ صفحہ بند کرنے سے پہلے اپنا منصوبہ ڈاؤن لوڈ کر لیں۔');
  }
  function save() {
    if(!available) return;
    try {
      const latest = localStorage.getItem(storageKey);
      if(latest!==snapshot) model.reconcile(data,parse(snapshot),parse(latest));
      const written=JSON.stringify(data);
      if(written!==latest) localStorage.setItem(storageKey, written);
      snapshot=written;
    }
    catch (_) { available=false; warning(); }
  }
  const done = i => model.complete(data.chapters[i], chapters[i]);
  const oldIDs = [1,2,3,4,5,6,7,8,9].filter(i =>
    ['pf-course-workbook-v2-m','pf-course-module-','pf-course-position-m'].some(prefix=>read(prefix+i)) || read('pf-course-m'+i+'-action'));
  function earlier() {
    if (!oldIDs.length) return '';
    const names = [t('Games','کھیل'), ...chapters.map(c=>c.name), t('Personal story','ذاتی کہانی')];
    return `<details class="mc-old"><summary>${t('Your earlier workbooks','آپ کی پچھلی ورک بکس')}</summary>
      <p>${t('Your previous notes and completion marks are still in the original workbooks. The seven new exercises have their own progress.','پرانے نوٹس اور تکمیل کے نشانات اصل ورک بکس میں موجود ہیں۔ سات نئی مشقوں کی پیش رفت الگ محفوظ ہوتی ہے۔')}</p>
      <div class="mc-links">${oldIDs.map(i=>link('module-'+i+'.html#activities',names[i-1]+(read('pf-course-module-'+i)==='complete'?' ✓':''))).join('')}</div></details>`;
  }
  function progress() {
    const {count} = model.summary(data, chapters);
    return `<div class="mc-progress"><strong>${t(count+' of 7 chapters complete','سات میں سے '+count+' ابواب مکمل')}</strong>
      <progress aria-label="${t('Chapters complete','مکمل ابواب')}" max="7" value="${count}"></progress></div>`;
  }
  function chapterMenu(active, full=false) {
    return `<ol class="${full?'mc-contents':'mc-list'}">${chapters.map((c,i)=>{
      const row=data.chapters[i];
      const badge=done(i)?t('Complete','مکمل'):row.guess!==null||row.practised||row.action?t('In progress','جاری ہے'):'';
      return `<li><a href="${urlFor(i+1)}" ${i+1===active?'aria-current="page"':''}>
        <span class="mc-number ${done(i)?'mc-passed':''}">${done(i)?'✓':num(i+1)}</span>
        <span><strong>${c.name}</strong>${full?`<small>${c.goal}</small>`:''}</span>
        ${full?`<span class="mc-state">${badge}</span>${arrow}`:''}</a></li>`;
    }).join('')}</ol>`;
  }
  // Review dates use the learner’s calendar day. No reminders leave the device.
  function due(row) {
    const now=new Date();
    const today=[now.getFullYear(),num(now.getMonth()+1),num(now.getDate())].join('-');
    return row.action.trim() && row.date && row.date<=today && !row.review.trim();
  }
  function home() {
    const {next:n} = model.summary(data,chapters);
    const cta = !n ? heading() : data.last ? t('Continue','جاری رکھیں')+' · '+chapters[n-1].name : t('Start with Understand','پہلے سمجھیں');
    root.innerHTML=`<div class="mc-cover">
      <div><span class="mc-eyebrow">${t('A course by Abdullah Mohiuddin','عبداللہ محی الدین کا کورس')}</span>
        <h1 tabindex="-1">${t('Make a plan for your money.','اپنے پیسوں کا منصوبہ بنائیں۔')}</h1>
        <p>${copy(t('Follow the seven stages of Let’s Fix Money. Try an example from the workshop in each chapter. See how saving $37 a month could help when a $450 repair comes up.','کتاب کے سات مرحلے سیکھیں۔ ہر باب میں ورکشاپ کی ایک مثال خود آزمائیں۔ دیکھیں کہ ہر ماہ $37 بچانے سے $450 کی مرمت کے وقت کتنی مدد ملتی ہے۔'))}</p>
        <div class="mc-actions">${link(next(n),cta+' '+arrow,'mc-btn mc-start')}${n ? link(planUrl,heading(),'mc-quiet') : ''}</div>
      </div>
      <div class="mc-ledger">
        <div class="mc-ledger-title">${t('What is cash flow?','رقم کا بہاؤ کیا ہے؟')}</div>
        <p>${t('Compare the money coming in with the money going out over the same period.','ایک ہی مدت میں آنے اور جانے والی رقم کا موازنہ کریں۔')}</p>
        <p><strong>${t('Surplus','بچت')}</strong> ${t('More comes in than goes out.','آمدنی خرچ سے زیادہ ہے۔')}</p>
        <p><strong>${t('Shortfall','کمی')}</strong> ${t('More goes out than comes in.','خرچ آمدنی سے زیادہ ہے۔')}</p>
        ${link('#chapter-1',t('Learn about cash flow and net worth','رقم کا بہاؤ اور خالص مالیت سمجھیں')+' '+arrow)}
      </div></div>
      ${data.chapters.some(due)?link(planUrl,t('An action is ready to review. What changed?','ایک قدم کے جائزے کا وقت آ گیا۔ کیا بدلا؟')+' '+arrow,'mc-reminder'):''}
      <section class="mc-outline" id="chapters">
        <div class="mc-spread"><h2>${t('The seven chapters','سات ابواب')}</h2>${progress()}</div>
        ${chapterMenu(0,true)}
        <p class="mc-muted">${t('Start anywhere. Use fictional amounts in Canadian dollars. No book or account required. Your progress stays in this browser.','کسی بھی باب سے شروع کریں۔ فرضی رقم کینیڈین ڈالر میں استعمال کریں۔ کتاب یا اکاؤنٹ درکار نہیں۔ آپ کی پیش رفت اسی براؤزر میں محفوظ رہتی ہے۔')}</p>
        ${earlier()}
        <div class="mc-links">${link('#videos',t('Video lessons','ویڈیو اسباق'))}${link('../games.html',t('Optional games','اختیاری کھیل'))}</div>
      </section>`;
  }
  function references(n) {
    const ref = (m,l,en,u) => ['module-'+m+'.html#slide-'+l,en,u];
    const links = [
      [ref(2,1,'The horse and cart','گھوڑا اور گاڑی'),ref(2,6,'The true cost of a purchase','خریداری کی اصل لاگت'),ref(2,8,'Cash flow and net worth','رقم کا بہاؤ اور خالص مالیت'),['../games/financial-life.html','Play Financial Life (optional)','اختیاری کھیل — مالی زندگی'],['../games/snakes-and-ladders.html','Play Snakes & Ladders (optional)','اختیاری کھیل — سانپ سیڑھی']],
      [ref(3,3,'Audit a statement','اسٹیٹمنٹ کا جائزہ'),ref(3,5,'Credit card rewards','کریڈٹ کارڈ کے انعامات'),ref(3,6,'Repair or replace?','مرمت یا تبدیلی؟'),['../apps/savings-planner/','Four-pillar savings planner','بچت کے چار ستونوں کا منصوبہ']],
      [ref(4,2,'Build an emergency system','ہنگامی حالات کی تیاری'),ref(4,8,'Check payment terms','ادائیگی کی شرائط'),['../activities/statement-calendar.html','Statement calendar','اسٹیٹمنٹ کا کیلنڈر']],
      [['../activities/tap-vs-leak.html','Try Tap vs. Leak','نل یا رِساؤ آزمائیں'],ref(5,3,'Spot a scam','دھوکا پہچانیں'),ref(5,4,'Keep part of a raise','اضافی تنخواہ میں سے بچت'),ref(9,6,'A mortgage payment explained','گھر کے قرض کی قسط')],
      [ref(6,8,'Employer matching','آجر کی شراکت'),
        ref(6,12,'Education after high school (RESP)','اسکول کے بعد تعلیم (RESP)'),
        ref(6,13,'Long-term disability savings (RDSP)','معذوری کی صورت میں طویل مدتی بچت (RDSP)'),
        ref(6,14,'Retirement savings (RRSP)','ریٹائرمنٹ کی بچت (RRSP)'),
        ref(6,15,'Tax-free savings (TFSA)','ٹیکس سے آزاد بچت (TFSA)'),
        ref(6,16,'First home savings (FHSA)','پہلے گھر کے لیے بچت (FHSA)'),ref(6,17,'Verify current rules','موجودہ قواعد کی تصدیق')],
      [ref(7,4,'Teaching money skills','مالی ہنر سکھائیں'),ref(9,2,'Abdullah’s education story','عبداللہ کی تعلیم کی کہانی'),ref(7,8,'Inheritance','وراثت')],
      [ref(8,3,'Choosing where to help','مدد کا انتخاب'),ref(8,9,'Giving time','وقت کا عطیہ'),ref(8,10,'Supporting local businesses','مقامی کاروبار کی مدد')]
    ][n-1];
    return `<details class="mc-more"><summary>${t('Optional reading, tools and activities','مزید مطالعہ اور اختیاری مشقیں')}</summary>
      <div class="mc-links">${links.map(([href,en,u])=>link(href,t(en,u))).join('')}</div></details>`;
  }
  // Keep equations in reading order, including in an Urdu page.
  function worked(c) {
    const rows=c.worked.map(([label,value])=>{
      const amount=value.match(/^[0-9$,.% ×+÷=−()]*[0-9%](?=\s|$)/);
      const result=amount
        ? `<bdi dir="ltr">${esc(amount[0])}</bdi>${copy(value.slice(amount[0].length))}`
        : copy(value);
      return `<div><dt>${copy(label)}</dt><dd>${result}</dd></div>`;
    });
    return `<div class="mc-work"><dl>${rows.join('')}</dl></div>`;
  }
  function question(c,item,first) {
    const field=first?'guess':'check', items=first?c.picks:c.options;
    const selected=item[field], correct=first?c.key:c.answer, responses=first?c.feedback:c.why;
    const numeric=!first && items.every(value=>model.dollars(value)!==null);
    const offer=numeric && !item.choices;
    const entry=offer ? `<form class="mc-calc">
      <label for="mc-amount">${t('Your answer in dollars','آپ کا جواب ڈالر میں')}</label>
      <div><input type="text" dir="ltr" inputmode="numeric" maxlength="20" id="mc-amount" autocomplete="off" value="${esc(item.amount)}">
        <button class="mc-btn" type="submit">${t('Check my answer','جواب جانچیں')}</button></div>
      <button type="button" class="mc-choice-help">${t('Show me three choices','تین جواب دکھائیں')}</button>
      </form>` : '';
    return `<div class="mc-quiz" data-question="${field}">
      <h3>${copy(first?c.predict:c.check)}</h3>
      ${entry}<div class="mc-answers" ${offer?'hidden':''}>${items.map((choice,j)=>`
        <button type="button" data-choice="${j}" aria-pressed="${selected===j}">
          <span aria-hidden="true">${ur?['ا','ب','ج'][j]:['A','B','C'][j]}</span><span>${copy(choice)}</span></button>`).join('')}</div>
      <div role="status" class="mc-answer ${selected===correct?'mc-right':''}" ${selected===null?'hidden':''}>${selected===null?'':copy(responses[selected])}</div>
    </div>`;
  }
  function phaseButton(p,text,secondary=false) {
    return `<button type="button" data-phase="${p}" class="mc-btn${secondary?' mc-outline-btn':''}">${text}</button>`;
  }
  function renderChapter(n) {
    const c=chapters[n-1], item=data.chapters[n-1], p=item.phase;
    const steps=[t('Learn','سمجھیں'),t('Try it','آزمائیں'),t('Apply','عمل کریں')];
    const stages=steps.map((label,i)=>`<button type="button" data-phase="${i}" ${p===i?'aria-current="step"':''}>${i+1} · ${label}</button>`).join('');
    const nextText = n===7 ? heading() : t('Next chapter','اگلا باب')+' · '+chapters[n].name;
    const nextLink = link(n===7?planUrl:urlFor(n+1),nextText+' '+arrow,'mc-next');
    const nav=`${chapterMenu(n)}${progress()}${link(planUrl,heading(),'mc-planlink')}`;
    let panel='';
    if(p===0) panel=`
      <section class="mc-concept">
        <p class="mc-principle">${copy(c.principle)}</p>
        <dl class="mc-terms">${c.concepts.map(([term,definition])=>
          `<div><dt>${copy(term)}</dt><dd>${copy(definition)}</dd></div>`).join('')}</dl>
      </section>
      <section class="mc-example">
        <span class="mc-eyebrow">${t('Worked example','حل شدہ مثال')}</span>
        <h2>${copy(c.exampleTitle)}</h2><p>${copy(c.exampleIntro)}</p>
        ${worked(c)}
        <p class="mc-explanation">${copy(c.explanation)}</p>
      </section>
      <section class="mc-workshop"></section>
      <section class="mc-question">
        <span class="mc-eyebrow">${t('Check your understanding','اپنی سمجھ پرکھیں')}</span>
        <p class="mc-case">${copy(c.case)}</p>
        ${question(c,item,true)}
        <div id="mc-discover" ${item.guess===null?'hidden':''}>
          ${phaseButton(1,steps[1]+' '+arrow)}
        </div>
      </section>`;
    if(p===1) panel=`
      <h2 class="mc-task">${copy(c.task)}</h2>
      <div id="mc-lab"></div>
      ${n===2?'<div id="mc-phone"></div>':''}
      ${[4,5].includes(n)?'<div id="mc-extra"></div>':''}
      <div class="mc-actions">${phaseButton(0,t('Back to the lesson','سبق پر واپس'),true)}
      ${phaseButton(2,t('Try a new case','نئی مثال آزمائیں')+' '+arrow)}</div>`;
    if(p===2) panel=`
      <span class="mc-eyebrow">${t('A new situation','ایک نئی صورت حال')}</span>
      ${item.earlier?`<p class="mc-muted">${t('Your earlier completion is saved. Try this edition to update your plan.','پہلے مکمل کیا ہوا باب محفوظ ہے۔ اپنا منصوبہ بدلنے کے لیے یہ مشق آزمائیں۔')}</p>`:''}
      ${question(c,item,false)}
      <aside id="mc-takeaway" ${item.check===c.answer?'':'hidden'}>${copy(c.takeaway)}</aside>
      <section class="mc-action"><h2>${t('Your next step','آپ کا اگلا قدم')}</h2>
        <p class="mc-muted">${t('Use a fictional example. Leave names and account details out.','فرضی مثال استعمال کریں۔ نام اور اکاؤنٹ کی معلومات شامل نہ کریں۔')}</p>
        <details class="mc-sample"><summary>${t('See a sample plan','ایک مثال دیکھیں')}</summary>
          <p>${copy(c.example)}</p><p>${copy(c.proof)}</p></details>
        <label for="mc-action">${copy(c.action)}</label>
        <textarea dir="auto" rows="2" maxlength="1500" id="mc-action">${esc(item.action)}</textarea>
        <label for="mc-proof">${copy(c.proofPrompt)}</label>
        <textarea dir="auto" rows="2" maxlength="1500" id="mc-proof">${esc(item.proof)}</textarea>
        <label for="mc-date">${t('When will you review it?','آپ کب جائزہ لیں گے؟')}</label>
        <input type="date" id="mc-date" value="${esc(item.date)}">
        <p class="mc-muted">${copy(c.evidence)}</p>
        <div id="mc-exit" role="status"></div>
        <div class="mc-actions">${phaseButton(1,t('Back to practice','مشق پر واپس'),true)}
        <button class="mc-btn" id="mc-finish">${done(n-1)?t('Update chapter','باب تازہ کریں'):t('Complete chapter','باب مکمل کریں')}</button></div>
      </section>`;
    root.innerHTML=`<div class="mc-crumb">${link('#chapters',menu())}${link(planUrl,heading())}</div>
      <div class="mc-grid">
        <nav class="mc-side" aria-label="${menu()}">${nav}</nav>
        <article class="mc-body">
          <div class="mc-eyebrow">${t('Chapter','باب')} ${num(n)} · ${c.name}</div>
          <h1 tabindex="-1">${c.title}</h1>
          <nav class="mc-steps" aria-label="${t('Chapter steps','باب کے مراحل')}">${stages}</nav>
          <div class="mc-panel">${panel}</div>
          <div class="mc-bottom">${references(n)}${nextLink}</div>
        </article>
      </div>`;
    if(p===0) window.CourseWorkshop?.($('.mc-workshop'),n,ur,c.workshop);
    if(p===1) {
      window.StageLabs[n]($('#mc-lab'), ur, item.lab, state=>{
        item.lab=state; item.practised=item.practised || model.changed(n,state); save();
      });
      if([4,5].includes(n)) window.MorePractice(n,$('#mc-extra'),ur,item.extra,state=>{item.extra=state; save();});
      if(n===2) window.PhonePlan($('#mc-phone'), ur, item.phone, state=>{item.phone=state; save();});
    }
    if(p===2) {
      const form=$('.mc-calc');
      if (form) {
        const amount=$('#mc-amount');
        amount.oninput=()=>{
          item.amount=amount.value;
          item.check=null;
          item.finished=false;
          $('.mc-answer').hidden=true;
          $('#mc-takeaway').hidden=true;
          $('#mc-exit').textContent='';
          save(); syncProgress();
        };
        form.onsubmit=e=>{
          e.preventDefault();
          const option=model.answerFor(amount.value,c);
          if(option!==null && option>=0) {
            respond(option);
            return;
          }
          const feedback=$('.mc-answer');
          feedback.hidden=false;
          feedback.classList.remove('mc-right');
          feedback.textContent=option===null
            ? t('Enter a whole dollar amount, or use the choices.','پورے ڈالروں میں جواب لکھیں یا دیے گئے جوابات میں سے چنیں۔')
            : [
                t('First find what is left after payments. How far is that from the target?', 'ادائیگیوں کے بعد بچنے والی رقم نکالیں۔ ہدف تک پہنچنے کے لیے مزید کتنی رقم چاہیے؟'),
                t('Compare two ordinary months. Leave out anything you receive just once.', 'دو عام مہینوں کا موازنہ کریں۔ صرف ایک بار ملنے والی رقم الگ رکھیں۔'),
                t('What cash can you use by Friday? Subtract it from the rent.', 'جمعے تک کون سی رقم استعمال کر سکتے ہیں؟ اسے کرائے سے منہا کریں۔'),
                t('Subtract the monthly costs first. After six months, how much of the purchase is still unpaid by the savings?', 'پہلے ماہانہ خرچ نکالیں۔ چھ ماہ کی بچت سے خریداری کی کتنی لاگت ابھی پوری نہیں ہوئی؟'),
                t('Add both deposits first. Subtract a tenth of that total.', 'پہلے دونوں رقوم جمع کریں۔ پھر کُل رقم کا دسواں حصہ نکال دیں۔')
              ][n-1];
          amount.focus();
        };
        $('.mc-choice-help').onclick=()=>{
          item.choices=true; save();
          form.hidden=true;
          $('.mc-answers').hidden=false;
          $('.mc-answers button').focus();
        };
      }
      const update = () => {
        item.action=$('#mc-action').value;
        item.proof=$('#mc-proof').value;
        item.date=$('#mc-date').value;
        if (!item.action.trim()) data.priority=data.priority.filter(v=>v!==n);
        if (item.finished && model.missing(item,c)) { item.finished=false; syncProgress(); }
        $('#mc-exit').textContent='';
        save();
      };
      $('#mc-action').addEventListener('input',update);
      $('#mc-proof').addEventListener('input',update);
      $('#mc-date').addEventListener('input',update);
      $('#mc-date').addEventListener('change',update);
      $('#mc-finish').addEventListener('click',()=>{
        update();
        const missing = model.missing(item,c);
        if(missing) {
          const message = {
            guess:t('Answer the question after the worked example. Your first answer can be wrong.','حل شدہ مثال کے بعد سوال کا جواب دیں۔ پہلا جواب غلط بھی ہو سکتا ہے۔'),
            practice:t('Try changing a value or a choice in the exercise.','مشق میں کوئی رقم یا انتخاب بدل کر دیکھیں۔'),
            check:t('Try the new case and use the feedback to solve it.','نئی مثال حل کریں اور وضاحت کی مدد سے جواب درست کریں۔'),
            action:t('Name one specific step and what it involves. See the sample plan for an idea.','ایک واضح قدم لکھیں اور بتائیں کیا کریں گے۔ نمونہ بھی دیکھ سکتے ہیں۔'),
            proof:t('Add a separate way to check the result, such as a bill to compare or a task someone can repeat.','نتیجہ جانچنے کا الگ طریقہ لکھیں، جیسے دو بلوں کا موازنہ یا کسی کام کو خود دہرانا۔'),
            date:t('Choose a valid review date.','جائزے کی درست تاریخ منتخب کریں۔')
          }[missing];
          const dst = $('#mc-exit');
          dst.textContent=message+' ';
          if(['guess','practice'].includes(missing)) dst.insertAdjacentHTML('beforeend',phaseButton(missing==='guess'?0:1,missing==='guess'?steps[0]:steps[1],true));
          const target=dst.querySelector('button') || (missing==='check'
            ? ($('.mc-calc:not([hidden]) input') || $('[data-choice]')) : $('#mc-'+missing));
          target.focus();
          return;
        }
        item.finished=true; item.earlier=false; save();
        renderChapter(n);
        const status=$('#mc-exit');
        status.innerHTML='✓ '+t('Chapter complete.','باب مکمل ہوا۔')+' '+(model.summary(data,chapters).count===7?link(planUrl,heading()+' '+arrow):nextLink);
        status.querySelector('a').focus();
      });
    }
    root.onclick = e => {
      const phase=e.target.closest('button[data-phase]');
      if(phase) {
        if(p===1 && Number(phase.dataset.phase)===2 && $('#mc-lab [aria-invalid="true"]')) {
          $('#mc-lab [aria-invalid="true"]').focus(); return;
        }
        item.phase=Number(phase.dataset.phase); save(); renderChapter(n); focusStart(); return;
      }
      const button=e.target.closest('.mc-quiz button[data-choice]');
      if(!button) return;
      respond(Number(button.dataset.choice));
    };
    function respond(val) {
      const first=p===0;
      item[first?'guess':'check']=val;
      if(!first && val!==c.answer) { item.finished=false; $('#mc-exit').textContent=''; }
      save();
      root.querySelectorAll('.mc-quiz [data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.choice)===val)));
      const feedback=$('.mc-answer');
      feedback.hidden=false;
      feedback.classList.toggle('mc-right',val===(first?c.key:c.answer));
      feedback.innerHTML=copy((first?c.feedback:c.why)[val]);
      if(first) $('#mc-discover').hidden=false;
      else $('#mc-takeaway').hidden=val!==c.answer;
      syncProgress();
    }
  }

  function syncProgress() {
    if(!$('.mc-list'))return;
    root.querySelectorAll('.mc-progress').forEach(meter=>{meter.outerHTML=progress();});
    $('.mc-list').outerHTML=chapterMenu(indexOfChapter());
  }
  function focusStart() {
    const h=$('h1');
    if(!h)return;
    h.focus({preventScroll:true});
    root.scrollIntoView({block:'start'});
  }
  function download() {
    const priority = data.priority.map(n=>{
      const row=data.chapters[n-1];
      return n+'. '+chapters[n-1].name+' — '+row.action+' · '+row.date+'\n'+row.proof;
    });
    const lines = ['Let’s Fix Money',heading(),'', t('Priority actions','ترجیحی اقدامات'), ...priority,''];
    data.chapters.forEach((record,i)=>{
      const c=chapters[i];
      lines.push((i+1)+'. '+c.name+' · '+(done(i)?t('Complete','مکمل'):t('In progress','جاری ہے')),c.title);
      lines.push(c.principle,...c.concepts.map(([term,definition])=>term+' — '+definition),
        '',c.exampleTitle,c.exampleIntro,...c.worked.map(([label,result])=>label+' — '+result),c.explanation,'');
      if(record.guess!==null) lines.push(c.case,c.predict,c.picks[record.guess],c.feedback[record.guess]);
      if(record.check!==null) lines.push(c.check,c.options[record.check],c.why[record.check]);
      lines.push(c.takeaway,c.action,record.action||'—',c.proofPrompt,record.proof||'—',c.evidence,t('Review date','جائزے کی تاریخ')+'  '+(record.date||'—'),record.review,'');
    });
    const blob=new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='Lets_Fix_Money_My_Plan.txt';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  }
  function plan() {
    const priority = t('Your three priorities','آپ کی تین ترجیحات');
    const count=t('selected','منتخب');
    const review = t('What happened? What will you change?','کیا نتیجہ نکلا؟ آپ کیا بدلیں گے؟');
    const cards=chapters.map((c,i)=>{
      const r=data.chapters[i], n=i+1;
      return `<section class="mc-entry">
        <div class="mc-spread"><h2>${num(n)} · ${c.name} ${done(i)?'✓':''}</h2>
          <a href="${urlFor(n)}" data-edit="${n}">${r.action.trim()?t('Edit action','قدم بدلیں'):t('Open chapter','باب کھولیں')} ${arrow}</a></div>
        <p class="mc-recap">${copy(c.takeaway)}</p>
        ${r.action.trim()?`
          <p dir="auto" class="mc-note">${esc(r.action)}</p>
          ${r.proof.trim()?`<p class="mc-proof"><strong>${t('How I’ll check','جانچ کا طریقہ')}</strong> · <bdi>${esc(r.proof)}</bdi></p>`:''}
          <p>${t('Review date','جائزے کی تاریخ')} · <bdi>${esc(r.date)||'—'}</bdi>
            <span class="mc-due" data-due="${n}" ${due(r)?'':'hidden'}>${t('Ready to review','جائزے کا وقت آ گیا')}</span></p>
          <p class="mc-muted">${copy(c.evidence)}</p>
          <label class="mc-priority"><input type="checkbox" data-star="${n}" ${data.priority.includes(n)?'checked':''}>${t('Choose as a priority','ترجیح میں شامل کریں')}</label>
          <label for="review-${n}">${review}</label>
          <textarea maxlength="1500" id="review-${n}" rows="2" dir="auto" data-review="${n}">${esc(r.review)}</textarea>
          <div class="mc-print-review" dir="auto">${esc(r.review)}</div>`:
          `<p class="mc-muted">${copy(c.action)}</p>${r.review?`<p dir="auto">${esc(r.review)}</p>`:''}`}
      </section>`;
    });
    root.innerHTML=`<div class="mc-plan"><div class="mc-crumb">${link('#chapters',menu())}${progress()}</div>
      <h1 tabindex="-1">${heading()}</h1>
      <p>${t('Choose up to three actions to try first. Come back on your review dates and record what actually changed. Your notes stay in this browser. Download them before changing devices.','پہلے آزمانے کے لیے تین تک اقدامات منتخب کریں۔ جائزے کی تاریخ پر واپس آ کر اصل نتیجہ لکھیں۔ آپ کے نوٹس اسی براؤزر میں رہتے ہیں۔ آلہ تبدیل کرنے سے پہلے انہیں ڈاؤن لوڈ کریں۔')}</p>
      <div class="mc-summary"><h2>${priority}</h2><div id="mc-top" role="status"></div></div>
      <div class="mc-actions"><button id="mc-download" class="mc-btn">${t('Download my plan','منصوبہ ڈاؤن لوڈ کریں')} ↓</button>
        <button id="mc-print" class="mc-btn mc-outline-btn">${t('Print','پرنٹ کریں')}</button></div>
      ${cards.join('')}${earlier()}</div>`;
    function refresh() {
      const list=data.priority.map(n=>{
        const r=data.chapters[n-1];
        return `<li><bdi>${esc(r.action)}</bdi> · <bdi>${esc(r.date)||'—'}</bdi>
          <button type="button" data-jump="${n}">${t('Review','جائزہ')} · ${chapters[n-1].name}</button></li>`;
      });
      $('#mc-top').innerHTML=`<span>${data.priority.length} / 3 ${count}</span><ol>${list.join('')}</ol>`;
      root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{
        const review=$('#review-'+b.dataset.jump);
        review.focus();
        review.closest('.mc-entry').scrollIntoView({block:'start'});
      });
      root.querySelectorAll('[data-star]').forEach(b=>{
        b.disabled=!b.checked && data.priority.length===3;
        b.parentElement.classList.toggle('mc-disabled',b.disabled);
      });
    }
    refresh();
    root.querySelectorAll('[data-star]').forEach(b=>b.onchange=()=>{
      const n=Number(b.dataset.star);
      model.prioritize(data,n); b.checked=data.priority.includes(n);save();refresh();
    });
    root.querySelectorAll('[data-review]').forEach(b=>b.oninput=()=>{
      const record=data.chapters[Number(b.dataset.review)-1];
      record.review=b.value;
      b.closest('.mc-entry').querySelector('[data-due]').hidden=!due(record);
      b.nextElementSibling.textContent=b.value;
      save();
    });
    root.querySelectorAll('[data-edit]').forEach(a=>a.onclick=()=>{
      const item=data.chapters[Number(a.dataset.edit)-1];
      if(item.action.trim()) {item.phase=2;save();}
    });
    $('#mc-download').onclick=download;
    $('#mc-print').onclick=()=>window.print();
  }
  // Material for a different language is only fetched on request. A failed
  // transfer leaves the English lesson usable and the current work intact.
  let loading=false, failed=false;
  function changeLanguage() {
    if(window.LFM?.lang==='ur' && !window.UrduChapters) {
      if(loading)return;
      loading=true;
      const script=document.createElement('script');
      script.src='assets/chapters-ur.js?v=20261227-workshop';
      script.onload=script.onerror=()=>{
        loading=false;failed=!window.UrduChapters;
        if(failed)script.remove();
        render(false);
      };
      document.head.appendChild(script);
    }
    render(false);
  }
  function render(focus, remember=true) {
    ur = window.LFM?.lang==='ur' && !!window.UrduChapters;
    root.lang=ur?'ur':'en';root.dir=ur?'rtl':'ltr';
    chapters=ur?window.UrduChapters:window.MoneyChapters;
    const n=indexOfChapter(), showPlan=location.hash===planUrl;
    root.onclick=null;
    const videos=document.getElementById('videos');
    videos.hidden=!!n || showPlan;
    warning();
    if(n) {
      if(remember && data.last!==n) {data.last=n;save();}
      renderChapter(n);
    } else if(showPlan) plan();
    else home();
    if(window.LFM?.lang==='ur' && failed) {
      root.insertAdjacentHTML('afterbegin','<button id="mc-retry" type="button" class="mc-btn" lang="ur">اردو سبق لوڈ نہیں ہوا۔ دوبارہ کوشش کریں۔</button>');
      $('#mc-retry').onclick=changeLanguage;
    }
    document.title=(n?chapters[n-1].name:showPlan?heading():t('Seven chapters','سات ابواب'))+' · Let’s Fix Money';
    if(location.hash==='#videos') videos.scrollIntoView();
    else if(location.hash==='#chapters') {
      const section=$('#chapters');
      if(focus) section.querySelector('a').focus({preventScroll:true});
      section.scrollIntoView();
    } else if (focus) focusStart();
  }
  window.addEventListener('hashchange',()=>render(true));
  window.addEventListener('lfmlanguagechange',changeLanguage);
  function refreshSaved() {
    if(!available) return;
    const latest=read(storageKey);
    if(!available || latest===snapshot) return;
    const remote=parse(latest), n=indexOfChapter();
    const keepExercise=n && JSON.stringify(data.chapters[n-1])===JSON.stringify(remote.chapters[n-1]);
    model.reconcile(data,parse(snapshot),remote);
    snapshot=latest;
    // Do not move keyboard focus in an unrelated exercise or write back a
    // different active chapter just because the other tab changed.
    if(keepExercise) syncProgress();
    else render(false,false);
  }
  window.addEventListener('storage',e=>{if(e.key===storageKey || e.key===null) refreshSaved();});
  window.addEventListener('pageshow',e=>{if(e.persisted) refreshSaved();});
  changeLanguage();
})();

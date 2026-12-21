// Four short household experiments. Stored values are numeric choices only.
(() => {
  'use strict';
  const number = n => '<bdi dir="ltr">' + n.toLocaleString('en-CA', {maximumFractionDigits: 2}) + '</bdi>';
  const money = n => '<bdi dir="ltr">' + (n < 0 ? '−' : '') + '$' +
    Math.abs(n).toLocaleString('en-CA', {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2}) + '</bdi>';
  const result = (heading, text, warn = false) =>
    `<div class="sl-answer${warn ? ' sl-watch' : ''}"><strong>${heading}</strong><p>${text}</p></div>`;
  // Derive the displayed amount and the bar from the same number.
  const bar = (label, amount, limit, shade = '', value = money(amount)) =>
    `<div class="sl-row"><span>${label}</span><strong>${value}</strong></div>
     <div class="sl-track" aria-hidden="true"><div class="${shade}" style="width:${Math.min(100, 100 * amount / limit)}%"></div></div>`;

  // Repaint only the live result so keyboard focus stays on the active control.
  function exercise(make) {
    return function(root, ur, state, save) {
      const t = (en, ar) => ur ? ar : en;
      const {intro, groups, show} = make(t);
      const values = {};
      const fields = groups.map(([key, heading, options, initial = 0]) => {
        const v = state && state[key];
        values[key] = Number.isInteger(v) && v >= 0 && v < options.length ? v : initial;
        return `<fieldset><legend>${heading}</legend><div class="sl-pick">${options.map((s, i) =>
          `<button type="button" data-later="${key}" data-n="${i}">${s}</button>`).join('')}</div></fieldset>`;
      }).join('');
      root.innerHTML = `<div class="sl-work" translate="no"><p>${intro}</p>${fields}
        <div class="sl-live" aria-live="polite" aria-atomic="true"></div>
        <button type="button" class="sl-clear">${t('Reset example','مثال دوبارہ شروع کریں')}</button></div>`;
      const picks = root.querySelectorAll('[data-later]');
      function draw(changed) {
        picks.forEach(b => b.setAttribute('aria-pressed', String(values[b.dataset.later] === Number(b.dataset.n))));
        root.querySelector('.sl-live').innerHTML = show(values);
        if (changed) save({...values});
      }
      picks.forEach(b => b.addEventListener('click', () => {
        values[b.dataset.later] = Number(b.dataset.n);
        draw(true);
      }));
      root.querySelector('.sl-clear').addEventListener('click', () => {
        groups.forEach(([k,,,initial = 0]) => { values[k] = initial; });
        draw(true);
      });
      draw(false);
    };
  }

  const preserve = exercise(t => ({
    intro: t(`A repair kit costs ${money(1200)} today. Running the side business costs ${money(40)} every month. Try a slow month. Would you still buy the kit?`,
      `مرمت کے اوزار آج ${money(1200)} میں مل رہے ہیں۔ اس اضافی کام پر ہر ماہ ${money(40)} خرچ ہوں گے۔ جب کام کم ہو تو کیا آپ پھر بھی اوزار خریدیں گے؟`),
    groups: [['sales',t('Monthly sales','ماہانہ فروخت'),[100,30,140].map(money)]],
    show({sales}) {
      const revenue = [100,30,140][sales], net = revenue - 40;
      return bar(t('Tap · sales','آمدنی'),revenue,140) +
        bar(t('Leak · running costs','جاری اخراجات'),40,140,'sl-clay') +
        result(t(`Monthly balance · ${money(net)}`,`ماہانہ بچت یا خسارہ · ${money(net)}`),
          net > 0 ? t(`At this pace, it takes ${number(1200 / net)} months just to recover the kit price. Check whether you can spare the initial cash and whether the work pays for your time.`,
            `اس رفتار سے صرف اوزاروں کی قیمت پوری ہونے میں ${number(1200 / net)} ماہ لگیں گے۔ کیا اتنی نقد رقم ابھی خرچ کر سکتے ہیں؟ کیا آپ کے وقت کا مناسب معاوضہ بھی ملے گا؟`) :
            t(`You lose ${money(-net)} this month before recovering any of the kit price. Could you test demand with borrowed tools first?`,
              `اوزاروں کی قیمت تو ابھی واپس نہیں آئی اور اس ماہ مزید ${money(-net)} کا نقصان ہے۔ کیا پہلے کسی سے اوزار لے کر کام کی مانگ کا اندازہ لگا سکتے ہیں؟`),net < 0) +
        `<small>${t('Illustration in CAD. Sales and costs are held constant for the payback estimate. Taxes, financing and your labour are excluded.',
          'مثال کینیڈین ڈالر میں ہے۔ حساب میں ہر ماہ کی فروخت اور اخراجات یکساں فرض کیے ہیں۔ ٹیکس، قرض کی لاگت اور آپ کی محنت شامل نہیں۔')}</small>`;
    }
  }));

  const grow = exercise(t => ({
    intro: t('Imagine that essentials and your cash reserve are covered. Test an annual deposit goal over 52 weeks. What changes if your spare cash falls?',
      `فرض کریں ضروری خرچ اور ہنگامی رقم الگ رکھ دی ہے۔ سالانہ ہدف کو ${number(52)} ہفتوں پر تقسیم کریں۔ اگر ہر ہفتے کم رقم بچے تو کیا بدلنا ہو گا؟`),
    groups: [
      ['budget',t('Cash available each week','ہر ہفتے دستیاب رقم'),[25,15,0].map(money)],
      ['goal',t('Your annual deposit goal','سال بھر میں اپنی طرف سے جمع کرنے کا ہدف'),[1040,780,0].map(money)],
      ['extra',t('Hypothetical added support','فرضی اضافی مدد'),[t('None','کوئی نہیں'),money(200)]],
      ['change',t('One market movement','بازار میں ایک بار تبدیلی'),['0%','−10%','+10%'].map(s=>`<bdi dir="ltr">${s}</bdi>`)]
    ],
    show({budget,goal,extra,change}) {
      const room = [25,15,0][budget], annual = [1040,780,0][goal], weekly = annual / 52;
      const support = extra * 200, net = room - weekly;
      const market = (annual + support) * [0,-1,1][change] / 10;
      const plan = bar(t('Weekly room','ہفتہ وار گنجائش'),room,25) +
        bar(t('Weekly deposit','ہفتہ وار قسط'),weekly,25,net < 0 ? 'sl-clay' : 'sl-gold');
      if (net < 0) return plan + result(t(`Short by ${money(-net)} each week`,`ہر ہفتے ${money(-net)} کم ہیں`),
        t('Lower the goal or pause. Outside support and possible market gains cannot fund your own weekly deposit.',
          'ہدف کم کریں یا فی الحال رک جائیں۔ بیرونی مدد یا متوقع منافع سے آپ کی اپنی ہفتہ وار قسط ادا نہیں ہوتی۔'),true);
      if (!annual) return plan + result(t('Pause the plan','فی الحال رک جائیں'),
        t('No deposits or support are counted. Pick a date to review what you can spare.',
          'کوئی قسط یا اضافی مدد شمار نہیں کی گئی۔ دوبارہ جائزے کی تاریخ طے کریں۔'));
      const figures = [[t('Your deposits','آپ کی رقم'),annual],[t('Added support','اضافی مدد'),support],[t('Market gain or loss','بازار میں نفع یا نقصان'),market]];
      return plan + `<dl class="sl-ledger">${figures.map(([k,v])=>`<div><dt>${k}</dt><dd>${money(v)}</dd></div>`).join('')}</dl>` +
        result(t(`Illustrative value · ${money(annual + support + market)}`,`اس مثال میں کل مالیت · ${money(annual + support + market)}`),
          t(`You have ${money(net)} left each week. `, `ہر ہفتے ${money(net)} بچتے ہیں۔ `) +
          (change===1
            ? t(`The entire ${money(annual+support)} was invested. A 10% drop took ${money(Math.abs(market))} off its value. What if you needed the money that day?`,
                `پوری رقم ${money(annual+support)} لگائی گئی تھی۔ دس فیصد کمی سے مالیت ${money(Math.abs(market))} کم ہو گئی۔ اگر اسی دن پیسوں کی ضرورت پڑتی تو کیا کرتے؟`)
            : t('Try a loss. Which amount could you still put in if the extra support never came?',
                'نقصان کی صورت بھی آزمائیں۔ اگر اضافی مدد کبھی نہ آئے تو آپ تب بھی کتنی رقم جمع کر سکتے ہیں؟'))) +
        `<small>${t('CAD example. One change after all deposits. No fees, taxes or timing effects. Verify any support and its terms before counting it.',
          'کینیڈین ڈالر کی مثال۔ پوری رقم جمع ہونے کے بعد ایک تبدیلی فرض کی ہے۔ فیس، ٹیکس اور وقت کا اثر شامل نہیں۔ اضافی مدد کو شمار کرنے سے پہلے اس کی شرائط کی تصدیق کریں۔')}</small>`;
    }
  }));

  const transfer = exercise(t => ({
    intro:t(`Your niece has ${money(20)} for two job interviews. Each round trip costs ${money(12)}. You can offer up to ${money(5)} once and spend 20 minutes helping. How would you open the conversation?`,
      `آپ کی بھانجی کے پاس دو انٹرویوز کے سفر کے لیے ${money(20)} ہیں۔ ہر بار آنے جانے کا کرایہ ${money(12)} ہے۔ آپ ایک مرتبہ ${money(5)} تک اور بیس منٹ دے سکتے ہیں۔ آپ بات کیسے شروع کریں گے؟`),
    groups: [
      ['reply',t('Try saying','یہ کہہ کر دیکھیں'),[
        t('“I’ll cover both trips.”','”دونوں سفروں کا خرچ میرا۔“'),
        t('“Can we check the fares together?”','”مل کر کرایہ دیکھیں؟“'),
        t('“I can help with the gap once.”','”اس بار کمی میں پوری کر دوں گا۔“'),
        t(`“Let’s check your route. I can offer up to ${money(5)} once.”`,`”مل کر راستہ دیکھتے ہیں۔ اس بار میں ${money(5)} تک دے سکتا ہوں۔“`)]],
      ['fare',t('Test a change in fares','کرایہ بدل کر دیکھیں'),[money(12),money(15)]]
    ],
    show({reply,fare}) {
      const cost = fare ? 30 : 24, gap = cost - 20;
      const offer = [cost,0,gap,Math.min(5,gap)][reply], tooMuch = offer > 5;
      const outcome = [
        t(`You promised ${money(offer)} when your limit is ${money(5)}. Ask how much help is needed before committing.`,
          `آپ نے ${money(offer)} کا وعدہ کیا جبکہ آپ کی حد ${money(5)} ہے۔ پہلے پوچھیں کہ کتنی مدد کی ضرورت ہے۔`),
        t('Use the 20 minutes to compare another route or ask about a remote interview. Let your relative recalculate the gap. Until a change is confirmed, it remains open.',
          'بیس منٹ میں دوسرا راستہ دیکھیں یا آن لائن انٹرویو کا امکان پوچھیں۔ رشتے دار سے دوبارہ فرق نکلوائیں۔ تصدیق سے پہلے کمی برقرار ہے۔'),
        tooMuch ? t(`This promise exceeds your limit by ${money(gap-5)}. Say what you can offer and explore another way to cover the rest together.`,
          `یہ وعدہ آپ کی حد سے ${money(gap-5)} زیادہ ہے۔ اپنی گنجائش بتائیں اور مل کر باقی کا حل تلاش کریں۔`) :
          t('The one-time offer fits. Ask if it would help and let them explain how they would budget for a third interview.',
            'اس بار کی مدد آپ کی گنجائش میں ہے۔ پوچھیں کہ کیا یہ مدد کارآمد ہے اور اگلے انٹرویو کے لیے وہ بجٹ کیسے بنائیں گے۔'),
        gap > 5 ? t(`There is still ${money(gap-5)} to find. Ask your niece to price a different route or check whether one interview can be online.`,
                    `ابھی ${money(gap-5)} کم ہیں۔ بھانجی سے کہیں کہ کسی اور راستے کا کرایہ معلوم کرے یا پوچھے کہ کیا ایک انٹرویو آن لائن ہو سکتا ہے۔`)
          : t(`Your ${money(gap)} covers both trips with her money. Let her show you how she would price one more journey.`,
              `آپ کے ${money(gap)} اور اس کی اپنی رقم سے دونوں سفر ہو جائیں گے۔ اس سے کہیں کہ ایک اور سفر کا خرچ خود نکال کر دکھائے۔`)
      ][reply];
      return bar(t('Two trips','دو سفر'),cost,30) + bar(t('Their cash','ان کی رقم'),20,30,'sl-gold') +
        result(t(`Travel gap · ${money(gap)}`,`سفر کے لیے درکار مزید رقم · ${money(gap)}`),outcome,tooMuch);
    }
  }));

  const give = exercise(t => ({
    intro:t('A local job club needs bus fares, résumé reviews and employer introductions. Choose one offer for the next 30 days. What can you still do in a difficult month?',
      'مقامی گروپ کو ملازمت کے متلاشیوں کے لیے بس کے کرائے، سی وی کی جانچ اور آجروں سے تعارف میں مدد چاہیے۔ اگلے تیس دن کے لیے ایک کام چنیں۔ مشکل مہینے میں بھی کیا ممکن ہے؟'),
    groups:[
      ['room',t('What you can spare','آپ کی گنجائش'),[
        t(`${money(30)} and 60 min`,`${money(30)} اور ساٹھ منٹ`),
        t('No cash, 60 min','صرف ساٹھ منٹ'),
        t('No cash, 15 min','صرف پندرہ منٹ')]],
      ['need',t('What does the job club still need?', 'گروپ کو اب کس چیز کی ضرورت ہے؟'),[
        t('All three kinds of help','تینوں طرح کی مدد'),
        t('Fares are covered','کرائے کا انتظام ہو گیا'),
        t('Only introductions','صرف تعارف')]],
      ['offer',t('Your offer','آپ کی پیشکش'),[
        t(`${money(1)} daily for fares`,`کرائے کے لیے روزانہ ${money(1)}`),
        t('Review one résumé','ایک سی وی دیکھیں'),
        t('Make one introduction','ایک تعارف کروائیں')]]
    ],
    show({room,offer,need}) {
      const cash = room ? 0 : 30, time = room === 2 ? 15 : 60, spend = offer ? 0 : 30, mins = [0,60,15][offer];
      const fits = cash >= spend && time >= mins;
      const check = [
        t('Ask the club whether people received help in time to reach interviews. Check that the contribution still fits next month.',
          'گروپ سے پوچھیں کہ انٹرویوز میں پہنچنے کے لیے مدد وقت پر ملی یا نہیں۔ اگلے ماہ اپنی گنجائش پھر دیکھیں۔'),
        t('Ask the applicant which change helped and what they can now update on their own.',
          'درخواست گزار سے پوچھیں کہ کس تبدیلی سے مدد ملی اور اب وہ خود کیا بہتر کر سکتے ہیں۔'),
        t('Ask both people first. After 30 days, check whether the introduction led to a useful conversation.',
          'پہلے دونوں افراد کی اجازت لیں۔ تیس دن بعد دیکھیں کہ تعارف سے کوئی کارآمد بات چیت ہوئی یا نہیں۔')
      ][offer];
      return bar(t('Money needed','درکار رقم'),spend,30,cash < spend ? 'sl-clay' : '') +
        bar(t('Time needed','درکار وقت'),mins,60,time < mins ? 'sl-clay' : 'sl-gold',t(`${number(mins)} min`,`${number(mins)} منٹ`)) +
        (offer<need ? result(t('The request has changed','ضرورت بدل گئی ہے'),
          need===1 ? t('Fares are covered. Ask whether a résumé review or an introduction would help, then check your time.',
                       'کرائے کا انتظام ہو چکا ہے۔ پوچھیں کہ سی وی دیکھنے یا تعارف کرانے سے مدد ہو گی یا نہیں، پھر اپنا وقت دیکھیں۔')
            : t('The club only needs introductions now. Can you spare 15 minutes and get both people’s permission?',
                'اب صرف تعارف کی ضرورت ہے۔ کیا آپ پندرہ منٹ نکال سکتے ہیں اور دونوں کی رضامندی لے سکتے ہیں؟'),true)
        : fits ? result(t('Day 30 · Check the impact','تیسواں دن · اثر کا جائزہ'),check) :
          result(cash < spend ? t(`Short by ${money(spend-cash)}`,`${money(spend-cash)} کم ہیں`) :
            t(`Short by ${number(mins-time)} minutes`,`${number(mins-time)} منٹ کم ہیں`),
          t('Try a smaller commitment or wait. Keep the time and money you need for essentials.',
            'کم ذمہ داری لیں یا انتظار کریں۔ ضروریات کے لیے درکار وقت اور رقم محفوظ رکھیں۔'),true));
    }
  }));

  Object.assign(window.StageLabs = window.StageLabs || {}, {4: preserve, 5: grow, 6: transfer, 7: give});
})();

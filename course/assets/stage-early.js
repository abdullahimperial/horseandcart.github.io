/* The first three chapter exercises use fictional whole Canadian dollars.
   All HTML comes from authored copy, validated integers and fixed choices. */
(() => {
  'use strict';
  const isolate = n => '<bdi dir="ltr">' + n + '</bdi>';
  const money = n => isolate('$' + Math.abs(n).toLocaleString('en-CA'));
  const amount = (n, fallback, max = 999999) =>
    Number.isInteger(n) && n >= 0 && n <= max ? n : fallback;
  const copy = ur => (en, other) => ur ? other : en;
  const reset = t => '<button type="button" class="ef-reset">' + t('Reset example', 'ابتدائی مثال پر واپس جائیں') + '</button>';
  const result = '<div class="ef-result" aria-live="polite" aria-atomic="true"></div>';
  function mount(root, ur, html) {
    root.innerHTML = '<div class="ef" translate="no" dir="' + (ur ? 'rtl' : 'ltr') + '">' + html + result + reset(copy(ur)) + '</div>';
    return html => { root.querySelector('.ef-result').innerHTML = html; };
  }
  function balance(t, n) {
    const label = n < 0 ? t('Monthly shortfall', 'ماہانہ کمی') : n > 0 ? t('Monthly surplus', 'ماہانہ بچت') : t('The month balances', 'آمدنی اور خرچ برابر ہیں');
    return '<div class="ef-balance' + (n < 0 ? ' ef-gap' : '') + '"><span>' + label + '</span><strong>' + money(n) + '</strong></div>';
  }
  function bar(label, n, max, extra = '') {
    return '<div class="ef-line"><span>' + label + '</span><strong>' + money(n) + '</strong></div>' +
      '<div class="ef-track" aria-hidden="true"><i class="' + extra + '" style="width:' + (100 * n / max) + '%"></i></div>';
  }

  function understand(root, ur, state, save) {
    const t = copy(ur);
    const spec = [
      ['income', t('Take-home income', 'ہاتھ میں آنے والی آمدنی'), 3600],
      ['outflows', t('Payments due', 'واجب الادا رقم'), 3800],
      ['cut', t('Cost to remove', 'خرچ میں کمی'), 0]
    ];
    const show = mount(root, ur,
      '<p>' + t('Try the Noors’ monthly budget. If they can cut ' + money(100) + ' from their payments, will their pay cover the month?',
        'نور خاندان کا ماہانہ بجٹ دیکھیں۔ اگر وہ خرچ میں ' + money(100) + ' کی کمی کر لیں تو کیا تنخواہ پورے مہینے کے لیے کافی ہو گی؟') + '</p>' +
      '<div class="ef-fields">' + spec.map(([key, label, fallback]) =>
        '<label><span>' + label + '</span><input type="number" dir="ltr" inputmode="numeric" min="0" max="999999" step="1" data-amount="' + key + '" value="' + amount(state?.[key], fallback) + '"></label>'
      ).join('') + '</div>' +
      '<p class="ef-caption">' + t('Use whole Canadian dollars. Count each payment once. If you included card purchases, leave out their repayment.',
        'رقم پورے کینیڈین ڈالر میں لکھیں۔ ہر ادائیگی ایک بار گنیں۔ اگر کارڈ کی خریداری شامل ہے تو اس کی واپسی دوبارہ نہ گنیں۔') + '</p>');
    const fields = [...root.querySelectorAll('[data-amount]')];
    function update(persist) {
      const values = fields.map(el => el.valueAsNumber);
      const [income, outflows, cut] = values;
      const invalid = values.map((n, i) => amount(n, null) === null || (i === 2 && n > outflows));
      fields.forEach((el, i) => el.setAttribute('aria-invalid', String(invalid[i])));
      if (invalid.some(Boolean)) {
        const message = values.some(n => amount(n, null) === null)
          ? t('Enter whole amounts from 0 to 999,999.', 'صفر سے ' + isolate('999,999') + ' تک پورے اعداد لکھیں۔')
          : t('You cannot remove more than the payments due.', 'خرچ میں کمی واجب الادا رقم سے زیادہ نہیں ہو سکتی۔');
        show('<p class="ef-warn">' + message + '</p>');
        return;
      }
      const after = outflows - cut;
      const net = income - after;
      const top = Math.max(1, income, outflows);
      const question = net < 0
        ? t('Which payment could change next? If essentials already take all the income, look for support or another source of income.',
          'اب کون سا خرچ کم ہو سکتا ہے؟ اگر ساری آمدنی ضروریات پر لگتی ہے تو کسی سہولت یا اضافی آمدنی کا راستہ تلاش کریں۔')
        : net === 0
          ? t('The bills are covered. What happens if a repair costs ' + money(50) + '?', 'بل پورے ہو گئے۔ اگر اچانک مرمت پر ' + money(50) + ' خرچ ہو جائیں تو کیا ہو گا؟')
          : t('One month looks promising. Is there a yearly bill you still need to set money aside for?',
            'اس مہینے بچت ہو رہی ہے۔ کیا کسی سالانہ بل کے لیے بھی رقم الگ رکھنی ہے؟');
      show(bar(spec[0][1], income, top) +
        bar(t('Payments after the cut', 'کمی کے بعد ادائیگیاں'), after, top, 'ef-cost') +
        balance(t, net) + '<p>' + question + '</p>');
      if (persist) save({ income, outflows, cut });
    }
    fields.forEach(el => el.addEventListener('input', () => update(true)));
    root.querySelector('.ef-reset').addEventListener('click', () => {
      fields.forEach((el, i) => { el.value = spec[i][2]; });
      update(true);
    });
    update(false);
  }

  function saveMore(root, ur, state, save) {
    const t = copy(ur);
    const items = [
      ['leaks', 80, t('Stop a leak', 'بے فائدہ خرچ روکیں'), t('Cancel unused subscriptions.', 'غیر استعمال شدہ رکنیتیں ختم کریں۔')],
      ['bills', 120, t('Lower bills', 'بل کم کریں'), t('Get the same services at lower rates.', 'وہی سہولتیں کم نرخ پر لیں۔')],
      ['support', 100, t('Check benefits', 'مالی سہولتیں معلوم کریں'), t('Count a monthly benefit only once payment is confirmed.', 'ماہانہ امداد تبھی شامل کریں جب ادائیگی کی تصدیق ہو جائے۔')],
      ['habits', 50, t('Change a habit', 'عادت بدلیں'), t('Pack lunch one more day each week.', 'ہر ہفتے ایک دن اور گھر سے کھانا لے جائیں۔')]
    ];
    const show = mount(root, ur,
      '<p>' + t('Start again with the Noors’ ' + money(200) + ' gap. Which two changes could close it? Try the cost cuts first, then test the effect of confirmed support.',
        'نور خاندان کے بجٹ میں پھر سے ' + money(200) + ' کی کمی ہے۔ کون سی دو تبدیلیاں یہ کمی پوری کر سکتی ہیں؟ پہلے خرچے کم کریں، پھر دیکھیں کہ تصدیق شدہ امداد سے کیا فرق پڑتا ہے۔') + '</p>' +
      '<div class="ef-pillars">' + items.map(([key, n, label, desc]) =>
        '<label><input type="checkbox" data-pillar="' + key + '"' + (state?.[key] === true ? ' checked' : '') + '>' +
        '<span><strong>' + label + ' · ' + money(n) + '</strong><small>' + desc + '</small></span></label>'
      ).join('') + '</div>');
    const toggles = [...root.querySelectorAll('input[data-pillar]')];
    function update(persist) {
      const next = {};
      let cuts = 0, income = 3600;
      items.forEach(([key, n], i) => {
        next[key] = toggles[i].checked;
        if (!next[key]) return;
        if (key === 'support') income += n;
        else cuts += n;
      });
      const payments = 3800 - cuts;
      const net = income - payments;
      const delta = net + 200;
      const message = next.support
        ? t('What if the benefit is delayed? Switch it off and check the balance again.',
          'اگر امداد دیر سے ملے تو کیا ہو گا؟ امداد کا نشان ہٹا کر حساب پھر دیکھیں۔')
        : net === 0
          ? t('Both sides now match. Can you make room for a surprise bill?', 'آمدنی اور خرچ برابر ہو گئے۔ کیا کسی اچانک آنے والے بل کی گنجائش بن سکتی ہے؟')
          : t('Each cut lowers payments. Support adds income. Keep one-time discounts out of a repeating budget.',
            'خرچ کم کرنے سے ادائیگیاں کم ہوتی ہیں۔ امداد سے آمدنی بڑھتی ہے۔ ایک بار ملنے والی رعایت کو ہر ماہ کی بچت نہ سمجھیں۔');
      show('<div class="ef-pair"><span>' + t('Income', 'آمدنی') + ' <strong>' + money(income) + '</strong></span><span>' +
        t('Payments', 'ادائیگیاں') + ' <strong>' + money(payments) + '</strong></span></div>' +
        '<div class="ef-line"><span>' + t('Monthly improvement', 'ماہانہ بہتری') + '</span><strong>' + money(delta) + '</strong></div>' +
        '<div class="ef-track ef-target" aria-hidden="true"><i style="width:' + (100 * delta / 350) + '%"></i></div>' +
        '<small>' + t('The line marks the ' + money(200) + ' needed to break even.', 'لکیر ' + money(200) + ' کی وہ حد دکھاتی ہے جہاں آمدنی اور خرچ برابر ہیں۔') + '</small>' +
        balance(t, net) + '<p>' + message + '</p>');
      if (persist) save(next);
    }
    toggles.forEach(el => el.addEventListener('change', () => update(true)));
    root.querySelector('.ef-reset').addEventListener('click', () => {
      toggles.forEach(el => { el.checked = false; });
      update(true);
    });
    update(false);
  }

  function resilience(root, ur, state, save) {
    const t = copy(ur);
    const events = [
      [1, -900, t('Housing', 'رہائش')],
      [8, -400, t('Food and transit', 'کھانا اور سفر')],
      [15, -600, t('Child care', 'بچوں کی دیکھ بھال')],
      [25, -300, t('Utilities', 'بجلی، گیس اور پانی')]
    ];
    const day = n => t('Day ' + isolate(n), 'دن ' + isolate(n));
    const arrival = [5, 20].includes(state?.arrival) ? state.arrival : 0;
    const reserve = amount(state?.cash, 1050, 3500);
    const show = mount(root, ur,
      '<p>' + t('The Noors started with ' + money(600) + ' and saved ' + money(150) + ' a month for three months. Their pay stops. Can they cover ' + money(2200) + ' of essentials? Try the same one-time payment on two dates.',
        'نور خاندان کے پاس ' + money(600) + ' تھے۔ انہوں نے تین ماہ تک ہر ماہ ' + money(150) + ' بچائے۔ اب تنخواہ رک گئی ہے۔ کیا وہ ' + money(2200) + ' کے ضروری اخراجات پورے کر سکتے ہیں؟ ایک ہی رقم دو مختلف تاریخوں پر وصول کر کے دیکھیں۔') + '</p>' +
      '<label class="ef-cash"><span>' + t('Cash available at the start', 'شروع میں دستیاب نقد رقم') + ' <strong>' + money(reserve) + '</strong></span>' +
      '<input type="range" dir="ltr" min="0" max="3500" step="50" value="' + (Math.round(reserve / 50) * 50) + '"></label>' +
      '<fieldset class="ef-arrival"><legend>' + t('When does the ' + money(1200) + ' arrive?', money(1200) + ' کب ملیں گے؟') + '</legend>' +
      [0, 5, 20].map(n => '<label><input type="radio" name="early-arrival" value="' + n + '"' + (n === arrival ? ' checked' : '') + '>' +
        '<span>' + (n ? day(n) : t('No payment', 'رقم نہیں ملی')) + '</span></label>').join('') + '</fieldset>');
    const slider = root.querySelector('input[type="range"]');
    const radios = [...root.querySelectorAll('.ef-arrival input')];
    function update(persist) {
      const cash = slider.valueAsNumber;
      const date = Number(radios.find(el => el.checked).value);
      root.querySelector('.ef-cash strong').innerHTML = money(cash);
      const schedule = [...events];
      if (date) schedule.push([date, 1200, t('Support received', 'امداد موصول ہوئی')]);
      let net = cash, first = null;
      const rows = schedule.sort((a, b) => a[0] - b[0]).map(([d, change, name]) => {
        net += change;
        if (net < 0 && !first) first = [d, -net];
        const status = net < 0 ? t('short', 'کمی') : t('left', 'باقی');
        return '<li><span>' + day(d) + '</span><span>' + name + ' <bdi dir="ltr">' + (change < 0 ? '−' : '+') + money(change) + '</bdi></span>' +
          '<strong class="' + (net < 0 ? 'ef-warn' : '') + '">' + money(net) + ' ' + status + '</strong></li>';
      }).join('');
      const message = first
        ? t('First gap on ' + day(first[0]) + ' · ' + money(first[1]), 'پہلی کمی، ' + day(first[0]) + ' پر ' + money(first[1]))
        : t('Every bill is covered on time.', 'ہر بل کے لیے وقت پر رقم موجود ہے۔');
      const action = first && net >= 0
        ? t('A later payment balances the month, but it arrives after a bill is due. Who could you call before the first gap to discuss a different due date?',
          'بعد میں رقم ملنے سے مہینے کا حساب پورا ہو جاتا ہے مگر ایک بل پہلے ہی واجب الادا تھا۔ پہلی کمی سے پہلے تاریخ بدلوانے کے لیے آپ کس سے بات کر سکتے ہیں؟')
        : first
          ? t('A gap is an unmet need. Try changing the timing or cash reserve. Leave prepaid bills and credit limits out of available cash.',
            'کمی وہ رقم ہے جس کا انتظام ابھی باقی ہے۔ رقم ملنے کی تاریخ یا نقد بچت بدل کر دیکھیں۔ پیشگی ادا شدہ بل اور کریڈٹ کی حد نقد بچت میں شامل نہ کریں۔')
          : t('Now delay or remove the payment. How much cash would protect every due date?',
            'اب رقم ملنے کی تاریخ آگے کریں یا ادائیگی ہٹا دیں۔ ہر بل وقت پر ادا کرنے کے لیے کتنی نقد رقم چاہیے؟');
      show('<ol class="ef-days">' + rows + '</ol><strong class="ef-status' + (first ? ' ef-gap' : '') + '">' + message + '</strong><p>' + action + '</p>');
      if (persist) save({ cash, arrival: date });
    }
    slider.addEventListener('input', () => update(true));
    radios.forEach(el => el.addEventListener('change', () => update(true)));
    root.querySelector('.ef-reset').addEventListener('click', () => {
      slider.value = 1050;
      radios[0].checked = true;
      update(true);
    });
    update(false);
  }

  Object.assign(window.StageLabs = window.StageLabs || {}, { 1: understand, 2: saveMore, 3: resilience });
})();

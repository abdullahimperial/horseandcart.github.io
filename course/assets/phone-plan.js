// Save → Build Resilience. Phone prices from the book (pp. 31, 43–45).
// Cash balances and the bill due tomorrow are fictional. No live offers.
(() => {
  'use strict';
  const monthly = 26, equivalent = 14, upfront = 12 * equivalent;
  const fullYear = monthly * 12, bill = 100;
  const money = n => '<bdi dir="ltr">$' + n + '</bdi>';

  window.PhonePlan = function(root, ur, state, save) {
    const t = (en, ar) => ur ? ar : en;
    let cash = state && state.cash === 400 ? 400 : 200;
    let choice = state && ['monthly','annual'].includes(state.choice) ? state.choice : null;
    const monthlyLabel = t('Monthly','ماہانہ'), annualLabel = t('Annual','سالانہ');
    root.innerHTML = `<section class="pp-case" dir="${ur ? 'rtl' : 'ltr'}" translate="no">
      <small>${t('Optional practice · Save and Build Resilience','اضافی مشق · بچت اور ہنگامی حالات کی تیاری')}</small>
      <h3>${t('Would you pay for the year?','کیا آپ پورے سال کی رقم ابھی ادا کریں گے؟')}</h3>
      <p>${t('Abdullah mostly needed mobile data for rides and bus times. His new plan included <strong>32 GB for the entire year</strong>. Assume both plans work for you.',
        'عبداللہ کو عموماً سواری بُلانے اور بس کے اوقات دیکھنے کے لیے انٹرنیٹ چاہیے تھا۔ نئے پیکیج میں <strong>پورے سال کے لیے <bdi dir="ltr">32 GB</bdi></strong> ڈیٹا تھا۔ فرض کریں دونوں پیکیج آپ کی ضرورت پوری کرتے ہیں۔')}</p>
      <fieldset>
        <legend class="pp-prompt" tabindex="-1"></legend>
        <div class="pp-buttons">
          <button type="button" data-plan="monthly">${t(`Pay ${money(monthly)} monthly`,`ہر ماہ ${money(monthly)} دیں`)}</button>
          <button type="button" data-plan="annual">${t(`Pay ${money(upfront)} today`,`آج پورے سال کے ${money(upfront)} دیں`)}</button>
        </div>
      </fieldset>
      <div class="pp-reveal" aria-live="polite" aria-atomic="true"></div>
      <div class="pp-buttons pp-again" hidden>
        <button type="button" data-phone-switch></button>
        <button type="button" data-phone-retry>${t('Try again','دوبارہ کوشش کریں')}</button>
      </div>
    </section>`;
    const prompt = root.querySelector('.pp-prompt');
    const outcome = root.querySelector('.pp-reveal');
    const controls = root.querySelector('.pp-again');
    const change = root.querySelector('[data-phone-switch]');
    const picks = root.querySelectorAll('[data-plan]');

    function balance(n) {
      const label = n < 0 ? t('short','کم') : t('left','باقی');
      return `<strong class="${n < 0 ? 'pp-short' : 'pp-left'}">${money(Math.abs(n))} ${label}</strong>`;
    }

    function comparison() {
      const afterMonth = cash - monthly, afterYear = cash - upfront, left = afterYear - bill;
      const feedback = left < 0
        ? choice === 'annual'
          ? t(`The annual price saves money over a year. But you have just ${money(afterYear)} for tomorrow’s ${money(bill)} bill. Prepaid service cannot cover that gap.`,
            `سالانہ پیکیج سے بچت ہوتی ہے لیکن کل کے ${money(bill)} کے بل کے لیے صرف ${money(afterYear)} بچے۔ فون کی پیشگی ادائیگی سے یہ کمی پوری نہیں ہو سکتی۔`)
          : t('Paying monthly covers both bills this time. What cash buffer would make the annual plan possible?',
            'اس بار ماہانہ پیکیج لینے سے دونوں بل ادا ہو جاتے ہیں۔ سالانہ پیکیج لینے کے لیے کتنی رقم الگ رکھنا چاہیں گے؟')
        : choice === 'annual'
          ? t(`Both bills are covered. Would ${money(left)} be enough for everything else until payday?`,
            `دونوں بل ادا ہو گئے۔ کیا تنخواہ آنے تک باقی ضروریات کے لیے ${money(left)} کافی ہیں؟`)
          : t(`You kept ${money(upfront - monthly)} more cash available today. Both plans now cover the two bills. Is the extra breathing room worth the higher annual cost?`,
            `آج آپ کے پاس ${money(upfront - monthly)} زیادہ بچے۔ اب دونوں صورتوں میں بل ادا ہو سکتے ہیں۔ کیا نقد رقم دستیاب رکھنے کے لیے سال بھر میں زیادہ خرچ کرنا مناسب ہے؟`);
      return `<p class="pp-answer">${feedback}</p>
        <table>
          <caption>${t('Compare the two choices · CAD','دونوں صورتوں کا موازنہ · کینیڈین ڈالر')}</caption>
          <thead><tr><th scope="col">${t('Plan','پیکیج')}</th><th scope="col">${monthlyLabel}</th><th scope="col">${annualLabel}</th></tr></thead>
          <tbody>
            <tr><th scope="row">${t('Full year','سالانہ خرچ')}</th>
              <td>${money(fullYear)}<i aria-hidden="true"></i></td>
              <td>${money(upfront)}<i aria-hidden="true" style="width:${100 * upfront / fullYear}%"></i></td></tr>
            <tr><th scope="row">${t('Cash after phone','فون کی ادائیگی کے بعد')}</th><td>${money(afterMonth)}</td><td>${money(afterYear)}</td></tr>
            <tr><th scope="row">${t('After both bills','دونوں بلوں کے بعد')}</th><td>${balance(afterMonth - bill)}</td><td>${balance(left)}</td></tr>
          </tbody>
        </table>
        <p>${t(`Twelve payments of ${money(monthly)} cost ${money(fullYear)}. The annual plan works out to ${money(equivalent)} a month, saving <strong>${money(fullYear-upfront)} a year</strong>. Set aside ${money(equivalent)} a month for renewal if the price stays the same.`,
          `${money(monthly)} کی بارہ ادائیگیوں پر ${money(fullYear)} خرچ ہوں گے۔ سالانہ پیکیج کا ماہانہ خرچ ${money(equivalent)} بنتا ہے۔ اس طرح <strong>سالانہ ${money(fullYear-upfront)} بچتے ہیں</strong>۔ قیمت برقرار رہے تو اگلے سال کی تجدید کے لیے ہر ماہ ${money(equivalent)} الگ رکھیں۔`)}</p>
        <small>${t('Book example. Before switching, check coverage, yearly data, fees and renewal terms.',
          'یہ کتاب کی مثال ہے۔ پیکیج بدلنے سے پہلے سگنل کی دستیابی، سالانہ ڈیٹا، فیس اور تجدید کی شرائط دیکھیں۔')}</small>`;
    }

    function draw(persist) {
      prompt.innerHTML = t(`You have ${money(cash)} until payday. Your phone bill is due today and an essential ${money(bill)} bill is due tomorrow. Which plan would you choose?`,
        `اگلی تنخواہ تک آپ کے پاس ${money(cash)} ہیں۔ آج فون کا بل اور کل ${money(bill)} کا ایک ضروری بل دینا ہے۔ آپ کون سا پیکیج چنیں گے؟`);
      picks.forEach(b => b.setAttribute('aria-pressed',String(choice === b.dataset.plan)));
      outcome.innerHTML = choice ? comparison() : '';
      controls.hidden = !choice;
      const next = money(cash === 200 ? 400 : 200);
      change.innerHTML = t(`Try with ${next}`,`اب ${next} کے ساتھ آزمائیں`);
      if (persist) save({cash, choice});
    }
    function retry(other) {
      if (other) cash = cash === 200 ? 400 : 200;
      choice = null;
      draw(true);
      prompt.focus();
    }
    picks.forEach(b => b.addEventListener('click', () => {
      choice = b.dataset.plan;
      draw(true);
    }));
    change.addEventListener('click', () => retry(true));
    root.querySelector('[data-phone-retry]').addEventListener('click', () => retry(false));
    draw(false);
  };
})();

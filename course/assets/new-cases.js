// Optional second examples for Preserve and Grow. Values are fictional whole CAD.
// Only the choices are saved. Derive all amounts again when rendering either language.
(function () {
  'use strict';

  const repairPrice = 180, newPrice = 540, oldMonthly = 18, newMonthly = 8;
  const oldUtilities = oldMonthly * 24, newUtilities = newMonthly * 24;
  const washerScale = Math.max(repairPrice * 2 + oldUtilities, newPrice + newUtilities);
  function washer(input) {
    const months = input?.months === 12 ? 12 : 24;
    const cash = input?.cash === 600 ? 600 : 220;
    // Compare the same 24 months of use. A second repair is paid next year, not now.
    const repairs = 24 / months;
    const repairCost = repairPrice * repairs + oldUtilities;
    const newCost = newPrice + newUtilities;
    return {
      choices: {months, cash}, repairs, repairCost, newCost,
      afterRepair: cash - repairPrice, afterPurchase: cash - newPrice,
      saving: newCost - repairCost
    };
  }

  function payroll(input) {
    const deposit = [20, 40, 60].includes(input?.deposit) ? input.deposit : 40;
    const confirmed = input?.confirmed === true;
    const fall = input?.fall === true;
    const possible = Math.min(deposit / 2, 20);
    const paid = confirmed ? possible : 0;
    const invested = deposit + paid;
    const movement = fall ? -invested / 10 : 0;
    return {
      choices: {deposit, confirmed, fall}, possible, paid, invested,
      movement, value: invested + movement, cash: 40 - deposit
    };
  }

  const ltr = value => `<bdi dir="ltr">${value}</bdi>`;
  const money = n => ltr('$' + Math.abs(n));
  const group = (key, label, options) =>
    `<fieldset><legend>${label}</legend><div>${options.map(([value, text]) =>
      `<button type="button" data-nc="${key}" data-value="${value}">${text}</button>`
    ).join('')}</div></fieldset>`;

  // Within each pair the bars share a scale. All figures are also in the text.
  const row = (label, amount, scale) =>
    `<div class="nc-row"><span>${label}</span><strong>${money(amount)}</strong></div>
     <div class="nc-track" aria-hidden="true"><i style="width:${amount * 100 / scale}%"></i></div>`;

  function washerCase(t) {
    return {
      title: t('Repair or replace the washer?', 'واشنگ مشین کی مرمت کرائیں یا نئی خریدیں؟'),
      intro: t(`A repair costs ${money(repairPrice)}. The old washer uses ${money(oldMonthly)} a month in water and power. A new one costs ${money(newPrice)} and uses ${money(newMonthly)} a month. Compare two years. What if the Noors need the same repair again next year?`,
        `مرمت پر ${money(repairPrice)} لگیں گے۔ پرانی مشین کا پانی اور بجلی کا خرچ ماہانہ ${money(oldMonthly)} ہے۔ نئی مشین ${money(newPrice)} کی ہے اور اس کا ماہانہ خرچ ${money(newMonthly)} ہے۔ دو سال کا خرچ دیکھیں۔ اگر نور خاندان کو اگلے سال پھر یہی مرمت کرانی پڑے تو کیا فرق پڑے گا؟`),
      controls: group('months', t('How long will the repair last?', 'مرمت کے بعد مشین کتنا عرصہ چلے گی؟'),
        [[24, t('Two years', 'دو سال')], [12, t('One year', 'ایک سال')]]) +
        group('cash', t('Cash left after setting aside bill money', 'بلوں کے پیسے الگ رکھنے کے بعد بچی ہوئی رقم'),
          [220, 600].map(v => [v, money(v)])),
      calculate: washer,
      show({repairs, repairCost, newCost, afterRepair, afterPurchase, saving}) {
        const old = repairs === 1
          ? t('One repair', 'ایک بار مرمت')
          : t('Two repairs', 'دو بار مرمت');
        const result = saving > 0
          ? t(`Repairing saves ${money(saving)} over two years.`, `دو سال میں مرمت سے ${money(saving)} بچیں گے۔`)
          : t(`Replacing saves ${money(saving)} over two years.`, `دو سال میں نئی مشین لینے سے ${money(saving)} بچیں گے۔`);
        const available = afterPurchase < 0
          ? t(`A new washer needs another ${money(afterPurchase)} today.`, `نئی مشین کے لیے آج مزید ${money(afterPurchase)} چاہییں۔`)
          : t(`Buying new leaves ${money(afterPurchase)}.`, `نئی مشین خریدنے پر ${money(afterPurchase)} بچیں گے۔`);
        const repairSum = ltr(`$${repairPrice * repairs} + $${oldUtilities}`);
        const purchaseSum = ltr(`$${newPrice} + $${newUtilities}`);
        return row(`${old} · ${repairSum}`, repairCost, washerScale) +
          row(`${t('New washer', 'نئی مشین')} · ${purchaseSum}`, newCost, washerScale) +
          `<strong>${result}</strong>
           <p>${t(`Repairing leaves ${money(afterRepair)} today.`, `آج مرمت کرانے کے بعد ${money(afterRepair)} بچیں گے۔`)} ${available}</p>`;
      },
      note: t('Each total includes 24 months of water and power. Assume no other costs or resale value. Ask what the repair warranty would cover.',
        'دونوں حسابوں میں دو سال کا پانی اور بجلی کا خرچ شامل ہے۔ کوئی اور خرچ یا فروخت سے ملنے والی رقم شامل نہیں۔ پوچھیں کہ مرمت کی ضمانت میں کیا شامل ہے۔')
    };
  }

  function payrollCase(t) {
    return {
      title: t('How much will the employer add?', 'آجر کتنی رقم ملائے گا؟'),
      intro: t(`The Noors can spare ${money(40)} this payday. In this example the employer adds half their deposit, up to ${money(20)}. That’s the match. Try a ${money(60)} deposit. Does the match grow too?`,
        `اس بار نور خاندان کی تنخواہ میں سے ${money(40)} بچ سکتے ہیں۔ اس مثال میں آجر ان کی جمع کرائی ہوئی رقم کا آدھا حصہ اپنی طرف سے ملاتا ہے، زیادہ سے زیادہ ${money(20)}۔ اگر وہ ${money(60)} جمع کرائیں تو کیا آجر کا حصہ بھی بڑھے گا؟`),
      controls: group('deposit', t('Your deposit', 'آپ کی جمع کرائی ہوئی رقم'), [20, 40, 60].map(v => [v, money(v)])) +
        group('confirmed', t('Employer’s share', 'آجر کا حصہ'),
          [[false, t('Pending', 'ابھی نہیں ملا')], [true, t('Paid in', 'مل گیا')]]) +
        group('fall', t('Market change', 'بازار میں تبدیلی'),
          [[false, t('No change', 'کوئی تبدیلی نہیں')], [true, t('Down 10%', `${ltr('10%')} کمی`)]]),
      calculate: payroll,
      show({choices, possible, paid, invested, movement, value, cash}) {
        const share = choices.confirmed
          ? t(`The employer added ${money(paid)}.`, `آجر نے ${money(paid)} ملائے۔`)
          : t(`The employer may add ${money(possible)}. Count it once it arrives.`,
            `آجر سے ${money(possible)} مل سکتے ہیں۔ فی الحال صرف وصول شدہ رقم گنیں۔`);
        const room = cash < 0
          ? t(`You would be ${money(cash)} short today. The match stops growing at a ${money(40)} deposit.`,
            `آج ${money(cash)} کی کمی پڑے گی۔ ${money(40)} سے زیادہ جمع کرانے پر آجر کا حصہ نہیں بڑھتا۔`)
          : t(`You have ${money(cash)} of this paycheque’s spare cash left.`,
            `اس تنخواہ میں سے بچائی ہوئی رقم میں اب ${money(cash)} رہ گئے ہیں۔`);
        const formula = ltr(`$${choices.deposit} + $${paid}`);
        const price = movement
          ? ltr(`$${invested} − $${-movement}`)
          : t('no gain or loss', 'نہ نفع نہ نقصان');
        return row(`${t('Invested', 'کل سرمایہ کاری')} · ${formula}`, invested, 80) +
          row(`${t('Value now', 'موجودہ مالیت')} · ${price}`, value, 80) +
          `<strong>${room}</strong><p>${share} ${t('In this example, withdrawals start next year.',
            'اس مثال میں رقم اگلے سال سے نکالی جا سکتی ہے۔')}</p>`;
      },
      note: t('One price change, no fees or taxes. Ask payroll when you qualify, how much they add, when it’s yours to keep and when you can withdraw.',
        'قیمت میں صرف ایک تبدیلی دکھائی گئی ہے۔ فیس اور ٹیکس شامل نہیں۔ تنخواہ کے شعبے سے پوچھیں کہ آپ کب اہل ہوں گے، آجر کتنا حصہ ملائے گا، یہ کب آپ کا ہوگا اور کب نکال سکیں گے۔')
    };
  }

  function MorePractice(n, root, ur, state, save) {
    const t = (en, translated) => ur ? translated : en;
    if (n !== 4 && n !== 5) return;
    const lesson = n === 4 ? washerCase(t) : payrollCase(t);
    root.innerHTML = `<section class="nc-case" translate="no" dir="${ur ? 'rtl' : 'ltr'}">
      <small>${t('Optional practice · Fictional amounts in CAD', 'مزید مشق · فرضی رقم کینیڈین ڈالروں میں')}</small>
      <h3>${lesson.title}</h3><p>${lesson.intro}</p>
      <div class="nc-controls">${lesson.controls}</div>
      <div class="nc-result" role="status" aria-atomic="true"></div>
      <small>${lesson.note}</small>
    </section>`;
    const buttons = root.querySelectorAll('[data-nc]');
    const result = root.querySelector('.nc-result');
    let current = lesson.calculate(state);
    function draw() {
      buttons.forEach(b => {
        const active = String(current.choices[b.dataset.nc]) === b.dataset.value;
        b.setAttribute('aria-pressed', String(active));
      });
      result.innerHTML = lesson.show(current);
    }
    buttons.forEach(b => b.addEventListener('click', () => {
      const {nc, value} = b.dataset;
      if (String(current.choices[nc]) === value) return;
      const next = typeof current.choices[nc] === 'boolean' ? value === 'true' : Number(value);
      current = lesson.calculate({...current.choices, [nc]: next});
      draw();
      save({...current.choices});
    }));
    draw();
  }

  if (typeof window !== 'undefined') window.MorePractice = MorePractice;
  if (typeof module === 'object' && module.exports) module.exports = {washer, payroll, MorePractice};
})();

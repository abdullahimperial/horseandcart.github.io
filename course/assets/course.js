/* Optional readings and earlier workbook links. IDs are storage and URL keys,
   independent of the seven chapters. Keep existing learner records intact. */
(() => {
'use strict';
const courses = window.COURSE;
const learning = window.COURSE_LEARNING || {};
const $ = (selector, root = document) => root.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Only these new labels sit outside the existing translation catalogue.
// Update them in place so a language switch preserves focus, inputs and videos.
const labels = {
 // Short, answer-specific hints make a second attempt useful. Keys refer
 // to the original topic, activity and choice indices, never display order.
 '1-3-0':['Can you choose how many jobs are available?', 'کیا آپ طے کر سکتے ہیں کہ کتنی ملازمتیں دستیاب ہوں گی؟'],
 '1-3-2':['Try the same choice with a different roll. What can still change?', 'وہی فیصلہ کریں اور پاسا دوبارہ پھینکیں۔ کیا کچھ پھر بھی بدل سکتا ہے؟'],
 '2-2-0':['What will cover the repayments if your pay stays the same?', 'اگر آمدنی نہ بڑھی تو قسطیں کیسے ادا ہوں گی؟'],
 '2-2-2':['Which bills will fall due before you can replace the cash?', 'رقم دوبارہ جمع ہونے سے پہلے کون سے بل ادا کرنا ہوں گے؟'],
 '3-4-0':['Subtract the reward from what you spent. How much cash left your pocket?', 'خرچ سے انعام کی رقم نکالیں۔ جیب سے کتنی رقم گئی؟'],
 '3-4-2':['What would you have spent without the points offer?', 'اگر پوائنٹس کی پیشکش نہ ہوتی تو آپ کتنا خرچ کرتے؟'],
 '4-2-0':['Which of these resources could pay for a repair without new borrowing?', 'نیا قرض لیے بغیر مرمت کی ادائیگی کس رقم سے ہو سکتی ہے؟'],
 '4-2-2':['Would you owe anyone money after using that credit limit?', 'کریڈٹ کی یہ حد استعمال کرنے کے بعد کیا آپ کو رقم واپس کرنی ہو گی؟'],
 '4-4-0':['Would six minimum payments clear the full balance?', 'اگر چھ ماہ تک صرف کم از کم رقم ادا کریں تو کیا سارا بقایا ختم ہو جائے گا؟'],
 '4-4-2':['What happens to the cost if a balance remains at the deadline?', 'آخری تاریخ تک کچھ بقایا رہ جائے تو لاگت پر کیا اثر پڑے گا؟'],
 '5-2-0':['A small transfer still puts money at risk. How could you check for free?', 'تھوڑی سی رقم بھی ضائع ہو سکتی ہے۔ رقم بھیجے بغیر تصدیق کیسے کریں گے؟'],
 '5-2-2':['Could someone imitate that familiar face or voice?', 'کیا کوئی اس جانے پہچانے چہرے یا آواز کی نقل کر سکتا ہے؟'],
 '5-4-0':['What if the single cost exceeds all three benefits combined?', 'اگر ایک خرچ تینوں فائدوں کی مجموعی رقم سے زیادہ ہو تو کیا ہو گا؟'],
 '5-4-2':['What useful service might justify a recurring cost?', 'کون سی مفید خدمت باقاعدہ خرچ کو جائز بنا سکتی ہے؟'],
 '6-3-0':['What happens to support if no further contribution is eligible?', 'اگر مزید رقم ملانے کی شرائط پوری نہ ہوں تو کیا ہو گا؟'],
 '6-3-2':['Try a market loss in the example. What happens to the total?', 'مثال میں منڈی کا نقصان درج کریں۔ کل رقم پر کیا اثر پڑا؟'],
 '6-4-0':['Separate room you already had from room restored after a withdrawal.', 'پہلے سے موجود گنجائش اور رقم نکلوانے سے بحال ہونے والی گنجائش کو الگ دیکھیں۔'],
 '6-4-2':['Check how a withdrawal affects the next calendar year.', 'دیکھیں رقم نکلوانے کا اگلے کیلنڈر سال پر کیا اثر پڑتا ہے۔'],
 '7-2-0':['Could teaching a skill today change a young person’s options?', 'کیا آج کوئی ہنر سکھانے سے نوجوان کے لیے نئے راستے کھل سکتے ہیں؟'],
 '7-2-2':['How could a family help while still covering its own bills?', 'گھر والے اپنے بل ادا کرتے ہوئے مدد کیسے کر سکتے ہیں؟'],
 '8-3-0':['What could an hour of your time do for someone?', 'آپ کے ایک گھنٹے سے کسی کو کیا فائدہ ہو سکتا ہے؟'],
 '8-3-2':['How would you recognise a benefit to someone else?', 'آپ کو کیسے پتا چلے گا کہ کسی دوسرے کو فائدہ ہوا ہے؟'],
 '9-2-1':['Compare the original loan amount with the current home value.', 'اصل قرض اور گھر کی موجودہ قیمت کا موازنہ کریں۔'],
 '9-2-2':['Subtract the remaining debt before calculating the share you own.', 'اپنی ملکیت کا تناسب نکالنے سے پہلے باقی قرض منہا کریں۔'],
 readings: ['Optional reading', 'اضافی مطالعہ'],
 back: ['Back to the chapter', 'باب میں واپس جائیں'],
 plan: ['My action plan', 'میرا عملی منصوبہ'],
 topics: ['Related topics', 'متعلقہ موضوعات'],
 course: ['Seven chapters', 'سات ابواب'],
 download: ['Download all reference notes', 'تمام اضافی نوٹس ڈاؤن لوڈ کریں'],
 retained: ['Previously marked complete', 'پہلے مکمل کیا ہوا'],
 next: ['Next topic →', 'اگلا موضوع ←'],
 notes: ['My notes', 'میرے نوٹس'],
 workbook: ['Practice and notes', 'مشق اور نوٹس'],
 workbookHelp: ['Review your answers here. These optional activities do not affect your chapter progress.', 'یہاں اپنے جوابات دیکھیں۔ یہ اضافی مشقیں ہیں۔ ابواب مکمل کرنے کے لیے یہ ضروری نہیں ہیں۔'],
 optionalGame: ['If you play, choose one difficult decision. Would you make the same choice after exploring the seven stages?', 'اگر آپ کھیلیں تو ایک مشکل فیصلے پر غور کریں۔ کیا ساتوں مراحل سمجھنے کے بعد بھی آپ یہی فیصلہ کریں گے؟'],
 revisit: ['Revisit the decision after exploring the seven stages.', 'ساتوں مراحل کو سمجھنے کے بعد اس فیصلے پر دوبارہ غور کریں۔'],
 teaching: ['If you like, use a game to start a conversation with a child.', 'اگر آپ چاہیں تو بچے سے بات شروع کرنے کے لیے کوئی کھیل استعمال کریں۔'],
 reconsider: ['Which decision from Understand would you change now, and why?', 'پہلے باب میں کیے گئے کس فیصلے کو آپ اب بدلنا چاہیں گے، اور کیوں؟']
};
const copy = key => labels[key][document.documentElement.lang === 'ur' ? 1 : 0];
const label = key => `<span translate="no" data-ref-copy="${key}">${esc(copy(key))}</span>`;
window.addEventListener('lfmlanguagechange', () => {
 document.querySelectorAll('[data-ref-copy]').forEach(el=>{ el.textContent=copy(el.dataset.refCopy); });
});
const refKeys = new Map([
 ['What decision from the first game would you now reconsider?', 'reconsider'],
 ['Revisit it after later modules.', 'revisit'],
 ['Use the chapter-one games to start age-appropriate conversations.', 'teaching']
]);
const topicText = value => refKeys.has(value) ? label(refKeys.get(value)) : esc(value);
const gameLink = a => a.href === '../games/financial-life.html';
const currency = () => window.SiteCurrency?.code || 'CAD';
const cadMoney = value => new Intl.NumberFormat('en-CA', {style:'currency', currency:'CAD', currencyDisplay:'code', maximumFractionDigits:2}).format(value);
const money = value => window.SiteCurrency?.format(value, {maximumFractionDigits:2}) || cadMoney(value);
const worksheetCurrency = kind => kind === 'weekly' ? 'CAD' : currency();
const worksheetLabel = (kind, label) => label.replace(/CAD/g, worksheetCurrency(kind));
function worksheetCurrencyNote(kind) {
 if (kind === 'weekly') return 'Editable Canadian registered-account example. All amounts remain in CAD, regardless of your selected currency. Verify Canadian eligibility and contribution room.';
 return `Editable example — enter all amounts in ${currency()}. Changing the currency keeps your numbers; it does not convert them. Book examples and Canadian tax and benefit rules remain Canadian.`;
}
let storageWorks = true;
function warnStorage() {
 storageWorks = false;
 if (!$('.storage-warning')) {
  const banner = document.createElement('div'); banner.className = 'storage-warning'; banner.setAttribute('role','status');
  banner.textContent = 'Browser storage is unavailable. You can still learn and complete activities, but notes and progress will not persist. Download your workbook before leaving.';
  document.body.prepend(banner);
 }
}
const memory = new Map();
function read(key, fallback = null) {
 if (memory.has(key)) return memory.get(key);
 try { return localStorage.getItem(key) ?? fallback; } catch { warnStorage(); return fallback; }
}
function write(key, value) {
 memory.set(key, String(value));
 try { localStorage.setItem(key, String(value)); } catch { warnStorage(); }
}
function jsonRead(key) { try { const v = JSON.parse(read(key, '{}')); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } }
function getNotes(id) {
 const notes = jsonRead(`pf-course-workbook-v2-m${id}`);
 if (typeof notes.fields !== 'object' || !notes.fields || Array.isArray(notes.fields)) notes.fields = {};
 if (typeof notes.quizzes !== 'object' || !notes.quizzes || Array.isArray(notes.quizzes)) notes.quizzes = {};
 if (notes.fields.action == null) notes.fields.action = read(`pf-course-m${id}-action`, '');
 const previousReflection = read(`pf-course-m${id}-reflection`, '');
 if (previousReflection && !notes.fields['legacy-reflection']) notes.fields['legacy-reflection'] = previousReflection;
 if (!notes.experiments || typeof notes.experiments !== 'object' || Array.isArray(notes.experiments)) notes.experiments = {};
 return notes;
}
function svg(kind) {
 const start = '<svg class="illustration" viewBox="0 0 360 210" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#285747" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">';
 let drawing = '';
 switch (kind) {
 case 'horse': drawing = '<path d="M35 170H328" stroke="#a8ba9e"/><path d="M58 122L67 86 81 73 83 54 103 64 112 90 132 101 171 103 182 130 160 135 139 122 106 125 91 137 67 135Z" fill="#285747"/><path d="M77 132L64 165M95 133L109 165M143 126L151 165M166 131L181 165M58 120L42 137"/><path d="M198 125L203 94 309 94 319 137H204Z" fill="#e9c06d"/><circle cx="225" cy="148" r="19" fill="#fffdf8"/><circle cx="296" cy="148" r="19" fill="#fffdf8"/><path d="M180 114L207 115M227 135V161M283 148H309"/><path d="M232 54H303M294 46L304 54 294 62" stroke="#b84932"/>'; break;
 case 'bucket': drawing = '<path d="M110 63L127 173H232L250 63Z" fill="#dce8d9"/><path d="M114 94Q181 115 245 94M132 49Q180 8 226 49"/><path d="M163 134L160 147M193 119L197 139M221 146L215 157" stroke="#b84932"/><path d="M158 160Q150 178 158 182Q167 178 158 160M198 149Q190 167 198 171Q207 167 198 149M215 177Q207 195 215 199Q224 195 215 177" fill="#b84932" stroke="none"/><path d="M177 9V59M164 46L177 59 190 46"/>'; break;
 case 'shield': drawing = '<path d="M180 22Q223 52 270 55V107Q258 169 180 195Q102 169 90 107V55Q137 52 180 22Z" fill="#dce8d9"/><path d="M142 108L168 134 219 80" stroke-width="10"/><path d="M57 71L45 59M303 71L315 59M53 147L39 153M307 147L321 153" stroke="#b84932"/>'; break;
 case 'house': drawing = '<path d="M82 103L180 27 278 103" stroke-width="7"/><path d="M101 90V183H259V90" fill="#fffdf8"/><path d="M156 183V129H203V183" fill="#e9c06d"/><path d="M121 107H140V129H121ZM220 107H240V129H220Z" fill="#dce8d9"/><path d="M58 183H300M236 60V35H254V74"/>'; break;
 case 'ladder': drawing = '<path d="M93 181L258 24M124 194L288 38" stroke-width="7"/><path d="M119 158L146 170M147 132L174 144M175 106L202 118M203 80L230 92M230 54L257 66"/><path d="M65 177Q41 131 87 106Q143 93 105 58" stroke="#b84932" stroke-width="8"/><circle cx="105" cy="52" r="9" fill="#b84932" stroke="none"/><path d="M294 133L302 149 320 151 307 164 310 182 294 173 278 182 281 164 268 151 286 149Z" fill="#e9c06d" stroke="none"/>'; break;
 case 'spiral': drawing = '<path d="M173 106C180 89 200 97 198 113C195 139 151 145 138 117C115 66 189 31 231 71C297 134 213 204 145 174C72 142 78 60 132 31" stroke-width="7"/><path d="M115 28L132 31 128 48" stroke-width="7"/><path d="M276 183L305 154M285 153H306V174" stroke="#b84932"/>'; break;
 case 'network': drawing = '<path d="M180 106L76 51M180 106L282 51M180 106L76 170M180 106L282 170" stroke="#a8ba9e"/><circle cx="180" cy="106" r="38" fill="#285747"/><circle cx="76" cy="51" r="24" fill="#e9c06d"/><circle cx="282" cy="51" r="24" fill="#dce8d9"/><circle cx="76" cy="170" r="24" fill="#dce8d9"/><circle cx="282" cy="170" r="24" fill="#e9c06d"/><path d="M166 108L177 119 198 95" stroke="#fffdf8"/>'; break;
 case 'cycle': drawing = '<path d="M125 48Q205 9 260 78M245 76L261 79 263 60M277 104Q282 173 207 183M217 171L206 184 224 189M174 185Q90 183 78 110M70 127L77 109 91 120M78 81Q84 51 112 39"/><circle cx="180" cy="111" r="36" fill="#e9c06d" stroke="none"/><path d="M166 112L177 123 199 99"/>'; break;
 case 'path': drawing = '<path d="M44 158C100 158 57 61 127 61S176 153 230 153S284 46 318 46" stroke="#a8ba9e" stroke-dasharray="6 9"/><circle cx="44" cy="158" r="13" fill="#e9c06d"/><circle cx="127" cy="61" r="13" fill="#dce8d9"/><circle cx="230" cy="153" r="13" fill="#dce8d9"/><circle cx="318" cy="46" r="13" fill="#285747"/><path d="M309 16L318 6 327 16" stroke="#b84932"/>'; break;
 case 'steps': drawing = '<path d="M48 180V147H112V110H178V74H245V37H311" stroke-width="6"/><circle cx="80" cy="125" r="11" fill="#e9c06d" stroke="none"/><circle cx="145" cy="88" r="11" fill="#e9c06d" stroke="none"/><circle cx="212" cy="51" r="11" fill="#e9c06d" stroke="none"/><path d="M66 59L284 18M271 11L285 18 277 30" stroke="#b84932"/>'; break;
 case 'split': drawing = '<path d="M179 178V105M179 105L104 51M179 105L256 51" stroke-width="6"/><circle cx="104" cy="51" r="26" fill="#e9c06d" stroke="none"/><circle cx="256" cy="51" r="26" fill="#dce8d9"/><circle cx="179" cy="177" r="13" fill="#285747"/><path d="M94 51H114M245 51H267M256 40V62"/>'; break;
 default: drawing = '<rect x="71" y="29" width="94" height="65" rx="10" fill="#dce8d9"/><rect x="189" y="29" width="94" height="65" rx="10" fill="#e9c06d"/><rect x="71" y="117" width="94" height="65" rx="10" fill="#fffdf8"/><rect x="189" y="117" width="94" height="65" rx="10" fill="#dce8d9"/><path d="M105 61L116 73 139 48M221 61H252M107 149H136M224 150L235 161 255 135"/>';
 }
 return start + drawing + '</g></svg>';
}
function visual(v) {
 const labels = v.labels || [];
 let content;
 if (v.kind === 'bars') {
  const rows = labels.map(l => { const i = l.lastIndexOf('|'); return {label:l.slice(0,i), value:Number(l.slice(i+1))}; });
  const max = Math.max(...rows.map(r=>r.value),1);
  content = `<div class="bar-chart" role="img" aria-label="${esc(rows.map(r=>`${r.label}: ${r.value.toLocaleString('en-CA')}`).join('; '))}">${rows.map(r=>`<div class="chart-row"><div class="bar-label"><span>${esc(r.label)}</span></div><div class="bar-background"><div class="bar-fill" style="width:${r.value/max*100}%"></div></div></div>`).join('')}</div>`;
 } else if (v.kind === 'equation') {
  content = `<div class="equation-box">${labels.map(l=>`<div>${esc(l)}</div>`).join('')}</div>`;
 } else {
  const className = v.kind === 'split' ? 'split' : ['grid','network','path','cycle'].includes(v.kind) ? 'grid' : '';
  content = svg(v.kind) + `<ol class="diagram-labels ${className}">${labels.map((label,i)=>{
   if (v.kind === 'split') {const [title,...body]=label.split('|'); return `<li><strong>${esc(title)}</strong>${esc(body.join('|'))}</li>`;}
   return `<li>${['steps','horse','path'].includes(v.kind)?`<span class="step-index">${String(i+1).padStart(2,'0')}</span>`:''}${esc(label)}</li>`;
  }).join('')}</ol>`;
 }
 return `<figure class="visual-panel" style="margin:0">${content}<figcaption class="visual-caption">${v.kind==='bars'?'Illustrative comparison':'The idea at a glance'}</figcaption></figure>`;
}
function toast(message) {
 $('.toast')?.remove(); const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role','status'); el.textContent=message; document.body.append(el); setTimeout(()=>el.remove(),4000);
}
// The sample worksheets start with the corresponding visual example.
// Once edited, earlier workbook entries always take precedence.
const specs = {
 cashflow:{fields:[['income','Monthly take-home income (CAD)',3600],['expenses','Monthly cash outflows (CAD)',3800]],help:'Surplus = income − cash outflows. This does not calculate net worth or predict returns.'},
 annualize:{fields:[['current','Current cost per occurrence (CAD)',5],['replacement','Replacement cost per occurrence (CAD)',1],['frequency','Frequency','daily','frequency']],help:'Assumes 365 daily, 52 weekly, or 12 monthly occurrences. Choose a frequency that fits the actual habit.'},
 cost:{fields:[['price','All-in purchase price (CAD)',105],['deductions','Estimated deductions from gross pay (%)',25],['wage','Gross hourly earnings (CAD)',20]],help:'Gross needed = price ÷ (1 − deduction rate). Hours = gross needed ÷ gross hourly earnings. A flat rate ignores tax brackets, credits, and many individual differences.'},
 emergency:{fields:[['expenses','Essential monthly expenses still payable (CAD)',2200],['months','Planning duration (months)',1],['cash','Accessible emergency savings (CAD)',1050]],help:'Partial reserve estimate = monthly essentials still payable × months. Add annual renewals and unexpected costs separately. Credit limits, unconfirmed benefits and prepaid bills are not accessible savings.'},
 savings:{fields:[['income','Monthly take-home income (CAD)',3600],['expenses','Current monthly expenses (CAD)',3800],['leaks','Leakages you can remove (CAD / month)',80],['bills','Living-cost reductions (CAD / month)',120],['benefits','Additional benefits or support (CAD / month)',100],['habits','Other habit savings (CAD / month)',50]],help:'Additional support increases income; expense reductions lower spending. Keep categories separate and only count reliable recurring amounts.'},
 weekly:{fields:[['resp','Annual RESP plan (CAD)',0],['rdsp','Annual RDSP plan (CAD)',0],['rrsp','Annual RRSP plan (CAD)',1040],['tfsa','Annual TFSA plan (CAD)',0],['fhsa','Annual FHSA plan (CAD)',0]],help:'Each annual amount is divided by 52. This does not determine eligibility, contribution room, grants, tax savings, or an optimal allocation. Defaults are examples, not recommendations.'},
 giving:{fields:[['amount','Planned contribution per period (CAD)',1],['frequency','Frequency','daily','frequency']],help:'Estimate only: 365 daily, 52 weekly, or 12 monthly contributions. No donation tax credit or financial return is calculated.'}
};
function calculate(kind, values) {
 const spec=specs[kind], nums={};
 const formatMoney = kind === 'weekly' ? cadMoney : money;
 for (const [key,label,,type] of spec.fields) {
  if (type==='frequency') { if (!['daily','weekly','monthly'].includes(values[key])) throw Error('Choose a supported contribution frequency.'); nums[key]=values[key]; continue; }
  const raw=String(values[key] ?? '').trim(); const value=Number(raw);
  if (raw==='' || !Number.isFinite(value) || value<0 || value>1e9) throw Error(`Enter a valid non-negative number for “${worksheetLabel(kind,label)}” (up to 1 billion).`);
  nums[key]=value;
 }
 const n=nums, mult={daily:365,weekly:52,monthly:12};
 let items=[], explanation='';
 switch(kind) {
 case 'cashflow': {const surplus=n.income-n.expenses; items=[['Monthly cash-flow surplus',formatMoney(surplus)],['Annualized at this pace',formatMoney(surplus*12)]]; explanation=surplus>0?'You have a surplus in this example. Decide how to direct it while keeping essential needs covered.':surplus<0?'Cash outflows exceed income in this example. Look for practical income, spending, or support changes.':'This example breaks even. A buffer or savings goal will need additional room.'; break;}
 case 'annualize': {const f=mult[n.frequency]; items=[['Current yearly cost',formatMoney(n.current*f)],['Replacement yearly cost',formatMoney(n.replacement*f)],['Potential yearly difference',formatMoney((n.current-n.replacement)*f)]]; explanation=n.current>=n.replacement?'The difference assumes you consistently substitute the cheaper habit at the selected frequency.':'The replacement costs more at this frequency. Consider whether its extra value is worth the difference.'; break;}
 case 'cost': {if(n.deductions>=100)throw Error('Estimated deductions must be less than 100%.'); if(n.wage<=0)throw Error('Gross hourly earnings must be greater than zero.'); const gross=n.price/(1-n.deductions/100); items=[['Estimated gross earnings needed',formatMoney(gross)],['Working time at this wage',`${(gross/n.wage).toLocaleString('en-CA',{maximumFractionDigits:1})} hours`]]; explanation='This simplified estimate helps you compare a purchase with working time. It is not a tax calculation.'; break;}
 case 'emergency': {if(n.months<=0||n.months>120)throw Error('Choose a planning duration greater than zero and up to 120 months.'); const target=n.expenses*n.months; items=[['Illustrative reserve target',formatMoney(target)],['Gap above current savings',formatMoney(Math.max(0,target-n.cash))],['Current savings runway',n.expenses?`${(n.cash/n.expenses).toLocaleString('en-CA',{maximumFractionDigits:1})} months`:'No monthly essentials entered']]; explanation='This estimate covers the monthly expenses and duration entered. Consider annual renewals and unexpected one-time costs separately. Prepaid bills, credit limits and unconfirmed help are not accessible savings, and this calculation does not determine the right reserve for your household.'; break;}
 case 'savings': {const cuts=n.leaks+n.bills+n.habits; if(cuts>n.expenses)throw Error('Expense reductions cannot exceed your current expenses. Check for duplicated savings.'); const before=n.income-n.expenses, after=n.income+n.benefits-(n.expenses-cuts); items=[['Estimated new monthly expenses',formatMoney(n.expenses-cuts)],['Monthly surplus before',formatMoney(before)],['Monthly surplus after',formatMoney(after)],['Annualized improvement',formatMoney((after-before)*12)]]; explanation='Benefits increase income; the other categories reduce expenses. Confirm estimates against actual statements and program eligibility.'; break;}
 case 'weekly': {const total=Object.values(n).reduce((sum,value)=>sum+value,0); items=[['Planned annual total',formatMoney(total)],['Total per weekly deposit',formatMoney(total/52)],...Object.entries(n).map(([key,value])=>[`${key.toUpperCase()} per week`,formatMoney(value/52)])]; explanation='Figures are rounded for display; reconcile the final deposit with your annual target and verified room. Employer or government contributions are not included.'; break;}
 case 'giving': items=[['Planned annual contribution',formatMoney(n.amount*mult[n.frequency])],['Average monthly amount',formatMoney(n.amount*mult[n.frequency]/12)]]; explanation='Choose a level that leaves essential obligations and your resilience plan supported.'; break;
 }
 return {items,explanation};
}
function resultHTML(result) { return `<strong>Your calculation</strong><div class="result-grid">${result.items.map(([label,value])=>`<div class="result-item"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join('')}</div><p style="margin:0">${esc(result.explanation)}</p>`; }
function workbook(mods) {
 const T=value=>window.LFM?.t(value)??String(value), user=value=>({user:value});
 let lines=['LET’S FIX MONEY — MY COURSE WORKBOOK','Based on the book by Abdullah Mohiuddin','Educational scenario only, not individualized financial, investment, tax, legal, credit or mortgage advice. Outputs depend on the information and assumptions entered; they do not establish suitability, eligibility or guaranteed results. Verify current rules and account terms and obtain qualified advice for decisions. Keep this file private. Terms: https://www.letsfixmoney.com/terms.html · Privacy: https://www.letsfixmoney.com/privacy.html',''];
 for (const m of mods) {
  const n=getNotes(m.id); lines.push(m.title, m.bookReference, '');
  m.activities.forEach((a,i)=>{
   lines.push(a.title,`(${a.origin})`);
   if(a.type==='reflection')a.prompts.forEach((p,j)=>lines.push(refKeys.has(p)?copy(refKeys.get(p)):p,n.fields[`a${i}-r${j}`]?user(n.fields[`a${i}-r${j}`]):'[Not answered]'));
   if(a.type==='checklist')a.items.forEach((item,j)=>lines.push(`${n.fields[`a${i}-tick${j}`]==='yes'?'[x]':'[ ]'} ${item}`));
   if(a.type==='tool')lines.push(gameLink(a)?copy('optionalGame'):a.prompt, a.href);
   if(a.type==='quiz') {const q=n.quizzes[i];lines.push(a.prompt,`My answer: ${Number.isInteger(q?.selected)?a.options[q.selected]||'[Not answered]':'[Not answered]'}`,q?.checked?`Feedback: ${a.feedback}`:'[Not checked]');}
   if(a.type==='calculator') {
    const vals={}; specs[a.kind].fields.forEach(([key,label,def])=>{vals[key]=n.fields[`a${i}-c-${key}`]??String(def);lines.push(`${worksheetLabel(a.kind,label)}: ${vals[key]}`);});
    lines.push(worksheetCurrencyNote(a.kind),'Any unchanged values above are editable examples.');
    if(n.fields[`a${i}-calculated`])try {const r=calculate(a.kind,vals);r.items.forEach(([label,value])=>lines.push(`${label}: ${value}`));lines.push(r.explanation);}catch(e){lines.push(`Calculation needs review: ${e.message}`);}
   }
   lines.push('');
  });
  if(Object.keys(n.experiments).length){lines.push('VISUAL EXPERIMENT SETTINGS (fictional teaching examples, not personal results)');for(const [key,value] of Object.entries(n.experiments)){const slideIndex=Number(key.replace('lab-',''));lines.push(m.slides[slideIndex]?.title||key,JSON.stringify(value));}lines.push('');}
  if(n.fields['legacy-reflection'])lines.push('Reflection retained from the earlier course:',user(n.fields['legacy-reflection']),'');
  lines.push('MY NEXT ACTION',n.fields.action?user(n.fields.action):'[Not entered]','Review date',n.fields['review-date']||'[Not entered]',read(`pf-course-module-${m.id}`)==='complete'?copy('retained'):'','','—'.repeat(48),'');
 }
 return lines.map(line=>typeof line==='object'?line.user:T(line)).join('\n');
}
function download(mods) {
 const blob=new Blob([workbook(mods)],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=mods.length===1?`lets-fix-money-notes-${mods[0].id}-workbook.txt`:'lets-fix-money-reference-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Workbook downloaded. Keep it somewhere private.');
}
// Vary the order in which choices appear without changing the original
// option indices, which are part of every saved answer and export.
function quizOptions(index, activity) {
 const order = activity.options.map((_,i)=>i);
 const offset = index % order.length;
 return [...order.slice(offset), ...order.slice(0,offset)];
}
function answerFeedback(id,i,a,q) {
 if (!q.checked) return '';
 const correct=q.selected===a.answer;
 const key=`${id}-${i}-${q.selected}`;
 const hint=!correct && labels[key]?label(key):esc(a.feedback);
 return `<strong>${correct?'You’ve got it.':'Revisit the reasoning.'}</strong> ${hint}`;
}
function modulePlayer(id) {
 const m=courses.find(c=>c.id===id);if(!m)return;
 document.title=`${m.title} · Let’s Fix Money`;
 const notes=getNotes(id);
 let pos=0;
 const save=()=>write(`pf-course-workbook-v2-m${id}`,JSON.stringify(notes));
 function fromHash() {
  if(location.hash==='#activities')return m.slides.length;
  const match=location.hash.match(/^#slide-(\d+)$/);
  const candidate=match?Number(match[1])-1:Number(read(`pf-course-position-m${id}`,0));
  return Number.isInteger(candidate)&&candidate>=0&&candidate<=m.slides.length?candidate:0;
 }
 pos=fromHash();
 // The author's stories link back to the relevant decisions, including
 // education, home ownership, growth and the learner's own final plan.
 function backLink() {
  let chapter = Math.max(1, id-1);
  if (id === 9) {
   if (pos >= 11) return `<a href="index.html#plan">${label('plan')}</a>`;
   chapter = pos === 1 ? 6 : pos >= 3 && pos <= 9 ? 4 : pos === 10 ? 5 : 1;
  }
  return `<a href="index.html#chapter-${chapter}">${label('back')}</a>`;
 }
 $('#course-player').innerHTML=`<div class="wrap">
   <div class="course-top"><div>
     <div class="breadcrumbs"><a href="index.html">${label('course')}</a> / ${label('readings')}</div>
     <p class="course-title">${esc(m.title)}</p></div>
     <button class="btn light small menu-toggle" aria-controls="lesson-sidebar" aria-expanded="false">Lesson contents <span aria-hidden="true">☰</span></button>
   </div>
   <div class="player-layout">
     <aside class="sidebar" id="lesson-sidebar" aria-label="Lesson contents">
       <div class="eyebrow">${label('topics')}</div>
       <nav class="toc" aria-label="Lessons">
        ${m.slides.map((s,i)=>`<button type="button" data-slide="${i}"><span>${esc(s.title)}</span></button>`).join('')}
        <button type="button" data-slide="${m.slides.length}">${label('workbook')}</button>
       </nav>
       <div class="sidebar-foot">${esc(m.bookReference)}<br><a href="index.html#plan">${label('plan')}</a></div>
     </aside>
     <div class="stage">
       <div class="stage-progress" style="justify-content:space-between;flex-wrap:wrap">
         <strong id="back-to-course"></strong>
         <button class="btn light small" id="go-workshop">${label('notes')}</button>
       </div>
       <div id="slide-stage"></div>
       <div class="player-controls"><button class="btn light" id="previous">← Previous</button>
         <button class="btn primary" id="next"></button>
       </div>
       <p class="storage-note">Your place and notes ${storageWorks?'are saved automatically in this browser':'are available for this session only'}. Download your workbook to keep a copy.</p>
     </div>
   </div><div class="print-content" id="print-content"></div></div>`;
 const stage=$('#slide-stage');
 function fieldMarkup(key,label,value,type='textarea') {
  const fieldId=`m${id}-${key}`;
  return `<label class="field" for="${esc(fieldId)}"><span class="field-label">${topicText(label)}</span>${type==='textarea'?`<textarea id="${esc(fieldId)}" data-note="${esc(key)}" placeholder="Your notes…">${esc(value||'')}</textarea>`:`<input type="date" id="${esc(fieldId)}" data-note="${esc(key)}" value="${esc(value||'')}">`}</label>`;
 }
 function activityHTML(a,i) {
  const prefix=`a${i}`;
  let body='';
  if(a.type==='reflection')body=a.prompts.map((p,j)=>fieldMarkup(`${prefix}-r${j}`,p,notes.fields[`${prefix}-r${j}`])).join('')+(a.tip?`<div class="tip">${esc(a.tip)}</div>`:'');
  if(a.type==='checklist')body=`<p>${esc(a.prompt)}</p><div class="action-checklist">${a.items.map((item,j)=>`<label class="quiz-choice"><input type="checkbox" data-tick="${prefix}-tick${j}" ${notes.fields[`${prefix}-tick${j}`]==='yes'?'checked':''}><span>${esc(item)}</span></label>`).join('')}</div>`;
  if(a.type==='tool')body=`<p>${gameLink(a)?label('optionalGame'):esc(a.prompt)}</p><a class="btn primary" href="${esc(a.href)}" target="_blank" rel="noopener">${esc(a.label)} <span aria-hidden="true">→</span><span class="sr-only"> (opens in a new tab)</span></a><p class="calc-help">Keep this workbook open; return here to record what you learned.</p>`;
  if(a.type==='quiz') {
   const q=notes.quizzes[i]||{};
   body=`<p>${esc(a.prompt)}</p><fieldset class="quiz-options"><legend>Choose the best answer</legend>${quizOptions(i,a).map(j=>`<label class="quiz-choice"><input type="radio" name="quiz-${i}" value="${j}" data-quiz="${i}" ${q.selected===j?'checked':''}><span>${esc(a.options[j])}</span></label>`).join('')}</fieldset><button class="btn primary" type="button" data-check="${i}">Check my answer</button><div class="feedback ${q.checked&&q.selected!==a.answer?'retry':''}" id="feedback-${i}" role="status">${answerFeedback(id,i,a,q)}</div>`;
  }
  if(a.type==='calculator') {
   const spec=specs[a.kind];
   body=`<p>${esc(a.prompt)}</p><p class="calc-help" data-currency-note="${esc(a.kind)}">${esc(worksheetCurrencyNote(a.kind))}</p><form data-calculator="${i}" novalidate><div class="calculator-grid">${spec.fields.map(([key,label,def,type])=>{
    const val=notes.fields[`${prefix}-c-${key}`]??String(def), fieldId=`m${id}-${prefix}-${key}`;
    return `<label class="field" for="${fieldId}"><span class="field-label" data-worksheet-currency-label="${esc(label)}" data-calculator-kind="${esc(a.kind)}">${esc(worksheetLabel(a.kind,label))}</span>${type==='frequency'?`<select id="${fieldId}" name="${key}" data-note="${prefix}-c-${key}">${['daily','weekly','monthly'].map(v=>`<option value="${v}" ${val===v?'selected':''}>${v[0].toUpperCase()+v.slice(1)}</option>`).join('')}</select>`:`<input id="${fieldId}" name="${key}" type="number" inputmode="decimal" min="0" max="1000000000" step="any" value="${esc(val)}" data-note="${prefix}-c-${key}">`}</label>`;
   }).join('')}</div><button class="btn primary" type="submit">Calculate & compare</button><p class="calc-help">${esc(spec.help)}</p><div class="feedback" id="result-${i}" role="status"></div></form>`;
  }
  return `<section class="activity-card" aria-labelledby="activity-title-${i}"><div><span class="activity-number">${String(i+1).padStart(2,'0')}</span><span class="origin">${esc(a.origin)}</span></div><h2 id="activity-title-${i}">${esc(a.title)}</h2>${body}</section>`;
 }
 function bindActivities() {
  stage.querySelectorAll('[data-note]').forEach(el=>{
   el.addEventListener('input',()=>{
    notes.fields[el.dataset.note]=el.value;save();
    const form=el.closest('[data-calculator]'); if(form){const idx=form.dataset.calculator;delete notes.fields[`a${idx}-calculated`];save();const result=$(`#result-${idx}`);result.innerHTML='';result.className='feedback';}
   });
  });
  stage.querySelectorAll('[data-quiz]').forEach(el=>el.addEventListener('change',()=>{
   notes.quizzes[el.dataset.quiz]={selected:Number(el.value),checked:false};save();const feedback=$(`#feedback-${el.dataset.quiz}`);feedback.innerHTML='';feedback.className='feedback';
  }));
  stage.querySelectorAll('[data-tick]').forEach(el=>el.addEventListener('change',()=>{notes.fields[el.dataset.tick]=el.checked?'yes':'no';save();}));
  stage.querySelectorAll('[data-check]').forEach(el=>el.addEventListener('click',()=>{
   const idx=Number(el.dataset.check),a=m.activities[idx],q=notes.quizzes[idx],feedback=$(`#feedback-${idx}`);
   if(!q||!Number.isInteger(q.selected)){feedback.className='feedback error';feedback.textContent='Choose an answer before checking.';return;}
   q.checked=true;save();feedback.className=`feedback ${q.selected===a.answer?'':'retry'}`;feedback.innerHTML=answerFeedback(id,idx,a,q);
  }));
  stage.querySelectorAll('[data-calculator]').forEach(form=>{
   const idx=Number(form.dataset.calculator), a=m.activities[idx];
   function run(persist=true) {
    const result=$(`#result-${idx}`), values=Object.fromEntries(new FormData(form));
    try {const calculated=calculate(a.kind,values);result.className='feedback';result.innerHTML=resultHTML(calculated);if(persist){for(const [key,value]of Object.entries(values))notes.fields[`a${idx}-c-${key}`]=value;notes.fields[`a${idx}-calculated`]='yes';save();}}
    catch(e){result.className='feedback error';result.textContent=e.message;if(persist){delete notes.fields[`a${idx}-calculated`];save();}}
   }
   form.addEventListener('submit',e=>{e.preventDefault();run();});
   form.addEventListener('worksheetcurrencychange',()=>{if(notes.fields[`a${idx}-calculated`])run(false);});
   if(notes.fields[`a${idx}-calculated`])run();
  });
 }
 function lead(index) {
  const text = learning[id]?.lead?.[index];
  return text ? `<p class="lesson-goal">${esc(text)}</p>` : '';
 }
 function workshop() {
  stage.innerHTML=`<div class="workshop-header">
   <h1 tabindex="-1" id="current-heading">${label('workbook')}</h1>
   <p>${label('workbookHelp')}</p>
   ${read(`pf-course-module-${id}`)==='complete'?`<p>✓ ${label('retained')}</p>`:''}
  </div>
  <div class="workshop-tools">
   <button class="btn light" id="download-module">Download my notes ↓</button>
   <button class="btn light" id="download-all">${label('download')} ↓</button>
   <button class="btn light" id="print-module">Print lesson & workbook</button>
  </div>${m.activities.map(activityHTML).join('')}${notes.fields['legacy-reflection']?`<section class="activity-card"><span class="origin">Retained from your earlier course</span><h2>Previous reflection</h2>${fieldMarkup('legacy-reflection','Your earlier notes',notes.fields['legacy-reflection'])}</section>`:''}<section class="activity-card completion-card"><span class="origin">${m.activities.length+1} · Your next action</span><h2>One useful step is enough to begin.</h2><p>${esc(m.action)}</p>${fieldMarkup('action','What will you do, and how will you know it helped?',notes.fields.action)}${fieldMarkup('review-date','When will you review it?',notes.fields['review-date'],'date')}<div class="actions">${backLink()} · <a href="index.html">${label('course')}</a></div></section>${m.resources.length?`<section class="activity-card"><span class="origin">Keep learning</span><h2>Check the current official information</h2><p>These links help you investigate rules and eligibility. The course does not verify your individual entitlements.</p><ul class="resource-list">${m.resources.map(r=>`<li><a href="${esc(r.href)}" target="_blank" rel="noopener">${esc(r.label)} →<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}</ul></section>`:''}`;
  bindActivities();
  $('#download-all').addEventListener('click',()=>download(courses));
  $('#download-module').addEventListener('click',()=>download([m]));
  $('#print-module').addEventListener('click',()=>{
   $('#print-content').innerHTML=`<h1>${esc(m.title)}</h1><p>Let’s Fix Money · Abdullah Mohiuddin</p>${m.slides.map((s,i)=>`<section><p class="slide-source">${esc(s.bookReference)}</p><h2>${esc(s.title)}</h2>${lead(i)}<p>${esc(s.body)}</p><ul>${s.points.map(p=>`<li>${topicText(p)}</li>`).join('')}</ul>${visual(s.visual)}${s.note?`<p>${esc(s.note)}</p>`:''}</section>`).join('')}<section><h2>My activity workbook</h2><div class="print-answer">${esc(workbook([m]))}</div></section>`;
   window.print();
  });
 }
 function render(focus=false) {
  write(`pf-course-position-m${id}`,pos);
  $('.toc').querySelectorAll('button').forEach(button=>{if(Number(button.dataset.slide)===pos)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');});
  $('#back-to-course').innerHTML=backLink();
  $('#previous').disabled=pos===0;
  $('#next').hidden=pos===m.slides.length;
  $('#next').innerHTML=pos===m.slides.length-1?label('workbook'):label('next');
  $('#go-workshop').hidden=pos===m.slides.length;
  if(pos===m.slides.length)workshop();else{
   const s=m.slides[pos];
   const l=learning[id]||{}, linked=l.activities?.[pos]||[], lab=l.labs?.[pos]||'concept';
   stage.innerHTML=`<article class="slide learning-slide">
     <div class="lesson-intro">
       <h1 tabindex="-1" id="current-heading">${esc(s.title)}</h1>
       ${lead(pos)}
       <p class="slide-body">${esc(s.body)}</p>
     </div>
     <details class="lesson-details" open>
       <summary>Why it works · Key points and limits</summary>
       <ul class="slide-points">${s.points.map(p=>`<li>${topicText(p)}</li>`).join('')}</ul>
       ${s.note?`<p class="slide-note">${esc(s.note)}</p>`:''}
       <details class="source-details"><summary>Optional book connection</summary><p>${esc(s.bookReference)}</p></details>
     </details>
     <div id="lesson-video-slot" hidden></div>
     <div class="lesson-experiment" id="lesson-lab"></div>
     ${linked.length?`<details class="lesson-practice" open>
       <summary><span>Apply this lesson<small>${linked.length} ${linked.length===1?'activity':'activities'} · Answers save into your workbook</small></span></summary>
       ${linked.map(i=>activityHTML(m.activities[i],i)).join('')}
     </details>`:''}
     ${l.case?`<details class="case-thread"><summary>A practical example</summary><p>${esc(l.case)}</p></details>`:''}
     <div class="slide-bottom">${backLink()} <a href="index.html">${label('course')}</a></div>
   </article>`;
   // Present static concepts once with the original diagram. A point-by-point
   // stepper would merely repeat the text and imply an experiment.
   if(window.CourseLab && lab!=='concept')window.CourseLab.mount($('#lesson-lab'),lab,{topic:id,slide:pos,slideData:s,read:key=>notes.experiments[key],write:(key,value)=>{notes.experiments[key]=value;save();}});
   else $('#lesson-lab').innerHTML=visual(s.visual);
   window.CourseVideos?.mount($('#lesson-video-slot'),id,pos+1);
   bindActivities();
  }
  if(focus){$('#current-heading').focus({preventScroll:true});$('.stage').scrollIntoView({behavior:'auto',block:'start'});}
 }
 function go(next,focus=true) {
  pos=Math.max(0,Math.min(next,m.slides.length));history.replaceState(null,'',pos===m.slides.length?'#activities':`#slide-${pos+1}`);
  $('#lesson-sidebar').classList.remove('is-open');$('.menu-toggle').setAttribute('aria-expanded','false');render(focus);
 }
 $('.toc').addEventListener('click',e=>{const button=e.target.closest('[data-slide]');if(button)go(Number(button.dataset.slide));});
 $('#previous').addEventListener('click',()=>go(pos-1));$('#next').addEventListener('click',()=>go(pos+1));$('#go-workshop').addEventListener('click',()=>go(m.slides.length));
 $('.menu-toggle').addEventListener('click',()=>{const open=$('#lesson-sidebar').classList.toggle('is-open');$('.menu-toggle').setAttribute('aria-expanded',String(open));});
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('input,textarea,select,button,summary,[contenteditable=true]'))return;
  if(e.key==='ArrowRight'&&pos<m.slides.length){e.preventDefault();go(pos+1);}if(e.key==='ArrowLeft'&&pos>0){e.preventDefault();go(pos-1);}
 });
 window.addEventListener('sitecurrencychange',()=>{
  stage.querySelectorAll('[data-worksheet-currency-label]').forEach(el=>{el.textContent=worksheetLabel(el.dataset.calculatorKind,el.dataset.worksheetCurrencyLabel);});
  stage.querySelectorAll('[data-currency-note]').forEach(el=>{el.textContent=worksheetCurrencyNote(el.dataset.currencyNote);});
  stage.querySelectorAll('[data-calculator]').forEach(form=>form.dispatchEvent(new Event('worksheetcurrencychange')));
 });
 window.addEventListener('hashchange',()=>{pos=fromHash();render(true);});render();
}
if($('#course-player'))modulePlayer(Number(document.body.dataset.module));
})();

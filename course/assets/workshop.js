// Markaz ul Islam workshop, December 2026. All examples use fictional CAD
// amounts. Keep the controls independent of scored work and saved answers.
(function (root) {
  'use strict';
  // [minimum, maximum, increment, starting value] in whole dollars or months.
  const ranges = [
    [[20,300,20,120]], [[0,12,1,12]], [[0,900,25,450]],
    [[0,200,10,0],[0,100,5,30]], [[0,500,25,100]], [[8,25,1,10]], [[0,40,5,10]]
  ];
  function calculate(n, [x,y]) {
    switch (n) {
      case 1: return [x/20,x/20*25];
      case 2: return [37*x,450-37*x];
      case 3: return [Math.max(0,x-444),Math.max(0,444-x)];
      case 4: return [500+x-400-y,(500+x-400-y)*12];
      case 5: return [x/5,x+x/5];
      case 6: return [x-8,x-17];
      case 7: return [12*x];
    }
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports={calculate,ranges};
    return;
  }
  const values=ranges.map(group=>group.map(row=>row[3]));
  const opened=new Set();
  root.CourseWorkshop=function(host,n,ur,lesson) {
    if(!host || !lesson)return;
    const [title,intro,labels,prompt,answer]=lesson;
    const inputs=values[n-1];
    const money=x=>'$'+x.toLocaleString('en-CA');
    const a=x=>'<bdi dir="ltr">'+money(x)+'</bdi>';
    const t=(en,u)=>ur?u:en;
    // Only authored copy and bounded slider values enter this markup.
    const prose=s=>ur?s.replace(/\$[0-9,]+(?:\.\d+)?|\d+%?/g,'<bdi dir="ltr">$&</bdi>'):s;
    host.innerHTML='<span class="mc-eyebrow">'+t('Workshop exercise','ورکشاپ کی مشق')+'</span>'+
      '<h2>'+prose(title)+'</h2><p>'+prose(intro)+'</p>'+
      ranges[n-1].map(([min,max,step],i)=>'<label>'+labels[i]+
        ' <strong dir="ltr"></strong><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+inputs[i]+'"></label>').join('')+
      (n===4?'<div class="ws-level" aria-hidden="true"><div></div></div>':'')+
      '<output aria-live="polite"></output><details><summary>'+prose(prompt)+'</summary><p>'+prose(answer)+'</p></details>'+
      (n===5?'<a href="https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html">'+t('Check the grant rules on Canada.ca','گرانٹ کی شرائط Canada.ca پر دیکھیں')+'</a>':'');
    const detail=host.querySelector('details');
    detail.open=opened.has(n);
    detail.ontoggle=()=>detail.open?opened.add(n):opened.delete(n);
    const controls=[...host.querySelectorAll('input')];
    function refresh() {
      controls.forEach((control,i)=>{
        const value=n===2?String(inputs[i]):money(inputs[i]);
        control.previousElementSibling.textContent=value;
        control.setAttribute('aria-valuetext',value);
      });
      const [x,y]=calculate(n,inputs);
      let line;
      switch(n) {
        case 1: line=t(x+' hours of work. You earn '+a(y)+' before deductions.',x+' گھنٹے کام کرنا ہوگا۔ کٹوتیوں سے پہلے آپ کی کمائی '+a(y)+' ہوگی۔');break;
        case 2: line=t('Saved so far: '+a(x)+'. A '+a(450)+' repair would still need '+a(y)+'.','اب تک بچت '+a(x)+' ہے۔ '+a(450)+' کی مرمت کے لیے مزید '+a(y)+' درکار ہیں۔');break;
        case 3: line=x?t('You still need '+a(x)+' before payday.','تنخواہ سے پہلے مزید '+a(x)+' درکار ہیں۔'):t('After the repair you have '+a(y)+' left.','مرمت کے بعد '+a(y)+' بچیں گے۔');break;
        case 4:
          host.querySelector('.ws-level div').style.height=(y/3600*100)+'%';
          line=t('You keep '+a(x)+' a month. After a year the bucket holds '+a(y)+'.','ہر ماہ '+a(x)+' بچتے ہیں۔ ایک سال بعد بالٹی میں '+a(y)+' ہوں گے۔');break;
        case 5: line=t('Basic grant: '+a(x)+'. Total in the RESP: '+a(y)+' before investment gains or losses.','بنیادی گرانٹ '+a(x)+' ہے۔ سرمایہ کاری کے نفع یا نقصان سے پہلے کل رقم '+a(y)+' ہے۔');break;
        case 6: line=t('The small bag leaves '+a(x)+'. ','چھوٹا تھیلا خرید کر '+a(x)+' بچیں گے۔ ')+(y<0?t('The large bag is '+a(-y)+' over budget.','بڑے تھیلے کے لیے '+a(-y)+' کم ہیں۔'):t('The large bag leaves '+a(y)+'.','بڑا تھیلا خرید کر '+a(y)+' بچیں گے۔'));break;
        case 7: line=x?t('Over 12 months you would give '+a(x)+'.','بارہ ماہ میں آپ '+a(x)+' دیں گے۔'):t('You could offer time instead. Ask when the food bank needs volunteers.','آپ وقت بھی دے سکتے ہیں۔ فوڈ بینک سے پوچھیں کہ رضاکار کب درکار ہیں۔');break;
      }
      host.querySelector('output').innerHTML=line;
    }
    controls.forEach((control,i)=>control.oninput=()=>{inputs[i]=control.valueAsNumber;refresh();});
    refresh();
  };
})(typeof window==='undefined'?{}:window);

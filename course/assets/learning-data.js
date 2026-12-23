/* Original teaching examples. Fictional CAD amounts, not offers or personal advice. */
// A lead explains the principle when the original reading opens with a story or figures.
// Leads, labs and activities use the same zero-based slide positions.
window.COURSE_LEARNING = {
  1: {outcome:'Separate what you can choose from what you cannot control.', deliverable:'A decision you would change', case:'A bus route closes. You cannot keep the route open, but you might compare the cost and travel time of a transfer, a carpool or a different shift.', anchor:'You cannot choose every event. You can prepare your response.', lead:{
    0:'A choice can shape the outcome even when you have no control over the event.',
    1:'Judge a decision by the options you had when you made it.',
    2:'The way you pay for training affects how much you owe when you start earning.',
    3:'Compare the cash you need today with the payments you can manage later.',
    5:'A long-term commitment needs room in the budget for everyday care as well as future costs.',
    6:'When comparing homes, count both the upfront payment and the bills that follow.',
    7:'One habit can help in one situation and become expensive in another.'
  }, labs:{0:'choices',7:'choices'}, activities:{1:[3],6:[2],7:[1],8:[0,4]}},
  2: {outcome:'See the cost of a decision before committing to it.', deliverable:'Your cash-flow direction and one better sequence', case:'Take-home pay is CAD 3,600 and payments total CAD 3,800. The monthly gap is CAD 200. With no other changes, CAD 600 in savings covers that gap for three months. What happens in month four?', anchor:'Change the order. Change what follows.', lead:{
    0:'The same effort can go further when you put saving before spending.',
    1:'While something still works, you can start putting money aside for its replacement.',
    6:'Subtract the month’s payments from take-home pay. A positive balance gives you room to save. A negative one shows a gap to cover.'
  }, labs:{0:'horse',1:'horse',2:'annual',3:'mortgage',4:'cashflow',5:'cost',6:'cashflow',7:'balances',8:'cashflow'}, activities:{1:[2],4:[4],5:[3,5],6:[0,1]}},
  3: {outcome:'Use all four saving pillars to create repeatable breathing room.', deliverable:'A four-pillar saving plan', case:'A bill falls by CAD 15 a month and the provider refunds CAD 30 once. The first bill drops by CAD 45. Only CAD 15 carries into the next month.', anchor:'Savings create room for the next saving.', lead:{
    0:'A recurring expense takes a share of every paycheque. Check where that money goes before setting a savings target.',
    3:'A charge can keep appearing long after you stop using a service. Check what you still pay for.',
    5:'A bill depends on how much you use and what you pay per unit.',
    6:'Compare the full cost of options that meet the same need.',
    7:'Transport has to fit your routine as well as your budget.',
    9:'An available benefit only helps if you qualify and know how to claim it.',
    11:'When money reaches you and how much you keep over the year are separate questions.'
  }, labs:{0:'savings',1:'savings',2:'audit',3:'audit',5:'annual',9:'savings',14:'savings',15:'annual'}, activities:{0:[0],1:[7],2:[3],4:[4],9:[2],12:[8],14:[5],15:[1,6]}},
  4: {outcome:'Build a system for a disruption, with cash and timing kept clear.', deliverable:'A reserve estimate and first-month response', case:'Essential payments total CAD 2,200 this month. With CAD 1,050 available and no income, the gap is CAD 1,150. Which bill comes due first?', anchor:'Fewer bills help. Accessible cash still matters.', lead:{
    2:'Paying early can reduce a future bill while leaving less cash for an emergency today.',
    4:'Emergency savings help when you can reach the money before the bill is due.',
    6:'A later due date buys time. You still need a way to cover the payment.'
  }, labs:{0:'resilience',1:'resilience',2:'annual',3:'resilience',4:'resilience',8:'resilience'}, activities:{1:[1],3:[2],4:[0],6:[6],7:[4],8:[3,5]}},
  5: {outcome:'Protect progress while making room for things you value.', deliverable:'A purchase check and pay-rise plan', case:'A raise adds CAD 300 to monthly take-home pay. A new monthly expense of CAD 125 leaves CAD 175 for other goals. That adds up to CAD 2,100 over a year if both amounts stay the same.', anchor:'A pay rise only helps your goals if some of it stays.', lead:{
    2:'Check a claim independently before letting a familiar face influence your decision.',
    3:'Your savings rate is the share of your income you keep. If income rises, the same share can mean more dollars.',
    6:'A home can build wealth while leaving very little cash available to pay a bill.',
    7:'A purchase can bring in money and create costs at the same time. Measure both.',
    9:'Compare what a decision gives you with what it costs now and later.'
  }, labs:{0:'raise',2:'scam',3:'raise',6:'mortgage',7:'purchase',8:'purchase',9:'purchase'}, activities:{2:[2],3:[3],7:[0,4],9:[1]}},
  6: {outcome:'Build an affordable contribution plan and distinguish support from returns.', deliverable:'An annual plan with checks before contributions', case:'A goal of CAD 1,040 over 52 weeks takes CAD 20 a week. If only CAD 15 a week fits after bills and emergency savings, a full year of deposits adds up to CAD 780 before any gains or losses.', anchor:'Know what you contribute, what is added, and what can fluctuate.', lead:{
    0:'Start with the goal and the money you can set aside after meeting your commitments.',
    3:'A grant adds money to the account. Gains or losses depend on what happens to the investments.',
    4:'The amount added to a deposit depends on the rules that apply to the person receiving the support.',
    6:'Working backwards from a deadline gives you time to check the rules and budget for each deposit.',
    7:'A match is money an employer adds when you meet the terms of a savings plan.',
    8:'When several goals compete for the same money, compare their deadlines and what you can afford.',
    9:'Divide a yearly goal by the number of deposits you plan to make. Check each deposit against that week’s bills.',
    11:'When planning for education, ask when you will need the money and where it will come from.',
    12:'A long-term savings plan has to work when money goes in and when it comes out.',
    13:'Before making a deposit, check who can claim a deduction and who may owe tax when money comes out.',
    15:'Check whether opening an account starts a deadline or changes how much you can contribute.'
  }, labs:{0:'schedule',2:'growth',3:'growth',4:'growth',7:'growth',8:'schedule',9:'schedule',10:'growth'}, activities:{2:[3],8:[2],9:[1],11:[0],14:[4],16:[5,6,7]}},
  7: {outcome:'Plan support at the time it can help, without weakening your own footing.', deliverable:'A family-support timeline', case:'A student asks for help finding funding. Check the deadline and requirements for one scholarship together. Then ask the student to find a second one and explain how to apply.', anchor:'Transfer capability throughout life.', lead:{
    4:'Show someone how to find funding and they can use that skill again.'
  }, labs:{0:'transfer',1:'transfer',3:'transfer',4:'transfer',5:'transfer',7:'transfer',8:'transfer'}, activities:{1:[0,2],3:[1],4:[4],6:[3]}},
  8: {outcome:'Choose a sustainable way to contribute that fits your resources.', deliverable:'A 30-day giving experiment', case:'A food bank needs help sorting donations. You can spare one hour this month. Ask which shift needs help most, then check whether an hour was useful before offering again.', anchor:'Money is one way to give. It is not the only way.', lead:{
    1:'A small gift repeated often needs a place in the budget.'
  }, labs:{0:'giving',1:'giving',2:'giving',5:'giving',8:'giving',10:'giving'}, activities:{1:[0],2:[1],3:[2],8:[3],10:[4]}},
  9: {outcome:'Turn the whole framework into three steps that fit your circumstances.', deliverable:'Your next three actions and review date', case:'A useful question from the book is how to check whether a change worked. After cancelling a service, compare the next two bills with the old one. Did the charge disappear both times?', anchor:'Borrow the questions. Build your own path.', lead:{
    1:'For each way to pay for training, ask how much you will owe when it ends.',
    2:'A higher salary can come with higher rent and a longer commute.',
    3:'A financing agreement has to fit both your values and your ability to make payments.',
    4:'Check what you can still pay for after making a down payment.',
    6:'Compare the cost of living in each home and the full amount of cash each one requires.',
    10:'A plan that works for someone else can be a starting point for your own questions.'
  }, labs:{0:'journey',5:'mortgage',6:'mortgage',9:'balances',11:'journey'}, activities:{6:[1],8:[0],9:[2],11:[3,4]}}
};

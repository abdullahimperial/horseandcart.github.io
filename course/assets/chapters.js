// One fictional family across seven chapters. Each case also works on its own.
// The first question invites a prediction. The second asks for a decision with new facts.
window.MoneyChapters = [
  {
    name: 'Understand', title: 'Where did the month go?',
    goal: 'Find the monthly gap and decide what can wait.',
    principle: 'Start with one month. Take what you bring home after deductions and subtract what you pay out. If the answer is below zero, that’s the gap to work on first.',
    case: 'The Noors’ old car still gets them to work. Can they start saving for the next one? They have $600 in the bank, take home $3,600 a month and pay out $3,800.',
    predict: 'They cut a bill by $100 a month. What happens next month if everything else stays the same?',
    picks: ['$100 left over', 'They break even', '$100 still missing'], key: 2,
    feedback: [
      'The cut helps, but they started $200 short. Half the gap remains.',
      'They would need to free up $200 to break even. This change frees up half.',
      'Exactly. Payments fall to $3,700, leaving a $100 gap. The $600 in the bank buys time, but the gap comes back.'
    ],
    story: 'The horse and the cart',
    lesson: 'In the book, putting the horse in front of the cart changes the journey. A driver keeps his inexpensive car and saves what he would have paid each month for a newer one. He puts saving ahead of buying. What would make that possible for the Noors?',
    worked: [
      ['Gap before the cut', '$3,800 − $3,600 = $200'],
      ['New monthly payments', '$3,800 − $100 = $3,700'],
      ['Still missing each month', '$3,700 − $3,600 = $100']
    ],
    takeaway: 'Savings buy time. If the gap comes back every month, what will close it?',
    task: 'Try a $100 cut. Then find one change that leaves $50 at the end of the month.',
    check: 'A different household takes home $3,100 and pays out $3,020. They want to set aside $90 for a replacement. How much more room do they need each month?',
    options: ['$10', '$80', '$170'], answer: 0,
    why: [
      'Yes. They have $80 available. Another $10 makes the $90 goal possible.',
      '$80 is what they already have. Subtract that from the $90 target.',
      'Adding the two amounts overstates the gap. The existing $80 already covers part of the goal.'
    ],
    action: 'What is the balance for one month, and which purchase could you prepare for in advance?',
    example: 'The Noors are $200 short. I’ll list a month of payments before committing to a replacement car.',
    proofPrompt: 'Which two totals will tell you if there’s room?',
    proof: 'I’ll compare take-home pay with all payments due that month, counting each purchase once.',
    evidence: 'Check the gap again after the next payday.'
  },
  {
    name: 'Save', title: 'Which savings will stick?',
    goal: 'Turn one month of spending into a before-and-after plan.',
    principle: 'Look for a leak, a lower price, a habit you can change or support you qualify for. Ask which changes you can count on again next month.',
    case: 'The Noors keep the car and tackle the original $200 monthly gap. They can cancel $80 of unused services, lower bills by $120 and save $50 by packing lunches. They’ve applied for $100 a month in support and are waiting for an answer.',
    predict: 'If the three cuts hold, how much can they count on having left each month?',
    picks: ['$50', '$150', '$250'], key: 0,
    feedback: [
      'Yes. They cut $250, which closes the $200 gap and leaves $50. Count support only when confirmed.',
      'That includes the $100 they applied for. Leave it out until it is confirmed.',
      'That is the total cut. The first $200 is needed to cover the existing shortfall.'
    ],
    story: 'The leaking toilet',
    lesson: 'After a leaking toilet was fixed, Abdullah’s water bill fell from about $180 to $130. If that $50 difference lasts, it adds up to $600 over a year, before the repair cost. A good reason to put two bills side by side.',
    worked: [
      ['Three monthly cuts', '$80 + $120 + $50 = $250'],
      ['Left after closing the gap', '$250 − $200 = $50'],
      ['Only if support comes through', '$50 + $100 = $150']
    ],
    takeaway: 'A one-time credit helps today. A lower rate can help every month.',
    task: 'Turn on the three cuts. Now confirm the support. Which change raises income instead of reducing an expense?',
    check: 'Your bill falls from $75 to $60 a month. The provider also gives you a one-time $45 credit. What ongoing saving belongs in next year’s monthly plan?',
    options: ['$60', '$45', '$15'], answer: 2,
    why: [
      '$60 is the new bill. Compare it with the old $75 price.',
      'The $45 credit helps once. It will not arrive again next month.',
      'Right. $15 each month is $180 over a full year. Keep the one-time $45 separate.'
    ],
    action: 'Which bill could you lower, and how much would you save each month?',
    example: 'I’ll cancel the unused $12 monthly service before it renews.',
    proofPrompt: 'Where will you check that the saving lasted?',
    proof: 'I’ll check the next two statements for the $12 charge and any new fee.',
    evidence: 'Compare the next bill with the old rate. Count the change once.'
  },
  {
    name: 'Build Resilience', title: 'What is due before help arrives?',
    goal: 'Find the first uncovered bill and make a backup plan.',
    principle: 'Put bills and income on the same calendar. At each due date, ask how much cash you can actually use that day.',
    case: 'Support came through. The Noors saved $150 a month for three months, taking their $600 to $1,050. Now work stops. Of this month’s $2,200 in essentials, $1,300 is due by day 8. Their only expected payment is $1,200 on day 20.',
    predict: 'How much will they be short on day 8 if there is no earlier income?',
    picks: ['$0', '$250', '$1,150'], key: 1,
    feedback: [
      'The later payment could cover the month overall. It cannot pay a bill twelve days earlier.',
      'Yes. $1,300 due less $1,050 accessible leaves $250 to cover by day 8.',
      'That is the full month’s gap without any income. Only $1,300 is due by day 8.'
    ],
    story: 'Five parts of an emergency system',
    lesson: 'Prepaying the phone bill can help, but you can’t buy groceries with phone service. What else can you do? Lower bills, check when other income arrives, keep cash within reach, ask who could help and check whether a due date can move.',
    worked: [
      ['Cash at the start', '$600 + (3 × $150) = $1,050'],
      ['Missing on day 8', '$1,300 − $1,050 = $250'],
      ['Month-end if paid on day 20', '$1,050 + $1,200 − $2,200 = $50']
    ],
    takeaway: 'The month can end with money left over even when a bill goes unpaid on day 8.',
    task: 'Compare a payment on day 5 with day 20. Find the first date a bill goes uncovered, then change the starting cash.',
    check: 'A $900 rent payment is due Friday. You have $650 cash, $300 arriving Monday and prepaid phone service worth $80. What is Friday’s gap?',
    options: ['$170', '$250', '$0'], answer: 1,
    why: [
      'The phone service is already paid for. The landlord cannot use that service as cash.',
      'Yes. There is a $250 gap on Friday. Identify a backup or ask about an arrangement before the due date.',
      'Monday’s payment arrives too late. Use only money available by Friday.'
    ],
    action: 'Which bill comes up short first? What could you do before it’s due?',
    example: 'I’ll call the landlord before Friday and ask if the last $250 of rent can wait until Monday.',
    proofPrompt: 'How will you know whether your backup is in place?',
    proof: 'I’ll look for a confirmed payment date and check whether a fee applies. Until then, the gap remains.',
    evidence: 'Verify the actual due date and whether the backup is confirmed.'
  },
  {
    name: 'Preserve', title: 'When will the tools pay for themselves?',
    goal: 'Compare what a purchase brings in with what it takes out.',
    principle: 'A purchase might bring in money or cut a bill. First subtract what it costs to keep using it. What’s left each month can go towards recovering the price you paid.',
    case: 'When work resumes, the Noors want a second way to earn. A repair kit costs $1,200. They expect $100 a month from repairs and $40 a month in running costs, before paying themselves for their time.',
    predict: 'If sales and costs hold steady, how long until the tools have paid for themselves?',
    picks: ['12 months', '20 months', '30 months'], key: 1,
    feedback: [
      'That uses all $100 of sales. The $40 running cost comes out first.',
      'Yes. The remaining $60 per month recovers $1,200 in 20 months, before other costs.',
      'The $40 is a cost. Use the $60 left after costs to recover the purchase price.'
    ],
    story: 'Tap vs. Leak',
    lesson: 'The repair jobs turn on a tap. Supplies and upkeep open a leak. How much stays in the bucket? Ask that question when you expect a purchase to save or earn money. A family picnic can be worth every dollar simply for the time together.',
    worked: [
      ['Left from repairs each month', '$100 − $40 = $60'],
      ['Months to recover the price', '$1,200 ÷ $60 = 20'],
      ['If sales fall to $30', '$30 − $40 = −$10']
    ],
    takeaway: 'Try the slow month before spending the money.',
    task: 'Try the slow month. Would you buy now, borrow the tools first or wait for a confirmed order?',
    check: 'You buy a $600 bike. For six months you avoid $150 a month in fuel and parking, but spend $90 a month on transit and bike upkeep. How much of the bike’s price have you yet to recover?',
    options: ['$240', '$0', '$360'], answer: 0,
    why: [
      'Yes. Six months at $60 recovers $360. There is still $240 to recover.',
      'The fuel and parking savings alone exceed $600. Subtract the new costs each month first.',
      '$360 is the amount recovered. Subtract it from the $600 paid upfront.'
    ],
    action: 'Choose a purchase. Record the upfront cost, one ongoing cost, and what would make you buy or wait.',
    example: 'I’ll borrow the tools first. I’ll wait on the $1,200 kit if a slow month barely covers the $40 running cost.',
    proofPrompt: 'What would you compare with your estimate?',
    proof: 'I’ll log what customers pay, what I spend on supplies and how many hours each repair takes.',
    evidence: 'Compare one slow month with the forecast before committing.'
  },
  {
    name: 'Grow', title: 'Can the plan survive a tight week?',
    goal: 'Test a contribution you can repeat and name a rule to verify.',
    principle: 'A contribution is money you put in. Pick a goal, decide when you’ll need the money and divide the goal by the weeks you have. Try that amount in a tight week.',
    case: 'The Noors borrow the repair tools first. Once their bills are covered and their emergency savings rebuilt, they aim to put away $1,040 over 52 weeks. Some weeks they have just $15 to spare.',
    predict: 'If every week allowed just $15, what could they fund in a year without dipping into the reserve?',
    picks: ['$1,040', '$260', '$780'], key: 2,
    feedback: [
      'The original plan needs $20 a week. It is $5 above the new weekly limit.',
      '$260 is the shortfall against the original target. Multiply $15 by 52 for the amount they can fund.',
      'Yes. $15 times 52 gives $780. They can review the plan when circumstances change.'
    ],
    story: 'Who put in what?',
    lesson: 'Abdullah chose to focus on his mortgage first. The Noors are exploring an employer match, extra money an employer adds if the plan’s rules are met. Suppose it adds $200. If they invest the whole pot, a 10% loss takes $1 off every $10, including the match.',
    worked: [
      ['Their deposits over 52 weeks', '$15 × 52 = $780'],
      ['With the example match', '$780 + $200 = $980'],
      ['After a 10% drop', '$980 − $98 = $882']
    ],
    takeaway: 'Separate what you put in, what someone adds and what the investment gains or loses.',
    task: 'Reduce weekly room to $15 and adjust the goal. Add hypothetical support, then try a market loss. Which part is yours to fund?',
    check: 'You contribute $800 and receive $200 of confirmed matching money. The whole balance falls 10% once. Ignore fees and timing. What remains?',
    options: ['$920', '$900', '$1,000'], answer: 1,
    why: [
      'That assumes only your $800 changes. The whole $1,000 is invested in this example.',
      'Correct. The combined $1,000 falls by $100. The $200 addition was separate from market performance.',
      'That is the balance before the decline. Apply the loss to the full amount.'
    ],
    action: 'What weekly amount could you try, or what would make you pause?',
    example: 'I’ll test $15 a week on paper before committing any money.',
    proofPrompt: 'Which rule will you verify, and where?',
    proof: 'I’ll check the employer’s plan booklet for who qualifies, the match rate and the maximum.',
    evidence: 'Test the amount against a tight week and check current limits with the provider.'
  },
  {
    name: 'Transfer', title: 'How can a small head start last?',
    goal: 'Pass on a skill while setting a limit on help.',
    principle: 'Think of the next time someone faces the same problem. What could they do on their own after you help today?',
    case: 'The Noors’ niece has two job interviews. Imagine she asks you for help. She has $20, and each round trip costs $12. You have time to plan with her and can offer up to $5 once.',
    predict: 'What would cover both trips within your limit and let them practise the decision?',
    picks: ['Work out both fares together and offer the $4 gap', 'Pay the first $12 fare yourself', 'Give the $5 without discussing the fares'], key: 0,
    feedback: [
      'Yes. Two trips cost $24. The $4 fills the gap, and they can practise comparing routes.',
      'That exceeds your $5 limit. Try working out the gap with them first.',
      'That covers the fares, but misses the chance for them to plan the next trip independently.'
    ],
    story: 'What can you pass on today?',
    lesson: 'The book asks what a parent can pass on when a child can’t inherit a job title. A skill or a timely introduction can give someone a head start. The Noors ask their niece to choose a route and show them how she priced it.',
    worked: [
      ['Two return trips', '2 × $12 = $24'],
      ['Help needed today', '$24 − $20 = $4'],
      ['Her turn', 'Price a third trip on her own']
    ],
    takeaway: 'Agree on where your help ends and what the other person will try next.',
    task: 'Change the fare and practise two replies. Leave the traveller in charge of the next step.',
    check: 'A scholarship closes in 20 minutes. A student needs 10 minutes to submit a finished form. They want to learn how to check if they qualify. What would help them practise and still meet the deadline?',
    options: [
      'Spend 15 minutes together comparing the rules for two scholarships.',
      'Check the rules yourself in 5 minutes and tell them whether to apply.',
      'Give them 5 minutes to find and explain the key rule with you, then submit.'
    ], answer: 2,
    why: [
      'A comparison would help later. This one leaves just 5 minutes to submit a form that takes 10.',
      'That leaves time to apply. How will they know where to look when the next scholarship opens?',
      'Yes. They practise checking the rule and still have 15 minutes to submit. They can compare other awards later.'
    ],
    action: 'What skill could you practise together, and how much help can you offer?',
    example: 'I’ll spend 20 minutes comparing two fares with my niece.',
    proofPrompt: 'What could they do independently next time?',
    proof: 'She’ll plan a return trip and explain the total fare without a prompt.',
    evidence: 'Ask them to explain or repeat the decision without a prompt.'
  },
  {
    name: 'Give', title: 'What would actually help?',
    goal: 'Offer time, a skill, money or a connection and check its impact.',
    principle: 'Ask what would help, decide what you can spare and make time to find out whether your offer worked.',
    case: 'The Noors’ niece introduces them to a job club that helps with bus fares and résumés. A job seeker asks you to look over a résumé. You have an hour but no spare money this month.',
    predict: 'Which offer matches both the request and what you can spare?',
    picks: ['Promise a regular $30 payment', 'Send their résumé to employers without asking', 'Offer a one-hour review at a time they choose'], key: 2,
    feedback: [
      'The club needs fares, but this commitment exceeds your current cash limit.',
      'An introduction might help later. Ask permission before sharing anyone’s information.',
      'Yes. They asked for feedback and you have an hour. Ask what part they want to work on.'
    ],
    story: 'An act you can repeat',
    lesson: 'Abdullah set up a small automatic daily donation. The Noors’ niece has something different to offer. She can sit beside the next applicant and help price a bus trip, just as her family once did for her.',
    worked: [
      ['Daily gift over 30 days', '$1 × 30 = $30'],
      ['What fits this month', 'One 60-minute résumé review'],
      ['A month later', 'Ask which edit they used']
    ],
    takeaway: 'Before you repeat an act of giving, ask what changed for the person who received it.',
    task: 'Try the same offer with less money and less time. Choose an alternative that fits both limits.',
    check: 'A club refunds bus fares a week after interviews. Three applicants missed interviews because they couldn’t pay up front. With the same budget, which trial would best test whether timing was the problem?',
    options: [
      'Offer bus tickets before the trip and ask whether people made it to the interview.',
      'Refund fares the evening of the interview and ask whether people made it.',
      'Cover a larger fare for fewer people and ask whether they made it.'
    ], answer: 0,
    why: [
      'Yes. A ticket gets them on the bus. Ask after the trip whether it helped and what else got in the way.',
      'A faster refund helps someone who can pay first. These applicants need the fare before they board.',
      'That could help someone who travels farther. These applicants still need cash up front, and fewer people get help.'
    ],
    action: 'What could you offer this month, and who would welcome it?',
    example: 'I’ll offer one hour to review a résumé at the job club.',
    proofPrompt: 'What will you ask in 30 days before offering again?',
    proof: 'I’ll ask which edits they used and check whether I can spare another hour.',
    evidence: 'Ask what helped, then decide whether to continue, adjust or stop.'
  }
];

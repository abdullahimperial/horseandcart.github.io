// Seven independent cases. Array positions are stable for saved answers in both languages.
// The first question invites a prediction. The second asks for a decision with new facts.
window.MoneyChapters = [
  {
    name: 'Understand', title: 'Where did the month go?',
    goal: 'Find the monthly gap and decide what can wait.',
    case: 'The Noors take home $3,600 a month. Their payments add up to $3,800. There is $600 in the bank, and a used car they rely on will eventually need replacing.',
    predict: 'They cut a bill by $100 a month. What happens next month if everything else stays the same?',
    picks: ['$100 left over', 'They break even', '$100 still missing'], key: 2,
    feedback: [
      'The cut helps, but they started $200 short. Half the gap remains.',
      'They would need to free up $200 to break even. This change frees up half.',
      'Exactly. Payments fall to $3,700, leaving a $100 gap. The $600 in the bank buys time, but the gap comes back.'
    ],
    story: 'The horse and the cart',
    lesson: 'In the book, a driver keeps an inexpensive car and puts the payment he would have made on a newer car into savings. He moves saving ahead of buying. For the Noors, the first step is to close the gap. They can start a replacement fund when there is room.',
    task: 'Try a $100 cut. Then find one change that leaves $50 at the end of the month.',
    check: 'A different household takes home $3,100 and pays out $3,020. They want to set aside $90 for a replacement. How much more room do they need each month?',
    options: ['$10', '$80', '$170'], answer: 0,
    why: [
      'Yes. They have $80 available. Another $10 makes the $90 goal possible.',
      '$80 is what they already have. Subtract that from the $90 target.',
      'Adding the two amounts overstates the gap. The existing $80 already covers part of the goal.'
    ],
    action: 'What is the balance for one month, and which purchase could you prepare for in advance?',
    example: 'The Noors are $200 short. I’ll compare the next two bills before agreeing to a car payment.',
    evidence: 'Check the gap again after the next payday.'
  },
  {
    name: 'Save', title: 'Which savings will stick?',
    goal: 'Turn one month of spending into a before-and-after plan.',
    case: 'Start again with the Noors’ $200 monthly shortfall. They spot $80 in unused services, a $120 reduction on bills and a $50 habit they can change. They also applied for $100 of monthly support. No decision has arrived.',
    predict: 'If the three cuts hold, how much can they count on having left each month?',
    picks: ['$50', '$150', '$250'], key: 0,
    feedback: [
      'Yes. They cut $250, which closes the $200 gap and leaves $50. Count support only when confirmed.',
      'That includes the $100 they applied for. Leave it out until it is confirmed.',
      'That is the total cut. The first $200 is needed to cover the existing shortfall.'
    ],
    story: 'The leaking toilet',
    lesson: 'Abdullah’s water bill fell from about $180 to $130 after a repair. A $50 difference could mean $600 a year if it lasts. Compare similar bills and subtract the cost of the repair. Sometimes a better rate helps. Sometimes the thing to fix is a leak.',
    task: 'Turn on the three cuts. Now confirm the support. Which change raises income instead of reducing an expense?',
    check: 'Your bill falls from $75 to $60 a month. The provider also gives you a one-time $45 credit. What ongoing saving belongs in next year’s monthly plan?',
    options: ['$60', '$45', '$15'], answer: 2,
    why: [
      '$60 is the new bill. Compare it with the old $75 price.',
      'The $45 credit helps once. It will not arrive again next month.',
      'Right. $15 each month is $180 over a full year. Keep the one-time $45 separate.'
    ],
    action: 'Choose one bill. What would change, how much would recur, and where will you check it?',
    example: 'I’ll cancel the unused $12 service and look for a $12 drop on the next statement.',
    evidence: 'Compare the next bill with the old rate. Count the change once.'
  },
  {
    name: 'Build Resilience', title: 'What is due before help arrives?',
    goal: 'Find the first uncovered bill and make a backup plan.',
    case: 'With support confirmed, the Noors saved $150 for three months. Their original $600 is now $1,050. Work stops. Essentials due this month total $2,200. A payment of $1,200 might arrive on day 20. By day 8 they owe $1,300.',
    predict: 'How much will they be short on day 8 if there is no earlier income?',
    picks: ['$0', '$250', '$1,150'], key: 1,
    feedback: [
      'The later payment could cover the month overall. It cannot pay a bill twelve days earlier.',
      'Yes. $1,300 due less $1,050 accessible leaves $250 to cover by day 8.',
      'That is the full month’s gap without any income. Only $1,300 is due by day 8.'
    ],
    story: 'Five parts of an emergency system',
    lesson: 'Reduce bills, check other income and its timing, keep cash accessible, discuss possible help and understand any payment terms. An annual phone plan removes one bill for a while. It cannot buy groceries. A promise, a grace period and available cash each do a different job.',
    task: 'Compare a payment on day 5 with day 20. Find the first date a bill goes uncovered, then change the starting cash.',
    check: 'A $900 rent payment is due Friday. You have $650 cash, $300 arriving Monday and prepaid phone service worth $80. What is Friday’s gap?',
    options: ['$170', '$250', '$0'], answer: 1,
    why: [
      'The phone service is already paid for. The landlord cannot use that service as cash.',
      'Yes. There is a $250 gap on Friday. Identify a backup or ask about an arrangement before the due date.',
      'Monday’s payment arrives too late. Use only money available by Friday.'
    ],
    action: 'Name the first bill at risk, what is missing by that date and who you could contact if income arrives late.',
    example: 'I’ll check the rent date and call before Friday to discuss the $250 gap if the payment is delayed.',
    evidence: 'Verify the actual due date and whether the backup is confirmed.'
  },
  {
    name: 'Preserve', title: 'Will a good month pay for the tools?',
    goal: 'Compare what a purchase brings in with what it takes out.',
    case: 'A set of tools costs $1,200. The Noors expect $100 in monthly repair sales and $40 in monthly running costs. They have not paid themselves for their time yet.',
    predict: 'If sales and costs hold steady, how long until the tools have paid for themselves?',
    picks: ['12 months', '20 months', '30 months'], key: 1,
    feedback: [
      'That uses all $100 of sales. The $40 running cost comes out first.',
      'Yes. The remaining $60 per month recovers $1,200 in 20 months, before other costs.',
      'The $40 is a cost. Use the $60 left after costs to recover the purchase price.'
    ],
    story: 'Tap vs. Leak',
    lesson: 'A single purchase can turn on a tap and open a leak. List what comes in, what goes out and when. A family outing can be worth paying for even if it earns nothing. Decide what the purchase is for before judging it.',
    task: 'Try the slow month. Would you buy now, borrow the tools first or wait for a confirmed order?',
    check: 'A second idea brings in $150 per month, costs $90 per month and needs $600 upfront. If demand lasts six months, what remains unrecovered?',
    options: ['$240', '$0', '$360'], answer: 0,
    why: [
      'Yes. Six months at $60 recovers $360. There is still $240 to recover.',
      'Gross sales exceed $600, but running costs consume most of them.',
      '$360 is the amount recovered. Subtract it from the $600 paid upfront.'
    ],
    action: 'Choose a purchase. Record the upfront cost, one ongoing cost, and what would make you buy or wait.',
    example: 'I’ll wait on the $1,200 kit and test demand with rented tools before taking on the $40 monthly cost.',
    evidence: 'Compare one slow month with the forecast before committing.'
  },
  {
    name: 'Grow', title: 'Can the plan survive a tight week?',
    goal: 'Test a contribution you can repeat and name a rule to verify.',
    case: 'Fast-forward to a time when essential bills and a cash reserve are covered. The Noors want to contribute $1,040 over 52 weeks. Some weeks only $15 is available.',
    predict: 'If every week allowed just $15, what could they fund in a year without dipping into the reserve?',
    picks: ['$1,040', '$260', '$780'], key: 2,
    feedback: [
      'The original plan needs $20 a week. It is $5 above the new weekly limit.',
      '$260 is the shortfall against the original target. Multiply $15 by 52 for the amount they can fund.',
      'Yes. $15 times 52 gives $780. They can review the plan when circumstances change.'
    ],
    story: 'A plan before a product',
    lesson: 'Abdullah chose to focus on his mortgage before increasing investments. His priorities were personal. Start with your goals and time horizon. Check account eligibility, limits, fees and any matching conditions before automating. A grant adds money once under its terms. What happens to the investment afterwards is a separate question.',
    task: 'Reduce weekly room to $15 and adjust the goal. Add hypothetical support, then try a market loss. Which part is yours to fund?',
    check: 'You contribute $800 and receive $200 of confirmed matching money. The whole balance falls 10% once. Ignore fees and timing. What remains?',
    options: ['$920', '$900', '$1,000'], answer: 1,
    why: [
      'That assumes only your $800 changes. The whole $1,000 is invested in this example.',
      'Correct. The combined $1,000 falls by $100. The $200 addition was separate from market performance.',
      'That is the balance before the decline. Apply the loss to the full amount.'
    ],
    action: 'Choose a weekly amount or a reason to pause. What rule or matching condition will you verify, and where?',
    example: 'I’ll test $15 a week on paper and check my employer’s matching terms before setting anything up.',
    evidence: 'Test the amount against a tight week and check current limits with the provider.'
  },
  {
    name: 'Transfer', title: 'How can a small head start last?',
    goal: 'Pass on a skill while setting a limit on help.',
    case: 'A younger relative has $20 to get to two job interviews. Each round trip costs $12. You can give up to $5 once and have time to help plan the journeys.',
    predict: 'What would cover both trips within your limit and let them practise the decision?',
    picks: ['Work out both fares together and offer the $4 gap', 'Pay the first $12 fare yourself', 'Give the $5 without discussing the fares'], key: 0,
    feedback: [
      'Yes. Two trips cost $24. The $4 fills the gap, and they can practise comparing routes.',
      'That exceeds your $5 limit. Try working out the gap with them first.',
      'That covers the fares, but misses the chance for them to plan the next trip independently.'
    ],
    story: 'What can you pass on today?',
    lesson: 'The book asks what a parent can pass on when a job title cannot be inherited. It might be a skill, a timely introduction, a place to stay or help finding training. A friend or mentor can do this too. Ask what is wanted and agree on a boundary.',
    task: 'Change the fare and practise two replies. Leave the traveller in charge of the next step.',
    check: 'A student wants help with a scholarship application. You have 20 minutes. Which reply builds a skill they can use again?',
    options: ['I’ll choose a programme and submit it for you.', 'I’ll send a list of links and leave it there.', 'You pick one opportunity. Let’s check the deadline together, then you try the next one.'], answer: 2,
    why: [
      'Taking over leaves the student less practice and may exceed the time you offered.',
      'A list can help, but it does not show how to judge which opportunities fit.',
      'Yes. The student keeps the decision, practises one skill and can repeat it without you.'
    ],
    action: 'Who could practise a financial skill with you? What will they do themselves, and where will your help stop?',
    example: 'I’ll spend 20 minutes comparing two fares with my niece. She’ll plan the return journey herself.',
    evidence: 'Ask them to explain or repeat the decision without a prompt.'
  },
  {
    name: 'Give', title: 'What would actually help?',
    goal: 'Offer time, a skill, money or a connection and check its impact.',
    case: 'A local job club asks for help with bus fares and résumés. You have an hour but no spare money this month. A job seeker has asked for another pair of eyes on a résumé.',
    predict: 'Which offer matches both the request and what you can spare?',
    picks: ['Promise a regular $30 payment', 'Send their résumé to employers without asking', 'Offer a one-hour review at a time they choose'], key: 2,
    feedback: [
      'The club needs fares, but this commitment exceeds your current cash limit.',
      'An introduction might help later. Ask permission before sharing anyone’s information.',
      'Yes. They asked for feedback and you have an hour. Ask what part they want to work on.'
    ],
    story: 'An act you can repeat',
    lesson: 'Abdullah describes automating a small daily donation. He also describes the help people give through their time, work and connections. Start by asking what is useful. Decide how much you can sustain, then check with the person who received the help.',
    task: 'Try the same offer with less money and less time. Choose an alternative that fits both limits.',
    check: 'A month after volunteering, what would give you the best reason to repeat or change the offer?',
    options: ['Ask what helped the recipient and check whether you can sustain it.', 'Count the hours you spent.', 'Compare your contribution with someone else’s.'], answer: 0,
    why: [
      'Yes. Their feedback and your capacity together tell you what to change.',
      'Hours show effort. Ask whether that effort met the need.',
      'Others have different resources. Check the result with the recipient and your own limits.'
    ],
    action: 'What could you offer, who would welcome it and how will you check the result in 30 days?',
    example: 'I’ll offer one résumé review at the job club and ask in a month which feedback was useful.',
    evidence: 'Ask what helped, then decide whether to continue, adjust or stop.'
  }
];

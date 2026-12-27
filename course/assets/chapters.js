// Teach each concept before showing its example. Choice positions preserve saved answers.
window.MoneyChapters = [
  {
    name: 'Understand', title: 'Cash flow and net worth',
    goal: 'Understand what you have today and what changes each month.',
    principle: 'Cash flow tells you whether the money coming in covers the money going out. Net worth tells you what you own after subtracting what you owe.',
    concepts: [
      ['Monthly cash flow', 'Start with take-home pay. Subtract bills, purchases and debt payments. Count each payment once. A positive balance is a surplus. A negative balance is a shortfall.'],
      ['Net worth', 'Count your cash and the value of what you own, then subtract your debts. If you use cash to repay part of a loan, cash and debt both fall by the same amount. Your net worth stays the same.'],
      ['The horse and the cart', 'The horse pulls the cart. In the same way, earn and save before you spend when a purchase can wait. Buying on credit commits part of your future pay.']
    ],
    workshop: [
      "What do $120 headphones cost in working hours?",
      "You earn $25 an hour and take home $20. Divide the price including tax by $20 to find the hours you work. Multiply those hours by $25 to see your pay before deductions.",
      ["Price including tax"],
      "Why use take-home pay?",
      "At $25 an hour, five hours looks like enough. But you only take home $100 in five hours. You need six hours to bring home $120."
    ],
    exampleTitle: 'Who gets the car payment?',
    exampleIntro: 'You want an $18,000 car. You could borrow the price today or keep driving your current car for five years. Assume the price stays the same, with no fees or savings interest.',
    worked: [
      ['Buy now, then repay the loan', '$350 × 60 months = $21,000'],
      ['Interest over five years', '$21,000 − $18,000 = $3,000'],
      ['Save first, then buy', '$300 × 60 months = $18,000']
    ],
    explanation: 'Waiting frees up $50 each month and avoids $3,000 in interest. Buying now gets you the car sooner. Compare repair costs and reliability before deciding whether your current car can last five years.',
    case: 'A household takes home $3,600 a month and pays out $3,800. There is $600 in the bank.',
    predict: 'If one monthly bill falls by $100, what happens to the monthly balance?',
    picks: ['$100 left over', 'Income covers payments exactly', '$100 still missing'], key: 2,
    feedback: [
      'The cut helps, but they started $200 short. Half the gap remains.',
      'They would need to free up $200 to break even. This change frees up half.',
      'Exactly. Payments fall to $3,700, leaving a $100 gap. The $600 in the bank buys time, but the gap comes back.'
    ],
    takeaway: 'Savings buy time. If the gap comes back every month, what will close it?',
    task: 'Try a $100 cut. Then find one change that leaves $50 at the end of the month.',
    check: 'A household takes home $3,100 and pays out $3,020. They want to set aside $90 for a replacement. How much more room do they need each month?',
    options: ['$10', '$80', '$170'], answer: 0,
    why: [
      'Yes. They have $80 available. Another $10 makes the $90 goal possible.',
      '$80 is what they already have. Subtract that from the $90 target.',
      'Adding the two amounts overstates the gap. The existing $80 already covers part of the goal.'
    ],
    action: 'What is the balance for one month, and which purchase could you prepare for in advance?',
    example: 'I’m $200 short this month. I’ll list a month of payments before committing to a replacement car.',
    proofPrompt: 'Which two totals will tell you if there’s room?',
    proof: 'I’ll compare take-home pay with all payments due that month, counting each purchase once.',
    evidence: 'Check the gap again after the next payday.'
  },
  {
    name: 'Save', title: 'Four ways to save',
    goal: 'Find expenses you can change and savings you can repeat.',
    principle: 'Saving means keeping some of what comes in for later. A one-time credit helps once. A permanent reduction in a monthly bill frees up money again next month.',
    concepts: [
      ['Stop leaks', 'Compare what you were charged with what you agreed to pay. Look for repeated charges and services you no longer use.'],
      ['Lower the cost of living', 'Look separately at how much you use and the price you pay for each unit.'],
      ['Check benefits', 'Find out what support you qualify for through work or public programs. Count it in your plan once it is confirmed.'],
      ['Change a habit', 'Count the days you actually buy coffee. Over 200 days, $3 a cup costs $600. At $0.30 a cup at home, you spend $60 and save $540.']
    ],
    workshop: [
      "Where could $37 a month go?",
      "A $25 gym charge keeps appearing after cancellation. You get it stopped. A phone plan costs $168 upfront instead of $26 each month. That saves another $144 a year, or $12 a month on average.",
      ["Months of saving $37"],
      "Can you set aside the whole $37 immediately?",
      "Check when the charges stop and whether you can cover the upfront bill. The yearly plan costs $168 today. If cash is tight, start with the $25 and review the phone plan later."
    ],
    exampleTitle: 'A leak on the water bill',
    exampleIntro: 'In the book, a water bill fell from about $180 to $130 after a toilet repair. Here’s how to estimate what that change could be worth.',
    worked: [
      ['Monthly difference', '$180 − $130 = $50'],
      ['If the difference lasts a year', '$50 × 12 = $600'],
      ['First-year saving if the repair costs $80', '$600 − $80 = $520']
    ],
    explanation: 'The repair is paid for once. Each lower water bill adds to the saving.',
    case: 'A household is $200 short each month. It can cancel $80 of unused services, cut bills by $120 and save $50 by packing lunches. An application for $100 of monthly support is still pending.',
    predict: 'After the three cuts, how much can the household count on having left each month?',
    picks: ['$50', '$150', '$250'], key: 0,
    feedback: [
      'Yes. The cuts total $250, which closes the $200 gap and leaves $50. Count support only when confirmed.',
      'That includes the $100 they applied for. Leave it out until it is confirmed.',
      'That is the total cut. The first $200 is needed to cover the existing shortfall.'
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
    name: 'Build Resilience', title: 'An emergency system',
    goal: 'Learn what can cover a bill on the day it is due.',
    principle: 'An emergency fund is money you can reach quickly. An emergency system also reduces the bills you have to cover and gives you other ways to manage a disruption.',
    concepts: [
      ['Reduce obligations', 'Lower regular bills where you can. A prepaid service covers that bill until renewal, but you cannot spend it on something else.'],
      ['Check other income', 'List any replacement income you expect, how certain it is and when it could arrive.'],
      ['Keep cash accessible', 'Compare cash you can use today with the bills due before your next payment arrives.'],
      ['Discuss support', 'Find out what help family or community could offer. Confirm it before you rely on it.'],
      ['Understand payment terms', 'If you can move a due date, check fees and the new deadline. Extra time still leaves a bill to pay.']
    ],
    workshop: [
      "The washer breaks a week before payday",
      "Suppose you managed to put away $37 each month for a year. That gives you $444 in accessible cash. Compare the repair quote with the money you can use today.",
      ["Repair quote"],
      "What if the repair costs $450?",
      "You’re $6 short. Check what can wait without cutting into essentials. Ask whether the repair shop can move the payment date and what that would cost. Once you pay, start rebuilding the fund."
    ],
    exampleTitle: 'When payday comes too late',
    exampleIntro: 'You have $400 today. A $500 bill is due Tuesday and $300 arrives Friday. The week ends with money left, but Tuesday needs a plan.',
    worked: [
      ['Available today', '$400'],
      ['Tuesday’s shortfall', '$500 − $400 = $100'],
      ['Left after Friday’s pay and the bill', '$400 + $300 − $500 = $200']
    ],
    explanation: 'The week works on paper. To pay on time, you still need $100 by Tuesday or an agreed change of due date.',
    case: 'You have $1,050 in accessible savings. This month’s essential bills total $2,200, with $1,300 due by day 8. Your next payment of $1,200 is expected on day 20.',
    predict: 'How much is missing on day 8?',
    picks: ['$0', '$250', '$1,150'], key: 1,
    feedback: [
      'The later payment could cover the month overall. It cannot pay a bill twelve days earlier.',
      'Yes. $1,300 due less $1,050 accessible leaves $250 to cover by day 8.',
      'That is the full month’s gap without any income. Only $1,300 is due by day 8.'
    ],
    takeaway: 'Check the balance on each due date. A month-end total can hide a shortfall.',
    task: 'Compare a payment on day 5 with day 20. Find the first date a bill goes uncovered, then change the starting cash.',
    check: 'A $900 rent payment is due Friday. You have $650 cash, $300 arriving the following Monday and prepaid phone service worth $80. What is Friday’s gap?',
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
    name: 'Preserve', title: 'Protecting what you save',
    goal: 'See how prices, lost value and ongoing costs affect your savings.',
    principle: 'Preserving wealth means protecting what your savings can buy and what your assets are worth. Start by asking what could reduce either one.',
    concepts: [
      ['Inflation and depreciation', 'Inflation means money buys less as prices rise. Depreciation means something you own loses value over time.'],
      ['Everyday risks', 'A raise can disappear into new monthly commitments. Check what will keep costing you money, and verify unfamiliar offers before paying.'],
      ['Tap and leak', 'A tap brings money in. A leak takes it out. A purchase can do both. Compare the price and running costs with the income or savings you expect. Consider what else the purchase is worth to you.']
    ],
    workshop: [
      "The Money Bucket",
      "Start with an empty bucket. A $500 paycheque fills it each month. Bills drain $400. Add a tap with tutoring income, or reduce leaks such as a $20 unused subscription and a $10 bank fee.",
      ["Extra monthly income after costs","Monthly leaks"],
      "What happens if you close both leaks?",
      "With no tutoring, cutting the leaks from $30 to zero raises monthly savings from $70 to $100. That protects $360 a year. The bucket shows one year of savings on a $3,600 scale."
    ],
    exampleTitle: 'When does a purchase pay for itself?',
    exampleIntro: 'A $300 sewing machine brings in $50 a month in alterations. Supplies cost $20 a month. Assume steady work and leave out the value of your time for now.',
    worked: [
      ['Left each month', '$50 − $20 = $30'],
      ['Time to recover the price', '$300 ÷ $30 = 10 months'],
      ['If monthly sales fall to $20', '$20 − $20 = $0']
    ],
    explanation: 'At the lower sales level, all the income goes to supplies. Nothing is left to recover the purchase price or pay for your time.',
    case: 'A set of repair tools costs $1,200. Sales are $100 a month and running costs are $40 a month, before paying yourself for your time.',
    predict: 'If sales and costs hold steady, how long until the tools have paid for themselves?',
    picks: ['12 months', '20 months', '30 months'], key: 1,
    feedback: [
      'That uses all $100 of sales. The $40 running cost comes out first.',
      'Yes. The remaining $60 per month recovers $1,200 in 20 months, before other costs.',
      'The $40 is a cost. Use the $60 left after costs to recover the purchase price.'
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
    name: 'Grow', title: 'How savings grow',
    goal: 'Separate contributions, matching money and investment returns.',
    principle: 'A contribution is money you put in. An investment return is the gain or loss on money already invested. When earnings stay invested, they can earn more over time. This is called compounding.',
    concepts: [
      ['Choose a goal', 'Decide what the money is for and when you will need it. A short deadline gives you less time to recover from a loss.'],
      ['Check available support', 'A grant or employer match adds money if you meet its conditions. Check eligibility, limits and timing. A tax benefit is separate from investment performance.'],
      ['Make a plan', 'Divide an annual target by the number of deposits you plan to make. Test it against a tight week before automating it.'],
      ['Understand risk', 'The account sets the rules. The investment inside it can rise or fall. Check fees and when you can take the money out.']
    ],
    workshop: [
      "What are you growing your savings for?",
      "Once your emergency cash is secure, consider when you’ll need the money. For education, suppose a child qualifies for the 20% basic Canada Education Savings Grant and has enough grant room. Try a contribution to a Registered Education Savings Plan (RESP).",
      ["One RESP contribution"],
      "How do the Canadian accounts differ?",
      "In an RESP, the student generally reports grants and earnings paid as educational assistance as income. TFSA growth and withdrawals are generally tax-free in Canada. RRSP withdrawals are usually taxable. A qualified professional can help you check limits and choose an account for your goal."
    ],
    exampleTitle: 'A deposit, a match and a loss',
    exampleIntro: 'Suppose you deposit $100 and your employer adds $50. The entire amount is invested. Its value then falls by 10%. Ignore fees and taxes for this example.',
    worked: [
      ['Total invested', '$100 + $50 = $150'],
      ['Loss on the full amount', '$150 × 10% = $15'],
      ['Value after the loss', '$150 − $15 = $135']
    ],
    explanation: 'The balance is $35 above your own deposit because of the employer’s contribution. The investment itself lost $15.',
    case: 'Your goal is to put away $1,040 in 52 weeks. After essentials, you can spare $15 a week.',
    predict: 'How much can you contribute in a year without using emergency savings?',
    picks: ['$1,040', '$260', '$780'], key: 2,
    feedback: [
      'The original plan needs $20 a week. It is $5 above the new weekly limit.',
      '$260 is the shortfall against the original target. Multiply $15 by 52 for the amount you can fund.',
      'Yes. $15 times 52 gives $780. You can review the plan when circumstances change.'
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
    name: 'Transfer', title: 'Passing on wealth and skills',
    goal: 'Learn how money, skills and opportunities can pass between generations.',
    principle: 'Generational wealth transfer begins long before inheritance. You can pass on financial habits, help someone pursue an opportunity and leave them better able to make their next decision.',
    concepts: [
      ['Plan ahead', 'Consider future family needs alongside your own security. Decide how much time or money you can offer.'],
      ['Teach a skill', 'Explain how you make a decision. Let the other person try it and tell you how they reached their answer.'],
      ['Help at the right time', 'Support during education or the start of a career can open an opportunity that would otherwise be out of reach.'],
      ['Think about inheritance', 'Assets can pass to the next generation later. The skills needed to manage them can be taught today.']
    ],
    workshop: [
      "Give a child $10 to buy rice",
      "A 2 kg bag costs $8, or $4 per kg. A 5 kg bag costs $17, or $3.40 per kg. Let the child compare unit prices and then count the change.",
      ["Grocery budget"],
      "When would you choose the smaller bag?",
      "With $10, only the smaller bag fits. Even with $17, the larger bag makes sense only if you can store and use the rice and still afford the rest of your shopping."
    ],
    exampleTitle: 'Learning to compare prices',
    exampleIntro: 'A student is choosing between two grocery packages. Help them find the price per kilogram, then let them decide how much they can use.',
    worked: [
      ['A 2 kg bag costs $8', '$8 ÷ 2 = $4 per kg'],
      ['A 3 kg bag costs $9', '$9 ÷ 3 = $3 per kg'],
      ['If you can use only 2 kg', 'The $8 bag saves $1 and avoids waste.']
    ],
    explanation: 'The student can now compare the cost per kilogram and the cost of what they will actually use.',
    case: 'A relative has $20 for two job interviews. Each round trip costs $12. You can give up to $5 once and have time to plan together.',
    predict: 'What would cover both trips within your limit and let them practise the decision?',
    picks: ['Work out both fares together and offer the $4 gap', 'Pay the first $12 fare yourself', 'Give the $5 without discussing the fares'], key: 0,
    feedback: [
      'Yes. Two trips cost $24. The $4 fills the gap, and they can practise comparing routes.',
      'That exceeds your $5 limit. Try working out the gap with them first.',
      'That covers the fares, but misses the chance for them to plan the next trip independently.'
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
    name: 'Give', title: 'Giving with a purpose',
    goal: 'Choose a useful contribution and find out what it changed.',
    principle: 'Giving means using some of what you have to meet a need. Money is one way to help. Time, a skill or an introduction can also make a lasting difference.',
    concepts: [
      ['Ask first', 'Find out what the person or community needs and when it would help.'],
      ['Choose a sustainable offer', 'Set a limit you can keep while meeting your own obligations. The way you spend, invest and create work can also reflect your values.'],
      ['Check the result', 'Ask what changed for the recipient. Use the answer to continue, adjust or stop.']
    ],
    workshop: [
      "What does your local food bank need?",
      "Ask the food bank what would help this month. Try a regular amount that fits after essentials, or move the slider to zero to explore giving time.",
      ["Monthly donation"],
      "How would you check that your offer helps?",
      "Ask which shift needs volunteers or which items are running low. Agree on one date to help. Before making a recurring commitment, check whether you can keep it up in a tight month."
    ],
    exampleTitle: 'A small regular donation',
    exampleIntro: 'The book describes an automatic donation of $1 a day. Before making a similar commitment, work out the monthly cost and decide what you want to check.',
    worked: [
      ['Daily donation', '$1'],
      ['Cost over 30 days', '$1 × 30 = $30'],
      ['At the end of the month', 'Ask what the donation supported and review your budget']
    ],
    explanation: 'If $30 would leave you short, a smaller gift or an hour of your time may be easier to sustain.',
    case: 'A job club needs bus fares and résumé reviews. A job seeker has asked for feedback on a résumé. You have an hour and no spare money this month.',
    predict: 'Which offer matches both the request and what you can spare?',
    picks: ['Promise a regular $30 payment', 'Send their résumé to employers without asking', 'Offer a one-hour review at a time they choose'], key: 2,
    feedback: [
      'The club needs fares, but this commitment exceeds your current cash limit.',
      'An introduction might help later. Ask permission before sharing anyone’s information.',
      'Yes. They asked for feedback and you have an hour. Ask what part they want to work on.'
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

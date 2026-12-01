/* Adapted subset of Merchant Studio data, CC BY 4.0, Jonathan Taveras.
 * Snapshot 4f495fbc63a89c9ed8b9faac318d4826e29508d8. Official-source entries and matching changes by this app.
 * See MERCHANT-SOURCES.md and LICENSE-merchant-studio.txt. No remote lookup.
 */
(function(root){'use strict';
const rules=[
 {
  "id": "studio:amazon",
  "name": "Amazon",
  "aliases": [
   "amazon mktpl",
   "amazon marketplace",
   "amzn mktp",
   "amzn mktpl",
   "amzn mkpl",
   "amzn mktplace",
   "amzn.com/bill",
   "amzn com bill",
   "amazon retail",
   "amazon services",
   "amazon prime marketplace",
   "amazon prime now",
   "amazon fresh",
   "amzn digital",
   "amazon",
   "amazon purchase"
  ],
  "negativeAliases": [
   "amazon web services",
   "aws marketplace",
   "audible",
   "kindle unlimited"
  ],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "amazon"
 },
 {
  "id": "studio:amazon_prime",
  "name": "Amazon Prime",
  "aliases": [
   "amazon prime",
   "amzn prime",
   "prime video channels",
   "prime video",
   "amzn prime pmt"
  ],
  "negativeAliases": [
   "amazon web services"
  ],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "amazon_prime"
 },
 {
  "id": "studio:ebay",
  "name": "eBay",
  "aliases": [
   "ebay",
   "ebay commerce",
   "ebay o",
   "ebay marketplace",
   "ebayinc",
   "ebay inc",
   "ebay purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "ebay"
 },
 {
  "id": "studio:etsy",
  "name": "Etsy",
  "aliases": [
   "etsy",
   "etsy.com",
   "etsy inc",
   "etsy payments",
   "etsy purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "etsy"
 },
 {
  "id": "studio:walmart",
  "name": "Walmart",
  "aliases": [
   "wal-mart",
   "walmart",
   "wm supercenter",
   "walmart.com",
   "walmart grocery",
   "walmart plus",
   "walmart store",
   "walmart ecommerce",
   "walmart neighborhood market",
   "walmart purchase",
   "wm supercentre",
   "wm superctr",
   "wal mart supercentre"
  ],
  "negativeAliases": [
   "sam club",
   "sams club"
  ],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "walmart"
 },
 {
  "id": "studio:costco",
  "name": "Costco",
  "aliases": [
   "costco",
   "costco whse",
   "costco wholesale",
   "costco.com",
   "costco purchase",
   "costco whsl",
   "costco entrepot"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "costco"
 },
 {
  "id": "studio:best_buy",
  "name": "Best Buy",
  "aliases": [
   "best buy",
   "bestbuy",
   "bestbuy.com",
   "bbym",
   "best buy mht",
   "best buy purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "best_buy"
 },
 {
  "id": "studio:ikea",
  "name": "IKEA",
  "aliases": [
   "ikea",
   "ikea usa",
   "ikea.com",
   "ikea north america",
   "ikea purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "ikea"
 },
 {
  "id": "studio:staples",
  "name": "Staples",
  "aliases": [
   "staples",
   "staples.com",
   "staples direct",
   "staples purchase",
   "bureau en gros"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "staples"
 },
 {
  "id": "studio:sephora",
  "name": "Sephora",
  "aliases": [
   "sephora",
   "sephora.com",
   "sephora usa",
   "sephora purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "sephora"
 },
 {
  "id": "studio:nike",
  "name": "Nike",
  "aliases": [
   "nike",
   "nike.com",
   "nike store",
   "nike digital",
   "snkrs",
   "nike purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "nike"
 },
 {
  "id": "studio:adidas",
  "name": "Adidas",
  "aliases": [
   "adidas",
   "adidas.com",
   "adidas retail",
   "adidas purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "adidas"
 },
 {
  "id": "studio:zara",
  "name": "Zara",
  "aliases": [
   "zara",
   "zara.com",
   "zara usa",
   "zara purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "zara"
 },
 {
  "id": "studio:hm",
  "name": "H&M",
  "aliases": [
   "h&m",
   "h and m",
   "hm.com",
   "hennes mauritz",
   "h m",
   "handm",
   "handm purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "hm"
 },
 {
  "id": "studio:uniqlo",
  "name": "UNIQLO",
  "aliases": [
   "uniqlo",
   "uniqlo.com",
   "uniqlo usa",
   "uniqlo purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "uniqlo"
 },
 {
  "id": "studio:old_navy",
  "name": "Old Navy",
  "aliases": [
   "old navy",
   "oldnavy",
   "oldnavy.com",
   "gap old navy",
   "old navy purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "old_navy"
 },
 {
  "id": "studio:lululemon",
  "name": "lululemon",
  "aliases": [
   "lululemon",
   "lulu lemon",
   "lululemon.com",
   "lululemon purchase"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "lululemon"
 },
 {
  "id": "studio:instacart",
  "name": "Instacart",
  "aliases": [
   "instacart",
   "instacart.com",
   "instacart help",
   "maplebear instacart",
   "instacart grocery"
  ],
  "negativeAliases": [],
  "category": "Groceries",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "instacart"
 },
 {
  "id": "studio:starbucks",
  "name": "Starbucks",
  "aliases": [
   "starbucks",
   "starbucks store",
   "sbux",
   "starbucks card reload",
   "starbucks coffee"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "starbucks"
 },
 {
  "id": "studio:burger_king",
  "name": "Burger King",
  "aliases": [
   "burger king",
   "bk restaurant",
   "burgerking"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "burger_king"
 },
 {
  "id": "studio:wendys",
  "name": "Wendy's",
  "aliases": [
   "wendys",
   "wendy s",
   "wendy's",
   "wendys mobile"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "wendys"
 },
 {
  "id": "studio:taco_bell",
  "name": "Taco Bell",
  "aliases": [
   "taco bell",
   "tacobell",
   "taco bell mobile"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "taco_bell"
 },
 {
  "id": "studio:dominos",
  "name": "Domino's",
  "aliases": [
   "dominos",
   "domino s",
   "domino's",
   "dominos pizza",
   "domino pizza"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "dominos"
 },
 {
  "id": "studio:pizza_hut",
  "name": "Pizza Hut",
  "aliases": [
   "pizza hut",
   "pizzahut",
   "pizza hut online"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "pizza_hut"
 },
 {
  "id": "studio:kfc",
  "name": "KFC",
  "aliases": [
   "kfc",
   "kentucky fried chicken",
   "poulet frit kentucky"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "kfc"
 },
 {
  "id": "studio:doordash",
  "name": "DoorDash",
  "aliases": [
   "doordash",
   "door dash",
   "dd doordash"
  ],
  "negativeAliases": [
   "dashpass",
   "dash pass"
  ],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "doordash",
  "prefixes": [
   "doordash",
   "dd doordash"
  ],
  "note": "Delivery-platform name; check whether this was food, groceries or another purchase."
 },
 {
  "id": "studio:uber_eats",
  "name": "Uber Eats",
  "aliases": [
   "uber eats",
   "ubereats",
   "uber *eats",
   "help.uber.com eats",
   "postmates"
  ],
  "negativeAliases": [
   "uber trip"
  ],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "uber_eats"
 },
 {
  "id": "studio:shell",
  "name": "Shell",
  "aliases": [
   "shell",
   "shell oil",
   "shell service station",
   "shell gasoline",
   "shell gas"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "shell"
 },
 {
  "id": "studio:chevron",
  "name": "Chevron",
  "aliases": [
   "chevron",
   "chevron texaco",
   "chevron service",
   "chevron gas"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "chevron"
 },
 {
  "id": "studio:seven_eleven",
  "name": "7-Eleven",
  "aliases": [
   "7-eleven",
   "7 eleven",
   "seven eleven",
   "7eleven"
  ],
  "negativeAliases": [
   "wawa"
  ],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "seven_eleven"
 },
 {
  "id": "studio:circle_k",
  "name": "Circle K",
  "aliases": [
   "circle k",
   "circlek",
   "circle k stores"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "circle_k",
  "note": "Convenience retailer; use Transport only for a fuel purchase."
 },
 {
  "id": "studio:uber",
  "name": "Uber",
  "aliases": [
   "uber trip",
   "uber *trip",
   "uber help.uber.com",
   "help.uber.com",
   "uber technologies",
   "uber ride",
   "uber bv",
   "uber"
  ],
  "negativeAliases": [
   "uber eats",
   "ubereats",
   "eats",
   "uber one",
   "uberone"
  ],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "uber"
 },
 {
  "id": "studio:lyft",
  "name": "Lyft",
  "aliases": [
   "lyft",
   "lyft ride",
   "lyft *ride",
   "lyft bikes",
   "lyft scooter"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "lyft",
  "evidenceUrl": "https://help.lyft.com/hc/en-us/all/articles/115012926167-Temporary-authorizations"
 },
 {
  "id": "studio:hertz",
  "name": "Hertz",
  "aliases": [
   "hertz",
   "hertz rent-a-car",
   "hertz rental",
   "hertz car rental"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "hertz"
 },
 {
  "id": "studio:enterprise",
  "name": "Enterprise Rent-A-Car",
  "aliases": [
   "enterprise rent",
   "enterprise car",
   "enterprise rent-a-car",
   "erac",
   "enterprise car rental"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "enterprise"
 },
 {
  "id": "studio:avis",
  "name": "Avis",
  "aliases": [
   "avis",
   "avis rent a car",
   "avis car rental"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "avis"
 },
 {
  "id": "studio:netflix",
  "name": "Netflix",
  "aliases": [
   "netflix",
   "netflix.com",
   "netflix 866",
   "netflix subscription"
  ],
  "negativeAliases": [],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "netflix"
 },
 {
  "id": "studio:spotify",
  "name": "Spotify",
  "aliases": [
   "spotify",
   "spotify usa",
   "spotify p",
   "spotify premium"
  ],
  "negativeAliases": [],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "spotify"
 },
 {
  "id": "studio:disney_plus",
  "name": "Disney+",
  "aliases": [
   "disney plus",
   "disneyplus",
   "disney streaming",
   "disney bundle"
  ],
  "negativeAliases": [],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "disney_plus"
 },
 {
  "id": "studio:audible",
  "name": "Audible",
  "aliases": [
   "audible",
   "audible.com",
   "amzn audible",
   "audible membership"
  ],
  "negativeAliases": [],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "audible"
 },
 {
  "id": "studio:openai",
  "name": "OpenAI",
  "aliases": [
   "openai",
   "openai api",
   "openai subscription"
  ],
  "negativeAliases": [],
  "category": "Other",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "openai",
  "note": "OpenAI service identified. API usage and ChatGPT subscriptions have separate billing; check the service purchased.",
  "evidenceUrl": "https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform"
 },
 {
  "id": "studio:western_union",
  "name": "Western Union",
  "aliases": [
   "western union",
   "westernunion",
   "wu money transfer",
   "western union transfer"
  ],
  "negativeAliases": [],
  "category": "Other",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "western_union",
  "note": "Money-transfer provider identified. Choose the purpose of this payment; it is not automatically a transfer between your own accounts."
 },
 {
  "id": "studio:remitly",
  "name": "Remitly",
  "aliases": [
   "remitly",
   "remitly transfer",
   "remitly inc"
  ],
  "negativeAliases": [],
  "category": "Other",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "remitly",
  "note": "Money-transfer provider identified. Choose the purpose of this payment; it is not automatically a transfer between your own accounts."
 },
 {
  "id": "studio:moneygram",
  "name": "MoneyGram",
  "aliases": [
   "moneygram",
   "money gram",
   "moneygram online",
   "moneygram transfer"
  ],
  "negativeAliases": [],
  "category": "Other",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "moneygram",
  "note": "Money-transfer provider identified. Choose the purpose of this payment; it is not automatically a transfer between your own accounts.",
  "evidenceUrl": "https://www.moneygram.com/ca/en"
 },
 {
  "id": "studio:dollar_tree",
  "name": "Dollar Tree",
  "aliases": [
   "dollar tree",
   "dollartree",
   "dollar tr",
   "dollar tree stores"
  ],
  "negativeAliases": [],
  "category": "Shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "dollar_tree"
 },
 {
  "id": "studio:tim_hortons",
  "name": "Tim Hortons",
  "aliases": [
   "tim hortons",
   "tim horton s",
   "timhortons",
   "tim hortons us",
   "tim horton",
   "tim hortns"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "tim_hortons"
 },
 {
  "id": "studio:ticketmaster",
  "name": "Ticketmaster",
  "aliases": [
   "ticketmaster",
   "ticketmaster.com",
   "tm ticketmaster",
   "ticketmaster events",
   "ticketmstr"
  ],
  "negativeAliases": [],
  "category": "Recreation",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "ticketmaster"
 },
 {
  "id": "studio:eventbrite",
  "name": "Eventbrite",
  "aliases": [
   "eventbrite",
   "eventbrite.com",
   "eventbrite inc",
   "eb *eventbrite"
  ],
  "negativeAliases": [],
  "category": "Recreation",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "eventbrite"
 },
 {
  "id": "studio:duolingo",
  "name": "Duolingo",
  "aliases": [
   "duolingo",
   "duolingo.com",
   "duolingo super",
   "duolingo plus"
  ],
  "negativeAliases": [],
  "category": "Education & training",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "duolingo"
 },
 {
  "id": "studio:bmo",
  "name": "BMO",
  "aliases": [
   "bmo harris",
   "bmo harris bank",
   "bmo bank",
   "bmo bank na",
   "bmo financial",
   "bmo harris bk",
   "bmo",
   "bank of montreal"
  ],
  "negativeAliases": [],
  "category": "Other",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "bmo",
  "evidenceUrl": "https://www.bmo.com/en-ca/main/personal/legal/",
  "note": "Bank identified, but this description does not show whether the payment was a card settlement, loan payment or something else. Choose its purpose."
 },
 {
  "id": "studio:walmart_vision_center",
  "name": "Walmart Vision Center",
  "aliases": [
   "walmart vision",
   "walmart vision center",
   "walmart optical",
   "wal-mart vision",
   "walmart vision ctr"
  ],
  "negativeAliases": [],
  "category": "Health & care",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "walmart_vision_center"
 },
 {
  "id": "studio:costco_optical",
  "name": "Costco Optical",
  "aliases": [
   "costco optical",
   "costco vision",
   "costco optical #",
   "costco hearing",
   "costco hearing aid",
   "centre d'optique costco"
  ],
  "negativeAliases": [],
  "category": "Health & care",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "costco_optical"
 },
 {
  "id": "studio:apple_tv_plus",
  "name": "Apple TV+",
  "aliases": [
   "apple tv+",
   "apple tv plus",
   "apple tv subscription",
   "appletv+",
   "apple one"
  ],
  "negativeAliases": [],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "apple_tv_plus"
 },
 {
  "id": "studio:apple_music",
  "name": "Apple Music",
  "aliases": [
   "apple music",
   "applemusic",
   "apple music subscription",
   "apple music family"
  ],
  "negativeAliases": [],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "apple_music"
 },
 {
  "id": "studio:amazon_music",
  "name": "Amazon Music Unlimited",
  "aliases": [
   "amazon music",
   "amazon music unlimited",
   "amzn music",
   "amazon music unltd"
  ],
  "negativeAliases": [],
  "category": "Subscriptions",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "amazon_music"
 },
 {
  "id": "studio:impark",
  "name": "Impark",
  "aliases": [
   "impark",
   "imperial parking",
   "impark.com",
   "impark #",
   "impark parking"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "impark"
 },
 {
  "id": "studio:diamond_parking",
  "name": "Diamond Parking",
  "aliases": [
   "diamond parking",
   "diamondparking",
   "diamond parking #",
   "diamond parking service"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "diamond_parking"
 },
 {
  "id": "official:dashpass",
  "name": "DoorDash DashPass",
  "aliases": [
   "doordash dashpass",
   "doordashdashpass",
   "dashpass",
   "dash pass",
   "doordash dash pass"
  ],
  "category": "Subscriptions",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://help.doordash.com/en-ca/consumers/article/what-is-dashpass",
  "note": "DashPass is a membership charge, separate from individual orders.",
  "negativeAliases": []
 },
 {
  "id": "official:uber_one",
  "name": "Uber One",
  "aliases": [
   "uber one",
   "uberone"
  ],
  "category": "Subscriptions",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://help.uber.com/riders/article/what-is-uber-one?nodeId=301585b0-ff5b-4612-b6e8-07bf4126c833",
  "note": "Uber One is a paid membership, separate from rides and food orders.",
  "negativeAliases": []
 },
 {
  "id": "official:chatgpt",
  "name": "ChatGPT",
  "aliases": [
   "chatgpt",
   "chat gpt"
  ],
  "category": "Subscriptions",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform",
  "note": "ChatGPT subscription wording; API usage is billed separately.",
  "negativeAliases": [
   "api"
  ]
 },
 {
  "id": "official:apple_billing",
  "name": "Apple billing",
  "aliases": [
   "apple.com/bill",
   "apple com bill",
   "itunes.com/bill",
   "itunes com bill"
  ],
  "category": "Other",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://support.apple.com/en-ca/120164",
  "note": "Apple billing can cover apps, content and subscriptions. Check purchase history before choosing a category.",
  "negativeAliases": []
 },
 {
  "id": "official:pc_express",
  "name": "PC Express",
  "aliases": [
   "pc express",
   "pcexpress"
  ],
  "category": "Groceries",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.pcexpress.ca/social",
  "note": "PC Express grocery service. Check the items purchased.",
  "negativeAliases": [
   "pc express pass",
   "pcexpress pass"
  ]
 },
 {
  "id": "official:pc_express_pass",
  "name": "PC Express Pass",
  "aliases": [
   "pc express pass",
   "pcexpress pass"
  ],
  "category": "Subscriptions",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.realcanadiansuperstore.ca/en/pc-express-pass-signup",
  "note": "PC Express Pass is a delivery/pickup subscription, separate from grocery purchases.",
  "negativeAliases": []
 },
 {
  "id": "official:hw_produce",
  "name": "H&W Produce",
  "aliases": [
   "h & w produce",
   "h and w produce",
   "hw produce"
  ],
  "category": "Groceries",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://handwproduce.com/",
  "note": "Produce retailer.",
  "negativeAliases": []
 },
 {
  "id": "official:telus",
  "name": "TELUS",
  "aliases": [
   "telus",
   "telus comm",
   "telus communications",
   "telus mobility"
  ],
  "category": "Utilities",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.telus.com/en/support/article/how-to-pay-your-bill",
  "note": "TELUS service payment. Check whether it relates to phone, internet or another service.",
  "negativeAliases": [
   "telus health"
  ]
 },
 {
  "id": "official:ci_investment_services",
  "name": "CI Investment Services",
  "aliases": [
   "ci investment services",
   "ci inv services"
  ],
  "category": "Investments",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.cifinancial.com/ci-is/ca/en/about-us.html",
  "note": "Investment-dealer name matched. Confirm the movement; fees and investment income need their own categories.",
  "negativeAliases": []
 },
 {
  "id": "official:td_waterhouse",
  "name": "TD Waterhouse / TD Direct Investing",
  "aliases": [
   "td waterhouse",
   "td direct investing"
  ],
  "category": "Investments",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.td.com/ca/en/investing/direct-investing/direct-investing-vs-easytrade",
  "note": "Brokerage name matched. Confirm the movement; fees and investment income need their own categories.",
  "negativeAliases": []
 },
 {
  "id": "official:edmonton_taxes",
  "name": "City of Edmonton property taxes",
  "aliases": [
   "coe edmtaxes",
   "edmonton taxes",
   "city of edmonton taxes"
  ],
  "category": "Taxes",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.edmonton.ca/residential_neighbourhoods/property-taxes",
  "note": "Municipal-tax wording. Banks use different payee abbreviations; verify against the tax bill.",
  "negativeAliases": []
 },
 {
  "id": "official:costco_gas",
  "name": "Costco Gasoline",
  "aliases": [
   "costco gas",
   "costco gasoline",
   "costco fuel",
   "essence costco",
   "costco gas stn"
  ],
  "category": "Transport",
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.costco.ca/w/-/ab/edmonton/154",
  "note": "Costco fuel-station wording, separate from warehouse shopping.",
  "negativeAliases": []
 },
 {
  "id": "official:presto_contactless",
  "name": "PRESTO contactless",
  "category": "Transport",
  "aliases": [
   "presto fare",
   "presto unpaid fare",
   "presto inspection"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.prestocard.ca/en/help-centre/help-by-topic/faq?type=prestoContactless"
 },
 {
  "id": "official:hotspot_parking",
  "name": "HotSpot Parking",
  "category": "Transport",
  "aliases": [
   "hotspot parking"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.edmonton.ca/programs_services/apps_mobile/hotspot-parking-app"
 },
 {
  "id": "official:bc_hydro",
  "name": "BC Hydro",
  "category": "Utilities",
  "aliases": [
   "bc hydro"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://app.bchydro.com/accounts-billing/bill-payment/ways-to-pay.html"
 },
 {
  "id": "official:hydro_one_networks",
  "name": "Hydro One Networks",
  "category": "Utilities",
  "aliases": [
   "hydro one networks",
   "hydroonenetworks"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.hydroone.com/rates-and-billing/billing-and-payments"
 },
 {
  "id": "official:freedom_mobile",
  "name": "Freedom Mobile",
  "category": "Utilities",
  "aliases": [
   "freedom mobile"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.freedommobile.ca/en-CA/support/about-payment-options"
 },
 {
  "id": "official:encor",
  "name": "Encor by EPCOR",
  "category": "Utilities",
  "aliases": [
   "encor by epcor",
   "encor commercial"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.epcor.com/content/dam/epcor/encor-marketing/documents/encor-commercial-bill-example.pdf#page=2"
 },
 {
  "id": "official:toronto_property_tax",
  "name": "City of Toronto property tax",
  "category": "Taxes",
  "aliases": [
   "toronto city of property taxes",
   "toronto city of property tax",
   "city of toronto tax",
   "city of toronto property taxes",
   "toronto city property taxes"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.toronto.ca/services-payments/property-taxes-utilities/making-online-payments/"
 },
 {
  "id": "official:toronto_utility",
  "name": "City of Toronto utilities",
  "category": "Utilities",
  "aliases": [
   "toronto city of utility",
   "city of toronto utility",
   "toronto city utility bill"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.toronto.ca/services-payments/property-taxes-utilities/making-online-payments/"
 },
 {
  "id": "official:ualberta_tuition",
  "name": "University of Alberta tuition",
  "category": "Education & training",
  "aliases": [
   "university of alberta tuition fees"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.ualberta.ca/en/registrar/media-library/registration-and-courses/2024-01-12_studentfinancialsguide.pdf#page=14"
 },
 {
  "id": "official:ualberta_room_board",
  "name": "University of Alberta residence and meal plan",
  "category": "Other",
  "aliases": [
   "university of alberta residence and meal plan"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.ualberta.ca/en/registrar/media-library/registration-and-courses/2024-01-12_studentfinancialsguide.pdf#page=14"
 },
 {
  "id": "official:ucalgary_tuition",
  "name": "University of Calgary tuition",
  "category": "Education & training",
  "aliases": [
   "university of calgary tuition"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.ucalgary.ca/registrar/finances/pay-your-fees"
 },
 {
  "id": "official:ucalgary_residence",
  "name": "University of Calgary residence",
  "category": "Housing",
  "aliases": [
   "university of calgary residence",
   "university of calgary res",
   "univ of calgary residence fee"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.ucalgary.ca/registrar/finances/pay-your-fees"
 },
 {
  "id": "official:ubc_tuition",
  "name": "UBC tuition",
  "category": "Education & training",
  "aliases": [
   "ubc tuition"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://students.ubc.ca/finances/tuition-fees/paying-tuition/"
 },
 {
  "id": "official:google_devices",
  "name": "Google Store devices",
  "category": "Shopping",
  "aliases": [
   "google devices",
   "google google store"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://support.google.com/paymentscenter/answer/9003663"
 },
 {
  "id": "official:google_play_credit",
  "name": "Google Play balance",
  "category": "Other",
  "aliases": [
   "google play credit"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://support.google.com/paymentscenter/answer/9003663"
 },
 {
  "id": "studio:air_canada",
  "name": "Air Canada",
  "aliases": [
   "air canada",
   "aircanada",
   "aircanada.com",
   "air canada rouge"
  ],
  "negativeAliases": [
   "air canada vacations",
   "air canada centre",
   "air canada foundation",
   "air canada pilots",
   "air canada credit card"
  ],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "air_canada"
 },
 {
  "id": "studio:chipotle",
  "name": "Chipotle",
  "aliases": [
   "chipotle mexican grill",
   "chipotle online"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "chipotle"
 },
 {
  "id": "studio:chick_fil_a",
  "name": "Chick-fil-A",
  "aliases": [
   "chick-fil-a",
   "chickfila",
   "cfarestaurant"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "chick_fil_a"
 },
 {
  "id": "studio:papa_johns",
  "name": "Papa John's",
  "aliases": [
   "papa johns",
   "papajohns",
   "papa john s"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "papa_johns"
 },
 {
  "id": "studio:popeyes",
  "name": "Popeyes",
  "aliases": [
   "popeyes chicken",
   "popeyes louisiana kitchen"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "popeyes"
 },
 {
  "id": "studio:panda_express",
  "name": "Panda Express",
  "aliases": [
   "panda express",
   "panda exp"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "panda_express"
 },
 {
  "id": "studio:arbys",
  "name": "Arby's",
  "aliases": [
   "arbys",
   "arby s",
   "arbys restaurant"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "arbys"
 },
 {
  "id": "studio:dairy_queen",
  "name": "Dairy Queen",
  "aliases": [
   "dairy queen",
   "dairy queen ltd",
   "dairyqueen.com"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "dairy_queen"
 },
 {
  "id": "studio:little_caesars",
  "name": "Little Caesars",
  "aliases": [
   "little caesars",
   "littlecaesars.com"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "little_caesars"
 },
 {
  "id": "studio:baskin_robbins",
  "name": "Baskin-Robbins",
  "aliases": [
   "baskin robbins",
   "baskinrobbins"
  ],
  "negativeAliases": [],
  "category": "Dining & shopping",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "baskin_robbins"
 },
 {
  "id": "studio:national_car_rental",
  "name": "National Car Rental",
  "aliases": [
   "national car rental",
   "national rent a car",
   "nationalcar.com"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "national_car_rental"
 },
 {
  "id": "studio:alamo_rent_a_car",
  "name": "Alamo Rent A Car",
  "aliases": [
   "alamo rent a car",
   "alamo car rental",
   "alamo rac"
  ],
  "negativeAliases": [
   "alamo drafthouse"
  ],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "alamo_rent_a_car"
 },
 {
  "id": "studio:dollar_rent_a_car",
  "name": "Dollar Rent A Car",
  "aliases": [
   "dollar rent a car",
   "dollar car rental",
   "dollar rac"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "dollar_rent_a_car"
 },
 {
  "id": "studio:thrifty_car_rental",
  "name": "Thrifty Car Rental",
  "aliases": [
   "thrifty car rental",
   "thrifty rent a car",
   "thrifty rac"
  ],
  "negativeAliases": [],
  "category": "Transport",
  "sourceName": "Merchant Studio",
  "sourceUrl": "https://github.com/jtvargas/merchant-studio",
  "sourceId": "thrifty_car_rental"
 },
 {
  "id": "official:food_basics",
  "name": "Food Basics",
  "category": "Groceries",
  "aliases": [
   "Food Basics",
   "FoodBasics"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.corpo.metro.ca/en/about-us/food.html"
 },
 {
  "id": "official:super_c",
  "name": "Super C",
  "category": "Groceries",
  "aliases": [
   "Super C alimentation",
   "Marché Super C",
   "Super C épicerie"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.corpo.metro.ca/en/about-us/food.html",
  "numberedAliases": [
   "SUPER C"
  ]
 },
 {
  "id": "official:marche_richelieu",
  "name": "Marché Richelieu",
  "category": "Groceries",
  "aliases": [
   "Marché Richelieu"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.corpo.metro.ca/en/about-us/food.html"
 },
 {
  "id": "official:marche_ami",
  "name": "Marché Ami",
  "category": "Groceries",
  "aliases": [
   "Marché Ami"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.corpo.metro.ca/en/about-us/food.html"
 },
 {
  "id": "official:metro_pharmacy",
  "name": "Metro Pharmacy",
  "category": "Health & care",
  "aliases": [
   "Metro Pharmacy",
   "Pharmacie Metro"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.corpo.metro.ca/en/about-us/pharmacy.html"
 },
 {
  "id": "official:food_basics_pharmacy",
  "name": "Food Basics Pharmacy",
  "category": "Health & care",
  "aliases": [
   "Food Basics Pharmacy",
   "Food Basics Pharm"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.corpo.metro.ca/en/about-us/pharmacy.html"
 },
 {
  "id": "official:buy_low_foods",
  "name": "Buy-Low Foods",
  "category": "Groceries",
  "aliases": [
   "Buy-Low Foods",
   "Buylow Foods"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://pattisonfoodgroup.com/retail-banners/"
 },
 {
  "id": "official:nesters_market",
  "name": "Nesters Market",
  "category": "Groceries",
  "aliases": [
   "Nesters Market"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://pattisonfoodgroup.com/retail-banners/"
 },
 {
  "id": "official:pricesmart_foods",
  "name": "PriceSmart Foods",
  "category": "Groceries",
  "aliases": [
   "PriceSmart Foods",
   "Price Smart Foods"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://pattisonfoodgroup.com/retail-banners/"
 },
 {
  "id": "official:natures_fare",
  "name": "Nature’s Fare Markets",
  "category": "Groceries",
  "aliases": [
   "Natures Fare Markets",
   "Natures Fare Market"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://pattisonfoodgroup.com/retail-banners/"
 },
 {
  "id": "official:meinhardt",
  "name": "Meinhardt Fine Foods",
  "category": "Groceries",
  "aliases": [
   "Meinhardt Fine Foods",
   "Meinhardt Foods"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://pattisonfoodgroup.com/retail-banners/"
 },
 {
  "id": "official:atlantic_superstore",
  "name": "Real Atlantic Superstore",
  "category": "Groceries",
  "aliases": [
   "Real Atlantic Superstore",
   "Atlantic Superstore",
   "Atlantic Superstr"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.atlanticsuperstore.ca/en"
 },
 {
  "id": "official:northmart",
  "name": "NorthMart",
  "category": "Shopping",
  "aliases": [
   "NorthMart",
   "North Mart"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.northwest.ca/about-us/operations"
 },
 {
  "id": "official:northern_store",
  "name": "Northern Store",
  "category": "Shopping",
  "aliases": [
   "Northern Store",
   "Northern Stores"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://www.northwest.ca/about-us/operations"
 },
 {
  "id": "official:canadian_tire_bank",
  "name": "Canadian Tire Bank",
  "category": "Other",
  "aliases": [
   "Canadian Tire Bank",
   "Canadian Tire Mastercard",
   "Triangle Mastercard",
   "Canadian Tire Financial Services"
  ],
  "sourceName": "Official merchant or organization website",
  "sourceUrl": "https://triangle.canadiantire.ca/en/credit-cards/digital-banking.html"
 },
 {
  "id": "official:koodo_mobile",
  "name": "Koodo Mobile",
  "category": "Utilities",
  "aliases": [
   "Koodo Mobile",
   "KoodoMobile"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.koodomobile.com/en/help/how-pay-your-bill"
 },
 {
  "id": "official:atco_energy",
  "name": "ATCO Energy",
  "category": "Utilities",
  "aliases": [
   "ATCOenergy",
   "ATCO Energy"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.atcoenergy.com/customer-care/faq"
 },
 {
  "id": "official:enmax_energy",
  "name": "ENMAX Energy",
  "category": "Utilities",
  "aliases": [
   "Enmax Energy",
   "Enmax Easymax"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.enmax.com/customer-support/for-my-home/payment-options"
 },
 {
  "id": "official:manitoba_hydro",
  "name": "Manitoba Hydro",
  "category": "Utilities",
  "aliases": [
   "Manitoba Hydro",
   "ManitobaHydro"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.hydro.mb.ca/account/billing/payment/"
 },
 {
  "id": "official:saskenergy",
  "name": "SaskEnergy",
  "category": "Utilities",
  "aliases": [
   "SaskEnergy",
   "Sask Energy"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.saskenergy.com/manage-account/pay-your-bill"
 },
 {
  "id": "official:ns_power",
  "name": "Nova Scotia Power",
  "category": "Utilities",
  "aliases": [
   "Nova Scotia Power",
   "NS Power Inc"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.nspower.ca/ways-to-pay"
 },
 {
  "id": "official:hydro_quebec",
  "name": "Hydro-Québec",
  "category": "Utilities",
  "aliases": [
   "Hydro-Québec",
   "HydroQuebec"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.hydroquebec.com/residential/customer-space/payment/payment-options.html"
 },
 {
  "id": "official:toronto_hydro",
  "name": "Toronto Hydro-Electric System",
  "category": "Utilities",
  "aliases": [
   "Toronto Hydro Electric System",
   "Toronto Hydro Electric",
   "Toronto Hydro"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.torontohydro.com/for-home/ways-to-pay"
 },
 {
  "id": "official:ottawa_water",
  "name": "City of Ottawa water",
  "category": "Utilities",
  "aliases": [
   "City of Ottawa Water",
   "Ottawa City of Water"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://ottawa.ca/en/living-ottawa/water-utility-bills/pay-your-water-utility-bill/how-pay-your-water-utility-bill"
 },
 {
  "id": "official:ottawa_tax",
  "name": "City of Ottawa property tax",
  "category": "Taxes",
  "aliases": [
   "Ottawa Property Taxes",
   "Ottawa Property Tax"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://ottawa.ca/en/pay-through-financial-institution"
 },
 {
  "id": "official:calgary_tax",
  "name": "City of Calgary property tax",
  "category": "Taxes",
  "aliases": [
   "Calgary City of Property Tax",
   "Calgary Property Tax"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://www.calgary.ca/content/dam/www/cfod/finance/documents/property-tax/tax-bill-sample.pdf#page=2"
 },
 {
  "id": "official:vancouver_tax",
  "name": "City of Vancouver property tax",
  "category": "Taxes",
  "aliases": [
   "Vancouver City Prop Tax",
   "Vancouver Property Taxes",
   "Vancouver Property Tax",
   "Vancouver City of Tax",
   "Vancouver City of Taxes",
   "Vancouver City of Property Taxes",
   "City of Vancouver Property Tax"
  ],
  "sourceName": "Official payment guide",
  "sourceUrl": "https://vancouver.ca/home-property-development/pay-through-bank-and-credit-union.aspx"
 }
];
root.ResetMerchantExtras={rules,version:'4f495fbc63a89c9ed8b9faac318d4826e29508d8'};
})(typeof window!=='undefined'?window:globalThis);


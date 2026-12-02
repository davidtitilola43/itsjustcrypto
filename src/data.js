// Edition content. Update this file each week, then run `npm run build`.

export const EDITION = {
  weekOf: 'Week of 2 December 2026',
};

export const PERSONAS = [
  { id: 'students', label: 'Students', note: 'Five minutes a week and you can hold your own in any crypto conversation, from seminars to group chats.' },
  { id: 'pros', label: 'Young professionals', note: 'Know what moved and why before your colleagues bring it up, without wading through hype.' },
  { id: 'accountants', label: 'Accountants', note: 'Each edition flags what market and regulatory moves mean for valuations, audits and year-end.' },
  { id: 'curious', label: 'Just curious', note: 'No jargon and no price tips. Just what happened, in plain English, and why you might care.' },
];

export const SNAPSHOT = {
  btc: {
    label: 'BTC',
    name: 'Bitcoin',
    headline: '$59.3k',
    change: '−23.6% Nov',
    points: [
      { d: '1 Nov', v: 77582, note: 'Month open' },
      { d: '4 Nov', v: 80000, note: 'Briefly above $80k' },
      { d: '7 Nov', v: 73708, note: 'Post-midterms low' },
      { d: '21 Nov', v: 55100, note: 'Cycle low (approx.)' },
      { d: '30 Nov', v: 59269, note: 'Month close' },
    ],
  },
  eth: {
    label: 'ETH',
    name: 'Ether',
    headline: '~$1.67k',
    change: '−26.9% Nov',
    points: [
      { d: '1 Nov', v: 2280, note: 'Month open (approx.)' },
      { d: '7 Nov', v: 2223, note: 'Two-month low' },
      { d: '30 Nov', v: 1665, note: 'Month close (approx.)' },
    ],
  },
  stats: [
    { k: 'Spot BTC ETF outflows, Nov', v: '$4.71bn', tone: 'amber' },
    { k: 'Total crypto market', v: '~$2.07tn', tone: 'ink' },
    { k: 'BTC vs Oct 2025 high', v: '−53%', tone: 'amber' },
  ],
};

export const LEAD = {
  eyebrow: 'Markets · Lead story',
  stat: '−23.6%',
  statLabel: "Bitcoin's fall in November, its worst month since 2022",
  bars: [
    { label: '1 Nov open', value: 77582, display: '$77,582', tone: 'muted' },
    { label: '21 Nov low', value: 55100, display: '~$55,100', tone: 'amber' },
    { label: '30 Nov close', value: 59269, display: '$59,269', tone: 'amber' },
  ],
  meta: ['1–30 Nov 2026', '4 min read'],
  title: 'Bitcoin just had its worst month in four years',
  summary: [
    'Bitcoin started November at about $77,600 and finished it at about $59,300, a drop of 23.6%. At its lowest, on 21 November, it touched roughly $55,100. Ether did even worse, falling about 27%.',
    'Investors pulled a record $4.71 billion out of US spot bitcoin ETFs. The midterm results pointed to tougher rules, the Binance hack shook confidence, and traders who had borrowed to bet on crypto were forced to sell, pushing prices lower still.',
  ],
  more: [
    'For context, bitcoin’s record high was about $126,000 in October 2025, so it is now down more than half from the top. The whole crypto market is worth around $2.07 trillion. Stablecoins such as Tether and USDC held their $1 pegs through the drop.',
    'Analysts are split on what comes next. Some point out that sharp sell-offs after US elections have tended to mark the end of a selling wave. Others say a lasting recovery has not started, and that the Fed’s December rate decision is the next big test.',
  ],
  takeaway: 'Crypto can lose a quarter of its value in a month without anything being “broken”. Only put in money you could leave alone through a drop like this, and be wary of anyone telling you they know where the bottom is.',
  sources: [
    { label: 'Bitcoin Magazine', href: 'https://bitcoinmagazine.com/markets/bitcoin-price-trades-november-closes' },
    { label: 'Crypto Briefing', href: 'https://cryptobriefing.com/bitcoin-falls-23-november-2026-bear-market/' },
    { label: 'The Motley Fool', href: 'https://www.fool.com/investing/2026/11/20/bitcoin-fell-more-than-20-in-november-history-says-this-happens-next/' },
  ],
};

export const NUMBERS = [
  { v: '$4.71bn', l: 'record monthly outflow from US spot bitcoin ETFs', tone: 'amber' },
  { v: '~$55,100', l: "bitcoin's lowest point of the month, on 21 November", tone: 'ink' },
  { v: '3%', l: 'betting-market odds the CLARITY Act becomes law in 2026', tone: 'blue' },
  { v: '$1.9bn', l: 'of stolen Binance funds still not frozen', tone: 'green' },
];

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'politics', label: 'Politics', dot: 'bg-blue' },
  { id: 'laws', label: 'New laws', dot: 'bg-teal' },
  { id: 'markets', label: 'Markets', dot: 'bg-emerald' },
  { id: 'hacks', label: 'Hacks', dot: 'bg-amber' },
  { id: 'acct', label: 'For accountants', dot: 'bg-indigo' },
];

export const STORIES = [
  {
    id: 'clarity-2027',
    cat: 'politics',
    tag: 'Politics',
    date: 'Nov 2026',
    read: '3 min',
    title: "America's big crypto bill is almost certainly dead until 2027",
    dek: "After the midterms, even one of the CLARITY Act's own backers puts its chances this year at zero.",
    stats: [
      { v: '49–50', k: 'September Senate vote' },
      { v: '3 Jan', k: 'bill dies if not passed' },
      { v: '3%', k: 'betting-market odds' },
    ],
    body: [
      'The CLARITY Act would set out which US regulator oversees which tokens. It fell one vote short in the Senate in September, and the midterms made things worse. Republican senator Bernie Moreno, one of its backers, said there is “no scenario” in which it passes before the new Congress arrives, and put the odds at “zero”. House Financial Services chair French Hill called them “not high”.',
      'The short session before January is already crowded with government funding and defence bills. Two of the bill’s biggest Senate supporters, Cynthia Lummis and Thom Tillis, are also leaving. If nothing happens by 3 January, the bill dies and the new, Democrat-controlled Congress would have to start again.',
    ],
    takeaway: 'Without clear US rules, big banks and fund managers stay cautious, and that holds back the money that tends to push prices up. Expect any new law to look tougher on crypto than this one.',
    sources: [
      { label: 'Bitcoin Magazine', href: 'https://bitcoinmagazine.com/news/french-hill-clarity-act-unlikely-before' },
      { label: 'Forbes', href: 'https://www.forbes.com/sites/digital-assets/2026/11/11/the-clarity-act-is-effectively-tabled-until-january-after-a-49-50-senate-defeat-and-a-democratic-midterm-sweep/' },
      { label: 'Bit.com', href: 'https://www.bit.com/knowledge-hub/clarity-act-midterms' },
    ],
  },
  {
    id: 'binance-month-on',
    cat: 'hacks',
    tag: 'Hacks',
    date: '26 Nov',
    read: '2 min',
    title: "Binance is back to normal. The stolen billions aren't.",
    dek: 'A month after the $6.3bn hack, withdrawals are fully open again and the hackers are still moving money.',
    body: [
      'On 26 November Binance lifted its last withdrawal limits and said its recovery work was done. Customers were covered from Binance’s own funds. The stolen money is another story: about $2.8 billion has been frozen, but frozen isn’t the same as returned, and roughly $1.9 billion in bitcoin and ether is still free. The attacker moved another $35.5 million in ether on the same day Binance reopened.',
      'The US Justice Department has gone to court to seize more than $1.1 billion of the frozen USDC, and an Abu Dhabi court granted Binance a worldwide freezing order.',
    ],
    takeaway: 'Stablecoins like USDC can be frozen by their issuer, which helps after a hack. Bitcoin and ether can’t, which is why hackers swap into them as fast as they can.',
    sources: [
      { label: 'Crypto Times', href: 'https://www.cryptotimes.io/2026/11/27/binance-lifts-withdrawal-suspension-a-month-after-6-3b-hack/' },
      { label: 'Crypto Briefing', href: 'https://cryptobriefing.com/binance-hack-frozen-funds-recovery/' },
    ],
  },
  {
    id: 'tron-best',
    cat: 'markets',
    tag: 'Markets',
    date: 'Nov 2026',
    read: '2 min',
    title: 'November’s “best” coin lost 2%',
    dek: 'In a month like this, winning means falling the least. That was Tron.',
    stats: [
      { v: '−2%', k: 'Tron (TRX)' },
      { v: '−21.7%', k: 'BNB' },
      { v: '−26.9%', k: 'Ether' },
    ],
    body: [
      'Among the big coins, Tron held up best, slipping only about 2% while bitcoin lost nearly a quarter. Tron is used heavily to move stablecoins around, so its value leans less on speculation. Binance’s BNB was next best, and still fell more than 21%.',
      'A handful of tiny tokens jumped 40–75% in a week, but those were short bursts inside a falling market.',
    ],
    takeaway: 'Headlines about a coin “surging 70%” in a crash usually mean a small, thinly traded token. Gains like that can disappear as quickly as they came.',
    sources: [
      { label: "Today's Crypto News", href: 'https://www.todayscrypto.news/top-crypto-performers-of-november/' },
      { label: 'BeInCrypto', href: 'https://beincrypto.com/top-altcoins-final-week-november-2026/' },
    ],
  },
  {
    id: 'arkea',
    cat: 'hacks',
    tag: 'Hacks',
    date: 'Nov 2026',
    read: '2 min',
    title: 'November’s biggest crypto theft started at a French bank',
    dek: 'Attackers took about $133m from Crédit Mutuel Arkéa, then turned it into crypto.',
    body: [
      'Security firm PeckShield counted around $268 million lost across 64 crypto-linked incidents in November, and the Arkéa breach was the largest. In the crypto world itself, Brazilian exchange Mercado Bitcoin lost about $40–49 million, mostly through stolen keys, and the Chainflip protocol lost about $12.6 million through a flaw in software its validators relied on.',
    ],
    takeaway: 'Crypto has become the getaway car for traditional hacks too. That’s one reason regulators keep tightening the checks exchanges must run on who’s sending money.',
    sources: [
      { label: 'GN Crypto', href: 'https://www.gncrypto.news/news/arkea-133m-hack-led-november-crypto-thefts/' },
      { label: 'Halborn', href: 'https://www.halborn.com/blog/post/explained-the-chainflip-hack-november-2026' },
    ],
  },
  {
    id: 'fca-wisdomtree',
    cat: 'laws',
    tag: 'New laws · UK',
    date: '30 Nov',
    read: '2 min',
    title: 'Getting FCA approval for crypto is hard. WisdomTree just did it.',
    dek: 'The FCA has approved only 68 of 395 crypto applications it has assessed since 2020.',
    body: [
      'US fund manager WisdomTree won FCA crypto registration on 30 November, letting it grow its UK retail offering. That puts it in a small club: fewer than one in five firms that have applied since 2020 have got through.',
      'A tougher regime is on the way too. Firms can now apply for full authorisation, the window closes on 28 February 2027, and the new rules apply from 25 October 2027.',
    ],
    takeaway: 'Before you use a crypto app in the UK, check it’s on the FCA register. If it isn’t, you have far less protection if something goes wrong.',
    sources: [
      { label: 'crypto.news', href: 'https://crypto.news/wisdomtree-fca-uk-crypto-registration/' },
      { label: 'FCA', href: 'https://www.fca.org.uk/publications/policy-statements/cryptoasset-regime' },
    ],
  },
  {
    id: 'year-end',
    cat: 'acct',
    tag: 'For accountants',
    date: '31 Dec',
    read: '1 min',
    title: 'Year-end is coming, and November’s crash will show up in profit',
    dek: 'For companies with a 31 December year-end, crypto is now valued at year-end prices, and those prices are a lot lower.',
    body: [
      'Under US GAAP (ASU 2023-08), companies measure most crypto at fair value, and gains and losses go straight through profit. A company that held bitcoin through November takes the whole drop as a loss, even if it never sold a coin. Expect some ugly-looking results from crypto-holding companies in early 2027.',
    ],
    takeaway: 'If you’re on a December audit, crypto valuations, price sources and the cut-off time used for the 31 December price are going to get a lot of attention.',
    sources: [
      { label: 'Deloitte roadmap, ASC 350-60', href: 'https://dart.deloitte.com/USDART/home/codification/assets/asc350-60/roadmap-digital-assets/chapter-4-subsequent-measurement/4-2-crypto-assets-that-are' },
    ],
  },
];

export const HACKS = [
  { who: 'Binance', meta: '29 Oct · exchange', v: 6360, display: '$6.36bn' },
  { who: 'Bitget', meta: '24 Sep · exchange', v: 388, display: '$388m' },
  { who: 'Liquid Network', meta: '6 Sep · 85% returned', v: 319, display: '$319m' },
  { who: 'KelpDAO', meta: '19 Apr · DeFi', v: 292, display: '$292m' },
  { who: 'Drift Protocol', meta: '1 Apr · DeFi', v: 285, display: '$285m' },
  { who: 'Coldcard wallets', meta: '30 Jul · self-custody', v: 115, display: '$115m' },
];

export const DIARY = [
  { day: '9', mon: 'Dec', title: 'US interest rate decision', text: 'The Fed announces its last rate decision of the year, with new forecasts. Crypto has been trading on every hint about rates, so expect a big move either way.' },
  { day: '3', mon: 'Jan', title: 'New US Congress', text: 'The CLARITY Act dies if it hasn’t passed by now, and a Democrat-controlled Congress takes over the rulebook.' },
  { day: '28', mon: 'Feb', title: 'UK application deadline', text: 'The last day for crypto firms to apply to the FCA under the new UK regime, which applies in full from 25 October 2027.' },
];

export const LINKS = {
  substack: 'https://itsjustcrypto.substack.com',
  subscribe: 'https://itsjustcrypto.substack.com/subscribe',
  instagram: 'https://www.instagram.com/itsjust.crypto',
  linkedin: 'https://www.linkedin.com/in/davidtitilola43',
  email: 'itsjustcrypto101@gmail.com',
};

// Quiz: questions on this edition's stories. `a` is the index of the right answer.
export const QUIZ = [
  {
    q: 'Roughly how much did bitcoin fall in November 2026?',
    o: ['About 5%', 'About 12%', 'About 24%', 'About 50%'],
    a: 2,
    e: 'It fell 23.6%, from about $77,600 to about $59,300. Its worst month since 2022.',
  },
  {
    q: 'Which big coin held up best in November?',
    o: ['Ether', 'Tron', 'Solana', 'BNB'],
    a: 1,
    e: 'Tron slipped only about 2%, while ether lost nearly 27%.',
  },
  {
    q: 'What happens to the CLARITY Act if it hasn’t passed by 3 January?',
    o: ['It becomes law automatically', 'It goes to the Supreme Court', 'It dies and the new Congress has to start again', 'It moves to the UK'],
    a: 2,
    e: 'A bill that hasn’t passed when a Congress ends dies with it.',
  },
  {
    q: 'Why is frozen USDC easier to recover than stolen bitcoin?',
    o: ['USDC is worth more', 'Its issuer can freeze it', 'Bitcoin is untraceable', 'USDC is insured by the FCA'],
    a: 1,
    e: 'Stablecoin issuers can lock tokens. Nobody can freeze bitcoin, which is why hackers swap into it.',
  },
  {
    q: 'Roughly how many crypto applications has the FCA approved since 2020?',
    o: ['Fewer than 1 in 5', 'About half', 'Almost all of them', 'None yet'],
    a: 0,
    e: 'Just 68 of the 395 it has assessed, which is why WisdomTree’s approval made news.',
  },
];

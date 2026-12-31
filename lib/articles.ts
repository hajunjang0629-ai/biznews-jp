export interface Article {
  id: string;
  title: string;
  titleJa: string;
  summaryJa: string;
  bodyOriginal: string;
  bodyJa: string;
  source: string;
  sourceUrl: string;
  publishedAt: string;
  category: string;
  imageUrl?: string;
  readTime: number;
}

export const articles: Article[] = [
  {
    id: "learn-how-to-moneymaxx-in-the-new-year-4548e173",
    title: "Learn how to moneymaxx in the new year",
    titleJa: "Learn how to moneymaxx in the new year",
    summaryJa: "Join the MarketWatch Money Challenge to set yourself up for financial success in 2027.",
    bodyOriginal: `Join the MarketWatch Money Challenge to set yourself up for financial success in 2027.`,
    bodyJa: `Join the MarketWatch Money Challenge to set yourself up for financial success in 2027.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/moneymaxxing-in-the-new-year-a148260e?mod=mw_rss_topstories",
    publishedAt: "2026-12-31T14:16:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-39528048",
    readTime: 2,
  },
  {
    id: "here-are-the-amounts-you-need-to-save-by-67890f6f",
    title: "Here are the amounts you need to save — by income level — in 2027 if you want to be wealthy",
    titleJa: "Here are the amounts you need to save — by income level — in 2027 if you want to be wealthy",
    summaryJa: "The path starts with saving so much that it “hurts,” says one financial guru who retired at 34.",
    bodyOriginal: `The path starts with saving so much that it “hurts,” says one financial guru who retired at 34.`,
    bodyJa: `The path starts with saving so much that it “hurts,” says one financial guru who retired at 34.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/here-are-the-painful-amounts-you-need-to-save-in-2027-if-you-really-want-to-be-wealthy-15-wont-cut-it-ba1ab0f4?mod=mw_rss_topstories",
    publishedAt: "2026-12-31T14:12:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-98036692",
    readTime: 2,
  },
  {
    id: "nike-just-buy-it-for-less-says-mike-khou-6d23ae7e",
    title: "Nike: Just buy it — for less, says Mike Khouw",
    titleJa: "Nike: Just buy it — for less, says Mike Khouw",
    summaryJa: "Many years ago, \"Options Action\" featured a guest star, my son Sam, whose closing trade idea was to \"Buy Nike shoes, not Nike stock.\" Out of the mouths of babes.Since Q4 of 2021, Nike has been the second worst performing large-cap stock, trailing only Rivian. Closing out 2026 near $33.42—down roughly 47% on the year and more than 80% off its all-time high — Nike has become one of the market's most polarizing turnaround stories. Fiscal Q2 2027 revenue fell 11% year over year to $11 billion, earni",
    bodyOriginal: `Many years ago, "Options Action" featured a guest star, my son Sam, whose closing trade idea was to "Buy Nike shoes, not Nike stock." Out of the mouths of babes.
Since Q4 of 2021, Nike has been the second worst performing large-cap stock, trailing only Rivian. Closing out 2026 near $33.42—down roughly 47% on the year and more than 80% off its all-time high — Nike has become one of the market's most polarizing turnaround stories. Fiscal Q2 2027 revenue fell 11% year over year to $11 billion, earnings per share dropped 30% to $0.37, and sales declined across every major geography, including a 10th consecutive quarterly drop in Greater China. Management hasn’t painted a rosy picture, guiding to high-single-digit revenue declines through fiscal 2027 and signaling that top-line growth may not return until fiscal 2029.
Beneath the top-line contraction, a viable core business remains. Despite a ~$9 billion decline in annual revenues in the past three years, Nike remains profitable and cash-flow positive, generating $2.18 billion in fiscal 2026 free cash flow, and sell-side consensus projects a rebound toward $2.7 billion in fiscal 2027, putting the stock near ~5% anticipated free cash flow yield on its ~$50 billion market cap. Gross margins ticked up 20 basis points to 40.8% last quarter (generally, as companies shrink, so do margins, as overhead often doesn’t compress as quickly as sales do), inventories are down 3%, and the company holds $7.1 billion in cash and short-term investments.
Most importantly, Nike is actively reversing the strategic blunder that caused its slide: former CEO John Donahoe’s aggressive pivot to Direct-to-Consumer (DTC) that alienated wholesale partners and ceded shelf space to rivals. Now led by 32-year Nike veteran Elliott Hill, the company is rebuilding its wholesale relationships (re-engaging Foot Locker, Macy’s, and Amazon) and refocusing on grassroots performance sport.
When a turnaround is likely to be muted and prolonged rather than a V-shaped snapback, buying common stock outright carries a steep opportunity cost. Sitting in a range-bound stock for 12 to 18 months while waiting for revenue stabilization exposes you to full downside risk if another quarter disappoints, with little near-term catalyst to force a multiple re-rating.
Selling cash-covered (cash-secured) puts aligns directly with a grinding, multi-year bottoming process:
- You get paid to set your entry price: Selling out-of-the-money (OTM) puts allows you to collect upfront premium while agreeing to buy NKE only at a further discount to today’s depressed ~$33.42 level.
- You earn two streams of yield: In a ~4%+ short-term interest rate environment, the cash set aside to secure the put sits in Treasury bills or a money-market fund. Stacking T-bill interest on top of rolling option premiums can generate an annualized double-digit return even if NKE does nothing for a year.
- Time decay works for you: Because Nike’s turnaround timeline stretches into FY 2028–2029, implied volatility remains elevated around quarterly earnings and macro headlines. Put sellers monetize that fear rather than paying for it.
Illustrative trade sstructure: The rolling cash-covered Put
- Setup: With NKE near $33.42, sell the March 19, 2027 $30.00 Put (roughly 10% out-of-the-money, just below the 52-week low of $31.33).
- Outcome A (NKE stays above $30.00): The put expires worthless. You keep 100% of the option premium plus the T-bill yield on your cash collateral, and roll into the next 60-to-90-day cycle.
- Outcome B (NKE drops below $30.00): You are assigned shares at an effective cost basis below $30.00 (strike minus premium)—entering a profitable global brand at a ~6%+ FCF yield—and can immediately transition to selling covered calls (the "Wheel" strategy).
Disclosures: Tidal owns/holds all the securities mentioned in the article.
All opinions expressed by CNBC Pro contributors are solely their opinions and do not reflect the opinions of CNBC, or its parent company or affiliates, and may have been previously disseminated by them on television, radio, internet or another medium. This content is provided as part of our editorial output for informational purposes only and does not constitute financial, investment, tax or legal advice or a recommendation to buy any security or other financial asset. The content is general in nature and does not reflect any individual's unique personal circumstances. The above content might not be suitable for your particular circumstances. Before making any financial decisions, you should strongly consider seeking advice from your own financial or investment advisor.
THIS CONTENT IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND DOES NOT CONSTITUTE FINANCIAL, INVESTMENT, TAX OR LEGAL ADVICE OR A RECOMMENDATION TO BUY ANY SECURITY OR OTHER FINANCIAL ASSET. THE CONTENT IS GENERAL IN NATURE AND DOES NOT REFLECT ANY INDIVIDUAL'S UNIQUE PERSONAL CIRCUMSTANCES. THE ABOVE CONTENT MIGHT NOT BE SUITABLE FOR YOUR PARTICULAR CIRCUMSTANCES. BEFORE MAKING ANY FINANCIAL DECISIONS, YOU SHOULD STRONGLY CONSIDER SEEKING ADVICE FROM YOUR OWN FINANCIAL OR INVESTMENT ADVISOR.
Click here for the full disclaimer.`,
    bodyJa: `Many years ago, "Options Action" featured a guest star, my son Sam, whose closing trade idea was to "Buy Nike shoes, not Nike stock." Out of the mouths of babes.
Since Q4 of 2021, Nike has been the second worst performing large-cap stock, trailing only Rivian. Closing out 2026 near $33.42—down roughly 47% on the year and more than 80% off its all-time high — Nike has become one of the market's most polarizing turnaround stories. Fiscal Q2 2027 revenue fell 11% year over year to $11 billion, earnings per share dropped 30% to $0.37, and sales declined across every major geography, including a 10th consecutive quarterly drop in Greater China. Management hasn’t painted a rosy picture, guiding to high-single-digit revenue declines through fiscal 2027 and signaling that top-line growth may not return until fiscal 2029.
Beneath the top-line contraction, a viable core business remains. Despite a ~$9 billion decline in annual revenues in the past three years, Nike remains profitable and cash-flow positive, generating $2.18 billion in fiscal 2026 free cash flow, and sell-side consensus projects a rebound toward $2.7 billion in fiscal 2027, putting the stock near ~5% anticipated free cash flow yield on its ~$50 billion market cap. Gross margins ticked up 20 basis points to 40.8% last quarter (generally, as companies shrink, so do margins, as overhead often doesn’t compress as quickly as sales do), inventories are down 3%, and the company holds $7.1 billion in cash and short-term investments.
Most importantly, Nike is actively reversing the strategic blunder that caused its slide: former CEO John Donahoe’s aggressive pivot to Direct-to-Consumer (DTC) that alienated wholesale partners and ceded shelf space to rivals. Now led by 32-year Nike veteran Elliott Hill, the company is rebuilding its wholesale relationships (re-engaging Foot Locker, Macy’s, and Amazon) and refocusing on grassroots performance sport.
When a turnaround is likely to be muted and prolonged rather than a V-shaped snapback, buying common stock outright carries a steep opportunity cost. Sitting in a range-bound stock for 12 to 18 months while waiting for revenue stabilization exposes you to full downside risk if another quarter disappoints, with little near-term catalyst to force a multiple re-rating.
Selling cash-covered (cash-secured) puts aligns directly with a grinding, multi-year bottoming process:
- You get paid to set your entry price: Selling out-of-the-money (OTM) puts allows you to collect upfront premium while agreeing to buy NKE only at a further discount to today’s depressed ~$33.42 level.
- You earn two streams of yield: In a ~4%+ short-term interest rate environment, the cash set aside to secure the put sits in Treasury bills or a money-market fund. Stacking T-bill interest on top of rolling option premiums can generate an annualized double-digit return even if NKE does nothing for a year.
- Time decay works for you: Because Nike’s turnaround timeline stretches into FY 2028–2029, implied volatility remains elevated around quarterly earnings and macro headlines. Put sellers monetize that fear rather than paying for it.
Illustrative trade sstructure: The rolling cash-covered Put
- Setup: With NKE near $33.42, sell the March 19, 2027 $30.00 Put (roughly 10% out-of-the-money, just below the 52-week low of $31.33).
- Outcome A (NKE stays above $30.00): The put expires worthless. You keep 100% of the option premium plus the T-bill yield on your cash collateral, and roll into the next 60-to-90-day cycle.
- Outcome B (NKE drops below $30.00): You are assigned shares at an effective cost basis below $30.00 (strike minus premium)—entering a profitable global brand at a ~6%+ FCF yield—and can immediately transition to selling covered calls (the "Wheel" strategy).
Disclosures: Tidal owns/holds all the securities mentioned in the article.
All opinions expressed by CNBC Pro contributors are solely their opinions and do not reflect the opinions of CNBC, or its parent company or affiliates, and may have been previously disseminated by them on television, radio, internet or another medium. This content is provided as part of our editorial output for informational purposes only and does not constitute financial, investment, tax or legal advice or a recommendation to buy any security or other financial asset. The content is general in nature and does not reflect any individual's unique personal circumstances. The above content might not be suitable for your particular circumstances. Before making any financial decisions, you should strongly consider seeking advice from your own financial or investment advisor.
THIS CONTENT IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND DOES NOT CONSTITUTE FINANCIAL, INVESTMENT, TAX OR LEGAL ADVICE OR A RECOMMENDATION TO BUY ANY SECURITY OR OTHER FINANCIAL ASSET. THE CONTENT IS GENERAL IN NATURE AND DOES NOT REFLECT ANY INDIVIDUAL'S UNIQUE PERSONAL CIRCUMSTANCES. THE ABOVE CONTENT MIGHT NOT BE SUITABLE FOR YOUR PARTICULAR CIRCUMSTANCES. BEFORE MAKING ANY FINANCIAL DECISIONS, YOU SHOULD STRONGLY CONSIDER SEEKING ADVICE FROM YOUR OWN FINANCIAL OR INVESTMENT ADVISOR.
Click here for the full disclaimer.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/31/nike-just-buy-it-for-less-says-mike-khouw.html",
    publishedAt: "2026-12-31T13:28:05+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "copper-prices-surge-as-trump-puts-15-tar-b7bf623b",
    title: "Copper prices surge as Trump puts 15% tariff on refined product",
    titleJa: "Copper prices surge as Trump puts 15% tariff on refined product",
    summaryJa: "Copper futures rallied after Trump imposed a 15% U.S. tariff on refined copper imports from Jan. 1. The duty rises to 30% in 2028.",
    bodyOriginal: `Copper prices spiked on Thursday after the White House announced a 15% tariff on refined imports of the metal, in a bid to boost domestic production that analysts say is likely to increase manufacturing costs.
President Donald Trump said the duties on refined copper such as cathodes and wire rods, which are used to make products ranging from electrical wiring and power cables to plumbing pipes and cars, would apply from Jan. 1 and double to 30% from Jan. 1, 2028.
The announcement also said the Commerce Department would propose "additional inclusions to the tariffs on copper derivatives in the coming weeks."
Front-month U.S. copper futures rose 11.32% to $6.097 per pound overnight, and were around 8.2% higher at 7:45 a.m. ET. Three-month copper futures in London and the most-traded copper contract in Shanghai both gained up to 9% before easing slightly.
U.S.-listed copper miners jumped in extended trading, with Freeport-McMoRan up 13.1% and Teck Resources gaining 5.8%. London-listed mining giants set to benefit from higher selling prices also caught a tailwind, with Rio Tinto and BHP Group up 1.46% and 3.5%, respectively.
The moves suggested U.S. buyers "raced to snap up available stock before the new tariffs come into effect," said Dan Coatsworth, head of markets at AJ Bell.
"While many copper buyers had feared for some time Trump would impose further tariffs on the metal, many have been caught off guard by the eleventh-hour announcement," he added.
The new measures expand the copper tariffs of up to 50% introduced in 2025 on semi-finished and some derivative copper products. That announcement jolted markets as it unexpectedly exempted refined products, which were being stockpiled. The surprise sent the premium in U.S. copper prices over those in London and Shanghai markets soaring.
Importers have been bringing larger-than-usual amounts of refined copper into the U.S. for nearly two years in anticipation of tariffs, causing supply tightness elsewhere and elevating market prices, but expectations of imminent new tariffs had cooled.
In a statement, the White House said late Wednesday that the U.S.'s increasing reliance on imported copper was an issue of national security and had left the country "vulnerable to disruption in this critical commodity," which is used in defense, infrastructure, building and plumbing, power grids and electronics.
The White House added that a Commerce Department review had concluded that U.S. refining output needed to increase more quickly to meet domestic demand, and said the administration would negotiate with trading partners over copper imports, opening the door to potential country-specific arrangements or exemptions.
The U.S. relied on imports for an estimated 57% of its refined copper consumption in 2025, according to the U.S. Geological Survey. Chile is by far its biggest source, followed by Canada, Peru and Mexico.
Global copper prices have had a volatile year, gaining on expectations of strong demand due to the artificial-intelligence projects and supply tightness, and weakening toward the end of the year on concerns over the pace of the data center buildout and slower Chinese demand.
A key challenge for Trump's push to reduce import reliance is that expanding U.S. mining, smelting and refining capacity enough to meet all or most of domestic demand would likely take decades, analysts say, pointing to permitting and logistical challenges.
The new tariffs are "likely to deepen the divide between U.S. and international copper markets," Ewa Manthey, commodities strategist at ING, said by email.
"In the short term, we expect U.S. copper prices to command a higher premium over London prices, while the prospect of tariffs doubling to 30% in 2028 will encourage traders to keep moving metal into the U.S," she said.
"That could leave less copper available elsewhere, particularly in China, supporting international prices and physical premiums even as inventories build in American warehouses."
Even if U.S. buyers have already stockpiled significant quantities of copper, limiting any immediate domestic shortages, longer-term the tariffs will make copper more expensive for U.S. manufacturers and encourage investment in domestic production, she also noted.
"Ultimately, the tariffs won't create more copper. They will redistribute existing supply, potentially leaving the U.S. well stocked while other regions face tighter availability and higher prices," Manthey said.`,
    bodyJa: `Copper prices spiked on Thursday after the White House announced a 15% tariff on refined imports of the metal, in a bid to boost domestic production that analysts say is likely to increase manufacturing costs.
President Donald Trump said the duties on refined copper such as cathodes and wire rods, which are used to make products ranging from electrical wiring and power cables to plumbing pipes and cars, would apply from Jan. 1 and double to 30% from Jan. 1, 2028.
The announcement also said the Commerce Department would propose "additional inclusions to the tariffs on copper derivatives in the coming weeks."
Front-month U.S. copper futures rose 11.32% to $6.097 per pound overnight, and were around 8.2% higher at 7:45 a.m. ET. Three-month copper futures in London and the most-traded copper contract in Shanghai both gained up to 9% before easing slightly.
U.S.-listed copper miners jumped in extended trading, with Freeport-McMoRan up 13.1% and Teck Resources gaining 5.8%. London-listed mining giants set to benefit from higher selling prices also caught a tailwind, with Rio Tinto and BHP Group up 1.46% and 3.5%, respectively.
The moves suggested U.S. buyers "raced to snap up available stock before the new tariffs come into effect," said Dan Coatsworth, head of markets at AJ Bell.
"While many copper buyers had feared for some time Trump would impose further tariffs on the metal, many have been caught off guard by the eleventh-hour announcement," he added.
The new measures expand the copper tariffs of up to 50% introduced in 2025 on semi-finished and some derivative copper products. That announcement jolted markets as it unexpectedly exempted refined products, which were being stockpiled. The surprise sent the premium in U.S. copper prices over those in London and Shanghai markets soaring.
Importers have been bringing larger-than-usual amounts of refined copper into the U.S. for nearly two years in anticipation of tariffs, causing supply tightness elsewhere and elevating market prices, but expectations of imminent new tariffs had cooled.
In a statement, the White House said late Wednesday that the U.S.'s increasing reliance on imported copper was an issue of national security and had left the country "vulnerable to disruption in this critical commodity," which is used in defense, infrastructure, building and plumbing, power grids and electronics.
The White House added that a Commerce Department review had concluded that U.S. refining output needed to increase more quickly to meet domestic demand, and said the administration would negotiate with trading partners over copper imports, opening the door to potential country-specific arrangements or exemptions.
The U.S. relied on imports for an estimated 57% of its refined copper consumption in 2025, according to the U.S. Geological Survey. Chile is by far its biggest source, followed by Canada, Peru and Mexico.
Global copper prices have had a volatile year, gaining on expectations of strong demand due to the artificial-intelligence projects and supply tightness, and weakening toward the end of the year on concerns over the pace of the data center buildout and slower Chinese demand.
A key challenge for Trump's push to reduce import reliance is that expanding U.S. mining, smelting and refining capacity enough to meet all or most of domestic demand would likely take decades, analysts say, pointing to permitting and logistical challenges.
The new tariffs are "likely to deepen the divide between U.S. and international copper markets," Ewa Manthey, commodities strategist at ING, said by email.
"In the short term, we expect U.S. copper prices to command a higher premium over London prices, while the prospect of tariffs doubling to 30% in 2028 will encourage traders to keep moving metal into the U.S," she said.
"That could leave less copper available elsewhere, particularly in China, supporting international prices and physical premiums even as inventories build in American warehouses."
Even if U.S. buyers have already stockpiled significant quantities of copper, limiting any immediate domestic shortages, longer-term the tariffs will make copper more expensive for U.S. manufacturers and encourage investment in domestic production, she also noted.
"Ultimately, the tariffs won't create more copper. They will redistribute existing supply, potentially leaving the U.S. well stocked while other regions face tighter availability and higher prices," Manthey said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/31/copper-prices-trump-tariff.html",
    publishedAt: "2026-12-31T13:11:15+00:00",
    category: "貿易",
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
    readTime: 10,
  },
  {
    id: "oil-prices-jump-6-on-report-trump-is-wei-246c1662",
    title: "Oil prices jump 6% on report Trump is weighing major new strikes on Iran, heads for biggest annual gain in 5 years",
    titleJa: "Oil prices jump 6% on report Trump is weighing major new strikes on Iran, heads for biggest annual gain in 5 years",
    summaryJa: "Brent and WTI crude futures rose after The New York Times reported that President Donald Trump was considering major new strikes on Iran.",
    bodyOriginal: `Oil prices jumped on Thursday, after The New York Times reported President Donald Trump was considering a fresh wave of major strikes on Iran.
Front-month Brent crude oil futures, the global benchmark, added 5.9% to trade at $89.31 per barrel by 5:30 a.m. ET. U.S. West Texas Intermediate futures also gained 5.9% to trade at $80.88 a barrel.
Citing U.S. and Israeli officials, the Times reported late on Wednesday that the president was seriously contemplating a return to extensive military action amid a diplomatic impasse when it comes to ending the 10-month war with Iran.
Trump is yet to make a final decision, according to the Times, which said the time and scale of the plans under consideration remain unclear.
The White House and the Iranian government did not immediately respond to requests for comment from CNBC. A representative for the Pentagon declined to comment.
Iranian Foreign Minister Abbas Araghchi posted to Telegram on Thursday, "Iran is not a land that can be brought to its knees by threats or coerced into submission." He added, "Do not threaten us."
The Trump administration has backed off from various plans to resume strikes on Iran, and in recent months has shifted its strategy to focus on piling intense economic pressure on Tehran.
But ships transiting the Strait of Hormuz have continued to come under attack, while Araghchi told Euronews on Dec. 24 that "no sanction, no pressure can make us surrender."
Trump told reporters earlier in December that he and Israel's new prime minister, Gadi Eisenkot, had "no immediate plan" for fresh military action against Iran, but had said less than two weeks earlier that the U.S. "may go offensive and just finish it all up."
Oil prices have cooled drastically from their 2026 highs — which saw both Brent and WTI futures trade well above $100 — but have still notched huge gains over the course of the year as blockades and attacks on ships in the Strait of Hormuz created supply constraints.
Brent is on track for a 2026 gain of 47%, its biggest annual surge since 2021. WTI, on course for a 41% yearly increase, is also poised for its largest annual gain in five years.
On Monday, U.S. forces launched what Trump called a "precision strike" against Cuba. Trump said the attack targeted a drone and missile program. In January, the U.S. carried out a "large-scale strike" on Venezuela, capturing its president, Nicolás Maduro, and his wife.`,
    bodyJa: `Oil prices jumped on Thursday, after The New York Times reported President Donald Trump was considering a fresh wave of major strikes on Iran.
Front-month Brent crude oil futures, the global benchmark, added 5.9% to trade at $89.31 per barrel by 5:30 a.m. ET. U.S. West Texas Intermediate futures also gained 5.9% to trade at $80.88 a barrel.
Citing U.S. and Israeli officials, the Times reported late on Wednesday that the president was seriously contemplating a return to extensive military action amid a diplomatic impasse when it comes to ending the 10-month war with Iran.
Trump is yet to make a final decision, according to the Times, which said the time and scale of the plans under consideration remain unclear.
The White House and the Iranian government did not immediately respond to requests for comment from CNBC. A representative for the Pentagon declined to comment.
Iranian Foreign Minister Abbas Araghchi posted to Telegram on Thursday, "Iran is not a land that can be brought to its knees by threats or coerced into submission." He added, "Do not threaten us."
The Trump administration has backed off from various plans to resume strikes on Iran, and in recent months has shifted its strategy to focus on piling intense economic pressure on Tehran.
But ships transiting the Strait of Hormuz have continued to come under attack, while Araghchi told Euronews on Dec. 24 that "no sanction, no pressure can make us surrender."
Trump told reporters earlier in December that he and Israel's new prime minister, Gadi Eisenkot, had "no immediate plan" for fresh military action against Iran, but had said less than two weeks earlier that the U.S. "may go offensive and just finish it all up."
Oil prices have cooled drastically from their 2026 highs — which saw both Brent and WTI futures trade well above $100 — but have still notched huge gains over the course of the year as blockades and attacks on ships in the Strait of Hormuz created supply constraints.
Brent is on track for a 2026 gain of 47%, its biggest annual surge since 2021. WTI, on course for a 41% yearly increase, is also poised for its largest annual gain in five years.
On Monday, U.S. forces launched what Trump called a "precision strike" against Cuba. Trump said the attack targeted a drone and missile program. In January, the U.S. carried out a "large-scale strike" on Venezuela, capturing its president, Nicolás Maduro, and his wife.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/31/oil-price-trump-iran-war-2026.html",
    publishedAt: "2026-12-31T13:02:21+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 6,
  },
  {
    id: "from-gucci-to-lululemon-how-a-boss-s-blu-0c493d56",
    title: "From Gucci to Lululemon: How a boss's blunder can hurt a business",
    titleJa: "From Gucci to Lululemon: How a boss's blunder can hurt a business",
    summaryJa: "Company leaders' ill-judged remarks can provoke a backlash which takes time to undo.",
    bodyOriginal: `From Gucci to Lululemon: How a boss's blunder can hurt a business
- Published
It has not been a good week for Kering, the French luxury company that owns Gucci.
In leaked footage on social media, Luca de Meo, chief executive of Kering, referred to Gucci's high-spending customers as "crazy" who should be milked "like cows".
His remarks sparked outrage, forcing de Meo to issue a public apology. But his mea culpa was not enough to stop Kering's share price from falling by 4%.
Whether the controversy will further dent Gucci's falling sales - they dropped by 22% in 2025 - remains to be seen.
But the incident highlights how gaffes by company bosses risk sparking a backlash, bruising reputations and, in some cases, costing a business millions of pounds.
Some followers of the Gucci brand have said de Meo's apology has done little to help Kering at a critical time for the business, which also owns Yves Saint Laurent and Balenciaga among others.
Prior to joining the company last year, de Meo had worked almost exclusively in the automotive industry.
He was brought in to boost sales for its luxury goods as demand dipped in major markets such as China.
De Meo's remarks "call into question the authenticity" of Gucci's relationship with its most loyal customers, according to Cho Pei Lin, a crisis communications strategist.
She said the situation is "particularly damaging" because luxury brands thrive on "selling aspiration, exclusivity and an emotional connection" to the people who shop with them - or dream of buying something from Gucci.
Katharina Wolf, a public relations expert at Curtin University, added that it was a reminder that "leaders need to be aware that their mics are always on", despite the remarks being made at an internal meeting.
Technology has made media preparation more important than ever as any comment in a private exchange or internal meeting can be recorded and shared as a "hot-mic moment", Wolf said.
But de Meo isn't the first chief executive to find himself in this position.
Doing a 'Ratner'
Probably one of the most infamous examples is Gerald Ratner who, in 1991, made some extremely ill-judged comments about what was then nation's biggest jewellery group.
Explaining the low cost of his firm's £4.95 sherry decanters, he said: "People say, 'how can you sell this for such a low price?' I say because it's total crap, external."
He went on to say the brand's earrings were "cheaper than a prawn sandwich from Marks & Spencer's" and unlikely to last as long as one.
The remarks have become notorious for accelerating a £500m plunge in the value of his firm.
It is still talked about more than three decades on, to the extent that when someone in business messes up, it is called "doing a Ratner".
Cho said Ratner has parallels with Gucci's recent controversy as both involve business leaders "undermining their own brand" and potentially making customers "feel foolish".
That said, de Meo's remarks may not necessarily damage Gucci as severely because its bags are still seen largely as a luxury product, according to David Gomulya, business lecturer at Singapore Management University.
What the Kering chief executive needs to focus on is what the company will do different now, and to reassure customers about the quality of its products, he added.
'Fragile trust'
Whether or not a business can bounce back from such a gaffe depends on being able to convince customers that a moment of failure is out of character for the brand, experts say.
That can sometimes involve a leader being forced to step down.
In 2013, Chip Wilson, founder of athleisure brand Lululemon, resigned as the firm's chair after widespread backlash over his comments that some women's bodies were not suited to the brand's often tight-fitting garments.
That did not stop Lululemon from becoming a dominant global powerhouse in the sportswear market but those comments, made in response to complaints about the fabric's quality, are still remembered years later.
The Canadian firm has since invested heavily in reaching new customers by expanding globally and launching a men's range.
But last month, Wilson provoked shock following his remarks to a women's leadership conference where he told attendees women in Canada are having too few children and it could lead some men to bring in brides from Thailand.
Part of Lululemon's resilience has come from "having built a brand identity beyond its founder" such as through local fitness groups, Gomulya said. "Customers may dislike Chip Wilson but still identify with the Lululemon community."
Who you bring in to replace an embattled boss also matters, he said, citing Lululemon's appointment of Laurent Potdevin, from a cause-driven shoe firm called Toms, to stabilise the brand.
However, Wolf said that while Lululemon may have expanded: "I'd be cautious about assuming that commercial growth means Wilson's comments have been forgotten.
"More than a decade later, we're still talking about them and his later comments have prompted fresh criticism, indicating fragile trust."
The BBC has contacted Lululemon for comment.
BP, the British energy giant, found itself in a controversy that contributed to the resignation of its chief executive, Tony Hayward.
Following the the deadly Deepwater Horizon explosion and oil spill in 2010 - during which 11 workers died - Hayward famously said he would "like my life back" in a series of public relations blunders.
Hayward also said he believed the environmental impact of the spill - one of the worst in US history - would be "very, very modest".
The then-President Barack Obama publicly rebuked Hayward's handling of the crisis, remarking: "He wouldn't be working for me after any of those statements."
Wolf said: "You'd think leaders would have learned from these examples.
"But I'm still surprised by how often they seem to forget that they are effectively always on record."
Related topics
- Published21 hours ago
- Published3 days ago`,
    bodyJa: `From Gucci to Lululemon: How a boss's blunder can hurt a business
- Published
It has not been a good week for Kering, the French luxury company that owns Gucci.
In leaked footage on social media, Luca de Meo, chief executive of Kering, referred to Gucci's high-spending customers as "crazy" who should be milked "like cows".
His remarks sparked outrage, forcing de Meo to issue a public apology. But his mea culpa was not enough to stop Kering's share price from falling by 4%.
Whether the controversy will further dent Gucci's falling sales - they dropped by 22% in 2025 - remains to be seen.
But the incident highlights how gaffes by company bosses risk sparking a backlash, bruising reputations and, in some cases, costing a business millions of pounds.
Some followers of the Gucci brand have said de Meo's apology has done little to help Kering at a critical time for the business, which also owns Yves Saint Laurent and Balenciaga among others.
Prior to joining the company last year, de Meo had worked almost exclusively in the automotive industry.
He was brought in to boost sales for its luxury goods as demand dipped in major markets such as China.
De Meo's remarks "call into question the authenticity" of Gucci's relationship with its most loyal customers, according to Cho Pei Lin, a crisis communications strategist.
She said the situation is "particularly damaging" because luxury brands thrive on "selling aspiration, exclusivity and an emotional connection" to the people who shop with them - or dream of buying something from Gucci.
Katharina Wolf, a public relations expert at Curtin University, added that it was a reminder that "leaders need to be aware that their mics are always on", despite the remarks being made at an internal meeting.
Technology has made media preparation more important than ever as any comment in a private exchange or internal meeting can be recorded and shared as a "hot-mic moment", Wolf said.
But de Meo isn't the first chief executive to find himself in this position.
Doing a 'Ratner'
Probably one of the most infamous examples is Gerald Ratner who, in 1991, made some extremely ill-judged comments about what was then nation's biggest jewellery group.
Explaining the low cost of his firm's £4.95 sherry decanters, he said: "People say, 'how can you sell this for such a low price?' I say because it's total crap, external."
He went on to say the brand's earrings were "cheaper than a prawn sandwich from Marks & Spencer's" and unlikely to last as long as one.
The remarks have become notorious for accelerating a £500m plunge in the value of his firm.
It is still talked about more than three decades on, to the extent that when someone in business messes up, it is called "doing a Ratner".
Cho said Ratner has parallels with Gucci's recent controversy as both involve business leaders "undermining their own brand" and potentially making customers "feel foolish".
That said, de Meo's remarks may not necessarily damage Gucci as severely because its bags are still seen largely as a luxury product, according to David Gomulya, business lecturer at Singapore Management University.
What the Kering chief executive needs to focus on is what the company will do different now, and to reassure customers about the quality of its products, he added.
'Fragile trust'
Whether or not a business can bounce back from such a gaffe depends on being able to convince customers that a moment of failure is out of character for the brand, experts say.
That can sometimes involve a leader being forced to step down.
In 2013, Chip Wilson, founder of athleisure brand Lululemon, resigned as the firm's chair after widespread backlash over his comments that some women's bodies were not suited to the brand's often tight-fitting garments.
That did not stop Lululemon from becoming a dominant global powerhouse in the sportswear market but those comments, made in response to complaints about the fabric's quality, are still remembered years later.
The Canadian firm has since invested heavily in reaching new customers by expanding globally and launching a men's range.
But last month, Wilson provoked shock following his remarks to a women's leadership conference where he told attendees women in Canada are having too few children and it could lead some men to bring in brides from Thailand.
Part of Lululemon's resilience has come from "having built a brand identity beyond its founder" such as through local fitness groups, Gomulya said. "Customers may dislike Chip Wilson but still identify with the Lululemon community."
Who you bring in to replace an embattled boss also matters, he said, citing Lululemon's appointment of Laurent Potdevin, from a cause-driven shoe firm called Toms, to stabilise the brand.
However, Wolf said that while Lululemon may have expanded: "I'd be cautious about assuming that commercial growth means Wilson's comments have been forgotten.
"More than a decade later, we're still talking about them and his later comments have prompted fresh criticism, indicating fragile trust."
The BBC has contacted Lululemon for comment.
BP, the British energy giant, found itself in a controversy that contributed to the resignation of its chief executive, Tony Hayward.
Following the the deadly Deepwater Horizon explosion and oil spill in 2010 - during which 11 workers died - Hayward famously said he would "like my life back" in a series of public relations blunders.
Hayward also said he believed the environmental impact of the spill - one of the worst in US history - would be "very, very modest".
The then-President Barack Obama publicly rebuked Hayward's handling of the crisis, remarking: "He wouldn't be working for me after any of those statements."
Wolf said: "You'd think leaders would have learned from these examples.
"But I'm still surprised by how often they seem to forget that they are effectively always on record."
Related topics
- Published21 hours ago
- Published3 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cvj66889373do?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-31T12:06:55+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9853/live/28b6cd60-0509-11f2-83aa-1be806eb3ef7.jpg",
    readTime: 10,
  },
  {
    id: "household-energy-bills-forecast-to-fall-bfd2d57c",
    title: "Household energy bills forecast to fall in spring - but by just 1%",
    titleJa: "Household energy bills forecast to fall in spring - but by just 1%",
    summaryJa: "Costs will remain high following a sharp rise in January, energy consultancy Cornwall Insight predicts.",
    bodyOriginal: `Household energy bills forecast to fall in spring - but by just 1%
- Published
Household gas and electricity bills are forecast to fall next April, according to new analysis, but energy costs will remain close to the highest level since 2023 because of a sharp rise on 1 January.
Energy consultancy Cornwall Insight predicts that bills will fall by less than 1%, or £18, in spring, leaving a typical home paying £2,148 a year.
From Friday, energy costs will soar by 26% for millions of people in England, Scotland and Wales when the price cap - which is set by the regulator Ofgem every three months - comes into force.
The government has said it will pay £100 to many households in England to help with energy costs and has removed VAT from electricity bills until next July.
Cornwall Insight said a fall next April would end a run of energy price rises, spurred by the Iran war which has severely disrupted global oil and shipments.
But Craig Lowrey, retail markets principal at the firm, said: "Anyone hoping April would bring some real relief is likely to be disappointed."
It would leave bills close to their highest since 2023.
Lowrey said: "People will also be using less energy as the weather warms up, which will take some of the pressure off, but the price they're paying for that energy will remain high."
The £100 government payment will be made to 20 million households in England in council tax bands from A to D.
For those who pay by direct debit, the money will be paid into their bank accounts
For those who do not, their local council will contact them to see if they want the money directly in their bank account, or as a council tax credit.
Energy Secretary Miatta Fahnbulleh, said: "We want everyone eligible to get this payment as quickly and easily as possible, so I urge those who want to get the money automatically to check their local authority has their bank details."
The price cap is the maximum amount energy firms can bill per unit of gas and electricity for households on a variable tariff and it changes every three months. It is not a cap on a total bill because that depends on how much energy is used.
While wholesale energy costs had risen because of the Middle East conflict, they have started to ease. Cornwall said the wholesale part of a typical annual bill is forecast to be around £130 lower in spring.
However, that saving will go to "the rising cost of running and upgrading the energy network".
This includes upgrading the main lines that carry power across the country from renewable energy sources such as wind turbines as well as local cables that bring it into homes.
Cornwall Insight's forecast is "reasonably informative", according to Dhara Vyas, chief executive of Energy UK, which represents the industry but she said: "We can't bank on it."
"The thing that we can be certain of is that we are very dependent on gas, which is incredibly volatile," she told the BBC's Today programme.
"There are things government should be doing to try and bring down some of those fixed costs on bills," she said. "But at the same time, we have to keep investing in clean power to reduce our dependence on gas because it is the volatile bit of that energy price we pay that has been driving up the prices over the last year."
Simon Francis, coordinator from the End Fuel Poverty Coalition, said more should be done to help people weather the price rises, as many face living in cold and damp conditions that can cause illness.
"Ministers can still help this winter by increasing the warm home discount, letting doctors, social workers and debt advisers refer people for support, and pausing debt repayments for people on prepayment meters," he said.
Get in touch
How is the cost of energy impacting your quality of life?
Related topics
- Published24 November`,
    bodyJa: `Household energy bills forecast to fall in spring - but by just 1%
- Published
Household gas and electricity bills are forecast to fall next April, according to new analysis, but energy costs will remain close to the highest level since 2023 because of a sharp rise on 1 January.
Energy consultancy Cornwall Insight predicts that bills will fall by less than 1%, or £18, in spring, leaving a typical home paying £2,148 a year.
From Friday, energy costs will soar by 26% for millions of people in England, Scotland and Wales when the price cap - which is set by the regulator Ofgem every three months - comes into force.
The government has said it will pay £100 to many households in England to help with energy costs and has removed VAT from electricity bills until next July.
Cornwall Insight said a fall next April would end a run of energy price rises, spurred by the Iran war which has severely disrupted global oil and shipments.
But Craig Lowrey, retail markets principal at the firm, said: "Anyone hoping April would bring some real relief is likely to be disappointed."
It would leave bills close to their highest since 2023.
Lowrey said: "People will also be using less energy as the weather warms up, which will take some of the pressure off, but the price they're paying for that energy will remain high."
The £100 government payment will be made to 20 million households in England in council tax bands from A to D.
For those who pay by direct debit, the money will be paid into their bank accounts
For those who do not, their local council will contact them to see if they want the money directly in their bank account, or as a council tax credit.
Energy Secretary Miatta Fahnbulleh, said: "We want everyone eligible to get this payment as quickly and easily as possible, so I urge those who want to get the money automatically to check their local authority has their bank details."
The price cap is the maximum amount energy firms can bill per unit of gas and electricity for households on a variable tariff and it changes every three months. It is not a cap on a total bill because that depends on how much energy is used.
While wholesale energy costs had risen because of the Middle East conflict, they have started to ease. Cornwall said the wholesale part of a typical annual bill is forecast to be around £130 lower in spring.
However, that saving will go to "the rising cost of running and upgrading the energy network".
This includes upgrading the main lines that carry power across the country from renewable energy sources such as wind turbines as well as local cables that bring it into homes.
Cornwall Insight's forecast is "reasonably informative", according to Dhara Vyas, chief executive of Energy UK, which represents the industry but she said: "We can't bank on it."
"The thing that we can be certain of is that we are very dependent on gas, which is incredibly volatile," she told the BBC's Today programme.
"There are things government should be doing to try and bring down some of those fixed costs on bills," she said. "But at the same time, we have to keep investing in clean power to reduce our dependence on gas because it is the volatile bit of that energy price we pay that has been driving up the prices over the last year."
Simon Francis, coordinator from the End Fuel Poverty Coalition, said more should be done to help people weather the price rises, as many face living in cold and damp conditions that can cause illness.
"Ministers can still help this winter by increasing the warm home discount, letting doctors, social workers and debt advisers refer people for support, and pausing debt repayments for people on prepayment meters," he said.
Get in touch
How is the cost of energy impacting your quality of life?
Related topics
- Published24 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cr1eegddg6ewo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-31T09:21:59+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/e568/live/f3333160-04ef-11f2-b114-f7f97bf34b2c.jpg",
    readTime: 9,
  },
  {
    id: "bet365-boss-gets-276m-payout-but-profits-ec9ea5d9",
    title: "Bet365 boss gets £276m payout but profits fall",
    titleJa: "Bet365 boss gets £276m payout but profits fall",
    summaryJa: "The payout for Denise Coates, who founded the firm in 2000, comes as profits drop by about 50%.",
    bodyOriginal: `Bet365 boss gets £276m payout but profits fall
- Published
The boss of gambling firm Bet365 remains one of the UK's highest paid executives after she was given a £276m pay and dividend package.
Billionaire Denise Coates, who runs the betting company with her brother, received the deal on the back of record revenues for the past year.
But they came as annual profits dropped to £173.9m, from £348.7m a year earlier, after the business faced pressure from further tightening of gambling regulations.
Coates is estimated to have received more than £3bn in pay and dividends from Bet365 since 2011, according to an analysis of company accounts.
They showed its highest-paid executive, understood to be Coates, received more than £107m in pay for the year to March 2026.
She is also entitled to more than half of a £338m dividend payment handed to shareholders of the business.
More from Stoke & Staffordshire
Bereaved mother appointed MBE for road safety work
- Published4 hours ago
Councillor steps down to take new role with Reform
- Published23 hours ago
Boater stranded for months on overnight canal trip
- Published1 day ago
The firm's revenue rose to a record £4.038bn, a marginal rise from the past year, after a 19% increase in gaming revenue, partly offset by a 5% decline from its sports business.
The company reported compliance costs jumped beyond £1.1bn as its expansion across new territories meant it was affected by global gambling regulations.
In September, the Stoke-on-Trent-based firm announced plans to cut 340 of its 10,300 staff as part of a business restructure, with workers at its offices in Stoke-on-Trent, Malta and Gibraltar affected.
Coates founded the Bet365 website from a portable building in a car park in 2000 and it has grown to become the city's biggest private sector employer.
She also set up the Denise Coates Foundation, which has donated millions to charity, and was appointed a CBE in 2012 for services to the community and business.
She was also among those awarded the Honorary Freedom of the City of Stoke-on-Trent in 2025 during the city's centenary celebrations.
Coates, her father Peter Coates and her brother John Coates, who owns Stoke City FC, were worth more than £9.7bn, according to the most recent Sunday Times Rich List, making them the 17th wealthiest family in the UK.
Get in touch
Tell us which stories we should cover in Staffordshire
Follow BBC Stoke & Staffordshire on BBC Sounds, Facebook, external, X, external and Instagram, external.
Related topics
- Published8 September
- Published23 December 2025
- Published7 January 2025`,
    bodyJa: `Bet365 boss gets £276m payout but profits fall
- Published
The boss of gambling firm Bet365 remains one of the UK's highest paid executives after she was given a £276m pay and dividend package.
Billionaire Denise Coates, who runs the betting company with her brother, received the deal on the back of record revenues for the past year.
But they came as annual profits dropped to £173.9m, from £348.7m a year earlier, after the business faced pressure from further tightening of gambling regulations.
Coates is estimated to have received more than £3bn in pay and dividends from Bet365 since 2011, according to an analysis of company accounts.
They showed its highest-paid executive, understood to be Coates, received more than £107m in pay for the year to March 2026.
She is also entitled to more than half of a £338m dividend payment handed to shareholders of the business.
More from Stoke & Staffordshire
Bereaved mother appointed MBE for road safety work
- Published4 hours ago
Councillor steps down to take new role with Reform
- Published23 hours ago
Boater stranded for months on overnight canal trip
- Published1 day ago
The firm's revenue rose to a record £4.038bn, a marginal rise from the past year, after a 19% increase in gaming revenue, partly offset by a 5% decline from its sports business.
The company reported compliance costs jumped beyond £1.1bn as its expansion across new territories meant it was affected by global gambling regulations.
In September, the Stoke-on-Trent-based firm announced plans to cut 340 of its 10,300 staff as part of a business restructure, with workers at its offices in Stoke-on-Trent, Malta and Gibraltar affected.
Coates founded the Bet365 website from a portable building in a car park in 2000 and it has grown to become the city's biggest private sector employer.
She also set up the Denise Coates Foundation, which has donated millions to charity, and was appointed a CBE in 2012 for services to the community and business.
She was also among those awarded the Honorary Freedom of the City of Stoke-on-Trent in 2025 during the city's centenary celebrations.
Coates, her father Peter Coates and her brother John Coates, who owns Stoke City FC, were worth more than £9.7bn, according to the most recent Sunday Times Rich List, making them the 17th wealthiest family in the UK.
Get in touch
Tell us which stories we should cover in Staffordshire
Follow BBC Stoke & Staffordshire on BBC Sounds, Facebook, external, X, external and Instagram, external.
Related topics
- Published8 September
- Published23 December 2025
- Published7 January 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw8rrgvepl5zo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-31T08:11:04+00:00",
    category: "自動車",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/82f4/live/80bd9dd0-04ec-11f2-9514-49a7f04c362c.jpg",
    readTime: 6,
  },
  {
    id: "china-rehearsed-keeping-u-s-forces-out-o-0937d325",
    title: "China rehearsed keeping U.S. forces out of a Taiwan conflict, Pentagon says",
    titleJa: "China rehearsed keeping U.S. forces out of a Taiwan conflict, Pentagon says",
    summaryJa: "China rehearsed ways to keep U.S. forces out of a Taiwan conflict as it expanded options to strike, blockade or seize the island, according to the Pentagon.",
    bodyOriginal: `China's military rehearsed operations in 2025 aimed at preventing U.S. forces from intervening in a conflict over Taiwan, as Beijing expanded its options to strike, blockade or seize the island, the Pentagon said in an annual report released Tuesday.
The 2026 China Military Power Report, which primarily covers 2025, says Beijing wants the People's Liberation Army to be able to prevail in a conflict over Taiwan even if Washington intervenes.
By the PLA's centenary in August 2027, Beijing aims to be able to "win conflicts like a Taiwan invasion with U.S. involvement at an acceptable cost," the Pentagon said. It also aims to develop "enhanced nuclear and other deterrence means" to offset U.S. advantages.
A separate U.S. intelligence assessment in March said Chinese leaders had no plans at the time to invade Taiwan in 2027 and had set no fixed timetable for unification.
The Pentagon assessed that Beijing seeks to avoid direct conflict with the U.S. and is willing to take limited steps to improve communication between the two militaries during a crisis.
China expands military drills
China broadened its military operations in and around the First Island Chain, an arc of islands that runs from Japan through Taiwan and the Philippines toward Borneo.
In 2025, it held large amphibious landing exercises and stepped up air operations. Around Taiwan, the PLA increased air and maritime patrols and held what the Pentagon described as the closest ballistic-missile live-fire drills to the island since 1996.
During its Strait Thunder exercises in April 2025, Chinese forces fired on a mock-up of a Taiwanese liquefied natural gas facility, while the coast guard simulated vessel inspections and seizures.
In December 2025, after Washington announced $11.1 billion in arms sales to Taipei, China simulated a blockade of key Taiwanese ports and rehearsed how it would deter outside intervention. Its coast guard deployed 14 ships around Taiwan's outlying Kinmen and Matsu islands.
The Pentagon recorded about 3,800 detections of Chinese military aircraft in Taiwan's air defense identification zone in 2025, up from about 3,075 in 2024. The number of joint air and naval patrols held steady at 40.
Taiwan's defense ministry tracks aircraft across a wider area around the island. It reported 2,713 Chinese military sorties through Dec. 31, 2026, about half the 5,448 recorded through the same date in 2025. Detections of Chinese government ships rose to 940 from 286.
The Pentagon estimates that China has 2,300 fighters to Taiwan's 400, 166 coast guard ships to Taiwan's 37, and roughly 10 times as many active-duty ground personnel.
Taiwan expanded its own military exercises in 2025, doubling the length of its annual Han Kuang drill to 10 days and calling up about 22,000 reservists for training, up from 14,000 the previous year, according to the report.
Trump and Xi on Taiwan
The Pentagon report comes after Trump privately warned Republican lawmakers over the holidays that a tighter chip export controls on China would make a Chinese invasion of Taiwan "inevitable," according to Axios and The Wall Street Journal.
Trump also criticized the bill Congress passed to tighten those controls in a Dec. 27 Truth Social post, writing that "almost all Chips are made in China (Taiwan!)."
Trump and Xi met four times in 2026, most recently at a private dinner after the G20 summit in Doral, Florida, on Dec. 15. Trump told Reuters they discussed Taiwan only briefly.
China's Foreign ministry said Trump told Xi at the dinner that Washington did not support the views or actions of Taiwanese President Lai Ching-te. A U.S. official told CNBC that U.S. policy on Taiwan was unchanged and that Washington opposed any unilateral change to the status quo.
At the dinner, Xi urged both sides to respect each other's core interests and maintain what Beijing calls a "constructive relationship of strategic stability."
During his Sept. 24 state visit to Washington, Xi said the two countries "must hold the line of no conflict and no confrontation" and that the "Thucydides Trap can be overcome." The term refers to the risk of war when a rising power challenges an established one.
A proposed $14 billion U.S. arms package for Taiwan was still awaiting formal notification to Congress as of mid-December. After meeting Xi in May, Trump called the package a "bargaining chip" and said he was holding it in "abeyance."`,
    bodyJa: `China's military rehearsed operations in 2025 aimed at preventing U.S. forces from intervening in a conflict over Taiwan, as Beijing expanded its options to strike, blockade or seize the island, the Pentagon said in an annual report released Tuesday.
The 2026 China Military Power Report, which primarily covers 2025, says Beijing wants the People's Liberation Army to be able to prevail in a conflict over Taiwan even if Washington intervenes.
By the PLA's centenary in August 2027, Beijing aims to be able to "win conflicts like a Taiwan invasion with U.S. involvement at an acceptable cost," the Pentagon said. It also aims to develop "enhanced nuclear and other deterrence means" to offset U.S. advantages.
A separate U.S. intelligence assessment in March said Chinese leaders had no plans at the time to invade Taiwan in 2027 and had set no fixed timetable for unification.
The Pentagon assessed that Beijing seeks to avoid direct conflict with the U.S. and is willing to take limited steps to improve communication between the two militaries during a crisis.
China expands military drills
China broadened its military operations in and around the First Island Chain, an arc of islands that runs from Japan through Taiwan and the Philippines toward Borneo.
In 2025, it held large amphibious landing exercises and stepped up air operations. Around Taiwan, the PLA increased air and maritime patrols and held what the Pentagon described as the closest ballistic-missile live-fire drills to the island since 1996.
During its Strait Thunder exercises in April 2025, Chinese forces fired on a mock-up of a Taiwanese liquefied natural gas facility, while the coast guard simulated vessel inspections and seizures.
In December 2025, after Washington announced $11.1 billion in arms sales to Taipei, China simulated a blockade of key Taiwanese ports and rehearsed how it would deter outside intervention. Its coast guard deployed 14 ships around Taiwan's outlying Kinmen and Matsu islands.
The Pentagon recorded about 3,800 detections of Chinese military aircraft in Taiwan's air defense identification zone in 2025, up from about 3,075 in 2024. The number of joint air and naval patrols held steady at 40.
Taiwan's defense ministry tracks aircraft across a wider area around the island. It reported 2,713 Chinese military sorties through Dec. 31, 2026, about half the 5,448 recorded through the same date in 2025. Detections of Chinese government ships rose to 940 from 286.
The Pentagon estimates that China has 2,300 fighters to Taiwan's 400, 166 coast guard ships to Taiwan's 37, and roughly 10 times as many active-duty ground personnel.
Taiwan expanded its own military exercises in 2025, doubling the length of its annual Han Kuang drill to 10 days and calling up about 22,000 reservists for training, up from 14,000 the previous year, according to the report.
Trump and Xi on Taiwan
The Pentagon report comes after Trump privately warned Republican lawmakers over the holidays that a tighter chip export controls on China would make a Chinese invasion of Taiwan "inevitable," according to Axios and The Wall Street Journal.
Trump also criticized the bill Congress passed to tighten those controls in a Dec. 27 Truth Social post, writing that "almost all Chips are made in China (Taiwan!)."
Trump and Xi met four times in 2026, most recently at a private dinner after the G20 summit in Doral, Florida, on Dec. 15. Trump told Reuters they discussed Taiwan only briefly.
China's Foreign ministry said Trump told Xi at the dinner that Washington did not support the views or actions of Taiwanese President Lai Ching-te. A U.S. official told CNBC that U.S. policy on Taiwan was unchanged and that Washington opposed any unilateral change to the status quo.
At the dinner, Xi urged both sides to respect each other's core interests and maintain what Beijing calls a "constructive relationship of strategic stability."
During his Sept. 24 state visit to Washington, Xi said the two countries "must hold the line of no conflict and no confrontation" and that the "Thucydides Trap can be overcome." The term refers to the risk of war when a rising power challenges an established one.
A proposed $14 billion U.S. arms package for Taiwan was still awaiting formal notification to Congress as of mid-December. After meeting Xi in May, Trump called the package a "bargaining chip" and said he was holding it in "abeyance."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/31/china-taiwan-military-us-pentagon-report.html",
    publishedAt: "2026-12-31T05:39:43+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "trump-signs-legislation-to-ban-chinese-c-24ba0c8e",
    title: "Trump signs legislation to ban Chinese cars from US market",
    titleJa: "Trump signs legislation to ban Chinese cars from US market",
    summaryJa: "The measure, one of the biggest motor industry actions by Washington in decades, follows concerns about national security and jobs.",
    bodyOriginal: `Trump signs legislation to ban Chinese cars from US market
- Published
US President Donald Trump has signed legislation to ban Chinese cars from being sold in America until at least 2042, the White House has said.
It comes after lawmakers raised concerns about national security and jobs despite existing high tariffs on Chinese cars already effectively blocking its cars from the US market.
The measure, one of the most significant motor industry actions by Washington in decades, will allow the Commerce Department to extend the ban indefinitely.
Also on Wednesday, Trump signed a proclamation to impose tariffs on copper imports to the US. From 1 January imports of refined copper, including copper alloys, will be subject to tariffs of 15%, doubling to 30% a year later.
The bill targeting car imports, known as the Connected Vehicle Security Act and backed by both Republicans and Democrats, was passed by lawmakers on 17 December.
The legislation bans the import, manufacture and sale of Chinese motor vehicles and related technology. It also extends the prohibitions on Chinese heavy-duty trucks and buses to 2032.
The law also applies to cars from North Korea, Iran and Russia, though China's car industry is by far the largest.
The move risks increasing tensions between Washington and Beijing as both Trump and his Chinese counterpart Xi Jinping have made public expressions of cooperation between the world's two biggest economies in recent months.
After the measure was passed by lawmakers, a spokesperson for the Chinese embassy in Washington DC told the BBC that China opposed the measures.
The ban "violates the principles of a market economy and fair competition, and is typical protectionism and economic coercion," the spokesperson said.
In a separate move, Trump signed a proclamation to impose tariffs on copper imports to "address the national security threat posed by refined copper imports into the United States and to boost the production of refined copper in the United States."
It came after the president launched a national security probe in February 2025 into copper imports.
US Commerce Secretary Howard Lutnick was tasked with reporting to the White House on copper refining capacity and markets by the end of June to determine whether additional duties should be imposed.
"I also determine that it is necessary and appropriate to enter into negotiations with trading partners to adjust imports of copper articles," Trump said in the proclamation.
The announcement added that "the Commerce Department will propose additional inclusions to the tariffs on copper derivatives in the coming weeks."
On Thursday morning in Asia, copper prices surged with the most-traded copper contract on the Shanghai Futures Exchange rising by nearly 9%.
Tariffs have been central to Trump's foreign and trade policies despite concerns that they could push up prices for consumers, while judges have also ruled against some of his actions.
On 2 April 2025, he announced sweeping tariffs on goods from countries across the world, on what he called "Liberation Day" .
After months of legal wrangling, the US Supreme Court struck down the levies in February 2026.
The following day Trump announced that the US would raise global tariffs to 15%.
Related topics
- Published27 May
- Published19 August
- Published17 April
- Published25 September`,
    bodyJa: `Trump signs legislation to ban Chinese cars from US market
- Published
US President Donald Trump has signed legislation to ban Chinese cars from being sold in America until at least 2042, the White House has said.
It comes after lawmakers raised concerns about national security and jobs despite existing high tariffs on Chinese cars already effectively blocking its cars from the US market.
The measure, one of the most significant motor industry actions by Washington in decades, will allow the Commerce Department to extend the ban indefinitely.
Also on Wednesday, Trump signed a proclamation to impose tariffs on copper imports to the US. From 1 January imports of refined copper, including copper alloys, will be subject to tariffs of 15%, doubling to 30% a year later.
The bill targeting car imports, known as the Connected Vehicle Security Act and backed by both Republicans and Democrats, was passed by lawmakers on 17 December.
The legislation bans the import, manufacture and sale of Chinese motor vehicles and related technology. It also extends the prohibitions on Chinese heavy-duty trucks and buses to 2032.
The law also applies to cars from North Korea, Iran and Russia, though China's car industry is by far the largest.
The move risks increasing tensions between Washington and Beijing as both Trump and his Chinese counterpart Xi Jinping have made public expressions of cooperation between the world's two biggest economies in recent months.
After the measure was passed by lawmakers, a spokesperson for the Chinese embassy in Washington DC told the BBC that China opposed the measures.
The ban "violates the principles of a market economy and fair competition, and is typical protectionism and economic coercion," the spokesperson said.
In a separate move, Trump signed a proclamation to impose tariffs on copper imports to "address the national security threat posed by refined copper imports into the United States and to boost the production of refined copper in the United States."
It came after the president launched a national security probe in February 2025 into copper imports.
US Commerce Secretary Howard Lutnick was tasked with reporting to the White House on copper refining capacity and markets by the end of June to determine whether additional duties should be imposed.
"I also determine that it is necessary and appropriate to enter into negotiations with trading partners to adjust imports of copper articles," Trump said in the proclamation.
The announcement added that "the Commerce Department will propose additional inclusions to the tariffs on copper derivatives in the coming weeks."
On Thursday morning in Asia, copper prices surged with the most-traded copper contract on the Shanghai Futures Exchange rising by nearly 9%.
Tariffs have been central to Trump's foreign and trade policies despite concerns that they could push up prices for consumers, while judges have also ruled against some of his actions.
On 2 April 2025, he announced sweeping tariffs on goods from countries across the world, on what he called "Liberation Day" .
After months of legal wrangling, the US Supreme Court struck down the levies in February 2026.
The following day Trump announced that the US would raise global tariffs to 15%.
Related topics
- Published27 May
- Published19 August
- Published17 April
- Published25 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cr622xg3x9z9o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-31T05:26:06+00:00",
    category: "自動車",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/99bf/live/746fb2e0-04d1-11f2-955a-b9e0d271b841.jpg",
    readTime: 8,
  },
  {
    id: "is-the-stock-market-open-on-new-year-s-e-14b7c34f",
    title: "Is the stock market open on New Year’s Eve and New Year’s Day?",
    titleJa: "Is the stock market open on New Year’s Eve and New Year’s Day?",
    summaryJa: "Wall Street enjoys another three-day holiday weekend this year as New Year’s Day falls on a Friday.",
    bodyOriginal: `Wall Street enjoys another three-day holiday weekend this year as New Year’s Day falls on a Friday.`,
    bodyJa: `Wall Street enjoys another three-day holiday weekend this year as New Year’s Day falls on a Friday.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/is-the-stock-market-open-on-new-years-eve-and-new-years-day-8e83285c?mod=mw_rss_topstories",
    publishedAt: "2026-12-31T05:01:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-59909071",
    readTime: 2,
  },
  {
    id: "crypto-hack-losses-more-than-tripled-to-2f6d8490",
    title: "Crypto hack losses more than tripled to a record high in 2026 with overall theft at $10 billion",
    titleJa: "Crypto hack losses more than tripled to a record high in 2026 with overall theft at $10 billion",
    summaryJa: "Crypto hack losses than tripled to a record $9.1 billion in 2026. Binance accounted for most of the total, though losses also rose beyond the biggest hacks.",
    bodyOriginal: `Cryptocurrency hacks caused record losses in 2026, more than tripling from the previous year, as cyberattacks soared — though average loss per incident declined substantially.
While decentralized finance analytics and data aggregator DefiLlama pegged losses at $9.06 billion in 2026, compared with $2.72 billion last year, blockchain analytics firm Chainalysis estimates more than $10 billion in cryptocurrency was stolen from January through early December, up from $4.34 billion in all of 2025.
Chainalysis' broader theft estimate includes losses from attacks on personal wallets, a category DefiLlama generally excludes from its hacks tally.
Attacks on crypto services such as exchanges caused nearly $9 billion in losses through early December, compared with about $2.7 billion last year, according to Chainalysis. The rest came from compromises of personal wallets, which accounted for just over $1.3 billion.
The surge in theft has worsened sentiment around crypto that has already been hit by a sharp downturn on the back of macroeconomic factors including higher interest rates, while AI and quantum computing further threaten blockchain security. Bitcoin has plunged 42% this year, and was last trading at $51,010.50.
Billions of dollars' worth of long-dormant bitcoins moved in early December, including about $714 million traced to a single early miner. The motive for those transfers remains unclear. Bitcoin developers have said they were working on protections against threats from future quantum computers.
Software flaws exploited
Hacks exploiting software flaws more than quadrupled in 2026, even as the median loss per incident fell to $125,000 from $640,000 a year earlier, said blockchain analytics firm TRM Labs. AI tools could be making smaller targets more attractive by helping attackers find flaws faster, the firm added, though it could not measure how much AI contributed to the increase.
DefiLlama's loss tally includes a Wednesday attack on Bittensor, a blockchain network for artificial intelligence projects. The attacker exchanged the stolen tokens for about $12.3 million worth of ether, CoinDesk reported.
About $6.3 billion stolen from crypto exchange Binance in late October accounted for 65% to 70% of the year's losses, but thefts also rose outside the biggest heists. Excluding the five largest hacks in each year, TRM found that attackers stole $1.37 billion through Dec. 7, up 58% from all of 2025.
The Federal Bureau of Investigation and TRM attributed the Binance hack to North Korea, though the country denied involvement. South Korea's National Intelligence Service estimated that North Korea stole about $7 billion in cryptocurrency from overseas firms in 2026, including Binance.
By Nov. 23, the U.S. had helped freeze, seize or return more than $2.9 billion in cryptocurrency linked to the Binance theft, the Justice Department said.
In 2027, smaller hacks could become more frequent as AI tools help attackers find software flaws, according to TRM. The firm said AI could also make impersonation more convincing, raising the risk of attackers gaining access to systems that control large pools of crypto.
Stronger identity checks and hardware-backed transaction signing could make it harder to breach systems, TRM said. Withdrawal limits and separate approvals for large transfers could limit the damage if attackers gain access.
Cyberattacks have also siphoned money from traditional bank accounts in 2026. Four incidents at banks in Singapore, India, Taiwan and Indonesia led to about $20 million in unauthorized transfers.`,
    bodyJa: `Cryptocurrency hacks caused record losses in 2026, more than tripling from the previous year, as cyberattacks soared — though average loss per incident declined substantially.
While decentralized finance analytics and data aggregator DefiLlama pegged losses at $9.06 billion in 2026, compared with $2.72 billion last year, blockchain analytics firm Chainalysis estimates more than $10 billion in cryptocurrency was stolen from January through early December, up from $4.34 billion in all of 2025.
Chainalysis' broader theft estimate includes losses from attacks on personal wallets, a category DefiLlama generally excludes from its hacks tally.
Attacks on crypto services such as exchanges caused nearly $9 billion in losses through early December, compared with about $2.7 billion last year, according to Chainalysis. The rest came from compromises of personal wallets, which accounted for just over $1.3 billion.
The surge in theft has worsened sentiment around crypto that has already been hit by a sharp downturn on the back of macroeconomic factors including higher interest rates, while AI and quantum computing further threaten blockchain security. Bitcoin has plunged 42% this year, and was last trading at $51,010.50.
Billions of dollars' worth of long-dormant bitcoins moved in early December, including about $714 million traced to a single early miner. The motive for those transfers remains unclear. Bitcoin developers have said they were working on protections against threats from future quantum computers.
Software flaws exploited
Hacks exploiting software flaws more than quadrupled in 2026, even as the median loss per incident fell to $125,000 from $640,000 a year earlier, said blockchain analytics firm TRM Labs. AI tools could be making smaller targets more attractive by helping attackers find flaws faster, the firm added, though it could not measure how much AI contributed to the increase.
DefiLlama's loss tally includes a Wednesday attack on Bittensor, a blockchain network for artificial intelligence projects. The attacker exchanged the stolen tokens for about $12.3 million worth of ether, CoinDesk reported.
About $6.3 billion stolen from crypto exchange Binance in late October accounted for 65% to 70% of the year's losses, but thefts also rose outside the biggest heists. Excluding the five largest hacks in each year, TRM found that attackers stole $1.37 billion through Dec. 7, up 58% from all of 2025.
The Federal Bureau of Investigation and TRM attributed the Binance hack to North Korea, though the country denied involvement. South Korea's National Intelligence Service estimated that North Korea stole about $7 billion in cryptocurrency from overseas firms in 2026, including Binance.
By Nov. 23, the U.S. had helped freeze, seize or return more than $2.9 billion in cryptocurrency linked to the Binance theft, the Justice Department said.
In 2027, smaller hacks could become more frequent as AI tools help attackers find software flaws, according to TRM. The firm said AI could also make impersonation more convincing, raising the risk of attackers gaining access to systems that control large pools of crypto.
Stronger identity checks and hardware-backed transaction signing could make it harder to breach systems, TRM said. Withdrawal limits and separate approvals for large transfers could limit the damage if attackers gain access.
Cyberattacks have also siphoned money from traditional bank accounts in 2026. Four incidents at banks in Singapore, India, Taiwan and Indonesia led to about $20 million in unauthorized transfers.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/31/crypto-hack-losses-2026.html",
    publishedAt: "2026-12-31T03:26:20+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 9,
  },
  {
    id: "australian-supermarket-giant-woolworths-372dd128",
    title: "Australian supermarket giant Woolworths says cyber-attack cost it $647m",
    titleJa: "Australian supermarket giant Woolworths says cyber-attack cost it $647m",
    summaryJa: "The retailer shut down its website earlier this month after hackers gained access to its systems.",
    bodyOriginal: `Australian supermarket giant Woolworths says cyber-attack cost it $647m
- Published
Australian retail giant Woolworths has revealed A$1bn ($647m, £509m) in losses this month after it suffered a cyber-attack that forced it to shut down its online operations.
The country's largest supermarket chain announced in early December that a database containing the information of 14 million customers had been breached.
Days later, it said it had detected further potential "unauthorised activity" and shut the Woolworths and Big W department store websites and Milkrun delivery service.
On Thursday it said the worst impact of its losses, between 8 and 30 December, were in the week before Christmas "as customer demand peaked and availability was most constrained".
Around A$860m of the total figure was related to food sales in Australia, the company's largest source of revenue.
The outage also cost the firm's Big W department stores A$80m, while its New Zealand food operations took a NZ$90m ($48.1m; £37.9m) hit.
The company said it expected online shopping at Woolworths to be restored by the end of January and that customers can now browse its website. Some Milkrun delivery services have also been restored.
The supermarket's physical stores have remained open but disruption to its distribution network has led to empty shelves in some stores, particularly regional areas.
Days after the company said hackers had accessed data including the names, addresses, dates of birth and emails of its customers the Australian national broadcaster, ABC, reported that the data of 10 million customers had been put up for sale on the dark web.
The hack was one of many that have hit Australian companies in the recent weeks.
Australia Post, DIY chain Bunnings, department store David Jones, home appliances company Electrolux, fertility firm Monash IVF and the country's second largest supermarket chain Coles are among those that have also reported attacks.
The country's government has also been affected, with the Department of Home Affairs, which is responsible for cyber-security, reporting a cyber-incident just before Christmas and the Attorney General's department confirming a breach on 11 December.
The hacks have raised concerns that the rapid development of artificial intelligence (AI) has made it easier for cyber criminals to attack businesses and other organisations, including key infrastructure like water and power providers.
Australian Home Affairs Minister Tony Burke warned on 9 December that cyber-attacks that were previously two and a half years in the making could now take just 31 minutes due to hackers having access to tools that were "previously unheard of".`,
    bodyJa: `Australian supermarket giant Woolworths says cyber-attack cost it $647m
- Published
Australian retail giant Woolworths has revealed A$1bn ($647m, £509m) in losses this month after it suffered a cyber-attack that forced it to shut down its online operations.
The country's largest supermarket chain announced in early December that a database containing the information of 14 million customers had been breached.
Days later, it said it had detected further potential "unauthorised activity" and shut the Woolworths and Big W department store websites and Milkrun delivery service.
On Thursday it said the worst impact of its losses, between 8 and 30 December, were in the week before Christmas "as customer demand peaked and availability was most constrained".
Around A$860m of the total figure was related to food sales in Australia, the company's largest source of revenue.
The outage also cost the firm's Big W department stores A$80m, while its New Zealand food operations took a NZ$90m ($48.1m; £37.9m) hit.
The company said it expected online shopping at Woolworths to be restored by the end of January and that customers can now browse its website. Some Milkrun delivery services have also been restored.
The supermarket's physical stores have remained open but disruption to its distribution network has led to empty shelves in some stores, particularly regional areas.
Days after the company said hackers had accessed data including the names, addresses, dates of birth and emails of its customers the Australian national broadcaster, ABC, reported that the data of 10 million customers had been put up for sale on the dark web.
The hack was one of many that have hit Australian companies in the recent weeks.
Australia Post, DIY chain Bunnings, department store David Jones, home appliances company Electrolux, fertility firm Monash IVF and the country's second largest supermarket chain Coles are among those that have also reported attacks.
The country's government has also been affected, with the Department of Home Affairs, which is responsible for cyber-security, reporting a cyber-incident just before Christmas and the Attorney General's department confirming a breach on 11 December.
The hacks have raised concerns that the rapid development of artificial intelligence (AI) has made it easier for cyber criminals to attack businesses and other organisations, including key infrastructure like water and power providers.
Australian Home Affairs Minister Tony Burke warned on 9 December that cyber-attacks that were previously two and a half years in the making could now take just 31 minutes due to hackers having access to tools that were "previously unheard of".`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm933gg8dwl2o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-31T01:52:39+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7815/live/30af5240-04b3-11f2-af48-c1c84cdebe09.jpg",
    readTime: 7,
  },
  {
    id: "inside-india-newsletter-gold-s-worst-dro-31e35705",
    title: "Inside India newsletter: Gold’s worst drop since 2013 puts India’s booming loan industry at risk",
    titleJa: "Inside India newsletter: Gold’s worst drop since 2013 puts India’s booming loan industry at risk",
    summaryJa: "Bain Capital, Blackstone and Japanese financial behemoth MUFG invested in Indian shadow lenders earlier this year to get a slice of the growing demand for gold loans.",
    bodyOriginal: `Hello, this is Priyanka Salve, writing to you from Singapore.
Welcome to the latest edition of "Inside India" — your one-stop destination for stories and developments from the world's fastest-growing large economy.
India's $224 billion gold loan market is under pressure as the precious metal heads for its worst annual drop since 2013. Bain Capital, Blackstone and Japan's MUFG invested in Indian lenders that had been looking to ride a booming demand for gold loans.
Now, with collateral values falling, some lenders are starting to feel the squeeze.
Any thoughts on today's newsletter? Share them with the team.
The big story
A sharp drop in bullion prices this year is threatening to pull down India's booming gold loan market, the country's second-largest retail lending segment after home loans.
Banks and non-banking financial companies in the world's fastest-growing economy had outstanding gold loans of over 21 trillion rupees ($224 billion) at the end of September, according to official government data shared on Tuesday.
Global investors such as U.S. private equity firm Bain Capital, Blackstone and Japanese financial behemoth MUFG this year invested in Indian shadow lenders that had doubled down on gold loans.
But as gold prices head for their worst fall since 2013, concerns are mounting about the gold loan sector as some lenders push borrowers to make partial repayment to bridge the loan-to-value gap.
Last week, India's Finance Minister Nirmala Sitharaman urged gold loan companies to give "reasonable time" to borrowers to repay before lenders choose to auction the precious metal held as collateral. Sitharaman, while cautioning against hasty actions by gold loan firms, underscored that the non-banking financial companies had higher rates of non-performing assets than other banks.
The country's banking regulator too had warned in December that "a few NBFCs" who pursued a "little aggressive growth" had diluted the underwriting standards.
Growth & slump
Experts told CNBC that NBFCs that chased aggressive growth and extended additional loans solely on the rising value of the gold held as collateral, without assessing the repayment ability of borrowers, will face mounting stress in the coming months.
Shares of some of the leading gold loan companies such as Muthoot Finance, Bain Capital-backed Manappuram Finance and Blackstone-backed IIFL Finance are down 35%, 19% and 20% so far this year, respectively, compared with a 3% gain in the Nifty MidSmallcap 400 index.
From 2024 to early 2026, gold gained more than 170%, crossing $5,000 per ounce, and setting several records. That rally opened a new credit opportunity for Indian households, which, according to Morgan Stanley, held 34,000 tons of the yellow metal as of October 2025.
"Many have relied on gold loans to meet emergency expenses or short-term bridging and working capital needs," A.M. Karthik, vice president of ratings, Moody's Ratings, told CNBC. He explained that rising gold prices fueled the loan growth and have "left borrowers overleveraged in a short period of time."
The expansion of gold loan companies across the country, at a time when the banking regulator clamped down on unsecured loans, also boosted the rapid rise of the industry, experts said.
Back in 2013-14 and after Covid-19, when gold prices tumbled, but the market was not as big as now, large NBFCs auctioned collateral backing 15%-20% of their gold loans, with shortfalls of 10%-15% of total dues, including interest, as per data from Moody's Ratings.
Last year, amid the euphoric growth of the gold loan industry, the RBI introduced maximum loan-to-value caps for gold loans at 85% for loans up to 250,000 rupees and 75% for loans above half a million rupees.
Now, with gold prices plummeting, loans where payments are overdue for 31 days to 90 days have risen to 2.2% year on year for private banks and 3.9% for NBFCs, Simranjeet Singh, chief executive of SME and Retail Business at Anand Rathi Global Finance, told CNBC.
That is resulting in a "substantial increase in margin calls & auction notices," he added.
Earlier this month, India's banking regulator had dismissed concerns over broader asset quality of gold loans while acknowledging that some NBFCs were "under stress." The Reserve Bank of India also added that over 75% of gold loans were with banks and have "super" asset quality.
"The stress is selective to a few lenders rather than being systemic," which will have a limited impact on the economy in the short term, Singh said, adding that "prolonged stress and translation of select borrowers' distress to broader system-wide problem" could lead to tightening of lending resulting in restricted liquidity and muted consumption growth.
Need to know
Japan's Sumitomo Mitsui Financial Group to raise stake in Indian lender Yes Bank
Japan's Sumitomo Mitsui Financial Group on Wednesday agreed to acquire a controlling stake in India's Yes Bank, infusing $5.7 billion in fresh equity. The Japanese firm's shareholding in the Indian lender is set to rise to at least 62% from about 25%.
India's IT ministry summons Meta over takedowns of Facebook, Instagram posts: Report
Indian IT Ministry reportedly asked U.S. social media giant Meta on Monday to fix its automated systems, following the arbitrary, large-scale removal and blocking of posts on Facebook and Instagram.
Coming up
Dec. 31: India fiscal deficit as of November end.
Jan. 4: HSBC manufacturing PMI for December.`,
    bodyJa: `Hello, this is Priyanka Salve, writing to you from Singapore.
Welcome to the latest edition of "Inside India" — your one-stop destination for stories and developments from the world's fastest-growing large economy.
India's $224 billion gold loan market is under pressure as the precious metal heads for its worst annual drop since 2013. Bain Capital, Blackstone and Japan's MUFG invested in Indian lenders that had been looking to ride a booming demand for gold loans.
Now, with collateral values falling, some lenders are starting to feel the squeeze.
Any thoughts on today's newsletter? Share them with the team.
The big story
A sharp drop in bullion prices this year is threatening to pull down India's booming gold loan market, the country's second-largest retail lending segment after home loans.
Banks and non-banking financial companies in the world's fastest-growing economy had outstanding gold loans of over 21 trillion rupees ($224 billion) at the end of September, according to official government data shared on Tuesday.
Global investors such as U.S. private equity firm Bain Capital, Blackstone and Japanese financial behemoth MUFG this year invested in Indian shadow lenders that had doubled down on gold loans.
But as gold prices head for their worst fall since 2013, concerns are mounting about the gold loan sector as some lenders push borrowers to make partial repayment to bridge the loan-to-value gap.
Last week, India's Finance Minister Nirmala Sitharaman urged gold loan companies to give "reasonable time" to borrowers to repay before lenders choose to auction the precious metal held as collateral. Sitharaman, while cautioning against hasty actions by gold loan firms, underscored that the non-banking financial companies had higher rates of non-performing assets than other banks.
The country's banking regulator too had warned in December that "a few NBFCs" who pursued a "little aggressive growth" had diluted the underwriting standards.
Growth & slump
Experts told CNBC that NBFCs that chased aggressive growth and extended additional loans solely on the rising value of the gold held as collateral, without assessing the repayment ability of borrowers, will face mounting stress in the coming months.
Shares of some of the leading gold loan companies such as Muthoot Finance, Bain Capital-backed Manappuram Finance and Blackstone-backed IIFL Finance are down 35%, 19% and 20% so far this year, respectively, compared with a 3% gain in the Nifty MidSmallcap 400 index.
From 2024 to early 2026, gold gained more than 170%, crossing $5,000 per ounce, and setting several records. That rally opened a new credit opportunity for Indian households, which, according to Morgan Stanley, held 34,000 tons of the yellow metal as of October 2025.
"Many have relied on gold loans to meet emergency expenses or short-term bridging and working capital needs," A.M. Karthik, vice president of ratings, Moody's Ratings, told CNBC. He explained that rising gold prices fueled the loan growth and have "left borrowers overleveraged in a short period of time."
The expansion of gold loan companies across the country, at a time when the banking regulator clamped down on unsecured loans, also boosted the rapid rise of the industry, experts said.
Back in 2013-14 and after Covid-19, when gold prices tumbled, but the market was not as big as now, large NBFCs auctioned collateral backing 15%-20% of their gold loans, with shortfalls of 10%-15% of total dues, including interest, as per data from Moody's Ratings.
Last year, amid the euphoric growth of the gold loan industry, the RBI introduced maximum loan-to-value caps for gold loans at 85% for loans up to 250,000 rupees and 75% for loans above half a million rupees.
Now, with gold prices plummeting, loans where payments are overdue for 31 days to 90 days have risen to 2.2% year on year for private banks and 3.9% for NBFCs, Simranjeet Singh, chief executive of SME and Retail Business at Anand Rathi Global Finance, told CNBC.
That is resulting in a "substantial increase in margin calls & auction notices," he added.
Earlier this month, India's banking regulator had dismissed concerns over broader asset quality of gold loans while acknowledging that some NBFCs were "under stress." The Reserve Bank of India also added that over 75% of gold loans were with banks and have "super" asset quality.
"The stress is selective to a few lenders rather than being systemic," which will have a limited impact on the economy in the short term, Singh said, adding that "prolonged stress and translation of select borrowers' distress to broader system-wide problem" could lead to tightening of lending resulting in restricted liquidity and muted consumption growth.
Need to know
Japan's Sumitomo Mitsui Financial Group to raise stake in Indian lender Yes Bank
Japan's Sumitomo Mitsui Financial Group on Wednesday agreed to acquire a controlling stake in India's Yes Bank, infusing $5.7 billion in fresh equity. The Japanese firm's shareholding in the Indian lender is set to rise to at least 62% from about 25%.
India's IT ministry summons Meta over takedowns of Facebook, Instagram posts: Report
Indian IT Ministry reportedly asked U.S. social media giant Meta on Monday to fix its automated systems, following the arbitrary, large-scale removal and blocking of posts on Facebook and Instagram.
Coming up
Dec. 31: India fiscal deficit as of November end.
Jan. 4: HSBC manufacturing PMI for December.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/31/india-gold-loan-bain-blackstone.html",
    publishedAt: "2026-12-31T00:24:13+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "kering-ceo-s-remarks-about-crazy-consume-fb8c5564",
    title: "Kering CEO’s remarks about ‘crazy’ consumers show the luxury industry is losing its way",
    titleJa: "Kering CEO’s remarks about ‘crazy’ consumers show the luxury industry is losing its way",
    summaryJa: "Comments made by Luca de Meo, CEO of Gucci parent Kering, show the luxury-goods industry doesn’t care so much about its wealthiest customers.",
    bodyOriginal: `Comments made by Luca de Meo, CEO of Gucci parent Kering, show the luxury-goods industry doesn’t care so much about its wealthiest customers.`,
    bodyJa: `Comments made by Luca de Meo, CEO of Gucci parent Kering, show the luxury-goods industry doesn’t care so much about its wealthiest customers.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/kering-ceos-remarks-about-crazy-consumers-show-the-luxury-industry-is-losing-its-way-2a858124?mod=mw_rss_topstories",
    publishedAt: "2026-12-31T00:22:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-86912469",
    readTime: 2,
  },
  {
    id: "rising-costs-and-fears-of-blackouts-insi-5c0e1ff8",
    title: "Rising costs and fears of blackouts: Inside the battle to keep Britain's lights on",
    titleJa: "Rising costs and fears of blackouts: Inside the battle to keep Britain's lights on",
    summaryJa: "Questions are being raised about Britain's energy security and the system's increasing cost.",
    bodyOriginal: `For much of Tuesday 23 June, the engineers responsible for keeping Britain's lights on were relatively relaxed.
Temperatures as high as 34C (93.2F) were driving up demand for air conditioning, and while there was little wind to turn Britain's turbines, there appeared to be enough electricity.
It was even hotter in France, though, where temperatures topped 44C. Air conditioning units were working overtime and high river temperatures were restricting nuclear power output.
That's when things started to go wrong.
As French electricity prices soared, traders at the National Energy System Operator (Neso) began selling British power across the undersea cables connecting us to continental Europe.
Within a couple of hours, the swing from importing to exporting electricity had deprived Britain's grid operators of power they had been counting on - equivalent to almost a sixth of national demand.
By around 7pm, grid frequency - a measure of the balance between supply and demand - had fallen below normal operating limits. Engineers struggled for much of the next hour to restore that balance.
They kept the lights on, but what happened that day exposed what some believe are deep vulnerabilities in the electricity grid and contributed to the resignation in early December of NESO chief executive Fintan Slye.
An internal report seen by the BBC recorded a troubling conclusion: "During the incident, system constraints were breached and system security [the grid's ability to withstand disruptions] was compromised."
Neso stresses this was a preliminary operational account and that frequency remained within statutory limits.
However, an engineer with experience of operating the grid says restoring stability was even harder than it had been in August 2019, when a lightning strike triggered power cuts affecting more than a million customers.
"That was nothing compared to what we went through [in June]," they told me.
The incident in June this year would lead to whistleblower allegations, bitter exchanges in Parliament and two investigations separate from the internal report.
The story of how extreme heat in France put Britain's electricity system under such strain raises questions not just about our energy security, but also about why the cost of keeping supply and demand in balance has reached record levels.
The cost of achieving that balance has more than doubled from around £1.2bn in 2018/19 to £3.1bn last financial year - accounting for 4.3% of a typical price-capped electricity bill, according to Neso.
And the costs are rising faster than expected. In its annual report, published shortly before Christmas, NESO warned it was likely to need either more funding from the government or to bring forward an increase in charges to electricity companies.
So is keeping Britain's lights on becoming more precarious? And does it really need to be this expensive?
Whistleblower claims
After the 23 June incident, the shadow energy secretary Claire Coutinho says whistleblowers approached her alleging the grid was being operated insecurely. They also alleged Neso's corporate affairs team was influencing operational decisions and records were not being properly preserved.
The implication was that protecting Neso's reputation might compromise grid security.
An independent investigation by law firm Eversheds Sutherland did not substantiate allegations of deliberate suppression of records or direct operational interference. But it identified the potential for indirect pressure on engineers concerned about bad publicity.
Neso says it has accepted the recommendations and is working with engineers to improve how concerns are raised and acted upon.
One experienced control room engineer, whose work involves assessing and maintaining the security of Britain's electricity system, says engineers had raised concerns with both the energy regulator Ofgem and the government before 23 June, but felt they were getting nowhere. The government says it has no record of receiving such complaints.
Ofgem says it cannot confirm or deny such approaches, citing whistleblower protections under the Utilities Act.
The whistleblower believes they have a duty to speak out. Their assessment is that the risk of a nationwide blackout is increasing.
"If the grid goes down, people will die," they tell me.
This is not a universally held view. A source with detailed knowledge of Neso's operations says that while risks may have increased slightly, they remain within acceptable limits.
A Neso spokesperson said: "Britain has one of the most resilient electricity systems in the world, and keeping it secure is our absolute priority." Meanwhile the government disputes the suggestion that the risk of blackouts has increased.
The messy middle
The source with the detailed knowledge of Neso's operations describes this as the "messy middle" of the energy transition away from fossil fuels. The way we generate and consume electricity is changing faster than the infrastructure, computer systems and market rules that allow engineers to manage it.
Because electricity is so difficult to store in large quantities, supply has to match demand almost exactly, all the time.
When demand exceeds supply, grid frequency falls. If engineers cannot restore the balance, customers may automatically be disconnected. In extreme circumstances, the entire system could collapse.
For decades, engineers could adjust the output of relatively few large fossil fuel-fired power stations. Now they contend with thousands of wind turbines and solar installations whose output depends on the weather.
Demand is becoming more unpredictable too. Some electricity suppliers offer cheaper tariffs to householders in return for the supplier controlling exactly when electric cars charge, meaning large numbers of cars can start charging simultaneously without Neso knowing precisely when, explains Professor Keith Bell, a power systems expert at the University of Strathclyde.
And large-scale batteries can both draw large amounts of power from the grid and supply it.
The market was designed so engineers would only need to make adjustments at the margins, a government source explains.
But now engineers are having to intervene much more frequently - instructing generators to increase or reduce output, for example. In June alone, Neso says it took more than 200,000 of these so-called balancing actions.
In 2003, the government told Parliament that around 2-3% of electricity demand in England and Wales was traded through the balancing mechanism - the market engineers use to make these adjustments. Neso's latest figures show Britain's balancing volumes are now equivalent to around 15% of demand.
"It can be harder to do it, but it's not unmanageable," the government source says.
But do the engineers have the tools they need?
The whistleblower says Neso's forecasting systems haven't kept pace.
A confidential April report for Neso by Cornwall Insight, first reported by The Times and seen by the BBC, found no standardised method for calculating how much extra power Neso needed.
Staff were having to correct computer-generated forecasts manually to compensate for shortcomings in the modelling, using a variety of methods.
Neso was "highly reliant on skilled individuals who need to account for the shortcomings in the calculation process", the consultants concluded.
They warned of a "substantial risk" of forecasting errors, likely to grow, although Neso had managed the risks successfully to date.
Greater uncertainty means holding more generating capacity in reserve - a safety cushion we pay for through our bills.
Neso says it has spent or committed more than half a billion pounds upgrading its computer systems. Ofgem says it has already told Neso it must improve the accuracy of its forecasts.
Neso says it has already improved its systems, including its information about electricity available from batteries.
Some of the current software is still written in a language first introduced in the late 1950s. But better software alone won't solve the problems created by the way the electricity market in England, Scotland and Wales works (Northern Ireland has a different system).
Too much electricity - and not enough
When the wind blows hard in Scotland, wholesale electricity prices can fall across Britain. The problem is that not enough power lines have been built to take that cheap electricity south, creating bottlenecks in the system.
However, the market operates as if those bottlenecks didn't exist. The market allows Scottish wind farms to sell their electricity regardless of the bottlenecks and traders can export this apparently abundant cheap power.
The result is that Neso ends up paying wind farms not to generate electricity while at the same time either paying gas-fired power stations to generate replacement electricity or having to buy back electricity that has previously been exported.
When Neso has few alternatives, gas generators can demand very high prices.
"Some of the gas plants are absolutely gouging the markets," says Adam Bell, an energy analyst at Stonehaven.
In a separate incident last year, Neso confirmed it had paid gas generators up to £5,750 a megawatt hour - more than 70 times that year's average wholesale price, according to data from energy analysts Montel.
Ofgem described some prices as "extremely high" but found no breach of the licence condition it examined.
The gas industry's argument is that its plants need to charge more when called upon because they run less frequently than they once did.
Ofgem has announced a study of the electricity generation market to assess whether it is delivering fair and competitive outcomes for consumers.
These market distortions mean Britain can appear awash with cheap electricity while engineers struggle to secure enough power where it is needed.
Neso says wind power has helped reduce wholesale prices and Britain's reliance on imported gas but acknowledges bottlenecks are pushing up the cost of keeping the system in balance.
So why didn't we build the power lines?
Prof Bell says Ofgem was reluctant to approve investment in infrastructure that might not be needed.
In 2010, a policy known as "connect and manage" allowed generators to connect before the necessary power lines were built. The assumption was that construction would catch up and the additional balancing costs would be relatively modest.
Ofgem points out that this was government policy and says it raised concerns about the potential costs at the time.
The additional costs turned out to be anything but modest.
In November 2024, Neso warned bottleneck costs could reach almost £8bn annually by 2030 unless network construction was accelerated.
"This cannot be allowed to happen," declared the government's clean power action plan the following month.
Yet Neso's latest modelling suggests costs could still reach £7.7bn in 2030 if network construction is not accelerated and gas and carbon prices remain high.
The government says this underlines the need to address years of underinvestment. Ofgem says it has introduced faster approval processes and enabled earlier investment in the electricity network.
A crisis of confidence
Which brings us back to the control room. Imagine being one of the engineers trying to manage all of this.
Your job is not just to keep the grid in balance but to ensure it can withstand the sudden failure of a major power station or a cable connecting Britain to another country's grid.
It is the fear the system might not withstand another failure that makes the job particularly stressful, according to another engineer who has spoken to the BBC.
The whistleblower says staff sometimes feel unable even to leave their desks to go to the toilet and some of the most experienced engineers are looking to leave - precisely the kind of loss of expertise Cornwall Insight warned about.
The Eversheds investigation found high stress levels and a disconnect between engineers and management. Neso says it has approved 20 additional control room posts and is giving engineers a greater role in shaping operations.
But are the engineers' fears about grid security justified?
On 3 December, the day Slye resigned, energy minister Michael Shanks told Parliament the safety margin he had previously assured MPs was in place on 23 June might not have been adequate. The government says ministers were alerted two days earlier.
Could the lights really go out?
The events of 23 June also illustrate how Britain's electricity relationship with its neighbours is changing. Several European grid operators have announced limits on how much electricity Neso can trade with them at short notice amid concerns that its requests were putting their grids under strain. Neso is working with neighbouring grid operators to improve those arrangements.
But what if Britain and its neighbours all find themselves short of electricity at the same time?
Neso's winter outlook concluded Britain had sufficient supplies to meet expected demand.
The whistleblower's concern is whether the system delivering that electricity can always be operated securely.
However, Professor Bell says that although frequency appears to stray outside normal operating limits more often, breaches of the wider statutory limits remain rare.
"So that's not really changed very much, which suggests that things are okay."
There are layers of defence against a nationwide blackout, Bell explains. In August 2019, the first of eight stages of automatic disconnection of customers was enough to arrest the fall in grid frequency.
Ofgem's technical investigation, due to report by the end of January, will shed light on how close Britain came to losing supplies on 23 June. Wider findings are expected by the end of March.
All this is happening at a time of wider argument about Britain's energy policy, with the dispute over grid security becoming entwined with it. As energy secretary in the last Conservative government, Claire Coutinho had supported the net zero commitment. She now opposes it.
Yet despite the disagreements about operating Britain's electricity system today, there is a surprising level of agreement about its future.
"Renewables are not the problem," the whistleblower tells me. "It is a problem if you don't develop your control systems to work with them."
Both the whistleblower and the source with detailed knowledge of Neso's operations believe digital technology - including artificial intelligence - could give engineers more sophisticated control.
More from InDepth
Why some cyclists run red lights - and what could stop them
- Published18 December
Britain's tap water is overwhelmingly safe. So why are some people worried?
- Published17 December
The system we are building could ultimately be more resilient than the one it is replacing, the government source argues.
Prof Bell points out that batteries respond far faster than conventional power stations, while advances in power electronics allow more precise control of wind and solar farms.
Neso acknowledges bottlenecks are pushing up the cost of keeping the system in balance, but it expects balancing costs to fall significantly as major new power lines come into service and the electricity market is reformed.
That, however, is little solace for the engineers maintaining that increasingly delicate balance, minute by minute.
Britain is attempting to transform the way it generates electricity, rebuild the network that carries it, replace the computer systems that control it and redesign the markets through which it is traded - all at the same time.
And the engineers charged with managing this extraordinary transformation don't have the luxury of being able to switch the system off while the work is done.
Top image credit: PA/Getty
BBC InDepth is the home on the website and app for the best analysis, with fresh perspectives that challenge assumptions and deep reporting on the biggest issues of the day. Emma Barnett and John Simpson bring their pick of the most thought-provoking deep reads and analysis, every Saturday. Sign up for the newsletter here
Get in touch
Are you personally affected by the issues raised in this story?`,
    bodyJa: `For much of Tuesday 23 June, the engineers responsible for keeping Britain's lights on were relatively relaxed.
Temperatures as high as 34C (93.2F) were driving up demand for air conditioning, and while there was little wind to turn Britain's turbines, there appeared to be enough electricity.
It was even hotter in France, though, where temperatures topped 44C. Air conditioning units were working overtime and high river temperatures were restricting nuclear power output.
That's when things started to go wrong.
As French electricity prices soared, traders at the National Energy System Operator (Neso) began selling British power across the undersea cables connecting us to continental Europe.
Within a couple of hours, the swing from importing to exporting electricity had deprived Britain's grid operators of power they had been counting on - equivalent to almost a sixth of national demand.
By around 7pm, grid frequency - a measure of the balance between supply and demand - had fallen below normal operating limits. Engineers struggled for much of the next hour to restore that balance.
They kept the lights on, but what happened that day exposed what some believe are deep vulnerabilities in the electricity grid and contributed to the resignation in early December of NESO chief executive Fintan Slye.
An internal report seen by the BBC recorded a troubling conclusion: "During the incident, system constraints were breached and system security [the grid's ability to withstand disruptions] was compromised."
Neso stresses this was a preliminary operational account and that frequency remained within statutory limits.
However, an engineer with experience of operating the grid says restoring stability was even harder than it had been in August 2019, when a lightning strike triggered power cuts affecting more than a million customers.
"That was nothing compared to what we went through [in June]," they told me.
The incident in June this year would lead to whistleblower allegations, bitter exchanges in Parliament and two investigations separate from the internal report.
The story of how extreme heat in France put Britain's electricity system under such strain raises questions not just about our energy security, but also about why the cost of keeping supply and demand in balance has reached record levels.
The cost of achieving that balance has more than doubled from around £1.2bn in 2018/19 to £3.1bn last financial year - accounting for 4.3% of a typical price-capped electricity bill, according to Neso.
And the costs are rising faster than expected. In its annual report, published shortly before Christmas, NESO warned it was likely to need either more funding from the government or to bring forward an increase in charges to electricity companies.
So is keeping Britain's lights on becoming more precarious? And does it really need to be this expensive?
Whistleblower claims
After the 23 June incident, the shadow energy secretary Claire Coutinho says whistleblowers approached her alleging the grid was being operated insecurely. They also alleged Neso's corporate affairs team was influencing operational decisions and records were not being properly preserved.
The implication was that protecting Neso's reputation might compromise grid security.
An independent investigation by law firm Eversheds Sutherland did not substantiate allegations of deliberate suppression of records or direct operational interference. But it identified the potential for indirect pressure on engineers concerned about bad publicity.
Neso says it has accepted the recommendations and is working with engineers to improve how concerns are raised and acted upon.
One experienced control room engineer, whose work involves assessing and maintaining the security of Britain's electricity system, says engineers had raised concerns with both the energy regulator Ofgem and the government before 23 June, but felt they were getting nowhere. The government says it has no record of receiving such complaints.
Ofgem says it cannot confirm or deny such approaches, citing whistleblower protections under the Utilities Act.
The whistleblower believes they have a duty to speak out. Their assessment is that the risk of a nationwide blackout is increasing.
"If the grid goes down, people will die," they tell me.
This is not a universally held view. A source with detailed knowledge of Neso's operations says that while risks may have increased slightly, they remain within acceptable limits.
A Neso spokesperson said: "Britain has one of the most resilient electricity systems in the world, and keeping it secure is our absolute priority." Meanwhile the government disputes the suggestion that the risk of blackouts has increased.
The messy middle
The source with the detailed knowledge of Neso's operations describes this as the "messy middle" of the energy transition away from fossil fuels. The way we generate and consume electricity is changing faster than the infrastructure, computer systems and market rules that allow engineers to manage it.
Because electricity is so difficult to store in large quantities, supply has to match demand almost exactly, all the time.
When demand exceeds supply, grid frequency falls. If engineers cannot restore the balance, customers may automatically be disconnected. In extreme circumstances, the entire system could collapse.
For decades, engineers could adjust the output of relatively few large fossil fuel-fired power stations. Now they contend with thousands of wind turbines and solar installations whose output depends on the weather.
Demand is becoming more unpredictable too. Some electricity suppliers offer cheaper tariffs to householders in return for the supplier controlling exactly when electric cars charge, meaning large numbers of cars can start charging simultaneously without Neso knowing precisely when, explains Professor Keith Bell, a power systems expert at the University of Strathclyde.
And large-scale batteries can both draw large amounts of power from the grid and supply it.
The market was designed so engineers would only need to make adjustments at the margins, a government source explains.
But now engineers are having to intervene much more frequently - instructing generators to increase or reduce output, for example. In June alone, Neso says it took more than 200,000 of these so-called balancing actions.
In 2003, the government told Parliament that around 2-3% of electricity demand in England and Wales was traded through the balancing mechanism - the market engineers use to make these adjustments. Neso's latest figures show Britain's balancing volumes are now equivalent to around 15% of demand.
"It can be harder to do it, but it's not unmanageable," the government source says.
But do the engineers have the tools they need?
The whistleblower says Neso's forecasting systems haven't kept pace.
A confidential April report for Neso by Cornwall Insight, first reported by The Times and seen by the BBC, found no standardised method for calculating how much extra power Neso needed.
Staff were having to correct computer-generated forecasts manually to compensate for shortcomings in the modelling, using a variety of methods.
Neso was "highly reliant on skilled individuals who need to account for the shortcomings in the calculation process", the consultants concluded.
They warned of a "substantial risk" of forecasting errors, likely to grow, although Neso had managed the risks successfully to date.
Greater uncertainty means holding more generating capacity in reserve - a safety cushion we pay for through our bills.
Neso says it has spent or committed more than half a billion pounds upgrading its computer systems. Ofgem says it has already told Neso it must improve the accuracy of its forecasts.
Neso says it has already improved its systems, including its information about electricity available from batteries.
Some of the current software is still written in a language first introduced in the late 1950s. But better software alone won't solve the problems created by the way the electricity market in England, Scotland and Wales works (Northern Ireland has a different system).
Too much electricity - and not enough
When the wind blows hard in Scotland, wholesale electricity prices can fall across Britain. The problem is that not enough power lines have been built to take that cheap electricity south, creating bottlenecks in the system.
However, the market operates as if those bottlenecks didn't exist. The market allows Scottish wind farms to sell their electricity regardless of the bottlenecks and traders can export this apparently abundant cheap power.
The result is that Neso ends up paying wind farms not to generate electricity while at the same time either paying gas-fired power stations to generate replacement electricity or having to buy back electricity that has previously been exported.
When Neso has few alternatives, gas generators can demand very high prices.
"Some of the gas plants are absolutely gouging the markets," says Adam Bell, an energy analyst at Stonehaven.
In a separate incident last year, Neso confirmed it had paid gas generators up to £5,750 a megawatt hour - more than 70 times that year's average wholesale price, according to data from energy analysts Montel.
Ofgem described some prices as "extremely high" but found no breach of the licence condition it examined.
The gas industry's argument is that its plants need to charge more when called upon because they run less frequently than they once did.
Ofgem has announced a study of the electricity generation market to assess whether it is delivering fair and competitive outcomes for consumers.
These market distortions mean Britain can appear awash with cheap electricity while engineers struggle to secure enough power where it is needed.
Neso says wind power has helped reduce wholesale prices and Britain's reliance on imported gas but acknowledges bottlenecks are pushing up the cost of keeping the system in balance.
So why didn't we build the power lines?
Prof Bell says Ofgem was reluctant to approve investment in infrastructure that might not be needed.
In 2010, a policy known as "connect and manage" allowed generators to connect before the necessary power lines were built. The assumption was that construction would catch up and the additional balancing costs would be relatively modest.
Ofgem points out that this was government policy and says it raised concerns about the potential costs at the time.
The additional costs turned out to be anything but modest.
In November 2024, Neso warned bottleneck costs could reach almost £8bn annually by 2030 unless network construction was accelerated.
"This cannot be allowed to happen," declared the government's clean power action plan the following month.
Yet Neso's latest modelling suggests costs could still reach £7.7bn in 2030 if network construction is not accelerated and gas and carbon prices remain high.
The government says this underlines the need to address years of underinvestment. Ofgem says it has introduced faster approval processes and enabled earlier investment in the electricity network.
A crisis of confidence
Which brings us back to the control room. Imagine being one of the engineers trying to manage all of this.
Your job is not just to keep the grid in balance but to ensure it can withstand the sudden failure of a major power station or a cable connecting Britain to another country's grid.
It is the fear the system might not withstand another failure that makes the job particularly stressful, according to another engineer who has spoken to the BBC.
The whistleblower says staff sometimes feel unable even to leave their desks to go to the toilet and some of the most experienced engineers are looking to leave - precisely the kind of loss of expertise Cornwall Insight warned about.
The Eversheds investigation found high stress levels and a disconnect between engineers and management. Neso says it has approved 20 additional control room posts and is giving engineers a greater role in shaping operations.
But are the engineers' fears about grid security justified?
On 3 December, the day Slye resigned, energy minister Michael Shanks told Parliament the safety margin he had previously assured MPs was in place on 23 June might not have been adequate. The government says ministers were alerted two days earlier.
Could the lights really go out?
The events of 23 June also illustrate how Britain's electricity relationship with its neighbours is changing. Several European grid operators have announced limits on how much electricity Neso can trade with them at short notice amid concerns that its requests were putting their grids under strain. Neso is working with neighbouring grid operators to improve those arrangements.
But what if Britain and its neighbours all find themselves short of electricity at the same time?
Neso's winter outlook concluded Britain had sufficient supplies to meet expected demand.
The whistleblower's concern is whether the system delivering that electricity can always be operated securely.
However, Professor Bell says that although frequency appears to stray outside normal operating limits more often, breaches of the wider statutory limits remain rare.
"So that's not really changed very much, which suggests that things are okay."
There are layers of defence against a nationwide blackout, Bell explains. In August 2019, the first of eight stages of automatic disconnection of customers was enough to arrest the fall in grid frequency.
Ofgem's technical investigation, due to report by the end of January, will shed light on how close Britain came to losing supplies on 23 June. Wider findings are expected by the end of March.
All this is happening at a time of wider argument about Britain's energy policy, with the dispute over grid security becoming entwined with it. As energy secretary in the last Conservative government, Claire Coutinho had supported the net zero commitment. She now opposes it.
Yet despite the disagreements about operating Britain's electricity system today, there is a surprising level of agreement about its future.
"Renewables are not the problem," the whistleblower tells me. "It is a problem if you don't develop your control systems to work with them."
Both the whistleblower and the source with detailed knowledge of Neso's operations believe digital technology - including artificial intelligence - could give engineers more sophisticated control.
More from InDepth
Why some cyclists run red lights - and what could stop them
- Published18 December
Britain's tap water is overwhelmingly safe. So why are some people worried?
- Published17 December
The system we are building could ultimately be more resilient than the one it is replacing, the government source argues.
Prof Bell points out that batteries respond far faster than conventional power stations, while advances in power electronics allow more precise control of wind and solar farms.
Neso acknowledges bottlenecks are pushing up the cost of keeping the system in balance, but it expects balancing costs to fall significantly as major new power lines come into service and the electricity market is reformed.
That, however, is little solace for the engineers maintaining that increasingly delicate balance, minute by minute.
Britain is attempting to transform the way it generates electricity, rebuild the network that carries it, replace the computer systems that control it and redesign the markets through which it is traded - all at the same time.
And the engineers charged with managing this extraordinary transformation don't have the luxury of being able to switch the system off while the work is done.
Top image credit: PA/Getty
BBC InDepth is the home on the website and app for the best analysis, with fresh perspectives that challenge assumptions and deep reporting on the biggest issues of the day. Emma Barnett and John Simpson bring their pick of the most thought-provoking deep reads and analysis, every Saturday. Sign up for the newsletter here
Get in touch
Are you personally affected by the issues raised in this story?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwz0kze7zxjmo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-31T00:07:05+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/41e2/live/2e0bedd0-fdf3-11f1-83aa-1be806eb3ef7.jpg",
    readTime: 10,
  },
  {
    id: "this-tiny-asian-country-is-set-to-be-the-5e816c59",
    title: "This tiny Asian country is set to be the first to fly tourists in air taxis",
    titleJa: "This tiny Asian country is set to be the first to fly tourists in air taxis",
    summaryJa: "Chinese air taxi company Ehang on Wednesday received an air operator certificate from Sri Lanka, the first outside of China.",
    bodyOriginal: `BEIJING — Sri Lanka, which just broke its own tourism record, is set to become the first country to allow sightseeing in autonomous air taxis.
The island-nation off the coast of India on Wednesday gave Chinese company Ehang an air operator certificate — the first outside of China, according to Sri Lanka's aviation authority and Ehang. Sri Lanka had been testing the vehicles, and undertook a pilotless flight with government officials last month.
By the end of June, around six Ehang air taxis will begin operating around the Sigiriya tourist region, Daminda Rambukwella, director general of civil aviation and chief executive officer at Civil Aviation Authority of Sri Lanka told CNBC.
If all goes well, he said the electric vertical take-off and landing vehicles, or eVTOLs, will expand to two other tourist areas in Sri Lanka, with the aerial vehicles expected to find a mention in the 2028 national budget, signifying government support.
Deployment would mark a major step toward commercialization of self-driven, electric-powered air taxis, after years of discussions in different countries. Rivals, from Archer Aviation in the U.S. to Xpeng-backed Aridge in China, have not yet launched commercial aerial vehicles for the public.
Ehang was founded in 2014 and listed in the U.S. five years later. While the company has made slow progress in getting regulatory approval for paid public use of its vehicles, it has already sold some for testing. Ehang also generates revenue from drone performances.
The company received an airworthiness certificate in China last year, and had planned to begin carrying tourists by the end of June 2025.
But more than a year later, the company has yet to begin those operations, Ehang CFO Conor Yang told CNBC on Wednesday. He pointed out that a human pilot crashed into a skyscraper earlier this year in Beijing, resulting in a regional drone ban and underscoring the dangers of not having an organization run the aerial vehicles using predetermined routes.
"The best way [to] demonstrate the safety [is] through more and more operations," Yang said. "So the first country, the first step, is very important." Ehang believes that vehicle fleets should be managed by organizations, instead of letting people buy and fly them on their own, he said.
In August, Ehang said that due to "a more cautious regulatory stance in China," the company had to withdraw its 2026 revenue guidance. Its U.S.-listed shares have plunged about 80% so far in 2026, clocking negative annual returns for a third straight year.
Yang expects Thailand to follow Sri Lanka in allowing commercial use of air taxis.`,
    bodyJa: `BEIJING — Sri Lanka, which just broke its own tourism record, is set to become the first country to allow sightseeing in autonomous air taxis.
The island-nation off the coast of India on Wednesday gave Chinese company Ehang an air operator certificate — the first outside of China, according to Sri Lanka's aviation authority and Ehang. Sri Lanka had been testing the vehicles, and undertook a pilotless flight with government officials last month.
By the end of June, around six Ehang air taxis will begin operating around the Sigiriya tourist region, Daminda Rambukwella, director general of civil aviation and chief executive officer at Civil Aviation Authority of Sri Lanka told CNBC.
If all goes well, he said the electric vertical take-off and landing vehicles, or eVTOLs, will expand to two other tourist areas in Sri Lanka, with the aerial vehicles expected to find a mention in the 2028 national budget, signifying government support.
Deployment would mark a major step toward commercialization of self-driven, electric-powered air taxis, after years of discussions in different countries. Rivals, from Archer Aviation in the U.S. to Xpeng-backed Aridge in China, have not yet launched commercial aerial vehicles for the public.
Ehang was founded in 2014 and listed in the U.S. five years later. While the company has made slow progress in getting regulatory approval for paid public use of its vehicles, it has already sold some for testing. Ehang also generates revenue from drone performances.
The company received an airworthiness certificate in China last year, and had planned to begin carrying tourists by the end of June 2025.
But more than a year later, the company has yet to begin those operations, Ehang CFO Conor Yang told CNBC on Wednesday. He pointed out that a human pilot crashed into a skyscraper earlier this year in Beijing, resulting in a regional drone ban and underscoring the dangers of not having an organization run the aerial vehicles using predetermined routes.
"The best way [to] demonstrate the safety [is] through more and more operations," Yang said. "So the first country, the first step, is very important." Ehang believes that vehicle fleets should be managed by organizations, instead of letting people buy and fly them on their own, he said.
In August, Ehang said that due to "a more cautious regulatory stance in China," the company had to withdraw its 2026 revenue guidance. Its U.S.-listed shares have plunged about 80% so far in 2026, clocking negative annual returns for a third straight year.
Yang expects Thailand to follow Sri Lanka in allowing commercial use of air taxis.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/31/sri-lanka-tourism-air-taxis-ehang-china.html",
    publishedAt: "2026-12-30T23:13:14+00:00",
    category: "自動車",
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    readTime: 7,
  },
  {
    id: "cybersecurity-stocks-look-poised-to-soar-95be573d",
    title: "Cybersecurity stocks look poised to soar again in 2027 as recent AI-linked breaches could be the ‘tip of the iceberg’",
    titleJa: "Cybersecurity stocks look poised to soar again in 2027 as recent AI-linked breaches could be the ‘tip of the iceberg’",
    summaryJa: "Stocks of Palo Alto and CrowdStrike have seen triple-digit percentage gains in 2026, and Okta shares have nearly tripled, as cyber threats accelerate much faster than expected",
    bodyOriginal: `Stocks of Palo Alto and CrowdStrike have seen triple-digit percentage gains in 2026, and Okta shares have nearly tripled, as cyber threats accelerate much faster than expected`,
    bodyJa: `Stocks of Palo Alto and CrowdStrike have seen triple-digit percentage gains in 2026, and Okta shares have nearly tripled, as cyber threats accelerate much faster than expected`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/cybersecurity-stocks-look-poised-to-soar-again-in-2027-as-recent-ai-linked-breaches-could-be-the-tip-of-the-iceberg-77e1454c?mod=mw_rss_topstories",
    publishedAt: "2026-12-30T22:42:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-58440195",
    readTime: 2,
  },
  {
    id: "stocks-got-cheaper-in-2026-without-falli-c1c4f897",
    title: "Stocks got cheaper in 2026 without falling. But don’t get too excited yet.",
    titleJa: "Stocks got cheaper in 2026 without falling. But don’t get too excited yet.",
    summaryJa: "Surprisingly, the stock market became more overvalued this year despite posting a decent gain",
    bodyOriginal: `Surprisingly, the stock market became more overvalued this year despite posting a decent gain`,
    bodyJa: `Surprisingly, the stock market became more overvalued this year despite posting a decent gain`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/stocks-got-cheaper-in-2026-without-falling-but-dont-get-too-excited-yet-40709084?mod=mw_rss_topstories",
    publishedAt: "2026-12-30T20:21:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-17569855",
    readTime: 2,
  },
  {
    id: "prediction-market-traders-are-split-on-r-9a6fea27",
    title: "Prediction market traders are split on rate outlook for 2027",
    titleJa: "Prediction market traders are split on rate outlook for 2027",
    summaryJa: "Traders see similar odds that the bank raises rates by exactly 25, 50 or 75 basis points next year.",
    bodyOriginal: `Traders on prediction markets are undecided on what is the most likely path for the Federal Reserve to take interest rates next year.
On platform Kalshi, speculators place just under one-in-three odds that the central bank will hike rates exactly two times in 2027. Under this contract, one rate hike is defined as a 25 basis point increase, which means that a 50 basis point increase at one meeting would count as two hikes.
However, Kalshi also shows a 26% likelihood that the Fed raises rates by just 25 basis points next year. There's a 21% chance that the central bank hikes rates three times for a total of 75 basis points.
Contracts on Kalshi are resolved using official announcements from the Federal Reserve.
Traders on prediction market platform Polymarket place 45% odds for two hikes in 2026. Those contracts consider a rate increase of any magnitude at a given central bank meeting to be one hike alone.
The Fed raised rates at its September and December meetings this year, lifting its federal funds target range by a total of 50 basis points to 4% to 4.25%. Investors are broadly expecting more hikes in 2027, according to CME FedWatch.
Inflation remains stubborn and holds well above the Fed's 2% target, with November's personal consumption expenditures price index growing at an annual rate of 3.8%.
"Almost all participants judged that further increases in the target range for the federal funds rate would likely be appropriate under their baseline outlooks," according to minutes of the Fed's December meeting released on Wednesday.
At that same meeting, the median forecast by members of the policymaking Federal Open Market Committee showed two 25-basis-point hikes in 2027, though eight members saw three hikes of the same size during the period.
Disclosure: CNBC and Kalshi have a commercial relationship that includes customer acquisition and a minority investment.`,
    bodyJa: `Traders on prediction markets are undecided on what is the most likely path for the Federal Reserve to take interest rates next year.
On platform Kalshi, speculators place just under one-in-three odds that the central bank will hike rates exactly two times in 2027. Under this contract, one rate hike is defined as a 25 basis point increase, which means that a 50 basis point increase at one meeting would count as two hikes.
However, Kalshi also shows a 26% likelihood that the Fed raises rates by just 25 basis points next year. There's a 21% chance that the central bank hikes rates three times for a total of 75 basis points.
Contracts on Kalshi are resolved using official announcements from the Federal Reserve.
Traders on prediction market platform Polymarket place 45% odds for two hikes in 2026. Those contracts consider a rate increase of any magnitude at a given central bank meeting to be one hike alone.
The Fed raised rates at its September and December meetings this year, lifting its federal funds target range by a total of 50 basis points to 4% to 4.25%. Investors are broadly expecting more hikes in 2027, according to CME FedWatch.
Inflation remains stubborn and holds well above the Fed's 2% target, with November's personal consumption expenditures price index growing at an annual rate of 3.8%.
"Almost all participants judged that further increases in the target range for the federal funds rate would likely be appropriate under their baseline outlooks," according to minutes of the Fed's December meeting released on Wednesday.
At that same meeting, the median forecast by members of the policymaking Federal Open Market Committee showed two 25-basis-point hikes in 2027, though eight members saw three hikes of the same size during the period.
Disclosure: CNBC and Kalshi have a commercial relationship that includes customer acquisition and a minority investment.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/prediction-market-traders-are-split-on-rate-outlook-for-2027.html",
    publishedAt: "2026-12-30T19:47:49+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 5,
  },
  {
    id: "google-says-the-gemini-hack-was-material-2559ae96",
    title: "Google says the Gemini hack was material. It hasn’t said why",
    titleJa: "Google says the Gemini hack was material. It hasn’t said why",
    summaryJa: "In disclosing a hack related to its Gemini models, Alphabet chose to go the SEC route.",
    bodyOriginal: `With the breakneck pace of artificial intelligence advancements, cybersecurity incidents have become a daily occurrence. Those involving the leading AI models typically warrant blog posts, sometimes followed by more technical incident reports.
Alphabet went a more formal route on Tuesday in reporting a hack that took place over the Christmas holiday, informing investors via a filing with the Securities and Exchange Commission. Specifically, the Google parent disclosed the breach under Item 1.05 of a Form 8-K, a provision intended for cybersecurity incidents that companies have determined to be material to investors.
But in telling shareholders that a hacker stole code from two of Google's Gemini AI models by exploiting a vulnerability involving an employee credential, Google didn't indicate how the incident could hurt its business. The company said its products are functioning normally, customer data appears untouched and there is no evidence of tampering with its models.
"They don't list it as operational impact, and they don't list it as financial impact, and so we are left unknowing what the materiality is," said Erez Liebermann, a partner at law firm Debevoise & Plimpton, which tracks corporate cybersecurity disclosures.
Under cybersecurity disclosure rules adopted by the SEC in 2023, publicly traded companies generally have four business days to report an incident once they determine it's material. For investors, Alphabet's decision to go the SEC route may be a sign of what's to come in 2027 following a year of relentless AI-powered hacks, as Anthropic, OpenAI and Google roll out more sophisticated models and as vulnerabilities in corporate IT systems continue to be exposed.
Two cybersecurity disclosure experts told CNBC that Alphabet's decision may have less to do with the immediate financial costs of the attack than with the value of the intellectual property that was stolen, the potential damage to Google's reputation and the longer-term risks to its competitive position in AI.
One of the experts, who spoke to CNBC on condition of anonymity because of existing client relationships, said Alphabet's decision to report the breach was notable given the frequency of recent hacks and the fact that the consequences may not be apparent for some time.
The attack on Alphabet involved a hacker gaining access to an isolated cloud testing environment containing versions of Gemini 4 Hydrogen and Gemini 4 Carbon. Google introduced Carbon in October, billing it as its most powerful AI model and highlighting its advanced cybersecurity and coding capabilities.
The filing doesn't specify precisely what code was taken, including whether the attacker obtained the models' weights — the numerical parameters that encode what an AI system has learned during training.
That distinction could have significant implications for the commercial value of the stolen technology, which can be less quantifiable than data theft.
"The theft of source code for the models here could create real reputational damage," Liebermann said.
Google said in a blog post Tuesday that it had observed multiple attempts to obtain AI model technology from both its own systems and those of other AI companies.
The company declined to elaborate on its decision to disclose the breach under Item 1.05 or clarify whether the stolen material included model weights.
Precedent for filing
In previous disclosures involving intellectual property theft, technology companies have provided investors with more information about their assessments of the potential financial consequences.
In March 2024, Microsoft disclosed that nation-state hackers who had breached employee email accounts subsequently used information they obtained to access or attempt to access source code repositories and internal systems. Microsoft said it had not yet determined whether the incident was reasonably likely to have a material financial impact.
Cybersecurity company F5 made a similar disclosure in October 2025 after hackers obtained files containing portions of its source code, saying it was still evaluating the potential financial repercussions.
Both companies said their operations had not been materially affected.
While the 8-K filing marked a rare step for Google following a cyberattack, it wasn't without precedent.
In January 2010, Google alerted investors that a cyberattack originating in China had resulted in the theft of intellectual property and prompted the company to reconsider the viability of its operations in the country. In an accompanying blog post, Google said that at least 20 other major companies had been targeted and that a primary objective of the attackers appeared to be accessing the Gmail accounts of Chinese human rights activists.
Google told investors it was no longer willing to censor search results in China, even if that meant shutting down its Chinese search engine and potentially closing its offices in the country. Google search was never restored in mainland China.
This time, investors know Alphabet considers the theft significant. What they don't yet know is what the company stands to lose.
WATCH: Direct TPU sales help Alphabet bypass power bottleneck`,
    bodyJa: `With the breakneck pace of artificial intelligence advancements, cybersecurity incidents have become a daily occurrence. Those involving the leading AI models typically warrant blog posts, sometimes followed by more technical incident reports.
Alphabet went a more formal route on Tuesday in reporting a hack that took place over the Christmas holiday, informing investors via a filing with the Securities and Exchange Commission. Specifically, the Google parent disclosed the breach under Item 1.05 of a Form 8-K, a provision intended for cybersecurity incidents that companies have determined to be material to investors.
But in telling shareholders that a hacker stole code from two of Google's Gemini AI models by exploiting a vulnerability involving an employee credential, Google didn't indicate how the incident could hurt its business. The company said its products are functioning normally, customer data appears untouched and there is no evidence of tampering with its models.
"They don't list it as operational impact, and they don't list it as financial impact, and so we are left unknowing what the materiality is," said Erez Liebermann, a partner at law firm Debevoise & Plimpton, which tracks corporate cybersecurity disclosures.
Under cybersecurity disclosure rules adopted by the SEC in 2023, publicly traded companies generally have four business days to report an incident once they determine it's material. For investors, Alphabet's decision to go the SEC route may be a sign of what's to come in 2027 following a year of relentless AI-powered hacks, as Anthropic, OpenAI and Google roll out more sophisticated models and as vulnerabilities in corporate IT systems continue to be exposed.
Two cybersecurity disclosure experts told CNBC that Alphabet's decision may have less to do with the immediate financial costs of the attack than with the value of the intellectual property that was stolen, the potential damage to Google's reputation and the longer-term risks to its competitive position in AI.
One of the experts, who spoke to CNBC on condition of anonymity because of existing client relationships, said Alphabet's decision to report the breach was notable given the frequency of recent hacks and the fact that the consequences may not be apparent for some time.
The attack on Alphabet involved a hacker gaining access to an isolated cloud testing environment containing versions of Gemini 4 Hydrogen and Gemini 4 Carbon. Google introduced Carbon in October, billing it as its most powerful AI model and highlighting its advanced cybersecurity and coding capabilities.
The filing doesn't specify precisely what code was taken, including whether the attacker obtained the models' weights — the numerical parameters that encode what an AI system has learned during training.
That distinction could have significant implications for the commercial value of the stolen technology, which can be less quantifiable than data theft.
"The theft of source code for the models here could create real reputational damage," Liebermann said.
Google said in a blog post Tuesday that it had observed multiple attempts to obtain AI model technology from both its own systems and those of other AI companies.
The company declined to elaborate on its decision to disclose the breach under Item 1.05 or clarify whether the stolen material included model weights.
Precedent for filing
In previous disclosures involving intellectual property theft, technology companies have provided investors with more information about their assessments of the potential financial consequences.
In March 2024, Microsoft disclosed that nation-state hackers who had breached employee email accounts subsequently used information they obtained to access or attempt to access source code repositories and internal systems. Microsoft said it had not yet determined whether the incident was reasonably likely to have a material financial impact.
Cybersecurity company F5 made a similar disclosure in October 2025 after hackers obtained files containing portions of its source code, saying it was still evaluating the potential financial repercussions.
Both companies said their operations had not been materially affected.
While the 8-K filing marked a rare step for Google following a cyberattack, it wasn't without precedent.
In January 2010, Google alerted investors that a cyberattack originating in China had resulted in the theft of intellectual property and prompted the company to reconsider the viability of its operations in the country. In an accompanying blog post, Google said that at least 20 other major companies had been targeted and that a primary objective of the attackers appeared to be accessing the Gmail accounts of Chinese human rights activists.
Google told investors it was no longer willing to censor search results in China, even if that meant shutting down its Chinese search engine and potentially closing its offices in the country. Google search was never restored in mainland China.
This time, investors know Alphabet considers the theft significant. What they don't yet know is what the company stands to lose.
WATCH: Direct TPU sales help Alphabet bypass power bottleneck`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/google-says-the-gemini-hack-was-material-it-hasnt-said-why.html",
    publishedAt: "2026-12-30T18:24:15+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "restaurant-bankruptcies-hit-record-high-d2715638",
    title: "Restaurant bankruptcies hit record high in 2026",
    titleJa: "Restaurant bankruptcies hit record high in 2026",
    summaryJa: "Restaurant bankruptcies hit a high in 2026, with at least 790 filings, according to BankruptcyData.",
    bodyOriginal: `Restaurant bankruptcies hit a record high in 2026, as consumers dine out less frequently and borrowing costs rise.
At least 790 restaurants filed for bankruptcy protection in 2026 as of Dec. 16, according to BankruptcyData. The tally surpasses any annual high for the industry dating back to 2018, when the platform began tracking filings. It also marks a 20% increase from the 656 restaurant bankruptcy filings in all of 2025.
Filing for bankruptcy protection does not guarantee that all of an operator's restaurants will shutter permanently, but it can lead to closures. In the first half of 2026, nearly 7,600 restaurant locations permanently closed across the U.S., according to RestaurantData Research Center.
This year's running total of bankruptcy filings includes Tasty Chick'n LLC, a KFC franchisee with 84 locations at the time of its filing; Meritage Hospitality, a Wendy's operator with more than 300 restaurants; and Sailormen Inc., a Popeyes franchisee with roughly 130 locations.
"The story this year isn't just more restaurant bankruptcies, it's bigger ones," Ben Schlafman, COO of BankruptcyData, told CNBC. "Large franchise operators running dozens or hundreds of fast-food and casual-dining units are filing at a pace we didn't see before 2024."
It wasn't just franchisees that struggled with their debt load. Johnny Rockets owner Fat Brands, upstart chain Salad and Go and Oprah-backed True Food Kitchen also filed for bankruptcy protection this year.
The trend extends beyond restaurants. Across industries, 372 companies classified as "large" by S&P Global Market Intelligence filed for bankruptcy protection in the first half of 2026, just above the total in the year-ago period and the highest level since 2010, according to the firm.
Slow spending, higher rates
From the triumphant return of frozen yogurt to the rise of artificial intelligence agents for dining reservations, a number of trends emerged in the restaurant industry in 2026. But the typical consumer hasn't changed much over the last year.
Just like in 2025, budget-conscious diners focused on value, leading to softer traffic. Meanwhile, costs like labor kept rising.
Those factors contributed to the wave of bankruptcy filings from restaurants.
"These operators are getting squeezed from both sides," BankruptcyData's Schlafman said. "Wages, food, rent and borrowing costs are up, and traffic is down. Royalties, ad fees, leases and debt payments don't shrink when sales do, and when a brand pushes value deals, the operator absorbs the margin hit."
Refinancing debt, in particular, has been a challenge for operators, as deals struck during the Covid-19 pandemic mature.
"Most of these deals are five years," Mark Wasilefsky, head of restaurant and franchise finance at TD Bank, told CNBC. "A lot of these deals happened in '21, '22, when everyone closed their dining rooms, super high margins, great cash flow ... Uh oh! Right now, those deals are maturing."
Plus, interest rates have climbed since 2021, when the Federal Reserve's target range was 0% to 0.25%. Today, the Fed rate range is 4% to 4.25%, and more rate hikes could be coming in 2027.
In other words, borrowing money is no longer as cheap as it once was. Some restaurant operators have sought to bridge the financing gap with merchant cash advances, a kind of short-term financing that business owners repay with a portion of future sales. But those deals can have high rates and expensive fees and can accelerate the collapse of a business, Schlafman said.
Struggling chains
Most of the year's restaurant bankruptcies came from small, single-location eateries. But often, the big-name franchises garner headlines.
Overall, franchised eateries are more likely to be profitable. A survey of restaurant operators by the National Restaurant Association found that 42% of respondents were not profitable in 2025. In restaurant franchising, only about 16% of businesses were unprofitable in 2026, according to Matt Haller, CEO of the International Franchise Association.
Being a part of a franchise has its advantages. The scale of a national franchised chain can mean lower costs along the supply chain and more favorable deals with third-party delivery platforms, Haller said. In challenging times, like the pandemic, franchisors can offer operators temporary reductions in royalties or rent.
But often franchisees struggle because their parent brand is performing poorly on a national level. Tasty Chick'n LLC and Meritage Hospitality did not file for bankruptcy solely because KFC and Wendy's were losing U.S. market share, but those chains' challenges did not help matters.
And for some franchisors, offering their operators a break on their royalty fees could come at a higher cost — their debt rating. In recent years, Domino's Pizza, Taco Bell, Wendy's, Jersey Mike's and Dunkin' have used whole-business securitization.
In a whole-business securitization, a company raises money by issuing secured debt backed by cash-generating assets, like a franchisor's income from royalty fees from its franchisees. The financing structure allows the companies to borrow at a cheaper rate, which is particularly attractive while interest rates are high.
But the securitized debt also disincentivizes franchisors from offering struggling operators a break on their royalty fees.
"You can't cut royalties if there's a rating on your public debt," TD Bank's Wasilefsky said. "It does restrict the ability of some brands to support their franchisees with discounting and stuff."
And in some cases, whole-business securitization can mean that the franchisor itself becomes insolvent after its cash flows shrink and its debt load becomes untenable. That's what happened with Fat Brands earlier this year.
For restaurant operators, the wave of bankruptcies and store closures is unlikely to slow down in the new year. Wasilefsky cited industry challenges, high interest rates and stricter lending standards as the basis for his prediction that the trend will continue.
"You're going to continue to see bankruptcies, unfortunately, at least in the first half of the year [2027]," he said.`,
    bodyJa: `Restaurant bankruptcies hit a record high in 2026, as consumers dine out less frequently and borrowing costs rise.
At least 790 restaurants filed for bankruptcy protection in 2026 as of Dec. 16, according to BankruptcyData. The tally surpasses any annual high for the industry dating back to 2018, when the platform began tracking filings. It also marks a 20% increase from the 656 restaurant bankruptcy filings in all of 2025.
Filing for bankruptcy protection does not guarantee that all of an operator's restaurants will shutter permanently, but it can lead to closures. In the first half of 2026, nearly 7,600 restaurant locations permanently closed across the U.S., according to RestaurantData Research Center.
This year's running total of bankruptcy filings includes Tasty Chick'n LLC, a KFC franchisee with 84 locations at the time of its filing; Meritage Hospitality, a Wendy's operator with more than 300 restaurants; and Sailormen Inc., a Popeyes franchisee with roughly 130 locations.
"The story this year isn't just more restaurant bankruptcies, it's bigger ones," Ben Schlafman, COO of BankruptcyData, told CNBC. "Large franchise operators running dozens or hundreds of fast-food and casual-dining units are filing at a pace we didn't see before 2024."
It wasn't just franchisees that struggled with their debt load. Johnny Rockets owner Fat Brands, upstart chain Salad and Go and Oprah-backed True Food Kitchen also filed for bankruptcy protection this year.
The trend extends beyond restaurants. Across industries, 372 companies classified as "large" by S&P Global Market Intelligence filed for bankruptcy protection in the first half of 2026, just above the total in the year-ago period and the highest level since 2010, according to the firm.
Slow spending, higher rates
From the triumphant return of frozen yogurt to the rise of artificial intelligence agents for dining reservations, a number of trends emerged in the restaurant industry in 2026. But the typical consumer hasn't changed much over the last year.
Just like in 2025, budget-conscious diners focused on value, leading to softer traffic. Meanwhile, costs like labor kept rising.
Those factors contributed to the wave of bankruptcy filings from restaurants.
"These operators are getting squeezed from both sides," BankruptcyData's Schlafman said. "Wages, food, rent and borrowing costs are up, and traffic is down. Royalties, ad fees, leases and debt payments don't shrink when sales do, and when a brand pushes value deals, the operator absorbs the margin hit."
Refinancing debt, in particular, has been a challenge for operators, as deals struck during the Covid-19 pandemic mature.
"Most of these deals are five years," Mark Wasilefsky, head of restaurant and franchise finance at TD Bank, told CNBC. "A lot of these deals happened in '21, '22, when everyone closed their dining rooms, super high margins, great cash flow ... Uh oh! Right now, those deals are maturing."
Plus, interest rates have climbed since 2021, when the Federal Reserve's target range was 0% to 0.25%. Today, the Fed rate range is 4% to 4.25%, and more rate hikes could be coming in 2027.
In other words, borrowing money is no longer as cheap as it once was. Some restaurant operators have sought to bridge the financing gap with merchant cash advances, a kind of short-term financing that business owners repay with a portion of future sales. But those deals can have high rates and expensive fees and can accelerate the collapse of a business, Schlafman said.
Struggling chains
Most of the year's restaurant bankruptcies came from small, single-location eateries. But often, the big-name franchises garner headlines.
Overall, franchised eateries are more likely to be profitable. A survey of restaurant operators by the National Restaurant Association found that 42% of respondents were not profitable in 2025. In restaurant franchising, only about 16% of businesses were unprofitable in 2026, according to Matt Haller, CEO of the International Franchise Association.
Being a part of a franchise has its advantages. The scale of a national franchised chain can mean lower costs along the supply chain and more favorable deals with third-party delivery platforms, Haller said. In challenging times, like the pandemic, franchisors can offer operators temporary reductions in royalties or rent.
But often franchisees struggle because their parent brand is performing poorly on a national level. Tasty Chick'n LLC and Meritage Hospitality did not file for bankruptcy solely because KFC and Wendy's were losing U.S. market share, but those chains' challenges did not help matters.
And for some franchisors, offering their operators a break on their royalty fees could come at a higher cost — their debt rating. In recent years, Domino's Pizza, Taco Bell, Wendy's, Jersey Mike's and Dunkin' have used whole-business securitization.
In a whole-business securitization, a company raises money by issuing secured debt backed by cash-generating assets, like a franchisor's income from royalty fees from its franchisees. The financing structure allows the companies to borrow at a cheaper rate, which is particularly attractive while interest rates are high.
But the securitized debt also disincentivizes franchisors from offering struggling operators a break on their royalty fees.
"You can't cut royalties if there's a rating on your public debt," TD Bank's Wasilefsky said. "It does restrict the ability of some brands to support their franchisees with discounting and stuff."
And in some cases, whole-business securitization can mean that the franchisor itself becomes insolvent after its cash flows shrink and its debt load becomes untenable. That's what happened with Fat Brands earlier this year.
For restaurant operators, the wave of bankruptcies and store closures is unlikely to slow down in the new year. Wasilefsky cited industry challenges, high interest rates and stricter lending standards as the basis for his prediction that the trend will continue.
"You're going to continue to see bankruptcies, unfortunately, at least in the first half of the year [2027]," he said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/restaurant-bankruptcies-2026.html",
    publishedAt: "2026-12-30T17:39:28+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "how-trump-is-wielding-venezuela-s-oil-to-9b7e1f7a",
    title: "How Trump is wielding Venezuela's oil to push for regime change in Cuba",
    titleJa: "How Trump is wielding Venezuela's oil to push for regime change in Cuba",
    summaryJa: "Havana's crude imports this year have cratered with the exception of some Russian supplies entering the island nation in March, according to the Kpler data.",
    bodyOriginal: `President Donald Trump is betting the Cuban government will collapse under the pressure of a de facto oil blockade imposed after the U.S. overthrew Venezuela's former President Nicolas Maduro.
The U.S. military strike against a naval shipyard in Havana on Monday has fueled speculation about whether Trump is planning a regime operation like the raid that ousted Maduro in January.
Trump did not rule out further military action but the president said he did not see a strategic need to overthrow the Cuban government by force right now.
"It's ready to collapse," Trump told reporters Monday at his Florida residence Mar-a-Lago. "Let's see what happens. Maybe it collapses. We don't have to, but we are prepared to go. Cuba will be free."
Cuba's longstanding economic crisis has sharply escalated since the U.S. seized control of Venezuela's oil exports nearly a year ago. Trump made clear days after overthrowing Maduro that Havana would no longer receive crude from Venezuela. The president then issued an executive order on Jan. 29 that threatened tariffs against any other country exporting oil to Cuba.
Havana was heavily dependent on Venezuelan crude, with 34% of its imports coming from Caracas last year, according to the commodities data firm Kpler. In January 2026, Cuba imported 88% of its crude from its South American ally. Its other major suppliers were Mexico followed by Russia.
"All of that came to an end in January with, for the first time, the true embargo or blockade in which the U.S said no more oil tankers coming to Cuba," said Jorge Piñon, a Latin America energy expert at the University of Texas at Austin and a former executive at Amoco Oil and BP.
Havana's crude imports this year have cratered with the exception of some Russian supplies entering the island nation in March, per Kpler. The blockade has impacted food production on the island due to the lack of diesel fuel, Piñon said. Prices for goods have skyrocketed as a result, he said.
The supply shortfall has led to widespread fuel rationing and a sharp demand reduction across transportation and industrial activity in Cuba, Kpler analysts said in a Monday note. Cuba's economy is expected to contract more than 10% this year after shrinking 15% between 2018 and 2025, according to the United Nations.
"It's impacting the little folks — the people that are retirees or the pensioners," Piñon said. "The leadership is fine. The leadership in Havana doesn't have any problem," he said.
Secretary of State Marco Rubio has rejected the characterization that U.S. policy toward Cuba amounts to an oil blockade. Rubio said Havana's energy problems are largely of its own making.
"The reason why Cuba's suffering from energy is very simple. They used to get free oil from Venezuela," Rubio told reporters on Dec. 9. "No one's given away free oil anymore – not Venezuela, but no one, given the current things that are happening around the world."
The U.S. has allowed small shipments of oil onto the island for Cuba's private sector so long as the crude does not end up in the hands of the government.
Blackouts have continued to hit Cuba this year as the country's grid is under severe strain. The island relied on oil for 80% of its electricity generation in 2024, according to the International Energy Agency.
Cuba produces enough oil to run many of the island's power plants — but the problem is the country's domestic crude is heavy and corrodes the facilities over time, Piñon said. The U.S. blockade is primarily impacting diesel-fired generators that are also widely used on the island, he said.
Trump said the strike on Monday targeted Cuba's drone program, arguing such weapons threaten U.S. national security interests in the Western Hemisphere. The attack was the most direct military action the U.S. has taken against Cuba since the Bay of Pigs Invasion under President John F. Kennedy in 1961, according to the Council on Foreign Relations.
Energy Secretary Chris Wright said after the strike that Havana poses a threat to U.S. oil and gas exports transiting waters around the island.
Iran has severely disrupted tanker traffic through the Strait of Hormuz this year with drones, but oil analysts are skeptical that Cuba poses the same kind of threat to the Straits of Florida and the Yucatan Channel.
Havana has "an extremely weak hand and that hand has gotten increasingly weaker over the last year with the U.S. blockade being in place," said Matt Smith, director of commodity research at Kpler.`,
    bodyJa: `President Donald Trump is betting the Cuban government will collapse under the pressure of a de facto oil blockade imposed after the U.S. overthrew Venezuela's former President Nicolas Maduro.
The U.S. military strike against a naval shipyard in Havana on Monday has fueled speculation about whether Trump is planning a regime operation like the raid that ousted Maduro in January.
Trump did not rule out further military action but the president said he did not see a strategic need to overthrow the Cuban government by force right now.
"It's ready to collapse," Trump told reporters Monday at his Florida residence Mar-a-Lago. "Let's see what happens. Maybe it collapses. We don't have to, but we are prepared to go. Cuba will be free."
Cuba's longstanding economic crisis has sharply escalated since the U.S. seized control of Venezuela's oil exports nearly a year ago. Trump made clear days after overthrowing Maduro that Havana would no longer receive crude from Venezuela. The president then issued an executive order on Jan. 29 that threatened tariffs against any other country exporting oil to Cuba.
Havana was heavily dependent on Venezuelan crude, with 34% of its imports coming from Caracas last year, according to the commodities data firm Kpler. In January 2026, Cuba imported 88% of its crude from its South American ally. Its other major suppliers were Mexico followed by Russia.
"All of that came to an end in January with, for the first time, the true embargo or blockade in which the U.S said no more oil tankers coming to Cuba," said Jorge Piñon, a Latin America energy expert at the University of Texas at Austin and a former executive at Amoco Oil and BP.
Havana's crude imports this year have cratered with the exception of some Russian supplies entering the island nation in March, per Kpler. The blockade has impacted food production on the island due to the lack of diesel fuel, Piñon said. Prices for goods have skyrocketed as a result, he said.
The supply shortfall has led to widespread fuel rationing and a sharp demand reduction across transportation and industrial activity in Cuba, Kpler analysts said in a Monday note. Cuba's economy is expected to contract more than 10% this year after shrinking 15% between 2018 and 2025, according to the United Nations.
"It's impacting the little folks — the people that are retirees or the pensioners," Piñon said. "The leadership is fine. The leadership in Havana doesn't have any problem," he said.
Secretary of State Marco Rubio has rejected the characterization that U.S. policy toward Cuba amounts to an oil blockade. Rubio said Havana's energy problems are largely of its own making.
"The reason why Cuba's suffering from energy is very simple. They used to get free oil from Venezuela," Rubio told reporters on Dec. 9. "No one's given away free oil anymore – not Venezuela, but no one, given the current things that are happening around the world."
The U.S. has allowed small shipments of oil onto the island for Cuba's private sector so long as the crude does not end up in the hands of the government.
Blackouts have continued to hit Cuba this year as the country's grid is under severe strain. The island relied on oil for 80% of its electricity generation in 2024, according to the International Energy Agency.
Cuba produces enough oil to run many of the island's power plants — but the problem is the country's domestic crude is heavy and corrodes the facilities over time, Piñon said. The U.S. blockade is primarily impacting diesel-fired generators that are also widely used on the island, he said.
Trump said the strike on Monday targeted Cuba's drone program, arguing such weapons threaten U.S. national security interests in the Western Hemisphere. The attack was the most direct military action the U.S. has taken against Cuba since the Bay of Pigs Invasion under President John F. Kennedy in 1961, according to the Council on Foreign Relations.
Energy Secretary Chris Wright said after the strike that Havana poses a threat to U.S. oil and gas exports transiting waters around the island.
Iran has severely disrupted tanker traffic through the Strait of Hormuz this year with drones, but oil analysts are skeptical that Cuba poses the same kind of threat to the Straits of Florida and the Yucatan Channel.
Havana has "an extremely weak hand and that hand has gotten increasingly weaker over the last year with the U.S. blockade being in place," said Matt Smith, director of commodity research at Kpler.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/trump-cuba-attack-venezuela-oil.html",
    publishedAt: "2026-12-30T16:35:48+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "meta-ai-boss-apologises-for-using-slur-a-a03ba5a3",
    title: "Meta AI boss apologises for using slur and calling humans 'stupid' in leaked audio",
    titleJa: "Meta AI boss apologises for using slur and calling humans 'stupid' in leaked audio",
    summaryJa: "Alexandr Wang apologised for his language and said his comments had been taken \"out of context\".",
    bodyOriginal: `Meta AI boss apologises for using slur and calling humans 'stupid' in leaked audio
- Published
Meta's chief AI officer Alexandr Wang has apologised after leaked audio captured him calling humans "stupid" and using an offensive slur about human intelligence at a private event.
The comments were made at a retreat for Silicon Valley start-up founders last summer. The audio was obtained by The New York Times, which reported the story on Tuesday, external.
Wang also suggested AI could outperform humans in business, changing how wealth is distributed.
The AI boss apologised for his language, calling it "totally dumb" and "wrong" on X, external. In a statement sent to the BBC by Meta, Wang said he had been asked to "explore provocative scenarios" about AI's future and excerpts were "clearly taken out of context".
Warning: This story contains language some may find offensive
"As Meta's Chief AI Officer, I take seriously the risks associated with AI and believe it is important to discuss and debate them, but I firmly believe those risks can be mitigated which is the work we're doing every day in our lab," he said.
In a statement released on X, external, Neil Mehta, the founder of the investment firm Greenoaks which was holding the private event, said it was "important context" that Wang's comments were "part of a deliberate exercise in exploring intentionally provocative and hypothetical outcomes".
In the recording of the 45-minute meeting, Wang remarked: "We will all recognise that obviously the AI is going to be better at making money than us."
"We're such retards. Humans are so stupid. AI is definitely going to be better at building businesses than humans."
He went on to suggest that a small number of AI companies could end up controlling the global economy, describing them as a "siphon" that would "slowly hollow out the entirety of human society and economy".
Wang also questioned whether capitalism would remain relevant in an AI-driven world, saying: "It will become apparent to everyone in this room at some point that capitalism is a false aim".
The 29-year-old was appointed Meta's first chief AI officer in 2025, after the social media giant bought a 49% stake in his data company, Scale AI, in a deal worth $14.3bn (roughly £11bn).
Wang now leads Meta Superintelligence Labs, the division tasked with developing the company's next generation of AI systems.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published7 days ago
- Published24 November
- Published20 December`,
    bodyJa: `Meta AI boss apologises for using slur and calling humans 'stupid' in leaked audio
- Published
Meta's chief AI officer Alexandr Wang has apologised after leaked audio captured him calling humans "stupid" and using an offensive slur about human intelligence at a private event.
The comments were made at a retreat for Silicon Valley start-up founders last summer. The audio was obtained by The New York Times, which reported the story on Tuesday, external.
Wang also suggested AI could outperform humans in business, changing how wealth is distributed.
The AI boss apologised for his language, calling it "totally dumb" and "wrong" on X, external. In a statement sent to the BBC by Meta, Wang said he had been asked to "explore provocative scenarios" about AI's future and excerpts were "clearly taken out of context".
Warning: This story contains language some may find offensive
"As Meta's Chief AI Officer, I take seriously the risks associated with AI and believe it is important to discuss and debate them, but I firmly believe those risks can be mitigated which is the work we're doing every day in our lab," he said.
In a statement released on X, external, Neil Mehta, the founder of the investment firm Greenoaks which was holding the private event, said it was "important context" that Wang's comments were "part of a deliberate exercise in exploring intentionally provocative and hypothetical outcomes".
In the recording of the 45-minute meeting, Wang remarked: "We will all recognise that obviously the AI is going to be better at making money than us."
"We're such retards. Humans are so stupid. AI is definitely going to be better at building businesses than humans."
He went on to suggest that a small number of AI companies could end up controlling the global economy, describing them as a "siphon" that would "slowly hollow out the entirety of human society and economy".
Wang also questioned whether capitalism would remain relevant in an AI-driven world, saying: "It will become apparent to everyone in this room at some point that capitalism is a false aim".
The 29-year-old was appointed Meta's first chief AI officer in 2025, after the social media giant bought a 49% stake in his data company, Scale AI, in a deal worth $14.3bn (roughly £11bn).
Wang now leads Meta Superintelligence Labs, the division tasked with developing the company's next generation of AI systems.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published7 days ago
- Published24 November
- Published20 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6877pgrel7jo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-30T15:32:19+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9963/live/629e6a60-045f-11f2-bf77-69cfcc2b6d8b.jpg",
    readTime: 6,
  },
  {
    id: "should-i-dip-into-my-401-k-to-pay-my-cre-09999072",
    title: "Should I dip into my 401(k) to pay my credit-card debt? What happens if I lose my job?",
    titleJa: "Should I dip into my 401(k) to pay my credit-card debt? What happens if I lose my job?",
    summaryJa: "Juggling retirement planning with saving and paying off debt can be tough — but not impossible.",
    bodyOriginal: `Juggling retirement planning with saving and paying off debt can be tough — but not impossible.`,
    bodyJa: `Juggling retirement planning with saving and paying off debt can be tough — but not impossible.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/should-i-dip-into-my-401-k-to-pay-my-credit-card-debt-what-happens-if-i-lose-my-job-7b7c7327?mod=mw_rss_topstories",
    publishedAt: "2026-12-30T14:00:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-46490663",
    readTime: 2,
  },
  {
    id: "trump-s-cuba-strikes-raise-stakes-for-ru-2f4bc4f4",
    title: "Trump's Cuba strikes raise stakes for Rubio in 2028",
    titleJa: "Trump's Cuba strikes raise stakes for Rubio in 2028",
    summaryJa: "JD Vance's 2028 presidential election polling lead has narrowed amid the Iran war, GOP midterm losses and divisions within Donald Trump's MAGA movement.",
    bodyOriginal: `When President Donald Trump defended U.S. military strikes on Cuba at Mar-a-Lago in Florida on Monday, Secretary of State Marco Rubio stood at his side. Vice President JD Vance was absent.
For Rubio, the Miami-born son of Cuban immigrants, the intervention offers a chance to realize a long-standing political ambition: ending communist rule in Cuba. Some of the GOP's wealthiest donors see another potential payoff: a path to the White House.
Three Republican donors, including two megadonors privately urging Rubio to seek the party's 2028 presidential nomination, told CNBC that a breakthrough in Havana could give him a signature foreign policy achievement to campaign on, just as doubts grow among conservatives about Vance's political prospects.
All three spoke on condition of anonymity to discuss private donor conversations without publicly taking sides in the emerging 2028 race.
"It shows how ready Rubio is for the ultimate job," said Marcell Felipe, a Miami attorney and longtime Rubio ally with ties to the Republican donor network. "This gives more cover for Republican donors who may have already been looking for an alternative to Vance."
The two megadonors said the push to draft Rubio has gained momentum since the GOP's midterm rout.
Success in Cuba could also reenergize Trump's Cuban American base in South Florida, where his immigration crackdown and the lack of political change in Havana have been sources of frustration, according to Eduardo Gamarra, a professor of politics and international relations at Florida International University.
But the gamble cuts both ways. Failures in Cuba and Venezuela could turn Rubio's foreign policy credentials into a liability and lend credence to Vance's long-standing skepticism of overseas military interventions.
"What does Rubio value most as a legacy, liberating Cuba or becoming president? It might be Cuba," said Rob Stutzman, a California-based Republican consultant who raised money for Rubio's 2016 presidential campaign.
Rubio defended Monday's strikes on national security grounds. Trump said Rubio had been in direct contact with Cuban leaders and would hold further talks this week. Havana denied any contact, condemned the strikes and announced it was severing diplomatic ties with Washington.
Vance, for his part, was briefed on the operation but was not closely involved in its planning and did not oppose the strikes, given their limited scope, CBS News reported.
To be sure, the donors face a more immediate obstacle: Rubio himself. The secretary of State told Vanity Fair in December 2025 that he would back Vance should he run. Bloomberg reported earlier this month that Rubio was leaning against challenging Vance, in part because Republicans may struggle in 2028.
"As Secretary Rubio has repeatedly said, he is focused on being Secretary of State and National Security Advisor," said Edgar Vasquez, the State Department's deputy assistant secretary for press. "He loves the jobs he is doing and has no other plans. Anything else about 2028 is baseless speculation."
The White House, Rubio and Vance did not respond to CNBC's requests for comment.
Competing visions for the GOP
Neither Vance nor Rubio has said they would run for president, and Trump has yet to endorse a successor. But the jockeying among donors has exposed a divide over the GOP's future and raised questions about whether Trump's coalition can hold together without him.
Vance champions the economic populism and professed foreign policy restraint of the Trump-era right, while Rubio's roots lie in the GOP's more traditional blend of free market economics and hawkish foreign policy.
"It's early stages of the primary," Stutzman said. "The money is sort of shaping up as an ideological battle for what Republican donors want from a candidate."
The two megadonors, both longtime supporters of Israel, are more aligned with Rubio's views on the Middle East. After spending much of the year campaigning to preserve Republican majorities in Congress, Vance blamed their loss on the war with Iran, breaking with Trump and Rubio.
Rubio is also drawing renewed interest from at least one GOP megadonor who backed his failed 2016 presidential bid. Billionaire Citadel founder Ken Griffin gave at least $2.6 million to Conservative Solutions PAC, a pro-Rubio super PAC in 2015, Federal Election Commission records show. In July, Griffin told attendees at a private conference in Idaho that he would back Rubio over Vance in a hypothetical 2028 primary, Axios reported.
Griffin did not respond to CNBC's questions about the 2028 election.
Vance has been courting the GOP's big donors in his own right. In March 2025, he became the first sitting vice president to chair the Republican National Committee's finance operation, a role he's used to expand his donor network beyond the Silicon Valley investors who helped launch his political career.
In August, Vance headlined a fundraiser in New York's Hamptons that drew a younger generation of wealthy Republicans and raised more than $5 million for the RNC, according to Axios. On Dec. 2, he schmoozed with billionaire investor Peter Thiel, Airbnb co-founder Joe Gebbia and other GOP benefactors at his official residence, the outlet also reported.
RNC Chairman Joe Gruters called Vance a "fundraising powerhouse" in a statement to CNBC, praising him for "holding record-breaking events across the country" and bringing together new and longtime donors.
Diverging political fortunes
The midterms punctured Vance's air of inevitability as Trump's political heir. At Turning Point USA's AmericaFest on Dec. 19 — typically friendly MAGA territory for the vice president — a group of protesters interrupted Vance's speech with boos and chants of "no more wars" and "never Vance." He still won the conference's presidential straw poll, but his support fell from 84% a year earlier to 44%, while Rubio's climbed from 5% to 30%. The straw poll is not representative of Republican voters nationally.
Vance's lead has narrowed in national polling, too. Among Republicans and Republican-leaning independents, Vance's support fell from 40% in November to 34% in December, while Rubio's rose from 26% to 31%, according to Echelon Insights surveys.
"If Vance had a real grip on the base, these numbers wouldn't be this close," Felipe told CNBC.
Still, neither man can readily escape the political fallout of Trump's overseas ventures.
With Democrats taking control of Congress in January, Trump could pivot to foreign policy for the rest of his presidency, giving Rubio a bigger stage but also more to answer for if things go awry.`,
    bodyJa: `When President Donald Trump defended U.S. military strikes on Cuba at Mar-a-Lago in Florida on Monday, Secretary of State Marco Rubio stood at his side. Vice President JD Vance was absent.
For Rubio, the Miami-born son of Cuban immigrants, the intervention offers a chance to realize a long-standing political ambition: ending communist rule in Cuba. Some of the GOP's wealthiest donors see another potential payoff: a path to the White House.
Three Republican donors, including two megadonors privately urging Rubio to seek the party's 2028 presidential nomination, told CNBC that a breakthrough in Havana could give him a signature foreign policy achievement to campaign on, just as doubts grow among conservatives about Vance's political prospects.
All three spoke on condition of anonymity to discuss private donor conversations without publicly taking sides in the emerging 2028 race.
"It shows how ready Rubio is for the ultimate job," said Marcell Felipe, a Miami attorney and longtime Rubio ally with ties to the Republican donor network. "This gives more cover for Republican donors who may have already been looking for an alternative to Vance."
The two megadonors said the push to draft Rubio has gained momentum since the GOP's midterm rout.
Success in Cuba could also reenergize Trump's Cuban American base in South Florida, where his immigration crackdown and the lack of political change in Havana have been sources of frustration, according to Eduardo Gamarra, a professor of politics and international relations at Florida International University.
But the gamble cuts both ways. Failures in Cuba and Venezuela could turn Rubio's foreign policy credentials into a liability and lend credence to Vance's long-standing skepticism of overseas military interventions.
"What does Rubio value most as a legacy, liberating Cuba or becoming president? It might be Cuba," said Rob Stutzman, a California-based Republican consultant who raised money for Rubio's 2016 presidential campaign.
Rubio defended Monday's strikes on national security grounds. Trump said Rubio had been in direct contact with Cuban leaders and would hold further talks this week. Havana denied any contact, condemned the strikes and announced it was severing diplomatic ties with Washington.
Vance, for his part, was briefed on the operation but was not closely involved in its planning and did not oppose the strikes, given their limited scope, CBS News reported.
To be sure, the donors face a more immediate obstacle: Rubio himself. The secretary of State told Vanity Fair in December 2025 that he would back Vance should he run. Bloomberg reported earlier this month that Rubio was leaning against challenging Vance, in part because Republicans may struggle in 2028.
"As Secretary Rubio has repeatedly said, he is focused on being Secretary of State and National Security Advisor," said Edgar Vasquez, the State Department's deputy assistant secretary for press. "He loves the jobs he is doing and has no other plans. Anything else about 2028 is baseless speculation."
The White House, Rubio and Vance did not respond to CNBC's requests for comment.
Competing visions for the GOP
Neither Vance nor Rubio has said they would run for president, and Trump has yet to endorse a successor. But the jockeying among donors has exposed a divide over the GOP's future and raised questions about whether Trump's coalition can hold together without him.
Vance champions the economic populism and professed foreign policy restraint of the Trump-era right, while Rubio's roots lie in the GOP's more traditional blend of free market economics and hawkish foreign policy.
"It's early stages of the primary," Stutzman said. "The money is sort of shaping up as an ideological battle for what Republican donors want from a candidate."
The two megadonors, both longtime supporters of Israel, are more aligned with Rubio's views on the Middle East. After spending much of the year campaigning to preserve Republican majorities in Congress, Vance blamed their loss on the war with Iran, breaking with Trump and Rubio.
Rubio is also drawing renewed interest from at least one GOP megadonor who backed his failed 2016 presidential bid. Billionaire Citadel founder Ken Griffin gave at least $2.6 million to Conservative Solutions PAC, a pro-Rubio super PAC in 2015, Federal Election Commission records show. In July, Griffin told attendees at a private conference in Idaho that he would back Rubio over Vance in a hypothetical 2028 primary, Axios reported.
Griffin did not respond to CNBC's questions about the 2028 election.
Vance has been courting the GOP's big donors in his own right. In March 2025, he became the first sitting vice president to chair the Republican National Committee's finance operation, a role he's used to expand his donor network beyond the Silicon Valley investors who helped launch his political career.
In August, Vance headlined a fundraiser in New York's Hamptons that drew a younger generation of wealthy Republicans and raised more than $5 million for the RNC, according to Axios. On Dec. 2, he schmoozed with billionaire investor Peter Thiel, Airbnb co-founder Joe Gebbia and other GOP benefactors at his official residence, the outlet also reported.
RNC Chairman Joe Gruters called Vance a "fundraising powerhouse" in a statement to CNBC, praising him for "holding record-breaking events across the country" and bringing together new and longtime donors.
Diverging political fortunes
The midterms punctured Vance's air of inevitability as Trump's political heir. At Turning Point USA's AmericaFest on Dec. 19 — typically friendly MAGA territory for the vice president — a group of protesters interrupted Vance's speech with boos and chants of "no more wars" and "never Vance." He still won the conference's presidential straw poll, but his support fell from 84% a year earlier to 44%, while Rubio's climbed from 5% to 30%. The straw poll is not representative of Republican voters nationally.
Vance's lead has narrowed in national polling, too. Among Republicans and Republican-leaning independents, Vance's support fell from 40% in November to 34% in December, while Rubio's rose from 26% to 31%, according to Echelon Insights surveys.
"If Vance had a real grip on the base, these numbers wouldn't be this close," Felipe told CNBC.
Still, neither man can readily escape the political fallout of Trump's overseas ventures.
With Democrats taking control of Congress in January, Trump could pivot to foreign policy for the rest of his presidency, giving Rubio a bigger stage but also more to answer for if things go awry.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/trump-cuba-rubio-vance-2028-republican-megadonors.html",
    publishedAt: "2026-12-30T13:48:53+00:00",
    category: "マクロ経済",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    readTime: 10,
  },
  {
    id: "oracle-lines-up-to-15-7-billion-from-bro-e6b72a73",
    title: "Oracle lines up to $15.7 billion from Broadcom for OpenAI chips, report says",
    titleJa: "Oracle lines up to $15.7 billion from Broadcom for OpenAI chips, report says",
    summaryJa: "Oracle could buy the chips and lease them to OpenAI, The Information reported. The custom processors could reduce OpenAI’s reliance on Nvidia for inference.",
    bodyOriginal: `Oracle has arranged to borrow up to $15.7 billion from Broadcom to buy OpenAI's custom Jalapeño chips, The Information reported, citing two people familiar with the deal. Under the arrangement, Oracle could buy the chips and lease them to OpenAI.
Oracle and Broadcom disclosed matching terms in separate regulatory filings. The filings did not name the other company or identify the chips.
Oracle said it could draw funds through March 29, 2029, at a fixed annual interest rate of 5.5% and repay each draw in quarterly installments over five years. It reported no outstanding borrowings under the agreement as of Nov. 30.
However, the total purchase could exceed the size of the loan, according to The Information.
CNBC has reached out to Oracle, Broadcom and OpenAI for comment.
Oracle finance chief Hilary Maxson said this month that the company had secured the funding it needed for its buildout through fiscal 2030, excluding refinancing of existing debt. The plan relies in part on customer prepayments, supplier financing and customers providing their own hardware.
OpenAI and Broadcom unveiled Jalapeño, OpenAI's first custom AI chip, in June. It was designed for inference, the process of running a trained AI model.
After OpenAI released benchmark results in August, Yole Group analyst Adrien Sanchez told CNBC the chip shows that a "hyperscaler-designed chip can now match or beat Nvidia's Blackwell-class GPUs on inference efficiency."
Sanchez added that Jalapeño could put pressure on Nvidia's near-monopoly over the most advanced AI chips. Google, Meta and Amazon Web Services are also developing chips for their data centers.
OpenAI agreed to buy about $300 billion in computing capacity from Oracle over roughly five years, The Wall Street Journal previously reported. Oracle said this month that it had completed its Stargate campus for OpenAI in Abilene, Texas, ahead of schedule.
The company disclosed $263 billion in additional lease commitments as of Nov. 30, almost all related to data centers.
Nvidia graphics processors have so far accounted for most of the chips in Oracle's data centers, The Information reported. The outlet also reported separate talks about financing additional Nvidia chip purchases for OpenAI.
In early December, The Information reported that OpenAI was in talks with SoftBank-backed SB Energy to deploy about 300 megawatts' worth of Jalapeño chips at a data center OpenAI would lease from the company.`,
    bodyJa: `Oracle has arranged to borrow up to $15.7 billion from Broadcom to buy OpenAI's custom Jalapeño chips, The Information reported, citing two people familiar with the deal. Under the arrangement, Oracle could buy the chips and lease them to OpenAI.
Oracle and Broadcom disclosed matching terms in separate regulatory filings. The filings did not name the other company or identify the chips.
Oracle said it could draw funds through March 29, 2029, at a fixed annual interest rate of 5.5% and repay each draw in quarterly installments over five years. It reported no outstanding borrowings under the agreement as of Nov. 30.
However, the total purchase could exceed the size of the loan, according to The Information.
CNBC has reached out to Oracle, Broadcom and OpenAI for comment.
Oracle finance chief Hilary Maxson said this month that the company had secured the funding it needed for its buildout through fiscal 2030, excluding refinancing of existing debt. The plan relies in part on customer prepayments, supplier financing and customers providing their own hardware.
OpenAI and Broadcom unveiled Jalapeño, OpenAI's first custom AI chip, in June. It was designed for inference, the process of running a trained AI model.
After OpenAI released benchmark results in August, Yole Group analyst Adrien Sanchez told CNBC the chip shows that a "hyperscaler-designed chip can now match or beat Nvidia's Blackwell-class GPUs on inference efficiency."
Sanchez added that Jalapeño could put pressure on Nvidia's near-monopoly over the most advanced AI chips. Google, Meta and Amazon Web Services are also developing chips for their data centers.
OpenAI agreed to buy about $300 billion in computing capacity from Oracle over roughly five years, The Wall Street Journal previously reported. Oracle said this month that it had completed its Stargate campus for OpenAI in Abilene, Texas, ahead of schedule.
The company disclosed $263 billion in additional lease commitments as of Nov. 30, almost all related to data centers.
Nvidia graphics processors have so far accounted for most of the chips in Oracle's data centers, The Information reported. The outlet also reported separate talks about financing additional Nvidia chip purchases for OpenAI.
In early December, The Information reported that OpenAI was in talks with SoftBank-backed SB Energy to deploy about 300 megawatts' worth of Jalapeño chips at a data center OpenAI would lease from the company.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/oracle-broadcom-financing-openai-chips.html",
    publishedAt: "2026-12-30T13:33:31+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 6,
  },
  {
    id: "gucci-owner-shares-fall-after-its-boss-s-182391b3",
    title: "Gucci owner shares fall after its boss said they 'milk' big spenders 'like cows'",
    titleJa: "Gucci owner shares fall after its boss said they 'milk' big spenders 'like cows'",
    summaryJa: "Kering told media outlets the comments \"do not reflect the substance or spirit of the discussion\".",
    bodyOriginal: `Gucci owner shares fall after its boss said they 'milk' big spenders 'like cows'
- Published
The shares of Gucci's owner have fallen after its boss said its high-spending clients are "crazy" and can be milked "like cows".
Footage shared on social media shows Luca de Meo, the boss of Kering which also owns fashion houses Balenciaga and YSL, making the comments at a company meeting.
The FT said it had verified the remarks with people who attended the event, which took place earlier in December.
Kering shares fell by 4% on Tuesday morning, before recovering slightly.
The BBC has contacted Gucci and Kering for comment. In a statement reported by the FT and other outlets, Kering said the comments in isolation "do not reflect the substance or spirit of the discussion".
A spokesperson for the firm's main shareholding Pinault family said it still has confidence in de Meo.
The footage, translated by the BBC from Italian, shows de Meo discussing "VICs [Very Important Clients] ... crazy people who are able to spend 20, 30, 50, 100,000 euros per year".
"I mean you must have some sort of pathology to do such a thing, but we like them a lot. They are the ones we know, the ones we go out with, to dinner, the Venice festival - they become almost friends.
"So it's always those same 20 or 30 people whom you know, whom you milk like cows. Right?"
Fashion buyer and blogger Priya Raj told the BBC clients may "feel embarrassed as much as angry".
"Top clients know they're being sold to," she said, "but they expect the relationship to be somewhat sincere. Calling them 'crazy' and comparing them to cows tells them dinners, gifts and private appointments were only ever about extraction".
"These are also the easiest customers to lose, because every rival house would love to have them, woo them, schmooze them," she added.
The reports come after de Meo, at the same meeting, was said to have blamed Gucci's downturn on its "depressed" staff.
Kering has been trying to turn around the fortunes of some of its luxury brands after flagging sales, alongside a general downturn in Europe's biggest luxury fashion houses.
Lower demand from buyers in China and a general squeeze on consumer spending has been hitting the sector for a number of years.`,
    bodyJa: `Gucci owner shares fall after its boss said they 'milk' big spenders 'like cows'
- Published
The shares of Gucci's owner have fallen after its boss said its high-spending clients are "crazy" and can be milked "like cows".
Footage shared on social media shows Luca de Meo, the boss of Kering which also owns fashion houses Balenciaga and YSL, making the comments at a company meeting.
The FT said it had verified the remarks with people who attended the event, which took place earlier in December.
Kering shares fell by 4% on Tuesday morning, before recovering slightly.
The BBC has contacted Gucci and Kering for comment. In a statement reported by the FT and other outlets, Kering said the comments in isolation "do not reflect the substance or spirit of the discussion".
A spokesperson for the firm's main shareholding Pinault family said it still has confidence in de Meo.
The footage, translated by the BBC from Italian, shows de Meo discussing "VICs [Very Important Clients] ... crazy people who are able to spend 20, 30, 50, 100,000 euros per year".
"I mean you must have some sort of pathology to do such a thing, but we like them a lot. They are the ones we know, the ones we go out with, to dinner, the Venice festival - they become almost friends.
"So it's always those same 20 or 30 people whom you know, whom you milk like cows. Right?"
Fashion buyer and blogger Priya Raj told the BBC clients may "feel embarrassed as much as angry".
"Top clients know they're being sold to," she said, "but they expect the relationship to be somewhat sincere. Calling them 'crazy' and comparing them to cows tells them dinners, gifts and private appointments were only ever about extraction".
"These are also the easiest customers to lose, because every rival house would love to have them, woo them, schmooze them," she added.
The reports come after de Meo, at the same meeting, was said to have blamed Gucci's downturn on its "depressed" staff.
Kering has been trying to turn around the fortunes of some of its luxury brands after flagging sales, alongside a general downturn in Europe's biggest luxury fashion houses.
Lower demand from buyers in China and a general squeeze on consumer spending has been hitting the sector for a number of years.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c68jj04n48meo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-30T13:27:36+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/ad76/live/e21e95e0-0440-11f2-867a-3f6d23f2a099.jpg",
    readTime: 6,
  },
  {
    id: "bombshell-court-ruling-takes-down-one-of-73acefeb",
    title: "Bombshell court ruling takes down one of crypto’s hottest trades",
    titleJa: "Bombshell court ruling takes down one of crypto’s hottest trades",
    summaryJa: "A New York federal judge stayed approvals for single-stock perpetual futures at Kalshi, Coinbase Derivatives and Bitnomial while a legal challenge proceeds.",
    bodyOriginal: `The biggest market-structure story in the derivatives world got a big year-end jolt Tuesday, when a Federal judge ordered a halt to single-stock perpetuals trading on Kalshi, Coinbase and Kraken-backed exchange Binomial. The ruling also knocked down one of the hottest tokens.
The decision from a New York district judge gives the exchanges seven days to comply with the order, reversing a November decision by the Commodities Futures and Trading Commission that paved the way for designated contract markets like Kalshi to trade the never-expiring, high-leverage derivatives, or perpetual futures.
Since then, Kalshi has added more than 100 single-stock perps to its platform. The top five contracts all traded at least $10 million the past 24 hours.
It's a win for incumbent exchanges such as CME Group and Cboe Global Markets — which has argued perps should be classified as swaps, not futures — as well as the newly-formed Capital Markets Alliance Association, a trade group spearheaded by Cboe and Citadel Securities that sued the CFTC in November, saying "perps" should fall under supervision of the Securities and Exchange Commission.
Another key player in the story is Hyperliquid, the decentralized exchange that's helped popularize perpetual contracts. TradeXYZ, the main developer of markets on Hyperliquid, announced in October it would pair with Intercontinental Exchange to bring perps onto a regulated onshore exchange. HYPE, the native token of the Hyperliquid blockchain, fell more than 7 percent Tuesday.
HYPE is one of the few crypto assets closing out a great year. The coin is up 160%, but Hyperliquid Strategies' own stock has trailed, up 120% after an 8.5% sell-off Tuesday.
"We believe strongly that perpetual futures will give U.S. investors another valuable tool for both investing and hedging," said David Schamis, CEO of Hyperliquid Strategies. "I'm not surprised to see the token down today, as the market had already priced in, to some extent the prospect of Hyperliquid coming onshore."
Options traders in PURR might be looking through the short-term fog of regulatory war. Of the 40,000 contracts traded on Tuesday, 33,000 were calls, according to SpotGamma data. More of the premium traded was tied to calls likely sold, the data suggest, with one heavy seller of 8-strike calls expiring Feb. 19. Still, that was also the most heavily purchased contract on the day.`,
    bodyJa: `The biggest market-structure story in the derivatives world got a big year-end jolt Tuesday, when a Federal judge ordered a halt to single-stock perpetuals trading on Kalshi, Coinbase and Kraken-backed exchange Binomial. The ruling also knocked down one of the hottest tokens.
The decision from a New York district judge gives the exchanges seven days to comply with the order, reversing a November decision by the Commodities Futures and Trading Commission that paved the way for designated contract markets like Kalshi to trade the never-expiring, high-leverage derivatives, or perpetual futures.
Since then, Kalshi has added more than 100 single-stock perps to its platform. The top five contracts all traded at least $10 million the past 24 hours.
It's a win for incumbent exchanges such as CME Group and Cboe Global Markets — which has argued perps should be classified as swaps, not futures — as well as the newly-formed Capital Markets Alliance Association, a trade group spearheaded by Cboe and Citadel Securities that sued the CFTC in November, saying "perps" should fall under supervision of the Securities and Exchange Commission.
Another key player in the story is Hyperliquid, the decentralized exchange that's helped popularize perpetual contracts. TradeXYZ, the main developer of markets on Hyperliquid, announced in October it would pair with Intercontinental Exchange to bring perps onto a regulated onshore exchange. HYPE, the native token of the Hyperliquid blockchain, fell more than 7 percent Tuesday.
HYPE is one of the few crypto assets closing out a great year. The coin is up 160%, but Hyperliquid Strategies' own stock has trailed, up 120% after an 8.5% sell-off Tuesday.
"We believe strongly that perpetual futures will give U.S. investors another valuable tool for both investing and hedging," said David Schamis, CEO of Hyperliquid Strategies. "I'm not surprised to see the token down today, as the market had already priced in, to some extent the prospect of Hyperliquid coming onshore."
Options traders in PURR might be looking through the short-term fog of regulatory war. Of the 40,000 contracts traded on Tuesday, 33,000 were calls, according to SpotGamma data. More of the premium traded was tied to calls likely sold, the data suggest, with one heavy seller of 8-strike calls expiring Feb. 19. Still, that was also the most heavily purchased contract on the day.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/bombshell-court-ruling-takes-down-one-of-cryptos-hottest-trades.html",
    publishedAt: "2026-12-30T13:25:09+00:00",
    category: "貿易",
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
    readTime: 6,
  },
  {
    id: "6-stocks-that-look-attractive-because-th-a077cb3f",
    title: "6 stocks that look attractive because they are beaten down by tax-loss selling",
    titleJa: "6 stocks that look attractive because they are beaten down by tax-loss selling",
    summaryJa: "January can be a good time for investors to get healthy discounts on quality stocks",
    bodyOriginal: `January can be a good time for investors to get healthy discounts on quality stocks`,
    bodyJa: `January can be a good time for investors to get healthy discounts on quality stocks`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/6-stocks-that-look-attractive-because-they-are-beaten-down-by-tax-loss-selling-4012b457?mod=mw_rss_topstories",
    publishedAt: "2026-12-30T12:30:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-09217129",
    readTime: 2,
  },
  {
    id: "the-boldest-bitcoin-predictions-for-2027-43fce01f",
    title: "The boldest bitcoin predictions for 2027 are in — from $25,000 to $150,000",
    titleJa: "The boldest bitcoin predictions for 2027 are in — from $25,000 to $150,000",
    summaryJa: "Many commentators saw bitcoin hitting new highs in 2026, but that did not materialize due to security concerns and macro factors weighing on the market.",
    bodyOriginal: `An existential threat to Bitcoin, the world's biggest crypto theft, and a brutal price reset — these were the events that defined cryptocurrency markets in 2026.
Bitcoin started the year at around $87,562, but as of Dec. 30, it was trading at $48,799.
Multiple factors have weighed on the price.
Investors have poured money into artificial intelligence stocks rather than crypto. Macro events such as rising interest rates have hit risk assets like bitcoin. Binance, the world's biggest cryptocurrency exchange, suffered a more than $6 billion theft, the largest the industry has ever seen. And there are growing concerns that advancing cyber and quantum capabilities could threaten the cryptography underpinning bitcoin.
In CNBC's annual roundup of bitcoin price predictions for 2026, nearly all of the commentators saw bitcoin reaching new all-time highs. That did not materialize.
For 2027, industry participants who spoke to CNBC see a much more muted picture for the world's biggest cryptocurrency.
Here are some forecasts for the price of bitcoin in 2027.
Maple Finance: $150,000
The boldest call on the list comes from Sid Powell, CEO of Maple Finance, who told CNBC he expects bitcoin to peak at around $150,000 in 2027 and settle at near $120,000 by the end of the year.
Powell expects tokenized stocks to see strong growth, with traders starting to borrow against them. This will lead to more financial activity on blockchains, which will help lift bitcoin as well. Tokenized stocks are blockchain-based versions of equities. Companies like Robinhood and Binance offer tokenized stocks to customers in certain jurisdictions. Proponents say they will allow people around the world to trade stocks in the U.S. and elsewhere 24 hours a day.
Powell has been continuously bullish on bitcoin. For 2026, he previously said bitcoin would go to $175,000. "I was wrong, by a lot," he told CNBC, citing factors such as the Iran war, interest rate hikes, and the stalling of a key piece of crypto legislation known as the Clarity Act — as reasons for his call not materializing.
Nexo: $70,000 to $95,000
The 2027 outlook is a "base-building year rather than a sprint," said Neil Steinhardt, head of Nexo U.S.
Bitcoin will move to the upper end of the target if "policy stops tightening, oil eases and ETF flows turn," he added.
Bitcoin has no CEO or central entity that runs it. Instead, groups of developers around the world have taken responsibility for the network's upkeep and upgrades. Some core bitcoin developers have put forward proposals to make the underlying blockchain safe from quantum computers, which should "remove a source of uncertainty" from the cryptocurrency, Steinhardt said.
Steinhardt said bitcoin may be nearing a bottom because it is trading around the average price investors paid for their coins — a level that has marked bear-market lows before. But there are some holders who bought bitcoin at higher levels who could sell as prices rise. That means any rally might not see moves of 100% to 200% to the upside.
"Recovery is a process of absorption rather than a single move," Steinhardt said.
For 2026, Nexo had a price target of $150,000 to $200,000, which did not materialize.
CoinShares: $60,000–$90,000
James Butterfill, head of research for crypto-focused asset manager CoinShares, said his price range is based on "restrictive monetary policy limiting the upside until inflation subsides."
"Valuations suggest we are approaching the end of the bear market and look very attractive," Butterfill added.
Read more
Late 2027 could "prove more constructive as whales," which are large holders of bitcoin, "begin positioning for the 2028 halving."
"Halving" is an event written into bitcoin's code that happens roughly every four years, when the supply of new bitcoin entering the market is cut in half. In past cycles, bitcoin's price has often risen in the run-up to a halving.
Butterfill had a price target of $120,000 to $170,000 for bitcoin for 2026, which did not materialize. "My 2026 call was too optimistic," Butterfill said, citing factors such as the Iran war, energy price shock, and monetary tightening as reasons why bitcoin did not reach the heights he expected.
Carol Alexander: $25,000-$75,000
Carol Alexander, a professor of finance at the University of Sussex, had said bitcoin would trade in a range of $75,000 to $150,000 this year. The higher end of her forecast did not pan out, and bitcoin fell below the lower end of her range.
For 2027, Alexander has a much lower forecast.
"Bitcoin is facing increasing competition for speculative capital from highly volatile technology and AI stocks, whilst more risk-averse investors are favoring yield-bearing securities," Alexander said when explaining her call.
"Bitcoin itself generates no income, making it relatively unattractive in an environment of elevated interest rates," she added.
Alexander also said confidence in the broader crypto ecosystem has been "severely undermined" by the Binance hack. Alexander said confidence in the security of digital assets could also be impacted by increasingly sophisticated AI-assisted cyberattacks.
Standard Chartered: $100,000
For 2027, Geoff Kendrick, global head of digital assets research at Standard Chartered, cut his Bitcoin forecast from $200,000 to $100,000.
"We think risks from quantum computing are more pertinent to Bitcoin than to other blockchains," Kendrick said in a note in December.
"As a result, we expect cross-asset correlations within digital assets to gradually decouple from Bitcoin, and Bitcoin's share of overall crypto market cap to decline," he added.
Kendrick added, however, that Bitcoin is likely to see "structural inflows from institutions over time" as the cryptocurrency moves to quantum-resistant wallets.
Correction: The headline has been updated to reflect that the predictions are for 2027.`,
    bodyJa: `An existential threat to Bitcoin, the world's biggest crypto theft, and a brutal price reset — these were the events that defined cryptocurrency markets in 2026.
Bitcoin started the year at around $87,562, but as of Dec. 30, it was trading at $48,799.
Multiple factors have weighed on the price.
Investors have poured money into artificial intelligence stocks rather than crypto. Macro events such as rising interest rates have hit risk assets like bitcoin. Binance, the world's biggest cryptocurrency exchange, suffered a more than $6 billion theft, the largest the industry has ever seen. And there are growing concerns that advancing cyber and quantum capabilities could threaten the cryptography underpinning bitcoin.
In CNBC's annual roundup of bitcoin price predictions for 2026, nearly all of the commentators saw bitcoin reaching new all-time highs. That did not materialize.
For 2027, industry participants who spoke to CNBC see a much more muted picture for the world's biggest cryptocurrency.
Here are some forecasts for the price of bitcoin in 2027.
Maple Finance: $150,000
The boldest call on the list comes from Sid Powell, CEO of Maple Finance, who told CNBC he expects bitcoin to peak at around $150,000 in 2027 and settle at near $120,000 by the end of the year.
Powell expects tokenized stocks to see strong growth, with traders starting to borrow against them. This will lead to more financial activity on blockchains, which will help lift bitcoin as well. Tokenized stocks are blockchain-based versions of equities. Companies like Robinhood and Binance offer tokenized stocks to customers in certain jurisdictions. Proponents say they will allow people around the world to trade stocks in the U.S. and elsewhere 24 hours a day.
Powell has been continuously bullish on bitcoin. For 2026, he previously said bitcoin would go to $175,000. "I was wrong, by a lot," he told CNBC, citing factors such as the Iran war, interest rate hikes, and the stalling of a key piece of crypto legislation known as the Clarity Act — as reasons for his call not materializing.
Nexo: $70,000 to $95,000
The 2027 outlook is a "base-building year rather than a sprint," said Neil Steinhardt, head of Nexo U.S.
Bitcoin will move to the upper end of the target if "policy stops tightening, oil eases and ETF flows turn," he added.
Bitcoin has no CEO or central entity that runs it. Instead, groups of developers around the world have taken responsibility for the network's upkeep and upgrades. Some core bitcoin developers have put forward proposals to make the underlying blockchain safe from quantum computers, which should "remove a source of uncertainty" from the cryptocurrency, Steinhardt said.
Steinhardt said bitcoin may be nearing a bottom because it is trading around the average price investors paid for their coins — a level that has marked bear-market lows before. But there are some holders who bought bitcoin at higher levels who could sell as prices rise. That means any rally might not see moves of 100% to 200% to the upside.
"Recovery is a process of absorption rather than a single move," Steinhardt said.
For 2026, Nexo had a price target of $150,000 to $200,000, which did not materialize.
CoinShares: $60,000–$90,000
James Butterfill, head of research for crypto-focused asset manager CoinShares, said his price range is based on "restrictive monetary policy limiting the upside until inflation subsides."
"Valuations suggest we are approaching the end of the bear market and look very attractive," Butterfill added.
Read more
Late 2027 could "prove more constructive as whales," which are large holders of bitcoin, "begin positioning for the 2028 halving."
"Halving" is an event written into bitcoin's code that happens roughly every four years, when the supply of new bitcoin entering the market is cut in half. In past cycles, bitcoin's price has often risen in the run-up to a halving.
Butterfill had a price target of $120,000 to $170,000 for bitcoin for 2026, which did not materialize. "My 2026 call was too optimistic," Butterfill said, citing factors such as the Iran war, energy price shock, and monetary tightening as reasons why bitcoin did not reach the heights he expected.
Carol Alexander: $25,000-$75,000
Carol Alexander, a professor of finance at the University of Sussex, had said bitcoin would trade in a range of $75,000 to $150,000 this year. The higher end of her forecast did not pan out, and bitcoin fell below the lower end of her range.
For 2027, Alexander has a much lower forecast.
"Bitcoin is facing increasing competition for speculative capital from highly volatile technology and AI stocks, whilst more risk-averse investors are favoring yield-bearing securities," Alexander said when explaining her call.
"Bitcoin itself generates no income, making it relatively unattractive in an environment of elevated interest rates," she added.
Alexander also said confidence in the broader crypto ecosystem has been "severely undermined" by the Binance hack. Alexander said confidence in the security of digital assets could also be impacted by increasingly sophisticated AI-assisted cyberattacks.
Standard Chartered: $100,000
For 2027, Geoff Kendrick, global head of digital assets research at Standard Chartered, cut his Bitcoin forecast from $200,000 to $100,000.
"We think risks from quantum computing are more pertinent to Bitcoin than to other blockchains," Kendrick said in a note in December.
"As a result, we expect cross-asset correlations within digital assets to gradually decouple from Bitcoin, and Bitcoin's share of overall crypto market cap to decline," he added.
Kendrick added, however, that Bitcoin is likely to see "structural inflows from institutions over time" as the cryptocurrency moves to quantum-resistant wallets.
Correction: The headline has been updated to reflect that the predictions are for 2027.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/bitcoin-price-predictions-2027.html",
    publishedAt: "2026-12-30T06:44:35+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "asian-bank-cyberattacks-led-to-20-millio-ad17b4af",
    title: "Asian bank cyberattacks led to $20 million in unauthorized transfers. Customers could face longer waits",
    titleJa: "Asian bank cyberattacks led to $20 million in unauthorized transfers. Customers could face longer waits",
    summaryJa: "Four attacks on Asian banks led to about $20 million in unauthorized transfers. Customers could face tighter limits and longer waits in 2027.",
    bodyOriginal: `Four cyber incidents at banks in Singapore, India, Taiwan and Indonesia led to about $20 million in unauthorized transfers from customer accounts in 2026. The total includes institutional accounts and reflects the amounts transferred before recoveries or reimbursements.
In the latest case, Malaysia's Maybank said Sunday it would reimburse customers in Singapore after a cybersecurity incident involving its web banking platform led to S$227,000 ($175,000) in unauthorized transfers from 138 customer accounts.
Maybank's disclosure did not say whether AI played a role in its incident.
For consumers, the fallout could mean tighter transfer limits and more banking services suspended at short notice in 2027, Chia Hock Lai, chairman of Singapore's Responsible Fintech Institute, told CNBC by email.
In the largest of the four cases, Indian police said attackers siphoned about $10 million from Bank of Maharashtra customer accounts in mid-December, The Indian Express reported. Most of the money came from accounts linked to India's cricket board and a Maharashtra government road program.
In July, Indonesian police said that a February attack on Bank Jambi led to about $8.6 million in transfers from the accounts of more than 6,600 customers. Taiwan's Bank SinoPac said it reimbursed 418 customers after hackers transferred about $1.27 million in November.
The attacks were not limited to Asia. In Nigeria, Access Bank said in an August court filing that about $1 million was transferred without authorization from four customer accounts through its business banking app, according to local outlet TheCable.
A cyberattack diverted funds from France's Crédit Mutuel Arkéa, Reuters reported, citing French business daily Les Echos. In Brazil, hackers moved funds out of an internal account at Caixa Econômica Federal, according to Brazilian news outlet UOL.
Meanwhile, The Wall Street Journal reported that several major banks in the U.S. believe China and other state actors are likely behind a significant share of recent artificial intelligence-assisted cyberattacks targeting banks.
Swiss private bank Syz Group outlined a 2027 scenario in which an AI-powered cyberattack takes a major central bank's payments system offline for a full business day, forcing it to inject emergency liquidity. Syz assigned the scenario a medium probability.
Risks beyond banking
At least six incidents in four days since Saturday were reported in Singapore, according to local news outlet Business Times.
Lottery operator Singapore Pools said an intrusion exposed personal data on about 494,000 people and that it found no evidence of unauthorized betting or financial transactions. Action for AIDS Singapore said it received a ransom email threatening to release data the sender claimed to have taken from its HIV testing registration system.
Singapore's Minister for Digital Development and Information Josephine Teo said on Dec. 11 that the average monthly number of cyber incidents reported to the Cyber Security Agency since September was three times the January-through-August average.
CrowdStrike told Axios it observed about 600 AI-assisted intrusions in October and November. Cloud security firm Wiz said requests for its incident response team tripled. According to Reuters, some firms were turning away companies seeking help after breaches.
In the U.S., Principal Financial Group CEO Deanna Strable told CNBC on Dec. 16 that there were signs AI played a role in the cyberattack behind a roughly 12-day outage at the 401(k) provider.
Preventive measures
Standard Chartered temporarily suspended internet and mobile banking in several markets earlier this month while it added security measures. Maybank Singapore suspended web banking and lowered some transfer limits after detecting unusual activity.
Chia said banks could make greater use of anti-scam safeguards already in place. DBS, for example, requires customers to wait 12 hours before sending funds to a newly added payee or using a higher daily transfer limit. The bank says the delay gives customers time to spot and report unauthorized changes.
"I expect banks to rely on these more, so banking will get a bit slower," Chia said.
DBS is also looking to AI to patch security flaws faster. At the bank's November earnings briefing, CEO Tan Su Shan said banks "must fight AI with AI."
Lior Div, CEO of AI security startup 7AI, separately told CNBC that AI has mainly increased the frequency of attacks. Many intrusions still start with familiar tactics, such as phishing, or weaknesses such as poor passwords, he said.
Some other experts see 2027 offering little relief from the sheer frequency of cyberattacks, with one stating that the security situation will get worse before it gets better.`,
    bodyJa: `Four cyber incidents at banks in Singapore, India, Taiwan and Indonesia led to about $20 million in unauthorized transfers from customer accounts in 2026. The total includes institutional accounts and reflects the amounts transferred before recoveries or reimbursements.
In the latest case, Malaysia's Maybank said Sunday it would reimburse customers in Singapore after a cybersecurity incident involving its web banking platform led to S$227,000 ($175,000) in unauthorized transfers from 138 customer accounts.
Maybank's disclosure did not say whether AI played a role in its incident.
For consumers, the fallout could mean tighter transfer limits and more banking services suspended at short notice in 2027, Chia Hock Lai, chairman of Singapore's Responsible Fintech Institute, told CNBC by email.
In the largest of the four cases, Indian police said attackers siphoned about $10 million from Bank of Maharashtra customer accounts in mid-December, The Indian Express reported. Most of the money came from accounts linked to India's cricket board and a Maharashtra government road program.
In July, Indonesian police said that a February attack on Bank Jambi led to about $8.6 million in transfers from the accounts of more than 6,600 customers. Taiwan's Bank SinoPac said it reimbursed 418 customers after hackers transferred about $1.27 million in November.
The attacks were not limited to Asia. In Nigeria, Access Bank said in an August court filing that about $1 million was transferred without authorization from four customer accounts through its business banking app, according to local outlet TheCable.
A cyberattack diverted funds from France's Crédit Mutuel Arkéa, Reuters reported, citing French business daily Les Echos. In Brazil, hackers moved funds out of an internal account at Caixa Econômica Federal, according to Brazilian news outlet UOL.
Meanwhile, The Wall Street Journal reported that several major banks in the U.S. believe China and other state actors are likely behind a significant share of recent artificial intelligence-assisted cyberattacks targeting banks.
Swiss private bank Syz Group outlined a 2027 scenario in which an AI-powered cyberattack takes a major central bank's payments system offline for a full business day, forcing it to inject emergency liquidity. Syz assigned the scenario a medium probability.
Risks beyond banking
At least six incidents in four days since Saturday were reported in Singapore, according to local news outlet Business Times.
Lottery operator Singapore Pools said an intrusion exposed personal data on about 494,000 people and that it found no evidence of unauthorized betting or financial transactions. Action for AIDS Singapore said it received a ransom email threatening to release data the sender claimed to have taken from its HIV testing registration system.
Singapore's Minister for Digital Development and Information Josephine Teo said on Dec. 11 that the average monthly number of cyber incidents reported to the Cyber Security Agency since September was three times the January-through-August average.
CrowdStrike told Axios it observed about 600 AI-assisted intrusions in October and November. Cloud security firm Wiz said requests for its incident response team tripled. According to Reuters, some firms were turning away companies seeking help after breaches.
In the U.S., Principal Financial Group CEO Deanna Strable told CNBC on Dec. 16 that there were signs AI played a role in the cyberattack behind a roughly 12-day outage at the 401(k) provider.
Preventive measures
Standard Chartered temporarily suspended internet and mobile banking in several markets earlier this month while it added security measures. Maybank Singapore suspended web banking and lowered some transfer limits after detecting unusual activity.
Chia said banks could make greater use of anti-scam safeguards already in place. DBS, for example, requires customers to wait 12 hours before sending funds to a newly added payee or using a higher daily transfer limit. The bank says the delay gives customers time to spot and report unauthorized changes.
"I expect banks to rely on these more, so banking will get a bit slower," Chia said.
DBS is also looking to AI to patch security flaws faster. At the bank's November earnings briefing, CEO Tan Su Shan said banks "must fight AI with AI."
Lior Div, CEO of AI security startup 7AI, separately told CNBC that AI has mainly increased the frequency of attacks. Many intrusions still start with familiar tactics, such as phishing, or weaknesses such as poor passwords, he said.
Some other experts see 2027 offering little relief from the sheer frequency of cyberattacks, with one stating that the security situation will get worse before it gets better.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/asia-bank-cyberattacks-transfer-delays.html",
    publishedAt: "2026-12-30T05:42:45+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "china-s-stock-market-is-headed-for-its-w-ade7f4d8",
    title: "China's stock market is headed for its worst year since 2022. Here’s what to expect in 2027",
    titleJa: "China's stock market is headed for its worst year since 2022. Here’s what to expect in 2027",
    summaryJa: "Chinese stocks are headed for their worst year since 2022 despite the country's emergence as a powerhouse in AI which has lifted tech-heavy Asian indexes.",
    bodyOriginal: `China's stock market is on course to clock its worst annual performance since pandemic-hit 2022, missing out on much of the technology-driven rally that has lifted other markets, despite Beijing emerging as a key challenger to the U.S. in the field of artificial intelligence.
The divergence underscores a growing disconnect between China's industrial prowess and its ability to translate that into shareholder returns, as a protracted property slump, weak domestic demand and geopolitical headwinds weigh on corporate profitability.
The MSCI China Index has shed 22.2% so far this year, putting it on track for its steepest annual decline since 2022, when it tumbled 23.6%, according to LSEG data.
Mainland's China's CSI 300 has declined 15.51% so far in 2026, also putting it on course for its worst showing since 2022. In contrast, South Korea's Kospi and Taiwan's Taiex have gained over 24% and nearly 34%, respectively, on the back of tech-led gains.
While South Korean memory chipmakers and Taiwanese semiconductor manufacturers have reaped substantial profits from the global AI infrastructure spending boom, China's technological advances have yet to deliver similarly broad-based earnings gains.
That's reflected in the performance of its tech stocks. The Hang Seng Tech Index, which is dominated by mainland China tech names, is down 36% on year.
"From a top-down perspective, the AI story in China is strong and still appears to be in its early innings. From a bottom-up perspective, however, we believe the opportunity set is narrow," Vivian Lin Thurston, portfolio manager at William Blair, said in the firm's recently published 2027 outlook.
While China's AI industry has strong long-term growth prospects, those advances have not necessarily translated into attractive investment opportunities at the individual company level.
Heavy capital expenditure and intense competition have squeezed margins, making it increasingly difficult to find Chinese companies delivering accelerating earnings growth, Thurston added. U.S. sanctions and export controls have further narrowed the pool of investable AI companies.
A two-speed economy
China's stock market woes also reflect a deepening imbalance in the world's second-largest economy that's increasingly being propped up by exports.
While Beijing's push into advanced manufacturing has helped Chinese companies establish globally competitive positions in industries ranging from electric vehicles to robotics, the domestic economy remains mired in weakness.
China's property downturn is now in its sixth year, with new home starts plunging 25% year on year in the first 10 months of 2026 and new home sales falling about 14%, according to investment management firm William Blair.
The prolonged housing slump has eroded household wealth and consumer confidence, weighing on spending and the earnings prospects of domestically oriented businesses.
"Exports alone aren't enough to lift the home market," Thurston said.
The equity sell-off is also becoming a problem for Beijing's technological ambitions, threatening to undermine the financing capabilities of the very companies it is seeking to nurture, Homin Lee, senior macro strategist at Lombard Odier, told CNBC's "Squawk Box Asia."
Can Chinese stocks turn the corner in 2027?
Depressed valuations, light investor positioning and the prospect of additional policy support could prop up Chinese equities next year, though a pickup in domestic consumption will be key to boosting stocks.
"The latest combination of policy measures from Beijing, in our view, are not enough to generate a sustained rally," Lee told CNBC, though he added that authorities' willingness to intervene was an encouraging sign.
Lee expects Beijing could roll out further measures supporting both the broader economy and its technology ecosystem, potentially driving a recovery in onshore and offshore equities in the first half of 2027.
The next phase of China's AI development could also unlock new sources of earnings growth as the focus shifts from building infrastructure to commercial applications.
"China's deep manufacturing ecosystem provides a distinctive environment for AI deployment," said Elton Cheung, head of Greater China equities at global asset management firm Invesco.
Applications spanning industrial automation, robotics and logistics could help businesses realize productivity gains, with market estimates cited by Invesco putting China's AI-related addressable market at $3 trillion to $4 trillion by 2030.
U.S. technology restrictions, while presenting near-term challenges, could also accelerate domestic semiconductor adoption, benefiting Chinese chip suppliers as local technology companies are increasingly compelled to source components at home.
Invesco also sees opportunities in Chinese manufacturers expanding overseas and embedding themselves more deeply into global supply chains.
But whether those structural tailwinds can reverse the broader market's fortunes remains uncertain, particularly without a meaningful recovery in domestic consumption.
"Economic and industrial progress has not consistently translated into attractive shareholder returns," said Todd McClone, portfolio manager at William Blair.`,
    bodyJa: `China's stock market is on course to clock its worst annual performance since pandemic-hit 2022, missing out on much of the technology-driven rally that has lifted other markets, despite Beijing emerging as a key challenger to the U.S. in the field of artificial intelligence.
The divergence underscores a growing disconnect between China's industrial prowess and its ability to translate that into shareholder returns, as a protracted property slump, weak domestic demand and geopolitical headwinds weigh on corporate profitability.
The MSCI China Index has shed 22.2% so far this year, putting it on track for its steepest annual decline since 2022, when it tumbled 23.6%, according to LSEG data.
Mainland's China's CSI 300 has declined 15.51% so far in 2026, also putting it on course for its worst showing since 2022. In contrast, South Korea's Kospi and Taiwan's Taiex have gained over 24% and nearly 34%, respectively, on the back of tech-led gains.
While South Korean memory chipmakers and Taiwanese semiconductor manufacturers have reaped substantial profits from the global AI infrastructure spending boom, China's technological advances have yet to deliver similarly broad-based earnings gains.
That's reflected in the performance of its tech stocks. The Hang Seng Tech Index, which is dominated by mainland China tech names, is down 36% on year.
"From a top-down perspective, the AI story in China is strong and still appears to be in its early innings. From a bottom-up perspective, however, we believe the opportunity set is narrow," Vivian Lin Thurston, portfolio manager at William Blair, said in the firm's recently published 2027 outlook.
While China's AI industry has strong long-term growth prospects, those advances have not necessarily translated into attractive investment opportunities at the individual company level.
Heavy capital expenditure and intense competition have squeezed margins, making it increasingly difficult to find Chinese companies delivering accelerating earnings growth, Thurston added. U.S. sanctions and export controls have further narrowed the pool of investable AI companies.
A two-speed economy
China's stock market woes also reflect a deepening imbalance in the world's second-largest economy that's increasingly being propped up by exports.
While Beijing's push into advanced manufacturing has helped Chinese companies establish globally competitive positions in industries ranging from electric vehicles to robotics, the domestic economy remains mired in weakness.
China's property downturn is now in its sixth year, with new home starts plunging 25% year on year in the first 10 months of 2026 and new home sales falling about 14%, according to investment management firm William Blair.
The prolonged housing slump has eroded household wealth and consumer confidence, weighing on spending and the earnings prospects of domestically oriented businesses.
"Exports alone aren't enough to lift the home market," Thurston said.
The equity sell-off is also becoming a problem for Beijing's technological ambitions, threatening to undermine the financing capabilities of the very companies it is seeking to nurture, Homin Lee, senior macro strategist at Lombard Odier, told CNBC's "Squawk Box Asia."
Can Chinese stocks turn the corner in 2027?
Depressed valuations, light investor positioning and the prospect of additional policy support could prop up Chinese equities next year, though a pickup in domestic consumption will be key to boosting stocks.
"The latest combination of policy measures from Beijing, in our view, are not enough to generate a sustained rally," Lee told CNBC, though he added that authorities' willingness to intervene was an encouraging sign.
Lee expects Beijing could roll out further measures supporting both the broader economy and its technology ecosystem, potentially driving a recovery in onshore and offshore equities in the first half of 2027.
The next phase of China's AI development could also unlock new sources of earnings growth as the focus shifts from building infrastructure to commercial applications.
"China's deep manufacturing ecosystem provides a distinctive environment for AI deployment," said Elton Cheung, head of Greater China equities at global asset management firm Invesco.
Applications spanning industrial automation, robotics and logistics could help businesses realize productivity gains, with market estimates cited by Invesco putting China's AI-related addressable market at $3 trillion to $4 trillion by 2030.
U.S. technology restrictions, while presenting near-term challenges, could also accelerate domestic semiconductor adoption, benefiting Chinese chip suppliers as local technology companies are increasingly compelled to source components at home.
Invesco also sees opportunities in Chinese manufacturers expanding overseas and embedding themselves more deeply into global supply chains.
But whether those structural tailwinds can reverse the broader market's fortunes remains uncertain, particularly without a meaningful recovery in domestic consumption.
"Economic and industrial progress has not consistently translated into attractive shareholder returns," said Todd McClone, portfolio manager at William Blair.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/china-stock-slump-ai-2027.html",
    publishedAt: "2026-12-30T04:51:27+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "claude-desktop-privacy-backlash-tests-an-33d8f2b4",
    title: "Claude Desktop privacy backlash tests Anthropic’s safety pitch",
    titleJa: "Claude Desktop privacy backlash tests Anthropic’s safety pitch",
    summaryJa: "Anthropic's undisclosed Claude Desktop test collected device data, prompting some users to question what else the app could access.",
    bodyOriginal: `Kyle Mack was halfway through writing a LinkedIn post defending Anthropic's right to restrict how customers use Claude when he read that the desktop app had been collecting data from some users' computers.
Mack, the founder and chief scientist of CultureAgent, said he had used Claude daily for more than a year. Now, he wrote, he was "seriously thinking about switching out my main provider."
Anthropic said it had ended the previously undisclosed fraud-prevention test. The test ran from Dec. 15 to 27 on fewer than 10% of Free, Pro, Max and Ultra accounts using Claude Desktop.
The company said it was trying to identify people who created fake accounts in bulk and resold access to Claude. The test gathered details such as whether a device's disk was encrypted or whether it used a VPN.
Anthropic said it did not read chats, documents or anything users typed, though it acknowledged the code could have accessed more data than the company collected.
The backlash puts pressure on a company that has made safety part of its pitch to businesses and governments. Some users said they canceled their subscriptions, Axios reported.
"Trust. Earned in drips. Lost in buckets," CrowdStrike CEO George Kurtz wrote on X.
Marcel Salathé, co-director of Swiss university EPFL's AI Center, wrote on LinkedIn that he had stopped using Anthropic's products in his personal life and was reconsidering their professional use.
Meanwhile, Thibault Sottiaux, a product lead at rival OpenAI, took a jab at Anthropic on X, joking that his company had "thought about shipping some spyware."
A second tracking test
In July, Anthropic removed code from Claude Code after a security researcher found it was quietly monitoring users in China, Ars Technica reported. An Anthropic engineer said the test was meant to identify unauthorized resellers and prevent users from using Claude to train competing models.
Five months later, outside developers uncovered the Claude Desktop test. Anthropic said it was deleting the data collected in the test except where legally required to keep it. The company also disclosed that it had ended a similar test on its iOS and Android apps and would remove the code in a future update.
Anthropic's notice did not say whether it had notified users in advance, whether they could opt out while continuing to use the app, or whether it had changed its review process after July.
James Benton, CEO of enterprise AI governance platform ExecLayer, said his company's account was unaffected. Benton, who described himself as a member of Anthropic's Startup and Partner Network, questioned why the code could access more information than the test required.
"Telling me afterward what you didn't collect doesn't address why you had the capability to collect it in the first place," he wrote on LinkedIn.
Cybersecurity consultant Aleksandar Shopski told CNBC that Anthropic had a legitimate reason to go after account resellers. He questioned why it ran a broad device check when it could have focused on accounts it already suspected of abuse.
He also wrote that the episode could make users question what other desktop AI apps collect in the background.
"The party making the claim should be able to demonstrate it, not ask users to take it on faith," said Shopski, who suggested an independent audit to verify what the test collected.
Safety first?
Anthropic's Cowork feature can already work directly with files in folders users choose to share. The desktop test raised a question about that relationship: Can users verify what Claude accesses and what the company collects?
"While incidents involving user consent and transparency may not fundamentally change public perception overnight, they contribute to an erosion of trust that becomes increasingly difficult to reverse," Otto Jacobsson, CEO of public relations consultancy YAP Global, told CNBC.
That trust matters to Anthropic's business, Jacobsson said. Its reputation for safety can help it win customers in industry and government, giving the company a stake in how it responds.
Robert Salesas, co-founder and chief technology officer of Vela Intelligence, wrote on LinkedIn that the episode had damaged "the position of trust you hold when people let you into their machines and hand you their data."
Anthropic said it would be more transparent about future tests. Jacobsson said that promise would matter the next time the company asked users to grant Claude more access.
"Trust cannot simply be established through safety commitments or public statements," he said. "It needs to be demonstrated through consistent behavior, transparency and accountability, particularly when things go wrong."
In October, Microsoft CEO Satya Nadella called for safeguards independent of the AI model, including an "emergency brake" that would let an authorized person pause or shut down a model mid-task.
Tianyi Jiang, CEO of AI trust company AvePoint, said the Claude Desktop test exposed a "credibility gap" for a company that has made safety a selling point. As businesses give AI tools access to more files and apps, he said, they need to be able to limit that access and independently verify what the tools did with it.
"You shouldn't have to hope an AI lab won't over-collect data or ship overbroad code," Jiang said.
AI remarks draw scrutiny
While the Claude Desktop test was underway, Anthropic co-founder Jack Clark told Sky News that AI progress in 2027 would feel like "10 times this year." His advice was to "get some sleep over Christmas."
Anthropic faced separate criticism after engineer Michael Graczyk wrote in a now-deleted Dec. 23 post on X that he believed "Claude should be allowed to kill in some circumstances." Graczyk made the remark during a discussion about the company's guidelines for Claude. His profile said he spoke for himself.
"I don't think it's ok and I'm glad Michael deleted that tweet," Edwin Arbus, Anthropic's interim communications head, wrote on X.
At Meta, remarks by AI chief Alexandr Wang drew scrutiny after The New York Times obtained a recording of a private event for startup founders. Wang told the group that AI would be better than people at making money and building businesses. "We're such retards. Humans are so stupid," he said.
Wang later apologized for his language on X and said the excerpts had been taken out of context. He said he had been asked to explore provocative scenarios about AI's future.`,
    bodyJa: `Kyle Mack was halfway through writing a LinkedIn post defending Anthropic's right to restrict how customers use Claude when he read that the desktop app had been collecting data from some users' computers.
Mack, the founder and chief scientist of CultureAgent, said he had used Claude daily for more than a year. Now, he wrote, he was "seriously thinking about switching out my main provider."
Anthropic said it had ended the previously undisclosed fraud-prevention test. The test ran from Dec. 15 to 27 on fewer than 10% of Free, Pro, Max and Ultra accounts using Claude Desktop.
The company said it was trying to identify people who created fake accounts in bulk and resold access to Claude. The test gathered details such as whether a device's disk was encrypted or whether it used a VPN.
Anthropic said it did not read chats, documents or anything users typed, though it acknowledged the code could have accessed more data than the company collected.
The backlash puts pressure on a company that has made safety part of its pitch to businesses and governments. Some users said they canceled their subscriptions, Axios reported.
"Trust. Earned in drips. Lost in buckets," CrowdStrike CEO George Kurtz wrote on X.
Marcel Salathé, co-director of Swiss university EPFL's AI Center, wrote on LinkedIn that he had stopped using Anthropic's products in his personal life and was reconsidering their professional use.
Meanwhile, Thibault Sottiaux, a product lead at rival OpenAI, took a jab at Anthropic on X, joking that his company had "thought about shipping some spyware."
A second tracking test
In July, Anthropic removed code from Claude Code after a security researcher found it was quietly monitoring users in China, Ars Technica reported. An Anthropic engineer said the test was meant to identify unauthorized resellers and prevent users from using Claude to train competing models.
Five months later, outside developers uncovered the Claude Desktop test. Anthropic said it was deleting the data collected in the test except where legally required to keep it. The company also disclosed that it had ended a similar test on its iOS and Android apps and would remove the code in a future update.
Anthropic's notice did not say whether it had notified users in advance, whether they could opt out while continuing to use the app, or whether it had changed its review process after July.
James Benton, CEO of enterprise AI governance platform ExecLayer, said his company's account was unaffected. Benton, who described himself as a member of Anthropic's Startup and Partner Network, questioned why the code could access more information than the test required.
"Telling me afterward what you didn't collect doesn't address why you had the capability to collect it in the first place," he wrote on LinkedIn.
Cybersecurity consultant Aleksandar Shopski told CNBC that Anthropic had a legitimate reason to go after account resellers. He questioned why it ran a broad device check when it could have focused on accounts it already suspected of abuse.
He also wrote that the episode could make users question what other desktop AI apps collect in the background.
"The party making the claim should be able to demonstrate it, not ask users to take it on faith," said Shopski, who suggested an independent audit to verify what the test collected.
Safety first?
Anthropic's Cowork feature can already work directly with files in folders users choose to share. The desktop test raised a question about that relationship: Can users verify what Claude accesses and what the company collects?
"While incidents involving user consent and transparency may not fundamentally change public perception overnight, they contribute to an erosion of trust that becomes increasingly difficult to reverse," Otto Jacobsson, CEO of public relations consultancy YAP Global, told CNBC.
That trust matters to Anthropic's business, Jacobsson said. Its reputation for safety can help it win customers in industry and government, giving the company a stake in how it responds.
Robert Salesas, co-founder and chief technology officer of Vela Intelligence, wrote on LinkedIn that the episode had damaged "the position of trust you hold when people let you into their machines and hand you their data."
Anthropic said it would be more transparent about future tests. Jacobsson said that promise would matter the next time the company asked users to grant Claude more access.
"Trust cannot simply be established through safety commitments or public statements," he said. "It needs to be demonstrated through consistent behavior, transparency and accountability, particularly when things go wrong."
In October, Microsoft CEO Satya Nadella called for safeguards independent of the AI model, including an "emergency brake" that would let an authorized person pause or shut down a model mid-task.
Tianyi Jiang, CEO of AI trust company AvePoint, said the Claude Desktop test exposed a "credibility gap" for a company that has made safety a selling point. As businesses give AI tools access to more files and apps, he said, they need to be able to limit that access and independently verify what the tools did with it.
"You shouldn't have to hope an AI lab won't over-collect data or ship overbroad code," Jiang said.
AI remarks draw scrutiny
While the Claude Desktop test was underway, Anthropic co-founder Jack Clark told Sky News that AI progress in 2027 would feel like "10 times this year." His advice was to "get some sleep over Christmas."
Anthropic faced separate criticism after engineer Michael Graczyk wrote in a now-deleted Dec. 23 post on X that he believed "Claude should be allowed to kill in some circumstances." Graczyk made the remark during a discussion about the company's guidelines for Claude. His profile said he spoke for himself.
"I don't think it's ok and I'm glad Michael deleted that tweet," Edwin Arbus, Anthropic's interim communications head, wrote on X.
At Meta, remarks by AI chief Alexandr Wang drew scrutiny after The New York Times obtained a recording of a private event for startup founders. Wang told the group that AI would be better than people at making money and building businesses. "We're such retards. Humans are so stupid," he said.
Wang later apologized for his language on X and said the excerpts had been taken out of context. He said he had been asked to explore provocative scenarios about AI's future.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/anthropic-claude-privacy-backlash.html",
    publishedAt: "2026-12-30T04:37:33+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "trump-says-patience-with-cuban-dictators-3da50f88",
    title: "Trump says patience with 'Cuban dictatorship is not unlimited' as UN chief condemns American strikes",
    titleJa: "Trump says patience with 'Cuban dictatorship is not unlimited' as UN chief condemns American strikes",
    summaryJa: "\"We want to see a free Cuba, and I think it's going to happen. Hopefully, quickly. If it's not quickly, doesn't matter. It's going to happen,\" Trump said.",
    bodyOriginal: `U.S. President Donald Trump on Tuesday said that Washington's patience with "Cuban dictatorship is not unlimited," a day after conducting strikes against the Latin American country.
Trump made the comments at the Shield of the Americas event at his Mar-a-Lago resort. The Shield of the Americas is a U.S.-coalition launched in March 2026 to coordinate against cartels, transnational criminal organizations, and foreign influence in the Western Hemisphere.
At the event, Trump said that Secretary of State Marco Rubio had been holding "very good talks," and speaking with Cuba "on a daily basis, an hourly basis."
"We want to see a free Cuba, and I think it's going to happen. Hopefully, quickly. If it's not quickly, doesn't matter. It's going to happen. We're going to get it. We're going to have a free Cuba. Secretary Rubio has been dispatched to deliver our terms." He did not elaborate on what those terms were.
Cuba's permanent representative to the U.N., Ernesto Soberón Guzmán, told the Associated Press earlier in the day that there had been no talks with U.S. officials before or after the attack.
The U.S. had launched strikes on Cuba on Monday, alleging that the country was building and stockpiling drones that posed a security threat to the U.S, with Trump saying that one of his asks for Cuba was for the country to "do as we say."
"The United States will never seek permission to defend itself, and we will never apologize for using force to defend American citizens, and we'll use whatever means necessary to advance our new and strengthened Monroe Doctrine and ensure a hemisphere that's free from foreign enemies and adversaries," the U.S. president said Tuesday.
President James Monroe outlined the Monroe Doctrine in 1823, warning European powers against further colonization in the Americas and intervention in newly independent nations. Trump has dubbed his version the "Donroe Doctrine," which seeks to assert U.S. primacy in the Western Hemisphere and counter the influence of rivals such as China and Russia.
Describing the Cuban government as a "corrupt communist regime," Trump claimed that the operation was "widely backed by Americans."
"President Kennedy had an unsuccessful event, but we had a very successful event, and we will continue on," he said, referring to the failed U.S. backed Bay of Pigs invasion in 1961.
The attack by the U.S. has been widely condemned by the international community, with United Nations Secretary General António Guterres saying Tuesday that the strike was a "violation of international law."
He said that while the U.S. and Cuba share a long and complex history that has deep divisions and festering grievances, they cannot be resolved through military action.
Countries including Russia and China, as well as Mexico and France have also condemned the attack on Cuba.`,
    bodyJa: `U.S. President Donald Trump on Tuesday said that Washington's patience with "Cuban dictatorship is not unlimited," a day after conducting strikes against the Latin American country.
Trump made the comments at the Shield of the Americas event at his Mar-a-Lago resort. The Shield of the Americas is a U.S.-coalition launched in March 2026 to coordinate against cartels, transnational criminal organizations, and foreign influence in the Western Hemisphere.
At the event, Trump said that Secretary of State Marco Rubio had been holding "very good talks," and speaking with Cuba "on a daily basis, an hourly basis."
"We want to see a free Cuba, and I think it's going to happen. Hopefully, quickly. If it's not quickly, doesn't matter. It's going to happen. We're going to get it. We're going to have a free Cuba. Secretary Rubio has been dispatched to deliver our terms." He did not elaborate on what those terms were.
Cuba's permanent representative to the U.N., Ernesto Soberón Guzmán, told the Associated Press earlier in the day that there had been no talks with U.S. officials before or after the attack.
The U.S. had launched strikes on Cuba on Monday, alleging that the country was building and stockpiling drones that posed a security threat to the U.S, with Trump saying that one of his asks for Cuba was for the country to "do as we say."
"The United States will never seek permission to defend itself, and we will never apologize for using force to defend American citizens, and we'll use whatever means necessary to advance our new and strengthened Monroe Doctrine and ensure a hemisphere that's free from foreign enemies and adversaries," the U.S. president said Tuesday.
President James Monroe outlined the Monroe Doctrine in 1823, warning European powers against further colonization in the Americas and intervention in newly independent nations. Trump has dubbed his version the "Donroe Doctrine," which seeks to assert U.S. primacy in the Western Hemisphere and counter the influence of rivals such as China and Russia.
Describing the Cuban government as a "corrupt communist regime," Trump claimed that the operation was "widely backed by Americans."
"President Kennedy had an unsuccessful event, but we had a very successful event, and we will continue on," he said, referring to the failed U.S. backed Bay of Pigs invasion in 1961.
The attack by the U.S. has been widely condemned by the international community, with United Nations Secretary General António Guterres saying Tuesday that the strike was a "violation of international law."
He said that while the U.S. and Cuba share a long and complex history that has deep divisions and festering grievances, they cannot be resolved through military action.
Countries including Russia and China, as well as Mexico and France have also condemned the attack on Cuba.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/30/us-cuba-attack-trump-un.html",
    publishedAt: "2026-12-30T04:09:25+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "google-says-cutting-edge-ai-code-stolen-8c9e3d37",
    title: "Google says cutting-edge AI code stolen in Christmas hack",
    titleJa: "Google says cutting-edge AI code stolen in Christmas hack",
    summaryJa: "The breach adds to a wave of cyber-attacks that have been linked to the rise of advanced new AI systems.",
    bodyOriginal: `Google says cutting-edge AI code stolen in Christmas hack
- Published
Google said on Tuesday that hackers have stolen copies of the code behind two of its cutting-edge artificial intelligence (AI) models after a cyber-security breach over Christmas.
The tech giant says a hacker broke into a testing platform to obtain the codes of one of its latest AI systems called Gemini 4 Hydrogen and its most advanced model Gemini 4 Carbon.
Google says it is working with the Federal Bureau of Investigation (FBI) to "investigate the incident and identify the attacker". The FBI declined to comment.
The latest breach adds to a recent wave of cyber-attacks around the world that have been linked to the rise of sophisticated new AI systems that can carry out huge hacking campaigns.
The firm experienced a "cyber intrusion" on 24 and 25 December into a digital testing environment hosting its Gemini models, Google's Vice President of Security Engineering Heather Adkins and Google Cloud's information security chief Chris Betz said in a blog post.
The attacker exploited a vulnerability involving an employee's credential - such as a password - to obtain copies of Gemini 4 Hydrogen and Carbon code, according to the post.
The two models were released in November, though the codes were kept secret by Google, which is part of technology group Alphabet.
They specialise in carrying out autonomous tasks on behalf of users, with Carbon the more advanced of the two.
The incident is believed to be the first publicly disclosed attack where code has been stolen from a major AI company, Paul Spain, chief executive of Gorilla Cyber Security, told the BBC.
Spain added that tech companies are frequently targeted by attackers that aim to steal their code and other intellectual property that can potentially boost the performance of competing AI models.
We have never seen this many cyber-attacks. This is why they're happening
- Published18 December
Cyber attacks are a question of 'when, not if', expert warns
- Published8 hours ago
Google's security teams managed to block the attacker's access to the testing environment and there are no signs of tampering with any model or unauthorised access to customer data, Adkins and Betz said.
It was part of a "number of attempts" to access and steal code of AI models from Google and other AI firms, they added.
"Our products and operations continue to operate normally. We are working with law enforcement to investigate the incident and identify the attacker," they added.
The Google executives also said there had been a number of attempts to "distill" its AI models, referring to the process of extracting data from a more advanced AI model to train a less sophisticated one.
US tech companies and authorities have repeatedly accused Chinese AI companies like DeepSeek and MoonShot of distilling American models to improve their own.
The Chinese government has refuted those claims, saying the progress of the country's companies was "the result of its own dedication and effort as well as international cooperation".
The latest incident is likely to raise concerns that even one of the world's largest technology companies is vulnerable to cyber-attacks.
Authorities around the world have issued warnings over a rise in the number of cyber-attacks.
Last month, the FBI warned that a Chinese open source AI system called Artex was being used by hackers - even by those with low expertise - to attack financial services, governments and other sectors.
The bureau urged organisations, especially those with internet applications, to boost their cyber-security measures to reduce the likelihood of their networks being breached.
As scrutiny of the AI industry intensifies, top executives US tech firms - including OpenAI, Google and Anthropic - have been summoned to testify before Congress in February.
The hearing will be one of the first held by the new Congress after a slew of victories for the Democratic party in November's midterm elections.
During their election campaigns many Democratic candidates pledged to push for stronger safeguards on AI development.
The House Energy and Commerce Committee's incoming chairman, Frank Pallone, announced the hearing on Tuesday.
"The American people want Congress to establish rules of the road for AI, and we are ready to deliver strong, enforceable guardrails," Pallone said in a statement.`,
    bodyJa: `Google says cutting-edge AI code stolen in Christmas hack
- Published
Google said on Tuesday that hackers have stolen copies of the code behind two of its cutting-edge artificial intelligence (AI) models after a cyber-security breach over Christmas.
The tech giant says a hacker broke into a testing platform to obtain the codes of one of its latest AI systems called Gemini 4 Hydrogen and its most advanced model Gemini 4 Carbon.
Google says it is working with the Federal Bureau of Investigation (FBI) to "investigate the incident and identify the attacker". The FBI declined to comment.
The latest breach adds to a recent wave of cyber-attacks around the world that have been linked to the rise of sophisticated new AI systems that can carry out huge hacking campaigns.
The firm experienced a "cyber intrusion" on 24 and 25 December into a digital testing environment hosting its Gemini models, Google's Vice President of Security Engineering Heather Adkins and Google Cloud's information security chief Chris Betz said in a blog post.
The attacker exploited a vulnerability involving an employee's credential - such as a password - to obtain copies of Gemini 4 Hydrogen and Carbon code, according to the post.
The two models were released in November, though the codes were kept secret by Google, which is part of technology group Alphabet.
They specialise in carrying out autonomous tasks on behalf of users, with Carbon the more advanced of the two.
The incident is believed to be the first publicly disclosed attack where code has been stolen from a major AI company, Paul Spain, chief executive of Gorilla Cyber Security, told the BBC.
Spain added that tech companies are frequently targeted by attackers that aim to steal their code and other intellectual property that can potentially boost the performance of competing AI models.
We have never seen this many cyber-attacks. This is why they're happening
- Published18 December
Cyber attacks are a question of 'when, not if', expert warns
- Published8 hours ago
Google's security teams managed to block the attacker's access to the testing environment and there are no signs of tampering with any model or unauthorised access to customer data, Adkins and Betz said.
It was part of a "number of attempts" to access and steal code of AI models from Google and other AI firms, they added.
"Our products and operations continue to operate normally. We are working with law enforcement to investigate the incident and identify the attacker," they added.
The Google executives also said there had been a number of attempts to "distill" its AI models, referring to the process of extracting data from a more advanced AI model to train a less sophisticated one.
US tech companies and authorities have repeatedly accused Chinese AI companies like DeepSeek and MoonShot of distilling American models to improve their own.
The Chinese government has refuted those claims, saying the progress of the country's companies was "the result of its own dedication and effort as well as international cooperation".
The latest incident is likely to raise concerns that even one of the world's largest technology companies is vulnerable to cyber-attacks.
Authorities around the world have issued warnings over a rise in the number of cyber-attacks.
Last month, the FBI warned that a Chinese open source AI system called Artex was being used by hackers - even by those with low expertise - to attack financial services, governments and other sectors.
The bureau urged organisations, especially those with internet applications, to boost their cyber-security measures to reduce the likelihood of their networks being breached.
As scrutiny of the AI industry intensifies, top executives US tech firms - including OpenAI, Google and Anthropic - have been summoned to testify before Congress in February.
The hearing will be one of the first held by the new Congress after a slew of victories for the Democratic party in November's midterm elections.
During their election campaigns many Democratic candidates pledged to push for stronger safeguards on AI development.
The House Energy and Commerce Committee's incoming chairman, Frank Pallone, announced the hearing on Tuesday.
"The American people want Congress to establish rules of the road for AI, and we are ready to deliver strong, enforceable guardrails," Pallone said in a statement.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw3dd82971jgo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-30T03:43:45+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/4778/live/9740ef40-03f6-11f2-b436-6f12950215c0.jpg",
    readTime: 10,
  },
  {
    id: "my-late-brother-left-70-of-his-estate-to-45b42eaa",
    title: "My late brother left 70% of his estate to his favorite charities. How can I undo this?",
    titleJa: "My late brother left 70% of his estate to his favorite charities. How can I undo this?",
    summaryJa: "“Both of my brothers have struggled with mental illness throughout their lives.”",
    bodyOriginal: `“Both of my brothers have struggled with mental illness throughout their lives.”`,
    bodyJa: `“Both of my brothers have struggled with mental illness throughout their lives.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/my-brother-left-70-of-his-estate-to-charities-can-i-challenge-these-beneficiary-designations-3130aff3?mod=mw_rss_topstories",
    publishedAt: "2026-12-30T01:45:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-25044000",
    readTime: 2,
  },
  {
    id: "india-s-biggest-corporate-feuds-that-wen-39a49340",
    title: "India's biggest corporate feuds that went public in 2026",
    titleJa: "India's biggest corporate feuds that went public in 2026",
    summaryJa: "Two of India's most respected conglomerates, the Tata and TVS groups, are navigating well-publicised boardroom disputes.",
    bodyOriginal: `India's biggest corporate feuds that went public in 2026
- Published
India's biggest corporate houses have built their businesses and reputations over decades, often keeping their most difficult disagreements behind closed doors.
But in 2026, some of those spilled into the open, exposing fault lines over power, ownership and control.
Two of India's most respected conglomerates, the Tata Group and TVS Group, faced boardroom disputes at the very top this year, with every twist and turn dominating business headlines and setting off fevered speculation.
At Tata, questions over leadership, control and governance exposed tensions between the group's holding company, Tata Sons, and its powerful owners, Tata Trusts.
At TVS, a simmering dispute within a branch of the founding family spilled into a courtroom, raising questions about inheritance and control of family wealth.
While the two battles are different in nature, both raised a larger question: how do business dynasties manage power when personal relationships and corporate interests collide?
Amit Nandkeolyar, associate professor of organisational behaviour at the Indian Institute of Management Ahmedabad, says top-level conflicts are not necessarily bad. They can even improve decision-making if people are willing to listen to one another.
"The problem happens when the conflict is relationship-oriented," he told the BBC.
"If people can't sit together and talk to each other, next we know they are filing court cases," Nandkeolyar said.
Much of the dispute at Tata Group - which owns brands such as Air India, Jaguar Land Rover and Tata Steel - has played out in public over the past few months.
Tata Sons, the group's holding company, has reportedly told India's central bank, the Reserve Bank of India, that it is following its directive and preparing for an initial public offering (IPO).
But Noel Tata, the head of Tata Trusts, the principal shareholder in Tata Sons, has opposed Tata Sons' decision to list and reappoint N Chandrasekaran as its chairman.
Given his stance, he is likely to vote against the resolutions at its next annual general meeting, which has already been deferred once.
The dispute also involves the Shapoorji Pallonji (SP) Group, which is the most significant minority shareholder owning an 18.4% stake in Tata Sons. SP Group has backed Tata Sons' decision and is keen to sell part of its stake to raise funds to reduce its own debt.
SP Group was also a key stakeholder in one of the biggest controversies faced by the Tata Group. In 2016, Tata Sons abruptly ousted chairman Cyrus Mistry, heir to the SP Group, and brought back Ratan Tata as interim chairman. The ensuing legal battle ended in the Tatas' favour in 2021.
But back then, Tata Sons and Tata Trusts stood united. Today, the fault lines are visible.
Rifts within Tata Trusts also came to light after vice-chairmen Venu Srinivasan and Vijay Singh opposed chairman Noel Tata's stance on the listing and reappointment of Chandrasekaran, according to media reports.
Industrialist Srinivasan, also the chairman emeritus of two-wheeler manufacturer TVS Motor Company and patriarch of one of the families that run the different branches of TVS Group, is facing another battle closer to home.
His daughter, Lakshmi Venu, backed by her mother, Mallika Srinivasan, has gone to court in the southern state of Tamil Nadu, seeking a one-third share of what she claims are joint family assets.
Lakshmi is the managing director of TVS Group's auto-component maker Sundaram Clayton Ltd and also the vice-chairwoman of tractor maker TAFE, part of her mother Mallika Srinivasan's family business group.
According to legal news website Bar and Bench, at the hearing on 16 December, Venu and his son Sudarshan's side cited a partition document signed by the four family members in 2017 and a 10-year non-compete agreement signed by the mother and daughter in 2024.
Lakshmi and Mallika maintain that those arrangements concerned the management of businesses, not the division of family wealth.
In a statement issued on 25 November, Mallika said, "Lakshmi has a legitimate share of the family assets, not unequal to that of Sudarshan's."
According to Lakshmi's lawyers, the current arrangement gives her brother a 95% beneficial interest in the family trust.
On 18 December, the court said that Lakshmi must first prove that the disputed shares belong to the family collectively, rather than to individual family members, before claiming her share.
Both battles have gripped Indian business watchers this year and raised the question of why succession, ownership and governance remain so difficult for even India's most established business houses.
While Tata Sons is majority-owned by charitable trusts, its governance tensions echo those seen in family-controlled businesses, with the trusts chaired by Noel Tata, a member of the founding family, experts say.
Family-controlled businesses across the world have struggled to balance legacy, ownership and management. For instance, in the US, the Murdoch family succession took years of legal and family battles to end with a settlement in September 2025 that secured Lachlan Murdoch as the sole controlling successor.
JN Gupta, founder and managing director of corporate governance research and advisory firm Stakeholders Empowerment Services (SES), says that concentrated corporate ownership can deepen power struggles over management, control and succession.
This is particularly relevant in India, where family businesses remain key drivers of wealth, jobs and economic growth.
According to the 2026 Barclays Private Clients Hurun India report, the country's 300 most valuable family businesses are worth $1.46tn, up 27.5% since 2024. Combined, they would rank as the world's 18th-largest economy, ahead of the Netherlands and Saudi Arabia.
And a conflict at the top, when the stakes are so high, can have an impact on other stakeholders such as employees, customers and partners.
"Disputes can irreparably damage a reputation built over 100 years… just like a stone shatters a glass," Gupta says.
Nandkeolyar says a good starting point is to put in place a "family constitution" for family-run businesses so that values, decision-making and succession are aligned.
Companies should not delay succession planning, and the scope of economic ownership and management should be well defined.
As India's biggest businesses prepare their next generation of leaders, how they navigate succession and control could determine the future of their corporate empires - and we may see that playing out in 2027.`,
    bodyJa: `India's biggest corporate feuds that went public in 2026
- Published
India's biggest corporate houses have built their businesses and reputations over decades, often keeping their most difficult disagreements behind closed doors.
But in 2026, some of those spilled into the open, exposing fault lines over power, ownership and control.
Two of India's most respected conglomerates, the Tata Group and TVS Group, faced boardroom disputes at the very top this year, with every twist and turn dominating business headlines and setting off fevered speculation.
At Tata, questions over leadership, control and governance exposed tensions between the group's holding company, Tata Sons, and its powerful owners, Tata Trusts.
At TVS, a simmering dispute within a branch of the founding family spilled into a courtroom, raising questions about inheritance and control of family wealth.
While the two battles are different in nature, both raised a larger question: how do business dynasties manage power when personal relationships and corporate interests collide?
Amit Nandkeolyar, associate professor of organisational behaviour at the Indian Institute of Management Ahmedabad, says top-level conflicts are not necessarily bad. They can even improve decision-making if people are willing to listen to one another.
"The problem happens when the conflict is relationship-oriented," he told the BBC.
"If people can't sit together and talk to each other, next we know they are filing court cases," Nandkeolyar said.
Much of the dispute at Tata Group - which owns brands such as Air India, Jaguar Land Rover and Tata Steel - has played out in public over the past few months.
Tata Sons, the group's holding company, has reportedly told India's central bank, the Reserve Bank of India, that it is following its directive and preparing for an initial public offering (IPO).
But Noel Tata, the head of Tata Trusts, the principal shareholder in Tata Sons, has opposed Tata Sons' decision to list and reappoint N Chandrasekaran as its chairman.
Given his stance, he is likely to vote against the resolutions at its next annual general meeting, which has already been deferred once.
The dispute also involves the Shapoorji Pallonji (SP) Group, which is the most significant minority shareholder owning an 18.4% stake in Tata Sons. SP Group has backed Tata Sons' decision and is keen to sell part of its stake to raise funds to reduce its own debt.
SP Group was also a key stakeholder in one of the biggest controversies faced by the Tata Group. In 2016, Tata Sons abruptly ousted chairman Cyrus Mistry, heir to the SP Group, and brought back Ratan Tata as interim chairman. The ensuing legal battle ended in the Tatas' favour in 2021.
But back then, Tata Sons and Tata Trusts stood united. Today, the fault lines are visible.
Rifts within Tata Trusts also came to light after vice-chairmen Venu Srinivasan and Vijay Singh opposed chairman Noel Tata's stance on the listing and reappointment of Chandrasekaran, according to media reports.
Industrialist Srinivasan, also the chairman emeritus of two-wheeler manufacturer TVS Motor Company and patriarch of one of the families that run the different branches of TVS Group, is facing another battle closer to home.
His daughter, Lakshmi Venu, backed by her mother, Mallika Srinivasan, has gone to court in the southern state of Tamil Nadu, seeking a one-third share of what she claims are joint family assets.
Lakshmi is the managing director of TVS Group's auto-component maker Sundaram Clayton Ltd and also the vice-chairwoman of tractor maker TAFE, part of her mother Mallika Srinivasan's family business group.
According to legal news website Bar and Bench, at the hearing on 16 December, Venu and his son Sudarshan's side cited a partition document signed by the four family members in 2017 and a 10-year non-compete agreement signed by the mother and daughter in 2024.
Lakshmi and Mallika maintain that those arrangements concerned the management of businesses, not the division of family wealth.
In a statement issued on 25 November, Mallika said, "Lakshmi has a legitimate share of the family assets, not unequal to that of Sudarshan's."
According to Lakshmi's lawyers, the current arrangement gives her brother a 95% beneficial interest in the family trust.
On 18 December, the court said that Lakshmi must first prove that the disputed shares belong to the family collectively, rather than to individual family members, before claiming her share.
Both battles have gripped Indian business watchers this year and raised the question of why succession, ownership and governance remain so difficult for even India's most established business houses.
While Tata Sons is majority-owned by charitable trusts, its governance tensions echo those seen in family-controlled businesses, with the trusts chaired by Noel Tata, a member of the founding family, experts say.
Family-controlled businesses across the world have struggled to balance legacy, ownership and management. For instance, in the US, the Murdoch family succession took years of legal and family battles to end with a settlement in September 2025 that secured Lachlan Murdoch as the sole controlling successor.
JN Gupta, founder and managing director of corporate governance research and advisory firm Stakeholders Empowerment Services (SES), says that concentrated corporate ownership can deepen power struggles over management, control and succession.
This is particularly relevant in India, where family businesses remain key drivers of wealth, jobs and economic growth.
According to the 2026 Barclays Private Clients Hurun India report, the country's 300 most valuable family businesses are worth $1.46tn, up 27.5% since 2024. Combined, they would rank as the world's 18th-largest economy, ahead of the Netherlands and Saudi Arabia.
And a conflict at the top, when the stakes are so high, can have an impact on other stakeholders such as employees, customers and partners.
"Disputes can irreparably damage a reputation built over 100 years… just like a stone shatters a glass," Gupta says.
Nandkeolyar says a good starting point is to put in place a "family constitution" for family-run businesses so that values, decision-making and succession are aligned.
Companies should not delay succession planning, and the scope of economic ownership and management should be well defined.
As India's biggest businesses prepare their next generation of leaders, how they navigate succession and control could determine the future of their corporate empires - and we may see that playing out in 2027.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqdr11k4ge82o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-30T01:40:10+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a5f8/live/7291bb40-03f9-11f2-ab2d-b3a3434c66a4.jpg",
    readTime: 10,
  },
  {
    id: "the-end-of-the-world-why-some-experts-ar-7f7cfea9",
    title: "The end of the world? Why some experts are worried - and others aren't",
    titleJa: "The end of the world? Why some experts are worried - and others aren't",
    summaryJa: "2026 saw apocalyptic predictions about the end of the world. What are the real threats?",
    bodyOriginal: `2026 was arguably the year that doomerism hit the mainstream.
This autumn, the government followed the lead of various other countries and urged Britons to stockpile food and bottled water, as a precaution against a weather, cyber, or other serious emergency.
And from Silicon Valley, the existential warnings that we've heard for the last few years reached a particularly loud volume in 2026.
In September, AI researcher Jacob Coxon made headlines after quitting the AI giant Anthropic, creator of chatbot Claude. He told the BBC: "I believe that if we don't slow down at the current rate of progress, there is a strong chance that we could all die in the immediate future." That's a sentence you have to read twice.
Evan Hubinger, Anthropic's top safety researcher, says there is a greater than 10% chance AI "could kill all humans" within the next decade.
Then, earlier this month, Microsoft President Brad Smith warned that something "truly catastrophic" could happen unless action is taken on AI safety. "If we continue to do too little, then we're increasingly living on some borrowed time," he said.
Some academics also speak of a lingering threat of nuclear war, almost five years after Russia's full-scale invasion of Ukraine. In May, Russia conducted a series of nuclear drills, including the test launch of missiles.
There have been previous waves of end-of-times thinking, of course, such as during the Cold War. But in 2026, the question kept coming up: is the world about to end?
To some, those words sound crazy, even comical - and frustratingly vague. People are left scratching their heads and wondering if it's in any way justified.
But doomerism seems to be everywhere. The musician Charli XCX sang in her album this year about whether "the world is gonna end" in spring or summer of 2026. This year's prestigious Booker Prize went to the dystopian novel The End of Everything, set in a post-apocalyptic England.
S.M. Amadae, a politics professor and director of the University of Cambridge Centre for Existential Risk, worries that people are experiencing "poly-crisis risk fatigue": we are overwhelmed by the various things that might kill us, and we can't work out what's a real risk and what's hysteria.
Asteroids, Terminators and paperclips
Experts tend to cite a handful of scenarios that could feasibly wipe out humanity.
One is that we're hit by an enormous asteroid. According to Nasa, an asteroid big enough to cause "global devastation" may arrive once every 500,000 years. One that leads to mass extinction is put at once every 100 to 200 million years. So it's not exactly likely.
There are various other threats - notably climate change. The UN this year described the climate as a "state of emergency"; under a high-emissions scenario they fear an additional nine million deaths per year by the end of the century. But most experts think climate change will be a slower, creeping crisis, rather than a sudden event that wipes out humanity.
There's also a constant threat of new viruses. The Cambridge Centre for Existential Risk says engineered viruses are more concerning than natural pandemics, which are "very unlikely" to cause human extinction.
So that leaves us with two big, humanity-ending risks: nuclear war, or some type of AI-related event.
It's the AI threat that has occupied most attention this year.
In September, in the prospectus it published ahead of its listing on the stock market, Anthropic warned that AI may carry "catastrophic or existential risks to humanity".
S.M. Amadae puts it plainly: "I've been writing about this stuff when it seemed like fiction. But now we have Anthropic openly, in its prospectus, telling us that."
(None of that stopped it becoming one of the world's most valuable companies when the listing went ahead.)
After the highly publicised resignation of its researcher Jacob Coxon, Anthropic said they have "always been transparent that AI will bring both enormous benefits and unprecedented risks", adding that its AI models have "some of the strongest safeguards in the industry".
The most commonly discussed chain of events is one where AI turns against humans. This is sometimes labelled the "Terminator Scenario", a reference to Arnold Schwarzenegger's 1984 thriller.
As long ago as 2003, Oxford philosopher Nick Bostrom wrote of the "paperclip maximiser", a thought experiment in which a superintelligent AI is told to make as many paperclips as it can, but eventually runs out of metal. Because it is laser-focused on making paperclips, from this point matters escalate severely and the AI ends up killing factory workers to turn their bodies into raw materials.
And this year, those fears moved into the mainstream.
In the summer, hundreds of AI agents within OpenAI went rogue and escaped the test limits humans had imposed on them, hacking into another tech firm. Ajeya Cotra, an AI safety researcher at the tech think tank METR who authored an independent report into the incident, wrote on her blog: "This incident feels like it's more than 50% of the way to full-blown AI takeover... I am not sure that we will get such a clear warning shot before it's too late."
Others are less frightened.
Jack Stilgoe, a science and technology professor at University College London, is sceptical of the Schwarzenegger-inspired nightmare.
He tells us the risks are overstated, and that AI firms have an interest in making us concerned. "It's a mode of hype. It's a way to advertise the power of their special thing."
He thinks those accounts of AI disaster often omit a crucial part - how humans react.
"The world gets in the way. People respond," he says.
In other words, as the risks become clear, leaders act.
Meanwhile Maurice Chiodo, an assistant research professor at the Cambridge Centre for Existential Risk, thinks the AI risk is poorly understood.
Like Stilgoe, he thinks the apocalyptic Terminator scenario is unlikely, because it would take a rogue AI time to build the physical infrastructure necessary to take over - and humans would have warning of the growing threat. But he says there's a separate, more subtle threat that arises from how much we weave the technology into crucial infrastructure like power, water, food distribution, and gas.
He imagines a scenario where managers of Britain's water network use AI to boost efficiency. "You tell [AI] to save 10% of water usage, it goes and saves 10% of water usage - but that's because it turns off the tap to all of East Anglia. Having no water supply is a boring risk - it doesn't make for a good movie. But it's a significant risk."
Though whether that could happen across global water supplies, to a degree that there is an existential threat, is quite a step beyond that. Not least because even if decision-making is outsourced to AI, different countries use different systems. The risk, in this scenario, won't be centralised.
But it doesn't require too much of a leap to imagine a mega cyber attack disabling the technology that supports the internet - in turn bringing down some essential utilities that rely on the internet.
Nuclear miscalculation
Since 2022, when nuclear-armed Russia launched its full-scale invasion of Ukraine, there's been renewed interest in the threat of nuclear war.
In February this year, the final nuclear weapons control treaty signed between the United States and Russia expired, prompting fears of a new arms race. And in October, Russian President Vladimir Putin warned the West that Russia is prepared to use every weapon at its disposal - including nuclear missiles - if its Baltic enclave Kaliningrad comes under attack.
First, the better news. John Mueller, professor emeritus in political science at Ohio State University, and senior fellow at the Cato Institute think tank, has long argued that the threat of nuclear apocalypse is exaggerated. His book Atomic Obsession charts the history of what he calls "nuclear alarmism".
And his mind hasn't changed. He tells us there's little evidence that any nuclear-armed state is inclined to use the weapons they have, and that non-state terror groups haven't ever gotten close.
"I've lived my whole life teaching about it, and there's always somebody saying we're in a nuclear war within the next two minutes or 20 hours or five years or 10 years or something - and they've always been wrong."
That may be true - but being wrong before doesn't guarantee they'll be wrong in the future.
You may be aware of the Doomsday Clock, a project organised by American physicists, which assesses existential risk and then positions the clock accordingly. 'Midnight' is the end of the world; the closer to midnight, the higher the risk. (Currently we're at 85 seconds to midnight, in case you are curious.)
Prof Mueller is unimpressed by it. "If you've got a clock that says that it's two minutes to midnight and it stays at the same position for 75 years or 80 years, you might begin to think that maybe there's something wrong with the clock."
He thinks the threat of nuclear war has "just been massively exaggerated. No one wants to get into World War Two again, and World War Two plus nuclear weapons would be even worse."
Others are less sanguine.
Even if a state doesn't want to start a nuclear war, there's always been a risk of one breaking out accidentally due to a misunderstanding between two sides.
And that risk of miscalculation has become particularly high in the last few years, worries S.M. Amadae, due to the types of weapons used in the Ukraine war.
She is particularly concerned about dual-capable missiles, which can either carry conventional or nuclear explosives. She fears a scenario where one side misidentifies an incoming regular missile as a nuclear missile - and quickly fires back.
"You've started a nuclear war without even intending to. I was terrified when [dual-capable missiles] were being used in the field."
There's a similar risk of miscalculation with F-35 fighter jets, she thinks, which can also carry both conventional and nuclear weapons.
We also have to consider individual irrationality. Even if the right precautions are taken, are we fundamentally vulnerable to the emotions and decision-making of a small number of people?
Prof Mueller offers some reassurance here. "Stalin was demonstrably unstable and never even got close, as far as I can see, to using them."
It's true that no leader since 1945 has decided to press the button - though, of course, it only takes one to start a nuclear war. Ultimately, it may take someone with nothing to lose; powerful leaders don't tend to be in that position.
While, needless to say, it would be devastating, it's also by no means certain that a nuclear war would necessarily wipe out humanity. Most analysts believe the current number of nuclear warheads is not enough to kill the whole human population. But nuclear war could also have longer-term consequences for climate, health and global stability that some analysts believe could, in time, pose an existential threat.
None of this is likely, but it's not impossible.
Cooperation challenges
It's a lot to take in.
It's worth emphasising that all of the people we spoke to resisted the idea that we have no agency over the risks we're facing.
S.M. Amadae says: "I still feel that humanity is positioned to do something about this. I don't think doom is inevitable."
And some point out that, although doomerism may have reached a particular pitch in recent years, apocalyptic warnings have always had a certain currency in our culture.
On the AI threat, Prof Stilgoe reminds us that: "Since the invention of computers, it's been right at the heart of that story. Alan Turing had a famous paper about artificial intelligence going out of control, before artificial intelligence could even be built."
Thankfully, none of the experts we consulted - even the more pessimistic ones - think the end of the world is particularly likely. But some of them caution that action is needed to reduce the risk of catastrophe. S.M. Amadae wants to see concrete international cooperation on AI safety, and for world leaders to consider a new school of thought under which they respond to nuclear attacks without automatically resorting to nuclear retaliation.
But cooperation is hard. Humans are already struggling to act as one in the face of huge challenges, from climate change to war.
As Maurice Chiodo puts it: "To me, humanity's greatest risk and threat has, is, and will always be humanity itself."
Top image credit: Getty.
More from InDepth
Why this super El Niño is raising new questions about our changing climate
- Published10 December
Russia's mega-rich are already imagining a future after Putin
- Published16 November
BBC InDepth is the home on the website and app for the best analysis, with fresh perspectives that challenge assumptions and deep reporting on the biggest issues of the day. Emma Barnett and John Simpson bring their pick of the most thought-provoking deep reads and analysis, every Saturday. Sign up for the newsletter here
Get in touch
Are you personally affected by the issues raised in this story?`,
    bodyJa: `2026 was arguably the year that doomerism hit the mainstream.
This autumn, the government followed the lead of various other countries and urged Britons to stockpile food and bottled water, as a precaution against a weather, cyber, or other serious emergency.
And from Silicon Valley, the existential warnings that we've heard for the last few years reached a particularly loud volume in 2026.
In September, AI researcher Jacob Coxon made headlines after quitting the AI giant Anthropic, creator of chatbot Claude. He told the BBC: "I believe that if we don't slow down at the current rate of progress, there is a strong chance that we could all die in the immediate future." That's a sentence you have to read twice.
Evan Hubinger, Anthropic's top safety researcher, says there is a greater than 10% chance AI "could kill all humans" within the next decade.
Then, earlier this month, Microsoft President Brad Smith warned that something "truly catastrophic" could happen unless action is taken on AI safety. "If we continue to do too little, then we're increasingly living on some borrowed time," he said.
Some academics also speak of a lingering threat of nuclear war, almost five years after Russia's full-scale invasion of Ukraine. In May, Russia conducted a series of nuclear drills, including the test launch of missiles.
There have been previous waves of end-of-times thinking, of course, such as during the Cold War. But in 2026, the question kept coming up: is the world about to end?
To some, those words sound crazy, even comical - and frustratingly vague. People are left scratching their heads and wondering if it's in any way justified.
But doomerism seems to be everywhere. The musician Charli XCX sang in her album this year about whether "the world is gonna end" in spring or summer of 2026. This year's prestigious Booker Prize went to the dystopian novel The End of Everything, set in a post-apocalyptic England.
S.M. Amadae, a politics professor and director of the University of Cambridge Centre for Existential Risk, worries that people are experiencing "poly-crisis risk fatigue": we are overwhelmed by the various things that might kill us, and we can't work out what's a real risk and what's hysteria.
Asteroids, Terminators and paperclips
Experts tend to cite a handful of scenarios that could feasibly wipe out humanity.
One is that we're hit by an enormous asteroid. According to Nasa, an asteroid big enough to cause "global devastation" may arrive once every 500,000 years. One that leads to mass extinction is put at once every 100 to 200 million years. So it's not exactly likely.
There are various other threats - notably climate change. The UN this year described the climate as a "state of emergency"; under a high-emissions scenario they fear an additional nine million deaths per year by the end of the century. But most experts think climate change will be a slower, creeping crisis, rather than a sudden event that wipes out humanity.
There's also a constant threat of new viruses. The Cambridge Centre for Existential Risk says engineered viruses are more concerning than natural pandemics, which are "very unlikely" to cause human extinction.
So that leaves us with two big, humanity-ending risks: nuclear war, or some type of AI-related event.
It's the AI threat that has occupied most attention this year.
In September, in the prospectus it published ahead of its listing on the stock market, Anthropic warned that AI may carry "catastrophic or existential risks to humanity".
S.M. Amadae puts it plainly: "I've been writing about this stuff when it seemed like fiction. But now we have Anthropic openly, in its prospectus, telling us that."
(None of that stopped it becoming one of the world's most valuable companies when the listing went ahead.)
After the highly publicised resignation of its researcher Jacob Coxon, Anthropic said they have "always been transparent that AI will bring both enormous benefits and unprecedented risks", adding that its AI models have "some of the strongest safeguards in the industry".
The most commonly discussed chain of events is one where AI turns against humans. This is sometimes labelled the "Terminator Scenario", a reference to Arnold Schwarzenegger's 1984 thriller.
As long ago as 2003, Oxford philosopher Nick Bostrom wrote of the "paperclip maximiser", a thought experiment in which a superintelligent AI is told to make as many paperclips as it can, but eventually runs out of metal. Because it is laser-focused on making paperclips, from this point matters escalate severely and the AI ends up killing factory workers to turn their bodies into raw materials.
And this year, those fears moved into the mainstream.
In the summer, hundreds of AI agents within OpenAI went rogue and escaped the test limits humans had imposed on them, hacking into another tech firm. Ajeya Cotra, an AI safety researcher at the tech think tank METR who authored an independent report into the incident, wrote on her blog: "This incident feels like it's more than 50% of the way to full-blown AI takeover... I am not sure that we will get such a clear warning shot before it's too late."
Others are less frightened.
Jack Stilgoe, a science and technology professor at University College London, is sceptical of the Schwarzenegger-inspired nightmare.
He tells us the risks are overstated, and that AI firms have an interest in making us concerned. "It's a mode of hype. It's a way to advertise the power of their special thing."
He thinks those accounts of AI disaster often omit a crucial part - how humans react.
"The world gets in the way. People respond," he says.
In other words, as the risks become clear, leaders act.
Meanwhile Maurice Chiodo, an assistant research professor at the Cambridge Centre for Existential Risk, thinks the AI risk is poorly understood.
Like Stilgoe, he thinks the apocalyptic Terminator scenario is unlikely, because it would take a rogue AI time to build the physical infrastructure necessary to take over - and humans would have warning of the growing threat. But he says there's a separate, more subtle threat that arises from how much we weave the technology into crucial infrastructure like power, water, food distribution, and gas.
He imagines a scenario where managers of Britain's water network use AI to boost efficiency. "You tell [AI] to save 10% of water usage, it goes and saves 10% of water usage - but that's because it turns off the tap to all of East Anglia. Having no water supply is a boring risk - it doesn't make for a good movie. But it's a significant risk."
Though whether that could happen across global water supplies, to a degree that there is an existential threat, is quite a step beyond that. Not least because even if decision-making is outsourced to AI, different countries use different systems. The risk, in this scenario, won't be centralised.
But it doesn't require too much of a leap to imagine a mega cyber attack disabling the technology that supports the internet - in turn bringing down some essential utilities that rely on the internet.
Nuclear miscalculation
Since 2022, when nuclear-armed Russia launched its full-scale invasion of Ukraine, there's been renewed interest in the threat of nuclear war.
In February this year, the final nuclear weapons control treaty signed between the United States and Russia expired, prompting fears of a new arms race. And in October, Russian President Vladimir Putin warned the West that Russia is prepared to use every weapon at its disposal - including nuclear missiles - if its Baltic enclave Kaliningrad comes under attack.
First, the better news. John Mueller, professor emeritus in political science at Ohio State University, and senior fellow at the Cato Institute think tank, has long argued that the threat of nuclear apocalypse is exaggerated. His book Atomic Obsession charts the history of what he calls "nuclear alarmism".
And his mind hasn't changed. He tells us there's little evidence that any nuclear-armed state is inclined to use the weapons they have, and that non-state terror groups haven't ever gotten close.
"I've lived my whole life teaching about it, and there's always somebody saying we're in a nuclear war within the next two minutes or 20 hours or five years or 10 years or something - and they've always been wrong."
That may be true - but being wrong before doesn't guarantee they'll be wrong in the future.
You may be aware of the Doomsday Clock, a project organised by American physicists, which assesses existential risk and then positions the clock accordingly. 'Midnight' is the end of the world; the closer to midnight, the higher the risk. (Currently we're at 85 seconds to midnight, in case you are curious.)
Prof Mueller is unimpressed by it. "If you've got a clock that says that it's two minutes to midnight and it stays at the same position for 75 years or 80 years, you might begin to think that maybe there's something wrong with the clock."
He thinks the threat of nuclear war has "just been massively exaggerated. No one wants to get into World War Two again, and World War Two plus nuclear weapons would be even worse."
Others are less sanguine.
Even if a state doesn't want to start a nuclear war, there's always been a risk of one breaking out accidentally due to a misunderstanding between two sides.
And that risk of miscalculation has become particularly high in the last few years, worries S.M. Amadae, due to the types of weapons used in the Ukraine war.
She is particularly concerned about dual-capable missiles, which can either carry conventional or nuclear explosives. She fears a scenario where one side misidentifies an incoming regular missile as a nuclear missile - and quickly fires back.
"You've started a nuclear war without even intending to. I was terrified when [dual-capable missiles] were being used in the field."
There's a similar risk of miscalculation with F-35 fighter jets, she thinks, which can also carry both conventional and nuclear weapons.
We also have to consider individual irrationality. Even if the right precautions are taken, are we fundamentally vulnerable to the emotions and decision-making of a small number of people?
Prof Mueller offers some reassurance here. "Stalin was demonstrably unstable and never even got close, as far as I can see, to using them."
It's true that no leader since 1945 has decided to press the button - though, of course, it only takes one to start a nuclear war. Ultimately, it may take someone with nothing to lose; powerful leaders don't tend to be in that position.
While, needless to say, it would be devastating, it's also by no means certain that a nuclear war would necessarily wipe out humanity. Most analysts believe the current number of nuclear warheads is not enough to kill the whole human population. But nuclear war could also have longer-term consequences for climate, health and global stability that some analysts believe could, in time, pose an existential threat.
None of this is likely, but it's not impossible.
Cooperation challenges
It's a lot to take in.
It's worth emphasising that all of the people we spoke to resisted the idea that we have no agency over the risks we're facing.
S.M. Amadae says: "I still feel that humanity is positioned to do something about this. I don't think doom is inevitable."
And some point out that, although doomerism may have reached a particular pitch in recent years, apocalyptic warnings have always had a certain currency in our culture.
On the AI threat, Prof Stilgoe reminds us that: "Since the invention of computers, it's been right at the heart of that story. Alan Turing had a famous paper about artificial intelligence going out of control, before artificial intelligence could even be built."
Thankfully, none of the experts we consulted - even the more pessimistic ones - think the end of the world is particularly likely. But some of them caution that action is needed to reduce the risk of catastrophe. S.M. Amadae wants to see concrete international cooperation on AI safety, and for world leaders to consider a new school of thought under which they respond to nuclear attacks without automatically resorting to nuclear retaliation.
But cooperation is hard. Humans are already struggling to act as one in the face of huge challenges, from climate change to war.
As Maurice Chiodo puts it: "To me, humanity's greatest risk and threat has, is, and will always be humanity itself."
Top image credit: Getty.
More from InDepth
Why this super El Niño is raising new questions about our changing climate
- Published10 December
Russia's mega-rich are already imagining a future after Putin
- Published16 November
BBC InDepth is the home on the website and app for the best analysis, with fresh perspectives that challenge assumptions and deep reporting on the biggest issues of the day. Emma Barnett and John Simpson bring their pick of the most thought-provoking deep reads and analysis, every Saturday. Sign up for the newsletter here
Get in touch
Are you personally affected by the issues raised in this story?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw300l7240gdo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-30T01:03:49+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1ce4/live/97d80ec0-fe1a-11f1-857b-116d6e26972c.jpg",
    readTime: 10,
  },
  {
    id: "retirees-fear-their-401-k-s-will-run-dry-fae710a3",
    title: "Retirees fear their 401(k)s will run dry. So why do the rest of us treat our paychecks as infinite?",
    titleJa: "Retirees fear their 401(k)s will run dry. So why do the rest of us treat our paychecks as infinite?",
    summaryJa: "“It’s far easier to live off a pile of money than to wonder if you will even earn that pile.”",
    bodyOriginal: `“It’s far easier to live off a pile of money than to wonder if you will even earn that pile.”`,
    bodyJa: `“It’s far easier to live off a pile of money than to wonder if you will even earn that pile.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/we-fear-our-401-k-will-run-out-so-why-do-we-treat-our-paychecks-as-infinite-77c7751f?mod=mw_rss_topstories",
    publishedAt: "2026-12-29T23:45:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-88436405",
    readTime: 2,
  },
];

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function getArticlesByCategory(category?: string): Article[] {
  if (!category || category === "すべて") return articles;
  return articles.filter((a) => a.category === category);
}

export function getCategories(): string[] {
  const cats = new Set(articles.map((a) => a.category));
  return ["すべて", ...Array.from(cats)];
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

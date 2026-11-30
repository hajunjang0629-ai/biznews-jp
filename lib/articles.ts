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
    id: "trump-family-backed-world-liberty-had-a-b596e82d",
    title: "Trump family-backed World Liberty had a $105 million crypto pool that now leaves lenders with almost nothing",
    titleJa: "Trump family-backed World Liberty had a $105 million crypto pool that now leaves lenders with almost nothing",
    summaryJa: "Lenders had less than $10 available to withdraw from a $105 million USD1 pool after World Liberty Financial’s WLFI token tumbled more than 50%.",
    bodyOriginal: `Trump-backed cryptocurrency company World Liberty Financial's governance token, WLFI, plunged more than 50% over the weekend.
By Sunday, less than $10 was available to withdraw from Dolomite's USD1 lending pool, which held about $105 million in deposits, according to blockchain analytics firm Bitquery.
During the sell-off, the project's USD1 stablecoin briefly lost its $1 peg and fell to 94 cents before rebounding to about 99.8 cents, according to data from independent cryptocurrency data aggregator CoinGecko.
Stablecoins are cryptocurrencies designed to track the value of a currency, commodity or other financial instrument, limiting price volatility.
Most of the USD1 in Dolomite's pool had been lent to borrowers, Bitquery said, leaving lenders unable to immediately withdraw most of their deposits. Funds would become available as borrowers repaid loans or new deposits entered the pool.
Bitquery said the pool's available USD1 fell from $39.2 million at 4:52 a.m. UTC on Nov. 28 to zero by 9:22 a.m. By 6:08 a.m. UTC on Nov. 30, it held just 22 cents. About $593,000 flowed into the pool between Sunday and Monday, and all of it was withdrawn.
Bitquery added that blockchain data could not determine whether USD1's reserves were sufficient, because those assets are held off-chain at banks and in a money market fund.
"KPMG's report for 31 October shows more assets than coins," Bitquery wrote. The firm added its on-chain analysis showed lenders could not withdraw USD1 already lent through Dolomite as of Nov. 29.
World Liberty said in a post on X that USD1 "remains fully backed 1:1 and redeemable for one U.S. dollar," adding that a temporary price dislocation on a secondary market does not affect its backing.
World Liberty Financial and Dolomite did not immediately respond to CNBC request for comments.
Debt restructuring
In a separate post on X, World Liberty said that it sold some treasury-held ether and mETH, a token representing staked ether, to repay debt. It said it closed one of three Dolomite lending positions, consolidated its WLFI collateral and lowered the liquidation price on its WLFI-backed position to about 0.63 cents per token.
Mastr, an anonymous independent on-chain researcher and founder of MASTRtrade, said another account in a wallet he attributes to World Liberty held USD1 as collateral for a USDC loan.
Based on Dolomite's price feed and the account's debt, he calculated that the collateral would have reached its liquidation threshold if USD1 fell to about 93 cents. The feed showed USD1 trading at roughly 94 cents at the time, about 1% above that threshold.
World Liberty said no WLFI was sold as part of the debt restructuring. A review of blockchain transactions by a crypto publication The Block showed the project sold ether and added WLFI collateral.
World Liberty added that the positions "do not put USD1's reserves at risk."
Bitquery said that in a Nov. 28 transaction, World Liberty netted about $60 million by offsetting a USD1 deposit in one Dolomite account against its own USD1 debt in another.
No tokens moved, and the pool had no USD1 cash immediately before or after the transaction, the firm said. Lenders without debt to offset still had to wait for borrower repayments or new deposits before they could withdraw.
Dolomite was co-founded by Corey Caplan, who is also listed as World Liberty's chief technology officer.
Unclear trigger
What triggered the initial selling remains unclear.
In another post on X, World Liberty said that Binance, the world's largest cryptocurrency exchange, automatically closed WLFI perpetual-futures positions on both the long and short sides during the sell-off.
"Our team is actively reviewing the market activity and execution data," Binance said Saturday on X, adding that user protection and market integrity were its "top priorities."
World Liberty noted that Binance independently manages its perpetual futures markets and auto-deleveraging mechanisms. Binance later told CNBC via email that it had "nothing to add" beyond its post on X.
Cryptocurrency exchange Gate said in a public notice that USD1 withdrawals on its platform were operating normally after the de-peg and that it would cover certain trading-related losses. That assurance applies only to Gate's exchange and not to withdrawals locked inside Dolomite.
"USD1 experienced a temporary de-peg, resulting in significant market volatility," said Gate in its statement, adding that uncertainty in the USD1 market had increased significantly.
Bitquery attributed two wallets holding 87% of the deposits in Dolomite's pool, or $91.9 million, to Gate, though the exchange has not confirmed whether it controls those addresses.
World Liberty, which operates the WLFI token and the USD1 stablecoin, is 38% owned by an entity affiliated with Trump and his family.
The selloff in WLFI came after a lawsuit filed in October alleged that Trump was "corruptly profiting from more than $2 billion in payments from a foreign government in direct violation of the constitution." World Liberty called the suit's claims meritless and said it complies with U.S. law.
The suit followed a separate lawsuit by Chinese billionaire and crypto investor Justin Sun, a former World Liberty advisor, who alleged that the company prevented him from selling his tokens after they became tradable.
The White House did not immediately respond to a request for comment.`,
    bodyJa: `Trump-backed cryptocurrency company World Liberty Financial's governance token, WLFI, plunged more than 50% over the weekend.
By Sunday, less than $10 was available to withdraw from Dolomite's USD1 lending pool, which held about $105 million in deposits, according to blockchain analytics firm Bitquery.
During the sell-off, the project's USD1 stablecoin briefly lost its $1 peg and fell to 94 cents before rebounding to about 99.8 cents, according to data from independent cryptocurrency data aggregator CoinGecko.
Stablecoins are cryptocurrencies designed to track the value of a currency, commodity or other financial instrument, limiting price volatility.
Most of the USD1 in Dolomite's pool had been lent to borrowers, Bitquery said, leaving lenders unable to immediately withdraw most of their deposits. Funds would become available as borrowers repaid loans or new deposits entered the pool.
Bitquery said the pool's available USD1 fell from $39.2 million at 4:52 a.m. UTC on Nov. 28 to zero by 9:22 a.m. By 6:08 a.m. UTC on Nov. 30, it held just 22 cents. About $593,000 flowed into the pool between Sunday and Monday, and all of it was withdrawn.
Bitquery added that blockchain data could not determine whether USD1's reserves were sufficient, because those assets are held off-chain at banks and in a money market fund.
"KPMG's report for 31 October shows more assets than coins," Bitquery wrote. The firm added its on-chain analysis showed lenders could not withdraw USD1 already lent through Dolomite as of Nov. 29.
World Liberty said in a post on X that USD1 "remains fully backed 1:1 and redeemable for one U.S. dollar," adding that a temporary price dislocation on a secondary market does not affect its backing.
World Liberty Financial and Dolomite did not immediately respond to CNBC request for comments.
Debt restructuring
In a separate post on X, World Liberty said that it sold some treasury-held ether and mETH, a token representing staked ether, to repay debt. It said it closed one of three Dolomite lending positions, consolidated its WLFI collateral and lowered the liquidation price on its WLFI-backed position to about 0.63 cents per token.
Mastr, an anonymous independent on-chain researcher and founder of MASTRtrade, said another account in a wallet he attributes to World Liberty held USD1 as collateral for a USDC loan.
Based on Dolomite's price feed and the account's debt, he calculated that the collateral would have reached its liquidation threshold if USD1 fell to about 93 cents. The feed showed USD1 trading at roughly 94 cents at the time, about 1% above that threshold.
World Liberty said no WLFI was sold as part of the debt restructuring. A review of blockchain transactions by a crypto publication The Block showed the project sold ether and added WLFI collateral.
World Liberty added that the positions "do not put USD1's reserves at risk."
Bitquery said that in a Nov. 28 transaction, World Liberty netted about $60 million by offsetting a USD1 deposit in one Dolomite account against its own USD1 debt in another.
No tokens moved, and the pool had no USD1 cash immediately before or after the transaction, the firm said. Lenders without debt to offset still had to wait for borrower repayments or new deposits before they could withdraw.
Dolomite was co-founded by Corey Caplan, who is also listed as World Liberty's chief technology officer.
Unclear trigger
What triggered the initial selling remains unclear.
In another post on X, World Liberty said that Binance, the world's largest cryptocurrency exchange, automatically closed WLFI perpetual-futures positions on both the long and short sides during the sell-off.
"Our team is actively reviewing the market activity and execution data," Binance said Saturday on X, adding that user protection and market integrity were its "top priorities."
World Liberty noted that Binance independently manages its perpetual futures markets and auto-deleveraging mechanisms. Binance later told CNBC via email that it had "nothing to add" beyond its post on X.
Cryptocurrency exchange Gate said in a public notice that USD1 withdrawals on its platform were operating normally after the de-peg and that it would cover certain trading-related losses. That assurance applies only to Gate's exchange and not to withdrawals locked inside Dolomite.
"USD1 experienced a temporary de-peg, resulting in significant market volatility," said Gate in its statement, adding that uncertainty in the USD1 market had increased significantly.
Bitquery attributed two wallets holding 87% of the deposits in Dolomite's pool, or $91.9 million, to Gate, though the exchange has not confirmed whether it controls those addresses.
World Liberty, which operates the WLFI token and the USD1 stablecoin, is 38% owned by an entity affiliated with Trump and his family.
The selloff in WLFI came after a lawsuit filed in October alleged that Trump was "corruptly profiting from more than $2 billion in payments from a foreign government in direct violation of the constitution." World Liberty called the suit's claims meritless and said it complies with U.S. law.
The suit followed a separate lawsuit by Chinese billionaire and crypto investor Justin Sun, a former World Liberty advisor, who alleged that the company prevented him from selling his tokens after they became tradable.
The White House did not immediately respond to a request for comment.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/30/world-liberty-crypto-pool-lender-withdrawal-crunch.html",
    publishedAt: "2026-11-30T07:27:33+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "chancellor-to-advise-households-to-fix-e-a4562e0d",
    title: "Chancellor to advise households to fix energy prices ahead of January increase",
    titleJa: "Chancellor to advise households to fix energy prices ahead of January increase",
    summaryJa: "John Healey's rare intervention comes ahead of a substantial increase in the price cap in January.",
    bodyOriginal: `Chancellor to advise households to fix energy prices ahead of January increase
- Published
The chancellor is expected for the first time to advise households to consider fixing their energy bills ahead of a substantial increase in the price cap in January.
Energy regulator Ofgem has said bills will rise by 26% in January after a surge in gas prices sparked by the Iran war. If that increase is sustained for a year, the annual energy bill for a typical household would rise from £1,723 to £2,166.
John Healey will write to millions of families in the coming weeks to suggest a fixed rate tariff could help with the cost.
The Conservatives have called for wind farm subsidies to be scrapped, and the axing of the carbon tax on fossil fuels to ease pressure on bills.
At the Budget last month, the chancellor reiterated that he would give "Britain some breathing space" on the cost of living, and from 4 January the government will pay millions of households £100 to help cover winter costs on top of an existing VAT cut on electricity.
But many people must have had a sharp intake of breath when they learned that the energy price cap would rise so steeply in January.
So Healey will suggest that the majority of consumers who are currently on a variable tariff should consider fixing their bills for a set period, usually a year or more.
He will write to households in council tax bands A to D who are eligible for a £100 payment in January to help with their bills.
Furthermore, he will urge them to pay their council tax by direct debit so that the £100 can be paid directly into their bank accounts.
A Treasury source told the BBC: "The chancellor is writing to those families getting the household energy payment in the coming weeks, making it clear the importance of fixed tariffs. Moving (to a fix) could help with energy costs facing families across the UK."
Ofgem's energy price cap, adjusted four times a year, aims to protect customers by limiting how much household energy prices can rise in one go.
Wholesale gas prices, paid by suppliers, were up 33% in the last three months, the period used to set the January to March cap. They have more than doubled since late 2025.
The head of the International Energy Agency (IEA) has warned "even higher" energy prices could be on the way if there is a "harsh winter" in Europe.
Speaking to the BBC's Sunday with Laura Kuenssberg, Fatih Birol said it was "impossible" to imagine the energy system returning to how it was before the Iran war.
He added that wholesale prices could go even higher if the conflict, which he called "the largest energy security threat in history", was not resolved.
Higher global prices feed through to UK domestic energy bills and affect the wider economy, through fuel prices and other rising costs.
"Oil prices, gas prices, natural gas prices, fertilisers, all of them increased substantially," Birol said.
"The vase is broken. Once it is broken, you cannot bring it back together," he added.
"In my view, most importantly, I don't see any credible pathway for the energy system, global energy system to go back where it was before the war."
Get in touch
Have you been affected by the issues in this story? Share your experience
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.
Related topics
- Published4 days ago
- Published4 days ago
- Published22 hours ago`,
    bodyJa: `Chancellor to advise households to fix energy prices ahead of January increase
- Published
The chancellor is expected for the first time to advise households to consider fixing their energy bills ahead of a substantial increase in the price cap in January.
Energy regulator Ofgem has said bills will rise by 26% in January after a surge in gas prices sparked by the Iran war. If that increase is sustained for a year, the annual energy bill for a typical household would rise from £1,723 to £2,166.
John Healey will write to millions of families in the coming weeks to suggest a fixed rate tariff could help with the cost.
The Conservatives have called for wind farm subsidies to be scrapped, and the axing of the carbon tax on fossil fuels to ease pressure on bills.
At the Budget last month, the chancellor reiterated that he would give "Britain some breathing space" on the cost of living, and from 4 January the government will pay millions of households £100 to help cover winter costs on top of an existing VAT cut on electricity.
But many people must have had a sharp intake of breath when they learned that the energy price cap would rise so steeply in January.
So Healey will suggest that the majority of consumers who are currently on a variable tariff should consider fixing their bills for a set period, usually a year or more.
He will write to households in council tax bands A to D who are eligible for a £100 payment in January to help with their bills.
Furthermore, he will urge them to pay their council tax by direct debit so that the £100 can be paid directly into their bank accounts.
A Treasury source told the BBC: "The chancellor is writing to those families getting the household energy payment in the coming weeks, making it clear the importance of fixed tariffs. Moving (to a fix) could help with energy costs facing families across the UK."
Ofgem's energy price cap, adjusted four times a year, aims to protect customers by limiting how much household energy prices can rise in one go.
Wholesale gas prices, paid by suppliers, were up 33% in the last three months, the period used to set the January to March cap. They have more than doubled since late 2025.
The head of the International Energy Agency (IEA) has warned "even higher" energy prices could be on the way if there is a "harsh winter" in Europe.
Speaking to the BBC's Sunday with Laura Kuenssberg, Fatih Birol said it was "impossible" to imagine the energy system returning to how it was before the Iran war.
He added that wholesale prices could go even higher if the conflict, which he called "the largest energy security threat in history", was not resolved.
Higher global prices feed through to UK domestic energy bills and affect the wider economy, through fuel prices and other rising costs.
"Oil prices, gas prices, natural gas prices, fertilisers, all of them increased substantially," Birol said.
"The vase is broken. Once it is broken, you cannot bring it back together," he added.
"In my view, most importantly, I don't see any credible pathway for the energy system, global energy system to go back where it was before the war."
Get in touch
Have you been affected by the issues in this story? Share your experience
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.
Related topics
- Published4 days ago
- Published4 days ago
- Published22 hours ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm4gnp924ed8o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-30T07:22:31+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8c9e/live/cd15f170-ec67-11f1-a094-5fdc692f3e33.jpg",
    readTime: 8,
  },
  {
    id: "my-blood-was-boiling-ai-photos-of-broke-afedbd2b",
    title: "'My blood was boiling' - AI photos of broken items used in refund claims against small businesses",
    titleJa: "'My blood was boiling' - AI photos of broken items used in refund claims against small businesses",
    summaryJa: "It can be difficult for businesses to call out suspected use of AI in refund claims, experts say.",
    bodyOriginal: `'My blood was boiling' - AI photos of broken items used in refund claims against small businesses
- Published
A small business owner says her "blood was boiling" after she received suspected AI images of her handmade mugs broken as part of a refund request.
Mollie Warrington, who founded Naetive Studio, said it was particularly disheartening when margins were so tight.
"From now on, we're double checking all of our images," she said.
An expert said it was easy for people to try using AI for bogus refund claims, and that it can be hard for businesses to call them out.
'It shocked all of us'
The small team at Naetive specialise in customised handmade ceramics, with mugs taking up to eight weeks to make.
Mollie, who started the business in 2022 having previously studied interior design in Cardiff, said as a result they know exactly what the product looks like - broken or not.
She said the fragments in the image sent as part of the refund claim "didn't even add up to make a mug".
"To a normal person who just wants to kind of get a refund for free, they think that looks like a perfectly good image to send", she added.
Mollie, 32, said her company asked the customer to provide more images, but has not heard back, and she posted on social media to raise awareness.
"The team are putting it through me and AI just to double check, because we know how quickly it can escalate to like a really good image," she said.
Mollie said the financial impact of fake refunds could be massive for small businesses.
"It's super expensive, especially in like the world of handmade ceramics," she said.
"So much already goes wrong behind the scenes, like cracks happen in the kiln, glaze imperfections, so we're already sometimes at our loss, making those mugs," she said.
The insurer Admiral said altered images or fabricated documents are being submitted on a regular basis.
"While a lot of these images are amateurish, claims handlers at Admiral say AI is increasingly being used to exaggerate insurance claims," a spokesperson said.
One example supplied by Admiral, shown in the image above, included a claim for damage to designer shoes from a neighbour doing renovation upstairs and cement coming through the ceiling.
The company said suspicions were raised when the customer attempted to "alleviate the concern with another image... the metadata showed it was a photoshopped image".
'Easy to attempt' refunds with doctored images
Hannah Marriott at Cardiff Business School said AI could actually be a tool to help small businesses identify potential fakes.
She said: "You could probably put that image into AI itself and say, 'do you think this is AI generated?'
"But, again, like with the creation of the false image in the first place can have its flaws, the detection can also have its flaws."
The lecturer in marketing and strategy, who has published papers on AI, said it can be so simple for "opportunists" to create fake images.
"Ultimately, it is easy. If they do it successfully is another matter, but it's easy to attempt it," she said.
Marriott said it could be tricky for businesses to call out this behaviour without damaging their reputation or alienating potential customers, but going back to basics such as insisting on physically returning the item could be one way of resolving the issue.
"I've been in the AI game for a good few years now, and I've always said AI is not the problem, it's how we're using it is the problem and you cannot control or predict for how people are using these technologies," she said.
Ashlie Bolton, head of fraud risk at Starling Bank, said retailers must remain vigilant, especially if they have refund without return policies.
"They only need to succeed occasionally to make a profit... granting refunds without checking only encourages criminals to target other businesses," she added.
It recommends looking at the metadata of any photographs and reporting potential scams as early as possible, before other businesses are targeted.
"Fraudsters are now using AI to create fake images that look convincing, and small business owners who are short on time can struggle to spot them," Bolton said.
Joshua Miles, head of the Federation of Small Businesses (FSB) in Wales said nine in 10 small firms are worried about AI, according to research.
He said: "Owners and staff must be supported to spot convincing AI-generated evidence, particularly when fraudulent refunds can hit already tight margins."
A Welsh government spokesperson said the Business Wales website had support and information to help businesses understand the benefits of AI tools and how to use them safely.
"The team also offers a series of webinars, workshops, conferences and networking opportunities to help Welsh businesses understand AI and encourage ideas and ambition", they added.
Get in touch
Have you been affected by the issues in this story? Share your experience
More top stories
- Published1 hour ago
- Published2 days ago`,
    bodyJa: `'My blood was boiling' - AI photos of broken items used in refund claims against small businesses
- Published
A small business owner says her "blood was boiling" after she received suspected AI images of her handmade mugs broken as part of a refund request.
Mollie Warrington, who founded Naetive Studio, said it was particularly disheartening when margins were so tight.
"From now on, we're double checking all of our images," she said.
An expert said it was easy for people to try using AI for bogus refund claims, and that it can be hard for businesses to call them out.
'It shocked all of us'
The small team at Naetive specialise in customised handmade ceramics, with mugs taking up to eight weeks to make.
Mollie, who started the business in 2022 having previously studied interior design in Cardiff, said as a result they know exactly what the product looks like - broken or not.
She said the fragments in the image sent as part of the refund claim "didn't even add up to make a mug".
"To a normal person who just wants to kind of get a refund for free, they think that looks like a perfectly good image to send", she added.
Mollie, 32, said her company asked the customer to provide more images, but has not heard back, and she posted on social media to raise awareness.
"The team are putting it through me and AI just to double check, because we know how quickly it can escalate to like a really good image," she said.
Mollie said the financial impact of fake refunds could be massive for small businesses.
"It's super expensive, especially in like the world of handmade ceramics," she said.
"So much already goes wrong behind the scenes, like cracks happen in the kiln, glaze imperfections, so we're already sometimes at our loss, making those mugs," she said.
The insurer Admiral said altered images or fabricated documents are being submitted on a regular basis.
"While a lot of these images are amateurish, claims handlers at Admiral say AI is increasingly being used to exaggerate insurance claims," a spokesperson said.
One example supplied by Admiral, shown in the image above, included a claim for damage to designer shoes from a neighbour doing renovation upstairs and cement coming through the ceiling.
The company said suspicions were raised when the customer attempted to "alleviate the concern with another image... the metadata showed it was a photoshopped image".
'Easy to attempt' refunds with doctored images
Hannah Marriott at Cardiff Business School said AI could actually be a tool to help small businesses identify potential fakes.
She said: "You could probably put that image into AI itself and say, 'do you think this is AI generated?'
"But, again, like with the creation of the false image in the first place can have its flaws, the detection can also have its flaws."
The lecturer in marketing and strategy, who has published papers on AI, said it can be so simple for "opportunists" to create fake images.
"Ultimately, it is easy. If they do it successfully is another matter, but it's easy to attempt it," she said.
Marriott said it could be tricky for businesses to call out this behaviour without damaging their reputation or alienating potential customers, but going back to basics such as insisting on physically returning the item could be one way of resolving the issue.
"I've been in the AI game for a good few years now, and I've always said AI is not the problem, it's how we're using it is the problem and you cannot control or predict for how people are using these technologies," she said.
Ashlie Bolton, head of fraud risk at Starling Bank, said retailers must remain vigilant, especially if they have refund without return policies.
"They only need to succeed occasionally to make a profit... granting refunds without checking only encourages criminals to target other businesses," she added.
It recommends looking at the metadata of any photographs and reporting potential scams as early as possible, before other businesses are targeted.
"Fraudsters are now using AI to create fake images that look convincing, and small business owners who are short on time can struggle to spot them," Bolton said.
Joshua Miles, head of the Federation of Small Businesses (FSB) in Wales said nine in 10 small firms are worried about AI, according to research.
He said: "Owners and staff must be supported to spot convincing AI-generated evidence, particularly when fraudulent refunds can hit already tight margins."
A Welsh government spokesperson said the Business Wales website had support and information to help businesses understand the benefits of AI tools and how to use them safely.
"The team also offers a series of webinars, workshops, conferences and networking opportunities to help Welsh businesses understand AI and encourage ideas and ambition", they added.
Get in touch
Have you been affected by the issues in this story? Share your experience
More top stories
- Published1 hour ago
- Published2 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm9d75xx5x33o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-30T06:07:45+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/dbb6/live/95109980-ec83-11f1-b797-d5150bd7b577.jpg",
    readTime: 10,
  },
  {
    id: "three-questions-facing-nvidia-s-jensen-h-46b55ef9",
    title: "Three questions facing Nvidia's Jensen Huang as he appears before Congress",
    titleJa: "Three questions facing Nvidia's Jensen Huang as he appears before Congress",
    summaryJa: "The reinstated boss of the AI chipmaking company will be grilled by US lawmakers behind closed doors.",
    bodyOriginal: `Three questions facing Nvidia's Jensen Huang as he appears before Congress
- Published
Jensen Huang was reinstated to the top job at Nvidia just 11 days after resigning in disgrace, but the saga is far from over for the boss of one of the world's most valuable companies.
On Tuesday, Huang will appear before US Congress to answer questions related to a string of events that moved global markets and raised serious concerns about national security.
Huang is the subject of multiple investigations stemming from revelations of extramarital affairs, including one with an alleged Chinese spy, and the so-called "Taylor Swift of tech" faces a grilling by the US lawmakers.
The hearing is behind closed doors, but it is still a dressing down for a man seen as beyond criticism only a matter of weeks ago.
Sitting at the heart of the scandal, Huang knows more than anyone. So what questions is he expected to face?
1. Did Huang threaten national security?
Top of the list for US lawmakers will be national security concerns stemming from Huang's relationship with Alice Huang (no relation), who is alleged to have been a spy for China. China has denied any espionage claims.
Alice Huang is the former boss of Singapore-based company Megaspeed, which is a corporate customer of Nvidia, the world's largest AI microchip maker.
US lawmakers will likely take a microscope to the relationship, pressing Huang on when it started, how long it lasted, what the two talked about and other deeply private questions.
The central concern is that Megaspeed, the biggest buyer of Nvidia chips in South East Asia, could have funnelled advanced chips to China, circumventing export restrictions.
The US government has restricted exports of its most advanced microchips to Beijing since 2022 due to fears they could aid China's military and technological capabilities.
Was Huang, who himself has argued in the past that such restrictions are counterproductive, aware of this backdoor smuggling risk?
If so, what steps did he take to prevent exports of the high-powered chips? Did Huang put his company's interests before his country's?
The affair also raises questions due to Huang's close relationship with US President Donald Trump.
Huang has said previously he is committed to "protecting Nvidia and supporting America's national security" and Nvidia's board has said there is no evidence national security had been put at risk.
Trump has also said Huang did not put national security at risk.
But there are three investigations - one by by Nvidia, one by US officials into Megaspeed and one into Huang by the FBI - still ongoing.
2. Does Nvidia need to change?
As well as an affair with an alleged spy, Huang had a second affair with a long-time Nvidia executive, Kimberly Powell, who reported directly to him.
Some suggested this affair was the final straw that forced his resignation on 12 November, but his reinstatement followed assurances to the board over national security, which suggests that was not the case.
Huang apologised to Nvidia employees the day after returning to the company, saying he made "terrible mistakes" and was engaging in therapy for 90 minutes per day.
But what are the terrible mistakes in his eyes? Did Huang think it was appropriate to have a relationship with a colleague who reported to him? What does his return mean for the future of Powell, who, according to her LinkedIn profile, remains at the company?
Martha Lane Fox, who founded Lastminute.com and has criticised Huang's return, has questioned whether women working in such companies could trust that promotions were based on merit.
"Think of the licence this gives for all kinds of behaviour," she said.
Nvidia has not responded to request for comment.
3. Can Nvidia survive without Huang?
Nvidia's decision to reinstate its co-founder after initially saying it had no plans to do so suggests that the board believe that Huang is irreplaceable.
Why might that be? The absence of an obvious successor was a major talking point during Huang's brief absence.
Congress may ask whether Huang will look to change that going forward, though it doesn't seem to be likely anytime soon, based on what Huang has said since returning.
Huang reportedly told staff he does not like traditional succession planning. Bloomberg reported the that he doesn't want executives jockeying for the top job.
While building Nvidia into the powerhouse it is today, steering it through crises and pivoting the company to AI chip manufacturing, Huang engineered the company's structure with him as the nucleus, with up to 200 people directly reporting to him.
Huang may well be asked who holds him to account? On paper it is the job of the board, but its decision, and apparent influence from President Trump, has prompted scrutiny.
There has been little disclosed in terms of disciplinary action for Huang's errors of judgement. The statement from the board revealing his reappointment only mentioned that national security concerns had been allayed - nothing on the other revelations.
Harvey Jones, chair of the board, said Huang's return was in the "best interests" of stockholders, employees and customers.
Does that mean that the U-turn was just about money? If that's the case, surely a company as big as Nvidia needs to think about succession planning if Huang were to leave in the future.`,
    bodyJa: `Three questions facing Nvidia's Jensen Huang as he appears before Congress
- Published
Jensen Huang was reinstated to the top job at Nvidia just 11 days after resigning in disgrace, but the saga is far from over for the boss of one of the world's most valuable companies.
On Tuesday, Huang will appear before US Congress to answer questions related to a string of events that moved global markets and raised serious concerns about national security.
Huang is the subject of multiple investigations stemming from revelations of extramarital affairs, including one with an alleged Chinese spy, and the so-called "Taylor Swift of tech" faces a grilling by the US lawmakers.
The hearing is behind closed doors, but it is still a dressing down for a man seen as beyond criticism only a matter of weeks ago.
Sitting at the heart of the scandal, Huang knows more than anyone. So what questions is he expected to face?
1. Did Huang threaten national security?
Top of the list for US lawmakers will be national security concerns stemming from Huang's relationship with Alice Huang (no relation), who is alleged to have been a spy for China. China has denied any espionage claims.
Alice Huang is the former boss of Singapore-based company Megaspeed, which is a corporate customer of Nvidia, the world's largest AI microchip maker.
US lawmakers will likely take a microscope to the relationship, pressing Huang on when it started, how long it lasted, what the two talked about and other deeply private questions.
The central concern is that Megaspeed, the biggest buyer of Nvidia chips in South East Asia, could have funnelled advanced chips to China, circumventing export restrictions.
The US government has restricted exports of its most advanced microchips to Beijing since 2022 due to fears they could aid China's military and technological capabilities.
Was Huang, who himself has argued in the past that such restrictions are counterproductive, aware of this backdoor smuggling risk?
If so, what steps did he take to prevent exports of the high-powered chips? Did Huang put his company's interests before his country's?
The affair also raises questions due to Huang's close relationship with US President Donald Trump.
Huang has said previously he is committed to "protecting Nvidia and supporting America's national security" and Nvidia's board has said there is no evidence national security had been put at risk.
Trump has also said Huang did not put national security at risk.
But there are three investigations - one by by Nvidia, one by US officials into Megaspeed and one into Huang by the FBI - still ongoing.
2. Does Nvidia need to change?
As well as an affair with an alleged spy, Huang had a second affair with a long-time Nvidia executive, Kimberly Powell, who reported directly to him.
Some suggested this affair was the final straw that forced his resignation on 12 November, but his reinstatement followed assurances to the board over national security, which suggests that was not the case.
Huang apologised to Nvidia employees the day after returning to the company, saying he made "terrible mistakes" and was engaging in therapy for 90 minutes per day.
But what are the terrible mistakes in his eyes? Did Huang think it was appropriate to have a relationship with a colleague who reported to him? What does his return mean for the future of Powell, who, according to her LinkedIn profile, remains at the company?
Martha Lane Fox, who founded Lastminute.com and has criticised Huang's return, has questioned whether women working in such companies could trust that promotions were based on merit.
"Think of the licence this gives for all kinds of behaviour," she said.
Nvidia has not responded to request for comment.
3. Can Nvidia survive without Huang?
Nvidia's decision to reinstate its co-founder after initially saying it had no plans to do so suggests that the board believe that Huang is irreplaceable.
Why might that be? The absence of an obvious successor was a major talking point during Huang's brief absence.
Congress may ask whether Huang will look to change that going forward, though it doesn't seem to be likely anytime soon, based on what Huang has said since returning.
Huang reportedly told staff he does not like traditional succession planning. Bloomberg reported the that he doesn't want executives jockeying for the top job.
While building Nvidia into the powerhouse it is today, steering it through crises and pivoting the company to AI chip manufacturing, Huang engineered the company's structure with him as the nucleus, with up to 200 people directly reporting to him.
Huang may well be asked who holds him to account? On paper it is the job of the board, but its decision, and apparent influence from President Trump, has prompted scrutiny.
There has been little disclosed in terms of disciplinary action for Huang's errors of judgement. The statement from the board revealing his reappointment only mentioned that national security concerns had been allayed - nothing on the other revelations.
Harvey Jones, chair of the board, said Huang's return was in the "best interests" of stockholders, employees and customers.
Does that mean that the U-turn was just about money? If that's the case, surely a company as big as Nvidia needs to think about succession planning if Huang were to leave in the future.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6174w90yr4eo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-30T06:02:15+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1bac/live/df97e5f0-ea60-11f1-ad88-915444d789fa.jpg",
    readTime: 10,
  },
  {
    id: "third-tanker-hits-naval-mine-in-strait-o-53d5eec7",
    title: "Third tanker hits naval mine in Strait of Hormuz, IRGC claims",
    titleJa: "Third tanker hits naval mine in Strait of Hormuz, IRGC claims",
    summaryJa: "Iran's Revolutionary Guard said a third tanker struck a naval mine in the Strait of Hormuz, as shipping traffic remained below prewar levels.",
    bodyOriginal: `A third tanker has exploded after striking a naval mine in the Strait of Hormuz, Iran's Revolutionary Guard Corps said early Monday.
The incident happened off the coast of Ghanam Island and came after the IRGC said last week that two "violating supertankers" had hit mines in the Strait.
In a statement carried by Iran's semi-official Tasnim news agency, the IRGC said, "Despite the knowledge that the fake southern route through the Strait of Hormuz was unsafe and illegal, and relying on the untrue claims and promises of American officials, the vessel was secretly passing through the waters adjacent to the southern coast of the Strait of Hormuz... when it hit a naval mine."
The "southern route" refers to a route through the Strait of Hormuz that runs close to Omani territorial waters and is overseen by the U.S. Navy.
In June, President Donald Trump said that the "southern route" was "totally safe, secure, and pristine."
"The tanker was abandoned in the southern waters of the Strait of Hormuz after an explosion and severe fire," the IRGC added.
On Sunday stateside, U.S. Central Command said in a release that it struck an Iranian unmanned surface vessel attempting to lay sea mines in the Strait, adding that "primary transit routes through the Strait of Hormuz remain clear of sea mines."
Early Monday, the Joint Maritime Information Center, a multinational maritime hub to assess and verify threat intelligence and shipping risk assessments in the Middle Eastern waters, also said that as of Nov. 29, a total of 203 maritime security incidents had occurred across the Middle East since March 1.
While traffic through the Strait of Hormuz has recovered from the near-total freeze in the early months of the war, shipping through the critical waterway remains below prewar levels.
JMIC said there were 109 crossings of the Strait in the past 72 hours, compared with a historical average of about 138 per day in 2025.
Tensions in the Strait also come as The Washington Post reported that Iranian forces used SpaceX's satellite internet service to attack the U.S. military, a claim both SpaceX and the Pentagon have denied.
Houthi attacks continue
Saudi Arabia continued to report further attacks on its territory by the Iranian-backed Houthi rebel group, with the Saudi-led coalition in Yemen claiming it downed three cruise missiles and one drone launched towards the kingdom's western region.
The attacks came after Houthi strikes last week injured 11 people and damaged the headquarters of the Public Investment Fund, Saudi Arabia's sovereign wealth fund.
Saudi Arabia leads an international coalition seeking to restore Yemen's internationally recognized government, which was forced to flee the capital in 2015 after the Houthis seized control.`,
    bodyJa: `A third tanker has exploded after striking a naval mine in the Strait of Hormuz, Iran's Revolutionary Guard Corps said early Monday.
The incident happened off the coast of Ghanam Island and came after the IRGC said last week that two "violating supertankers" had hit mines in the Strait.
In a statement carried by Iran's semi-official Tasnim news agency, the IRGC said, "Despite the knowledge that the fake southern route through the Strait of Hormuz was unsafe and illegal, and relying on the untrue claims and promises of American officials, the vessel was secretly passing through the waters adjacent to the southern coast of the Strait of Hormuz... when it hit a naval mine."
The "southern route" refers to a route through the Strait of Hormuz that runs close to Omani territorial waters and is overseen by the U.S. Navy.
In June, President Donald Trump said that the "southern route" was "totally safe, secure, and pristine."
"The tanker was abandoned in the southern waters of the Strait of Hormuz after an explosion and severe fire," the IRGC added.
On Sunday stateside, U.S. Central Command said in a release that it struck an Iranian unmanned surface vessel attempting to lay sea mines in the Strait, adding that "primary transit routes through the Strait of Hormuz remain clear of sea mines."
Early Monday, the Joint Maritime Information Center, a multinational maritime hub to assess and verify threat intelligence and shipping risk assessments in the Middle Eastern waters, also said that as of Nov. 29, a total of 203 maritime security incidents had occurred across the Middle East since March 1.
While traffic through the Strait of Hormuz has recovered from the near-total freeze in the early months of the war, shipping through the critical waterway remains below prewar levels.
JMIC said there were 109 crossings of the Strait in the past 72 hours, compared with a historical average of about 138 per day in 2025.
Tensions in the Strait also come as The Washington Post reported that Iranian forces used SpaceX's satellite internet service to attack the U.S. military, a claim both SpaceX and the Pentagon have denied.
Houthi attacks continue
Saudi Arabia continued to report further attacks on its territory by the Iranian-backed Houthi rebel group, with the Saudi-led coalition in Yemen claiming it downed three cruise missiles and one drone launched towards the kingdom's western region.
The attacks came after Houthi strikes last week injured 11 people and damaged the headquarters of the Public Investment Fund, Saudi Arabia's sovereign wealth fund.
Saudi Arabia leads an international coalition seeking to restore Yemen's internationally recognized government, which was forced to flee the capital in 2015 after the Houthis seized control.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/30/us-iran-war-trump-hormuz-tanker-mine-irgc.html",
    publishedAt: "2026-11-30T02:34:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "graduates-from-poor-backgrounds-earn-tho-bf070210",
    title: "Graduates from poor backgrounds earn thousands less over their careers, think tank says",
    titleJa: "Graduates from poor backgrounds earn thousands less over their careers, think tank says",
    summaryJa: "Less privileged graduates face a 13% pay penalty ten years after leaving university, the Resolution Foundation has found.",
    bodyOriginal: `Graduates from poor backgrounds earn thousands less over their careers, think tank says
- Published
People from poorer backgrounds earn around £6,000-a-year less than their more privileged peers a decade after graduating even when they have identical degrees, a new study has found.
Graduates from the least advantaged fifth of backgrounds earn 13% less than those in the most advantaged fifth, which is as large a divide as the UK hourly gender pay gap, research from the Resolution Foundation shows.
The gap starts small but then widens in the decade post-graduation, the researchers from the think tank found.
"Social and cultural capital" as well as "outright class discrimination" probably played a role in this "privilege premium", it also said.
"Getting a degree still pays off for students from poorer backgrounds, but it still doesn't put them on an equal footing with their better-off classmates," said Julia Diniz, an economist at the Resolution Foundation.
Even with idenitical degrees, the gap only widens as their careers progress, Diniz said, "even for graduates of our most selective universities and high-paying services industries".
The think tank said graduates from less privileged socio-economic backgrounds could be drifting into lower-paying industries, regions or firms. But even when they focused on graduates employed by the same firm in the same place, there was still a 6% difference in earnings.
The discrepencies could also be down to a better understanding of the "unwritten rules" such as how to speak and dress at work, they said.
The Resolution Foundation said the class pay gap was starkest in high-paying professions such as law, finance and professional services and more marked for graduates of the most prestigious universities.
But in maths and science subjects, known as STEM, the difference was smaller.
The research is based on data for more than 400,000 graduates who earned their degrees between 2010 and 2013.
It contrasts outcomes for the most privileged fifth with the least privileged fifth of graduates, taking into account whether they attended private or state school, eligibility for free school meals, parental occupation and education, and levels of neighbourhood deprivation.
Four years after graduation, those from disadvantaged backgrounds earned 6% less. After 10 years the difference was 13%, putting it on a par with the gender pay gap.
"Getting a foot in the door is one thing, but also once you're in those jobs, getting on," said Joe Duquenoy-Taylor, head of students at The 93% Club, a social mobility charity.
"If you have family networks, or you have networks from your schooling or your background, often those are the reasons that people are able to climb the ladder faster than their peers," he said.
Organisations should be expected to gather data on socioeconomic backgrounds of staff, he added, to monitor the scale of the problem.
Jon Datta, from the social mobility charity and think tank The Sutton Trust, said employers should not expect everyone to arrive with the same contacts or familiarity with professional life and should be aware of obstacles such as accent bias within the workplace.
"University cannot remove every barrier people face," he said.
"For example someone who needs an income immediately may have to take the first available job, whereas someone whose family can cover their rent has more room to search, to relocate perhaps, or to take a placement that may or may not be paid," he said. "Those differences can actually affect careers."
The Resolution Foundation is backing calls for socio-economic background to be added to the reporting requirements that firms have to fulfill about their workforce, alongside the current gender, ethnicity and disability data.
In September the government scrapped the Social Mobility Commission, an arms-length body, and launched a new "class unit" within the government's Office for Equality and Opportunity, saying it was time to end "squeamishness" around discussing class.
Earlier this month the prime minister, Andy Burnham, said businesses should publish salaries in job advertisments now, ahead of a new law that will make it compulsory.
More transparency around pay makes it easier to see if you are being underpaid compared to colleagues. Currently only around half of job ads contain salary information.`,
    bodyJa: `Graduates from poor backgrounds earn thousands less over their careers, think tank says
- Published
People from poorer backgrounds earn around £6,000-a-year less than their more privileged peers a decade after graduating even when they have identical degrees, a new study has found.
Graduates from the least advantaged fifth of backgrounds earn 13% less than those in the most advantaged fifth, which is as large a divide as the UK hourly gender pay gap, research from the Resolution Foundation shows.
The gap starts small but then widens in the decade post-graduation, the researchers from the think tank found.
"Social and cultural capital" as well as "outright class discrimination" probably played a role in this "privilege premium", it also said.
"Getting a degree still pays off for students from poorer backgrounds, but it still doesn't put them on an equal footing with their better-off classmates," said Julia Diniz, an economist at the Resolution Foundation.
Even with idenitical degrees, the gap only widens as their careers progress, Diniz said, "even for graduates of our most selective universities and high-paying services industries".
The think tank said graduates from less privileged socio-economic backgrounds could be drifting into lower-paying industries, regions or firms. But even when they focused on graduates employed by the same firm in the same place, there was still a 6% difference in earnings.
The discrepencies could also be down to a better understanding of the "unwritten rules" such as how to speak and dress at work, they said.
The Resolution Foundation said the class pay gap was starkest in high-paying professions such as law, finance and professional services and more marked for graduates of the most prestigious universities.
But in maths and science subjects, known as STEM, the difference was smaller.
The research is based on data for more than 400,000 graduates who earned their degrees between 2010 and 2013.
It contrasts outcomes for the most privileged fifth with the least privileged fifth of graduates, taking into account whether they attended private or state school, eligibility for free school meals, parental occupation and education, and levels of neighbourhood deprivation.
Four years after graduation, those from disadvantaged backgrounds earned 6% less. After 10 years the difference was 13%, putting it on a par with the gender pay gap.
"Getting a foot in the door is one thing, but also once you're in those jobs, getting on," said Joe Duquenoy-Taylor, head of students at The 93% Club, a social mobility charity.
"If you have family networks, or you have networks from your schooling or your background, often those are the reasons that people are able to climb the ladder faster than their peers," he said.
Organisations should be expected to gather data on socioeconomic backgrounds of staff, he added, to monitor the scale of the problem.
Jon Datta, from the social mobility charity and think tank The Sutton Trust, said employers should not expect everyone to arrive with the same contacts or familiarity with professional life and should be aware of obstacles such as accent bias within the workplace.
"University cannot remove every barrier people face," he said.
"For example someone who needs an income immediately may have to take the first available job, whereas someone whose family can cover their rent has more room to search, to relocate perhaps, or to take a placement that may or may not be paid," he said. "Those differences can actually affect careers."
The Resolution Foundation is backing calls for socio-economic background to be added to the reporting requirements that firms have to fulfill about their workforce, alongside the current gender, ethnicity and disability data.
In September the government scrapped the Social Mobility Commission, an arms-length body, and launched a new "class unit" within the government's Office for Equality and Opportunity, saying it was time to end "squeamishness" around discussing class.
Earlier this month the prime minister, Andy Burnham, said businesses should publish salaries in job advertisments now, ahead of a new law that will make it compulsory.
More transparency around pay makes it easier to see if you are being underpaid compared to colleagues. Currently only around half of job ads contain salary information.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crgqx4dl0xqvo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-30T00:02:13+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/0fb1/live/85706b60-ec1d-11f1-b11d-3991e70125bb.jpg",
    readTime: 10,
  },
  {
    id: "what-s-a-tax-code-and-why-you-should-che-fb1f9ba0",
    title: "What's a tax code? And why you should check yours",
    titleJa: "What's a tax code? And why you should check yours",
    summaryJa: "Millions of people will receive their tax code digitally rather than through the post from February.",
    bodyOriginal: `What's a tax code? And why you should check yours
- Published
Millions of people will receive their tax code online rather than through the post from February - but do you actually know how it works?
Your tax code, or PAYE code, tells your employer or pension provider how much income tax to deduct from your income.
You can find it on your payslip, but it is also sent out annually. It takes account of various allowances you may receive or any charges you need to pay via the tax system.
But, if it is wrong, you could end up paying too much or too little tax to HM Revenue and Customs (HMRC) so experts say it is important to check you have the right code and challenge any mistakes.
What is changing?
About 17.5 million people were sent tax code details ahead of the latest tax year starting in April, according to HMRC.
About a third of those were sent digitally, often to those with an online personal tax account, but the remaining 11.5 million were sent in the post.
HMRC says that is unnecessarily expensive, so 3.5 million people will no longer automatically receive an annual paper notice from February next year. It will be available digitally instead.
This affects people who are already using HMRC's personal tax account or app who have not gone paperless. They are being urged to check their email details are up-to-date.
What does the tax code look like?
The tax code is a mix of numbers and letters. At present, 1257L is the code used for most people who have one job or pension.
Most receive a personal allowance, which is the amount of income you receive before paying income tax. This is currently £12,570 a year.
This is the basis of the tax code. HMRC drops the zero, and adds an L to show you're entitled to the standard personal allowance.
If you're a taxpayer in Scotland, then the code starts with the letter S and, in Wales, it starts with the letter C.
As various allowances and deductions are accounted for, so the numbers and letters change.
It reduces the number (indicating the amount of income you won't pay income tax on) if there is income you haven't paid tax on or, for example, if you need to pay tax on savings interest, external or repay child benefit, external because you or a partner earn over a certain threshold.
It could also change owing to the impact of company benefits.
If you are in self assessment, you can sometimes pay your self-assessment bill through your tax code.
The letters on the code are less relevant to individuals, but indicate to your employer or pension provider what situation you are in. There is a list provided by the government showing what each mean, external.
How can you check - and challenge - your code?
If your circumstances change, then your tax code may change. The most common reasons are a change of job or getting an additional job.
Sometimes employers temporarily use an emergency tax code if they do not know your previous income.
There is an HMRC tool that allows you to check, external your tax code.
If you think your tax code is wrong or if it hasn't changed but should have, you should report a change in income to HMRC, external.
If you've started a new job, you should wait 35 days for HMRC to get your new income details before contacting them.
As always, you should be alert to fraudsters trying to exploit any confusion, so use official channels and do not click on links in unsolicited emails.
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.
- Published19 October
- Published7 September`,
    bodyJa: `What's a tax code? And why you should check yours
- Published
Millions of people will receive their tax code online rather than through the post from February - but do you actually know how it works?
Your tax code, or PAYE code, tells your employer or pension provider how much income tax to deduct from your income.
You can find it on your payslip, but it is also sent out annually. It takes account of various allowances you may receive or any charges you need to pay via the tax system.
But, if it is wrong, you could end up paying too much or too little tax to HM Revenue and Customs (HMRC) so experts say it is important to check you have the right code and challenge any mistakes.
What is changing?
About 17.5 million people were sent tax code details ahead of the latest tax year starting in April, according to HMRC.
About a third of those were sent digitally, often to those with an online personal tax account, but the remaining 11.5 million were sent in the post.
HMRC says that is unnecessarily expensive, so 3.5 million people will no longer automatically receive an annual paper notice from February next year. It will be available digitally instead.
This affects people who are already using HMRC's personal tax account or app who have not gone paperless. They are being urged to check their email details are up-to-date.
What does the tax code look like?
The tax code is a mix of numbers and letters. At present, 1257L is the code used for most people who have one job or pension.
Most receive a personal allowance, which is the amount of income you receive before paying income tax. This is currently £12,570 a year.
This is the basis of the tax code. HMRC drops the zero, and adds an L to show you're entitled to the standard personal allowance.
If you're a taxpayer in Scotland, then the code starts with the letter S and, in Wales, it starts with the letter C.
As various allowances and deductions are accounted for, so the numbers and letters change.
It reduces the number (indicating the amount of income you won't pay income tax on) if there is income you haven't paid tax on or, for example, if you need to pay tax on savings interest, external or repay child benefit, external because you or a partner earn over a certain threshold.
It could also change owing to the impact of company benefits.
If you are in self assessment, you can sometimes pay your self-assessment bill through your tax code.
The letters on the code are less relevant to individuals, but indicate to your employer or pension provider what situation you are in. There is a list provided by the government showing what each mean, external.
How can you check - and challenge - your code?
If your circumstances change, then your tax code may change. The most common reasons are a change of job or getting an additional job.
Sometimes employers temporarily use an emergency tax code if they do not know your previous income.
There is an HMRC tool that allows you to check, external your tax code.
If you think your tax code is wrong or if it hasn't changed but should have, you should report a change in income to HMRC, external.
If you've started a new job, you should wait 35 days for HMRC to get your new income details before contacting them.
As always, you should be alert to fraudsters trying to exploit any confusion, so use official channels and do not click on links in unsolicited emails.
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.
- Published19 October
- Published7 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cjy5xpn0n9pko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-30T00:01:31+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a274/live/2ad6c660-ea5e-11f1-89b9-f318b11567ea.jpg",
    readTime: 9,
  },
  {
    id: "musk-s-spacex-denies-post-report-iran-us-161a10f3",
    title: "Musk's SpaceX denies Post report Iran used Starlink against U.S. forces, demands retraction",
    titleJa: "Musk's SpaceX denies Post report Iran used Starlink against U.S. forces, demands retraction",
    summaryJa: "Elon Musk's SpaceX is demanding a Washington Post retraction over Iran's alleged use of Starlink against U.S. forces as scrutiny of its contracts mounts.",
    bodyOriginal: `Elon Musk's SpaceX on Sunday denied a Washington Post report that said Iranian forces used the company's Starlink satellite internet service to attack the U.S. military, demanding a retraction and apology from the newspaper.
"We have no evidence either internally or from the Pentagon that Starlink was used by Iranian forces. Because it never happened," SpaceX said in a statement on X, calling the report "patently false."
The Pentagon also disputed elements of the Post report, which comes as congressional Democrats prepare to intensify scrutiny of Musk's businesses when they take control of Congress in January.
The Post reported Saturday, citing four people familiar with the operations, that Iran exploited Starlink to support its military campaign against U.S. forces. Musk learned of the unauthorized use in March, the newspaper reported.
A classified U.S. Central Command report provided to Defense Secretary Pete Hegseth this summer described Iran's military use of the technology, the Post reported.
"The Department has no record of any Central Command report to the Office of the Secretary of War on this subject," Pentagon spokesman Sean Parnell wrote in a post on X Sunday. His statement did not directly address whether Iranian forces had used Starlink.
SpaceX said it had disputed the newspaper's reporting weeks before publication. The Post said in its Saturday article that Musk and SpaceX had not responded to multiple requests for comment about the alleged misuse of its services.
Rep. Jim Himes, D-Conn., the incoming chairman of the House Intelligence Committee, told CNN's "State of the Union" on Sunday that Iran's alleged use of Starlink was "on the list of things that SpaceX needs to answer for."
"We need to really understand if and how the Iranians might have been able to use that service to target our people," Himes said.
Himes has already threatened to withdraw support for funding SpaceX-developed military systems, demanding in a Nov. 20 letter to Musk that the company explain who ordered restrictions on Ukraine's access to Starshield, the military counterpart to Starlink.
Ukrainian President Volodymyr Zelenskyy said earlier this month that SpaceX's military-grade satellite internet service continued to operate under speed limits in parts of the country, compromising its ability to defend itself against Russia.
Himes wrote that the situation in Ukraine "calls into question every contract the U.S. Government has with SpaceX."
SpaceX secured at least $6.78 billion in federal work this year through Oct. 1, nearly twice its total for all of 2024, according to FedScout data previously reported by CNBC.
Starlink is not licensed to operate in Iran but has helped Iranian dissidents circumvent government-imposed internet blackouts. The Trump administration smuggled roughly 6,000 Starlink terminals into Iran following a deadly crackdown on protesters in January, The Wall Street Journal reported in February.`,
    bodyJa: `Elon Musk's SpaceX on Sunday denied a Washington Post report that said Iranian forces used the company's Starlink satellite internet service to attack the U.S. military, demanding a retraction and apology from the newspaper.
"We have no evidence either internally or from the Pentagon that Starlink was used by Iranian forces. Because it never happened," SpaceX said in a statement on X, calling the report "patently false."
The Pentagon also disputed elements of the Post report, which comes as congressional Democrats prepare to intensify scrutiny of Musk's businesses when they take control of Congress in January.
The Post reported Saturday, citing four people familiar with the operations, that Iran exploited Starlink to support its military campaign against U.S. forces. Musk learned of the unauthorized use in March, the newspaper reported.
A classified U.S. Central Command report provided to Defense Secretary Pete Hegseth this summer described Iran's military use of the technology, the Post reported.
"The Department has no record of any Central Command report to the Office of the Secretary of War on this subject," Pentagon spokesman Sean Parnell wrote in a post on X Sunday. His statement did not directly address whether Iranian forces had used Starlink.
SpaceX said it had disputed the newspaper's reporting weeks before publication. The Post said in its Saturday article that Musk and SpaceX had not responded to multiple requests for comment about the alleged misuse of its services.
Rep. Jim Himes, D-Conn., the incoming chairman of the House Intelligence Committee, told CNN's "State of the Union" on Sunday that Iran's alleged use of Starlink was "on the list of things that SpaceX needs to answer for."
"We need to really understand if and how the Iranians might have been able to use that service to target our people," Himes said.
Himes has already threatened to withdraw support for funding SpaceX-developed military systems, demanding in a Nov. 20 letter to Musk that the company explain who ordered restrictions on Ukraine's access to Starshield, the military counterpart to Starlink.
Ukrainian President Volodymyr Zelenskyy said earlier this month that SpaceX's military-grade satellite internet service continued to operate under speed limits in parts of the country, compromising its ability to defend itself against Russia.
Himes wrote that the situation in Ukraine "calls into question every contract the U.S. Government has with SpaceX."
SpaceX secured at least $6.78 billion in federal work this year through Oct. 1, nearly twice its total for all of 2024, according to FedScout data previously reported by CNBC.
Starlink is not licensed to operate in Iran but has helped Iranian dissidents circumvent government-imposed internet blackouts. The Trump administration smuggled roughly 6,000 Starlink terminals into Iran following a deadly crackdown on protesters in January, The Wall Street Journal reported in February.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/29/elon-musk-spacex-starlink-iran-us-military.html",
    publishedAt: "2026-11-29T20:10:34+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "polls-close-in-spain-s-election-that-cou-01c6ca33",
    title: "Polls close in Spain’s election that could pull Madrid closer to Trump’s Washington",
    titleJa: "Polls close in Spain’s election that could pull Madrid closer to Trump’s Washington",
    summaryJa: "Polls closed on Sunday for a snap election in Spain that could bring socialist Prime Minister Pedro Sánchez's eight years in power to an end.",
    bodyOriginal: `Polls closed on Sunday in Spain's snap election that could bring down socialist Prime Minister Pedro Sánchez, who has repeatedly clashed with U.S. President Donald Trump.
Turnout was on track to be one of the highest ever, reaching 68% at 6 p.m. local time, Reuters reported, citing interior ministry data. Sanchez, who has tried to mobilize left-wing voters, has said a turnout of 75% or more would favor the left.
It could also put the far right in government for the first time in the country's modern democratic era.
Opinion polls point to a victory for the center-right Popular Party, and it could win a majority with far-right Vox, according to Reuters. A government led by the PP could shift Spain's approach to Washington, Beijing and NATO.
It's the first test of whether Europe's mainstream conservatives are willing to bring the far right into government, ahead of elections in France and Poland next year.
Housing, cost of living in focus
Despite Spain's economy growing 2.7% year over year in the third quarter, more than twice the euro zone's 1.3%, the campaign has been dominated by housing and cost-of-living crises.
Inflation soared to 4.9% in the year to October, above a euro zone average of 4%. November's flash estimate published Friday showed Spanish inflation cooling to 4.1%, still well above the 2.3% reading at the start of the year. In an October YouGov survey, 53% of respondents named housing one of the country's two most important issues.
Home purchase prices nearly doubled in the decade to the second quarter of 2026, according to Eurostat. In 2025, house prices rose nearly three times as fast as household incomes, the European Commission said.
Nationwide protests began after an 87-year-old woman died two weeks after being evicted from her Madrid apartment in September.
Sánchez called the snap election after lawmakers rejected two government decrees designed to broaden housing protections, including limiting rent increases and blocking certain evictions and automatic lease renewals. Congress later ratified a revised version of one decree, limiting rent increases and evictions in some circumstances.
Sánchez's 'anti-Trump' campaign
Sánchez has made a name for himself internationally after clashing with Trump over NATO spending, the war in Gaza and Spain's refusal to let U.S. forces use its bases for operations against Iran. Trump even threatened to cut off "all trade" with Spain during the dispute over the bases.
At a Nov. 21 rally in Tenerife, Sánchez asked: "What good has President Trump brought to the United States and, by extension, to the world?"
He has also told voters that the PP and Vox would roll back government cost-of-living assistance. Days before the election, Sánchez's government approved 1.21 billion euros ($1.33 billion) to extend public transport discounts through 2027 and approved a general pay increase of up to 4.5% for 2027.
But in a final pre-election survey for El Español on Nov. 23, 66% of respondents gave Sánchez a failing grade and 29.5% a passing one. His government has faced scrutiny over its handling of the Ceuta migrant crisis, two deadly train collisions this year and corruption cases involving people close to the prime minister.
PP leader Alberto Núñez Feijóo, the current favorite to replace Sánchez, has made alleged government corruption and inflation central to his campaign. At a Nov. 22 rally in Murcia, he said the government wanted voters to forget "that inflation is eating into your pay check, that you can't afford a home, that you're paying more than ever for everything."
The PP led the final El País polling average, published Nov. 24, with 31.4%, followed by Sánchez's Socialists at 29.1% and Vox at 17.9%. Several seat projections put the PP and Vox above the 176 seats needed for a majority in the 350-seat lower house. If Vox joins a government, it would be the first far-right party to do so since Spain returned to democracy after Francisco Franco, the dictator who ruled for 40 years, died in 1975.
PP looks to market solutions to housing crisis
The PP wants to repeal the 2023 housing law and scrap rent caps in designated high-pressure areas. It proposes speeding up construction permits and lowering taxes on first homes for buyers under 40. Vox also wants to repeal the housing law and would prioritize Spanish citizens for subsidized housing and public services.
Sánchez's Socialists want to extend renter protections and make at least a quarter of new homes public or permanently price-restricted. It would use proceeds from a bank levy to support housing, which it says will raise a further $1.5 billion. The PP has pledged to scrap this.
The PP also favors easing climate rules, extending the life of nuclear plants and replacing a decree that sets tight new renewable-power requirements on data centers with large new grid connections.
Immigration could weigh on PP-Vox coalition
A PP-Vox coalition would have its tensions, with immigration likely to be a major pressure point as Vox has an increasingly hard line on deportation and the militarization of some borders. The parties clashed in regional governments over the distribution of unaccompanied migrant children, leading Vox to quit several coalitions in 2024.
Immigration has since gained more prominence amid the government's handling of reports that more than 70,000 people crossed from Morocco into the Spanish enclave of Ceuta on July 30 and 31.
"Immigration has played a significant role in supporting Spain's recent growth, a strong role for Vox could complicate the government's ability to sustain that," said Jess Middleton, senior Europe analyst at risk intelligence company Verisk Maplecroft.
The parties also differ on defense commitments: both support more investment, but neither has committed to NATO's target of spending 5% of GDP on defense. The PP pledges closer NATO cooperation, while Vox puts greater emphasis on border security.
The PP favors closer integration with the European Union, while Vox wants more independence from it. The success or failure of a PP-Vox partnership will also have wider lessons for Europe "where long-standing firewalls against far-right parties are coming under strain," added Middleton, pointing to the rise of Germany's AfD and the prospect of Marine Le Pen potentially winning next year's election in France.
U.S.-Spain relations
A shift to the right could improve relations between the U.S. and Spain. Sánchez used his tenure to strengthen ties with Beijing, the country's largest goods trading partner outside the EU.
The U.S. remained Spain's largest source of foreign direct investment. Flows more than doubled to 11.6 billion euros in the 12 months through June 2026, from 5.1 billion euros in the previous 12 months, according to Spain's Economy Ministry.
Carla Hobbs, head of the European Council on Foreign Relations' Madrid office, expects a PP-led government to seek closer ties with Washington and bring its China policy more in line with the EU's. Vox could complicate that. The first test for Washington would be whether a new government changes Spain's position on defense spending or the use of its bases.
— CNBC's Terri Cullen contributed to this report.`,
    bodyJa: `Polls closed on Sunday in Spain's snap election that could bring down socialist Prime Minister Pedro Sánchez, who has repeatedly clashed with U.S. President Donald Trump.
Turnout was on track to be one of the highest ever, reaching 68% at 6 p.m. local time, Reuters reported, citing interior ministry data. Sanchez, who has tried to mobilize left-wing voters, has said a turnout of 75% or more would favor the left.
It could also put the far right in government for the first time in the country's modern democratic era.
Opinion polls point to a victory for the center-right Popular Party, and it could win a majority with far-right Vox, according to Reuters. A government led by the PP could shift Spain's approach to Washington, Beijing and NATO.
It's the first test of whether Europe's mainstream conservatives are willing to bring the far right into government, ahead of elections in France and Poland next year.
Housing, cost of living in focus
Despite Spain's economy growing 2.7% year over year in the third quarter, more than twice the euro zone's 1.3%, the campaign has been dominated by housing and cost-of-living crises.
Inflation soared to 4.9% in the year to October, above a euro zone average of 4%. November's flash estimate published Friday showed Spanish inflation cooling to 4.1%, still well above the 2.3% reading at the start of the year. In an October YouGov survey, 53% of respondents named housing one of the country's two most important issues.
Home purchase prices nearly doubled in the decade to the second quarter of 2026, according to Eurostat. In 2025, house prices rose nearly three times as fast as household incomes, the European Commission said.
Nationwide protests began after an 87-year-old woman died two weeks after being evicted from her Madrid apartment in September.
Sánchez called the snap election after lawmakers rejected two government decrees designed to broaden housing protections, including limiting rent increases and blocking certain evictions and automatic lease renewals. Congress later ratified a revised version of one decree, limiting rent increases and evictions in some circumstances.
Sánchez's 'anti-Trump' campaign
Sánchez has made a name for himself internationally after clashing with Trump over NATO spending, the war in Gaza and Spain's refusal to let U.S. forces use its bases for operations against Iran. Trump even threatened to cut off "all trade" with Spain during the dispute over the bases.
At a Nov. 21 rally in Tenerife, Sánchez asked: "What good has President Trump brought to the United States and, by extension, to the world?"
He has also told voters that the PP and Vox would roll back government cost-of-living assistance. Days before the election, Sánchez's government approved 1.21 billion euros ($1.33 billion) to extend public transport discounts through 2027 and approved a general pay increase of up to 4.5% for 2027.
But in a final pre-election survey for El Español on Nov. 23, 66% of respondents gave Sánchez a failing grade and 29.5% a passing one. His government has faced scrutiny over its handling of the Ceuta migrant crisis, two deadly train collisions this year and corruption cases involving people close to the prime minister.
PP leader Alberto Núñez Feijóo, the current favorite to replace Sánchez, has made alleged government corruption and inflation central to his campaign. At a Nov. 22 rally in Murcia, he said the government wanted voters to forget "that inflation is eating into your pay check, that you can't afford a home, that you're paying more than ever for everything."
The PP led the final El País polling average, published Nov. 24, with 31.4%, followed by Sánchez's Socialists at 29.1% and Vox at 17.9%. Several seat projections put the PP and Vox above the 176 seats needed for a majority in the 350-seat lower house. If Vox joins a government, it would be the first far-right party to do so since Spain returned to democracy after Francisco Franco, the dictator who ruled for 40 years, died in 1975.
PP looks to market solutions to housing crisis
The PP wants to repeal the 2023 housing law and scrap rent caps in designated high-pressure areas. It proposes speeding up construction permits and lowering taxes on first homes for buyers under 40. Vox also wants to repeal the housing law and would prioritize Spanish citizens for subsidized housing and public services.
Sánchez's Socialists want to extend renter protections and make at least a quarter of new homes public or permanently price-restricted. It would use proceeds from a bank levy to support housing, which it says will raise a further $1.5 billion. The PP has pledged to scrap this.
The PP also favors easing climate rules, extending the life of nuclear plants and replacing a decree that sets tight new renewable-power requirements on data centers with large new grid connections.
Immigration could weigh on PP-Vox coalition
A PP-Vox coalition would have its tensions, with immigration likely to be a major pressure point as Vox has an increasingly hard line on deportation and the militarization of some borders. The parties clashed in regional governments over the distribution of unaccompanied migrant children, leading Vox to quit several coalitions in 2024.
Immigration has since gained more prominence amid the government's handling of reports that more than 70,000 people crossed from Morocco into the Spanish enclave of Ceuta on July 30 and 31.
"Immigration has played a significant role in supporting Spain's recent growth, a strong role for Vox could complicate the government's ability to sustain that," said Jess Middleton, senior Europe analyst at risk intelligence company Verisk Maplecroft.
The parties also differ on defense commitments: both support more investment, but neither has committed to NATO's target of spending 5% of GDP on defense. The PP pledges closer NATO cooperation, while Vox puts greater emphasis on border security.
The PP favors closer integration with the European Union, while Vox wants more independence from it. The success or failure of a PP-Vox partnership will also have wider lessons for Europe "where long-standing firewalls against far-right parties are coming under strain," added Middleton, pointing to the rise of Germany's AfD and the prospect of Marine Le Pen potentially winning next year's election in France.
U.S.-Spain relations
A shift to the right could improve relations between the U.S. and Spain. Sánchez used his tenure to strengthen ties with Beijing, the country's largest goods trading partner outside the EU.
The U.S. remained Spain's largest source of foreign direct investment. Flows more than doubled to 11.6 billion euros in the 12 months through June 2026, from 5.1 billion euros in the previous 12 months, according to Spain's Economy Ministry.
Carla Hobbs, head of the European Council on Foreign Relations' Madrid office, expects a PP-led government to seek closer ties with Washington and bring its China policy more in line with the EU's. Vox could complicate that. The first test for Washington would be whether a new government changes Spain's position on defense spending or the use of its bases.
— CNBC's Terri Cullen contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/27/spain-election-trump-sanchez.html",
    publishedAt: "2026-11-29T20:05:52+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "hunger-games-feasts-at-lackluster-thank-9215ab36",
    title: "'Hunger Games' feasts at lackluster Thanksgiving box office",
    titleJa: "'Hunger Games' feasts at lackluster Thanksgiving box office",
    summaryJa: "The Thanksgiving holiday generated an estimated $217 million in ticket sales, one of the lowest hauls in modern cinematic history, according to Rentrak.",
    bodyOriginal: `The Thanksgiving box office was more famine than feast this year.
The five-day holiday, which spans Wednesday through Sunday, generated an estimated $217 million in ticket sales, one of the lowest hauls in modern cinematic history, according to data from Rentrak.
Since 2000, only eight Thanksgiving box offices have generated less than $220 million in receipts.
The four years between 2020 and 2023 struggled because of pandemic restrictions and production shutdowns, while the first three years of the '00s likely saw smaller hauls due to lower ticket prices. Prior to the pandemic, this holiday period averaged around $250 million in ticket sales.
"Only two Thanksgiving frames have ever crossed $300 million," Paul Dergarabedian, head of marketplace trends at Rentrak, told CNBC. "And only one of those has crossed $400 million. This year is much more in line with the $200 million range we've seen over the years, albeit at the lower end of it."
Lionsgate's "Hunger Games: Sunrise on the Reaping" led the pack with $83.5 million during the five-day spread, outpacing newcomers like Disney's "Hexed," Universal's "Focker-in-Law," Angel Studios' "Hershey" and Netflix's "The Further Mis-Adventures of Cliff Booth."
"Measuring up to the strong holiday results of the past two years was always going to be a tall order considering the dominance of Wicked and Disney animated sequels at the time," Shawn Robbins, director of analytics at Fandango and founder of Box Office Theory, told CNBC. "That said, this year delivered on expectations all around with a variety of movies in the market, franchises to originals to indies."
A change in tradition
Since the pandemic, the Thanksgiving holiday box office has seesawed from an all-time low of $21 million in 2020 to a historic $425 million in 2024. The earlier years were marred by fewer releases because of production shutdowns, lower foot traffic due to health protocols, and a lack of vaccines.
As the box office righted itself, studios saw audience habits change. Moviegoers began gravitating towards known intellectual properties as ticket prices inflated and took fewer chances on original content unless word of mouth was strong.
And that became even more apparent during the Thanksgiving holiday. Prior to the pandemic, the five-day period was synonymous with the release of a blockbuster Disney animated film and was typically when the company launched a new franchise. Thanksgiving has been host to the debuts of "Frozen," "Coco," "Moana" and "Tangled," among others.
These days, Disney has struggled to connect with audiences through original films. "Moana 2," "Zootopia 2," "Toy Story 5," and "Inside Out 2" all generated more than $1 billion at the global box office, while its original stories have struggled, with 2026's "Hoppers" being the only one to generate more than $255 million globally with its $389 million haul.
In 2024, "Moana 2" opened over the Thanksgiving holiday to a record $225.4 million domestically. "Zootopia 2" debuted in 2025 with nearly $159 million in ticket sales during the same period. Meanwhile, this year, "Hexed" generated $32 million during its launch over the five-day holiday.
"Clearly Disney's 'Hexed,' an original film, didn't have the same gravitational pull as last year's 'Zootopia 2' or 'Moana 2' the year before, both sequels to movies audiences already knew and loved," Dergarabedian said.
A strong finish
While the 2026 Thanksgiving period was not as robust as in previous years, steady foot traffic and a diverse slate of theatrical releases bode well for the overall annual box office haul.
"December could be historic," Dergarabedian said. "The domestic box office could cross $10 billion for the first time since 2019, and with 'Avengers: Doomsday' and 'Dune: Part Three' opening together Dec. 18, we could be looking at one of the biggest domestic box office weekends ever, with a shot at the record."
Through Sunday, the domestic box office is estimated at $9.22 billion, up more than 18% compared to the same period in 2025. While that figure lags about 9% behind 2019, the marker for pre-pandemic success, the annual haul is just about $770 million away from crossing the $10 billion mark.
"The sustained excellent performance by 'The Hunger Games: Sunrise on the Reaping' is a major anchor as 2026 continues pacing to fly far beyond the $10 billion threshold with Avengers, Dune, Jumanji and other Christmas releases still around the corner," Fandango's Robbins said.
Disclosure: CNBC and Fandango are divisions of Versant Media.`,
    bodyJa: `The Thanksgiving box office was more famine than feast this year.
The five-day holiday, which spans Wednesday through Sunday, generated an estimated $217 million in ticket sales, one of the lowest hauls in modern cinematic history, according to data from Rentrak.
Since 2000, only eight Thanksgiving box offices have generated less than $220 million in receipts.
The four years between 2020 and 2023 struggled because of pandemic restrictions and production shutdowns, while the first three years of the '00s likely saw smaller hauls due to lower ticket prices. Prior to the pandemic, this holiday period averaged around $250 million in ticket sales.
"Only two Thanksgiving frames have ever crossed $300 million," Paul Dergarabedian, head of marketplace trends at Rentrak, told CNBC. "And only one of those has crossed $400 million. This year is much more in line with the $200 million range we've seen over the years, albeit at the lower end of it."
Lionsgate's "Hunger Games: Sunrise on the Reaping" led the pack with $83.5 million during the five-day spread, outpacing newcomers like Disney's "Hexed," Universal's "Focker-in-Law," Angel Studios' "Hershey" and Netflix's "The Further Mis-Adventures of Cliff Booth."
"Measuring up to the strong holiday results of the past two years was always going to be a tall order considering the dominance of Wicked and Disney animated sequels at the time," Shawn Robbins, director of analytics at Fandango and founder of Box Office Theory, told CNBC. "That said, this year delivered on expectations all around with a variety of movies in the market, franchises to originals to indies."
A change in tradition
Since the pandemic, the Thanksgiving holiday box office has seesawed from an all-time low of $21 million in 2020 to a historic $425 million in 2024. The earlier years were marred by fewer releases because of production shutdowns, lower foot traffic due to health protocols, and a lack of vaccines.
As the box office righted itself, studios saw audience habits change. Moviegoers began gravitating towards known intellectual properties as ticket prices inflated and took fewer chances on original content unless word of mouth was strong.
And that became even more apparent during the Thanksgiving holiday. Prior to the pandemic, the five-day period was synonymous with the release of a blockbuster Disney animated film and was typically when the company launched a new franchise. Thanksgiving has been host to the debuts of "Frozen," "Coco," "Moana" and "Tangled," among others.
These days, Disney has struggled to connect with audiences through original films. "Moana 2," "Zootopia 2," "Toy Story 5," and "Inside Out 2" all generated more than $1 billion at the global box office, while its original stories have struggled, with 2026's "Hoppers" being the only one to generate more than $255 million globally with its $389 million haul.
In 2024, "Moana 2" opened over the Thanksgiving holiday to a record $225.4 million domestically. "Zootopia 2" debuted in 2025 with nearly $159 million in ticket sales during the same period. Meanwhile, this year, "Hexed" generated $32 million during its launch over the five-day holiday.
"Clearly Disney's 'Hexed,' an original film, didn't have the same gravitational pull as last year's 'Zootopia 2' or 'Moana 2' the year before, both sequels to movies audiences already knew and loved," Dergarabedian said.
A strong finish
While the 2026 Thanksgiving period was not as robust as in previous years, steady foot traffic and a diverse slate of theatrical releases bode well for the overall annual box office haul.
"December could be historic," Dergarabedian said. "The domestic box office could cross $10 billion for the first time since 2019, and with 'Avengers: Doomsday' and 'Dune: Part Three' opening together Dec. 18, we could be looking at one of the biggest domestic box office weekends ever, with a shot at the record."
Through Sunday, the domestic box office is estimated at $9.22 billion, up more than 18% compared to the same period in 2025. While that figure lags about 9% behind 2019, the marker for pre-pandemic success, the annual haul is just about $770 million away from crossing the $10 billion mark.
"The sustained excellent performance by 'The Hunger Games: Sunrise on the Reaping' is a major anchor as 2026 continues pacing to fly far beyond the $10 billion threshold with Avengers, Dune, Jumanji and other Christmas releases still around the corner," Fandango's Robbins said.
Disclosure: CNBC and Fandango are divisions of Versant Media.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/29/hunger-games-thanksgiving-box-office-2026.html",
    publishedAt: "2026-11-29T19:55:37+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "my-husband-secretly-sends-his-ex-wife-1-62497597",
    title: "My husband secretly sends his ex-wife $1,500 a month after she lost her job. We have $2.4 million saved. Has he lied by omission?",
    titleJa: "My husband secretly sends his ex-wife $1,500 a month after she lost her job. We have $2.4 million saved. Has he lied by omission?",
    summaryJa: "“He explained that he wasn’t trying to hide the payment, but his former wife lost her job in a medical billing company.”",
    bodyOriginal: `“He explained that he wasn’t trying to hide the payment, but his former wife lost her job in a medical billing company.”`,
    bodyJa: `“He explained that he wasn’t trying to hide the payment, but his former wife lost her job in a medical billing company.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/my-husband-secretly-sends-his-ex-wife-1-500-a-month-after-she-lost-her-job-we-have-2-4-million-saved-has-he-lied-by-omission-ede1972a?mod=mw_rss_topstories",
    publishedAt: "2026-11-29T15:15:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-93318812",
    readTime: 2,
  },
  {
    id: "netflix-s-gaming-strategy-is-maturing-wi-e54a32ed",
    title: "Netflix's gaming strategy is maturing. Will it pay off?",
    titleJa: "Netflix's gaming strategy is maturing. Will it pay off?",
    summaryJa: "Netflix has narrowed its gaming push to four areas as it seeks stronger engagement, retention and a clearer payoff from games.",
    bodyOriginal: `In a January 2019 shareholder letter, Netflix wrote, "We compete with, and lose to, Fortnite more than HBO."
The implications were clear: Video games claim a share of users' time that Netflix wanted to win. Americans have cumulatively spent more than 2 billion minutes per day in 2026 playing video games on their TVs, according to Nielsen. Take-Two's long-awaited Grand Theft Auto VI, released on Nov. 19, was played for more than 40 billion minutes on PlayStation 5s alone in its first weekend. It generated $3.79 billion in retail sales in a single day.
Netflix initially launched just five original mobile games in November 2021 and has since debuted more than 100 titles in a bid to capture and keep gamers on the platform. The company's co-CEO Greg Peters, who was chief operating officer and chief product officer when Netflix launched its gaming efforts, described that original strategy as "taking a bunch of different approaches to try and be successful in that space."
Now, Netflix says its gaming division has matured. And executives say they are poised to take advantage of an industry that they estimate at $150 billion in consumer spending, excluding revenue from China and Russia.
"We're scratching the surface in terms of what we think the total potential of the space offers for us," Peters said in the company's July earnings call. "We've been building some solid foundations and now we're seeing exciting positive signals."
Netflix has narrowed its focus to four gaming areas: narrative titles based on the streamer's existing franchises, mainstream games, kids' games and party games. It's also expanding beyond mobile into games that can be played on living room TVs in an effort to broaden its appeal.
The company has previously licensed hit releases, including Take-Two's Red Dead Redemption and earlier installments of the Grand Theft Auto franchise, though the latter have since been removed. It's developed mobile games based on popular series such as Squid Game: Unleashed and Black Mirror: Thronglets. And it most recently launched a gaming app exclusively for kids called Playground.
Momentum in gaming could help Netflix stave off investor concerns about stagnating viewing hours at a time when the leading streamer is searching for growth.
Chasing engagement
Netflix stock is down more than 35% this year. And though the company said in its most recent earnings report that engagement was "healthy," it also acknowledged concerns about its viewing hour growth in the U.S.
"To be clear, we want to grow view hours faster. We're not satisfied. We're working on it," Chief Financial Officer Spencer Neumann said in the October earnings call.
The company has faced increasing competition from YouTube and suffered from a relative lack of hit movies and television shows.
The company revealed plans on Oct. 14 to cut roughly 6% of its employees. It also replaced its longtime Chief Content Officer Bela Bajaria and film chief Dan Lin in an executive shake-up.
Many on Wall Street say Netflix needs new ways to engage its subscribers.
"Anything they could do to touch consumers, members in more ways is something they're interested in pursuing," LightShed Partners media and technology analyst Brandon Ross told CNBC. "I don't think of this as being any different than some of Netflix's other endeavors into podcasts or creators."
"What I do think is that it's much more difficult for them to pull off than other forms of video and audio content," he added.
Ross said his skepticism stems from a history of entertainment companies trying and failing to develop video games.
"It's been notoriously hard for non-game companies to build gaming studio DNA," he said. "It's just a different culture, a different form of content creation. It hasn't worked."
Disney established its own video game publishing division, called Disney Interactive, in 1994, but closed that business in 2016. Then-CEO Bob Iger said at the time, "We did not have enough confidence in the business in terms of it being stable enough to stay in it."
Instead, Disney now primarily licenses its storylines and characters to developers such as Electronic Arts and Sony's Insomniac Games. And in 2024, Disney invested $1.5 billion in Fortnite developer Epic Games.
Warner Bros. Games, now a part of Skydance, has had breakout hits such as Hogwarts Legacy, but that company has also "really had their ups and downs," according to Ross.
And unlike at Netflix, games from Warner Bros. are not bundled into streaming subscriptions.
Choose your own adventure
Netflix stands apart from other entertainment giants through its efforts to include gaming in its standard subscription plans and even embed some titles into its already popular streaming platform. But several years in, Netflix gaming hasn't yet caught significant traction.
Netflix gaming attracted roughly 1.7 million daily active users as of the third quarter, according to data from Apptopia. That's less than 1% of Netflix's most recently stated subscriber count of 325 million, reported in January.
It's also down from an average of 2.2 million daily players in September 2023, even though Netflix has gained subscribers and reformulated its gaming strategy since then.
In the early years of its gaming rollout, Netflix built out its offering through the acquisitions of video game developers Night School Studio, in September 2021, and Next Games and Boss Fight Entertainment, both in March 2022. Netflix bought Next Games for about $72 million. Terms of the other deals weren't disclosed.
"We've been doing these small acquisitions to build up the know-how and the creative chops to be able to make some really great gains," co-founder and then-co-CEO Reed Hastings said during an April 2022 earnings call.
The investments helped Netflix more than triple its offerings in a year, expanding from 24 games in October 2022 to 77 games in October 2023. The titles spanned diverse genres. Some, such as Stranger Things: 1984, were based on Netflix releases. Others, such as Terra Nil or Highwater, featured original storylines. Still others were modeled after physical card games, such as Solitaire.
By September 2023, global users had downloaded Netflix mobile games a total of 70.5 million times, according to data from Apptopia, a relatively small reach compared with Netflix's general audience and the number of titles it offered.
"Our current scale and frankly, our current investment level are both very, very, very small relative to our overall content spend and engagement," Peters told investors in October 2023. "Now our job is to incrementally scale to the place where games have a material impact on the business."
By the end of 2025, Netflix had shuttered or sold several of its in-house video game studios in what Peters called a "less is more strategy."
The company's narrowed focus coincided with its launch of cloud gaming, which allows users to play Netflix's games on their TVs through the traditional Netflix platform, more closely mirroring how avid video game players engage with blockbuster releases.
In December 2025, the streamer officially rolled out a feature that allowed players to use their phones as controllers. The controller app has been downloaded more than 48 million times from launch through Nov. 18, 2026, according to Apptopia. Downloads peaked in July, with over 9 million downloads in that month alone. The app has been opened 977 million times by users, according to Apptopia.
Netflix said in July that monthly active players for cloud games had increased 11-fold since October 2025, which Peters called "significantly ahead of the curve that we had for mobile games with even higher retention value."
Games played on TVs represent about 57%, or 870 million sessions, of total game play on Netflix so far in 2026, according to Apptopia. This has risen significantly since 2023 when TV games made up only 0.2% of total gameplay.
Netflix's TV game lineup currently features mostly multiplayer party games, such as Scrabble Shake-Up and Pictionary: Game Night, but the company is interested in expanding its portfolio to create narrative, blockbuster games using existing franchises, a person familiar with the company's thinking told CNBC.
Netflix's narrative horror TV game Unhinged, which features the voice of actress Zoë Kravitz, premiered this summer and teases what is to come from the streamer, according to the person, who asked to remain unnamed in order to discuss internal strategy.
Netflix has also focused on creating games for children, launching its dedicated app Playground in April. The app features beloved characters from "Peppa Pig," "Sesame Street" and Dr. Seuss stories, as well as characters from Netflix's own films.
The company began embedding Netflix movies and TV shows within the Playground app earlier this month, allowing kids to play games and watch content without leaving the app.
Peters said in a July earnings call that engagement in kids' games was up 600% year over year.
Is it enough?
LightShed's Ross said he remains "very skeptical" about the future for Netflix's games.
"The little bit of success that they have had has been on these kind of, like, family games," he said. "But that even hasn't really had legs."
Ross noted the possibility for artificial intelligence to make game development easier, potentially giving Netflix a surprise hit.
"Maybe that allows you to take more shots on goal," he said. "You can make a game for much cheaper. You feature it on the home screen of Netflix, and maybe something kind of catches on."
Still, Brian Pitz, BMO Capital Markets managing director and head of internet and interactive entertainment equity research, told CNBC that for Netflix, games are likely to be just a "nice to have."
"There'll be little, tiny wins, but none of those wins are going to really move the needle unless they do a more transformational type of deal," he said.
Mobile games typically don't have the same revenue potential as immersive, blockbuster games, he said. The wildly popular mobile game Candy Crush Saga, for example, is free on the app store, while GTA VI costs $79 for the most basic level, Pitz noted.
But building a substantial internal gaming studio, one with the capacity to rival major games such as GTA, would be difficult for Netflix, he said.
"I really believe that M&A is going to be the way for Netflix," he said. "If they really do want to be serious about this, and especially if they want to make hardcore, midcore games, I think it's 80%-20% likely that they're going to have to buy versus build it from scratch."`,
    bodyJa: `In a January 2019 shareholder letter, Netflix wrote, "We compete with, and lose to, Fortnite more than HBO."
The implications were clear: Video games claim a share of users' time that Netflix wanted to win. Americans have cumulatively spent more than 2 billion minutes per day in 2026 playing video games on their TVs, according to Nielsen. Take-Two's long-awaited Grand Theft Auto VI, released on Nov. 19, was played for more than 40 billion minutes on PlayStation 5s alone in its first weekend. It generated $3.79 billion in retail sales in a single day.
Netflix initially launched just five original mobile games in November 2021 and has since debuted more than 100 titles in a bid to capture and keep gamers on the platform. The company's co-CEO Greg Peters, who was chief operating officer and chief product officer when Netflix launched its gaming efforts, described that original strategy as "taking a bunch of different approaches to try and be successful in that space."
Now, Netflix says its gaming division has matured. And executives say they are poised to take advantage of an industry that they estimate at $150 billion in consumer spending, excluding revenue from China and Russia.
"We're scratching the surface in terms of what we think the total potential of the space offers for us," Peters said in the company's July earnings call. "We've been building some solid foundations and now we're seeing exciting positive signals."
Netflix has narrowed its focus to four gaming areas: narrative titles based on the streamer's existing franchises, mainstream games, kids' games and party games. It's also expanding beyond mobile into games that can be played on living room TVs in an effort to broaden its appeal.
The company has previously licensed hit releases, including Take-Two's Red Dead Redemption and earlier installments of the Grand Theft Auto franchise, though the latter have since been removed. It's developed mobile games based on popular series such as Squid Game: Unleashed and Black Mirror: Thronglets. And it most recently launched a gaming app exclusively for kids called Playground.
Momentum in gaming could help Netflix stave off investor concerns about stagnating viewing hours at a time when the leading streamer is searching for growth.
Chasing engagement
Netflix stock is down more than 35% this year. And though the company said in its most recent earnings report that engagement was "healthy," it also acknowledged concerns about its viewing hour growth in the U.S.
"To be clear, we want to grow view hours faster. We're not satisfied. We're working on it," Chief Financial Officer Spencer Neumann said in the October earnings call.
The company has faced increasing competition from YouTube and suffered from a relative lack of hit movies and television shows.
The company revealed plans on Oct. 14 to cut roughly 6% of its employees. It also replaced its longtime Chief Content Officer Bela Bajaria and film chief Dan Lin in an executive shake-up.
Many on Wall Street say Netflix needs new ways to engage its subscribers.
"Anything they could do to touch consumers, members in more ways is something they're interested in pursuing," LightShed Partners media and technology analyst Brandon Ross told CNBC. "I don't think of this as being any different than some of Netflix's other endeavors into podcasts or creators."
"What I do think is that it's much more difficult for them to pull off than other forms of video and audio content," he added.
Ross said his skepticism stems from a history of entertainment companies trying and failing to develop video games.
"It's been notoriously hard for non-game companies to build gaming studio DNA," he said. "It's just a different culture, a different form of content creation. It hasn't worked."
Disney established its own video game publishing division, called Disney Interactive, in 1994, but closed that business in 2016. Then-CEO Bob Iger said at the time, "We did not have enough confidence in the business in terms of it being stable enough to stay in it."
Instead, Disney now primarily licenses its storylines and characters to developers such as Electronic Arts and Sony's Insomniac Games. And in 2024, Disney invested $1.5 billion in Fortnite developer Epic Games.
Warner Bros. Games, now a part of Skydance, has had breakout hits such as Hogwarts Legacy, but that company has also "really had their ups and downs," according to Ross.
And unlike at Netflix, games from Warner Bros. are not bundled into streaming subscriptions.
Choose your own adventure
Netflix stands apart from other entertainment giants through its efforts to include gaming in its standard subscription plans and even embed some titles into its already popular streaming platform. But several years in, Netflix gaming hasn't yet caught significant traction.
Netflix gaming attracted roughly 1.7 million daily active users as of the third quarter, according to data from Apptopia. That's less than 1% of Netflix's most recently stated subscriber count of 325 million, reported in January.
It's also down from an average of 2.2 million daily players in September 2023, even though Netflix has gained subscribers and reformulated its gaming strategy since then.
In the early years of its gaming rollout, Netflix built out its offering through the acquisitions of video game developers Night School Studio, in September 2021, and Next Games and Boss Fight Entertainment, both in March 2022. Netflix bought Next Games for about $72 million. Terms of the other deals weren't disclosed.
"We've been doing these small acquisitions to build up the know-how and the creative chops to be able to make some really great gains," co-founder and then-co-CEO Reed Hastings said during an April 2022 earnings call.
The investments helped Netflix more than triple its offerings in a year, expanding from 24 games in October 2022 to 77 games in October 2023. The titles spanned diverse genres. Some, such as Stranger Things: 1984, were based on Netflix releases. Others, such as Terra Nil or Highwater, featured original storylines. Still others were modeled after physical card games, such as Solitaire.
By September 2023, global users had downloaded Netflix mobile games a total of 70.5 million times, according to data from Apptopia, a relatively small reach compared with Netflix's general audience and the number of titles it offered.
"Our current scale and frankly, our current investment level are both very, very, very small relative to our overall content spend and engagement," Peters told investors in October 2023. "Now our job is to incrementally scale to the place where games have a material impact on the business."
By the end of 2025, Netflix had shuttered or sold several of its in-house video game studios in what Peters called a "less is more strategy."
The company's narrowed focus coincided with its launch of cloud gaming, which allows users to play Netflix's games on their TVs through the traditional Netflix platform, more closely mirroring how avid video game players engage with blockbuster releases.
In December 2025, the streamer officially rolled out a feature that allowed players to use their phones as controllers. The controller app has been downloaded more than 48 million times from launch through Nov. 18, 2026, according to Apptopia. Downloads peaked in July, with over 9 million downloads in that month alone. The app has been opened 977 million times by users, according to Apptopia.
Netflix said in July that monthly active players for cloud games had increased 11-fold since October 2025, which Peters called "significantly ahead of the curve that we had for mobile games with even higher retention value."
Games played on TVs represent about 57%, or 870 million sessions, of total game play on Netflix so far in 2026, according to Apptopia. This has risen significantly since 2023 when TV games made up only 0.2% of total gameplay.
Netflix's TV game lineup currently features mostly multiplayer party games, such as Scrabble Shake-Up and Pictionary: Game Night, but the company is interested in expanding its portfolio to create narrative, blockbuster games using existing franchises, a person familiar with the company's thinking told CNBC.
Netflix's narrative horror TV game Unhinged, which features the voice of actress Zoë Kravitz, premiered this summer and teases what is to come from the streamer, according to the person, who asked to remain unnamed in order to discuss internal strategy.
Netflix has also focused on creating games for children, launching its dedicated app Playground in April. The app features beloved characters from "Peppa Pig," "Sesame Street" and Dr. Seuss stories, as well as characters from Netflix's own films.
The company began embedding Netflix movies and TV shows within the Playground app earlier this month, allowing kids to play games and watch content without leaving the app.
Peters said in a July earnings call that engagement in kids' games was up 600% year over year.
Is it enough?
LightShed's Ross said he remains "very skeptical" about the future for Netflix's games.
"The little bit of success that they have had has been on these kind of, like, family games," he said. "But that even hasn't really had legs."
Ross noted the possibility for artificial intelligence to make game development easier, potentially giving Netflix a surprise hit.
"Maybe that allows you to take more shots on goal," he said. "You can make a game for much cheaper. You feature it on the home screen of Netflix, and maybe something kind of catches on."
Still, Brian Pitz, BMO Capital Markets managing director and head of internet and interactive entertainment equity research, told CNBC that for Netflix, games are likely to be just a "nice to have."
"There'll be little, tiny wins, but none of those wins are going to really move the needle unless they do a more transformational type of deal," he said.
Mobile games typically don't have the same revenue potential as immersive, blockbuster games, he said. The wildly popular mobile game Candy Crush Saga, for example, is free on the app store, while GTA VI costs $79 for the most basic level, Pitz noted.
But building a substantial internal gaming studio, one with the capacity to rival major games such as GTA, would be difficult for Netflix, he said.
"I really believe that M&A is going to be the way for Netflix," he said. "If they really do want to be serious about this, and especially if they want to make hardcore, midcore games, I think it's 80%-20% likely that they're going to have to buy versus build it from scratch."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/29/netflix-gaming-strategy.html",
    publishedAt: "2026-11-29T13:00:01+00:00",
    category: "マクロ経済",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    readTime: 10,
  },
  {
    id: "harsh-winter-in-europe-could-drive-energ-a9b3ba09",
    title: "Harsh winter in Europe could drive energy prices 'even higher', agency boss warns",
    titleJa: "Harsh winter in Europe could drive energy prices 'even higher', agency boss warns",
    summaryJa: "The International Energy Agency's Dr Fatih Birol say it is \"impossible\" to imagine the energy system will return to how it was pre-war.",
    bodyOriginal: `Harsh winter in Europe could drive energy prices 'even higher', agency boss warns
- Published
The head of the International Energy Agency has warned "even higher" energy prices could be on the way if there is a "harsh winter" in Europe.
Speaking to the BBC's Sunday with Laura Kuenssberg, Fatih Birol said it was "impossible" to imagine the energy system returning to how it was before the Iran war.
Energy bills are set to soar by 26% for millions of UK households in January 2027 after a surge in gas prices since the war began in February this year pushed up the cap for domestic customers.
However, Birol warned wholesale prices could go even higher if the conflict, which he called "the largest energy security threat in history", is not resolved.
Higher global prices feed through to UK domestic energy bills and affect the wider economy, through fuel prices and other rising costs.
"Oil prices, gas prices, natural gas prices, fertilisers, all of them increased substantially," Birol said.
"The vase is broken. Once it is broken, you cannot bring it back together," he added.
"In my view, most importantly, I don't see any credible pathway for the energy system, global energy system goes back where it was before the war."
Ofgem, the energy regulator for Great Britain, has said forthcoming energy price rises in January have been driven entirely by higher wholesale costs faced by suppliers owing, primarily, to the Iran war.
Ofgem's energy price cap, adjusted four times a year, aims to protect customers by limiting how much household energy prices can rise in one go.
Wholesale gas prices, paid by suppliers, were up 33% in the last three months, the period used to set the January to March cap. They have more than doubled since late 2025.
A typical energy bill, combining gas and electricity, for households will increase by about £37 a month in the first three months of 2027, although the price will depend on how much energy a household uses, so it could be closer to £60 extra a month in winter.
A household using a typical amount of energy in England, Scotland and Wales and paying by direct debit, would see their annual bill rise from £1,723 to £2,166 if the increase was sustained for a year, Ofgem said.
Charities and suppliers expect debt to rise and a wave of people to need emergency support.
The price per unit of energy could go up again in April if, as Birol suggests, wholesale prices continue to rise. The April price cap will be based on what happens to gas prices over the next three months.
However, overall domestic bills tend to fall in the spring as the weather warms and people switch off their heating.
Birol told the BBC that "everything will depend on, first of all, if the Strait of Hormuz is going to be opened, and in a convincing way for all the market".
"If we have a harsh winter in Europe, we may have difficulties. I don't think that we will have shortages, but we may see even higher prices than we have now," he added.
The energy chief also warned that there had been a 400% increase in the number of attempted cyber attacks on energy infrastructure in recent years.
The UK government announced in the Autumn Budget that up to 20 million households in England will get a £100 payment from 4 January to help with their energy bills this winter, with equivalent payments in Scotland and Wales.
Birol's interview will be broadcast on Sunday with Laura Kuenssberg at 09:00 GMT on 29 November on BBC One.
Get in touch
How are you being affected by rising energy prices?
Related topics
- Published4 days ago
- Published4 days ago`,
    bodyJa: `Harsh winter in Europe could drive energy prices 'even higher', agency boss warns
- Published
The head of the International Energy Agency has warned "even higher" energy prices could be on the way if there is a "harsh winter" in Europe.
Speaking to the BBC's Sunday with Laura Kuenssberg, Fatih Birol said it was "impossible" to imagine the energy system returning to how it was before the Iran war.
Energy bills are set to soar by 26% for millions of UK households in January 2027 after a surge in gas prices since the war began in February this year pushed up the cap for domestic customers.
However, Birol warned wholesale prices could go even higher if the conflict, which he called "the largest energy security threat in history", is not resolved.
Higher global prices feed through to UK domestic energy bills and affect the wider economy, through fuel prices and other rising costs.
"Oil prices, gas prices, natural gas prices, fertilisers, all of them increased substantially," Birol said.
"The vase is broken. Once it is broken, you cannot bring it back together," he added.
"In my view, most importantly, I don't see any credible pathway for the energy system, global energy system goes back where it was before the war."
Ofgem, the energy regulator for Great Britain, has said forthcoming energy price rises in January have been driven entirely by higher wholesale costs faced by suppliers owing, primarily, to the Iran war.
Ofgem's energy price cap, adjusted four times a year, aims to protect customers by limiting how much household energy prices can rise in one go.
Wholesale gas prices, paid by suppliers, were up 33% in the last three months, the period used to set the January to March cap. They have more than doubled since late 2025.
A typical energy bill, combining gas and electricity, for households will increase by about £37 a month in the first three months of 2027, although the price will depend on how much energy a household uses, so it could be closer to £60 extra a month in winter.
A household using a typical amount of energy in England, Scotland and Wales and paying by direct debit, would see their annual bill rise from £1,723 to £2,166 if the increase was sustained for a year, Ofgem said.
Charities and suppliers expect debt to rise and a wave of people to need emergency support.
The price per unit of energy could go up again in April if, as Birol suggests, wholesale prices continue to rise. The April price cap will be based on what happens to gas prices over the next three months.
However, overall domestic bills tend to fall in the spring as the weather warms and people switch off their heating.
Birol told the BBC that "everything will depend on, first of all, if the Strait of Hormuz is going to be opened, and in a convincing way for all the market".
"If we have a harsh winter in Europe, we may have difficulties. I don't think that we will have shortages, but we may see even higher prices than we have now," he added.
The energy chief also warned that there had been a 400% increase in the number of attempted cyber attacks on energy infrastructure in recent years.
The UK government announced in the Autumn Budget that up to 20 million households in England will get a £100 payment from 4 January to help with their energy bills this winter, with equivalent payments in Scotland and Wales.
Birol's interview will be broadcast on Sunday with Laura Kuenssberg at 09:00 GMT on 29 November on BBC One.
Get in touch
How are you being affected by rising energy prices?
Related topics
- Published4 days ago
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm3vgznnkdqdo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-29T08:54:20+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/f571/live/48c622e0-eb7d-11f1-8cf6-ff91d893adb6.jpg",
    readTime: 9,
  },
  {
    id: "k-beauty-s-global-boom-draws-investors-b-5c23ec54",
    title: "K-beauty’s global boom draws investors — but can the growth last?",
    titleJa: "K-beauty’s global boom draws investors — but can the growth last?",
    summaryJa: "From snail mucin to salmon DNA, K-beauty has become a global superstar, and U.S. investors are testing whether the viral boom is worth cashing in on.",
    bodyOriginal: `From snail mucin to salmon DNA and high-tech LED wands, K-beauty is hitting shelves in U.S. stores, and investors are now testing whether the viral boom is worth cashing in on.
U.S. fund manager Guinness Atkinson launched what it says is the country's first-ever K-beauty ETF, KBTY, in November. The fund tracks 25 companies spanning the Korean beauty ecosystem, including popular skincare brand Medicube's owner APR, Cosmax, Kolmar Korea, Cosmecca Korea, and Amorepacific.
The K-beauty boom has helped put South Korea in the spotlight, with the country overtaking France as the top exporter of cosmetics to the U.S. in 2025, according to the U.S. International Trade Commission.
Exports of K-beauty products to the U.S. soared 197% between 2020 and 2024, according to a May report from Nielsen IQ. Globally, sales of K-beauty products grew 53% year-on-year and were up 131% from two years ago.
With exports booming, brands like Medicube, Laneige, COSRX, and Dr Jart are becoming familiar names for U.S. shoppers.
U.S. shoppers spent $2.8 billion on K-beauty products in the 52 weeks through March 21, with sales up 48% year over year, according to the Nielsen IQ report.
As K-beauty penetrates the U.S. market and continues to gain global popularity on social media, investors are questioning whether the industry will see long-term gains as tariff swings and fast-moving consumer trends pose potential headwinds.
"Social media has shown how quickly consumer trends can spill over into financial markets," eToro analyst Gabriel Debach told CNBC.
However, viral consumer trends don't always translate into long-term growth for investors, Debach said. Pop Mart, the seller of collectible plushies Labubu, saw revenue increase 245% to 250% year on year in the third quarter of 2025. However, its third-quarter revenues in 2026 fell 45% to 50% from a year earlier.
"What makes K-beauty interesting in the US right now is that the story has moved beyond social-media buzz," Mintel's principal strategist of Beauty & Personal Care, Andrew McDougall, told CNBC. "We're seeing it show up in trade, consumer behaviour and physical retail at the same time.
"I think that's an important distinction, as viral interest can generate searches and TikTok views, but it's much harder for a fad alone to generate sustained growth in trade flows and retail distribution," he said.
Korean beauty stocks
The KBTY ETF includes beauty brands, the manufacturers who make their products, distributors, retailers, and more, according to Guinness Atkinson's research report.
"The Korean beauty industry runs on a shared industrial system, and that system is the durable competitive advantage," Guinness Atkinson said, adding that Korean beauty brands rent laboratories and factories rather than owning them.
"The contract manufacturers keep libraries of ready-made, stable formulations a brand can select and customize, handle the regulatory work and the packaging, and will accept orders as small as a thousand units — small enough to test an idea rather than bet the company on it."
The biggest firm in the fund, APR, has a market cap of about 11.2 trillion Korean won ($8.4 billion), and is up 30% year-to-date. Its shares surged nearly 100% earlier this year ahead of a planned launch of its Medicube products at U.S. Costco stores. The stock gained 362% in 2025.
Cosmax, a cosmetics manufacturing company, is up 93% year-to-date and has a market cap of 3.6 trillion won. L'Oreal, the world's largest cosmetics company, announced in September that it will collaborate with Cosmax on next-generation beauty research.
Kolmar Korea, a contract manufacturer that develops and makes cosmetics for other brands, has a market cap of around 3 trillion won, and is up 108% year-to-date.
Meanwhile, Amorepacific, the nearly 9 trillion-won company behind popular brands COSRX and Laneige, is up 19% this year.
"Guinness' new ETF offers exposure that is difficult to obtain through traditional Korean equity funds," Debach said.
He flagged that cosmetics stocks make up only around 1% of South Korea's main index, the KOSPI, which is dominated by stocks like Samsung Electronics and SK Hynix.
Meanwhile, the iShares MSCI South Korea ETF, which manages almost $20 billion, holds only two of the 25 companies in the new fund, with a combined weight of just 1.07%, Debach added.
South Korean beauty stocks rallied on Thursday ahead of Black Friday, as K-beauty products dominated Amazon's skincare bestseller rankings globally across the U.S., U.K., Germany, France, Spain, and Italy — as of Nov. 25, according to data compiled by Meritz Securities.
K-beauty products also ranked high in Amazon's U.S. beauty and personal care category on Friday morning.
Debach said he expects to see similar products launch in the U.S. and Europe as ETF providers are commercially incentivized to capitalize on emerging trends by launching specialized products with higher fees.
"What I would watch is whether investors keep putting money into the fund when share prices fall and social media attention moves elsewhere," he added.
"The US-listed K-pop ETF was liquidated in 2025 despite the worldwide popularity of Korean music. A global consumer phenomenon does not necessarily make for a commercially successful ETF."
Tariff risk
Mintel's McDougall warned that one of the risks to long-term K-beauty growth is whether the industry can offset tariff costs.
"Affordability is another potential tension, as part of K-beauty's appeal has been its ability to offer consumers an unusual combination of innovation, efficacy and accessible pricing," McDougall told CNBC.
"If tariffs, logistics, regulatory requirements or retail mark-ups significantly raise prices, brands risk weakening one of the reasons consumers were willing to experiment with them in the first place."
U.S. trade policy has changed repeatedly since 2025, with duties on South Korean goods potentially rising up to 15%, under a proposal announced this week by the Trump administration.
Guinness Atkinson warned that companies could pass on some of these costs to consumers, potentially eroding K-beauty's price advantage, or absorb it and take a hit to margins.`,
    bodyJa: `From snail mucin to salmon DNA and high-tech LED wands, K-beauty is hitting shelves in U.S. stores, and investors are now testing whether the viral boom is worth cashing in on.
U.S. fund manager Guinness Atkinson launched what it says is the country's first-ever K-beauty ETF, KBTY, in November. The fund tracks 25 companies spanning the Korean beauty ecosystem, including popular skincare brand Medicube's owner APR, Cosmax, Kolmar Korea, Cosmecca Korea, and Amorepacific.
The K-beauty boom has helped put South Korea in the spotlight, with the country overtaking France as the top exporter of cosmetics to the U.S. in 2025, according to the U.S. International Trade Commission.
Exports of K-beauty products to the U.S. soared 197% between 2020 and 2024, according to a May report from Nielsen IQ. Globally, sales of K-beauty products grew 53% year-on-year and were up 131% from two years ago.
With exports booming, brands like Medicube, Laneige, COSRX, and Dr Jart are becoming familiar names for U.S. shoppers.
U.S. shoppers spent $2.8 billion on K-beauty products in the 52 weeks through March 21, with sales up 48% year over year, according to the Nielsen IQ report.
As K-beauty penetrates the U.S. market and continues to gain global popularity on social media, investors are questioning whether the industry will see long-term gains as tariff swings and fast-moving consumer trends pose potential headwinds.
"Social media has shown how quickly consumer trends can spill over into financial markets," eToro analyst Gabriel Debach told CNBC.
However, viral consumer trends don't always translate into long-term growth for investors, Debach said. Pop Mart, the seller of collectible plushies Labubu, saw revenue increase 245% to 250% year on year in the third quarter of 2025. However, its third-quarter revenues in 2026 fell 45% to 50% from a year earlier.
"What makes K-beauty interesting in the US right now is that the story has moved beyond social-media buzz," Mintel's principal strategist of Beauty & Personal Care, Andrew McDougall, told CNBC. "We're seeing it show up in trade, consumer behaviour and physical retail at the same time.
"I think that's an important distinction, as viral interest can generate searches and TikTok views, but it's much harder for a fad alone to generate sustained growth in trade flows and retail distribution," he said.
Korean beauty stocks
The KBTY ETF includes beauty brands, the manufacturers who make their products, distributors, retailers, and more, according to Guinness Atkinson's research report.
"The Korean beauty industry runs on a shared industrial system, and that system is the durable competitive advantage," Guinness Atkinson said, adding that Korean beauty brands rent laboratories and factories rather than owning them.
"The contract manufacturers keep libraries of ready-made, stable formulations a brand can select and customize, handle the regulatory work and the packaging, and will accept orders as small as a thousand units — small enough to test an idea rather than bet the company on it."
The biggest firm in the fund, APR, has a market cap of about 11.2 trillion Korean won ($8.4 billion), and is up 30% year-to-date. Its shares surged nearly 100% earlier this year ahead of a planned launch of its Medicube products at U.S. Costco stores. The stock gained 362% in 2025.
Cosmax, a cosmetics manufacturing company, is up 93% year-to-date and has a market cap of 3.6 trillion won. L'Oreal, the world's largest cosmetics company, announced in September that it will collaborate with Cosmax on next-generation beauty research.
Kolmar Korea, a contract manufacturer that develops and makes cosmetics for other brands, has a market cap of around 3 trillion won, and is up 108% year-to-date.
Meanwhile, Amorepacific, the nearly 9 trillion-won company behind popular brands COSRX and Laneige, is up 19% this year.
"Guinness' new ETF offers exposure that is difficult to obtain through traditional Korean equity funds," Debach said.
He flagged that cosmetics stocks make up only around 1% of South Korea's main index, the KOSPI, which is dominated by stocks like Samsung Electronics and SK Hynix.
Meanwhile, the iShares MSCI South Korea ETF, which manages almost $20 billion, holds only two of the 25 companies in the new fund, with a combined weight of just 1.07%, Debach added.
South Korean beauty stocks rallied on Thursday ahead of Black Friday, as K-beauty products dominated Amazon's skincare bestseller rankings globally across the U.S., U.K., Germany, France, Spain, and Italy — as of Nov. 25, according to data compiled by Meritz Securities.
K-beauty products also ranked high in Amazon's U.S. beauty and personal care category on Friday morning.
Debach said he expects to see similar products launch in the U.S. and Europe as ETF providers are commercially incentivized to capitalize on emerging trends by launching specialized products with higher fees.
"What I would watch is whether investors keep putting money into the fund when share prices fall and social media attention moves elsewhere," he added.
"The US-listed K-pop ETF was liquidated in 2025 despite the worldwide popularity of Korean music. A global consumer phenomenon does not necessarily make for a commercially successful ETF."
Tariff risk
Mintel's McDougall warned that one of the risks to long-term K-beauty growth is whether the industry can offset tariff costs.
"Affordability is another potential tension, as part of K-beauty's appeal has been its ability to offer consumers an unusual combination of innovation, efficacy and accessible pricing," McDougall told CNBC.
"If tariffs, logistics, regulatory requirements or retail mark-ups significantly raise prices, brands risk weakening one of the reasons consumers were willing to experiment with them in the first place."
U.S. trade policy has changed repeatedly since 2025, with duties on South Korean goods potentially rising up to 15%, under a proposal announced this week by the Trump administration.
Guinness Atkinson warned that companies could pass on some of these costs to consumers, potentially eroding K-beauty's price advantage, or absorb it and take a hit to margins.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/29/k-beauty-south-korea-us-investors.html",
    publishedAt: "2026-11-29T06:00:02+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "israeli-leadership-rivals-to-hold-critic-bb170ff7",
    title: "Israeli leadership rivals to hold critical talks to break election deadlock",
    titleJa: "Israeli leadership rivals to hold critical talks to break election deadlock",
    summaryJa: "Caretaker Prime Minister Benjamin Netanyahu will meet Gadi Eisenkot, who has a week to form an administration.",
    bodyOriginal: `Israeli leadership rivals to hold critical talks to break election deadlock
- Published
Israel's caretaker Prime Minister Benjamin Netanyahu is due to meet opposition leader Gadi Eisenkot on Sunday morning for talks to resolve the deadlock created by last month's election.
On Saturday, Netanyahu said he would agree to Eisenkot becoming prime minister first as part of a rotating national unity government.
Eisenkot's centrist Yashar party and three other Jewish opposition parties won 48 seats in October's election. Netanyahu's bloc won 53, with both short of a majority in the 120-seat Knesset.
Eisenkot has a week before a deadline elapses for him to form an administration on 6 December.
In a social media post on Saturday, Netanyahu said "my responsibility as a leader obligates me to put everything aside, including the principle of the largest party", adding he would initially serve as an "alternate prime minister".
Eisenkot, a former army chief, swiftly responded by inviting caretaker Prime Minister Netanyahu to "genuine and accelerated negotiations".
It comes after Eisenkot accused Netanyahu's right-wing Likud party on Friday of stalling coalition talks.
Israel's President Isaac Herzog said he consulted all parties during the week after the election before he gave Eisenkot 28 days to form a government.
Two Arab-led alliances, the United Arab List and the Joint List, together won an unprecedented 19 seats following a surge in turnout among Arab voters.
That has positioned them as potential kingmakers, however, all but one of the Jewish parties pledged before the polls not to work with them to form a government.
In an interview with Israel's Channel 12 on Saturday, the leader of moderate Islamist Raam party Mansour Abbas suggested that he and his party recognised Hamas as a "terror group". He confirmed he had voted for a bill Raam had co-sponsored which had included the designation. Such a move could pave the way for his party to join a coalition to unseat Netanyahu.
Eisenkot has made some progress towards achieving the majority he needs, agreeing coalition deals with the Yisrael Beiteinu party and The Democrats.
The fourth member of his bloc, the Beyachad party, is led by former Israel Prime Minister Naftali Bennett, who said on Thursday that he was in favour of a unity government involving Likud, with Eisenkot serving first as PM.
After Netanyahu's comments on Sunday, Bennett said Netanyahu had made the right decision in being "willing to join a unity government led by Eisenkot, a government based on an alliance of those who serve".
Netanyahu said he was making the proposal of a unity government because of "the magnitude of the existential danger and the possibility that a government will be formed that does not have the capacity to deal with this danger".
"If Likud is ready for genuine unity, I am ready to assess the seriousness of its intentions over the next 24 hours," Eisenkot said in response.
Yashar's leader said negotiations would be on the "detailed proposal" sent to Netanyahu last Sunday. Eisenkot added that "to this very moment, we have received no response".
On Friday, Eisenkot accused Likud of "stalling" and claimed the party had not put forward any concrete proposals over the past two weeks.
He went on to ask if Likud was serious about negotiations - with Netanyahu's offer coming hours later on Saturday.
No political party in Israel has ever won an outright majority, meaning all governments have been coalitions.
In the period 2019 to 2022, one of the most politically fractured in Israeli politics, there were five separate elections as Netanyahu and his rivals struggled time and again to co-operate.
- Published30 October
- Published3 days ago`,
    bodyJa: `Israeli leadership rivals to hold critical talks to break election deadlock
- Published
Israel's caretaker Prime Minister Benjamin Netanyahu is due to meet opposition leader Gadi Eisenkot on Sunday morning for talks to resolve the deadlock created by last month's election.
On Saturday, Netanyahu said he would agree to Eisenkot becoming prime minister first as part of a rotating national unity government.
Eisenkot's centrist Yashar party and three other Jewish opposition parties won 48 seats in October's election. Netanyahu's bloc won 53, with both short of a majority in the 120-seat Knesset.
Eisenkot has a week before a deadline elapses for him to form an administration on 6 December.
In a social media post on Saturday, Netanyahu said "my responsibility as a leader obligates me to put everything aside, including the principle of the largest party", adding he would initially serve as an "alternate prime minister".
Eisenkot, a former army chief, swiftly responded by inviting caretaker Prime Minister Netanyahu to "genuine and accelerated negotiations".
It comes after Eisenkot accused Netanyahu's right-wing Likud party on Friday of stalling coalition talks.
Israel's President Isaac Herzog said he consulted all parties during the week after the election before he gave Eisenkot 28 days to form a government.
Two Arab-led alliances, the United Arab List and the Joint List, together won an unprecedented 19 seats following a surge in turnout among Arab voters.
That has positioned them as potential kingmakers, however, all but one of the Jewish parties pledged before the polls not to work with them to form a government.
In an interview with Israel's Channel 12 on Saturday, the leader of moderate Islamist Raam party Mansour Abbas suggested that he and his party recognised Hamas as a "terror group". He confirmed he had voted for a bill Raam had co-sponsored which had included the designation. Such a move could pave the way for his party to join a coalition to unseat Netanyahu.
Eisenkot has made some progress towards achieving the majority he needs, agreeing coalition deals with the Yisrael Beiteinu party and The Democrats.
The fourth member of his bloc, the Beyachad party, is led by former Israel Prime Minister Naftali Bennett, who said on Thursday that he was in favour of a unity government involving Likud, with Eisenkot serving first as PM.
After Netanyahu's comments on Sunday, Bennett said Netanyahu had made the right decision in being "willing to join a unity government led by Eisenkot, a government based on an alliance of those who serve".
Netanyahu said he was making the proposal of a unity government because of "the magnitude of the existential danger and the possibility that a government will be formed that does not have the capacity to deal with this danger".
"If Likud is ready for genuine unity, I am ready to assess the seriousness of its intentions over the next 24 hours," Eisenkot said in response.
Yashar's leader said negotiations would be on the "detailed proposal" sent to Netanyahu last Sunday. Eisenkot added that "to this very moment, we have received no response".
On Friday, Eisenkot accused Likud of "stalling" and claimed the party had not put forward any concrete proposals over the past two weeks.
He went on to ask if Likud was serious about negotiations - with Netanyahu's offer coming hours later on Saturday.
No political party in Israel has ever won an outright majority, meaning all governments have been coalitions.
In the period 2019 to 2022, one of the most politically fractured in Israeli politics, there were five separate elections as Netanyahu and his rivals struggled time and again to co-operate.
- Published30 October
- Published3 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmd7122nrnygo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-29T04:12:53+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/db77/live/eabc95a0-eb98-11f1-bdd0-e527ae0222ff.jpg",
    readTime: 9,
  },
  {
    id: "google-halts-illegal-construction-of-bel-98f692d1",
    title: "Google halts 'illegal construction' of Belgian AI data centre",
    titleJa: "Google halts 'illegal construction' of Belgian AI data centre",
    summaryJa: "The legal row comes as global backlash against data centres grows over environmental concerns.",
    bodyOriginal: `Google halts 'illegal construction' of Belgian AI data centre
- Published
Google has halted what Belgian authorities called the "illegal construction" of an artificial intelligence (AI) data centre.
The US technology company said it had paused the works in Farciennes "pending additional guidance".
The firm is accused of not having the correct planning permission - a "major offence", according to Wallonia government spokesperson Nicolas Yernaux.
In a statement, Google said "we have operated in Belgium for over 15 years and remain committed to complying with local laws".
There is a growing backlash against the construction of the data centres at the heart of the AI boom over concerns about the amount of energy they consume.
This particular project has been locked in litigation for months after Google applied to amend the terms of its planning permission.
According to local media, the tech company sought to change its proposed cooling system from air cooling to a method which would draw water from the nearby River Sambre.
Regional officials refused this application, however work on the site continued, prompting concerns by people living nearby and environmental groups.
"That Google continues to build without a permit is disrespectful to the environment, local residents, and the law," said Joeri Thijs from Greenpeace Belgium.
"The consequences of the climate crisis will only increase. In this context, the construction of energy-guzzling data centres cannot remain under the radar," he added.
A court hearing is scheduled to hear the case in the new year.
There are around 13,500 data centres around the world with 54 located in Belgium, according to Data Center Map which tracks operational and pre-operational sites.
The US has more than 5,200 such centres, the most of any country. Their proliferation became a hot topic during the mid-term elections with three states electing Democrat senators and governors who called for tighter regulation on data centres.
Related topics
- Published6 November
- Published3 November`,
    bodyJa: `Google halts 'illegal construction' of Belgian AI data centre
- Published
Google has halted what Belgian authorities called the "illegal construction" of an artificial intelligence (AI) data centre.
The US technology company said it had paused the works in Farciennes "pending additional guidance".
The firm is accused of not having the correct planning permission - a "major offence", according to Wallonia government spokesperson Nicolas Yernaux.
In a statement, Google said "we have operated in Belgium for over 15 years and remain committed to complying with local laws".
There is a growing backlash against the construction of the data centres at the heart of the AI boom over concerns about the amount of energy they consume.
This particular project has been locked in litigation for months after Google applied to amend the terms of its planning permission.
According to local media, the tech company sought to change its proposed cooling system from air cooling to a method which would draw water from the nearby River Sambre.
Regional officials refused this application, however work on the site continued, prompting concerns by people living nearby and environmental groups.
"That Google continues to build without a permit is disrespectful to the environment, local residents, and the law," said Joeri Thijs from Greenpeace Belgium.
"The consequences of the climate crisis will only increase. In this context, the construction of energy-guzzling data centres cannot remain under the radar," he added.
A court hearing is scheduled to hear the case in the new year.
There are around 13,500 data centres around the world with 54 located in Belgium, according to Data Center Map which tracks operational and pre-operational sites.
The US has more than 5,200 such centres, the most of any country. Their proliferation became a hot topic during the mid-term elections with three states electing Democrat senators and governors who called for tighter regulation on data centres.
Related topics
- Published6 November
- Published3 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c9m2jz4vnmreo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-29T02:28:05+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9724/live/16d95450-eb87-11f1-931d-d5519b9b6f5c.jpg",
    readTime: 5,
  },
  {
    id: "taiwan-s-opposition-fends-off-beijing-cr-39770b2c",
    title: "Taiwan's opposition fends off Beijing critic to hold Taipei mayoralty",
    titleJa: "Taiwan's opposition fends off Beijing critic to hold Taipei mayoralty",
    summaryJa: "But the ruling DPP, a party which Beijing views as separatists, won in other areas considered strongholds for the opposition.",
    bodyOriginal: `Taiwan's opposition fends off Beijing critic to hold Taipei mayoralty
- Published
Taiwan's main opposition party held key mayoral seats in Taipei, but posted significant losses elsewhere in crucial local elections on Saturday.
Chiang Wan-an of the Kuomintang (KMT), which favours closer ties with China, won nearly 54% of the vote in Taipei's keenly watched race, beating the ruling party's Puma Shen, a former activist under sanctions by Beijing.
But Shen said the outcome was still a "victory for democracy", with his Democratic Progressive Party (DPP) winning in areas seen as KMT strongholds.
The results will not impact policy towards China, which claims Taiwan as its territory, but are seen as a gauge of party support ahead of presidential elections due in early 2028.
Chiang fended off a considerable challenge from the DPP's Shen, who leveraged social media to mount an innovative campaign focused on local issues, including affordable housing and public transport.
The DPP has not held the Taipei mayor position for nearly three decades, so a victory for Shen, a former civil defence activist, would have been a major upset.
Conceding defeat, he said: "There will be times we succeed, and there will be times we fail, but we will carry forward Taiwan's courage and spirit, it will not decline."
"It's a shame," one Shen supporter at his campaign rally told BBC Chinese. "But I think he has shown us a new way of doing politics."
In the run-up to the vote, Beijing had called Shen a "danger to stability" in the Taiwan Strait. The DPP was also repeatedly targeted with AI videos spreading false claims about Shen and the party leader, President Lai Ching-te, BBC Verify found.
Deepfakes appeared to show Shen using drugs, while others sought to undermine or ridicule politicians by showing them in children's clothing.
The Chinese Communist Party (CCP) refuses to engage with the DPP, which it views as separatists.
Although bread-and-butter issues were the focus of local elections across Taiwan, they took place against a backdrop of persistent military pressure from Beijing, which routinely encircles the island with fighter jets and warships.
Beijing has "dodged their worst nightmare" of having Taipei run by the DPP and Puma Shen, said William Yang, Senior Northeast Asia Analyst at the International Crisis Group.
In its first statement since the vote, China's Taiwan Affairs Office said: "No matter how Taiwan's political landscape changes... It cannot stop the historical trend that the motherland must and will inevitably be reunified."
Taiwan's Mainland Affairs Council, the part of Taiwan's government that manages relations with Beijing, called on the CCP to engage with its democratically elected government with "no preconditions and equal dignity".
Speaking through tears at his own campaign event, Chiang said that the residents of Taipei had used their vote "to endorse the city government's performance".
He added that the result showed that a "silent majority" in Taipei wanted "stability, prosperity and practical solutions to problems, rather than political noise and division".
A Chiang supporter told BBC Chinese: "I feel really emotional... The last four years were only his first term, so we needed to get him re-elected so he can continue his policies."
However, Chiang triumphed with a much-reduced majority from his initial victory four years ago, when he won with more than 67% of the vote.
His reduced majority underscores a challenging picture for the KMT across Taiwan, which was defeated in areas historically considered strongholds for the party.
The party lost in the central city of Taichung, whose outgoing KMT mayor, Lu Shiow-yen, had served a maximum eight years in office and is considered a leading contender for her party's nomination for president.
Liu's inability to hand her Taichung mayor role to a KMT successor will jeopardise her chances of securing her party's nomination, as well as exacerbating party infighting, Yang said.
"Beijing will have to closely monitor the power struggle in the KMT in the coming months and then determine whether they need to recalibrate their approach toward dealing with the 2028 presidential election," Yang said.
Incumbent DPP president Lai Ching-te, who Beijing also views as a "separatist", is widely expected to run for a second term in the next presidential election scheduled for early 2028.
But Lev Nachman, an associate professor at National Taiwan University who researches Taiwanese politics, said the DPP not winning in Taipei does "take the wind out of [Lai Ching-te's] re-election sails".
"Interestingly, I think everyone is a little bit disappointed with the results," he said.
Additional reporting by Evelyn Yang and Phoebe Kong.`,
    bodyJa: `Taiwan's opposition fends off Beijing critic to hold Taipei mayoralty
- Published
Taiwan's main opposition party held key mayoral seats in Taipei, but posted significant losses elsewhere in crucial local elections on Saturday.
Chiang Wan-an of the Kuomintang (KMT), which favours closer ties with China, won nearly 54% of the vote in Taipei's keenly watched race, beating the ruling party's Puma Shen, a former activist under sanctions by Beijing.
But Shen said the outcome was still a "victory for democracy", with his Democratic Progressive Party (DPP) winning in areas seen as KMT strongholds.
The results will not impact policy towards China, which claims Taiwan as its territory, but are seen as a gauge of party support ahead of presidential elections due in early 2028.
Chiang fended off a considerable challenge from the DPP's Shen, who leveraged social media to mount an innovative campaign focused on local issues, including affordable housing and public transport.
The DPP has not held the Taipei mayor position for nearly three decades, so a victory for Shen, a former civil defence activist, would have been a major upset.
Conceding defeat, he said: "There will be times we succeed, and there will be times we fail, but we will carry forward Taiwan's courage and spirit, it will not decline."
"It's a shame," one Shen supporter at his campaign rally told BBC Chinese. "But I think he has shown us a new way of doing politics."
In the run-up to the vote, Beijing had called Shen a "danger to stability" in the Taiwan Strait. The DPP was also repeatedly targeted with AI videos spreading false claims about Shen and the party leader, President Lai Ching-te, BBC Verify found.
Deepfakes appeared to show Shen using drugs, while others sought to undermine or ridicule politicians by showing them in children's clothing.
The Chinese Communist Party (CCP) refuses to engage with the DPP, which it views as separatists.
Although bread-and-butter issues were the focus of local elections across Taiwan, they took place against a backdrop of persistent military pressure from Beijing, which routinely encircles the island with fighter jets and warships.
Beijing has "dodged their worst nightmare" of having Taipei run by the DPP and Puma Shen, said William Yang, Senior Northeast Asia Analyst at the International Crisis Group.
In its first statement since the vote, China's Taiwan Affairs Office said: "No matter how Taiwan's political landscape changes... It cannot stop the historical trend that the motherland must and will inevitably be reunified."
Taiwan's Mainland Affairs Council, the part of Taiwan's government that manages relations with Beijing, called on the CCP to engage with its democratically elected government with "no preconditions and equal dignity".
Speaking through tears at his own campaign event, Chiang said that the residents of Taipei had used their vote "to endorse the city government's performance".
He added that the result showed that a "silent majority" in Taipei wanted "stability, prosperity and practical solutions to problems, rather than political noise and division".
A Chiang supporter told BBC Chinese: "I feel really emotional... The last four years were only his first term, so we needed to get him re-elected so he can continue his policies."
However, Chiang triumphed with a much-reduced majority from his initial victory four years ago, when he won with more than 67% of the vote.
His reduced majority underscores a challenging picture for the KMT across Taiwan, which was defeated in areas historically considered strongholds for the party.
The party lost in the central city of Taichung, whose outgoing KMT mayor, Lu Shiow-yen, had served a maximum eight years in office and is considered a leading contender for her party's nomination for president.
Liu's inability to hand her Taichung mayor role to a KMT successor will jeopardise her chances of securing her party's nomination, as well as exacerbating party infighting, Yang said.
"Beijing will have to closely monitor the power struggle in the KMT in the coming months and then determine whether they need to recalibrate their approach toward dealing with the 2028 presidential election," Yang said.
Incumbent DPP president Lai Ching-te, who Beijing also views as a "separatist", is widely expected to run for a second term in the next presidential election scheduled for early 2028.
But Lev Nachman, an associate professor at National Taiwan University who researches Taiwanese politics, said the DPP not winning in Taipei does "take the wind out of [Lai Ching-te's] re-election sails".
"Interestingly, I think everyone is a little bit disappointed with the results," he said.
Additional reporting by Evelyn Yang and Phoebe Kong.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c58j4mw1ndwyo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-29T02:17:31+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/0581/live/5cbbafc0-eb93-11f1-a094-5fdc692f3e33.jpg",
    readTime: 10,
  },
  {
    id: "they-just-kept-killing-ex-president-s-m-3400a04d",
    title: "'They just kept killing': Ex-president's murder trial to re-open memories of violent drug war",
    titleJa: "'They just kept killing': Ex-president's murder trial to re-open memories of violent drug war",
    summaryJa: "It offers thousands of victims of Rodrigo Duterte's anti-drug campaign the accountability denied since the killings began.",
    bodyOriginal: `'They just kept killing': Ex-president Duterte's murder trial re-opens memories of his violent drug war
- Published
When the International Criminal Court opens the trial of former Philippines president Rodrigo Duterte on Monday for crimes against humanity, it will also open the lid on one of the most violent and divisive episodes in the country's history.
Duterte's supporters – and he is still popular – argue that he should not even be at The Hague, accusing the current government of President Ferdinand Marcos of selling out national sovereignty by sending him to a foreign court.
But for the families of the thousands of victims of Duterte's anti-drug campaign, the trial brings the comfort of accountability and public acknowledgement of their suffering, which they have been denied in the Philippines in the 10 years since the killings began.
Duterte, 81, is charged with three counts of murder and attempted murder during his anti-drugs campaign, in which thousands of alleged dealers were shot and killed. Many families say their relatives were innocent.
The tears stream down Leonila Ignacio's face as she recalls the day her 15-year-old daughter Princess disappeared seven years ago. She had agreed to meet us in the chapel of a church foundation in Manila, because she does not feel safe talking about it near her home. In the bitterly polarised political climate of the Philippines victims' families have often been attacked and threatened on social media.
Princess had gone to meet a group of boys, and was seen on a CCTV video being rounded up and bundled into a police vehicle. When she checked with the police they denied taking her. She says she got no help at all.
"It was so hard back then. You feel you are going crazy, you just want to give up, but you can't because there's a life you're fighting for. Even if they showed just the body of my child… it is so hard. I still carry it with me, it still hurts. Even if I want to, I cannot hold back the tears."
She is accompanied by Randy Delos Santos, whose 17-year-old nephew Kian was shot dead by police in August 2017.
His was one of the very few cases of killings in the drug war which was properly investigated, thanks to overwhelming evidence that the police had shot him while he was unarmed and in their custody. Three police officers were convicted of his murder. Yet his uncle is still grateful to see Duterte on trial at The Hague.
"Thank goodness there is a court that paid attention. Thank goodness there are people willing to help, to see that widespread killings happened here in the Philippines. That someone in power abused their authority and used it to violate the human rights of their citizens."
He said he too had to investigate Kian's murder by himself, with little help from the police.
For those of us who reported the drug war, it was one of the most distressing stories we had ever covered. The bodies started turning up pretty much from the day Duterte was sworn in as president in 2016.
On the campaign trail he had made a series of blood-curdling pledges, saying he would kill 100,000 criminals and fatten the fish in Manila Bay with their bodies.
But many people assumed this was just his tough-man image talking, that he would not try to scale up the brutal anti-crime policies he had implemented as mayor of the southern city of Davao, earning him the nickname "The Punisher".
The killings were carried out by police officers on so-called tokhang, or door-knocking operations, against those suspected of using or dealing narcotics.
Invariably these would result in the targets being shot dead, the police claiming they had resisted arrest, or fought back. Then there were the hit squads, ununiformed assassins usually on motorbikes, hired either by the police or drug syndicates, who would shoot victims as they drove past.
In 2016 I interviewed a young woman who had been recruited as an assassin by a corrupt police officer who was involved in the drug trade. She said she had killed five people in the three months since Duterte's election.
She was clearly distressed by what she was doing – she had been forced into doing it to get her husband out of jail, she said. At the time she was going into hiding in fear for her life. We have never been able to find out what happened to her after that.
At times it seemed the killing was getting out of control. The police appeared to be trying to meet quotas. The president, far from restraining them, urged them to carry on, and not to worry about legal repercussions. I will be the one who will go to jail for you, he told them.
When 32 were killed in a single night in Bulacan, a province north of Manila, in August 2017, Duterte said he would like to see 32 killed every night. At one point he compared himself to Adolf Hitler.
The ICC has charged him in relation to the deaths of 76 people, though prosecutors say these should be seen as examples from a much wider pattern of killings. The cases date back to before his election as president, to his time in office in Davao where he is alleged to have run death squads.
As president, Duterte withdrew the Philippines from the ICC in March 2019. But the court says it still has jurisdiction over alleged crimes committed before that date, and that the failure of the Philippines to investigate and prosecute those responsible for the mass killings during the drug war gives it the authority, as a "court of last resort", to try them at The Hague.
Duterte has denied the charges, his lawyers arguing the death toll during the drug campaign was caused by excessive police enforcement, not an official policy of killing drug users and dealers.
He is the first Asian leader to be tried at the ICC, and if found guilty, would be the first former head of state or government to be convicted there. Yet the case remains very controversial in the Philippines.
The way he was taken to The Hague outraged his supporters. He was whisked by police officers onto a private jet at Manila airport in March last year, after returning from a trip to Hong Kong, right after the ICC indictment was made public.
The Duterte family had formed an alliance with the Marcoses to fight the 2022 election, winning Ferdinand Marcos Jr the presidency and Sara Duterte, Rodrigo's daughter, the vice-presidency.
But by last year the partnership had broken down, each side trading scathing attacks on the other. The Dutertes believe that the extradition was a purely political manoeuvre by the Marcos administration to weaken them.
This argument, tapping into public sympathy for the ageing ex-president, probably helped pro-Duterte candidates in the mid-term election for the Philippines Congress last year, and is still used by Sara Duterte, who is widely considered a front-runner for the next presidential election in 2028.
Even though they exacted a shockingly high human toll, Duterte's drug policies remain popular in much of the country. That makes accountability for the thousands of deaths difficult.
"When we post something about a mother whose child was killed, most of the reactions on Facebook are laughing emojis. It drives me crazy just looking at it," says former journalist and human rights campaigner Carlos Conde. Speaking to us at the office of the newly created Truth Commission, he described how much online hostility the families of the victims received.
"There's not a lot of remorse expressed over what Duterte did. In fact, if you just look at social media and how people talk about the drug war comparing then and now, you still see that."
The Truth Commission is trying to document every killing. So far they have listed 8,320 between 2016 and 2022, when Duterte left office. But they believe there are many thousands more. The records were bad, Conde says. Even some of the death certificates are fraudulent.
I returned to a neighbourhood in central Manila I had visited in 2016. Back then I found wide support for Duterte and his drug campaign among the residents, but also some unease.
The local administrator had told me that most of the users and dealers were local pedicab drivers, and that he had tried to save their lives by getting them to register as addicts. But he also worried that once they were on an official list, this could make them even more of a target.
I asked his replacement, Rosauro Almario, whether the drug war had worked in her district. It did reduce the drug problem, she said, though as a Christian she felt there were more humane ways of dealing with addicts.
Sentiment among residents had not changed much either. Most people we spoke to believed Duterte's approach had helped clean up the neighbourhood, but among the pedicab drivers there was a different feeling. It was bad, said one man – if you were rich, you lived, if you were poor, you died.
That is one of the strongest indictments of Duterte's drug campaign, that it was in effect a war on the poor.
In a riverside community of tiny dwellings made from discarded plywood and cardboard I met Jesusa, a 68-year-old woman whose son Frederick was detained by police in December 2016 in front of the church. When his body was found later, it was tied up with wire. He had been shot dead. There was no investigation.
"They wanted everyone dead," she said, "because they got promoted. We even heard that from the police. Their rank goes up, and there's extra money. So they just kept killing and killing. Many were even thrown into the river. Even those who were still alive, thrashing in the water, they wouldn't survive because they put weights on them. And right there by the bridge, we'd hear the gunshots."
On 30 November Jesusa plans to watch the start of the trial when it is broadcast live. She does not have a television, so she will watch on a neighbour's set.
"What I pray is that he gets punished too. That's my prayer to God – that whatever debt he has, he pays for it."
Related topics
- Published26 August 2016
- Published26 August 2016`,
    bodyJa: `'They just kept killing': Ex-president Duterte's murder trial re-opens memories of his violent drug war
- Published
When the International Criminal Court opens the trial of former Philippines president Rodrigo Duterte on Monday for crimes against humanity, it will also open the lid on one of the most violent and divisive episodes in the country's history.
Duterte's supporters – and he is still popular – argue that he should not even be at The Hague, accusing the current government of President Ferdinand Marcos of selling out national sovereignty by sending him to a foreign court.
But for the families of the thousands of victims of Duterte's anti-drug campaign, the trial brings the comfort of accountability and public acknowledgement of their suffering, which they have been denied in the Philippines in the 10 years since the killings began.
Duterte, 81, is charged with three counts of murder and attempted murder during his anti-drugs campaign, in which thousands of alleged dealers were shot and killed. Many families say their relatives were innocent.
The tears stream down Leonila Ignacio's face as she recalls the day her 15-year-old daughter Princess disappeared seven years ago. She had agreed to meet us in the chapel of a church foundation in Manila, because she does not feel safe talking about it near her home. In the bitterly polarised political climate of the Philippines victims' families have often been attacked and threatened on social media.
Princess had gone to meet a group of boys, and was seen on a CCTV video being rounded up and bundled into a police vehicle. When she checked with the police they denied taking her. She says she got no help at all.
"It was so hard back then. You feel you are going crazy, you just want to give up, but you can't because there's a life you're fighting for. Even if they showed just the body of my child… it is so hard. I still carry it with me, it still hurts. Even if I want to, I cannot hold back the tears."
She is accompanied by Randy Delos Santos, whose 17-year-old nephew Kian was shot dead by police in August 2017.
His was one of the very few cases of killings in the drug war which was properly investigated, thanks to overwhelming evidence that the police had shot him while he was unarmed and in their custody. Three police officers were convicted of his murder. Yet his uncle is still grateful to see Duterte on trial at The Hague.
"Thank goodness there is a court that paid attention. Thank goodness there are people willing to help, to see that widespread killings happened here in the Philippines. That someone in power abused their authority and used it to violate the human rights of their citizens."
He said he too had to investigate Kian's murder by himself, with little help from the police.
For those of us who reported the drug war, it was one of the most distressing stories we had ever covered. The bodies started turning up pretty much from the day Duterte was sworn in as president in 2016.
On the campaign trail he had made a series of blood-curdling pledges, saying he would kill 100,000 criminals and fatten the fish in Manila Bay with their bodies.
But many people assumed this was just his tough-man image talking, that he would not try to scale up the brutal anti-crime policies he had implemented as mayor of the southern city of Davao, earning him the nickname "The Punisher".
The killings were carried out by police officers on so-called tokhang, or door-knocking operations, against those suspected of using or dealing narcotics.
Invariably these would result in the targets being shot dead, the police claiming they had resisted arrest, or fought back. Then there were the hit squads, ununiformed assassins usually on motorbikes, hired either by the police or drug syndicates, who would shoot victims as they drove past.
In 2016 I interviewed a young woman who had been recruited as an assassin by a corrupt police officer who was involved in the drug trade. She said she had killed five people in the three months since Duterte's election.
She was clearly distressed by what she was doing – she had been forced into doing it to get her husband out of jail, she said. At the time she was going into hiding in fear for her life. We have never been able to find out what happened to her after that.
At times it seemed the killing was getting out of control. The police appeared to be trying to meet quotas. The president, far from restraining them, urged them to carry on, and not to worry about legal repercussions. I will be the one who will go to jail for you, he told them.
When 32 were killed in a single night in Bulacan, a province north of Manila, in August 2017, Duterte said he would like to see 32 killed every night. At one point he compared himself to Adolf Hitler.
The ICC has charged him in relation to the deaths of 76 people, though prosecutors say these should be seen as examples from a much wider pattern of killings. The cases date back to before his election as president, to his time in office in Davao where he is alleged to have run death squads.
As president, Duterte withdrew the Philippines from the ICC in March 2019. But the court says it still has jurisdiction over alleged crimes committed before that date, and that the failure of the Philippines to investigate and prosecute those responsible for the mass killings during the drug war gives it the authority, as a "court of last resort", to try them at The Hague.
Duterte has denied the charges, his lawyers arguing the death toll during the drug campaign was caused by excessive police enforcement, not an official policy of killing drug users and dealers.
He is the first Asian leader to be tried at the ICC, and if found guilty, would be the first former head of state or government to be convicted there. Yet the case remains very controversial in the Philippines.
The way he was taken to The Hague outraged his supporters. He was whisked by police officers onto a private jet at Manila airport in March last year, after returning from a trip to Hong Kong, right after the ICC indictment was made public.
The Duterte family had formed an alliance with the Marcoses to fight the 2022 election, winning Ferdinand Marcos Jr the presidency and Sara Duterte, Rodrigo's daughter, the vice-presidency.
But by last year the partnership had broken down, each side trading scathing attacks on the other. The Dutertes believe that the extradition was a purely political manoeuvre by the Marcos administration to weaken them.
This argument, tapping into public sympathy for the ageing ex-president, probably helped pro-Duterte candidates in the mid-term election for the Philippines Congress last year, and is still used by Sara Duterte, who is widely considered a front-runner for the next presidential election in 2028.
Even though they exacted a shockingly high human toll, Duterte's drug policies remain popular in much of the country. That makes accountability for the thousands of deaths difficult.
"When we post something about a mother whose child was killed, most of the reactions on Facebook are laughing emojis. It drives me crazy just looking at it," says former journalist and human rights campaigner Carlos Conde. Speaking to us at the office of the newly created Truth Commission, he described how much online hostility the families of the victims received.
"There's not a lot of remorse expressed over what Duterte did. In fact, if you just look at social media and how people talk about the drug war comparing then and now, you still see that."
The Truth Commission is trying to document every killing. So far they have listed 8,320 between 2016 and 2022, when Duterte left office. But they believe there are many thousands more. The records were bad, Conde says. Even some of the death certificates are fraudulent.
I returned to a neighbourhood in central Manila I had visited in 2016. Back then I found wide support for Duterte and his drug campaign among the residents, but also some unease.
The local administrator had told me that most of the users and dealers were local pedicab drivers, and that he had tried to save their lives by getting them to register as addicts. But he also worried that once they were on an official list, this could make them even more of a target.
I asked his replacement, Rosauro Almario, whether the drug war had worked in her district. It did reduce the drug problem, she said, though as a Christian she felt there were more humane ways of dealing with addicts.
Sentiment among residents had not changed much either. Most people we spoke to believed Duterte's approach had helped clean up the neighbourhood, but among the pedicab drivers there was a different feeling. It was bad, said one man – if you were rich, you lived, if you were poor, you died.
That is one of the strongest indictments of Duterte's drug campaign, that it was in effect a war on the poor.
In a riverside community of tiny dwellings made from discarded plywood and cardboard I met Jesusa, a 68-year-old woman whose son Frederick was detained by police in December 2016 in front of the church. When his body was found later, it was tied up with wire. He had been shot dead. There was no investigation.
"They wanted everyone dead," she said, "because they got promoted. We even heard that from the police. Their rank goes up, and there's extra money. So they just kept killing and killing. Many were even thrown into the river. Even those who were still alive, thrashing in the water, they wouldn't survive because they put weights on them. And right there by the bridge, we'd hear the gunshots."
On 30 November Jesusa plans to watch the start of the trial when it is broadcast live. She does not have a television, so she will watch on a neighbour's set.
"What I pray is that he gets punished too. That's my prayer to God – that whatever debt he has, he pays for it."
Related topics
- Published26 August 2016
- Published26 August 2016`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqlym41jnezgo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-28T23:14:55+00:00",
    category: "自動車",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/6e29/live/615389e0-ea3f-11f1-9fc4-ef897a334b75.jpg",
    readTime: 10,
  },
  {
    id: "trump-backed-world-liberty-financial-bla-3c2b5dd1",
    title: "Trump-backed World Liberty Financial blames Binance after crypto token falls more than 50%",
    titleJa: "Trump-backed World Liberty Financial blames Binance after crypto token falls more than 50%",
    summaryJa: "A cryptocurrency tied to the Trump family-backed World Liberty Financial has lost more than half of its value over the past day.",
    bodyOriginal: `World Liberty Financial, the cryptocurrency company backed by President Donald Trump and his family, blamed digital currency exchange Binance on Saturday after its token lost more than half its value.
World Liberty's so-called governance token, WLFI, last traded at about $0.016, down more than 50% from $0.037 a day earlier, according to data from CoinMarketCap.
The token traded above $0.30 in September 2025, according to Reuters. Unlike stocks, cryptocurrencies trade 24 hours a day, seven days a week.
World Liberty said in a social media post that Binance had automatically settled and closed perpetual futures contracts linked to the asset, prompting the plunge.
Binance later said in its own post that it was "aware of the reports regarding WLFI perpetual futures positions… [and] is actively reviewing the market activity and execution data." The exchange sometimes closes positions when trading activity is particularly volatile and volume is thin, among other reasons, according to its website.
Binance's founder, Changpeng "CZ" Zhao, was pardoned by Trump in October 2025 after pleading guilty in 2023 to charges that he enabled money laundering during his time leading the company.
The selloff in WLFI comes a month after a lawsuit was filed accusing Trump and World Liberty of "corruptly profiting" off more than $2 billion in digital currency-related deals, violating constitutional restrictions on accepting foreign money.
World Liberty called the suit's claims meritless and said it complies with U.S. law. The White House said there are no conflicts of interest.
Months earlier, Chinese billionaire Justin Sun — a crypto investor and former World Liberty advisor — sued the company, alleging it prevented him from selling his tokens after they became tradable. The suit kicked off an ongoing legal spat between Sun and the Trump family.
In a post on X, Sun claimed Saturday's WLFI plunge was "yet another instance of insiders borrowing in a circular fashion to cash out, selling in violation of the rules, unlawfully freezing investors' assets, and defrauding investors." He called on regulators and law enforcement agencies to take action against World Liberty.
World Liberty and the White House did not immediately respond to a request for comment.
World Liberty, launched in 2024, operates the WLFI token and the USD1 stablecoin. An entity affiliated with Trump and his family owns about 38% of the company.
The crypto business has been highly lucrative for Trump, even as WLFI investors have suffered steep losses. Trump reported more than $1.4 billion in crypto income in his 2025 annual financial disclosure, including nearly $800 million tied to World Liberty.`,
    bodyJa: `World Liberty Financial, the cryptocurrency company backed by President Donald Trump and his family, blamed digital currency exchange Binance on Saturday after its token lost more than half its value.
World Liberty's so-called governance token, WLFI, last traded at about $0.016, down more than 50% from $0.037 a day earlier, according to data from CoinMarketCap.
The token traded above $0.30 in September 2025, according to Reuters. Unlike stocks, cryptocurrencies trade 24 hours a day, seven days a week.
World Liberty said in a social media post that Binance had automatically settled and closed perpetual futures contracts linked to the asset, prompting the plunge.
Binance later said in its own post that it was "aware of the reports regarding WLFI perpetual futures positions… [and] is actively reviewing the market activity and execution data." The exchange sometimes closes positions when trading activity is particularly volatile and volume is thin, among other reasons, according to its website.
Binance's founder, Changpeng "CZ" Zhao, was pardoned by Trump in October 2025 after pleading guilty in 2023 to charges that he enabled money laundering during his time leading the company.
The selloff in WLFI comes a month after a lawsuit was filed accusing Trump and World Liberty of "corruptly profiting" off more than $2 billion in digital currency-related deals, violating constitutional restrictions on accepting foreign money.
World Liberty called the suit's claims meritless and said it complies with U.S. law. The White House said there are no conflicts of interest.
Months earlier, Chinese billionaire Justin Sun — a crypto investor and former World Liberty advisor — sued the company, alleging it prevented him from selling his tokens after they became tradable. The suit kicked off an ongoing legal spat between Sun and the Trump family.
In a post on X, Sun claimed Saturday's WLFI plunge was "yet another instance of insiders borrowing in a circular fashion to cash out, selling in violation of the rules, unlawfully freezing investors' assets, and defrauding investors." He called on regulators and law enforcement agencies to take action against World Liberty.
World Liberty and the White House did not immediately respond to a request for comment.
World Liberty, launched in 2024, operates the WLFI token and the USD1 stablecoin. An entity affiliated with Trump and his family owns about 38% of the company.
The crypto business has been highly lucrative for Trump, even as WLFI investors have suffered steep losses. Trump reported more than $1.4 billion in crypto income in his 2025 annual financial disclosure, including nearly $800 million tied to World Liberty.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/28/trump-world-liberty-wlfi-token-binance.html",
    publishedAt: "2026-11-28T21:25:53+00:00",
    category: "貿易",
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
    readTime: 7,
  },
  {
    id: "my-husband-spent-80-000-on-a-boat-yet-sa-03dd52b6",
    title: "My husband spent $80,000 on a boat, yet says my plans for a $100,000 pottery studio are irresponsible. Who’s right?",
    titleJa: "My husband spent $80,000 on a boat, yet says my plans for a $100,000 pottery studio are irresponsible. Who’s right?",
    summaryJa: "“We have $2.9 million in retirement accounts. That includes some money that we inherited about 10 years ago.”",
    bodyOriginal: `“We have $2.9 million in retirement accounts. That includes some money that we inherited about 10 years ago.”`,
    bodyJa: `“We have $2.9 million in retirement accounts. That includes some money that we inherited about 10 years ago.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/my-husband-spent-80-000-on-a-boat-yet-says-my-plans-for-a-100-000-pottery-studio-are-irresponsible-whos-right-1a69436a?mod=mw_rss_topstories",
    publishedAt: "2026-11-28T18:15:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-13717696",
    readTime: 2,
  },
  {
    id: "argentina-s-bid-to-stop-falklands-oil-dr-c1977897",
    title: "Argentina's bid to stop Falklands oil drilling rejected",
    titleJa: "Argentina's bid to stop Falklands oil drilling rejected",
    summaryJa: "A joint venture between UK-Israeli companies is set to start exploring for oil and gas, but Argentina sought to block it as part of its claim to sovereignty.",
    bodyOriginal: `Argentina's bid to stop Falklands oil drilling rejected
- Published
Argentina's bid to block an oil exploration project near the Falkland Islands has been rejected by a UN-backed international tribunal.
The Argentinian government had called for the Sea Lion venture to be halted as it claimed there was an ongoing dispute over the sovereignty of the Falklands, a British overseas territory. The UK has repeatedly rejected that claim.
Speaking on Saturday, the president of the International Tribunal for the Law of the Sea said it was the wrong court to rule on questions of sovereignty. The decision was upheld in a vote 18-3.
After the ruling, Argentina's President Javier Milei said "this decision is not the final word" and declared "the Falkland Islands are Argentine".
Attorney General for England and Wales, Ellie Reeves, who presented the UK's legal arguments in Hamburg earlier this month, told the BBC the ruling was "really significant" and an "a clear win for the UK government".
Earlier, in a joint statement with Foreign Secretary Ed Miliband, Reeves urged Argentina to "end its wider economic pressure" against the territory: "Argentina sought to stop the Falkland Islanders making their own sovereign decisions and failed in this attempt."
The case is the latest diplomatic row between the UK and Argentina, which fought a 74-day war over the islands in 1982.
The Sea Lion oilfield, around 130 miles (209 km) from the Falkland Islands, contains an estimated 1.7 billion barrels of oil.
Two oil companies – Britain's Rockhopper Exploration and Israel's Navitas Petroleum – are due to begin extracting from the oilfield within two years, potentially generating huge revenues for the roughly 3,500 inhabitants of the islands.
But the Argentinian government claimed the marine environment of disputed maritime areas is protected by international law, arguing that while it believed there was a territorial dispute over the Falklands, nothing should be done that could change the situation - including the building of oil wells.
The UK responded that the Law of the Sea court had no jurisdiction over the issue, and that pausing the Sea Lion project could have huge economic consequences on the islands' local population and companies connected with the venture.
The tribunal's decision ultimately rested on its own powers - this was a territorial issue, and a maritime court was not the right place to hear the dispute.
Buenos Aires disagreed, writing in a statement after the decision that "Argentina did not ask the court to rule on sovereignty", but to apply the United Nations' sea laws to the UK over its "exploitation of our resources".
It also said that five individuals would face sanctions for their involvement in the oil drilling venture, something Milei had been threatening. The statement did not specify who the sanctions would be against.
"The message is clear: those who participate in the illegal exploitation of our resources will face the consequences," the statement said.
Professor Marc Weller, from the Chatham House think tank, told the BBC Argentina's legal challenge had "provisionally, but spectacularly, fallen at its first hurdle".
"While this is only a ruling in a preliminary phase of the case which may be heard more fully by an arbitral tribunal next year, this outcome casts doubts on the viability of the Argentina's claim in those proceedings," he added.
The 10-week war that was fought in 1982 started when Argentine forces landed on the Falklands to stake a territorial claim over the islands, as a British military task force fought to eject them.
The conflict led to the deaths of 255 British military personnel, three islanders and 649 Argentine military personnel.
Despite its defeat, Argentina has always maintained its right to the Falklands, and over the years, successive governments have pressed their claim with varying degrees of aggression and diplomacy.
The UK government has made clear that sovereignty remains with Britain and maintains that the island's population has a right to self-determination.
In a 2013 referendum, residents of the islands voted overwhelmingly to remain a British overseas territory - with 99.8% voting in favour and just three voting against.`,
    bodyJa: `Argentina's bid to stop Falklands oil drilling rejected
- Published
Argentina's bid to block an oil exploration project near the Falkland Islands has been rejected by a UN-backed international tribunal.
The Argentinian government had called for the Sea Lion venture to be halted as it claimed there was an ongoing dispute over the sovereignty of the Falklands, a British overseas territory. The UK has repeatedly rejected that claim.
Speaking on Saturday, the president of the International Tribunal for the Law of the Sea said it was the wrong court to rule on questions of sovereignty. The decision was upheld in a vote 18-3.
After the ruling, Argentina's President Javier Milei said "this decision is not the final word" and declared "the Falkland Islands are Argentine".
Attorney General for England and Wales, Ellie Reeves, who presented the UK's legal arguments in Hamburg earlier this month, told the BBC the ruling was "really significant" and an "a clear win for the UK government".
Earlier, in a joint statement with Foreign Secretary Ed Miliband, Reeves urged Argentina to "end its wider economic pressure" against the territory: "Argentina sought to stop the Falkland Islanders making their own sovereign decisions and failed in this attempt."
The case is the latest diplomatic row between the UK and Argentina, which fought a 74-day war over the islands in 1982.
The Sea Lion oilfield, around 130 miles (209 km) from the Falkland Islands, contains an estimated 1.7 billion barrels of oil.
Two oil companies – Britain's Rockhopper Exploration and Israel's Navitas Petroleum – are due to begin extracting from the oilfield within two years, potentially generating huge revenues for the roughly 3,500 inhabitants of the islands.
But the Argentinian government claimed the marine environment of disputed maritime areas is protected by international law, arguing that while it believed there was a territorial dispute over the Falklands, nothing should be done that could change the situation - including the building of oil wells.
The UK responded that the Law of the Sea court had no jurisdiction over the issue, and that pausing the Sea Lion project could have huge economic consequences on the islands' local population and companies connected with the venture.
The tribunal's decision ultimately rested on its own powers - this was a territorial issue, and a maritime court was not the right place to hear the dispute.
Buenos Aires disagreed, writing in a statement after the decision that "Argentina did not ask the court to rule on sovereignty", but to apply the United Nations' sea laws to the UK over its "exploitation of our resources".
It also said that five individuals would face sanctions for their involvement in the oil drilling venture, something Milei had been threatening. The statement did not specify who the sanctions would be against.
"The message is clear: those who participate in the illegal exploitation of our resources will face the consequences," the statement said.
Professor Marc Weller, from the Chatham House think tank, told the BBC Argentina's legal challenge had "provisionally, but spectacularly, fallen at its first hurdle".
"While this is only a ruling in a preliminary phase of the case which may be heard more fully by an arbitral tribunal next year, this outcome casts doubts on the viability of the Argentina's claim in those proceedings," he added.
The 10-week war that was fought in 1982 started when Argentine forces landed on the Falklands to stake a territorial claim over the islands, as a British military task force fought to eject them.
The conflict led to the deaths of 255 British military personnel, three islanders and 649 Argentine military personnel.
Despite its defeat, Argentina has always maintained its right to the Falklands, and over the years, successive governments have pressed their claim with varying degrees of aggression and diplomacy.
The UK government has made clear that sovereignty remains with Britain and maintains that the island's population has a right to self-determination.
In a 2013 referendum, residents of the islands voted overwhelmingly to remain a British overseas territory - with 99.8% voting in favour and just three voting against.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c84gnq3qq9rno?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-28T18:01:05+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1615/live/b6e6bd30-eb1d-11f1-8743-3f686b14075c.jpg",
    readTime: 10,
  },
  {
    id: "dozens-killed-in-myanmar-military-strike-e61e3dc8",
    title: "Dozens killed in Myanmar military strikes on wedding venue and school",
    titleJa: "Dozens killed in Myanmar military strikes on wedding venue and school",
    summaryJa: "Air strikes by Myanmar's military government have killed dozens of civilians across the South East Asian nation in recent days.",
    bodyOriginal: `Dozens killed in Myanmar military strikes on wedding venue and school
- Published
Air strikes by Myanmar's military have killed dozens of people across the South East Asian nation, including at a wedding venue and a school.
Rescuers said at least 21 were confirmed dead, and at least 35 others injured, at the wedding site in Moe Bye village, in the country's southern Shan state, on Saturday afternoon.
On Thursday at least 20 civilians were killed, including students, young monks and teachers, when an air strike hit a school at In Yon village, in central Myanmar's Magway region where resistance forces are active, according to Myanmar's exiled National Unity Government (NUG).
Myanmar's military-led government has not commented on the strikes.
The military also carried out air strikes in Mrauk-U town, in western Myanmar's Rakhine state, on Saturday evening.
At about 20:00 local time (13:30 GMT), a residential area in the town was bombed, reportedly killing more than 10 people and injuring about 20 others.
The area is controlled by the Arakan Army (AA) - one of the strongest ethnic armies fighting the country's military regime.
Military air strikes have been happening almost daily across the country since a coup in 2021 toppled the elected civilian government led by former leader Aung San Suu Kyi, resulting in a lengthy civil war.
Villages have been burned and ground offensives have been carried out by the military on areas it is unable to control, including territories controlled by the NUG and ethnic armed organisations.
The latest strikes come a week after Myanmar was found guilty of committing genocide against its Rohingya minority by the International Court of Justice (ICJ).
A 2017 military crackdown killed thousands and forced more than 700,000 to flee, but Myanmar denied committing genocide - saying its forces had responded to attacks by armed groups.
The verdict marked the first time a state had ever been found to have committed genocide by an international court.
- Published2 days ago
- Published4 days ago`,
    bodyJa: `Dozens killed in Myanmar military strikes on wedding venue and school
- Published
Air strikes by Myanmar's military have killed dozens of people across the South East Asian nation, including at a wedding venue and a school.
Rescuers said at least 21 were confirmed dead, and at least 35 others injured, at the wedding site in Moe Bye village, in the country's southern Shan state, on Saturday afternoon.
On Thursday at least 20 civilians were killed, including students, young monks and teachers, when an air strike hit a school at In Yon village, in central Myanmar's Magway region where resistance forces are active, according to Myanmar's exiled National Unity Government (NUG).
Myanmar's military-led government has not commented on the strikes.
The military also carried out air strikes in Mrauk-U town, in western Myanmar's Rakhine state, on Saturday evening.
At about 20:00 local time (13:30 GMT), a residential area in the town was bombed, reportedly killing more than 10 people and injuring about 20 others.
The area is controlled by the Arakan Army (AA) - one of the strongest ethnic armies fighting the country's military regime.
Military air strikes have been happening almost daily across the country since a coup in 2021 toppled the elected civilian government led by former leader Aung San Suu Kyi, resulting in a lengthy civil war.
Villages have been burned and ground offensives have been carried out by the military on areas it is unable to control, including territories controlled by the NUG and ethnic armed organisations.
The latest strikes come a week after Myanmar was found guilty of committing genocide against its Rohingya minority by the International Court of Justice (ICJ).
A 2017 military crackdown killed thousands and forced more than 700,000 to flee, but Myanmar denied committing genocide - saying its forces had responded to attacks by armed groups.
The verdict marked the first time a state had ever been found to have committed genocide by an international court.
- Published2 days ago
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm752q30q5leo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-28T16:53:20+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/567f/live/7b882a50-eb48-11f1-867f-2ba50c8646d5.jpg",
    readTime: 5,
  },
  {
    id: "we-are-living-in-perilous-times-if-nvidi-489c6655",
    title: "We are living in perilous times if Nvidia CEO Jensen Huang dictates your 401(k) balance",
    titleJa: "We are living in perilous times if Nvidia CEO Jensen Huang dictates your 401(k) balance",
    summaryJa: "Why did a futurist with Huang’s prescient vision build a company where all roads lead to him?",
    bodyOriginal: `Why did a futurist with Huang’s prescient vision build a company where all roads lead to him?`,
    bodyJa: `Why did a futurist with Huang’s prescient vision build a company where all roads lead to him?`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/we-are-living-in-perilous-times-if-nvidias-jensen-huang-dictates-your-401-k-balance-e0942d1e?mod=mw_rss_topstories",
    publishedAt: "2026-11-28T16:00:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-58425830",
    readTime: 2,
  },
  {
    id: "i-m-in-my-70s-and-buying-a-new-bmw-x1-sh-ac57e0bf",
    title: "I’m in my 70s and buying a new BMW X1. Should I put my only son on the title?",
    titleJa: "I’m in my 70s and buying a new BMW X1. Should I put my only son on the title?",
    summaryJa: "“Given my age, I never make a major new purchase without thinking about the future.”",
    bodyOriginal: `“Given my age, I never make a major new purchase without thinking about the future.”`,
    bodyJa: `“Given my age, I never make a major new purchase without thinking about the future.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/im-in-my-70s-and-buying-a-new-bmw-x1-should-i-put-my-only-son-on-the-title-25731040?mod=mw_rss_topstories",
    publishedAt: "2026-11-28T15:00:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-34995811",
    readTime: 2,
  },
  {
    id: "the-iran-war-could-shatter-rising-expect-11b20ec1",
    title: "The Iran war could shatter rising expectations of surplus oil supply in coming months",
    titleJa: "The Iran war could shatter rising expectations of surplus oil supply in coming months",
    summaryJa: "Oil prices have sold off in November as investors see a recovery in Middle East exports leading to surpluses for the first time since the war began.",
    bodyOriginal: `Crude oil prices have sold off sharply in November as investors see a recovery in Middle East exports tipping the market into a surplus for the first time since the Iran war began.
Brent crude futures, the international benchmark, are down about 20% after approaching wartime highs in late October when the contract hit $118 a barrel.
U.S. West Texas Intermediate has also fallen about 21% after topping $104 a barrel in the same period. Brent closed at $95.44 a barrel Friday while WTI settled at $83.08.
U.S. retail gasoline prices have fallen well below $4 a gallon and diesel has eased below $6 a gallon.
In October, investors were pricing in the risk of a major military escalation in the Persian Gulf after the U.S. midterm elections. But President Donald Trump has held back so far from launching renewed military strikes against Iran after the Democrats wiped out Republican congressional majorities.
The selloff this month has likely gone too far, Giovanni Staunovo, a strategist at UBS, wrote in a note clients. The market has become "too comfortable with the supply outlook," Staunovo said. "The rebound in Gulf exports should not be mistaken for a normalization of the oil market," the analyst said.
Fragile surplus
The International Energy Agency has forecast an oil surplus beginning in the fourth quarter. This would represent a major turning point nine months after the Iran war triggered the largest supply disruption in the history of the oil market.
Goldman Sachs sees a crude surplus of 2 million barrels per day in 2027 as Gulf producers continue to adapt their supply chains to war in the Middle East. Commodity and ship tracking firm Kpler sees oversupply of 3 million bpd next year.
"If the recovery in the Arabian Gulf region continues, we're going to have oversupply," said Bob McNally, president of Rapidan Energy and a former energy advisor to President George W. Bush.
But predictions of a surplus assume a sustained recovery in flows from the Middle East. The IEA also cautioned that downside risks "persist as attacks on shipping undermine maritime security."
"If pigs had wings, they'd fly," said David Goldwyn, who served as the State Department's special envoy for international energy under President Barack Obama, in reference to the surplus forecast.
The more likely scenario is that oil prices trade in a wide range through the end of Trump's term as the security situation in the Gulf remains volatile, McNally at Rapidan said. During periods of relative calm, crude will trade between $70 to $80, he said. Prices could spike well above $100 when the conflict escalates, he said.
"We think there will be more disruptions, more risk and that those surpluses won't materialize next year," McNally said.
Trump recently told Fox News that he might launch renewed strikes on Iran after the new year. A major military escalation in the region would lead to structurally higher prices, said Goldwyn, the Obama administration official. Iran would likely retaliate against U.S. strikes with attacks on ports, refineries or processing facilities, he said.
Market deficit
Crude exports from the Middle East have rebounded since the summer, though they have trended lower in recent weeks and remain well below pre-war levels as tankers in and around the Strait of Hormuz are attacked on a near daily basis.
At least 20 attacks on commercial ships have been reported this month, according to maritime security agencies. There were 35 such incidents in October, the highest level since the war began.
Middle east crude exports averaged 12.8 million barrels per day in the week ended Wednesday, about 24% below pre-war levels of 17 million bpd, according to Kpler data. Fuel shipments stood at 3.2 million bpd in the same period, down about 49% from 6.3 million bpd before the war.
Production has also increased in the Americas and demand has pulled back due to seasonal factors associated with the end of the summer driving season and refinery turnarounds, Goldwyn said.
Assuming a persistent surplus, JPMorgan forecasts Brent prices in the high $70s in the first half of 2027 before falling into the $60s in the second half of next year. Goldman Sachs sees Brent trading around $88 a barrel next year and WTI averaging about $78 barrel next year.
But Kpler warned the predicted surplus could easily tip into a deficit again if Iran or its Houthi allies bomb the United Arab Emirates export terminal at Fujairah or key Saudi infrastructure such as the kingdom's facilities at Ras Tanura, Yanbu or its East-West Pipeline.
Low inventories
Any further disruption to Mideast supplies would strike when the world's inventory buffers have already been drawn down to historic lows without time to restock them, Goldwyn said. The CEOs of ExxonMobil and Chevron have warned for months about the depletion of the world's oil stockpiles.
There is room to potentially release another 100 million barrels from the U.S. Strategic Petroleum Reserve and for the Europeans to deploy more refined products, Goldwyn said. But neither will be eager to dip into the reserves again, he said.
"If this looks like it's going to be a chronic situation, I think both the U.S and Europeans are going to be reluctant to draw on those reserves just to provide price relief," Goldwyn said.
China is also increasing its crude imports as the situation in the Middle East remains fragile, Staunovo at UBS said. Beijing's decision to dramatically cut its imports earlier this year was one of the major factors keeping prices from shooting even higher during the war.
"Together, these developments are contributing to a decline in oil on water and a tightening physical market," Staunovo said. "This supports our view that oil prices should recover from here."`,
    bodyJa: `Crude oil prices have sold off sharply in November as investors see a recovery in Middle East exports tipping the market into a surplus for the first time since the Iran war began.
Brent crude futures, the international benchmark, are down about 20% after approaching wartime highs in late October when the contract hit $118 a barrel.
U.S. West Texas Intermediate has also fallen about 21% after topping $104 a barrel in the same period. Brent closed at $95.44 a barrel Friday while WTI settled at $83.08.
U.S. retail gasoline prices have fallen well below $4 a gallon and diesel has eased below $6 a gallon.
In October, investors were pricing in the risk of a major military escalation in the Persian Gulf after the U.S. midterm elections. But President Donald Trump has held back so far from launching renewed military strikes against Iran after the Democrats wiped out Republican congressional majorities.
The selloff this month has likely gone too far, Giovanni Staunovo, a strategist at UBS, wrote in a note clients. The market has become "too comfortable with the supply outlook," Staunovo said. "The rebound in Gulf exports should not be mistaken for a normalization of the oil market," the analyst said.
Fragile surplus
The International Energy Agency has forecast an oil surplus beginning in the fourth quarter. This would represent a major turning point nine months after the Iran war triggered the largest supply disruption in the history of the oil market.
Goldman Sachs sees a crude surplus of 2 million barrels per day in 2027 as Gulf producers continue to adapt their supply chains to war in the Middle East. Commodity and ship tracking firm Kpler sees oversupply of 3 million bpd next year.
"If the recovery in the Arabian Gulf region continues, we're going to have oversupply," said Bob McNally, president of Rapidan Energy and a former energy advisor to President George W. Bush.
But predictions of a surplus assume a sustained recovery in flows from the Middle East. The IEA also cautioned that downside risks "persist as attacks on shipping undermine maritime security."
"If pigs had wings, they'd fly," said David Goldwyn, who served as the State Department's special envoy for international energy under President Barack Obama, in reference to the surplus forecast.
The more likely scenario is that oil prices trade in a wide range through the end of Trump's term as the security situation in the Gulf remains volatile, McNally at Rapidan said. During periods of relative calm, crude will trade between $70 to $80, he said. Prices could spike well above $100 when the conflict escalates, he said.
"We think there will be more disruptions, more risk and that those surpluses won't materialize next year," McNally said.
Trump recently told Fox News that he might launch renewed strikes on Iran after the new year. A major military escalation in the region would lead to structurally higher prices, said Goldwyn, the Obama administration official. Iran would likely retaliate against U.S. strikes with attacks on ports, refineries or processing facilities, he said.
Market deficit
Crude exports from the Middle East have rebounded since the summer, though they have trended lower in recent weeks and remain well below pre-war levels as tankers in and around the Strait of Hormuz are attacked on a near daily basis.
At least 20 attacks on commercial ships have been reported this month, according to maritime security agencies. There were 35 such incidents in October, the highest level since the war began.
Middle east crude exports averaged 12.8 million barrels per day in the week ended Wednesday, about 24% below pre-war levels of 17 million bpd, according to Kpler data. Fuel shipments stood at 3.2 million bpd in the same period, down about 49% from 6.3 million bpd before the war.
Production has also increased in the Americas and demand has pulled back due to seasonal factors associated with the end of the summer driving season and refinery turnarounds, Goldwyn said.
Assuming a persistent surplus, JPMorgan forecasts Brent prices in the high $70s in the first half of 2027 before falling into the $60s in the second half of next year. Goldman Sachs sees Brent trading around $88 a barrel next year and WTI averaging about $78 barrel next year.
But Kpler warned the predicted surplus could easily tip into a deficit again if Iran or its Houthi allies bomb the United Arab Emirates export terminal at Fujairah or key Saudi infrastructure such as the kingdom's facilities at Ras Tanura, Yanbu or its East-West Pipeline.
Low inventories
Any further disruption to Mideast supplies would strike when the world's inventory buffers have already been drawn down to historic lows without time to restock them, Goldwyn said. The CEOs of ExxonMobil and Chevron have warned for months about the depletion of the world's oil stockpiles.
There is room to potentially release another 100 million barrels from the U.S. Strategic Petroleum Reserve and for the Europeans to deploy more refined products, Goldwyn said. But neither will be eager to dip into the reserves again, he said.
"If this looks like it's going to be a chronic situation, I think both the U.S and Europeans are going to be reluctant to draw on those reserves just to provide price relief," Goldwyn said.
China is also increasing its crude imports as the situation in the Middle East remains fragile, Staunovo at UBS said. Beijing's decision to dramatically cut its imports earlier this year was one of the major factors keeping prices from shooting even higher during the war.
"Together, these developments are contributing to a decline in oil on water and a tightening physical market," Staunovo said. "This supports our view that oil prices should recover from here."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/28/oil-price-iran-war-strait-hormuz-surplus.html",
    publishedAt: "2026-11-28T14:34:51+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "u-s-denies-iran-claims-over-uss-abraham-fab79dac",
    title: "U.S. denies Iran claims over USS Abraham Lincoln strike and Hormuz tolls",
    titleJa: "U.S. denies Iran claims over USS Abraham Lincoln strike and Hormuz tolls",
    summaryJa: "Centcom denied a claim by the head of Iran's navy that his country's forces struck the USS Abraham Lincoln aircraft carrier on the first day of the war.",
    bodyOriginal: `U.S. Central Command denied several claims by the head of Iran's Navy on Saturday over military and commercial shipping during the ongoing war.
"They stole two of our tankers, but the brave commandos of the Iranian Navy took action and took them back," Iranian state media outlet Tasnim News quoted Navy Commander Amir Shahram Irani as saying. "When our forces entered the ship, the team assigned to protect it was asleep, and our commandos were able to capture them as well."
Centcom said in a post on X: "Iran no longer has a navy. The entire situation the Iranian military commander described is another fabricated lie."
The U.S. military command also denied a claim by Irani that the country's forces struck the USS Abraham Lincoln aircraft carrier on the first day of the war on Feb. 28, when the U.S. and Israel launched strikes against Iranian targets.
"The Abraham Lincoln Carrier Strike Group was well defended and never struck by Iran as a result. In fact, the strike group completed a historically successful combat deployment to the Middle East and safely returned to the United States last month," Centcom said.
Iran also claimed that the U.S. charges "millions of dollars" for vessels to pass through the Strait of Hormuz.
'No toll'
"While U.S. forces and regional partners do control the Strait of Hormuz, there is no toll for passing ships. CENTCOM's efforts have restored freedom of navigation through the international waterway," Centcom said.
Energy supplies through the strait were severely reduced after the war began, sending global oil prices soaring. Since then, the U.S. has enforced a naval blockade of Iranian ports and last week added a third aircraft carrier, the USS Theodore Roosevelt, in the Middle East.
Brent oil prices snapped a three-week losing streak on Friday, posting their first weekly gain in November, as attacks on tankers in the Strait of Hormuz and Saudi energy infrastructure fanned concerns over Middle East supplies.
Brent gained about 3% this week, while West Texas Intermediate lost 0.9%.
In the latest incident, the United Kingdom Maritime Trade Operations (UKMTO) said Saturday that the master of a cargo ship reported being boarded by "armed unauthorised persons" some 64 nautical miles southwest of Balhaf in Yemen.
While there was no claim of responsibility, Tehran-backed Houthi fighters have opened a second front in the war, repeatedly attacking shipping in the waters to the south and west of the Arabian Peninsula. The Houthis have also been attacking targets in Saudi Arabia.
Saudi civil defense forces issued several alerts on Saturday, while the Saudi-led Coalition to Support Legitimacy in Yemen said on X that its air defenses "intercepted and destroyed two ballistic missiles" launched by the Houthis towards southern Saudi Arabia.`,
    bodyJa: `U.S. Central Command denied several claims by the head of Iran's Navy on Saturday over military and commercial shipping during the ongoing war.
"They stole two of our tankers, but the brave commandos of the Iranian Navy took action and took them back," Iranian state media outlet Tasnim News quoted Navy Commander Amir Shahram Irani as saying. "When our forces entered the ship, the team assigned to protect it was asleep, and our commandos were able to capture them as well."
Centcom said in a post on X: "Iran no longer has a navy. The entire situation the Iranian military commander described is another fabricated lie."
The U.S. military command also denied a claim by Irani that the country's forces struck the USS Abraham Lincoln aircraft carrier on the first day of the war on Feb. 28, when the U.S. and Israel launched strikes against Iranian targets.
"The Abraham Lincoln Carrier Strike Group was well defended and never struck by Iran as a result. In fact, the strike group completed a historically successful combat deployment to the Middle East and safely returned to the United States last month," Centcom said.
Iran also claimed that the U.S. charges "millions of dollars" for vessels to pass through the Strait of Hormuz.
'No toll'
"While U.S. forces and regional partners do control the Strait of Hormuz, there is no toll for passing ships. CENTCOM's efforts have restored freedom of navigation through the international waterway," Centcom said.
Energy supplies through the strait were severely reduced after the war began, sending global oil prices soaring. Since then, the U.S. has enforced a naval blockade of Iranian ports and last week added a third aircraft carrier, the USS Theodore Roosevelt, in the Middle East.
Brent oil prices snapped a three-week losing streak on Friday, posting their first weekly gain in November, as attacks on tankers in the Strait of Hormuz and Saudi energy infrastructure fanned concerns over Middle East supplies.
Brent gained about 3% this week, while West Texas Intermediate lost 0.9%.
In the latest incident, the United Kingdom Maritime Trade Operations (UKMTO) said Saturday that the master of a cargo ship reported being boarded by "armed unauthorised persons" some 64 nautical miles southwest of Balhaf in Yemen.
While there was no claim of responsibility, Tehran-backed Houthi fighters have opened a second front in the war, repeatedly attacking shipping in the waters to the south and west of the Arabian Peninsula. The Houthis have also been attacking targets in Saudi Arabia.
Saudi civil defense forces issued several alerts on Saturday, while the Saudi-led Coalition to Support Legitimacy in Yemen said on X that its air defenses "intercepted and destroyed two ballistic missiles" launched by the Houthis towards southern Saudi Arabia.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/28/centcom-iran-abraham-lincoln-hormuz-tanker-claims.html",
    publishedAt: "2026-11-28T14:06:43+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 7,
  },
  {
    id: "ai-data-center-boom-strains-construction-2564b034",
    title: "AI data center boom strains construction labor across the U.S.",
    titleJa: "AI data center boom strains construction labor across the U.S.",
    summaryJa: "CNBC traveled to Abilene, Texas to see how the AI data center construction boom is impacting the local economy in both positive and negative ways.",
    bodyOriginal: `President Donald Trump said last week that American companies will face a "tremendous tax" for building data centers outside of the U.S.
"We have a lot of places that want them badly, and they're great places. They have energy, and they have everything," Trump said at the end of that week's major tech stock selloff.
Amid the nationwide public backlash against data centers and the ongoing market turmoil affecting the artificial intelligence industry itself, there's a more pressing problem with Trump's demand — a worker shortage.
Across the country, tech companies are already competing for a limited pool of electricians, plumbers and other skilled construction workers needed to erect the massive facilities powering the AI boom. Associated Builders and Contractors (ABC) estimates the construction industry needs to attract 349,000 net new workers in 2026 just to keep pace with demand.
The pressure is hitting home in Abilene, Texas, where thousands of workers have descended on the region to build massive data center projects. RV parks and temporary housing have expanded to accommodate the influx, while local homebuilders and contractors say they're losing skilled workers to data center jobs offering substantially higher pay.
For Abilene homebuilder Gene Lantrip, the boom has become what he calls "a two-edged sword." Data centers are bringing new business and residents to the city, while making it harder and more expensive to find the workers.
Skilled laborers have been flocking to Texas in droves since 2025 to construct massive data center facilities like the $500 billion Stargate Project for OpenAI, Oracle and Japan's SoftBank. The vast prairie surrounding Abilene is now adorned with mile-wide construction sites and a collection of RV parks and mobile homes to accommodate the region's new blue-collar residents.
Tech giants have pitched these gigantic data center facilities as necessary to train and run powerful foundation models. And because these tech firms want data center campuses to come online quickly, they've been luring construction workers around the U.S. with lavish pay packages to settle down in rural places like Richland Parish, Louisiana, which will be home to Meta's over $50 billion Hyperion data center.
Lantrip said "the economy of Abilene is great because of the data center" and he's busier than ever building houses to accommodate the multitude of new residents. But the overall cost and time to build homes is increasing due in part to having a smaller pool of workers to hire from, he said.
Scotty Wristen, an Abilene master electrician who works with Lantrip, said that some of his electricians decamped to work on AI data centers because of the better pay. Even the local commercial electrical companies in the area have lost workers to the AI data centers, he said.
"I know of one company that lost 42 guys in one day," Wristen said. "If I was young and didn't have a wife and kids, I would probably do it too, because they pay at least triple what I can pay."
Those jobs also include on-the-job training, sponsored by the tech companies.
To boost the supply of construction workers, tech giants like Meta, Google and Amazon are spending millions of dollars on training programs that place aspiring builders at data center sites for hands-on, paid experience. The ABC is currently partnering with Meta on the social media giant's $115 million American Workforce Academy, pitched as "a nationwide, unprecedented fast-track to a long-term career in a skilled trade."
Meta's training program has so far "attracted thousands of folks who want to get into construction and learn a trade and to eventually work in data centers," said Joel Thames, an ABC vice president of health safety, environment and workforce development.
It's unclear what happens to towns like Abilene and the throng of data center construction workers once they finish building the facilities. Tech companies will have a tougher time initiating new data center buildouts in the U.S. following the midterm elections in which voters overwhelmingly supported various restrictions on data center related projects.
Texas Democratic Gov.-elect Gina Hinojosa has called for a statewide data center moratorium until additional rules are in place giving residents more agency to determine whether new facilities should be built. For data center real estate developers like Anita Verma-Lallian, who has projects in Texas and Arizona, any restrictions placed on new initiatives may speed up the completion of the existing buildout.
"What's happened in my view, it's just going to make the demand even higher because the supply is going to be so much more constrained," Verma-Lallian, the CEO of Arizona Land Consulting, said. "We're going to see a rush to get those projects built and online as soon as possible."
Verma-Lallian said that there is "going to be some uncertainty" for potential new data center projects in Texas due to any yet-to-be-known restrictions. She views Arizona as being a more favorable environment to data center development and noted that Democratic incumbent Governor Katie Hobbs is "fairly moderate on data centers."
If data center construction eventually slows in places like Texas, Verma-Lallian said it's possible that the new labor diaspora "will go to other states or other projects."
WATCH: CNBC traveled to Abilene, Texas to see how the AI data center construction boom is impacting the local economy.
CNBC's Jeniece Pettitt and Cameron Costa contributed to this report.`,
    bodyJa: `President Donald Trump said last week that American companies will face a "tremendous tax" for building data centers outside of the U.S.
"We have a lot of places that want them badly, and they're great places. They have energy, and they have everything," Trump said at the end of that week's major tech stock selloff.
Amid the nationwide public backlash against data centers and the ongoing market turmoil affecting the artificial intelligence industry itself, there's a more pressing problem with Trump's demand — a worker shortage.
Across the country, tech companies are already competing for a limited pool of electricians, plumbers and other skilled construction workers needed to erect the massive facilities powering the AI boom. Associated Builders and Contractors (ABC) estimates the construction industry needs to attract 349,000 net new workers in 2026 just to keep pace with demand.
The pressure is hitting home in Abilene, Texas, where thousands of workers have descended on the region to build massive data center projects. RV parks and temporary housing have expanded to accommodate the influx, while local homebuilders and contractors say they're losing skilled workers to data center jobs offering substantially higher pay.
For Abilene homebuilder Gene Lantrip, the boom has become what he calls "a two-edged sword." Data centers are bringing new business and residents to the city, while making it harder and more expensive to find the workers.
Skilled laborers have been flocking to Texas in droves since 2025 to construct massive data center facilities like the $500 billion Stargate Project for OpenAI, Oracle and Japan's SoftBank. The vast prairie surrounding Abilene is now adorned with mile-wide construction sites and a collection of RV parks and mobile homes to accommodate the region's new blue-collar residents.
Tech giants have pitched these gigantic data center facilities as necessary to train and run powerful foundation models. And because these tech firms want data center campuses to come online quickly, they've been luring construction workers around the U.S. with lavish pay packages to settle down in rural places like Richland Parish, Louisiana, which will be home to Meta's over $50 billion Hyperion data center.
Lantrip said "the economy of Abilene is great because of the data center" and he's busier than ever building houses to accommodate the multitude of new residents. But the overall cost and time to build homes is increasing due in part to having a smaller pool of workers to hire from, he said.
Scotty Wristen, an Abilene master electrician who works with Lantrip, said that some of his electricians decamped to work on AI data centers because of the better pay. Even the local commercial electrical companies in the area have lost workers to the AI data centers, he said.
"I know of one company that lost 42 guys in one day," Wristen said. "If I was young and didn't have a wife and kids, I would probably do it too, because they pay at least triple what I can pay."
Those jobs also include on-the-job training, sponsored by the tech companies.
To boost the supply of construction workers, tech giants like Meta, Google and Amazon are spending millions of dollars on training programs that place aspiring builders at data center sites for hands-on, paid experience. The ABC is currently partnering with Meta on the social media giant's $115 million American Workforce Academy, pitched as "a nationwide, unprecedented fast-track to a long-term career in a skilled trade."
Meta's training program has so far "attracted thousands of folks who want to get into construction and learn a trade and to eventually work in data centers," said Joel Thames, an ABC vice president of health safety, environment and workforce development.
It's unclear what happens to towns like Abilene and the throng of data center construction workers once they finish building the facilities. Tech companies will have a tougher time initiating new data center buildouts in the U.S. following the midterm elections in which voters overwhelmingly supported various restrictions on data center related projects.
Texas Democratic Gov.-elect Gina Hinojosa has called for a statewide data center moratorium until additional rules are in place giving residents more agency to determine whether new facilities should be built. For data center real estate developers like Anita Verma-Lallian, who has projects in Texas and Arizona, any restrictions placed on new initiatives may speed up the completion of the existing buildout.
"What's happened in my view, it's just going to make the demand even higher because the supply is going to be so much more constrained," Verma-Lallian, the CEO of Arizona Land Consulting, said. "We're going to see a rush to get those projects built and online as soon as possible."
Verma-Lallian said that there is "going to be some uncertainty" for potential new data center projects in Texas due to any yet-to-be-known restrictions. She views Arizona as being a more favorable environment to data center development and noted that Democratic incumbent Governor Katie Hobbs is "fairly moderate on data centers."
If data center construction eventually slows in places like Texas, Verma-Lallian said it's possible that the new labor diaspora "will go to other states or other projects."
WATCH: CNBC traveled to Abilene, Texas to see how the AI data center construction boom is impacting the local economy.
CNBC's Jeniece Pettitt and Cameron Costa contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/28/ai-data-center-construction-worker-shortage-texas.html",
    publishedAt: "2026-11-28T14:00:01+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "billions-on-the-line-for-berkshire-utili-759992d4",
    title: "Billions on the line for Berkshire utility as Oregon's high court reviews wildfire claims",
    titleJa: "Billions on the line for Berkshire utility as Oregon's high court reviews wildfire claims",
    summaryJa: "Berkshire Hathaway's PacifiCorp and attorneys for thousands of plaintiffs are welcoming a decision by Oregon's Supreme Court to widen its review of a 2023 lower court trial in which a jury awarded more than one billion in damages over four wildfires in 2020.",
    bodyOriginal: `(This is the Warren Buffett Watch newsletter, news and analysis on all things Warren Buffett and Berkshire Hathaway. You can sign up here to receive it every Friday evening in your inbox.)
Billions on the line as Oregon's high court reviews wildfire claims
Berkshire Hathaway's PacifiCorp and attorneys for thousands of plaintiffs are welcoming a decision by Oregon's Supreme Court to widen its review of a 2023 lower court trial in which a jury awarded more than one billion in damages over four wildfires in 2020.
The jury found the utility negligently failed to shut down power lines during a powerful windstorm, allowing its equipment to contribute to the fires.
In April, a state appellate court overturned that verdict, ruling the trial judge incorrectly told jurors evidence presented at the trial, which directly involved a small number of claimants, applied to a class of thousands of other plaintiffs.
The plaintiffs appealed that decision to the Oregon Court of Appeals Court where oral arguments focused on the jury instructions.
But now the state's top court will consider all the objections to the original trial that have been raised by both sides, including whether the judge should have allowed it to be a class action suit to begin with.
If the plaintiffs prevail, PacifiCorp could face tens of billions of dollars in damage claims.
If the utility wins, all the litigation could go back to square one.
Either side could potentially try to take the case to the U.S. Supreme Court.
In a news release, a PacifiCorp official says, "We are encouraged by the Court's decision to undertake a complete review of this litigation."
"The Court recognizes the litany of missteps in this case, and we remain confident that sound legal principles and facts will prevail."
Law firms representing the plaintiffs are quoted as saying in a statement, "We are grateful the Supreme Court has accepted the survivors' request for expanded review, and look forward to the Supreme Court's decision."
The court asked for additional written arguments by mid-January and scheduled oral arguments for early April.
Berkshire's Bending Spoon buys were negotiated in five-minute phone calls
Under Warren Buffett as CEO, Berkshire Hathaway would often rapidly close deals, sometimes with just a handshake to start, and no due diligence.
It appears that hasn't changed, at least in the case of the company's now almost $1.4 billion atypical investment in Italy's Bending Spoons.
Barron's is highlighting a post on X with what looks like cell phone video of the company's CEO speaking in Italian to a European audience.
According to the provided translation, Luca Ferrari said both Berkshire's $600 million purchase of shares in the Bending Spoons July IPO, and a subsequent $330 million investment in August, were the result of phone calls lasting no more than five minutes each with Berkshire portfolio manager Ted Weschler.
Ferrari also praised Berkshire for not making any changes to the company's proposed investment contract, saying it was "the only time in my life" a counterparty had not tried to "get something more" after the initial agreement.
BUFFETT & BERKSHIRE AROUND THE INTERNET
Some links may require a subscription:
HIGHLIGHTS FROM CNBC'S BUFFETT ARCHIVE
Buffett on what is important and what is knowable (1998)
Warren Buffett and Charlie Munger explain why they focus on what certain companies will look like over the long term instead of trying to make predictions about where the economy is headed.
AUDIENCE MEMBER: I have two questions.
Question one: your view on the world financial business environment in the next decade.
Question two — (laughter) — U.S. position for economic competition in the next decade. Thank you.
WARREN BUFFETT: Well, you've asked two big questions, but you're going to get very small answers, I'm afraid. (Laughter)
And that's no disrespect. But we — we just — we don't have that. We don't think about those things very much.
We just are looking for decent businesses. And incidentally, our views in the past wouldn't have been any good on those subjects.
We try to think about two things. We try to think about things that are important and things that are knowable.
Now, there are things that are important that are not knowable. In our view, those two questions that you raised fall in that.
There are things that are knowable but not important. We don't want to clutter our minds up with those.
So we say, "What is important and what is knowable?" And what among the things that fall within those two categories can we translate into some kind of an action that is useful for Berkshire.
And we really — there are all kinds of important subjects that Charlie and I, we don't know anything about, and therefore we don't think about them.
So we have — our view about what the world will look like over the next ten years in business or competitive situations, we're just no good.
We do think we know something about what Coca-Cola's going to look like in ten years, or what Gillette's going to look like in ten years, or what Disney's going to look like in ten years, or what some of our operating subsidiaries are going to look like in ten years.
We care a lot about that. We think a lot about that. We want to be right about that.
If we're right about that, the other things get to be — you know, they're just — they're less important. And if we started focusing on those, we would miss a lot of big things.
I've used this example before, but Coca-Cola went public in, I think, it was 1919. And the first year, one share cost $40. The first year, it went down a little over 50 percent. At the end of the year, it was down to $19. There were some problems with bottler contracts. There's problems with sugar. Various kinds of problems.
If you'd had perfect foresight, you would have seen the world's greatest depression staring you in the face, when the social order even got questioned.
You would have seen World War II. You would have seen atomic bombs and hydrogen bombs. You would have seen all kinds of things.
And you could always find a reason to postpone why you should buy that share of Coca-Cola. But the important thing wasn't to see that. The important thing was to see they were going to be selling a billion eight-ounce servings of beverages a day this year. Or some large number.
And that the person who could make people happy a billion times a day around the globe ought to make a few bucks off doing it.
And so that $40, which went down to $19, I think with dividends reinvested, has to be well over $5 million now. And if you developed a view on these other subjects that in any way forestalled you acting on this more important, specific narrow view about the future of the company, you would have missed a great ride. So that's the kind of thing we focus on.
Charlie?
CHARLIE MUNGER: Yeah, we're not predicting the currents that will come, just how some things will swim in the currents, whatever they are.
BERKSHIRE STOCK WATCH
Four weeks
Twelve months
BRK.A stock price: $872,790.00
BRK.B stock price: $580.79
BRK.B P/E (TTM): 16.21
Berkshire market capitalization: $1,234,670,898,979
Berkshire Cash as of Sept 30: $377.4 billion (Up 3.3% from June 30)
Excluding Rail Cash and Subtracting T-Bills Payable: $352.3 billion (Down 1.9% from June 30)
Berkshire repurchased $9.6 billion of its shares in Q3 2026.
BERKSHIRE'S TOP EQUITY HOLDINGS - Nov. 27, 2026
Berkshire's top holdings of disclosed publicly traded stocks in the U.S. and Japan, by market value, based on the latest closing prices.
Holdings are as of September 30, 2026, as reported in Berkshire Hathaway's 13F filing on November 16, 2026, except for:
- Mitsubishi, which is as of April 30, 2026
The full list of holdings and current market values is available from CNBC.com's Berkshire Hathaway Portfolio Tracker.
QUESTIONS OR COMMENTS
Please send any questions or comments about the newsletter to me at alex.crippen@cnbc.com. (Sorry, but we don't forward questions or comments to Buffett himself.)
If you aren't already subscribed to this newsletter, you can sign up here.
Also, Buffett's annual letters to shareholders are highly recommended reading. There are collected here on Berkshire's website.
-- Alex Crippen, Editor, Warren Buffett Watch`,
    bodyJa: `(This is the Warren Buffett Watch newsletter, news and analysis on all things Warren Buffett and Berkshire Hathaway. You can sign up here to receive it every Friday evening in your inbox.)
Billions on the line as Oregon's high court reviews wildfire claims
Berkshire Hathaway's PacifiCorp and attorneys for thousands of plaintiffs are welcoming a decision by Oregon's Supreme Court to widen its review of a 2023 lower court trial in which a jury awarded more than one billion in damages over four wildfires in 2020.
The jury found the utility negligently failed to shut down power lines during a powerful windstorm, allowing its equipment to contribute to the fires.
In April, a state appellate court overturned that verdict, ruling the trial judge incorrectly told jurors evidence presented at the trial, which directly involved a small number of claimants, applied to a class of thousands of other plaintiffs.
The plaintiffs appealed that decision to the Oregon Court of Appeals Court where oral arguments focused on the jury instructions.
But now the state's top court will consider all the objections to the original trial that have been raised by both sides, including whether the judge should have allowed it to be a class action suit to begin with.
If the plaintiffs prevail, PacifiCorp could face tens of billions of dollars in damage claims.
If the utility wins, all the litigation could go back to square one.
Either side could potentially try to take the case to the U.S. Supreme Court.
In a news release, a PacifiCorp official says, "We are encouraged by the Court's decision to undertake a complete review of this litigation."
"The Court recognizes the litany of missteps in this case, and we remain confident that sound legal principles and facts will prevail."
Law firms representing the plaintiffs are quoted as saying in a statement, "We are grateful the Supreme Court has accepted the survivors' request for expanded review, and look forward to the Supreme Court's decision."
The court asked for additional written arguments by mid-January and scheduled oral arguments for early April.
Berkshire's Bending Spoon buys were negotiated in five-minute phone calls
Under Warren Buffett as CEO, Berkshire Hathaway would often rapidly close deals, sometimes with just a handshake to start, and no due diligence.
It appears that hasn't changed, at least in the case of the company's now almost $1.4 billion atypical investment in Italy's Bending Spoons.
Barron's is highlighting a post on X with what looks like cell phone video of the company's CEO speaking in Italian to a European audience.
According to the provided translation, Luca Ferrari said both Berkshire's $600 million purchase of shares in the Bending Spoons July IPO, and a subsequent $330 million investment in August, were the result of phone calls lasting no more than five minutes each with Berkshire portfolio manager Ted Weschler.
Ferrari also praised Berkshire for not making any changes to the company's proposed investment contract, saying it was "the only time in my life" a counterparty had not tried to "get something more" after the initial agreement.
BUFFETT & BERKSHIRE AROUND THE INTERNET
Some links may require a subscription:
HIGHLIGHTS FROM CNBC'S BUFFETT ARCHIVE
Buffett on what is important and what is knowable (1998)
Warren Buffett and Charlie Munger explain why they focus on what certain companies will look like over the long term instead of trying to make predictions about where the economy is headed.
AUDIENCE MEMBER: I have two questions.
Question one: your view on the world financial business environment in the next decade.
Question two — (laughter) — U.S. position for economic competition in the next decade. Thank you.
WARREN BUFFETT: Well, you've asked two big questions, but you're going to get very small answers, I'm afraid. (Laughter)
And that's no disrespect. But we — we just — we don't have that. We don't think about those things very much.
We just are looking for decent businesses. And incidentally, our views in the past wouldn't have been any good on those subjects.
We try to think about two things. We try to think about things that are important and things that are knowable.
Now, there are things that are important that are not knowable. In our view, those two questions that you raised fall in that.
There are things that are knowable but not important. We don't want to clutter our minds up with those.
So we say, "What is important and what is knowable?" And what among the things that fall within those two categories can we translate into some kind of an action that is useful for Berkshire.
And we really — there are all kinds of important subjects that Charlie and I, we don't know anything about, and therefore we don't think about them.
So we have — our view about what the world will look like over the next ten years in business or competitive situations, we're just no good.
We do think we know something about what Coca-Cola's going to look like in ten years, or what Gillette's going to look like in ten years, or what Disney's going to look like in ten years, or what some of our operating subsidiaries are going to look like in ten years.
We care a lot about that. We think a lot about that. We want to be right about that.
If we're right about that, the other things get to be — you know, they're just — they're less important. And if we started focusing on those, we would miss a lot of big things.
I've used this example before, but Coca-Cola went public in, I think, it was 1919. And the first year, one share cost $40. The first year, it went down a little over 50 percent. At the end of the year, it was down to $19. There were some problems with bottler contracts. There's problems with sugar. Various kinds of problems.
If you'd had perfect foresight, you would have seen the world's greatest depression staring you in the face, when the social order even got questioned.
You would have seen World War II. You would have seen atomic bombs and hydrogen bombs. You would have seen all kinds of things.
And you could always find a reason to postpone why you should buy that share of Coca-Cola. But the important thing wasn't to see that. The important thing was to see they were going to be selling a billion eight-ounce servings of beverages a day this year. Or some large number.
And that the person who could make people happy a billion times a day around the globe ought to make a few bucks off doing it.
And so that $40, which went down to $19, I think with dividends reinvested, has to be well over $5 million now. And if you developed a view on these other subjects that in any way forestalled you acting on this more important, specific narrow view about the future of the company, you would have missed a great ride. So that's the kind of thing we focus on.
Charlie?
CHARLIE MUNGER: Yeah, we're not predicting the currents that will come, just how some things will swim in the currents, whatever they are.
BERKSHIRE STOCK WATCH
Four weeks
Twelve months
BRK.A stock price: $872,790.00
BRK.B stock price: $580.79
BRK.B P/E (TTM): 16.21
Berkshire market capitalization: $1,234,670,898,979
Berkshire Cash as of Sept 30: $377.4 billion (Up 3.3% from June 30)
Excluding Rail Cash and Subtracting T-Bills Payable: $352.3 billion (Down 1.9% from June 30)
Berkshire repurchased $9.6 billion of its shares in Q3 2026.
BERKSHIRE'S TOP EQUITY HOLDINGS - Nov. 27, 2026
Berkshire's top holdings of disclosed publicly traded stocks in the U.S. and Japan, by market value, based on the latest closing prices.
Holdings are as of September 30, 2026, as reported in Berkshire Hathaway's 13F filing on November 16, 2026, except for:
- Mitsubishi, which is as of April 30, 2026
The full list of holdings and current market values is available from CNBC.com's Berkshire Hathaway Portfolio Tracker.
QUESTIONS OR COMMENTS
Please send any questions or comments about the newsletter to me at alex.crippen@cnbc.com. (Sorry, but we don't forward questions or comments to Buffett himself.)
If you aren't already subscribed to this newsletter, you can sign up here.
Also, Buffett's annual letters to shareholders are highly recommended reading. There are collected here on Berkshire's website.
-- Alex Crippen, Editor, Warren Buffett Watch`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/28/berkshire-utility-wildfire-claims.html",
    publishedAt: "2026-11-28T13:46:46+00:00",
    category: "マクロ経済",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    readTime: 10,
  },
  {
    id: "the-doctor-the-patient-and-the-smartwatc-be8b8304",
    title: "The doctor, the patient and the smartwatch: What physicians think of the third voice at your appointment",
    titleJa: "The doctor, the patient and the smartwatch: What physicians think of the third voice at your appointment",
    summaryJa: "Many Americans use a smartwatch or fitness tracker to collect their health data, and doctors say the devices are increasingly becoming part of annual checkups.",
    bodyOriginal: `A health-tracking device quite literally saved the life of one of Dr. Linda E. Tepper's patients, she says.
After a heavy snowstorm, the 89-year-old man, who has metastatic prostate cancer, slipped and fell while clearing his backyard with a snow blower, says Tepper, a New York City-based internist at NYU Langone Health. He fractured three bones in his face, had a subdural hematoma and was unconscious in the snow.
"His Apple Watch detected it and called the police, the ambulance and his daughter," Tepper says, adding: "He would have died out there."
Wearable health trackers — devices that can measure health metrics ranging from heart rate to sleep and menstrual cycles — are a big business these days. Whoop and Oura, which both sell health wearables, have both announced valuations of more than $10 billion since October 2025. Apple, Google, Samsung and Garmin each sell their own fitness-tracking products, as part of an estimated $71 billion market in 2025.
And big business often draws skepticism from some consumers, particularly when health is involved. These devices can cost hundreds of dollars. Some require additional monthly subscriptions to analyze all the data they collect. Their accuracy has been questioned in various class-action lawsuits over the past 10-plus years: For example, Oura was sued in August for allegedly inaccurate sleep-stage tracking, a claim the company disputes.
So as more devices appear on Americans' wrists and biceps, you might wonder: What do actual doctors think of them? In some cases, doctors say wearable health trackers like Oura rings, Whoop bands and Fitbits can help them do their jobs more efficiently. In other cases, inaccurate data points can make patients unnecessarily anxious and present challenges for medical professionals.
Either way, doctors should get used to interpreting the data they provide, especially as they get "cheaper, more readily accessible, more readily available," says Dr. Neha Vyas, a family physician at Cleveland Clinic.
Doctors love your wearable health-tracking device, for the most part
Vyas likes when patients ask her health questions prompted by the data from their wearables, she says. "They actually start a conversation," she says. "If we take the information they have and put it in their clinical picture, I can oftentimes guide them."
The tech can be beneficial for patients with heart issues, or who want to make sustainable lifestyle changes that could be better supported by using a step tracker or calorie intake tracker, says Vyas. "I only have one data point when I'm in the office. But if I can see what's been going on with someone, whether it's their heart rate, their steps [or] their calorie intake, I'm able to really get a lot of information," she says. "We can really make a profound difference in people's lives for the better."
Tepper says wearables like Apple Watches are particularly helpful for people with a high risk of falling and injuring themselves. Some of them can even be worn in the shower, she notes. "I think they're remarkable for that," she says.
On other occasions, devices worn by Tepper's patients have detected atrial fibrillation, an irregular heartbeat that can lead to blood clots, she says: "It was real, and we were able to treat them." Just about anyone can develop atrial fibrillation, according to the American Heart Association, though the risk increases with age and conditions like underlying heart disease or high blood pressure.
Overall, Vyas and Tepper agree: Wearable health-tracking devices can be helpful and, in some cases, even life-saving.
...But there are some caveats
Health-tracking devices can produce a lot of data. Too much, sometimes, says Vyas: "How do we take all this data and actually make it actionable?"
Some data points that concern patients don't require action, but that doesn't always allay the patients' worries, Tepper says. She highlights sleep tracking as a common example: Some of her patients started taking sleeping pills unnecessarily because they were nervous about their sleep scores, she says. Some sleeping pills can create dependencies and introduce or exacerbate sleep disorders, including some that are potentially life-threatening, according to the Cleveland Clinic.
"I don't want everybody on a sleeping pill," says Tepper.
Sometimes, Vyas hears from patients at odd hours of the night because they're anxious about sleep alerts from their fitness trackers, she says. The devices can "create that cycle of health anxiety where they monitor, they get anxious, they need repeated reassurance, and then they keep monitoring just because it's something that's so readily available to them now," she says. "I do have to remember to change the conversation from, 'Hey, what does that data point tell us?' to 'How are you feeling? What are you feeling right now?'"
If you receive an alert or review some data from your health tech that you find alarming, your first step should be to gauge how your body feels, regardless of what the device told you, Vyas recommends. Then, if you're still worried, present your concern to your doctor before acting on it yourself, she suggests. Always consult with your medical professional before making any major changes that can affect your health.
"Just as with other forms of technology, it's not going away," Vyas says. Doctors aren't going away either, she notes.`,
    bodyJa: `A health-tracking device quite literally saved the life of one of Dr. Linda E. Tepper's patients, she says.
After a heavy snowstorm, the 89-year-old man, who has metastatic prostate cancer, slipped and fell while clearing his backyard with a snow blower, says Tepper, a New York City-based internist at NYU Langone Health. He fractured three bones in his face, had a subdural hematoma and was unconscious in the snow.
"His Apple Watch detected it and called the police, the ambulance and his daughter," Tepper says, adding: "He would have died out there."
Wearable health trackers — devices that can measure health metrics ranging from heart rate to sleep and menstrual cycles — are a big business these days. Whoop and Oura, which both sell health wearables, have both announced valuations of more than $10 billion since October 2025. Apple, Google, Samsung and Garmin each sell their own fitness-tracking products, as part of an estimated $71 billion market in 2025.
And big business often draws skepticism from some consumers, particularly when health is involved. These devices can cost hundreds of dollars. Some require additional monthly subscriptions to analyze all the data they collect. Their accuracy has been questioned in various class-action lawsuits over the past 10-plus years: For example, Oura was sued in August for allegedly inaccurate sleep-stage tracking, a claim the company disputes.
So as more devices appear on Americans' wrists and biceps, you might wonder: What do actual doctors think of them? In some cases, doctors say wearable health trackers like Oura rings, Whoop bands and Fitbits can help them do their jobs more efficiently. In other cases, inaccurate data points can make patients unnecessarily anxious and present challenges for medical professionals.
Either way, doctors should get used to interpreting the data they provide, especially as they get "cheaper, more readily accessible, more readily available," says Dr. Neha Vyas, a family physician at Cleveland Clinic.
Doctors love your wearable health-tracking device, for the most part
Vyas likes when patients ask her health questions prompted by the data from their wearables, she says. "They actually start a conversation," she says. "If we take the information they have and put it in their clinical picture, I can oftentimes guide them."
The tech can be beneficial for patients with heart issues, or who want to make sustainable lifestyle changes that could be better supported by using a step tracker or calorie intake tracker, says Vyas. "I only have one data point when I'm in the office. But if I can see what's been going on with someone, whether it's their heart rate, their steps [or] their calorie intake, I'm able to really get a lot of information," she says. "We can really make a profound difference in people's lives for the better."
Tepper says wearables like Apple Watches are particularly helpful for people with a high risk of falling and injuring themselves. Some of them can even be worn in the shower, she notes. "I think they're remarkable for that," she says.
On other occasions, devices worn by Tepper's patients have detected atrial fibrillation, an irregular heartbeat that can lead to blood clots, she says: "It was real, and we were able to treat them." Just about anyone can develop atrial fibrillation, according to the American Heart Association, though the risk increases with age and conditions like underlying heart disease or high blood pressure.
Overall, Vyas and Tepper agree: Wearable health-tracking devices can be helpful and, in some cases, even life-saving.
...But there are some caveats
Health-tracking devices can produce a lot of data. Too much, sometimes, says Vyas: "How do we take all this data and actually make it actionable?"
Some data points that concern patients don't require action, but that doesn't always allay the patients' worries, Tepper says. She highlights sleep tracking as a common example: Some of her patients started taking sleeping pills unnecessarily because they were nervous about their sleep scores, she says. Some sleeping pills can create dependencies and introduce or exacerbate sleep disorders, including some that are potentially life-threatening, according to the Cleveland Clinic.
"I don't want everybody on a sleeping pill," says Tepper.
Sometimes, Vyas hears from patients at odd hours of the night because they're anxious about sleep alerts from their fitness trackers, she says. The devices can "create that cycle of health anxiety where they monitor, they get anxious, they need repeated reassurance, and then they keep monitoring just because it's something that's so readily available to them now," she says. "I do have to remember to change the conversation from, 'Hey, what does that data point tell us?' to 'How are you feeling? What are you feeling right now?'"
If you receive an alert or review some data from your health tech that you find alarming, your first step should be to gauge how your body feels, regardless of what the device told you, Vyas recommends. Then, if you're still worried, present your concern to your doctor before acting on it yourself, she suggests. Always consult with your medical professional before making any major changes that can affect your health.
"Just as with other forms of technology, it's not going away," Vyas says. Doctors aren't going away either, she notes.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/make-it/2026/11/28/wearable-health-trackers-doctors.html",
    publishedAt: "2026-11-28T13:00:02+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "saudi-arabia-shifts-vision-2030-spending-66593554",
    title: "Saudi Arabia shifts Vision 2030 spending amid economic and security pressure",
    titleJa: "Saudi Arabia shifts Vision 2030 spending amid economic and security pressure",
    summaryJa: "The Kingdom is moving from \"spending and delivery at any cost\" to \"spending and delivery at the right cost,\" Economic Minister Faisal Alibrahim told CNBC.",
    bodyOriginal: `Saudi Arabia's economic diversification strategy has moved from "spending and delivery at any cost" to "spending and delivery at the right cost," Economy Minister Faisal Alibrahim told CNBC on Friday.
It comes after the Kingdom scaled back or cut several flagship projects as it endures a sharp economic contraction.
Alibrahim also said Saudi Arabia would "stop at nothing from realizing long-term sustainable stability in the region" amid ongoing Houthi strikes on civilian and energy infrastructure that have killed and injured dozens and repeatedly rocked oil markets.
"The phase we're in today is one where every riyal is deployed with greater precision... it was clear that while we want to diversify or restructure our economy to depend less on government spend, there was a lot of catch-up that needed to be done, and for that, you saw government spend leading the way," Alibrahim told CNBC's Dan Murphy.
"Right now, that is shifting from spending and delivery at any cost to spending and delivering at the right cost. We're moving towards a policy-first approach to many of our policy areas and... objectives. We're also creating a clearer business environment, one that aligns the regulatory environment in the Kingdom with international laws."
That includes the recent announcement of a 15% minimum effective tax rate on multinational profits, which Alibrahim said would "create a clearer environment for the private sector to operate," as the government looks to attract more external investment.
Saudi pulls back non-essential spending
Saudi Arabia has been on a mammoth capital spending spree since it launched its Vision 2030 plan to reduce its dependence on oil revenue in 2016, deploying the resources of its sovereign wealth fund — the Public Investment Fund, or PIF.
But more recently, it has reassessed the cost and commercial prospects of initiatives such as the new economic region NEOM and the futuristic "The Line" city, withdrawn funding from the LIV Golf tournament and halted construction on a planned giant skyscraper in Riyadh. In January, it said it would postpone hosting the 2029 Asian Winter Games, which had been scheduled for Trojena, a planned part of NEOM.
Saudi Arabia is meanwhile grappling with the destabilizing effects of ongoing strikes by Iran-backed Houthi militants in Yemen, which have hit targets including the PIF tower, Riyadh Airport and the country's largest oil refinery. The danger forced the Kingdom to call off its big international investor conference, dubbed "Davos in the Desert," which was due to be attended by some of the biggest figures in global finance in November.
"The human cost of crisis has been real, and so has been the economic cost," Alibrahim told CNBC.
Alibrahim said infrastructure investments had allowed the Kingdom's energy sector to restore production to near pre-crisis levels. It has meanwhile moved its import and export hub from the east to the west of the country via land-based transport due to the airport strikes, which has restored cargo levels.
He added that the attacks highlight the importance of diversification to the Saudi economy.
Real GDP contracted by 3.8% in the third quarter, according to government figures, with oil activities down 20.4% year-on-year partially offset by a 1.9% rise in non-oil activities. Net foreign direct investment inflows dropped 19.5% year-on-year in the second quarter.
The Saudi Ministry of Finance expects an overall contraction of around 2.1% this year and a rebound of 10.9% next year.
Advisory group Oxford Economics forecasts a more negative outlook. It sees the Saudi economy shrinking 3.4% this year and by 4% in 2027, amid escalating attacks on energy infrastructure even as a new minimum wage and continued Vision 2030 spending are expected to support incomes and domestic demand.
Akanksha Samdani, lead economist at Oxford Economics, said Vision 2030 was entering a new phase focused on returns.
"The government is managing fiscal pressures and shifting budgetary spending towards essential services and strategic priorities, while PIF is becoming more selective in its capital allocation and seeking greater private-sector participation," Samdani said, adding that some giga projects are being scaled back or delayed, while investment continues in sectors such as manufacturing, logistics, tourism, mining and technology.
"Our forecasts already assume that some of the Vision 2030 targets will be achieved later than originally planned. But the overarching goal of economic diversification remains unchanged," Samdani told CNBC by email.
Neil Quilliam, managing director of consultancy Azure Strategy, said investors are assessing whether Houthi attacks demonstrate a persistent vulnerability that could increase the cost and complexity of delivering Vision 2030.
"They have repeatedly demonstrated an ability to target important economic infrastructure and expose weaknesses in Saudi air defences," he told CNBC, with the attacks challenging the "assumption that Saudi Arabia has insulated itself from regional instability."
The economic impact of the strikes will be less about physical damage and more about whether they affect confidence in Saudi Arabia as a destination for tourism, entertainment and sports, a key part of Vision 2030 and a source of foreign capital and expatriate talent, he added.`,
    bodyJa: `Saudi Arabia's economic diversification strategy has moved from "spending and delivery at any cost" to "spending and delivery at the right cost," Economy Minister Faisal Alibrahim told CNBC on Friday.
It comes after the Kingdom scaled back or cut several flagship projects as it endures a sharp economic contraction.
Alibrahim also said Saudi Arabia would "stop at nothing from realizing long-term sustainable stability in the region" amid ongoing Houthi strikes on civilian and energy infrastructure that have killed and injured dozens and repeatedly rocked oil markets.
"The phase we're in today is one where every riyal is deployed with greater precision... it was clear that while we want to diversify or restructure our economy to depend less on government spend, there was a lot of catch-up that needed to be done, and for that, you saw government spend leading the way," Alibrahim told CNBC's Dan Murphy.
"Right now, that is shifting from spending and delivery at any cost to spending and delivering at the right cost. We're moving towards a policy-first approach to many of our policy areas and... objectives. We're also creating a clearer business environment, one that aligns the regulatory environment in the Kingdom with international laws."
That includes the recent announcement of a 15% minimum effective tax rate on multinational profits, which Alibrahim said would "create a clearer environment for the private sector to operate," as the government looks to attract more external investment.
Saudi pulls back non-essential spending
Saudi Arabia has been on a mammoth capital spending spree since it launched its Vision 2030 plan to reduce its dependence on oil revenue in 2016, deploying the resources of its sovereign wealth fund — the Public Investment Fund, or PIF.
But more recently, it has reassessed the cost and commercial prospects of initiatives such as the new economic region NEOM and the futuristic "The Line" city, withdrawn funding from the LIV Golf tournament and halted construction on a planned giant skyscraper in Riyadh. In January, it said it would postpone hosting the 2029 Asian Winter Games, which had been scheduled for Trojena, a planned part of NEOM.
Saudi Arabia is meanwhile grappling with the destabilizing effects of ongoing strikes by Iran-backed Houthi militants in Yemen, which have hit targets including the PIF tower, Riyadh Airport and the country's largest oil refinery. The danger forced the Kingdom to call off its big international investor conference, dubbed "Davos in the Desert," which was due to be attended by some of the biggest figures in global finance in November.
"The human cost of crisis has been real, and so has been the economic cost," Alibrahim told CNBC.
Alibrahim said infrastructure investments had allowed the Kingdom's energy sector to restore production to near pre-crisis levels. It has meanwhile moved its import and export hub from the east to the west of the country via land-based transport due to the airport strikes, which has restored cargo levels.
He added that the attacks highlight the importance of diversification to the Saudi economy.
Real GDP contracted by 3.8% in the third quarter, according to government figures, with oil activities down 20.4% year-on-year partially offset by a 1.9% rise in non-oil activities. Net foreign direct investment inflows dropped 19.5% year-on-year in the second quarter.
The Saudi Ministry of Finance expects an overall contraction of around 2.1% this year and a rebound of 10.9% next year.
Advisory group Oxford Economics forecasts a more negative outlook. It sees the Saudi economy shrinking 3.4% this year and by 4% in 2027, amid escalating attacks on energy infrastructure even as a new minimum wage and continued Vision 2030 spending are expected to support incomes and domestic demand.
Akanksha Samdani, lead economist at Oxford Economics, said Vision 2030 was entering a new phase focused on returns.
"The government is managing fiscal pressures and shifting budgetary spending towards essential services and strategic priorities, while PIF is becoming more selective in its capital allocation and seeking greater private-sector participation," Samdani said, adding that some giga projects are being scaled back or delayed, while investment continues in sectors such as manufacturing, logistics, tourism, mining and technology.
"Our forecasts already assume that some of the Vision 2030 targets will be achieved later than originally planned. But the overarching goal of economic diversification remains unchanged," Samdani told CNBC by email.
Neil Quilliam, managing director of consultancy Azure Strategy, said investors are assessing whether Houthi attacks demonstrate a persistent vulnerability that could increase the cost and complexity of delivering Vision 2030.
"They have repeatedly demonstrated an ability to target important economic infrastructure and expose weaknesses in Saudi air defences," he told CNBC, with the attacks challenging the "assumption that Saudi Arabia has insulated itself from regional instability."
The economic impact of the strikes will be less about physical damage and more about whether they affect confidence in Saudi Arabia as a destination for tourism, entertainment and sports, a key part of Vision 2030 and a source of foreign capital and expatriate talent, he added.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/28/saudi-arabia-vision-2030-spending.html",
    publishedAt: "2026-11-28T06:00:01+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "africa-s-richest-man-is-taking-his-mega-a9091caf",
    title: "Africa’s richest man is taking his mega-refinery public in a blockbuster IPO",
    titleJa: "Africa’s richest man is taking his mega-refinery public in a blockbuster IPO",
    summaryJa: "Dangote Refinery’s IPO could value the company at about $47 billion, in what is expected to be Africa’s biggest stock market listing.",
    bodyOriginal: `One of the world's largest oil refineries is set to become Africa's biggest public firm in a highly anticipated offering that the continent's richest man has marketed as an "IPO for the people."
Dangote Petroleum Refinery and Petrochemicals FZE, founded by Nigerian billionaire Aliko Dangote, is expected to begin trading in Lagos on Dec. 1, according to multiple media reports, following regulatory approval. A Dangote Refinery spokesperson did not respond to a CNBC request for comment.
The IPO of a minority stake in the refinery has reportedly been heavily oversubscribed, with investors from 120 countries and all 54 African countries applying to buy shares, Dangote Refinery said. The shares were offered at 525 naira ($0.39).
Reuters' calculations put Dangote Refinery's IPO-implied valuation at about $47 billion, based on the offer price and the company's registered share count. That would make it the biggest stock market listing Africa has ever seen.
The Lagos-based refinery is regarded as a crown jewel of Nigeria's energy industry given the facility's role in transforming the oil-rich country's fuel market since it started operating in 2024.
"With a minimum subscription of just 10 shares, the offer is designed to give ordinary Nigerians and Africans an opportunity to own a stake in the refinery," Aliko Dangote said at the IPO launch in early September.
"The IPO is positioned not simply as a capital-raising exercise, but as an opportunity for workers, entrepreneurs and everyday Nigerians to participate in the refinery's future growth," he added.
Built for around $20 billion, the Dangote Refinery is now one of the largest in the world, with a crude oil distillation capacity of between 650,000 to 700,000 barrels per day.
It has emerged as a key provider of jet fuel in recent months, with buyers pivoting to West Africa amid Middle Eastern supply disruptions due to the Iran war.
"In theory, it's a win-win situation," Cyril Widdershoven, a maritime, energy and geopolitical analyst at Blue Water Strategy, told CNBC by phone.
Dangote Refinery has bolstered its reputation as a key Atlantic Basin facility amid soaring global demand for refined petroleum products, Widdershoven said, and the company intends to double its refining capacity to 1.4 million barrels per day by 2029, which could further strengthen its competitiveness in global markets.
However, despite the refinery's importance to Nigeria's economy, questions remain over its investment case, Widdershoven said, citing construction costs, commissioning delays, and the possibility that new capacity comes online with weaker margins.
"Right now it's like Anthropic or Nvidia, you are now buying the hype," Widdershoven said.
'An extremely strong year'
The Dangote Refinery has had "an extremely strong year," Mick Strautmann, market analyst at Vortexa, told CNBC by phone.
Between January and October, Vortexa data showed Dangote's seaborne refined product loadings stood at around 400,000 barrels per day, which is roughly 50% more than the same period last year.
More recently, however, the facility has seen refined-product loading jump to a record of 575,000 barrels per day through the first three weeks of November, surpassing an October record of 550,000 barrels per day, Strautmann said.
"It's been able to ramp up quite spectacularly and provide a lot of these products to the market in an extremely high price environment," Strautmann added.
"So, it's been one of the few places that's adding a lot of fuel supply to the Atlantic Basin, and at the same time, you know, to make West Africa less reliant on imports from other regions, particularly Europe for its gasoline supply," he said.
David Omojomolo, an emerging market economist focused on Africa at Capital Economics, said the upcoming Dangote Refinery IPO has captured global attention because the facility is seen as a rare example of an industrial policy success story on the African continent.
"It's been a good news story, and it's been an optimistic one as well," Omojomolo told CNBC.
"I don't want to be a hostage to fortune and say this time is different … but it does feel like a buzz and it's a question as to does it force other, say, billionaire industrialists to put their money where their mouth is in terms of helping the region's industrialisation prospects," he added.`,
    bodyJa: `One of the world's largest oil refineries is set to become Africa's biggest public firm in a highly anticipated offering that the continent's richest man has marketed as an "IPO for the people."
Dangote Petroleum Refinery and Petrochemicals FZE, founded by Nigerian billionaire Aliko Dangote, is expected to begin trading in Lagos on Dec. 1, according to multiple media reports, following regulatory approval. A Dangote Refinery spokesperson did not respond to a CNBC request for comment.
The IPO of a minority stake in the refinery has reportedly been heavily oversubscribed, with investors from 120 countries and all 54 African countries applying to buy shares, Dangote Refinery said. The shares were offered at 525 naira ($0.39).
Reuters' calculations put Dangote Refinery's IPO-implied valuation at about $47 billion, based on the offer price and the company's registered share count. That would make it the biggest stock market listing Africa has ever seen.
The Lagos-based refinery is regarded as a crown jewel of Nigeria's energy industry given the facility's role in transforming the oil-rich country's fuel market since it started operating in 2024.
"With a minimum subscription of just 10 shares, the offer is designed to give ordinary Nigerians and Africans an opportunity to own a stake in the refinery," Aliko Dangote said at the IPO launch in early September.
"The IPO is positioned not simply as a capital-raising exercise, but as an opportunity for workers, entrepreneurs and everyday Nigerians to participate in the refinery's future growth," he added.
Built for around $20 billion, the Dangote Refinery is now one of the largest in the world, with a crude oil distillation capacity of between 650,000 to 700,000 barrels per day.
It has emerged as a key provider of jet fuel in recent months, with buyers pivoting to West Africa amid Middle Eastern supply disruptions due to the Iran war.
"In theory, it's a win-win situation," Cyril Widdershoven, a maritime, energy and geopolitical analyst at Blue Water Strategy, told CNBC by phone.
Dangote Refinery has bolstered its reputation as a key Atlantic Basin facility amid soaring global demand for refined petroleum products, Widdershoven said, and the company intends to double its refining capacity to 1.4 million barrels per day by 2029, which could further strengthen its competitiveness in global markets.
However, despite the refinery's importance to Nigeria's economy, questions remain over its investment case, Widdershoven said, citing construction costs, commissioning delays, and the possibility that new capacity comes online with weaker margins.
"Right now it's like Anthropic or Nvidia, you are now buying the hype," Widdershoven said.
'An extremely strong year'
The Dangote Refinery has had "an extremely strong year," Mick Strautmann, market analyst at Vortexa, told CNBC by phone.
Between January and October, Vortexa data showed Dangote's seaborne refined product loadings stood at around 400,000 barrels per day, which is roughly 50% more than the same period last year.
More recently, however, the facility has seen refined-product loading jump to a record of 575,000 barrels per day through the first three weeks of November, surpassing an October record of 550,000 barrels per day, Strautmann said.
"It's been able to ramp up quite spectacularly and provide a lot of these products to the market in an extremely high price environment," Strautmann added.
"So, it's been one of the few places that's adding a lot of fuel supply to the Atlantic Basin, and at the same time, you know, to make West Africa less reliant on imports from other regions, particularly Europe for its gasoline supply," he said.
David Omojomolo, an emerging market economist focused on Africa at Capital Economics, said the upcoming Dangote Refinery IPO has captured global attention because the facility is seen as a rare example of an industrial policy success story on the African continent.
"It's been a good news story, and it's been an optimistic one as well," Omojomolo told CNBC.
"I don't want to be a hostage to fortune and say this time is different … but it does feel like a buzz and it's a question as to does it force other, say, billionaire industrialists to put their money where their mouth is in terms of helping the region's industrialisation prospects," he added.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/28/dangote-refinery-oil-ipo-nigeria-africa-energy.html",
    publishedAt: "2026-11-28T06:00:01+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "eight-killed-in-peruvian-military-helico-a45bd669",
    title: "Eight killed in Peruvian military helicopter crash",
    titleJa: "Eight killed in Peruvian military helicopter crash",
    summaryJa: "The pilot was the sole survivor of the crash during a rescue mission in a remote area known for drug trafficking.",
    bodyOriginal: `Eight killed in Peruvian military helicopter crash
- Published
Eight military personnel have been killed in a helicopter crash in a remote area of Peru known for growing and trafficking drugs.
Authorities say the aircraft came down near the town of Sanabamba during a mission to evacuate an army patrol in the valley of the Apurimac, Ene, and Mantaro rivers, known by its Spanish acronym VRAEM.
Often referred to as 'Cocaine Valley', the area is Peru's largest coca-growing valley where gangs and the remnants of the former Shining Path rebel group operate.
The Peruvian ministry of defence said the pilot was the sole survivor of the crash, the cause of which is still unknown.
In its statement, the ministry said "search and rescue operations located the aircraft and the nine military personnel who were on board".
It named the pilot as Enzo Espinoza Roque and said he was evacuated to Lima to "receive specialised medical treatment".
The aircraft was reported missing on Thursday night after rescuing three army personnel.
No further information was shared about why the group needed to be rescued, but it was confirmed that they were among those who were killed in the crash.
Joint Command of the Peruvian Armed Forces posted a tribute online extending "deepest condolences to the family members, friends, and comrades-in-arms of the members of our VRAEM Special Command who lost their lives while carrying out a military mission. May God keep them in His glory".
In February, a MI-17 helicopter crashed in southern Peru in February killing all 15 on board.
Peru, along with Colombia, is one of the world's largest producers of coca leaves and cocaine, according to the United Nations.
Related topics
- Published23 February
- Published15 November`,
    bodyJa: `Eight killed in Peruvian military helicopter crash
- Published
Eight military personnel have been killed in a helicopter crash in a remote area of Peru known for growing and trafficking drugs.
Authorities say the aircraft came down near the town of Sanabamba during a mission to evacuate an army patrol in the valley of the Apurimac, Ene, and Mantaro rivers, known by its Spanish acronym VRAEM.
Often referred to as 'Cocaine Valley', the area is Peru's largest coca-growing valley where gangs and the remnants of the former Shining Path rebel group operate.
The Peruvian ministry of defence said the pilot was the sole survivor of the crash, the cause of which is still unknown.
In its statement, the ministry said "search and rescue operations located the aircraft and the nine military personnel who were on board".
It named the pilot as Enzo Espinoza Roque and said he was evacuated to Lima to "receive specialised medical treatment".
The aircraft was reported missing on Thursday night after rescuing three army personnel.
No further information was shared about why the group needed to be rescued, but it was confirmed that they were among those who were killed in the crash.
Joint Command of the Peruvian Armed Forces posted a tribute online extending "deepest condolences to the family members, friends, and comrades-in-arms of the members of our VRAEM Special Command who lost their lives while carrying out a military mission. May God keep them in His glory".
In February, a MI-17 helicopter crashed in southern Peru in February killing all 15 on board.
Peru, along with Colombia, is one of the world's largest producers of coca leaves and cocaine, according to the United Nations.
Related topics
- Published23 February
- Published15 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwp9d85mlp88o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-28T04:19:16+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/faea/live/b54be270-eadc-11f1-81da-2ff518b71d00.jpg",
    readTime: 4,
  },
  {
    id: "turkish-officials-destroyed-pro-oppositi-be6b98f7",
    title: "Turkish officials 'destroyed' pro-opposition TV channel, owner tells BBC",
    titleJa: "Turkish officials 'destroyed' pro-opposition TV channel, owner tells BBC",
    summaryJa: "The headquarters of Halk TV were raided last month, the latest in a series of crackdowns on news sources deemed critical of the government.",
    bodyOriginal: `Turkish officials 'destroyed' pro-opposition TV channel, owner tells BBC
- Published
Turkish authorities have "destroyed" one of the country's most-watched news channels, its London-based owner has told the BBC.
Speaking to the BBC's Newshour, Cafer Mahiroğlu said that nine people connected to Halk TV were arrested this week on charges including money laundering, bribery and spreading misleading information.
Mahiroğlu said that several of his family members were among those arrested when the pro-opposition channel was taken into government control last month, adding that the allegations against him and Halk TV are "completely wrong".
The Istanbul Chief Public Prosecutor' Office said that two former news anchors of the channel were among the most recent group of people detained.
In a statement, prosecutors accused the anchors of producing "false reports" in exchange for money.
Authorities have also issued an arrest warrant for the channel's news coordinator Kürşad Oğuz who is "abroad", the statement said, without specifying where.
Mahiroğlu told the BBC that he could be sent to prison if he tried to return to Turkey.
"[The government] wants to be in control of the whole media... I'm more worried about my country and my democracy than my channel," he said.
The headquarters of Halk TV was raided by Turkish authorities last month, halting the channel's live broadcasts, the latest in a series of crackdowns on news sources deemed to be critical of Turkish President Tayyip Erdoğan and his administration.
The government subsequently appointed a new administrator to run the channel.
Erdoğan's government controls much of the country's media, which ranks among the worst globally for press freedom, external, though the government insists that it does not detain media workers for carrying out journalistic activities.
However, the president has scaled up a crackdown on dissent since his narrow victory in the 2023 presidential election.
Earlier this month, authorities took control of pro-opposition network Sozcu TV.
Erdoğan's main challenger, mayor of Istanbul Ekrem Imamoğlu, has been jailed on corruption charges and for violating election laws, which he and his party have fiercely denied.
Hundreds of Imamoğlu's supporters have faced similar accusations, while the government has also imprisoned other campaigners, lawyers and comedians.
Related topics
- Published24 March 2025`,
    bodyJa: `Turkish officials 'destroyed' pro-opposition TV channel, owner tells BBC
- Published
Turkish authorities have "destroyed" one of the country's most-watched news channels, its London-based owner has told the BBC.
Speaking to the BBC's Newshour, Cafer Mahiroğlu said that nine people connected to Halk TV were arrested this week on charges including money laundering, bribery and spreading misleading information.
Mahiroğlu said that several of his family members were among those arrested when the pro-opposition channel was taken into government control last month, adding that the allegations against him and Halk TV are "completely wrong".
The Istanbul Chief Public Prosecutor' Office said that two former news anchors of the channel were among the most recent group of people detained.
In a statement, prosecutors accused the anchors of producing "false reports" in exchange for money.
Authorities have also issued an arrest warrant for the channel's news coordinator Kürşad Oğuz who is "abroad", the statement said, without specifying where.
Mahiroğlu told the BBC that he could be sent to prison if he tried to return to Turkey.
"[The government] wants to be in control of the whole media... I'm more worried about my country and my democracy than my channel," he said.
The headquarters of Halk TV was raided by Turkish authorities last month, halting the channel's live broadcasts, the latest in a series of crackdowns on news sources deemed to be critical of Turkish President Tayyip Erdoğan and his administration.
The government subsequently appointed a new administrator to run the channel.
Erdoğan's government controls much of the country's media, which ranks among the worst globally for press freedom, external, though the government insists that it does not detain media workers for carrying out journalistic activities.
However, the president has scaled up a crackdown on dissent since his narrow victory in the 2023 presidential election.
Earlier this month, authorities took control of pro-opposition network Sozcu TV.
Erdoğan's main challenger, mayor of Istanbul Ekrem Imamoğlu, has been jailed on corruption charges and for violating election laws, which he and his party have fiercely denied.
Hundreds of Imamoğlu's supporters have faced similar accusations, while the government has also imprisoned other campaigners, lawyers and comedians.
Related topics
- Published24 March 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cq36gk151xkdo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-28T04:13:45+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/3aaf/live/e29d41d0-ead0-11f1-b97f-cdd549897b30.jpg",
    readTime: 6,
  },
  {
    id: "i-don-t-know-what-i-d-do-without-it-why-68f0aa71",
    title: "'I don't know what I'd do without it': Why shoppers and staff fear losing Poundland",
    titleJa: "'I don't know what I'd do without it': Why shoppers and staff fear losing Poundland",
    summaryJa: "With baskets loaded full of bargains, fans of the much-loved chain tell the BBC the high street doesn't need more empty shops.",
    bodyOriginal: `'I don't know what I'd do without it': Why shoppers and staff fear losing Poundland
- Published
For Charlie Franklyn, a trip to Poundland is almost as routine as going to work.
The care worker from Teesside pops into her local branch nearly every day – it's where she buys cleaning products, beauty bargains and the budget-friendly finds she loves sharing online.
Charlie has been creating social media content for five years, and Poundland is one of her regular filming spots.
Her videos showcasing the store and its wares have proved popular, and although she's never been paid by the retailer, she's been gifted products over the years and built relationships with staff who invite her in to film.
"For me, Poundland is more than just a shopping stop. I buy so many things from there that are much cheaper than in other shops."
'We don't need empty shops on the high street'
The budget retailer has gone into administration, putting 11,000 jobs at risk in the run-up to Christmas. For now, its 600 stores continue to trade as usual but they will eventually close if a buyer can't be found to rescue some or all of the business.
Charlie says she was "surprised by the news" and is worried about what it could mean for shoppers like her.
"With the cost-of-living crisis going on, places like Poundland are so important and we really don't need empty shops on the high street," she tells the BBC.
"I don't know what I'll do without it."
Other shoppers the BBC spoke to are equally concerned. Kimi Browne, 26, from London, doesn't often shop at Poundland but relies on it for seasonal bargains, including Halloween decorations and accessories for her clothes.
She says the retailer is "an important part of the community as it offers affordable products for families".
Rea Catedrilla has a friend who works at the Poundland store in Notting Hill and feels "sad and sorry" for those who could lose their jobs.
She visits Poundland around four times per week because "it's less expensive than other shops and it's very convenient".
Poundland opened its first store in Burton-upon-Trent in 1990 and grew into one of the UK's best-known discount retailers, with 900 shops across the country at its peak.
But rising costs and competition from supermarkets such as Aldi and Lidl put pressure on the business and, in June 2025, it was sold to US investment firm Gordon Brothers for a nominal £1.
There had been signs of a recovery - Poundland made a profit of £18.1m in the year to September, compared with a £68m loss the previous year. But Gordon Brothers insists the business has repeatedly missed its budget forecasts and remains "vulnerable to any potential downturn in future trading".
News of the administration has left many Poundland staff on edge. Aboud, 39, who manages the Camden branch in north London, says it feels like a "slap in the face", as he thought the chain had started to recover over the last 18 months.
"Everything we've worked hard for was for nothing. Someone has come in and dismantled all that effort."
Aboud says his colleagues at the store have been emotional and that it's "very worrying to have a job at risk given the current climate".
But he adds that his team "are still hopeful" a buyer could rescue the chain and they continue to give "100% regardless of the circumstances".
'Yesterday's business'
Retail expert Mary Portas said that when Poundland first opened, it was "everything under one roof that you didn't even know you wanted or needed" but it failed to keep pace as the market evolved.
While inflation has made it harder to sustain the £1 pricing model, other discount retailers have also made value shopping a more appealing experience, she says.
"Value brands, instead of looking shabby, which quite frankly Poundland often did, have taken themselves into a much better place," she says.
"On so many levels, Poundland just felt like yesterday's business."
The company has now appointed consultancy AlixPartners to oversee a sale of part or all of the discount retailer. Administrators will decide whether to sell the business as a whole or break it up, with the latter considered the more likely outcome.
Helen Howes, Poundland's store manager in Camborne, Cornwall, says she wishes staff "could have been told more at times".
She adds that losing Poundland would be "devastating" for the town as it's one of its larger shops and an important draw for shoppers.
Jilly, who shops at the branch in Ealing, says the store has been a "godsend" and that it would be a blow to the local community if it closed.
Her shopping trolley is filled with everything from cleaning products and stationery to "upmarket things that I will gift for Christmas".
"It's tragic, everyone losing their jobs just before Christmas," she adds.
Additional reporting by Emma Simpson.
Related topics
- Published3 days ago
- Published3 days ago
- Published3 days ago`,
    bodyJa: `'I don't know what I'd do without it': Why shoppers and staff fear losing Poundland
- Published
For Charlie Franklyn, a trip to Poundland is almost as routine as going to work.
The care worker from Teesside pops into her local branch nearly every day – it's where she buys cleaning products, beauty bargains and the budget-friendly finds she loves sharing online.
Charlie has been creating social media content for five years, and Poundland is one of her regular filming spots.
Her videos showcasing the store and its wares have proved popular, and although she's never been paid by the retailer, she's been gifted products over the years and built relationships with staff who invite her in to film.
"For me, Poundland is more than just a shopping stop. I buy so many things from there that are much cheaper than in other shops."
'We don't need empty shops on the high street'
The budget retailer has gone into administration, putting 11,000 jobs at risk in the run-up to Christmas. For now, its 600 stores continue to trade as usual but they will eventually close if a buyer can't be found to rescue some or all of the business.
Charlie says she was "surprised by the news" and is worried about what it could mean for shoppers like her.
"With the cost-of-living crisis going on, places like Poundland are so important and we really don't need empty shops on the high street," she tells the BBC.
"I don't know what I'll do without it."
Other shoppers the BBC spoke to are equally concerned. Kimi Browne, 26, from London, doesn't often shop at Poundland but relies on it for seasonal bargains, including Halloween decorations and accessories for her clothes.
She says the retailer is "an important part of the community as it offers affordable products for families".
Rea Catedrilla has a friend who works at the Poundland store in Notting Hill and feels "sad and sorry" for those who could lose their jobs.
She visits Poundland around four times per week because "it's less expensive than other shops and it's very convenient".
Poundland opened its first store in Burton-upon-Trent in 1990 and grew into one of the UK's best-known discount retailers, with 900 shops across the country at its peak.
But rising costs and competition from supermarkets such as Aldi and Lidl put pressure on the business and, in June 2025, it was sold to US investment firm Gordon Brothers for a nominal £1.
There had been signs of a recovery - Poundland made a profit of £18.1m in the year to September, compared with a £68m loss the previous year. But Gordon Brothers insists the business has repeatedly missed its budget forecasts and remains "vulnerable to any potential downturn in future trading".
News of the administration has left many Poundland staff on edge. Aboud, 39, who manages the Camden branch in north London, says it feels like a "slap in the face", as he thought the chain had started to recover over the last 18 months.
"Everything we've worked hard for was for nothing. Someone has come in and dismantled all that effort."
Aboud says his colleagues at the store have been emotional and that it's "very worrying to have a job at risk given the current climate".
But he adds that his team "are still hopeful" a buyer could rescue the chain and they continue to give "100% regardless of the circumstances".
'Yesterday's business'
Retail expert Mary Portas said that when Poundland first opened, it was "everything under one roof that you didn't even know you wanted or needed" but it failed to keep pace as the market evolved.
While inflation has made it harder to sustain the £1 pricing model, other discount retailers have also made value shopping a more appealing experience, she says.
"Value brands, instead of looking shabby, which quite frankly Poundland often did, have taken themselves into a much better place," she says.
"On so many levels, Poundland just felt like yesterday's business."
The company has now appointed consultancy AlixPartners to oversee a sale of part or all of the discount retailer. Administrators will decide whether to sell the business as a whole or break it up, with the latter considered the more likely outcome.
Helen Howes, Poundland's store manager in Camborne, Cornwall, says she wishes staff "could have been told more at times".
She adds that losing Poundland would be "devastating" for the town as it's one of its larger shops and an important draw for shoppers.
Jilly, who shops at the branch in Ealing, says the store has been a "godsend" and that it would be a blow to the local community if it closed.
Her shopping trolley is filled with everything from cleaning products and stationery to "upmarket things that I will gift for Christmas".
"It's tragic, everyone losing their jobs just before Christmas," she adds.
Additional reporting by Emma Simpson.
Related topics
- Published3 days ago
- Published3 days ago
- Published3 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c65y1l9j7j9ko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-28T01:12:28+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8bf6/live/878d30a0-ea4b-11f1-b220-b9f21129b546.jpg",
    readTime: 10,
  },
  {
    id: "poison-seller-kenneth-law-apologises-in-bcd9c26d",
    title: "'Poison seller' Kenneth Law apologises in court to the families of his victims",
    titleJa: "'Poison seller' Kenneth Law apologises in court to the families of his victims",
    summaryJa: "The Canadian man, who pleaded guilty to 14 counts of aiding and abetting suicide earlier this year, said he was remorseful for his actions.",
    bodyOriginal: `'Poison seller' Kenneth Law apologises in court to the families of his victims
- Published
The Canadian man who sold toxic chemicals through online suicide forums in 40 countries apologised in court to the families of the victims, saying he deeply regrets his actions and will never repeat them.
Kenneth Law made the remarks on Friday during a sentencing hearing where prosecutors asked a judge to give him a 25-year prison term.
The 61-year-old pleaded guilty in May to 14 counts of aiding the suicide deaths of 14 people in Ontario, Canada, though he has admitted to causing the deaths of dozens of victims in England and Wales.
He will not face charges in the UK or over any British deaths under a plea deal which saw Canadian authorities withdraw more serious charges of murder.
During Friday's sentencing hearing in an Ontario court, prosecutors stressed that many of his victims were young and struggling with mental distress.
If Law receives the prosecution's recommended sentence, he would serve just under 20 years in prison, after accounting for credit for time served since his May 2023 arrest.
As she sought to make her case in court on Friday, Crown Attorney Kathleen Doherty described Law as a predator taking advantage of "vulnerable people".
"What they needed was help. But what they found was Mr Law and his products for death," Doherty said.
She also said Law's motives were financial.
"If people could pay, he sold it to them. There's no discussion or inquiries or anything going on whereby Mr Law would have any ability to appreciate the circumstances of the individual he was dealing with," she said.
Law's defence lawyer, Matthew Gourlay, countered those claims, arguing that his client was not responsible for any of their battles with mental illness..
"Each of these incidents is its own unique tragedy," Gourlay said. "Mr Law may be a common denominator between them, but Mr Law was not the cause of the struggles and hardships that caused all these victims to seek out his products in the first place."
He said Law held a "misguided belief" he was helping his victims
Law's defence attorney has asked the court to give him a 12-year sentence.
At the end of the hearing, Law told the court that he had deep regret for aiding in the suicide deaths of his victims.
"To the families of the victims, words can never replace the loss of your loved ones. I convey my deepest condolences. I remain remorseful. I'm sorry."
The sentencing hearing followed an emotional few days of testimony in September, when grieving family members and friends told the court of the pain Law had caused.
Those impact statements will be taken into account at sentencing, which is due at a later date.
Authorities said the former chef sold about 1,200 packages of toxic substances to recipients - who he met in online suicide forums - in 40 countries, roughly a quarter of which were sent to the UK.
If you or anyone you know has been affected by the issues raised in this article, details of organisations offering information are available at BBC Action Line
Related topics
- Published23 September`,
    bodyJa: `'Poison seller' Kenneth Law apologises in court to the families of his victims
- Published
The Canadian man who sold toxic chemicals through online suicide forums in 40 countries apologised in court to the families of the victims, saying he deeply regrets his actions and will never repeat them.
Kenneth Law made the remarks on Friday during a sentencing hearing where prosecutors asked a judge to give him a 25-year prison term.
The 61-year-old pleaded guilty in May to 14 counts of aiding the suicide deaths of 14 people in Ontario, Canada, though he has admitted to causing the deaths of dozens of victims in England and Wales.
He will not face charges in the UK or over any British deaths under a plea deal which saw Canadian authorities withdraw more serious charges of murder.
During Friday's sentencing hearing in an Ontario court, prosecutors stressed that many of his victims were young and struggling with mental distress.
If Law receives the prosecution's recommended sentence, he would serve just under 20 years in prison, after accounting for credit for time served since his May 2023 arrest.
As she sought to make her case in court on Friday, Crown Attorney Kathleen Doherty described Law as a predator taking advantage of "vulnerable people".
"What they needed was help. But what they found was Mr Law and his products for death," Doherty said.
She also said Law's motives were financial.
"If people could pay, he sold it to them. There's no discussion or inquiries or anything going on whereby Mr Law would have any ability to appreciate the circumstances of the individual he was dealing with," she said.
Law's defence lawyer, Matthew Gourlay, countered those claims, arguing that his client was not responsible for any of their battles with mental illness..
"Each of these incidents is its own unique tragedy," Gourlay said. "Mr Law may be a common denominator between them, but Mr Law was not the cause of the struggles and hardships that caused all these victims to seek out his products in the first place."
He said Law held a "misguided belief" he was helping his victims
Law's defence attorney has asked the court to give him a 12-year sentence.
At the end of the hearing, Law told the court that he had deep regret for aiding in the suicide deaths of his victims.
"To the families of the victims, words can never replace the loss of your loved ones. I convey my deepest condolences. I remain remorseful. I'm sorry."
The sentencing hearing followed an emotional few days of testimony in September, when grieving family members and friends told the court of the pain Law had caused.
Those impact statements will be taken into account at sentencing, which is due at a later date.
Authorities said the former chef sold about 1,200 packages of toxic substances to recipients - who he met in online suicide forums - in 40 countries, roughly a quarter of which were sent to the UK.
If you or anyone you know has been affected by the issues raised in this article, details of organisations offering information are available at BBC Action Line
Related topics
- Published23 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmx2898wq2qjo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-28T00:56:55+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/6398/live/0d6eb230-5b6c-11f1-a914-b7de1b16af02.jpg",
    readTime: 8,
  },
  {
    id: "inflation-has-shoppers-hunting-for-value-2832b0c1",
    title: "Inflation has shoppers hunting for value. That bodes well for Black Friday",
    titleJa: "Inflation has shoppers hunting for value. That bodes well for Black Friday",
    summaryJa: "Even as consumers face macroeconomic headwinds, retailers are expecting robust holiday spending through Black Friday and beyond.",
    bodyOriginal: `Economic headwinds have made consumers more cautious — but new data and reports from retailers are painting a picture of robust holiday spending through Black Friday and beyond.
The macroeconomic environment has squeezed wallets. High inflation, fluctuating gas prices and labor uncertainty have dampened consumer sentiment and contributed to a pullback in spending. October's consumer price index rose a seasonally adjusted 0.4%, coming in higher than expected, while the personal consumption expenditures price index accelerated to a seasonally adjusted 3.8% in October compared with last year. Meanwhile, October retail sales grew at their slowest pace in nearly a year, according to the CNBC/NRF Retail Monitor.
The Conference Board's Consumer Confidence Index slid to its lowest since 2014 in September, with respondents citing concerns about inflation and the job market. It's translated into caution from some retailers like Walmart and Lowe's, which have reported slower sales, smaller baskets and drops in big-ticket and discretionary purchases.
Despite that pullback, recent earnings reports and end-of-year forecasts suggest consumers are still willing to shell out for the holidays.
Planned spending on gifts and nongifts is estimated to be $1,049 on average this year, up 5.9% from $990 last year, according to The Conference Board. Adjusting for inflation, that figure is still up 3.2% year over year.
Holiday sales are expected to top $1 trillion this year, but that growth is boosted by inflation. Though consumers have said they're willing to spend, experts have noted that shoppers are still emphasizing value and looking for deals where they can. Adobe data found that in the first 22 days of November — what it considers the beginning of the holiday season — consumers spent $82.5 billion online, marking a 9.1% year-over-year increase.
That's translating to the Black Friday and Cyber Monday week, too, as consumers take advantage of deals that started days before the traditional Friday blitz. Salesforce is predicting a record-breaking holiday week between Nov. 24 and Nov. 30, as it expects online sales to reach $357 billion globally and $84 billion in the U.S., both marking 6% year-over-year increases.
The report also found that retailers are offering bigger markdowns than last year, with discount rates up 8% in the U.S. in November.
And according to Deloitte's Black Friday survey, participation in the shopping holiday this year is expected to be the highest seen since 2016, with 87% of shoppers reporting they plan to buy during Black Friday and Cyber Monday sales.
That number is up from 82% in 2025. Consumers are expecting to spend an average of $624 this holiday, similar to last year's numbers, and Generation Z is going all in on those deals, according to Deloitte, which surveyed 1,200 consumers in mid-October. That echoes similar behavior from the cohort last year.
"It's sort of the mix of feeling the squeeze on prices, people thinking about their economic condition and their financial position, but still wanting to protect the holidays," Brian McCarthy, retail strategy lead at Deloitte, told CNBC in an interview.
He added that even as shoppers pulled back on spending over the past few months and delayed big purchases, that spend is now being more heavily concentrated into promotional windows like the holiday season. They're searching for more deals, becoming more savvy and deferring some spending.
The Deloitte data also found that 40% of Gen Z shoppers plan to use buy now, pay later for their shopping this holiday season.
"People do care about the holidays and want to make sure they can buy those gifts to share with their friends and family, but it's another way of deferring when they're going to have to pay for that item," McCarthy said.
Retailers see continued spending
On the other side of the cash register, retailers are expecting similar holiday shopping behavior and reported optimism about the consumer in earnings reports over the past two weeks.
Walmart CFO John David Rainey told CNBC last week that the company is continuing to see a resilient consumer. The retailer is leaning into value with rollbacks and deals, and Rainey said the holiday quarter was "off to a pretty good start" as macroeconomic trends start to show signs of potential improvement.
"The fact remains that payrolls are healthy, the equity markets are holding up in the face of geopolitical uncertainty, and even though consumer sentiment is somewhat lower, it hasn't translated into reduced economic output," Rainey said.
Target executives also said last week that the retailer is optimistic about holiday spending this season. The company is pricing thousands of products at $5 and under and investing in elevated products while prioritizing low prices, they said.
"We're encouraged by the start of the quarter that we've seen so far," CEO Michael Fiddelke told reporters following the company's third-quarter earnings report. "We're really excited for what guests are going to find at Target this holiday season."
Best Buy CEO Jason Bonfig told CNBC on Tuesday that while the company is seeing consumers place higher emphasis on value, those shoppers are also looking to upgrade products, sometimes into "more premium price points."
Lowe's is also expecting a solid holiday season, with CEO Marvin Ellison telling CNBC last week that the company's November sales to date are in line with its expectations. The home improvement company is also emphasizing deals for customers who may be more price-conscious, but Ellison said he's still "optimistic."
Executives at TJX Companies, a retailer known for its value proposition, said on an earnings call with analysts last week that the company is expecting sales momentum to accelerate throughout the holiday season.
"In the current environment, we believe value will be top of mind for many consumers this holiday season," CEO Ernie Herrman said on the call.
Still, TJX said warmer weather in the beginning of the fourth quarter led to a sales slowdown. The company also reported weak fourth-quarter guidance, coming in below Wall Street expectations for earnings and same-store sales. Competitor Burlington Stores also posted weak sales and provided a lower-than-expected outlook.
Gap Inc. saw a similar trend. CEO Richard Dickson told CNBC that the company's sales lagged at the beginning of the quarter due to warmer weather. The retailer posted flat comparable sales for its fiscal third quarter last week and reported sinking sales at its Athleta and Banana Republic banners. It also lowered its guidance.
But Dickson said the retailer is optimistic about colder weather beginning to drive spending again.
"We're entering the peak holiday season and selling weeks with pent-up demand and hopefully maintained good weather for shopping," Dickson said. "This could be, and would be, a source of upside."`,
    bodyJa: `Economic headwinds have made consumers more cautious — but new data and reports from retailers are painting a picture of robust holiday spending through Black Friday and beyond.
The macroeconomic environment has squeezed wallets. High inflation, fluctuating gas prices and labor uncertainty have dampened consumer sentiment and contributed to a pullback in spending. October's consumer price index rose a seasonally adjusted 0.4%, coming in higher than expected, while the personal consumption expenditures price index accelerated to a seasonally adjusted 3.8% in October compared with last year. Meanwhile, October retail sales grew at their slowest pace in nearly a year, according to the CNBC/NRF Retail Monitor.
The Conference Board's Consumer Confidence Index slid to its lowest since 2014 in September, with respondents citing concerns about inflation and the job market. It's translated into caution from some retailers like Walmart and Lowe's, which have reported slower sales, smaller baskets and drops in big-ticket and discretionary purchases.
Despite that pullback, recent earnings reports and end-of-year forecasts suggest consumers are still willing to shell out for the holidays.
Planned spending on gifts and nongifts is estimated to be $1,049 on average this year, up 5.9% from $990 last year, according to The Conference Board. Adjusting for inflation, that figure is still up 3.2% year over year.
Holiday sales are expected to top $1 trillion this year, but that growth is boosted by inflation. Though consumers have said they're willing to spend, experts have noted that shoppers are still emphasizing value and looking for deals where they can. Adobe data found that in the first 22 days of November — what it considers the beginning of the holiday season — consumers spent $82.5 billion online, marking a 9.1% year-over-year increase.
That's translating to the Black Friday and Cyber Monday week, too, as consumers take advantage of deals that started days before the traditional Friday blitz. Salesforce is predicting a record-breaking holiday week between Nov. 24 and Nov. 30, as it expects online sales to reach $357 billion globally and $84 billion in the U.S., both marking 6% year-over-year increases.
The report also found that retailers are offering bigger markdowns than last year, with discount rates up 8% in the U.S. in November.
And according to Deloitte's Black Friday survey, participation in the shopping holiday this year is expected to be the highest seen since 2016, with 87% of shoppers reporting they plan to buy during Black Friday and Cyber Monday sales.
That number is up from 82% in 2025. Consumers are expecting to spend an average of $624 this holiday, similar to last year's numbers, and Generation Z is going all in on those deals, according to Deloitte, which surveyed 1,200 consumers in mid-October. That echoes similar behavior from the cohort last year.
"It's sort of the mix of feeling the squeeze on prices, people thinking about their economic condition and their financial position, but still wanting to protect the holidays," Brian McCarthy, retail strategy lead at Deloitte, told CNBC in an interview.
He added that even as shoppers pulled back on spending over the past few months and delayed big purchases, that spend is now being more heavily concentrated into promotional windows like the holiday season. They're searching for more deals, becoming more savvy and deferring some spending.
The Deloitte data also found that 40% of Gen Z shoppers plan to use buy now, pay later for their shopping this holiday season.
"People do care about the holidays and want to make sure they can buy those gifts to share with their friends and family, but it's another way of deferring when they're going to have to pay for that item," McCarthy said.
Retailers see continued spending
On the other side of the cash register, retailers are expecting similar holiday shopping behavior and reported optimism about the consumer in earnings reports over the past two weeks.
Walmart CFO John David Rainey told CNBC last week that the company is continuing to see a resilient consumer. The retailer is leaning into value with rollbacks and deals, and Rainey said the holiday quarter was "off to a pretty good start" as macroeconomic trends start to show signs of potential improvement.
"The fact remains that payrolls are healthy, the equity markets are holding up in the face of geopolitical uncertainty, and even though consumer sentiment is somewhat lower, it hasn't translated into reduced economic output," Rainey said.
Target executives also said last week that the retailer is optimistic about holiday spending this season. The company is pricing thousands of products at $5 and under and investing in elevated products while prioritizing low prices, they said.
"We're encouraged by the start of the quarter that we've seen so far," CEO Michael Fiddelke told reporters following the company's third-quarter earnings report. "We're really excited for what guests are going to find at Target this holiday season."
Best Buy CEO Jason Bonfig told CNBC on Tuesday that while the company is seeing consumers place higher emphasis on value, those shoppers are also looking to upgrade products, sometimes into "more premium price points."
Lowe's is also expecting a solid holiday season, with CEO Marvin Ellison telling CNBC last week that the company's November sales to date are in line with its expectations. The home improvement company is also emphasizing deals for customers who may be more price-conscious, but Ellison said he's still "optimistic."
Executives at TJX Companies, a retailer known for its value proposition, said on an earnings call with analysts last week that the company is expecting sales momentum to accelerate throughout the holiday season.
"In the current environment, we believe value will be top of mind for many consumers this holiday season," CEO Ernie Herrman said on the call.
Still, TJX said warmer weather in the beginning of the fourth quarter led to a sales slowdown. The company also reported weak fourth-quarter guidance, coming in below Wall Street expectations for earnings and same-store sales. Competitor Burlington Stores also posted weak sales and provided a lower-than-expected outlook.
Gap Inc. saw a similar trend. CEO Richard Dickson told CNBC that the company's sales lagged at the beginning of the quarter due to warmer weather. The retailer posted flat comparable sales for its fiscal third quarter last week and reported sinking sales at its Athleta and Banana Republic banners. It also lowered its guidance.
But Dickson said the retailer is optimistic about colder weather beginning to drive spending again.
"We're entering the peak holiday season and selling weeks with pent-up demand and hopefully maintained good weather for shopping," Dickson said. "This could be, and would be, a source of upside."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/27/black-friday-2026-inflation-value-deals.html",
    publishedAt: "2026-11-27T22:00:57+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "spanish-pm-and-rivals-rally-supporters-i-91c209f1",
    title: "Spanish PM and rivals rally supporters in final pitch for votes",
    titleJa: "Spanish PM and rivals rally supporters in final pitch for votes",
    summaryJa: "Prime Minister Pedro Sánchez wants to defy the polls, and his main rivals accuse him of not telling the truth and of \"betrayal\".",
    bodyOriginal: `Spanish PM and rivals rally supporters in final pitch for votes
- Published
Spain's main party leaders have held their final rallies ahead of Sunday's election, with Socialist Prime Minister Pedro Sánchez saying he is confident of defying the polls.
"I cannot imagine us losing," he said, posing for selfies with supporters in red T-shirts and accusing conservative rival Alberto Núñez Feijóo of planning a coalition with the far right.
Feijóo's People's Party (PP) is narrowly ahead in the polls, and in the final hours of the campaign he travelled first to Barcelona and then Seville, promising voters a new political era of "truth, decency and good governance".
He accused Sánchez of evading questions on key issues like corruption, rail disasters, immigration and the national debt.
The Socialist leader heads one of Europe's few left-wing governments, and with the French presidential elections five months away, there is a real chance that two of the continent's biggest economies could move to the right in quick succession.
Almost 39 million people have a vote in Spain and while commentators expect a high turnout, most polls have suggested a close finish. Under Spanish electoral law, no polls have been published since Monday.
"This time, yes, we're going to do it," Feijóo told PP supporters, in a nod to his failure to form a government three years ago despite winning most seats.
If he gets to form a government this time, it will be with the support of anti-immigration party Vox, led by Santiago Abascal, whose final rally took place in front of thousands of people in a bull-ring in Valencia on Spain's east coast.
The venue was filled with Spanish flags and green Vox banners, and one of the biggest cheers of the night came when the secretary general of the party called for "less burka and less halal".
Ignacio Garriga said he was not acting out of hatred but love for the homeland.
A small section of the crowd could be heard chanting "Viva Franco" in reference to the dictator, whose death in 1975 heralded the start of Spain's transition to democracy.
A number of first-time voters at the rally said they were supporting Vox because of its policies on immigration.
Lledó, 18, said what had happened in Ceuta in the summer, when more than 70,000 migrants crossed into the Spanish territory from Morocco, showed Sánchez was not able to control the country's border.
She had come to the bullring with her mum and aunt, Carli Chilet, who argued that Vox "are the best for women's rights".
Vox is hoping to almost double its seats from the 33 it won three years ago. It backs policies such as "national priority" - putting Spanish citizens first for welfare - and "remigration" for foreigners not considered to be contributing to the economy.
Leaders clash in final Spain election debate as housing dominates run-in
- Published1 day ago
Spanish election: What you need to know and what's at stake
- Published18 hours ago
Who to watch in Spain's election race
- Published18 hours ago
Clashing political visions reflect a divided Spain ahead of election
- Published3 days ago
The final day of campaigning was very much in the shadow of a four-way TV debate the night before that exposed Spain's sharply polarised politics.
All four leaders had solutions for the housing crisis. Feijóo said the PP would build a million homes over four years, while Sánchez said housing should be a right not an object of speculation and profit.
While the conservatives tried to turn the spotlight on the series of scandals that have overshadowed the Socialists' term in office, Sánchez and his left-wing ally Ada Colau, who heads Frente Amplio (The Broad Front), focused on women's rights.
The two leaders seized on a moment in the debate when the PP leader accused Colau and the rest of the left of staying quiet during a flood disaster in Valencia, briefly moving his finger to his lips. The word he used "calladita" is a diminutive and can also be used to tell a woman to "keep quiet" in a condescending manner.
Sánchez reacted immediately and called on him to show "a little respect", accusing him of sexism.
Feijóo sought to clarify what he meant on Friday, and accused Ada Colau of remaining silent during "these years of corruption". His decision to wind up his campaign in Seville was significant, because the wider southern region of Andalusia has 61 seats in Spain's 350-seat parliament, more than any other.
Andalusia is also important because it is run by a coalition made up of the PP and Abascal's Vox, as are three other regions, Extremadura, Aragón, and Castilla y León.
Feijóo has insisted he wants to govern with a majority, backed up by "parliamentary support agreements" with Vox and says he has never spoken to Abascal about giving Vox ministerial power.
"Governing is about managing, and I have spent my whole life preparing for this moment," he said in Seville.
One of his new supporters at the rally was a retired woman called Isabel who told Spanish public broadvaster RTVE that she was attending a PP rally for the first time. The formerly loyal Socialist voter said she was "disillusioned" with a party led by Sánchez. Another voter at the rally said Spain needed "a good manager".
Sánchez took to the stage in Madrid with his wife Begoña Gómez, and donned a red T-shirt that read "power of the people".
He then went on to praise Colau and her left-wing coalition's campaign.
"These elections are about moving Spain forward, not taking it backwards," he said.
Socialist supporter Leon Felipe, 25, told Reuters news agency: "Well, I think what's at stake in these elections is a big deal, is not a change of government... but rather a return to the past - a return to Franco's dictatorship.
"So, I believe that young must mobilise."
As he was speaking, Colau told a large audience in the south of Madrid that not only would they "not remain silent, we will win", vowing to form another "progressive government".`,
    bodyJa: `Spanish PM and rivals rally supporters in final pitch for votes
- Published
Spain's main party leaders have held their final rallies ahead of Sunday's election, with Socialist Prime Minister Pedro Sánchez saying he is confident of defying the polls.
"I cannot imagine us losing," he said, posing for selfies with supporters in red T-shirts and accusing conservative rival Alberto Núñez Feijóo of planning a coalition with the far right.
Feijóo's People's Party (PP) is narrowly ahead in the polls, and in the final hours of the campaign he travelled first to Barcelona and then Seville, promising voters a new political era of "truth, decency and good governance".
He accused Sánchez of evading questions on key issues like corruption, rail disasters, immigration and the national debt.
The Socialist leader heads one of Europe's few left-wing governments, and with the French presidential elections five months away, there is a real chance that two of the continent's biggest economies could move to the right in quick succession.
Almost 39 million people have a vote in Spain and while commentators expect a high turnout, most polls have suggested a close finish. Under Spanish electoral law, no polls have been published since Monday.
"This time, yes, we're going to do it," Feijóo told PP supporters, in a nod to his failure to form a government three years ago despite winning most seats.
If he gets to form a government this time, it will be with the support of anti-immigration party Vox, led by Santiago Abascal, whose final rally took place in front of thousands of people in a bull-ring in Valencia on Spain's east coast.
The venue was filled with Spanish flags and green Vox banners, and one of the biggest cheers of the night came when the secretary general of the party called for "less burka and less halal".
Ignacio Garriga said he was not acting out of hatred but love for the homeland.
A small section of the crowd could be heard chanting "Viva Franco" in reference to the dictator, whose death in 1975 heralded the start of Spain's transition to democracy.
A number of first-time voters at the rally said they were supporting Vox because of its policies on immigration.
Lledó, 18, said what had happened in Ceuta in the summer, when more than 70,000 migrants crossed into the Spanish territory from Morocco, showed Sánchez was not able to control the country's border.
She had come to the bullring with her mum and aunt, Carli Chilet, who argued that Vox "are the best for women's rights".
Vox is hoping to almost double its seats from the 33 it won three years ago. It backs policies such as "national priority" - putting Spanish citizens first for welfare - and "remigration" for foreigners not considered to be contributing to the economy.
Leaders clash in final Spain election debate as housing dominates run-in
- Published1 day ago
Spanish election: What you need to know and what's at stake
- Published18 hours ago
Who to watch in Spain's election race
- Published18 hours ago
Clashing political visions reflect a divided Spain ahead of election
- Published3 days ago
The final day of campaigning was very much in the shadow of a four-way TV debate the night before that exposed Spain's sharply polarised politics.
All four leaders had solutions for the housing crisis. Feijóo said the PP would build a million homes over four years, while Sánchez said housing should be a right not an object of speculation and profit.
While the conservatives tried to turn the spotlight on the series of scandals that have overshadowed the Socialists' term in office, Sánchez and his left-wing ally Ada Colau, who heads Frente Amplio (The Broad Front), focused on women's rights.
The two leaders seized on a moment in the debate when the PP leader accused Colau and the rest of the left of staying quiet during a flood disaster in Valencia, briefly moving his finger to his lips. The word he used "calladita" is a diminutive and can also be used to tell a woman to "keep quiet" in a condescending manner.
Sánchez reacted immediately and called on him to show "a little respect", accusing him of sexism.
Feijóo sought to clarify what he meant on Friday, and accused Ada Colau of remaining silent during "these years of corruption". His decision to wind up his campaign in Seville was significant, because the wider southern region of Andalusia has 61 seats in Spain's 350-seat parliament, more than any other.
Andalusia is also important because it is run by a coalition made up of the PP and Abascal's Vox, as are three other regions, Extremadura, Aragón, and Castilla y León.
Feijóo has insisted he wants to govern with a majority, backed up by "parliamentary support agreements" with Vox and says he has never spoken to Abascal about giving Vox ministerial power.
"Governing is about managing, and I have spent my whole life preparing for this moment," he said in Seville.
One of his new supporters at the rally was a retired woman called Isabel who told Spanish public broadvaster RTVE that she was attending a PP rally for the first time. The formerly loyal Socialist voter said she was "disillusioned" with a party led by Sánchez. Another voter at the rally said Spain needed "a good manager".
Sánchez took to the stage in Madrid with his wife Begoña Gómez, and donned a red T-shirt that read "power of the people".
He then went on to praise Colau and her left-wing coalition's campaign.
"These elections are about moving Spain forward, not taking it backwards," he said.
Socialist supporter Leon Felipe, 25, told Reuters news agency: "Well, I think what's at stake in these elections is a big deal, is not a change of government... but rather a return to the past - a return to Franco's dictatorship.
"So, I believe that young must mobilise."
As he was speaking, Colau told a large audience in the south of Madrid that not only would they "not remain silent, we will win", vowing to form another "progressive government".`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c8wy5p4gdnwvo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-11-27T21:55:53+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1bb1/live/dd63ff10-ea99-11f1-a094-5fdc692f3e33.jpg",
    readTime: 10,
  },
  {
    id: "these-stocks-soared-the-most-during-a-wi-603de0ec",
    title: "These stocks soared the most during a wild week highlighted by Huang’s return to Nvidia",
    titleJa: "These stocks soared the most during a wild week highlighted by Huang’s return to Nvidia",
    summaryJa: "Nvidia’s stock soared this week, but was still down nearly 28% for November and 21% for 2026.",
    bodyOriginal: `Nvidia’s stock soared this week, but was still down nearly 28% for November and 21% for 2026.`,
    bodyJa: `Nvidia’s stock soared this week, but was still down nearly 28% for November and 21% for 2026.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/these-stocks-soared-the-most-during-a-wild-week-highlighted-by-huangs-return-to-nvidia-578b3f9a?mod=mw_rss_topstories",
    publishedAt: "2026-11-27T20:16:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-70107432",
    readTime: 2,
  },
  {
    id: "the-warnings-behind-this-week-s-stock-ma-e74bd764",
    title: "The warnings behind this week’s stock-market rally",
    titleJa: "The warnings behind this week’s stock-market rally",
    summaryJa: "Also in Weekend Reads: Important tips for Medicare enrollment, how to spot online shopping scams and marital advice from The Moneyist.",
    bodyOriginal: `Also in Weekend Reads: Important tips for Medicare enrollment, how to spot online shopping scams and marital advice from The Moneyist.`,
    bodyJa: `Also in Weekend Reads: Important tips for Medicare enrollment, how to spot online shopping scams and marital advice from The Moneyist.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/the-warnings-behind-this-weeks-stock-market-rally-86e5319c?mod=mw_rss_topstories",
    publishedAt: "2026-11-27T18:40:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-85185426",
    readTime: 2,
  },
  {
    id: "budget-airline-norse-atlantic-files-for-db363f7c",
    title: "Budget airline Norse Atlantic files for bankruptcy in Europe after failing to secure funding",
    titleJa: "Budget airline Norse Atlantic files for bankruptcy in Europe after failing to secure funding",
    summaryJa: "Budget carrier Norse Atlantic filed for bankruptcy Friday, saying it failed to secure funding after soaring fuel costs strained the company's operations.",
    bodyOriginal: `Budget carrier Norse Atlantic filed for bankruptcy Friday, saying it failed to secure funding after soaring fuel costs strained the company's operations throughout the year.
Its parent company, Norse Atlantic ASA, concluded that the Norwegian carrier no longer has a basis to continue operations.
"Despite extensive efforts, the Company has so far not been able to secure sufficient funding to meet its short-term liquidity needs," the firm said in a statement Friday.
It comes days after Norse said it's facing a "critical financial situation" and was considering its options from a strategic takeover to ACMI contracts, which refer to short-term capacity leasing. The company's shares closed 85% lower on Wednesday.
The board has now filed a bankruptcy petition with the Agder District Court, where a trustee will be appointed to manage the process further.
"The Board of Norse Atlantic Airways AS has made the difficult decision to file for bankruptcy despite extensive efforts from the Company and the Group to find a solution," Norse Atlantic CEO Eivind Roald said.
"We are deeply sorry for the impact this has on our passengers, employees and partners. The Board, management and advisers of the listed entity Norse Atlantic ASA and the UK subsidiary are working to find a solution for the remaining part of the business to continue operations," Roald added.
The company has canceled all flights, and ticket sales have been discontinued.
Norse was founded in March 2021 and offered cheap flights between Europe, North America, Africa and Asia.
Soaring fuel costs strain airlines
The Iran war began on Feb. 28 and caused jet fuel prices to skyrocket, forcing airlines around the world to grapple with higher costs. Prices are now up nearly 72% to $155 per barrel year-on-year as of the week ending Nov. 20, according to the International Air Transport Association's Jet Fuel Price Monitor.
Norse Atlantic's Roald told CNBC in May that he wasn't "overly concerned" about access to fuel but flagged that the company had canceled over 700 flights, which impacted more than 240,000 passengers.
Ryanair's CEO Michael O'Leary warned in April that if jet fuel prices continued to stay elevated throughout the year, then other European airlines were likely to face "financial difficulties" during the winter season.
In fact, several European airlines have stopped operating this winter, including Slovakia's AirExplore, Spain's AlbaStar, Ireland's Fly4 and Spain's Plus Ultra, which has canceled all flights but hasn't permanently closed.`,
    bodyJa: `Budget carrier Norse Atlantic filed for bankruptcy Friday, saying it failed to secure funding after soaring fuel costs strained the company's operations throughout the year.
Its parent company, Norse Atlantic ASA, concluded that the Norwegian carrier no longer has a basis to continue operations.
"Despite extensive efforts, the Company has so far not been able to secure sufficient funding to meet its short-term liquidity needs," the firm said in a statement Friday.
It comes days after Norse said it's facing a "critical financial situation" and was considering its options from a strategic takeover to ACMI contracts, which refer to short-term capacity leasing. The company's shares closed 85% lower on Wednesday.
The board has now filed a bankruptcy petition with the Agder District Court, where a trustee will be appointed to manage the process further.
"The Board of Norse Atlantic Airways AS has made the difficult decision to file for bankruptcy despite extensive efforts from the Company and the Group to find a solution," Norse Atlantic CEO Eivind Roald said.
"We are deeply sorry for the impact this has on our passengers, employees and partners. The Board, management and advisers of the listed entity Norse Atlantic ASA and the UK subsidiary are working to find a solution for the remaining part of the business to continue operations," Roald added.
The company has canceled all flights, and ticket sales have been discontinued.
Norse was founded in March 2021 and offered cheap flights between Europe, North America, Africa and Asia.
Soaring fuel costs strain airlines
The Iran war began on Feb. 28 and caused jet fuel prices to skyrocket, forcing airlines around the world to grapple with higher costs. Prices are now up nearly 72% to $155 per barrel year-on-year as of the week ending Nov. 20, according to the International Air Transport Association's Jet Fuel Price Monitor.
Norse Atlantic's Roald told CNBC in May that he wasn't "overly concerned" about access to fuel but flagged that the company had canceled over 700 flights, which impacted more than 240,000 passengers.
Ryanair's CEO Michael O'Leary warned in April that if jet fuel prices continued to stay elevated throughout the year, then other European airlines were likely to face "financial difficulties" during the winter season.
In fact, several European airlines have stopped operating this winter, including Slovakia's AirExplore, Spain's AlbaStar, Ireland's Fly4 and Spain's Plus Ultra, which has canceled all flights but hasn't permanently closed.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/11/27/norse-atlantic-bankruptcy-fuel-costs.html",
    publishedAt: "2026-11-27T18:20:32+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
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

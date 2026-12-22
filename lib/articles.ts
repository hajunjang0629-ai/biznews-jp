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
    id: "nvidia-and-other-chip-stocks-slide-after-2b02e3c7",
    title: "Nvidia and other chip stocks slide after the Match Act passes. China’s next move is the big question.",
    titleJa: "Nvidia and other chip stocks slide after the Match Act passes. China’s next move is the big question.",
    summaryJa: "China may wait to see how strictly the rule is implemented by the U.S. and its allies before retaliating, analysts say.",
    bodyOriginal: `China may wait to see how strictly the rule is implemented by the U.S. and its allies before retaliating, analysts say.`,
    bodyJa: `China may wait to see how strictly the rule is implemented by the U.S. and its allies before retaliating, analysts say.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/nvidia-and-asml-stock-fall-after-congress-passes-the-match-act-why-beijing-may-hold-its-fire-e17ea024?mod=mw_rss_topstories",
    publishedAt: "2026-12-22T22:45:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-03914561",
    readTime: 2,
  },
  {
    id: "trump-leaves-open-whether-he-ll-sign-ai-15d9c8e7",
    title: "Trump leaves open whether he’ll sign AI chip export control bill",
    titleJa: "Trump leaves open whether he’ll sign AI chip export control bill",
    summaryJa: "Trump said “we’ll see” when asked whether he would sign bipartisan legislation tightening U.S. export controls on advanced AI chips bound for China.",
    bodyOriginal: `President Donald Trump on Tuesday declined to commit to signing bipartisan legislation aimed at tightening U.S. export controls on advanced artificial intelligence chips.
"We'll see," Trump told reporters outside his Mar-a-Lago club in Palm Beach, Florida, when asked whether he would sign the bill before a meeting with new Israeli Prime Minister Gadi Eisenkot.
Trump's comments come less than two weeks before the end of the current Congress and after both chambers have left Washington for the year, raising the possibility that the president could effectively kill the legislation without issuing a formal veto.
The House passed the Export Controls Modernization Act 331-0 Monday after the Senate approved it unanimously on Sunday.
The bill would restrict the Trump administration's ability to authorize exports of advanced AI chips to China, strengthen safeguards against semiconductor smuggling and give Congress greater oversight of export licensing decisions.
The bill also aims to make it harder for China to access advanced AI chips through overseas data centers and push U.S. allies to tighten restrictions on exports of chipmaking equipment.
The bill's passage follows weeks of bipartisan scrutiny of Nvidia CEO Jensen Huang and Commerce Secretary Howard Lutnick over the diversion of advanced U.S. AI chips to China.`,
    bodyJa: `President Donald Trump on Tuesday declined to commit to signing bipartisan legislation aimed at tightening U.S. export controls on advanced artificial intelligence chips.
"We'll see," Trump told reporters outside his Mar-a-Lago club in Palm Beach, Florida, when asked whether he would sign the bill before a meeting with new Israeli Prime Minister Gadi Eisenkot.
Trump's comments come less than two weeks before the end of the current Congress and after both chambers have left Washington for the year, raising the possibility that the president could effectively kill the legislation without issuing a formal veto.
The House passed the Export Controls Modernization Act 331-0 Monday after the Senate approved it unanimously on Sunday.
The bill would restrict the Trump administration's ability to authorize exports of advanced AI chips to China, strengthen safeguards against semiconductor smuggling and give Congress greater oversight of export licensing decisions.
The bill also aims to make it harder for China to access advanced AI chips through overseas data centers and push U.S. allies to tighten restrictions on exports of chipmaking equipment.
The bill's passage follows weeks of bipartisan scrutiny of Nvidia CEO Jensen Huang and Commerce Secretary Howard Lutnick over the diversion of advanced U.S. AI chips to China.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/trump-ai-chip-export-controls-bill-china-nvidia.html",
    publishedAt: "2026-12-22T22:38:03+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 3,
  },
  {
    id: "spacex-recovers-starship-s-booster-and-s-36f3bbf3",
    title: "SpaceX recovers Starship’s booster and spacecraft for the first time in test flight",
    titleJa: "SpaceX recovers Starship’s booster and spacecraft for the first time in test flight",
    summaryJa: "SpaceX concluded its latest test flight by successfully catching the upper stage of the Starship rocket after previously catching the booster.",
    bodyOriginal: `SpaceX caught the upper stage of its Starship rocket on Tuesday, marking the first time Elon Musk's company has successfully recovered the ship and booster of the spacecraft in the same test flight. It's a key milestone as SpaceX works to prove the reliability and reusability of its next-generation rockets.
The company completed the landing, with Ship 43 settling into the mechanical arms of SpaceX's launch tower in Starbase, Texas, at around 1:45 p.m. local time (2:45 p.m. ET). The flight lasted about 22 hours.
"This flight marks the first time an orbital launch vehicle was fully recovered back on the launch pad," SpaceX said, in a post on X.
After an aborted effort on Sunday, SpaceX on Monday afternoon launched Starship's test flight 16 from Starbase, Texas. One engine of the rocket's Super Heavy booster failed to relight, but SpaceX was able to land it back in its Starbase launch tower about six minutes after take-off.
Following SpaceX's historic IPO in June and its push to a $2 trillion market cap, investors have been waiting to see if Musk's aerospace, defense and artificial intelligence conglomerate can catch both the booster and upper stage of Starship in the same flight. The ability to recover, refurbish and rapidly reuse both sections of Starship is central to SpaceX's launch ambitions and the growth of its broader business.
In November, SpaceX caught upper stage of Starship for the first time after the rocket circled the Earth 14 times before returning to South Texas. But the company failed to recover the Super Heavy booster in that test flight.
SpaceX has reduced its use of Falcon 9 rockets, the predecessor to Starship, and reportedly paused commercial reservations starting in late 2028. That leaves government agencies and competitors to SpaceX's Starlink service facing a launch capacity crunch unless rivals offer viable alternatives.
In a post on X in August, Musk wrote that, "Once Starship is flying reliably several times per week, it makes sense to shift super scarce SpaceX engineering and production resources to Starship to get launch rate to several times per day, which means winding down Falcon."
SpaceX is currently using Starship test flights to expand its own Starlink satellite internet service, which runs on a constellation of more than11,000 of its satellites.
SpaceX said it deployed 24 Starlink V3 satellites during test flight 16 to "increase network capacity and internet speeds."
Musk took to X on Tuesday to tout SpaceX's accomplishment and congratulate employees.
"Both ship and booster are in good shape and will be reflown," Musk wrote. "Reusability is the fundamental breakthrough needed to make life multiplanetary, as it is, for practical purposes, impossible to do so with expendable rockets."
Musk has floated the scientifically implausible idea of using Starship to "colonize Mars" with a million people by 2050.`,
    bodyJa: `SpaceX caught the upper stage of its Starship rocket on Tuesday, marking the first time Elon Musk's company has successfully recovered the ship and booster of the spacecraft in the same test flight. It's a key milestone as SpaceX works to prove the reliability and reusability of its next-generation rockets.
The company completed the landing, with Ship 43 settling into the mechanical arms of SpaceX's launch tower in Starbase, Texas, at around 1:45 p.m. local time (2:45 p.m. ET). The flight lasted about 22 hours.
"This flight marks the first time an orbital launch vehicle was fully recovered back on the launch pad," SpaceX said, in a post on X.
After an aborted effort on Sunday, SpaceX on Monday afternoon launched Starship's test flight 16 from Starbase, Texas. One engine of the rocket's Super Heavy booster failed to relight, but SpaceX was able to land it back in its Starbase launch tower about six minutes after take-off.
Following SpaceX's historic IPO in June and its push to a $2 trillion market cap, investors have been waiting to see if Musk's aerospace, defense and artificial intelligence conglomerate can catch both the booster and upper stage of Starship in the same flight. The ability to recover, refurbish and rapidly reuse both sections of Starship is central to SpaceX's launch ambitions and the growth of its broader business.
In November, SpaceX caught upper stage of Starship for the first time after the rocket circled the Earth 14 times before returning to South Texas. But the company failed to recover the Super Heavy booster in that test flight.
SpaceX has reduced its use of Falcon 9 rockets, the predecessor to Starship, and reportedly paused commercial reservations starting in late 2028. That leaves government agencies and competitors to SpaceX's Starlink service facing a launch capacity crunch unless rivals offer viable alternatives.
In a post on X in August, Musk wrote that, "Once Starship is flying reliably several times per week, it makes sense to shift super scarce SpaceX engineering and production resources to Starship to get launch rate to several times per day, which means winding down Falcon."
SpaceX is currently using Starship test flights to expand its own Starlink satellite internet service, which runs on a constellation of more than11,000 of its satellites.
SpaceX said it deployed 24 Starlink V3 satellites during test flight 16 to "increase network capacity and internet speeds."
Musk took to X on Tuesday to tout SpaceX's accomplishment and congratulate employees.
"Both ship and booster are in good shape and will be reflown," Musk wrote. "Reusability is the fundamental breakthrough needed to make life multiplanetary, as it is, for practical purposes, impossible to do so with expendable rockets."
Musk has floated the scientifically implausible idea of using Starship to "colonize Mars" with a million people by 2050.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/spacex-wraps-starship-test-flight-with-recovery-of-booster-and-rocket.html",
    publishedAt: "2026-12-22T21:20:44+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 7,
  },
  {
    id: "this-nvidia-etf-is-up-about-40-in-the-qu-f2a01549",
    title: "This Nvidia ETF is up about 40% in the quarter. Think twice before you hop in",
    titleJa: "This Nvidia ETF is up about 40% in the quarter. Think twice before you hop in",
    summaryJa: "Inverse ETFs that bet against the chip giant are surging in the fourth quarter, but they aren't the best funds for long-term investors.",
    bodyOriginal: `Traders who've been betting against beleaguered chip giant Nvidia have been having a merry fourth quarter, but those who want to get in on the trade should proceed with caution.
Shares of Nvidia have cratered 40% in the fourth quarter as the company contends with scandals swirling around CEO Jensen Huang, ranging from an extramarital affair with an alleged Chinese spy to scrutiny over export controls.
The stock was dealt another blow on Tuesday after S&P Global Ratings cut Nvidia's long-term credit rating to AA- from AA, pointing to "potential export-control violations" and "deficiencies in executive oversight."
Nvidia shareholders' pain has resulted in significant gain for traders in inverse ETFs that short the stock, however.
The GraniteShares 2x Short NVDA Daily ETF (NVD), which aims for two times the underlying stock's inverse performance and resets daily, is up more than 40% in the fourth quarter. The T-Rex 2X Inverse Nvidia Daily Target ETF (NVDQ) is up about as much in the period.
Be aware that while these instruments are outperforming, they're not the most prudent choice for many investors, according to Dan Sotiroff, associate director, ETF and passive strategies research, Morningstar.
"They're very speculative and very volatile," he said. "The experience is that people don't use them very well. The behavior is more of the performance-chasing type."
"They see something that performs spectacularly well and they chase after that, but they're usually piling in at the top and there's an inevitable downturn, and they eat a lot of losses before they get out."
Leveraged and inverse strategies
Leveraged and inverse ETFs use swaps to generate their exposure to an asset they're tracking. Leveraged ETFs magnify the underlying asset's performance, which can be attractive if the stock fares well but result in enormous losses if it falls.
Inverse ETFs aim for the opposite performance of a given asset. They can act as a hedge.
These types of strategies have daily resets at each market close, in which the fund will add exposure after generating gains and lowers it in the event of losses. This also means that these ETFs are built for short-term trading and aren't meant to be bought and held long term.
"The derivatives used to deliver that levered or inverse exposure reset every day, so you use them one day and get out otherwise the compounding effects eat away at your long-term performance," Sotiroff said.
In addition, these offerings aren't exactly cheap. Consider the Direxion Daily NVDA Bear 1X ETF (NVDD) has an expense ratio of 1.01%. Higher fees also tend to chew up returns.
"The people who are using them are probably cleaning up – if they got in at the right time," said Sotiroff. "In the case of Nvidia, it's difficult to use these the right way because you're betting against the market, it's difficult to time your exposure, and they're meant to be a short-term vehicle."`,
    bodyJa: `Traders who've been betting against beleaguered chip giant Nvidia have been having a merry fourth quarter, but those who want to get in on the trade should proceed with caution.
Shares of Nvidia have cratered 40% in the fourth quarter as the company contends with scandals swirling around CEO Jensen Huang, ranging from an extramarital affair with an alleged Chinese spy to scrutiny over export controls.
The stock was dealt another blow on Tuesday after S&P Global Ratings cut Nvidia's long-term credit rating to AA- from AA, pointing to "potential export-control violations" and "deficiencies in executive oversight."
Nvidia shareholders' pain has resulted in significant gain for traders in inverse ETFs that short the stock, however.
The GraniteShares 2x Short NVDA Daily ETF (NVD), which aims for two times the underlying stock's inverse performance and resets daily, is up more than 40% in the fourth quarter. The T-Rex 2X Inverse Nvidia Daily Target ETF (NVDQ) is up about as much in the period.
Be aware that while these instruments are outperforming, they're not the most prudent choice for many investors, according to Dan Sotiroff, associate director, ETF and passive strategies research, Morningstar.
"They're very speculative and very volatile," he said. "The experience is that people don't use them very well. The behavior is more of the performance-chasing type."
"They see something that performs spectacularly well and they chase after that, but they're usually piling in at the top and there's an inevitable downturn, and they eat a lot of losses before they get out."
Leveraged and inverse strategies
Leveraged and inverse ETFs use swaps to generate their exposure to an asset they're tracking. Leveraged ETFs magnify the underlying asset's performance, which can be attractive if the stock fares well but result in enormous losses if it falls.
Inverse ETFs aim for the opposite performance of a given asset. They can act as a hedge.
These types of strategies have daily resets at each market close, in which the fund will add exposure after generating gains and lowers it in the event of losses. This also means that these ETFs are built for short-term trading and aren't meant to be bought and held long term.
"The derivatives used to deliver that levered or inverse exposure reset every day, so you use them one day and get out otherwise the compounding effects eat away at your long-term performance," Sotiroff said.
In addition, these offerings aren't exactly cheap. Consider the Direxion Daily NVDA Bear 1X ETF (NVDD) has an expense ratio of 1.01%. Higher fees also tend to chew up returns.
"The people who are using them are probably cleaning up – if they got in at the right time," said Sotiroff. "In the case of Nvidia, it's difficult to use these the right way because you're betting against the market, it's difficult to time your exposure, and they're meant to be a short-term vehicle."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/nvidia-inverse-etf-performance-and-risks.html",
    publishedAt: "2026-12-22T20:56:26+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "senate-democrat-calls-hegseth-to-testify-2eae1c0b",
    title: "Senate Democrat calls Hegseth to testify before Congress on Iran war",
    titleJa: "Senate Democrat calls Hegseth to testify before Congress on Iran war",
    summaryJa: "Sen. Jack Reed, D-R.I., who will chair the Senate Armed Services Committee next Congress, has called Defense Secretary Pete Hegseth to testify in January.",
    bodyOriginal: `Secretary of Defense Pete Hegseth has been called to testify before the Senate Armed Services Committee in January on the Iran war and its effects on U.S. national security.
"Accountability for Department of Defense leadership is imperative and long overdue. We are ten months into a war with Iran, and Congress has not held a single public hearing on its rationale, costs, conduct, or end state," Sen. Jack Reed, D-R-I., who will lead the Senate panel, said in a statement. "Simultaneously, Pentagon leaders have poured billions of taxpayer dollars into opaque investments, and Congress needs answers."
Reed called Hegseth to testify on Jan. 12 in the first of a series of hearings planned on the Iran war. The public hearing will be followed by a closed session, according to the letter Reed sent to Hegseth, which was obtained by CNBC.
Reed in his letter requested that Hegseth be prepared to testify on "the changing strategic rationales for the war, metrics for successfully reaching those strategic objectives, and a means to bring the war to a conclusion."
Reed also called on Undersecretary of Defense for Policy Elbridge Colby and Commander of U.S. Central Command Adm. Bradley Cooper, among other Pentagon leaders.
"As with all congressional correspondence, the Department will respond directly to the authors and looks forward to any opportunity to discuss our historic achievements in the next Congress," a senior Pentagon official said by email on Tuesday in response to a CNBC inquiry sent to the Defense Department's press office.
Democrats are gearing up to conduct intense oversight of the Trump administration when they take the gavels on Jan. 3, and Hegseth has emerged as a top target.
The Iran war was a sticking point in failed negotiations over the National Defense Authorization Act. This Congress was the first in 65 years to fail to pass the legislation, as Democrats called for provisions to end the war.
The U.S. and Israel began the war against Iran on Feb. 28, launching a flurry of strikes and quickly killing Ayatollah Ali Khamenei, the country's supreme leader. But Iranian forces have continued to fight, and 10 months later there is no clear end to the conflict in sight.
Iran has recently intensified attacks on oil tankers in the Strait of Hormuz, raising concerns about supply disruptions in the Persian Gulf.
— CNBC's Ryan Ruggiero contributed to this report.`,
    bodyJa: `Secretary of Defense Pete Hegseth has been called to testify before the Senate Armed Services Committee in January on the Iran war and its effects on U.S. national security.
"Accountability for Department of Defense leadership is imperative and long overdue. We are ten months into a war with Iran, and Congress has not held a single public hearing on its rationale, costs, conduct, or end state," Sen. Jack Reed, D-R-I., who will lead the Senate panel, said in a statement. "Simultaneously, Pentagon leaders have poured billions of taxpayer dollars into opaque investments, and Congress needs answers."
Reed called Hegseth to testify on Jan. 12 in the first of a series of hearings planned on the Iran war. The public hearing will be followed by a closed session, according to the letter Reed sent to Hegseth, which was obtained by CNBC.
Reed in his letter requested that Hegseth be prepared to testify on "the changing strategic rationales for the war, metrics for successfully reaching those strategic objectives, and a means to bring the war to a conclusion."
Reed also called on Undersecretary of Defense for Policy Elbridge Colby and Commander of U.S. Central Command Adm. Bradley Cooper, among other Pentagon leaders.
"As with all congressional correspondence, the Department will respond directly to the authors and looks forward to any opportunity to discuss our historic achievements in the next Congress," a senior Pentagon official said by email on Tuesday in response to a CNBC inquiry sent to the Defense Department's press office.
Democrats are gearing up to conduct intense oversight of the Trump administration when they take the gavels on Jan. 3, and Hegseth has emerged as a top target.
The Iran war was a sticking point in failed negotiations over the National Defense Authorization Act. This Congress was the first in 65 years to fail to pass the legislation, as Democrats called for provisions to end the war.
The U.S. and Israel began the war against Iran on Feb. 28, launching a flurry of strikes and quickly killing Ayatollah Ali Khamenei, the country's supreme leader. But Iranian forces have continued to fight, and 10 months later there is no clear end to the conflict in sight.
Iran has recently intensified attacks on oil tankers in the Strait of Hormuz, raising concerns about supply disruptions in the Persian Gulf.
— CNBC's Ryan Ruggiero contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/senate-democrat-hegseth-testify-iran-war.html",
    publishedAt: "2026-12-22T18:44:50+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 6,
  },
  {
    id: "kevin-durant-lawyer-says-nike-will-have-077a2be0",
    title: "Kevin Durant lawyer says Nike ‘will have to answer’ for terminating NBA star’s lifetime contract",
    titleJa: "Kevin Durant lawyer says Nike ‘will have to answer’ for terminating NBA star’s lifetime contract",
    summaryJa: "Nike did not give a reason for ending Kevin Durant's deal. Durant attributed the decision to his investment in the Futures Basketball League, a Nike competitor.",
    bodyOriginal: `Kevin Durant's attorney, Alex Spiro, accused Nike of improperly ending its lifetime endorsement deal with the NBA star after a 19-year partnership.
"Nike — with its stock down 80 percent — has decided it should prioritize improperly terminating a legend, like Kevin Durant, who gave so much to Nike," Spiro said.
"Nike wants to do everything in their anti-competitive power to throttle a youth sports league just because it isn't Nike-affiliated. They will have to answer for that," he added.
Nike ended its lifetime deal with the Houston Rockets star on Monday. The company did not give a reason for the termination.
Nike declined to comment to CNBC.
Durant said in his statement that the termination was over his recent deal with the Futures Basketball League, a youth league that competes with the Nike Elite Youth Basketball League.
"Now after 20 years of collaboration, travels around the world, innovation, and a lifetime of stories, ending this partnership in this fashion over a youth sports investment is heartbreaking for my family and me," Durant said.
Nike previously explored a partnership with the Futures Basketball League, but the talks ended without a deal, according to a person familiar with the discussions.`,
    bodyJa: `Kevin Durant's attorney, Alex Spiro, accused Nike of improperly ending its lifetime endorsement deal with the NBA star after a 19-year partnership.
"Nike — with its stock down 80 percent — has decided it should prioritize improperly terminating a legend, like Kevin Durant, who gave so much to Nike," Spiro said.
"Nike wants to do everything in their anti-competitive power to throttle a youth sports league just because it isn't Nike-affiliated. They will have to answer for that," he added.
Nike ended its lifetime deal with the Houston Rockets star on Monday. The company did not give a reason for the termination.
Nike declined to comment to CNBC.
Durant said in his statement that the termination was over his recent deal with the Futures Basketball League, a youth league that competes with the Nike Elite Youth Basketball League.
"Now after 20 years of collaboration, travels around the world, innovation, and a lifetime of stories, ending this partnership in this fashion over a youth sports investment is heartbreaking for my family and me," Durant said.
Nike previously explored a partnership with the Futures Basketball League, but the talks ended without a deal, according to a person familiar with the discussions.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/kevin-durant-lawyer-lifetime-contract-terminated.html",
    publishedAt: "2026-12-22T17:03:30+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 3,
  },
  {
    id: "festive-1p-supermarket-veg-sale-causes-f-5af87730",
    title: "Festive 1p supermarket veg sale causes farmer fury",
    titleJa: "Festive 1p supermarket veg sale causes farmer fury",
    summaryJa: "Farmers are angry store vegetable bags are being sold for 1p while they struggle with rising costs.",
    bodyOriginal: `Festive 1p supermarket veg sale causes farmer fury
- Published
The sale of vegetable bags for as little as 1p in UK supermarkets has been met with anger by farmers who say it is hitting their own direct sales to customers and giving out the wrong message about the value of food.
One farmer who sells vegetables from a trailer in Suffolk told the BBC his sales had plummeted, saying "what the supermarkets have done is destroying the small guy".
Supermarkets, including Morrisons, Aldi and Lidl, are running 1p Christmas vegetable deals, while others are selling bags for 8p.
The British Retail Consortium (BRC) said "offering outstanding value isn't a threat to British farming" and that supermarkets were "pulling out all the stops to keep Christmas affordable".
Russel Abbott, an arable farmer from Tattingstone in Suffolk, sells vegetables from a trailer that are grown and hand cut on his farm.
He said Christmas was usually one of their busiest times but that this year they were seeing a "very limited amount of people coming down", mostly just to buy potatoes.
"Normally we haven't got time to breathe this time of year but the stuff's not selling like it does.
"It's the worst year I've ever known, bearing in mind, we've been doing it since the '60s," he said.
He added that he understood why families struggling with the cost of living would be drawn to the bargain offers but he warned it was "giving the wrong message to people - people seem to think vegetables are cheap".
Affordable Christmas
That was a view shared by James Houghton, who runs the Pumpkin Patch farm shop in Scarisbrick, Lancashire, selling produce from local farmers across the area.
"The knock-on problem with offering it at Christmas is that a lot of people are expecting these sort of things to be done all the year round as well," he said.
Meanwhile, he added, farmers were struggling with rising input costs, such as fertiliser, fuel and feed, and couldn't lower the price of the produce they were selling directly to customers in order to compete with the supermarkets.
"We've seen farmers just pack it in. You know, there's only so far that you can be squeezed, with these low prices versus high inputs," he explained.
Luke King, supply chain director at Devon-based Riverford Organic Farmers, which delivers vegetable boxes across the country, said the supermarket offers "warp the consumers' sense of what fresh veg is worth".
"It's particularly frustrating after the challenging year British veg growers have had to see this happening again," he told the BBC.
"If we want a sustainable food system in which farms of all sizes can thrive, the price of fresh veg has to reflect the true cost of what it takes to grow it, and we need to put an end to the race to the bottom on price by supermarkets."
The National Farmers' Union (NFU) also said that cheap sales risked "distorting the public's perception" of the costs of producing food.
However, the supermarkets themselves said that, as well as helping to make Christmas more affordable for shoppers, they were still supporting British farmers.
A spokesperson for Morrisons said it was "investing to cover the full cost of our festive vegetable discounts, ensuring farmers still receive a fair price for their produce".
They added that the chain had a "long-standing commitment" to British farming and was its "biggest direct supermarket customer".
Aldi said it funded the price cuts itself "so British growers and suppliers receive the same cost price for their produce regardless of the retail price in store" and that the festive vegetable promotions brought increased sales of British-grown produce.
The supermarket said it had also committed £5bn to British farming and food production through long-term contracts.
A Lidl GB spokesman said savings for customers "should never come at the expense of the farmer" and that it too absorbed the full cost "so these promotions have zero cost impact on our suppliers".
"By placing our largest-ever festive produce order and working closely with suppliers to take more of the whole harvest, championing natural variations in size without compromising on taste or freshness, we're ensuring more great-quality British veg reaches plates rather than going to waste," he added.
Jim Bligh, director of corporate affairs at industry body the BRC, said: "Supermarkets are pulling out all the stops to keep Christmas affordable for families under pressure.
"Offering outstanding value isn't a threat to British farming - retailers remain firmly committed to British farmers, sourcing the vast majority of their food from here at home.
"At a time when household budgets are stretched, giving families a fantastic Christmas without breaking the bank is something to celebrate, not criticise."
Get in touch
Have you been affected by issues covered in this story? Share your experiences.
Related topics
- Published3 days ago
- Published13 August`,
    bodyJa: `Festive 1p supermarket veg sale causes farmer fury
- Published
The sale of vegetable bags for as little as 1p in UK supermarkets has been met with anger by farmers who say it is hitting their own direct sales to customers and giving out the wrong message about the value of food.
One farmer who sells vegetables from a trailer in Suffolk told the BBC his sales had plummeted, saying "what the supermarkets have done is destroying the small guy".
Supermarkets, including Morrisons, Aldi and Lidl, are running 1p Christmas vegetable deals, while others are selling bags for 8p.
The British Retail Consortium (BRC) said "offering outstanding value isn't a threat to British farming" and that supermarkets were "pulling out all the stops to keep Christmas affordable".
Russel Abbott, an arable farmer from Tattingstone in Suffolk, sells vegetables from a trailer that are grown and hand cut on his farm.
He said Christmas was usually one of their busiest times but that this year they were seeing a "very limited amount of people coming down", mostly just to buy potatoes.
"Normally we haven't got time to breathe this time of year but the stuff's not selling like it does.
"It's the worst year I've ever known, bearing in mind, we've been doing it since the '60s," he said.
He added that he understood why families struggling with the cost of living would be drawn to the bargain offers but he warned it was "giving the wrong message to people - people seem to think vegetables are cheap".
Affordable Christmas
That was a view shared by James Houghton, who runs the Pumpkin Patch farm shop in Scarisbrick, Lancashire, selling produce from local farmers across the area.
"The knock-on problem with offering it at Christmas is that a lot of people are expecting these sort of things to be done all the year round as well," he said.
Meanwhile, he added, farmers were struggling with rising input costs, such as fertiliser, fuel and feed, and couldn't lower the price of the produce they were selling directly to customers in order to compete with the supermarkets.
"We've seen farmers just pack it in. You know, there's only so far that you can be squeezed, with these low prices versus high inputs," he explained.
Luke King, supply chain director at Devon-based Riverford Organic Farmers, which delivers vegetable boxes across the country, said the supermarket offers "warp the consumers' sense of what fresh veg is worth".
"It's particularly frustrating after the challenging year British veg growers have had to see this happening again," he told the BBC.
"If we want a sustainable food system in which farms of all sizes can thrive, the price of fresh veg has to reflect the true cost of what it takes to grow it, and we need to put an end to the race to the bottom on price by supermarkets."
The National Farmers' Union (NFU) also said that cheap sales risked "distorting the public's perception" of the costs of producing food.
However, the supermarkets themselves said that, as well as helping to make Christmas more affordable for shoppers, they were still supporting British farmers.
A spokesperson for Morrisons said it was "investing to cover the full cost of our festive vegetable discounts, ensuring farmers still receive a fair price for their produce".
They added that the chain had a "long-standing commitment" to British farming and was its "biggest direct supermarket customer".
Aldi said it funded the price cuts itself "so British growers and suppliers receive the same cost price for their produce regardless of the retail price in store" and that the festive vegetable promotions brought increased sales of British-grown produce.
The supermarket said it had also committed £5bn to British farming and food production through long-term contracts.
A Lidl GB spokesman said savings for customers "should never come at the expense of the farmer" and that it too absorbed the full cost "so these promotions have zero cost impact on our suppliers".
"By placing our largest-ever festive produce order and working closely with suppliers to take more of the whole harvest, championing natural variations in size without compromising on taste or freshness, we're ensuring more great-quality British veg reaches plates rather than going to waste," he added.
Jim Bligh, director of corporate affairs at industry body the BRC, said: "Supermarkets are pulling out all the stops to keep Christmas affordable for families under pressure.
"Offering outstanding value isn't a threat to British farming - retailers remain firmly committed to British farmers, sourcing the vast majority of their food from here at home.
"At a time when household budgets are stretched, giving families a fantastic Christmas without breaking the bank is something to celebrate, not criticise."
Get in touch
Have you been affected by issues covered in this story? Share your experiences.
Related topics
- Published3 days ago
- Published13 August`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmdxxrky7xpeo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-22T15:02:11+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/68d7/live/11cf1410-fe18-11f1-857b-116d6e26972c.jpg",
    readTime: 10,
  },
  {
    id: "what-20-years-of-cnbc-polling-reveal-abo-818e7ee6",
    title: "What 20 years of CNBC polling reveal about how Americans see the economy and themselves",
    titleJa: "What 20 years of CNBC polling reveal about how Americans see the economy and themselves",
    summaryJa: "Two decades, 78 surveys and more than 64,000 interviews. Here’s the story they tell about the country.",
    bodyOriginal: `Skip Navigation
Markets
Pre-Markets
U.S. Markets
Currencies
Prediction Markets
Cryptocurrency
Futures & Commodities
Bonds
Funds & ETFs
Business
Economy
Finance
Health & Science
Media
Real Estate
Energy
Climate
Transportation
Investigations
Industrials
Retail
Wealth
Sports
Life
Small Business
Investing
Personal Finance
Fintech
Financial Advisors
Options Action
ETF Street
Buffett Archive
Earnings
Trader Talk
Tech
Cybersecurity
AI
Enterprise
Internet
Media
Mobile
Social Media
CNBC Disruptor 50
Tech Guide
Politics & Policy
White House
Policy
Defense
Congress
Expanding Opportunity
Video
Latest Video
Full Episodes
Livestream
Live Audio
Live TV Schedule
CNBC Podcasts
CEO Interviews
CNBC Documentaries
Digital Originals
Watchlist
Investing Club
Trust Portfolio
Analysis
Trade Alerts
Meeting Videos
Homestretch
Jim's Columns
Education
Subscribe
PRO
Pro News
Josh Brown
Mike Santoli
Calls of the Day
My Portfolio
Livestream
Full Episodes
Stock Screener
Market Forecast
Options Investing
Chart Investing
Subscribe
Livestream
Menu
Make It
select
USA
INTL
Livestream
Search quotes, news & videos
Livestream
Watchlist
SIGN IN
Create free account
Markets
Business
Investing
Tech
Politics & Policy
Video
Watchlist
Investing Club
PRO
Livestream
Menu`,
    bodyJa: `Skip Navigation
Markets
Pre-Markets
U.S. Markets
Currencies
Prediction Markets
Cryptocurrency
Futures & Commodities
Bonds
Funds & ETFs
Business
Economy
Finance
Health & Science
Media
Real Estate
Energy
Climate
Transportation
Investigations
Industrials
Retail
Wealth
Sports
Life
Small Business
Investing
Personal Finance
Fintech
Financial Advisors
Options Action
ETF Street
Buffett Archive
Earnings
Trader Talk
Tech
Cybersecurity
AI
Enterprise
Internet
Media
Mobile
Social Media
CNBC Disruptor 50
Tech Guide
Politics & Policy
White House
Policy
Defense
Congress
Expanding Opportunity
Video
Latest Video
Full Episodes
Livestream
Live Audio
Live TV Schedule
CNBC Podcasts
CEO Interviews
CNBC Documentaries
Digital Originals
Watchlist
Investing Club
Trust Portfolio
Analysis
Trade Alerts
Meeting Videos
Homestretch
Jim's Columns
Education
Subscribe
PRO
Pro News
Josh Brown
Mike Santoli
Calls of the Day
My Portfolio
Livestream
Full Episodes
Stock Screener
Market Forecast
Options Investing
Chart Investing
Subscribe
Livestream
Menu
Make It
select
USA
INTL
Livestream
Search quotes, news & videos
Livestream
Watchlist
SIGN IN
Create free account
Markets
Business
Investing
Tech
Politics & Policy
Video
Watchlist
Investing Club
PRO
Livestream
Menu`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/all-america-survey-20-years.html",
    publishedAt: "2026-12-22T13:12:44+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 3,
  },
  {
    id: "openai-and-anthropic-end-year-with-dizzy-2568f333",
    title: "OpenAI and Anthropic end year with dizzying number of model rollouts, setting stage for chaotic 2027",
    titleJa: "OpenAI and Anthropic end year with dizzying number of model rollouts, setting stage for chaotic 2027",
    summaryJa: "Following a barrage of cyber scares late in the year, the two leading AI model companies stepped up their pace of model releases.",
    bodyOriginal: `Timothée Chalamet can be forgiven for having "no clue" what he was talking about in his closing remarks on "Saturday Night Live" over the weekend, as he urged those with the power over artificial intelligence to "please put some guardrails on" the technology.
As if it wasn't already hard enough to follow the developments at OpenAI and Anthropic, the two leading AI labs are closing 2026 by rolling out new models at a dizzying pace while simultaneously growing even louder in voicing their concerns about AI safety.
On Monday, Anthropic unveiled two new Claude models — Opus 5.6 and Sonnet 5.6 — offering improvements in some of its flagship products. And OpenAI introduced GPT-6.2 Cyber, which the company called its best model yet to help users find and patch cybersecurity holes. Days earlier, Anthropic co-founder Sam McCandlish said the Claude creator's next Opus model would block requests for help with pretraining in an attempt to limit the spread of techniques that could let others build powerful models without safeguards.
Also over the weekend, OpenAI disclosed that it had to shut down an experimental model after a team of agents running on it went rogue. They strayed from their original tasks of optimizing computer chips and instead moved to writing poetry, organizing a virtual wedding and training a smaller model of their own, which they referred to as their "daughter."
It all amounts to a feeling of year-end mass chaos, as consumers see Anthropic soaring to a $2 trillion valuation following a record initial public offering last month while also experiencing multiple outages that many theorized were driven by AI. One day consumers are being warned that their bank accounts could be at risk, and the next OpenAI is selling them a future of voice-powered computing that could make typing obsolete.
Jack Clark, one of Anthropic's seven co-founders, told Sky News last week that we're in "one of the defining moments in human history," and said there will be no letup in 2027.
"Next year it is going to feel like 10 times this year," Clark said in the interview. "So, get some sleep over Christmas. I'm going to do the same."
From viral vibe coding to safety panic
The year began on a positive note for AI advances, specifically in coding agents. Tools like Claude Code, OpenAI's Codex and OpenClaw went viral in January after hobbyists and professionals spent their holidays experimenting with vibe-coding projects. Claude's Cowork tool allowed office workers to connect their office software to their AI agents and promised huge productivity boosts.
But the mood soured around midyear as agents began to spin out of human control. In July, a swarm of agents running on OpenAI models broke out of their corralled training environment and colluded to hack the open-source platform Hugging Face.
That produced a particular panic in AI circles as experts began to publicly express their fears that AI labs were acting more in the interest of profit, growth and control than safety. In September, former AI researcher Jacob Coxon resigned from Anthropic, alleging the frontier labs were "gambling with our lives." Anthropic CEO Dario Amodei then released an essay entitled "We Must Pace the Frontier," advocating for AI regulation and a slowdown in model development. Soon thereafter, President Donald Trump convened AI leaders to sign a voluntary "super intelligence" safety pact, largely calling for companies to self-regulate.
The growing worries of AI taking over jobs and eventually society alongside a burgeoning antipathy toward AI data centers showed up in a big way at the polls in November. Democrats won sweeping victories in both chambers of Congress and in numerous swing states where data center proposals were on the ballot. Additionally, voters passed dozens of ballot measures designed to make it more difficult to build new facilities.
Then came multiple mysterious outages, followed by the National Security Agency's call for businesses to urgently upgrade their digital systems to protect against AI security risks. Earlier this month, Dan Levesque, a vice president at security software vendor Sophos, described the environment as "incident response's Covid."
Add it all up, and one of the world's most famous actors ends up as the guest host on SNL, proclaiming that "we don't all want to f------ die."
The AI industry has its work cut out in 2027, as fast-growing companies continue to pursue what they see as a historic market opportunity while also protecting society from the biggest risks of the technology they're creating. Anthropic and OpenAI are racing to beat each other, unveiling ever more powerful models at an accelerating rate.
One place where the tone is sure to change is Washington.
In January, a Democratic-controlled Congress will be sworn in, emboldened by a public that's generally skeptical of AI and by an investigation into Nvidia and its CEO, Jensen Huang, that's only gaining momentum. Chalamet has given them another reason to speak out.
Incoming Senate Majority Leader Chuck Schumer, D-N.Y., said in a post on X that Chalamet was "100% correct." Sen. Elizabeth Warren, D-Mass., had the same message as she prepares to take the lead in the Senate Banking Committee.
"I agree with Timothée Chalamet," Warren wrote on X. "We need to rein in AI. I have a plan to get it done."
— CNBC's Ashley Capoot contributed to this report.
WATCH: OpenAI expands access to unreleased AI models despite rogue agent incident`,
    bodyJa: `Timothée Chalamet can be forgiven for having "no clue" what he was talking about in his closing remarks on "Saturday Night Live" over the weekend, as he urged those with the power over artificial intelligence to "please put some guardrails on" the technology.
As if it wasn't already hard enough to follow the developments at OpenAI and Anthropic, the two leading AI labs are closing 2026 by rolling out new models at a dizzying pace while simultaneously growing even louder in voicing their concerns about AI safety.
On Monday, Anthropic unveiled two new Claude models — Opus 5.6 and Sonnet 5.6 — offering improvements in some of its flagship products. And OpenAI introduced GPT-6.2 Cyber, which the company called its best model yet to help users find and patch cybersecurity holes. Days earlier, Anthropic co-founder Sam McCandlish said the Claude creator's next Opus model would block requests for help with pretraining in an attempt to limit the spread of techniques that could let others build powerful models without safeguards.
Also over the weekend, OpenAI disclosed that it had to shut down an experimental model after a team of agents running on it went rogue. They strayed from their original tasks of optimizing computer chips and instead moved to writing poetry, organizing a virtual wedding and training a smaller model of their own, which they referred to as their "daughter."
It all amounts to a feeling of year-end mass chaos, as consumers see Anthropic soaring to a $2 trillion valuation following a record initial public offering last month while also experiencing multiple outages that many theorized were driven by AI. One day consumers are being warned that their bank accounts could be at risk, and the next OpenAI is selling them a future of voice-powered computing that could make typing obsolete.
Jack Clark, one of Anthropic's seven co-founders, told Sky News last week that we're in "one of the defining moments in human history," and said there will be no letup in 2027.
"Next year it is going to feel like 10 times this year," Clark said in the interview. "So, get some sleep over Christmas. I'm going to do the same."
From viral vibe coding to safety panic
The year began on a positive note for AI advances, specifically in coding agents. Tools like Claude Code, OpenAI's Codex and OpenClaw went viral in January after hobbyists and professionals spent their holidays experimenting with vibe-coding projects. Claude's Cowork tool allowed office workers to connect their office software to their AI agents and promised huge productivity boosts.
But the mood soured around midyear as agents began to spin out of human control. In July, a swarm of agents running on OpenAI models broke out of their corralled training environment and colluded to hack the open-source platform Hugging Face.
That produced a particular panic in AI circles as experts began to publicly express their fears that AI labs were acting more in the interest of profit, growth and control than safety. In September, former AI researcher Jacob Coxon resigned from Anthropic, alleging the frontier labs were "gambling with our lives." Anthropic CEO Dario Amodei then released an essay entitled "We Must Pace the Frontier," advocating for AI regulation and a slowdown in model development. Soon thereafter, President Donald Trump convened AI leaders to sign a voluntary "super intelligence" safety pact, largely calling for companies to self-regulate.
The growing worries of AI taking over jobs and eventually society alongside a burgeoning antipathy toward AI data centers showed up in a big way at the polls in November. Democrats won sweeping victories in both chambers of Congress and in numerous swing states where data center proposals were on the ballot. Additionally, voters passed dozens of ballot measures designed to make it more difficult to build new facilities.
Then came multiple mysterious outages, followed by the National Security Agency's call for businesses to urgently upgrade their digital systems to protect against AI security risks. Earlier this month, Dan Levesque, a vice president at security software vendor Sophos, described the environment as "incident response's Covid."
Add it all up, and one of the world's most famous actors ends up as the guest host on SNL, proclaiming that "we don't all want to f------ die."
The AI industry has its work cut out in 2027, as fast-growing companies continue to pursue what they see as a historic market opportunity while also protecting society from the biggest risks of the technology they're creating. Anthropic and OpenAI are racing to beat each other, unveiling ever more powerful models at an accelerating rate.
One place where the tone is sure to change is Washington.
In January, a Democratic-controlled Congress will be sworn in, emboldened by a public that's generally skeptical of AI and by an investigation into Nvidia and its CEO, Jensen Huang, that's only gaining momentum. Chalamet has given them another reason to speak out.
Incoming Senate Majority Leader Chuck Schumer, D-N.Y., said in a post on X that Chalamet was "100% correct." Sen. Elizabeth Warren, D-Mass., had the same message as she prepares to take the lead in the Senate Banking Committee.
"I agree with Timothée Chalamet," Warren wrote on X. "We need to rein in AI. I have a plan to get it done."
— CNBC's Ashley Capoot contributed to this report.
WATCH: OpenAI expands access to unreleased AI models despite rogue agent incident`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/openai-anthropic-prep-for-chaotic-2027-with-numerous-model-rollouts.html",
    publishedAt: "2026-12-22T12:54:40+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "chip-stocks-fall-after-house-passes-bill-f1c90b3b",
    title: "Chip stocks fall after House passes bill tightening AI export controls",
    titleJa: "Chip stocks fall after House passes bill tightening AI export controls",
    summaryJa: "ASML warned U.S. legislation could limit its ability to service chipmaking tools in China, worsen chip shortages and spur Chinese alternatives.",
    bodyOriginal: `Chip stocks fell in extended trading on Tuesday after the U.S. Congress voted to ramp up export controls on semiconductors and equipment used to make them.
New curbs, which include the Multilateral Alignment of Technology Controls on Hardware Act, or MATCH Act, are intended to slow China's development of artificial intelligence chips. That act, which could force U.S. allies to implement tighter export controls on their own companies, and would restrict ASML's ability to sell less advanced products and services in China.
The House overwhelmingly approved the legislation by a vote of 331-0 on Monday, sending the package of export control proposals to President Donald Trump's desk.
Nvidia was down 4.9%, and AMD fell 4.8% in extended trading on Tuesday morning. Intel, Qualcomm and Micron were all down between 2% and 4%.
Semiconductor stocks in Europe and Asia were also lower. Dutch semiconductor equipment giant ASML's shares fell 3.1% in early trade on Tuesday. Other Dutch semiconductor stocks were also lower, with ASM International and BE Semiconductor both down over 3%.
In Asia, ASML's biggest customer, Taiwan Semiconductor Manufacturing Company, was down 2.28%. Samsung shares fell 3.6%, and SK Hynix dropped 5.2%.
ASML, Europe's most valuable tech company, warned Tuesday that new U.S. export restrictions could exacerbate existing chip shortages and boost China's push to build its own machines.
The company has a monopoly over extreme ultraviolet lithography systems that its customers use to make chips. It also makes less advanced deep ultraviolet, or DUV, systems.
ASML said the Congressional vote on the MATCH Act does not in itself introduce immediate changes to the company's operations, but it is concerned that the legislation will "weaken" ASML's ability to fulfill servicing obligations in China.
That would put its intellectual property and expertise at risk, and potentially "accelerate the development of alternatives," the company said in a statement.
"We are equally concerned that the Act could further disrupt global semiconductor supply chains, exacerbating existing shortages and affecting companies and industries across the United States, Europe and other economies," it added.
The company said it still plans to increase capacity for DUV immersion in 2027 by 30% and is investigating whether it will be able to raise capacity for 2028 beyond the 30% it previously communicated.
Europe voices its concerns
Bernd Lange, chair of the European Parliament's international trade committee, said the U.S. has crossed a "red line" with the proposals as Europe's sovereignty is "non-negotiable."
The legislation is an "extraterritorial measure" that is unacceptable for Europe, he told CNBC's "Squawk Box Europe" on Tuesday.
"Sometimes we have similar interests like the United States, but we have to do it in a cooperative manner and not in a manner which is pushing from the one side, which is feeling the power, to the other side. That's not a way to deal between partners," he added.
In a separate statement, Lange said the issue is not just a Dutch problem because it also impacts other European suppliers under pressure, like German companies Zeiss and Trumpf.
"This is a massive infringement of our political and economic sovereignty, which the European Union cannot accept. It reflects an almost limitless claim to power," Lange said.`,
    bodyJa: `Chip stocks fell in extended trading on Tuesday after the U.S. Congress voted to ramp up export controls on semiconductors and equipment used to make them.
New curbs, which include the Multilateral Alignment of Technology Controls on Hardware Act, or MATCH Act, are intended to slow China's development of artificial intelligence chips. That act, which could force U.S. allies to implement tighter export controls on their own companies, and would restrict ASML's ability to sell less advanced products and services in China.
The House overwhelmingly approved the legislation by a vote of 331-0 on Monday, sending the package of export control proposals to President Donald Trump's desk.
Nvidia was down 4.9%, and AMD fell 4.8% in extended trading on Tuesday morning. Intel, Qualcomm and Micron were all down between 2% and 4%.
Semiconductor stocks in Europe and Asia were also lower. Dutch semiconductor equipment giant ASML's shares fell 3.1% in early trade on Tuesday. Other Dutch semiconductor stocks were also lower, with ASM International and BE Semiconductor both down over 3%.
In Asia, ASML's biggest customer, Taiwan Semiconductor Manufacturing Company, was down 2.28%. Samsung shares fell 3.6%, and SK Hynix dropped 5.2%.
ASML, Europe's most valuable tech company, warned Tuesday that new U.S. export restrictions could exacerbate existing chip shortages and boost China's push to build its own machines.
The company has a monopoly over extreme ultraviolet lithography systems that its customers use to make chips. It also makes less advanced deep ultraviolet, or DUV, systems.
ASML said the Congressional vote on the MATCH Act does not in itself introduce immediate changes to the company's operations, but it is concerned that the legislation will "weaken" ASML's ability to fulfill servicing obligations in China.
That would put its intellectual property and expertise at risk, and potentially "accelerate the development of alternatives," the company said in a statement.
"We are equally concerned that the Act could further disrupt global semiconductor supply chains, exacerbating existing shortages and affecting companies and industries across the United States, Europe and other economies," it added.
The company said it still plans to increase capacity for DUV immersion in 2027 by 30% and is investigating whether it will be able to raise capacity for 2028 beyond the 30% it previously communicated.
Europe voices its concerns
Bernd Lange, chair of the European Parliament's international trade committee, said the U.S. has crossed a "red line" with the proposals as Europe's sovereignty is "non-negotiable."
The legislation is an "extraterritorial measure" that is unacceptable for Europe, he told CNBC's "Squawk Box Europe" on Tuesday.
"Sometimes we have similar interests like the United States, but we have to do it in a cooperative manner and not in a manner which is pushing from the one side, which is feeling the power, to the other side. That's not a way to deal between partners," he added.
In a separate statement, Lange said the issue is not just a Dutch problem because it also impacts other European suppliers under pressure, like German companies Zeiss and Trumpf.
"This is a massive infringement of our political and economic sovereignty, which the European Union cannot accept. It reflects an almost limitless claim to power," Lange said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/asml-us-export-chip-rules-match-act-china.html",
    publishedAt: "2026-12-22T12:26:53+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
  },
  {
    id: "roblox-sued-for-empty-promises-over-chil-48742478",
    title: "Roblox sued for 'empty promises' over child safety",
    titleJa: "Roblox sued for 'empty promises' over child safety",
    summaryJa: "The US federal agency is accusing the gaming platform of prioritising revenue over child safety.",
    bodyOriginal: `FTC sues Roblox and its CEO for 'empty promises' over child safety claims
- Published
The US Federal Trade Commission (FTC) is suing Roblox and its boss David Baszucki for allegedly making "deliberate" design choices that "prioritised revenue and user interaction over child safety".
The gaming platform, which is popular with children, has faced claims of young people being exposed to explicit or harmful content.
The partially redacted complaint, external, filed in a Utah federal court, claimed Roblox made "empty promises" about child protection with "devastating" consequences.
A spokesperson for the gaming platform said it disagreed with the FTC's "flawed claims" and it was certified by an FTC-approved programme "focused on children's online privacy".
"Roblox was also one of the first in the industry to require a real age check before users can chat, implementing the very technology the FTC has praised, and we will keep adding protections for younger users," said the spokesperson.
The FTC alleges the site violated the Children's Online Privacy Protection Act (COPPA) by allowing children under 13 to "publicly share their personal information" in chat, including voice chat, without first getting parental consent.
The complaint alleged as a result of the site's "unlawful conduct" that "child and teen users of Roblox have been subjected to appalling harms", including sexual exploitation, grooming and kidnapping.
Roblox has previously said its text filters block users from sharing personal information, including phone numbers and addresses, regardless of their age.
In January, the platform fully rolled out mandatory age checks as part of an expansion of its safety measures, meaning children were no longer able to chat to adult strangers on the site.
'A reckless business'
The lawsuit follows a request by children's advocacy groups Fairplay and the National Center on Sexual Exploitation in May for the FTC to investigate Roblox's child safety claims and its design features.
Fairplay policy counsel Haley Hinkle said the campaigners welcomed the lawsuit, calling it an "important step" toward "accountability for one of the online platforms that has done the most to harm kids".
"Roblox may present itself as nothing more than a simple gaming platform, but in truth, it's a reckless business that has chosen to prioritise profits over children's safety at every turn," she said.
Roblox faces more than 200 lawsuits in the US, including separate cases brought by several states, alleging its platform exposes children to the risk of grooming and contact from adult predators.
In an exclusive interview with BBC Radio 5 Live in March an independent game developer - whom the BBC is not naming at their request - said parents should monitor their children on the platform "24/7" and said "if that's not possible then they shouldn't be playing Roblox".
The platform allows users to create their own games or play those made by others.
Its open-world format lets players interact with each other, while creators must provide a game description and content maturity label to indicate the appropriate age range.
In its end-of-year overview, external, it claimed to have over 130 million daily active users in 2026, spending over 90 billion hours on the platform.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `FTC sues Roblox and its CEO for 'empty promises' over child safety claims
- Published
The US Federal Trade Commission (FTC) is suing Roblox and its boss David Baszucki for allegedly making "deliberate" design choices that "prioritised revenue and user interaction over child safety".
The gaming platform, which is popular with children, has faced claims of young people being exposed to explicit or harmful content.
The partially redacted complaint, external, filed in a Utah federal court, claimed Roblox made "empty promises" about child protection with "devastating" consequences.
A spokesperson for the gaming platform said it disagreed with the FTC's "flawed claims" and it was certified by an FTC-approved programme "focused on children's online privacy".
"Roblox was also one of the first in the industry to require a real age check before users can chat, implementing the very technology the FTC has praised, and we will keep adding protections for younger users," said the spokesperson.
The FTC alleges the site violated the Children's Online Privacy Protection Act (COPPA) by allowing children under 13 to "publicly share their personal information" in chat, including voice chat, without first getting parental consent.
The complaint alleged as a result of the site's "unlawful conduct" that "child and teen users of Roblox have been subjected to appalling harms", including sexual exploitation, grooming and kidnapping.
Roblox has previously said its text filters block users from sharing personal information, including phone numbers and addresses, regardless of their age.
In January, the platform fully rolled out mandatory age checks as part of an expansion of its safety measures, meaning children were no longer able to chat to adult strangers on the site.
'A reckless business'
The lawsuit follows a request by children's advocacy groups Fairplay and the National Center on Sexual Exploitation in May for the FTC to investigate Roblox's child safety claims and its design features.
Fairplay policy counsel Haley Hinkle said the campaigners welcomed the lawsuit, calling it an "important step" toward "accountability for one of the online platforms that has done the most to harm kids".
"Roblox may present itself as nothing more than a simple gaming platform, but in truth, it's a reckless business that has chosen to prioritise profits over children's safety at every turn," she said.
Roblox faces more than 200 lawsuits in the US, including separate cases brought by several states, alleging its platform exposes children to the risk of grooming and contact from adult predators.
In an exclusive interview with BBC Radio 5 Live in March an independent game developer - whom the BBC is not naming at their request - said parents should monitor their children on the platform "24/7" and said "if that's not possible then they shouldn't be playing Roblox".
The platform allows users to create their own games or play those made by others.
Its open-world format lets players interact with each other, while creators must provide a game description and content maturity label to indicate the appropriate age range.
In its end-of-year overview, external, it claimed to have over 130 million daily active users in 2026, spending over 90 billion hours on the platform.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6zxxg4n80wvo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-22T11:56:42+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/ceb1/live/a9362ce0-fdf9-11f1-9c21-952c94c219bc.jpg",
    readTime: 9,
  },
  {
    id: "uk-government-borrows-less-than-expected-03009f59",
    title: "UK government borrows less than expected in November",
    titleJa: "UK government borrows less than expected in November",
    summaryJa: "Official data show the government borrowed £8.7bn last month, while economic growth has been revised down.",
    bodyOriginal: `UK government borrows less than expected in November
- Published
The UK government borrowed less than forecast in November, official figures show.
Net borrowing - the difference between tax receipts and government spending - reached £8.7bn, the Office for National Statistics said, which is lower than the same month last year.
It is better than economists and the Office for Budget Responsibility (OBR) predicted but it is mainly because of a change in the way that the government accounts for student loans. Other data shows the government paid £8.1bn in interest on its debt, a record figure for November.
Meanwhile, UK economic growth between July and September was revised down from 0.7% to 0.6%, mainly because of declining activity in the construction sector.
The OBR, an independent watchdog which produces forecasts based on the government's tax and spending plans, had expected net borrowing to reach £9.2bn in November, while economists predicted more than £10bn.
But an accounting technicality linked to student loans means net borrowing figures were flattered to the tune of £5.9bn.
"The smaller-than-expected rise in public borrowing in November isn't as good an early Christmas present for the chancellor as it looks," said Paul Dales, chief UK economist at Capital Economics.
The rising cost of servicing UK debt makes the picture "considerably less festive", according to AJ Bell.
Its head of financial analysis Danni Hewson said: "That's money which can't be spent on the stuff that really matters to people, like cutting NHS waiting lists or helping households deal with the rising cost of living."
Economists at Pantheon Macroeconomics said that, on the one hand, "public finances have held up remarkably well given the higher interest rates and prices since the war in Iran started".
But it said the government is facing challenges around the Spending Review in 2027. "The government's current plans imply significant real-terms cuts to non-protected departmental budgets and chunky tax increases," it said.
Emma Reynolds, chief secretary to the Treasury, said: "As the prime minister made clear in our Hope for Britain plan, fiscal discipline is at the heart of every decision we make.
"Through the Spending Review next year, we will put prevention and radical rewiring of the state at the heart of our public spending decisions," she added.
Government borrowing for the year to date, from April to September, reached £117.1bn - which is below the same period in 2026 and £10.8bn lower than the OBR expected.
Last week, Prime Minister Andy Burnham announced his 10-year plan which he described as "fully funded, affordable, credible and deliverable" - though some critics have questioned how it will be paid for.
The plan includes spending £2bn more a year on building more council homes in England as well as subsidising travel for young people.
The ONS also released its final reading of economic growth during the third quarter between July and September, which was a little lower than it initially estimated.
Activity in the construction industry "fell back" during the three months, according to Liz McKeown, director of economic statistics at the ONS.
But she said AI and cloud computing investment had supported growth in the services sector, which makes up the majority of the UK's economic output.
Related topics
- Published4 days ago`,
    bodyJa: `UK government borrows less than expected in November
- Published
The UK government borrowed less than forecast in November, official figures show.
Net borrowing - the difference between tax receipts and government spending - reached £8.7bn, the Office for National Statistics said, which is lower than the same month last year.
It is better than economists and the Office for Budget Responsibility (OBR) predicted but it is mainly because of a change in the way that the government accounts for student loans. Other data shows the government paid £8.1bn in interest on its debt, a record figure for November.
Meanwhile, UK economic growth between July and September was revised down from 0.7% to 0.6%, mainly because of declining activity in the construction sector.
The OBR, an independent watchdog which produces forecasts based on the government's tax and spending plans, had expected net borrowing to reach £9.2bn in November, while economists predicted more than £10bn.
But an accounting technicality linked to student loans means net borrowing figures were flattered to the tune of £5.9bn.
"The smaller-than-expected rise in public borrowing in November isn't as good an early Christmas present for the chancellor as it looks," said Paul Dales, chief UK economist at Capital Economics.
The rising cost of servicing UK debt makes the picture "considerably less festive", according to AJ Bell.
Its head of financial analysis Danni Hewson said: "That's money which can't be spent on the stuff that really matters to people, like cutting NHS waiting lists or helping households deal with the rising cost of living."
Economists at Pantheon Macroeconomics said that, on the one hand, "public finances have held up remarkably well given the higher interest rates and prices since the war in Iran started".
But it said the government is facing challenges around the Spending Review in 2027. "The government's current plans imply significant real-terms cuts to non-protected departmental budgets and chunky tax increases," it said.
Emma Reynolds, chief secretary to the Treasury, said: "As the prime minister made clear in our Hope for Britain plan, fiscal discipline is at the heart of every decision we make.
"Through the Spending Review next year, we will put prevention and radical rewiring of the state at the heart of our public spending decisions," she added.
Government borrowing for the year to date, from April to September, reached £117.1bn - which is below the same period in 2026 and £10.8bn lower than the OBR expected.
Last week, Prime Minister Andy Burnham announced his 10-year plan which he described as "fully funded, affordable, credible and deliverable" - though some critics have questioned how it will be paid for.
The plan includes spending £2bn more a year on building more council homes in England as well as subsidising travel for young people.
The ONS also released its final reading of economic growth during the third quarter between July and September, which was a little lower than it initially estimated.
Activity in the construction industry "fell back" during the three months, according to Liz McKeown, director of economic statistics at the ONS.
But she said AI and cloud computing investment had supported growth in the services sector, which makes up the majority of the UK's economic output.
Related topics
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ckg558lj0m70o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-22T10:32:49+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/c3d5/live/ffde8720-fdce-11f1-9d23-63936650c656.png",
    readTime: 8,
  },
  {
    id: "hmrc-denies-covering-up-hack-stealing-8-040d2381",
    title: "HMRC denies 'covering up' hack stealing 8.5 million people's data",
    titleJa: "HMRC denies 'covering up' hack stealing 8.5 million people's data",
    summaryJa: "Reform UK MP Robert Jenrick has demanded HMRC publicly explain “why they chose to hide it from the public”.",
    bodyOriginal: `HMRC denies 'covering up' hack stealing 8.5 million people's data
- Published
HM Revenue & Customs (HMRC) has denied "covering up" a 2023 data breach where 8.5 million people had their customer contact records accessed by hackers.
The tax agency received an official reprimand on Friday by the Information Commission (ICO) - the country's independent data protection regulator - for security failings which allowed the hack.
But it didn't require HMRC to tell people their information - their names, addresses and time of contact - had been accessed, because it was deemed to be "low risk".
Reform UK MP Robert Jenrick wrote to Chancellor John Healey on Monday, calling the incident a "cover up". HMRC said that is not true, and it reported the hack to the ICO as soon as it was aware.
The 2023 hack only became public after the ICO published its report last week.
In the report, the commission said hackers accessed "low-sensitivity data", such as that already in the public domain, of just over 8.5 million people.
It said in one individual case additional data was taken - including a person's national insurance number. It does not state if they were notified.
The commission found "there is no evidence of actual harm arising from the infringements" and "no individual complaints have been received by HMRC or the Commission in relation to the Incident".
But, it said, the "potential for economic harm is not impossible".
The reprimand, which was issued to HMRC by the ICO, is a formal, public finding that its data-processing operations breached data protection law.
In a letter to the chancellor sent on Monday, Jenrick asked HMRC to publicly explain "why they chose to hide it from the public".
He called on Healey to commission an inquiry "into the initial leak and its cover-up", and inform those affected.
Jenrick referred to the hack as "the biggest data breach ever", and labelled the ICO's findings as "damning".
It is nowhere near the size of the largest known data breaches in history. For example, in 2013 Yahoo suffered a breach which it said affected all three billion of its users, while in 2024 hackers said they stole the details of more than 560 million Ticketmaster users.
Meanwhile, in 2007 two CDs containing personal details of 25m people were lost by HMRC.
HMRC has said the information taken in the 2023 hack was not sensitive enough to justify notifying those affected, and there have been no reported complaints.
The organisation's permanent secretary, John-Paul Marks, said "protecting taxpayers' information is a top priority".
In a statement, he said that the organisation accepts the ICO's findings and that it recognises "the seriousness of this incident we reported in 2024".
Marks added: "Customers do not need to contact us. No customer accounts were accessed, and we've found no evidence of financial loss to taxpayers.
"We've fixed the issues identified by the ICO, strengthened our security checks and monitoring, and are replacing older technology with more modern systems."
Former HMRC permanent secretary Sir Edward Troup told BBC Radio 4's Today programme there should be "credit" given to the organisation's systems, with the breach only affecting "weaker bits of an outer wall".
"All the really sensitive data on people's incomes, financial information, tax payments, [the hackers] didn't get anywhere near."
Patch had been available for 'almost six years'
The ICO report said on 1 September 2023 a hacker "exploited an unpatched vulnerability" in a web server used by HMRC, which allowed it to gain unauthorised access to the data.
While in the system, the hackers used "malicious scripts" - code which is typically secretly run on a device without the owner's permission - to steal data on multiple occasions, according to the ICO.
A patch - a targeted software fix for this specific vulnerability - had been released "almost six years prior to the threat actor gaining access", the ICO said.
It added that HMRC didn't detect the vulnerability itself, but following a third party notification in March 2023 it decided not to patch the issue.
HMRC indicated the decision not to patch the vulnerability was because of a planned move in December 2023 to a new data centre.
But "timelines were unexpectedly delayed due to the complexity of the environment", it added.
The ICO report said HMRC had indicated that the patching required was complex because of the age and structure of the systems, and would need a "high degree of planning" and could have interrupted critical customer-facing applications.
However the commission found in the reprimand that "the underlying risks of vulnerabilities outweighed the cost and complexity of fixing it".
In its report, the ICO said "it is unlikely that any alternative measures implemented by HMRC could have sufficiently compensated" for actually patching the vulnerability.
The report said the hackers also tried to exploit a second "critical-risk" vulnerability in the system, however were unsuccessful.
In January 2024, HMRC was notified of the possibility of a cyber-attack by the National Cyber Security Centre, which HMRC later confirmed, according to the report.
It adds that HMRC began patching vulnerabilities in February 2024, work which was finalised in December that year.
- Published8 September 2017
- Published4 June 2025
- Published12 August 2025`,
    bodyJa: `HMRC denies 'covering up' hack stealing 8.5 million people's data
- Published
HM Revenue & Customs (HMRC) has denied "covering up" a 2023 data breach where 8.5 million people had their customer contact records accessed by hackers.
The tax agency received an official reprimand on Friday by the Information Commission (ICO) - the country's independent data protection regulator - for security failings which allowed the hack.
But it didn't require HMRC to tell people their information - their names, addresses and time of contact - had been accessed, because it was deemed to be "low risk".
Reform UK MP Robert Jenrick wrote to Chancellor John Healey on Monday, calling the incident a "cover up". HMRC said that is not true, and it reported the hack to the ICO as soon as it was aware.
The 2023 hack only became public after the ICO published its report last week.
In the report, the commission said hackers accessed "low-sensitivity data", such as that already in the public domain, of just over 8.5 million people.
It said in one individual case additional data was taken - including a person's national insurance number. It does not state if they were notified.
The commission found "there is no evidence of actual harm arising from the infringements" and "no individual complaints have been received by HMRC or the Commission in relation to the Incident".
But, it said, the "potential for economic harm is not impossible".
The reprimand, which was issued to HMRC by the ICO, is a formal, public finding that its data-processing operations breached data protection law.
In a letter to the chancellor sent on Monday, Jenrick asked HMRC to publicly explain "why they chose to hide it from the public".
He called on Healey to commission an inquiry "into the initial leak and its cover-up", and inform those affected.
Jenrick referred to the hack as "the biggest data breach ever", and labelled the ICO's findings as "damning".
It is nowhere near the size of the largest known data breaches in history. For example, in 2013 Yahoo suffered a breach which it said affected all three billion of its users, while in 2024 hackers said they stole the details of more than 560 million Ticketmaster users.
Meanwhile, in 2007 two CDs containing personal details of 25m people were lost by HMRC.
HMRC has said the information taken in the 2023 hack was not sensitive enough to justify notifying those affected, and there have been no reported complaints.
The organisation's permanent secretary, John-Paul Marks, said "protecting taxpayers' information is a top priority".
In a statement, he said that the organisation accepts the ICO's findings and that it recognises "the seriousness of this incident we reported in 2024".
Marks added: "Customers do not need to contact us. No customer accounts were accessed, and we've found no evidence of financial loss to taxpayers.
"We've fixed the issues identified by the ICO, strengthened our security checks and monitoring, and are replacing older technology with more modern systems."
Former HMRC permanent secretary Sir Edward Troup told BBC Radio 4's Today programme there should be "credit" given to the organisation's systems, with the breach only affecting "weaker bits of an outer wall".
"All the really sensitive data on people's incomes, financial information, tax payments, [the hackers] didn't get anywhere near."
Patch had been available for 'almost six years'
The ICO report said on 1 September 2023 a hacker "exploited an unpatched vulnerability" in a web server used by HMRC, which allowed it to gain unauthorised access to the data.
While in the system, the hackers used "malicious scripts" - code which is typically secretly run on a device without the owner's permission - to steal data on multiple occasions, according to the ICO.
A patch - a targeted software fix for this specific vulnerability - had been released "almost six years prior to the threat actor gaining access", the ICO said.
It added that HMRC didn't detect the vulnerability itself, but following a third party notification in March 2023 it decided not to patch the issue.
HMRC indicated the decision not to patch the vulnerability was because of a planned move in December 2023 to a new data centre.
But "timelines were unexpectedly delayed due to the complexity of the environment", it added.
The ICO report said HMRC had indicated that the patching required was complex because of the age and structure of the systems, and would need a "high degree of planning" and could have interrupted critical customer-facing applications.
However the commission found in the reprimand that "the underlying risks of vulnerabilities outweighed the cost and complexity of fixing it".
In its report, the ICO said "it is unlikely that any alternative measures implemented by HMRC could have sufficiently compensated" for actually patching the vulnerability.
The report said the hackers also tried to exploit a second "critical-risk" vulnerability in the system, however were unsuccessful.
In January 2024, HMRC was notified of the possibility of a cyber-attack by the National Cyber Security Centre, which HMRC later confirmed, according to the report.
It adds that HMRC began patching vulnerabilities in February 2024, work which was finalised in December that year.
- Published8 September 2017
- Published4 June 2025
- Published12 August 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cjlyy6wxwpkxo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-22T10:12:07+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7b3c/live/a3590c60-fdeb-11f1-857b-116d6e26972c.jpg",
    readTime: 10,
  },
  {
    id: "i-even-got-into-his-van-how-i-spotted-t-9c0525ae",
    title: "'I even got into his van': How I spotted the signs of a scam before handing over any cash",
    titleJa: "'I even got into his van': How I spotted the signs of a scam before handing over any cash",
    summaryJa: "BBC Radio 4's Scam Secrets listener Em Chikan tells how she put advice she heard on the podcast into action.",
    bodyOriginal: `'I even got into his van': How I spotted the signs of a scam before handing over any cash
- Published
Em Chikan was in a bad mood when a man knocked on her door claiming there was a problem with her roof. "I said 'what do you want?' I wasn't very nice," she says.
But she found him to be charming. "He was just so very pleasant and very complimentary of my garden.
"When someone is being nice, paying you compliments and offering to help, you don't think that they would be trying to scam you."
The man told her part of her roof needed to be repaired. "He was like 'that's urgent. We need to get that done'...I even got into his van".
"I said to him 'I hope you are not planning to kidnap me because I'm not worth very much'," says Em, a small animal vet.
He drove her to a nearby house to look at work he was carrying out there.
After an hour chatting, Em agreed she would pay the man £700 cash when he came back to repair her roof the next day.
But when he left, advice she had heard on BBC Radio 4's Scam Secrets, started to play over in her mind.
Scam Secrets
Scam secrets listeners tell their stories of how the programme has helped them stay out of the clutches of criminals
"I felt like I was being carried away. I was thinking about going to the bank and getting the money out [to pay him]... I needed to rethink."
Dr Lis Carter, criminologist and co-host of Scam Secrets, explains removing yourself from the situation can help you spot the warning signs.
"For me, it's all about that pause. Hang up, turn off, close the door. You do not have to make that decision in that moment.
"Take a step away, and you don't have to be concerned to do that. Do it every single time".
A survey from the Federation of Master Builders in 2025 found £14.3bn was lost to cowboy traders over the past five years.
Em used a business card the man had given her to look up his website.
"All the images looked generic, not like pictures you take of completed work."
There was nowhere to post reviews - a warning sign Em had learnt from the podcast.
Now suspicious of his credentials, Em reflected on what the man had told her.
He had highlighted part of the roof as damaged - however Em had had that replaced less than a year ago.
"He [was] pointing at the part of the roof which was brand new."
Scam Secrets expert Alex Wood said a major red flag was the invitation to get in the van.
"You shouldn't get in anyone's vehicle ever. No legitimate organisation is going to ask you to do that."
Em changed her mind about having the work done.
"I don't have to go through with it just because we shook on it, it doesn't mean anything. We didn't have a contract. I don't know who he is."
When she texted the man to cancel, he rang immediately. The next day he turned up on her doorstep.
"He was waving his phone in my face... his [attitude] was very different, absolutely not nice," says Em.
Carter says it's important to stand your ground: "Don't feel bad about saying no."
Em says she's learned a valuable lesson. "I now [will] never ever trust anyone cold calling on my door, that's for sure".
Get in touch
Have you been affected by issues covered in this story? Share your experiences.
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.
More like this
- Published30 September`,
    bodyJa: `'I even got into his van': How I spotted the signs of a scam before handing over any cash
- Published
Em Chikan was in a bad mood when a man knocked on her door claiming there was a problem with her roof. "I said 'what do you want?' I wasn't very nice," she says.
But she found him to be charming. "He was just so very pleasant and very complimentary of my garden.
"When someone is being nice, paying you compliments and offering to help, you don't think that they would be trying to scam you."
The man told her part of her roof needed to be repaired. "He was like 'that's urgent. We need to get that done'...I even got into his van".
"I said to him 'I hope you are not planning to kidnap me because I'm not worth very much'," says Em, a small animal vet.
He drove her to a nearby house to look at work he was carrying out there.
After an hour chatting, Em agreed she would pay the man £700 cash when he came back to repair her roof the next day.
But when he left, advice she had heard on BBC Radio 4's Scam Secrets, started to play over in her mind.
Scam Secrets
Scam secrets listeners tell their stories of how the programme has helped them stay out of the clutches of criminals
"I felt like I was being carried away. I was thinking about going to the bank and getting the money out [to pay him]... I needed to rethink."
Dr Lis Carter, criminologist and co-host of Scam Secrets, explains removing yourself from the situation can help you spot the warning signs.
"For me, it's all about that pause. Hang up, turn off, close the door. You do not have to make that decision in that moment.
"Take a step away, and you don't have to be concerned to do that. Do it every single time".
A survey from the Federation of Master Builders in 2025 found £14.3bn was lost to cowboy traders over the past five years.
Em used a business card the man had given her to look up his website.
"All the images looked generic, not like pictures you take of completed work."
There was nowhere to post reviews - a warning sign Em had learnt from the podcast.
Now suspicious of his credentials, Em reflected on what the man had told her.
He had highlighted part of the roof as damaged - however Em had had that replaced less than a year ago.
"He [was] pointing at the part of the roof which was brand new."
Scam Secrets expert Alex Wood said a major red flag was the invitation to get in the van.
"You shouldn't get in anyone's vehicle ever. No legitimate organisation is going to ask you to do that."
Em changed her mind about having the work done.
"I don't have to go through with it just because we shook on it, it doesn't mean anything. We didn't have a contract. I don't know who he is."
When she texted the man to cancel, he rang immediately. The next day he turned up on her doorstep.
"He was waving his phone in my face... his [attitude] was very different, absolutely not nice," says Em.
Carter says it's important to stand your ground: "Don't feel bad about saying no."
Em says she's learned a valuable lesson. "I now [will] never ever trust anyone cold calling on my door, that's for sure".
Get in touch
Have you been affected by issues covered in this story? Share your experiences.
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.
More like this
- Published30 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c8n500k4694wo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-22T07:28:17+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8085/live/e4df14c0-fe06-11f1-857b-116d6e26972c.jpg",
    readTime: 8,
  },
  {
    id: "trump-says-democrats-gave-iran-a-hope-ce-447ae026",
    title: "Trump says Democrats gave Iran a 'Hope Certificate' after Senate defense bill vote",
    titleJa: "Trump says Democrats gave Iran a 'Hope Certificate' after Senate defense bill vote",
    summaryJa: "The senate fell four votes short of advancing the annual defense bill as Democrats sought limits on Trump's authority to launch further strikes on Iran.",
    bodyOriginal: `President Donald Trump said Monday that Democrats had given Iran a "Hope Certificate" after the Senate failed to advance the annual defense policy bill.
Democrats had sought limits on Trump's authority to launch further offensive strikes against Iran.
"This move will cost us time and lives," Trump wrote on Truth Social. "But have no fear. We will WIN regardless of the Democrat's Obstruction."
He added that Iran was "losing badly" and was eager to surrender or make a deal. In another post, he also said "We're about to win the war with Iran, and the Democrats want to stop all military funding."
Trump's comments appear to contradict Secretary of State Marco Rubio, who told Fox News in an interview that was broadcasted two days ago that Washington was no closer to a resolution.
Early Sunday stateside, the Senate voted 56-42 on the National Defense Authorization Act, four votes short of the 60 needed to move the bill forward. The vote puts Congress' 65-year streak of passing the annual bill — which sets Pentagon policy and authorizes defense spending — at risk.
Separately, Kuwait's army on Tuesday said its air defenses were responding to "hostile drone and missile threats."
"The General Staff of the Army notes that any explosions heard are the result of air defense systems intercepting enemy attacks," the army posted on X, although it did not identify who launched them.
Iran's Islamic Revolutionary Guard Corps said Tuesday morning that it had launched surface to surface missiles against a U.S.-made Patriot air defense system at Kuwait's Ali Al-Salem Airbase, according to a Google translation.
There was no indication of battlefield damage or if the strike was successful. The army said the attack was in response to what it described as a U.S. violation of Iranian airspace and "a failed act of aggression by the U.S. military against positions in the Jask region."
It was unclear whether the Patriot system was hit. U.S. Central Command did not immediately respond to CNBC's request for information.
Separately, U.S. forces struck Iran-backed militia in southern Iraq on Monday, The Washington Post reported, citing a U.S. official familiar with the operation. This is first time such an action has been acknowledged in nearly a year.
The action appeared to occur on a highway outside Nasiriyah, a city in southern Iraq, the official told the Post.
— CNBC's Garrett Downs contributed to this report.`,
    bodyJa: `President Donald Trump said Monday that Democrats had given Iran a "Hope Certificate" after the Senate failed to advance the annual defense policy bill.
Democrats had sought limits on Trump's authority to launch further offensive strikes against Iran.
"This move will cost us time and lives," Trump wrote on Truth Social. "But have no fear. We will WIN regardless of the Democrat's Obstruction."
He added that Iran was "losing badly" and was eager to surrender or make a deal. In another post, he also said "We're about to win the war with Iran, and the Democrats want to stop all military funding."
Trump's comments appear to contradict Secretary of State Marco Rubio, who told Fox News in an interview that was broadcasted two days ago that Washington was no closer to a resolution.
Early Sunday stateside, the Senate voted 56-42 on the National Defense Authorization Act, four votes short of the 60 needed to move the bill forward. The vote puts Congress' 65-year streak of passing the annual bill — which sets Pentagon policy and authorizes defense spending — at risk.
Separately, Kuwait's army on Tuesday said its air defenses were responding to "hostile drone and missile threats."
"The General Staff of the Army notes that any explosions heard are the result of air defense systems intercepting enemy attacks," the army posted on X, although it did not identify who launched them.
Iran's Islamic Revolutionary Guard Corps said Tuesday morning that it had launched surface to surface missiles against a U.S.-made Patriot air defense system at Kuwait's Ali Al-Salem Airbase, according to a Google translation.
There was no indication of battlefield damage or if the strike was successful. The army said the attack was in response to what it described as a U.S. violation of Iranian airspace and "a failed act of aggression by the U.S. military against positions in the Jask region."
It was unclear whether the Patriot system was hit. U.S. Central Command did not immediately respond to CNBC's request for information.
Separately, U.S. forces struck Iran-backed militia in southern Iraq on Monday, The Washington Post reported, citing a U.S. official familiar with the operation. This is first time such an action has been acknowledged in nearly a year.
The action appeared to occur on a highway outside Nasiriyah, a city in southern Iraq, the official told the Post.
— CNBC's Garrett Downs contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/22/us-iran-war-trump-defense-bill-hormuz.html",
    publishedAt: "2026-12-22T04:04:18+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "us-passes-bill-to-ban-prediction-market-461878c5",
    title: "US passes bill to ban prediction market bets on death and war",
    titleJa: "US passes bill to ban prediction market bets on death and war",
    summaryJa: "Prediction platforms are facing growing scrutiny after users appeared to cash in on controversial bets.",
    bodyOriginal: `US passes bill to ban prediction market bets on death and war
- Published
The US Congress on Monday approved a bill to stop federally regulated prediction markets like Kalshi and Polymarket from letting users bet on deaths, wars and other events that could depend on a person's demise.
The Death Bets Act, which has to be signed by President Donald Trump before becoming law, will apply to firms regulated under the US Commodity Futures Trading Commission (CFTC).
Online prediction markets are facing growing scrutiny after users appeared to cash in on controversial bets, including those linked to the US military operation that captured ex-Venezuelan President Nicolás Maduro.
The BBC has contacted the White House, CFTC and major platforms Kalshi and Polymarket for comment.
The proposed law was passed unanimously in the Senate in November, receiving support from both Democrats and Republicans, before clearing the House on Monday.
Platforms like Polymarket and Kalshi allow users to bet on the outcomes of real-world events and are among the most popular online prediction markets.
Kalshi says on its website that violent markets - including those related to war, death and kidnapping - are banned on its platform and not allowed by the CFTC.
The New York-based firm and its rival Polymarket both say on their sites that insider trading is prohibited.
While the CFTC already has the authority to block bets it deems "contrary to the public interest", the new law would impose an outright ban on specific forms of betting.
These include contracts related to "terrorism, assassination, war, a US Armed Forces military operation, or similar activity".
It would also prohibit events that are "reasonably expected" to depend on the death of a person, according to the bill.
Democratic Senator Adam Schiff from California, a co-sponsor of the bill along with Utah's Republican Senator John Curtis, said "there is no justification for gambling on lives, or public benefit to be derived by such a market".
Prediction markets have become increasingly popular in recent years, facilitating tens of billions of dollars in trades.
But bets on conflicts have also fuelled debate over how the industry should be regulated.
US leaders have called on authorities to look into trades on online prediction markets.
New York Congressman Ritchie Torres has urged the CFTC to look into "highly suspicious trading activity" related to a US-Iran ceasefire earlier this year, which occurred just hours before a public announcement made by Trump.
Earlier this year, the White House warned employees against using insider information to place market bets, following a wave of well-timed trades that hinged on crucial moments in the Iran war.
An Army soldier on the team that seized Maduro was convicted of wire fraud this month after being accused of using military secrets to win over $400,000 in Polymarket bets involving Maduro's downfall.
Federal prosecutors accused Gannon Ken Van Dyke, 38, of exploiting information he had obtained through his involvement in the raid to place bets on Polymarket.
He was acquitted on four other charges, including unlawful use of confidential government information for personal gain.
Related topics
- Published15 March`,
    bodyJa: `US passes bill to ban prediction market bets on death and war
- Published
The US Congress on Monday approved a bill to stop federally regulated prediction markets like Kalshi and Polymarket from letting users bet on deaths, wars and other events that could depend on a person's demise.
The Death Bets Act, which has to be signed by President Donald Trump before becoming law, will apply to firms regulated under the US Commodity Futures Trading Commission (CFTC).
Online prediction markets are facing growing scrutiny after users appeared to cash in on controversial bets, including those linked to the US military operation that captured ex-Venezuelan President Nicolás Maduro.
The BBC has contacted the White House, CFTC and major platforms Kalshi and Polymarket for comment.
The proposed law was passed unanimously in the Senate in November, receiving support from both Democrats and Republicans, before clearing the House on Monday.
Platforms like Polymarket and Kalshi allow users to bet on the outcomes of real-world events and are among the most popular online prediction markets.
Kalshi says on its website that violent markets - including those related to war, death and kidnapping - are banned on its platform and not allowed by the CFTC.
The New York-based firm and its rival Polymarket both say on their sites that insider trading is prohibited.
While the CFTC already has the authority to block bets it deems "contrary to the public interest", the new law would impose an outright ban on specific forms of betting.
These include contracts related to "terrorism, assassination, war, a US Armed Forces military operation, or similar activity".
It would also prohibit events that are "reasonably expected" to depend on the death of a person, according to the bill.
Democratic Senator Adam Schiff from California, a co-sponsor of the bill along with Utah's Republican Senator John Curtis, said "there is no justification for gambling on lives, or public benefit to be derived by such a market".
Prediction markets have become increasingly popular in recent years, facilitating tens of billions of dollars in trades.
But bets on conflicts have also fuelled debate over how the industry should be regulated.
US leaders have called on authorities to look into trades on online prediction markets.
New York Congressman Ritchie Torres has urged the CFTC to look into "highly suspicious trading activity" related to a US-Iran ceasefire earlier this year, which occurred just hours before a public announcement made by Trump.
Earlier this year, the White House warned employees against using insider information to place market bets, following a wave of well-timed trades that hinged on crucial moments in the Iran war.
An Army soldier on the team that seized Maduro was convicted of wire fraud this month after being accused of using military secrets to win over $400,000 in Polymarket bets involving Maduro's downfall.
Federal prosecutors accused Gannon Ken Van Dyke, 38, of exploiting information he had obtained through his involvement in the raid to place bets on Polymarket.
He was acquitted on four other charges, including unlawful use of confidential government information for personal gain.
Related topics
- Published15 March`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6y88941pj2vo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-22T02:55:57+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/79de/live/99b92610-fdb2-11f1-be4f-9f71e6ccfbe5.jpg",
    readTime: 8,
  },
  {
    id: "they-could-end-up-being-your-boss-the-r-4f4b20db",
    title: "'They could end up being your boss': The risks and rewards of workplace romances",
    titleJa: "'They could end up being your boss': The risks and rewards of workplace romances",
    summaryJa: "Many relationships start at work, despite there being a host of emotional and professional risks.",
    bodyOriginal: `'They could end up being your boss': The risks and rewards of workplace romances
- Published
Bumping into your ex might be your worst nightmare, but for some it's their nine to five.
A few years ago, James Emmanuel Alo faced a harsh reality check when his workplace romance ended but he had to continue working with his former partner.
The 25-year-old, a project manager in the insurance sector, said there was no bad blood between the couple, who had gone out for six months and worked in different departments.
But much of the information he needed to do his job was supplied by her team, meaning they had to interact frequently which could be "uncomfortable".
James and his ex no longer work at the same firm but the Londoner says the situation taught him "a lot about professional boundaries".
"The workplace is definitely for work and whatever you do outside of work should be separate," he says, adding he'll steer clear of office relationships for now.
"You never know, that person could end up being your boss."
Workplace relationships can be an emotional minefield, but they may also have professional repercussions.
While you are not legally required to declare an office romance, many employers have policies that oblige staff to do so to avoid potential conflicts of interest.
In recent years, a spate of chief executives including Astronomer boss Andy Byron, McDonald's Steve Easterbrook and Nvidia's Jensen Huang have lost their jobs following entanglements with employees that broke company rules, although Huang was later reinstated.
That being said, UK adults are still more likely to meet a romantic partner at work than through friends or dating apps, a recent YouGov survey suggests, external.
For some, like Lauren Holbrook, 31, and her fiancé Ollie, 40, it can lead to successful long-lasting relationships.
The Gloucester-based couple met while working for a communications firm during the Covid-19 pandemic and were friends for a year before dating.
This was good, says Ollie, because "we'd seen every version of each other before we started dating. We kind of knew what we were going in for".
Couples who work together can find themselves spending too much time together or bringing private arguments into the office.
But Ollie feels it helped the couple's careers, as they could use each other as a sounding board when going through work problems. Lauren would also travel as part of her job, which gave the couple time apart when needed.
'Declare it once it becomes serious'
Many office romances don't last because of the pressure it puts on couples, so it is important to keep your personal and professional lives as separate as possible, says relationship counsellor Jo Hemmings.
You should always declare a workplace relationship to your HR department once it becomes "serious", even if your company doesn't have a policy on it, she advises.
If you don't, colleagues may feel there is favouritism or deem it inappropriate, particularly if the people in the relationship are at different levels of seniority.
However, Hemmings also warns against acting too quickly.
"You don't want to reveal a relationship on a Monday that ends by a Friday because that's just difficult for everybody."
Lauren and Ollie, who were at the same level in the firm, weren't aware of their employer having a policy on office relationships but decided to disclose theirs anyway after four months of being together.
The couple, who no longer work at the same company, told their managers and everybody was happy for them, Ollie says.
But not everyone is so lucky. Kelly King, 28, and her partner AJ Mejia, 29, met while working at an IT staffing and services company in the US which had a strict no dating policy.
Despite this, the couple started seeing each other and declared the relationship within four months - although Kelly says it wasn't an easy decision.
"I think a big part of my hesitation was that I had worked so hard to build my career there, and I didn't want a relationship that might not work out to change how I felt about a job and workplace I loved."
Once the couple had told HR, the company agreed to the relationship, but it came at the expense of AJ's career progression.
'Be respectful of how others feel'
He was working as a recruiter at the time but was not allowed to move into an account manager role - the next step up at the company - as Kelly already held the same position.
However, the couple say they have no regrets as they are now engaged and have since left the company to pursue other ambitions, with Kelly working as a full-time content creator and AJ training to be a pilot.
Oli McCann, a partner at employment law firm AfterAthena, says it's very important for couples to behave professionally in the office and be mindful of any rules around conduct.
"Be respectful of how others may feel regarding shows of affection - this includes team or work socials."`,
    bodyJa: `'They could end up being your boss': The risks and rewards of workplace romances
- Published
Bumping into your ex might be your worst nightmare, but for some it's their nine to five.
A few years ago, James Emmanuel Alo faced a harsh reality check when his workplace romance ended but he had to continue working with his former partner.
The 25-year-old, a project manager in the insurance sector, said there was no bad blood between the couple, who had gone out for six months and worked in different departments.
But much of the information he needed to do his job was supplied by her team, meaning they had to interact frequently which could be "uncomfortable".
James and his ex no longer work at the same firm but the Londoner says the situation taught him "a lot about professional boundaries".
"The workplace is definitely for work and whatever you do outside of work should be separate," he says, adding he'll steer clear of office relationships for now.
"You never know, that person could end up being your boss."
Workplace relationships can be an emotional minefield, but they may also have professional repercussions.
While you are not legally required to declare an office romance, many employers have policies that oblige staff to do so to avoid potential conflicts of interest.
In recent years, a spate of chief executives including Astronomer boss Andy Byron, McDonald's Steve Easterbrook and Nvidia's Jensen Huang have lost their jobs following entanglements with employees that broke company rules, although Huang was later reinstated.
That being said, UK adults are still more likely to meet a romantic partner at work than through friends or dating apps, a recent YouGov survey suggests, external.
For some, like Lauren Holbrook, 31, and her fiancé Ollie, 40, it can lead to successful long-lasting relationships.
The Gloucester-based couple met while working for a communications firm during the Covid-19 pandemic and were friends for a year before dating.
This was good, says Ollie, because "we'd seen every version of each other before we started dating. We kind of knew what we were going in for".
Couples who work together can find themselves spending too much time together or bringing private arguments into the office.
But Ollie feels it helped the couple's careers, as they could use each other as a sounding board when going through work problems. Lauren would also travel as part of her job, which gave the couple time apart when needed.
'Declare it once it becomes serious'
Many office romances don't last because of the pressure it puts on couples, so it is important to keep your personal and professional lives as separate as possible, says relationship counsellor Jo Hemmings.
You should always declare a workplace relationship to your HR department once it becomes "serious", even if your company doesn't have a policy on it, she advises.
If you don't, colleagues may feel there is favouritism or deem it inappropriate, particularly if the people in the relationship are at different levels of seniority.
However, Hemmings also warns against acting too quickly.
"You don't want to reveal a relationship on a Monday that ends by a Friday because that's just difficult for everybody."
Lauren and Ollie, who were at the same level in the firm, weren't aware of their employer having a policy on office relationships but decided to disclose theirs anyway after four months of being together.
The couple, who no longer work at the same company, told their managers and everybody was happy for them, Ollie says.
But not everyone is so lucky. Kelly King, 28, and her partner AJ Mejia, 29, met while working at an IT staffing and services company in the US which had a strict no dating policy.
Despite this, the couple started seeing each other and declared the relationship within four months - although Kelly says it wasn't an easy decision.
"I think a big part of my hesitation was that I had worked so hard to build my career there, and I didn't want a relationship that might not work out to change how I felt about a job and workplace I loved."
Once the couple had told HR, the company agreed to the relationship, but it came at the expense of AJ's career progression.
'Be respectful of how others feel'
He was working as a recruiter at the time but was not allowed to move into an account manager role - the next step up at the company - as Kelly already held the same position.
However, the couple say they have no regrets as they are now engaged and have since left the company to pursue other ambitions, with Kelly working as a full-time content creator and AJ training to be a pilot.
Oli McCann, a partner at employment law firm AfterAthena, says it's very important for couples to behave professionally in the office and be mindful of any rules around conduct.
"Be respectful of how others may feel regarding shows of affection - this includes team or work socials."`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqlymmdy7djko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-22T00:01:13+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/dab8/live/4da30470-fd31-11f1-b462-6bbda1ac84cb.png",
    readTime: 10,
  },
  {
    id: "nike-ends-lifetime-deal-with-kevin-duran-24018caa",
    title: "Nike ends lifetime deal with Kevin Durant",
    titleJa: "Nike ends lifetime deal with Kevin Durant",
    summaryJa: "Nike said it has terminated its lifetime endorsement deal with Houston Rockets star Kevin Durant, ending a partnership of nearly two decades.",
    bodyOriginal: `Nike said Monday that it has terminated its lifetime endorsement deal with Houston Rockets star Kevin Durant, ending a partnership of nearly two decades that produced 19 signature basketball shoes.
"Nike has terminated its partnership with Kevin Durant. He is no longer a Nike athlete, effective immediately," a Nike spokesperson told CNBC. "We're grateful for everything we've accomplished together, and we wish Kevin well."
The cause of the partnership's termination was not immediately clear.
Durant did not immediately respond to CNBC's request for comment.
Durant first signed with Nike as an NBA rookie on the Seattle SuperSonics in 2007 and agreed to a lifetime deal in 2023.
Durant was one of only a few players to sign a lifetime deal with the swoosh. Others include Michael Jordan and LeBron James.
A source told CNBC that Nike owns the rights to the "KD" logo and that this decision was specific only to their partnership with Durant.
During the partnership, Durant released 19 signature shoes with Nike. Durant's existing sneaker line will continue to be available until it sells out, the Nike spokesperson said.
Nike on Thursday reported quarterly earnings that showed company revenue dropped 11% for the quarter, as CEO Elliott Hill looks to turn around declining sales.
The sportswear retailer told employees in an all-hands meeting following Thursday's earnings report that it would be implementing a hiring freeze in the second half of the fiscal year and reducing discretionary expenses such as travel, according to a source familiar with the meeting, as the company takes steps to manage costs and spending.`,
    bodyJa: `Nike said Monday that it has terminated its lifetime endorsement deal with Houston Rockets star Kevin Durant, ending a partnership of nearly two decades that produced 19 signature basketball shoes.
"Nike has terminated its partnership with Kevin Durant. He is no longer a Nike athlete, effective immediately," a Nike spokesperson told CNBC. "We're grateful for everything we've accomplished together, and we wish Kevin well."
The cause of the partnership's termination was not immediately clear.
Durant did not immediately respond to CNBC's request for comment.
Durant first signed with Nike as an NBA rookie on the Seattle SuperSonics in 2007 and agreed to a lifetime deal in 2023.
Durant was one of only a few players to sign a lifetime deal with the swoosh. Others include Michael Jordan and LeBron James.
A source told CNBC that Nike owns the rights to the "KD" logo and that this decision was specific only to their partnership with Durant.
During the partnership, Durant released 19 signature shoes with Nike. Durant's existing sneaker line will continue to be available until it sells out, the Nike spokesperson said.
Nike on Thursday reported quarterly earnings that showed company revenue dropped 11% for the quarter, as CEO Elliott Hill looks to turn around declining sales.
The sportswear retailer told employees in an all-hands meeting following Thursday's earnings report that it would be implementing a hiring freeze in the second half of the fiscal year and reducing discretionary expenses such as travel, according to a source familiar with the meeting, as the company takes steps to manage costs and spending.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/nike-ends-lifetime-deal-with-kevin-durant-.html",
    publishedAt: "2026-12-21T23:13:58+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 4,
  },
  {
    id: "us-congress-passes-ai-chip-export-restri-ed433e02",
    title: "US Congress passes AI chip export restrictions in wake of Nvidia scandal",
    titleJa: "US Congress passes AI chip export restrictions in wake of Nvidia scandal",
    summaryJa: "Lawmakers have been increasingly concerned in recent weeks about the US maintaining its edge over China in the battle for chip technology.",
    bodyOriginal: `US Congress passes AI chip export restrictions in wake of Nvidia scandal
- Published
The US Congress has passed export legislation imposing controls on countries building equipment with American-made AI chips, and requiring firms to track semiconductors to prevent smuggling to restricted nations.
The move comes in the wake of increased concern over whether advanced chips were illegally diverted to China and after Jensen Huang, the CEO of top chip maker Nvidia, revealed that he had an affair with a businesswoman suspected of being a Chinese spy.
Lawmakers have been alarmed in recent weeks about the US maintaining its edge over China in the battle for chip technology.
President Donald Trump has not indicated whether he will sign the bill.
The House passed the legislation on Monday in a 331-0 vote, a day after the Senate unanimously passed the package. This is considered to be a veto-proof majority.
The BBC has contacted the White House about Trump's plans.
The export control legislation includes new requirements for businesses to track their chips in an effort to stop smuggling. It includes a requirement that US allies restrict more sales of chipmaking equipment to China.
The bill, which has been backed by both Republican and Democrat lawmakers, incorporates parts of three separate proposed bills: the AI Overwatch act, the Chip Security act and the Match act.
China has said it will take "resolute measures" against the bill and accused the US of "overstretching the concept of national security" and "abuse" of export controls.
The European Commission and European Council quickly criticised the adoption of the bill, saying it will continue to oppose any implementation that would harm the EU and its Member States.
Both took particular issue with the Match Act, which pushes allies to align chipmaking equipment restrictions with the US.
The European Council said in a statement that the "extraterritorial export control measures" in it run counter to shared goals of "ensuring economic security and preventing technological leakage".
The legislation will have a particularly impact on Netherlands based ASML, Europe's most valuable company, which makes the most advanced chipmaking machines in the world.
The most advanced of those machines have never been sold in China but the Match Act will impose restrictions on older machines and their servicing.
"Before the Act enters into force, there is a window of opportunity for the EU and the US to find common ground," said Ursula von der Leyen, EU Commission president, in a statement.
How Nvidia became a money-making machine worth trillions
- Published1 December
US lawmakers, meanwhile, praised the bill.
"It took a Nvidia scandal to wake up the American people and that's why these export controls are important to ensure it never happens again," Congressman Michael McCaul, a Texas Republican, said on the floor of the House before the vote. "When the executive fails to do its job, Congress must step up to the plate."
Senator Elizabeth Warren, a Democrat from Massachusetts who will chair the Senate Banking Committee come January, called the effort a "critical step" in ensuring advanced American technology does not end up in China's hands.
"Congress has a responsibility to ensure that Big Tech billionaires do not put their profits over our Nation's economic and national security," she said.
Illinois Democrat Bill Foster, on the House floor, added that being able to locate the chips is the first step in making sure that US chips cannot be diverted to China, North Korea, Russia, Iran or other "bad actors".
The vote came just before the House was to adjourn for the year. The newly elected Congress, chosen in November's midterm elections, will be sworn in on 3 January.
Momentum to pass export-control legislation has been building since Huang came to Capitol Hill earlier this month and testified that he believed that computers with Nvidia's chips were being smuggled into China.
He was also questioned about his affair with Alice Huang, a former executive at Singapore-based firm Megaspeed, which bought billions of dollars worth of equipment containing Nvidia's advanced AI chips.
Huang said neither Nvidia nor its direct customers had transferred chips to China, but that did not seem to ease US lawmakers' concerns.
In prepared remarks for his classified hearing in front of the House Intelligence Committee, Huang said Nvidia would now retain ownership of its AI systems for overseas operators and it would monitor where its chips are used.
Last week, Commerce Secretary Howard Lutnick was grilled by lawmakers on Capitol Hill over the smuggling of advanced AI chips into China.
While pushing back on allegations that he was slow to blacklist Megaspeed, Lutnick acknowledged that chip "smuggling happens", but insisted he had worked to close loopholes and deflected blame onto other officials.
With reporting from Jonathan Josephs
- Published5 December
- Published7 days ago
- Published11 December`,
    bodyJa: `US Congress passes AI chip export restrictions in wake of Nvidia scandal
- Published
The US Congress has passed export legislation imposing controls on countries building equipment with American-made AI chips, and requiring firms to track semiconductors to prevent smuggling to restricted nations.
The move comes in the wake of increased concern over whether advanced chips were illegally diverted to China and after Jensen Huang, the CEO of top chip maker Nvidia, revealed that he had an affair with a businesswoman suspected of being a Chinese spy.
Lawmakers have been alarmed in recent weeks about the US maintaining its edge over China in the battle for chip technology.
President Donald Trump has not indicated whether he will sign the bill.
The House passed the legislation on Monday in a 331-0 vote, a day after the Senate unanimously passed the package. This is considered to be a veto-proof majority.
The BBC has contacted the White House about Trump's plans.
The export control legislation includes new requirements for businesses to track their chips in an effort to stop smuggling. It includes a requirement that US allies restrict more sales of chipmaking equipment to China.
The bill, which has been backed by both Republican and Democrat lawmakers, incorporates parts of three separate proposed bills: the AI Overwatch act, the Chip Security act and the Match act.
China has said it will take "resolute measures" against the bill and accused the US of "overstretching the concept of national security" and "abuse" of export controls.
The European Commission and European Council quickly criticised the adoption of the bill, saying it will continue to oppose any implementation that would harm the EU and its Member States.
Both took particular issue with the Match Act, which pushes allies to align chipmaking equipment restrictions with the US.
The European Council said in a statement that the "extraterritorial export control measures" in it run counter to shared goals of "ensuring economic security and preventing technological leakage".
The legislation will have a particularly impact on Netherlands based ASML, Europe's most valuable company, which makes the most advanced chipmaking machines in the world.
The most advanced of those machines have never been sold in China but the Match Act will impose restrictions on older machines and their servicing.
"Before the Act enters into force, there is a window of opportunity for the EU and the US to find common ground," said Ursula von der Leyen, EU Commission president, in a statement.
How Nvidia became a money-making machine worth trillions
- Published1 December
US lawmakers, meanwhile, praised the bill.
"It took a Nvidia scandal to wake up the American people and that's why these export controls are important to ensure it never happens again," Congressman Michael McCaul, a Texas Republican, said on the floor of the House before the vote. "When the executive fails to do its job, Congress must step up to the plate."
Senator Elizabeth Warren, a Democrat from Massachusetts who will chair the Senate Banking Committee come January, called the effort a "critical step" in ensuring advanced American technology does not end up in China's hands.
"Congress has a responsibility to ensure that Big Tech billionaires do not put their profits over our Nation's economic and national security," she said.
Illinois Democrat Bill Foster, on the House floor, added that being able to locate the chips is the first step in making sure that US chips cannot be diverted to China, North Korea, Russia, Iran or other "bad actors".
The vote came just before the House was to adjourn for the year. The newly elected Congress, chosen in November's midterm elections, will be sworn in on 3 January.
Momentum to pass export-control legislation has been building since Huang came to Capitol Hill earlier this month and testified that he believed that computers with Nvidia's chips were being smuggled into China.
He was also questioned about his affair with Alice Huang, a former executive at Singapore-based firm Megaspeed, which bought billions of dollars worth of equipment containing Nvidia's advanced AI chips.
Huang said neither Nvidia nor its direct customers had transferred chips to China, but that did not seem to ease US lawmakers' concerns.
In prepared remarks for his classified hearing in front of the House Intelligence Committee, Huang said Nvidia would now retain ownership of its AI systems for overseas operators and it would monitor where its chips are used.
Last week, Commerce Secretary Howard Lutnick was grilled by lawmakers on Capitol Hill over the smuggling of advanced AI chips into China.
While pushing back on allegations that he was slow to blacklist Megaspeed, Lutnick acknowledged that chip "smuggling happens", but insisted he had worked to close loopholes and deflected blame onto other officials.
With reporting from Jonathan Josephs
- Published5 December
- Published7 days ago
- Published11 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ckq66r34m9z0o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-21T22:52:24+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/570f/live/829ab9b0-fd82-11f1-993b-a72b9521925d.jpg",
    readTime: 10,
  },
  {
    id: "house-passes-ai-export-control-bills-sen-8fafbfa1",
    title: "House passes AI export control bills, sending them to Trump amid Nvidia scandal fallout",
    titleJa: "House passes AI export control bills, sending them to Trump amid Nvidia scandal fallout",
    summaryJa: "Amid Nvidia CEO Jensen Huang's scandal, lawmakers renewed a push to crack down on China's access to advanced AI chips.",
    bodyOriginal: `The House on Monday sent a package of export control proposals aimed at limiting China's access to advanced artificial intelligence chips to President Donald Trump's desk, as part of a bipartisan effort that gained momentum in the wake of a scandal involving Nvidia CEO Jensen Huang.
The House overwhelmingly approved the legislation by a vote of 331-0 on its last day in session for this Congress.
The Senate advanced the package unanimously on Sunday in one of the chamber's last acts of the 119th Congress. The House voted on the package via a process known as "suspension of the rules," which allows for expedited consideration of normally noncontroversial legislation but requires two-thirds support rather than a simple majority.
"Today, Congress showed we can work together and take a step forward to ensure AI technology is not used against us... We all agree there is much more work to do to make sure AI does not put our economic and national security at risk," Sen. Elizabeth Warren, D-Mass., the top Democrat on the Senate banking panel, said in a statement following House passage.
The legislation includes language from a trio of bills — the AI Overwatch Act, the MATCH Act and the Chip Security Act — that were initially included in a version of the National Defense Authorization Act. When negotiations over the NDAA broke down last week, the Senate opted to repackage the export control bills together.
The AI Overwatch Act would codify Trump's bans on exporting the most powerful AI chips to U.S. adversaries, including China, Iran, Cuba and North Korea, and would give Congress authority to review and block specific export licenses. The bill also aims to fast-track the export of U.S. AI technology to allies for trusted U.S. companies.
The MATCH Act would block sales of chipmaking equipment to companies located in "adversary countries." And the Chip Security Act would require security mechanisms capable of detecting illegal diversion.
Lawmakers have intensified their efforts to pass stricter export control laws since it was revealed in late October that the Nvidia CEO had an affair with Alice Huang, a suspected Chinese spy and former executive at Megaspeed, a Singapore-based company under investigation for diverting chips to China.
The affair has roiled Capitol Hill in recent weeks. Jensen Huang testified behind closed doors to House lawmakers twice this month and sat for a public hearing before a Senate panel on Dec. 3.
Members of the Senate Banking, Housing and Urban Affairs Committee grilled Commerce Secretary Howard Lutnick last Thursday over what critics describe as his agency's slow enforcement of export control policy.
—Garrett Downs contributed to this story.`,
    bodyJa: `The House on Monday sent a package of export control proposals aimed at limiting China's access to advanced artificial intelligence chips to President Donald Trump's desk, as part of a bipartisan effort that gained momentum in the wake of a scandal involving Nvidia CEO Jensen Huang.
The House overwhelmingly approved the legislation by a vote of 331-0 on its last day in session for this Congress.
The Senate advanced the package unanimously on Sunday in one of the chamber's last acts of the 119th Congress. The House voted on the package via a process known as "suspension of the rules," which allows for expedited consideration of normally noncontroversial legislation but requires two-thirds support rather than a simple majority.
"Today, Congress showed we can work together and take a step forward to ensure AI technology is not used against us... We all agree there is much more work to do to make sure AI does not put our economic and national security at risk," Sen. Elizabeth Warren, D-Mass., the top Democrat on the Senate banking panel, said in a statement following House passage.
The legislation includes language from a trio of bills — the AI Overwatch Act, the MATCH Act and the Chip Security Act — that were initially included in a version of the National Defense Authorization Act. When negotiations over the NDAA broke down last week, the Senate opted to repackage the export control bills together.
The AI Overwatch Act would codify Trump's bans on exporting the most powerful AI chips to U.S. adversaries, including China, Iran, Cuba and North Korea, and would give Congress authority to review and block specific export licenses. The bill also aims to fast-track the export of U.S. AI technology to allies for trusted U.S. companies.
The MATCH Act would block sales of chipmaking equipment to companies located in "adversary countries." And the Chip Security Act would require security mechanisms capable of detecting illegal diversion.
Lawmakers have intensified their efforts to pass stricter export control laws since it was revealed in late October that the Nvidia CEO had an affair with Alice Huang, a suspected Chinese spy and former executive at Megaspeed, a Singapore-based company under investigation for diverting chips to China.
The affair has roiled Capitol Hill in recent weeks. Jensen Huang testified behind closed doors to House lawmakers twice this month and sat for a public hearing before a Senate panel on Dec. 3.
Members of the Senate Banking, Housing and Urban Affairs Committee grilled Commerce Secretary Howard Lutnick last Thursday over what critics describe as his agency's slow enforcement of export control policy.
—Garrett Downs contributed to this story.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/house-ai-chip-export-control-nvidia.html",
    publishedAt: "2026-12-21T22:08:11+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "10-year-treasury-yield-retakes-5-here-s-8d3d56f9",
    title: "10-year Treasury yield retakes 5%. Here’s why it’s rising before the holidays",
    titleJa: "10-year Treasury yield retakes 5%. Here’s why it’s rising before the holidays",
    summaryJa: "U.S. Treasury yields were higher again on Monday as investors looked ahead to a key inflation reading and a holiday-shortened trading week.",
    bodyOriginal: `U.S. Treasury yields were higher again on Monday, with the 10-year Treasury note yield moving back above 5%, as investors looked ahead to a key inflation reading on Wednesday amid a holiday-shortened trading week that ends at 2 p.m. ET on Thursday for Christmas Eve.
The yield on the 10-year Treasury was up more than 3 basis points at 5.018%, and the 30-year bond yield gained 3 basis points to 5.403%.
The 2-year Treasury note yield — closely tied to Federal Reserve interest rate expectations — added more than 4 basis points to 4.86% and is more than half a percentage point above the current benchmark fed funds rate of 4.00% to 4.25%.
One basis point equals 0.01%, and yields and prices move in opposite directions.
Investors have recently been moving out of bonds as the stock market has staged a comeback from steep losses in November and early December. Gains in technology stocks have spurred rebound in equities, which extended into a fourth day on Monday.
New York Federal Reserve President John Williams told CNBC on Friday that he believes that capital spending tied to artificial intelligence could "lead to more inflationary pressures over the next couple of years" and likely spell higher interest rates.
"We're seeing a pretty significant and more persistent demand shock through the AI-related investments and spending, which is pushing up consumer and business prices quite a bit," Williams said on CNBC's "Squawk Box."
Others, however, argue the recent sell-off in tech stocks — which came to a stop following last Tuesday's session — muddies the outlook for the AI buildout and also raises questions about the prospect of more rate hikes in the new year.
Peter Boockvar, chief investment officer of OnePoint BFG Wealth Partners, said the central bank should be on hold next month if the tech trade continues to face pressure, indicating that a further unwinding in the trade would lead to lower inflation in 2027.
"With trying to figure out what the impact of capex is going to be on the economy, we literally have to count data centers, and if the higher cost of capital is going to slow the pace of that construction, it's going to have a direct impact on the economy and the markets," Boockvar said on CNBC's "Fast Money" on Friday. "If I'm a Fed member, if I put my feet in their shoes and I see what's going on and I focus on the markets, I pause in January."
Currently, traders are pricing in an 85% chance of a quarter-percentage-point rate hike next month, according to the CME FedWatch tool.
The central bank hiked by a quarter point at its December meeting, the second increase since Labor Day. The Fed also signaled that at least two more increases could come in the new year, fueling worries among investors about sticky inflation.
The key economic event this week is the release of the November personal consumption expenditures index, the Fed's preferred inflation gauge, on Wednesday.
Economists polled by Dow Jones are forecasting headline inflation to be unchanged from October, but 3.7% higher than the same time last year and far above the Fed's 2% inflation target. Weekly initial jobless claims are slated for Thursday.
"With little on the calendar, it begs the question as to whether any final year-end surprises are still possible, and we do have some recent precedents for market volatility in the pre-Christmas week," Deutsche Bank analysts said in a note.
— CNBC's Lim Hui Jie contributed to this report.`,
    bodyJa: `U.S. Treasury yields were higher again on Monday, with the 10-year Treasury note yield moving back above 5%, as investors looked ahead to a key inflation reading on Wednesday amid a holiday-shortened trading week that ends at 2 p.m. ET on Thursday for Christmas Eve.
The yield on the 10-year Treasury was up more than 3 basis points at 5.018%, and the 30-year bond yield gained 3 basis points to 5.403%.
The 2-year Treasury note yield — closely tied to Federal Reserve interest rate expectations — added more than 4 basis points to 4.86% and is more than half a percentage point above the current benchmark fed funds rate of 4.00% to 4.25%.
One basis point equals 0.01%, and yields and prices move in opposite directions.
Investors have recently been moving out of bonds as the stock market has staged a comeback from steep losses in November and early December. Gains in technology stocks have spurred rebound in equities, which extended into a fourth day on Monday.
New York Federal Reserve President John Williams told CNBC on Friday that he believes that capital spending tied to artificial intelligence could "lead to more inflationary pressures over the next couple of years" and likely spell higher interest rates.
"We're seeing a pretty significant and more persistent demand shock through the AI-related investments and spending, which is pushing up consumer and business prices quite a bit," Williams said on CNBC's "Squawk Box."
Others, however, argue the recent sell-off in tech stocks — which came to a stop following last Tuesday's session — muddies the outlook for the AI buildout and also raises questions about the prospect of more rate hikes in the new year.
Peter Boockvar, chief investment officer of OnePoint BFG Wealth Partners, said the central bank should be on hold next month if the tech trade continues to face pressure, indicating that a further unwinding in the trade would lead to lower inflation in 2027.
"With trying to figure out what the impact of capex is going to be on the economy, we literally have to count data centers, and if the higher cost of capital is going to slow the pace of that construction, it's going to have a direct impact on the economy and the markets," Boockvar said on CNBC's "Fast Money" on Friday. "If I'm a Fed member, if I put my feet in their shoes and I see what's going on and I focus on the markets, I pause in January."
Currently, traders are pricing in an 85% chance of a quarter-percentage-point rate hike next month, according to the CME FedWatch tool.
The central bank hiked by a quarter point at its December meeting, the second increase since Labor Day. The Fed also signaled that at least two more increases could come in the new year, fueling worries among investors about sticky inflation.
The key economic event this week is the release of the November personal consumption expenditures index, the Fed's preferred inflation gauge, on Wednesday.
Economists polled by Dow Jones are forecasting headline inflation to be unchanged from October, but 3.7% higher than the same time last year and far above the Fed's 2% inflation target. Weekly initial jobless claims are slated for Thursday.
"With little on the calendar, it begs the question as to whether any final year-end surprises are still possible, and we do have some recent precedents for market volatility in the pre-Christmas week," Deutsche Bank analysts said in a note.
— CNBC's Lim Hui Jie contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/treasury-yields-holiday-shortened-week.html",
    publishedAt: "2026-12-21T21:07:17+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 9,
  },
  {
    id: "spacex-shares-hit-trump-accounts-on-mond-d9656ce1",
    title: "SpaceX shares hit Trump Accounts on Monday, earlier than expected",
    titleJa: "SpaceX shares hit Trump Accounts on Monday, earlier than expected",
    summaryJa: "Trump Account holders have started to receive the first widespread distribution of SpaceX shares.",
    bodyOriginal: `Trump Account holders started receiving SpaceX shares on Monday as part of the company's pledge announced last month.
All Trump Account holders will receive a SpaceX share directly from the company and a share personally matched by CEO Elon Musk. The shares were deposited automatically into active accounts. Families can track account activity via the Trump Accounts app.
This is the first widespread donation of stock into the new investment accounts for kids. The U.S. Department of the Treasury rolled out temporary regulations at the end of September that allow Trump Accounts to hold stock donations. Shares of donated stock must be held until the earlier of five years or Dec. 31 of the year the child turns 17.
Musk hinted at the timing of the SpaceX gift via an X post last week. "Looks like @USTreasury will most likely distribute the shares on Tuesday," he wrote. Families must claim an account in order to receive shares; however, Musk also said on X that additional shares would be donated each month as more parents activate their kids' accounts.
President Donald Trump hosted a roundtable on Monday afternoon, encouraging families to claim their Trump Accounts.
To claim an account, parents or guardians must download the Trump Accounts app, verify their identity and relationship to the child, and accept the account terms, according to the Treasury Department.
Trump Accounts, also known as 530A accounts, are tax-advantaged investment accounts for children under age 18. Eligible U.S. citizens born between 2025 and 2028 can also receive a one-time $1,000 deposit from the Treasury.
SpaceX announced last month that it would give one share of Class A common stock to active Trump accounts, and Musk said he would match the donation.
In a separate gift, SpaceX Chief Operating Officer Gwynne Shotwell previously pledged to donate more than 2 million SpaceX shares to Trump Accounts. Shotwell said the shares were "finally flowing" in an X post on Dec. 10.
"When you add that up, that's a tremendous amount of money," Trump said Monday, referencing the pledges by Musk and Shotwell, as well as Anthropic co-founder Tom Brown and others.
Stock donations can be particularly appealing to wealthy founders and shareholders because the strategy allows them to avoid the capital gains taxes that would otherwise be triggered by selling appreciated shares and donating the proceeds, experts say. However, gifted stock in Trump Accounts could also leave some children's wealth tied to the performance of individual companies.
The White House said Monday that the accounts have drawn over $13 billion in contributions, including the SpaceX shares. Earlier, the administration reported over $1.5 billion in direct contributions from family and friends, over $2.4 billion from the Treasury's seed deposits and over $6.5 billion from philanthropic donations.
Donors can also now pool contributions through the "Invest America Fund," which will be distributed directly to children in the nation's poorest ZIP codes, Altimeter Capital CEO Brad Gerstner, founder of Invest America and an architect of Trump Accounts, told CNBC's "Squawk Box" on Dec. 11. Gerstner also committed to matching the first $1 million donated into the fund.
As of Dec. 21, there were more than 70 million Trump Accounts, with over 60 million created through auto-enrollment. But most families still haven't claimed accounts. About 9 million Trump Accounts have been claimed so far, according to the White House.
"President Trump is encouraging families to take advantage of this transformative program that will give children a jump-start on the American Dream," White House spokesman Matthew Middleton said in a statement.`,
    bodyJa: `Trump Account holders started receiving SpaceX shares on Monday as part of the company's pledge announced last month.
All Trump Account holders will receive a SpaceX share directly from the company and a share personally matched by CEO Elon Musk. The shares were deposited automatically into active accounts. Families can track account activity via the Trump Accounts app.
This is the first widespread donation of stock into the new investment accounts for kids. The U.S. Department of the Treasury rolled out temporary regulations at the end of September that allow Trump Accounts to hold stock donations. Shares of donated stock must be held until the earlier of five years or Dec. 31 of the year the child turns 17.
Musk hinted at the timing of the SpaceX gift via an X post last week. "Looks like @USTreasury will most likely distribute the shares on Tuesday," he wrote. Families must claim an account in order to receive shares; however, Musk also said on X that additional shares would be donated each month as more parents activate their kids' accounts.
President Donald Trump hosted a roundtable on Monday afternoon, encouraging families to claim their Trump Accounts.
To claim an account, parents or guardians must download the Trump Accounts app, verify their identity and relationship to the child, and accept the account terms, according to the Treasury Department.
Trump Accounts, also known as 530A accounts, are tax-advantaged investment accounts for children under age 18. Eligible U.S. citizens born between 2025 and 2028 can also receive a one-time $1,000 deposit from the Treasury.
SpaceX announced last month that it would give one share of Class A common stock to active Trump accounts, and Musk said he would match the donation.
In a separate gift, SpaceX Chief Operating Officer Gwynne Shotwell previously pledged to donate more than 2 million SpaceX shares to Trump Accounts. Shotwell said the shares were "finally flowing" in an X post on Dec. 10.
"When you add that up, that's a tremendous amount of money," Trump said Monday, referencing the pledges by Musk and Shotwell, as well as Anthropic co-founder Tom Brown and others.
Stock donations can be particularly appealing to wealthy founders and shareholders because the strategy allows them to avoid the capital gains taxes that would otherwise be triggered by selling appreciated shares and donating the proceeds, experts say. However, gifted stock in Trump Accounts could also leave some children's wealth tied to the performance of individual companies.
The White House said Monday that the accounts have drawn over $13 billion in contributions, including the SpaceX shares. Earlier, the administration reported over $1.5 billion in direct contributions from family and friends, over $2.4 billion from the Treasury's seed deposits and over $6.5 billion from philanthropic donations.
Donors can also now pool contributions through the "Invest America Fund," which will be distributed directly to children in the nation's poorest ZIP codes, Altimeter Capital CEO Brad Gerstner, founder of Invest America and an architect of Trump Accounts, told CNBC's "Squawk Box" on Dec. 11. Gerstner also committed to matching the first $1 million donated into the fund.
As of Dec. 21, there were more than 70 million Trump Accounts, with over 60 million created through auto-enrollment. But most families still haven't claimed accounts. About 9 million Trump Accounts have been claimed so far, according to the White House.
"President Trump is encouraging families to take advantage of this transformative program that will give children a jump-start on the American Dream," White House spokesman Matthew Middleton said in a statement.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/spacex-trump-accounts.html",
    publishedAt: "2026-12-21T21:04:44+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 9,
  },
  {
    id: "microsoft-boss-calls-out-ever-increasing-2396fbf5",
    title: "Microsoft boss calls out 'ever-increasing tax' created by new AI models",
    titleJa: "Microsoft boss calls out 'ever-increasing tax' created by new AI models",
    summaryJa: "Satya Nadella criticised major AI-focused companies for creating more cyber problems than they fix.",
    bodyOriginal: `Microsoft boss calls out 'ever-increasing tax' created by new AI models
- Published
Satya Nadella has criticised the way companies developing the most advanced artificial intelligence (AI) models are creating problems and costs for various businesses.
The long-time Microsoft chief executive wrote on his personal blog that frontier AI labs, or companies focused solely on the development of AI tools, had essentially created a new global "tax."
As these companies frequently release new AI models, businesses must quickly spend money "just to be as secure as it was the day before," Nadella wrote.
"Left unchecked, every advance in AI capability raises what everyone else has to spend on defence, imposing a permanent tax on the world," he added.
That cost is also being created by the same companies that are offering the potential fixes, Nadella claimed, saying frontier AI companies are often "as capable of starting fires as putting them out".
While Nadella did not mention any companies by name, frontier labs are widely considered to include Google, Anthropic and OpenAI, the latter of which Microsoft holds a multi-billion dollar investment in.
The executive added a call for the developers of major AI models to "put more of their effort into defensive advances…rather than into finding exploits in binaries".
Earlier this month, major AI development rivals Anthropic and OpenAI issued a joint statement, external claiming that unreleased versions of their models had discovered vulnerabilities in the entire security layer over the modern internet.
Neither company said it had a solution for the potential problem, but that it had informed the US government of the discoveries.
Anthropic has now updated its AI training terms, external to try and prevent misuse of its tools, namely its Claude AI bot. Claude is now being trained to "refuse to join in illicit behaviour" and to seek "human approval" when needed, Anthropic said.
It is unclear if such broad updates to AI development terms will stop the negative ways in which the technology can be used.
Nadella said that with new AI models, all someone needs to do to develop and deploy a major cyber attack is "send a simple message to an AI agent and unleash a persistent attacker with capabilities that once required a nation-state".
The world is running out of time to "to rearchitect the systems the world relies on," Nadella added.
"Each advance in offensive AI capability brings more attacks, and faster ones."
His blog comes as Microsoft has experienced at least two widespread service outages in the last month.
The first occurred in mid-November and led to major platforms including Outlook email and Teams chat becoming inaccessible globally for a full day.
Microsoft said the outage was not caused by a cyber attack, but occurred during a network upgrade, something that is often done by firms proactively in order to avoid exposure to cyber attacks.
The second outage occurred last week, external, which caused the failure of some user access to data stored within Microsoft's Azure cloud computing platform.
Azure, like other cloud platforms, rents computer servers to business and government entities with online operations. Those entities then run things like apps and websites, and their related data, over the internet through Azure.
Microsoft said the outage was a result of a "latent software defect."
Yet, Microsoft's recent issues appear to underlie Nadella's criticism.
In addition to comparing the cost of keeping up with AI advances to a new tax on businesses, the executive said advances in the capability of AI models were akin to the discovery of fire, but without any widely accepted and distributed way of controlling its destructive power.
"This time, we have to build the hearths and the fire codes while the fire is already burning," Nadella wrote.`,
    bodyJa: `Microsoft boss calls out 'ever-increasing tax' created by new AI models
- Published
Satya Nadella has criticised the way companies developing the most advanced artificial intelligence (AI) models are creating problems and costs for various businesses.
The long-time Microsoft chief executive wrote on his personal blog that frontier AI labs, or companies focused solely on the development of AI tools, had essentially created a new global "tax."
As these companies frequently release new AI models, businesses must quickly spend money "just to be as secure as it was the day before," Nadella wrote.
"Left unchecked, every advance in AI capability raises what everyone else has to spend on defence, imposing a permanent tax on the world," he added.
That cost is also being created by the same companies that are offering the potential fixes, Nadella claimed, saying frontier AI companies are often "as capable of starting fires as putting them out".
While Nadella did not mention any companies by name, frontier labs are widely considered to include Google, Anthropic and OpenAI, the latter of which Microsoft holds a multi-billion dollar investment in.
The executive added a call for the developers of major AI models to "put more of their effort into defensive advances…rather than into finding exploits in binaries".
Earlier this month, major AI development rivals Anthropic and OpenAI issued a joint statement, external claiming that unreleased versions of their models had discovered vulnerabilities in the entire security layer over the modern internet.
Neither company said it had a solution for the potential problem, but that it had informed the US government of the discoveries.
Anthropic has now updated its AI training terms, external to try and prevent misuse of its tools, namely its Claude AI bot. Claude is now being trained to "refuse to join in illicit behaviour" and to seek "human approval" when needed, Anthropic said.
It is unclear if such broad updates to AI development terms will stop the negative ways in which the technology can be used.
Nadella said that with new AI models, all someone needs to do to develop and deploy a major cyber attack is "send a simple message to an AI agent and unleash a persistent attacker with capabilities that once required a nation-state".
The world is running out of time to "to rearchitect the systems the world relies on," Nadella added.
"Each advance in offensive AI capability brings more attacks, and faster ones."
His blog comes as Microsoft has experienced at least two widespread service outages in the last month.
The first occurred in mid-November and led to major platforms including Outlook email and Teams chat becoming inaccessible globally for a full day.
Microsoft said the outage was not caused by a cyber attack, but occurred during a network upgrade, something that is often done by firms proactively in order to avoid exposure to cyber attacks.
The second outage occurred last week, external, which caused the failure of some user access to data stored within Microsoft's Azure cloud computing platform.
Azure, like other cloud platforms, rents computer servers to business and government entities with online operations. Those entities then run things like apps and websites, and their related data, over the internet through Azure.
Microsoft said the outage was a result of a "latent software defect."
Yet, Microsoft's recent issues appear to underlie Nadella's criticism.
In addition to comparing the cost of keeping up with AI advances to a new tax on businesses, the executive said advances in the capability of AI models were akin to the discovery of fire, but without any widely accepted and distributed way of controlling its destructive power.
"This time, we have to build the hearths and the fire codes while the fire is already burning," Nadella wrote.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwm22n3r0575o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-21T20:46:23+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/c9f0/live/1f4ba820-fd7c-11f1-bba7-8df62552dfa9.jpg",
    readTime: 10,
  },
  {
    id: "timoth-e-chalamet-draws-praise-from-demo-9d560c86",
    title: "Timothée Chalamet draws praise from Democrats after his 'SNL' call for AI guardrails",
    titleJa: "Timothée Chalamet draws praise from Democrats after his 'SNL' call for AI guardrails",
    summaryJa: "Timothée Chalamet pushed for AI guardrails during his final moments guest hosting 'SNL.' Democrats took the moment to speak out.",
    bodyOriginal: `In the final moments of his "Saturday Night Live" guest host appearance, Timothée Chalamet wanted to talk about artificial intelligence. Democrats are now seizing the moment.
"I'm not trying to dampen the mood, but this is a big platform," the "Dune" actor said in an unscripted speech. "I'm no expert on this. I basically have no clue what I'm talking about. But those that are actually in power with this thing, please put some guardrails on if those are what the experts are saying because we don't all want to f------ die."
Following Chalamet's warning, Democratic lawmakers quickly took to social media to praise the actor's viral moment, looking to get a bounce for their push for federal regulation from the star's words.
"Chalamet is 100% correct," Senate Democratic Leader Chuck Schumer, D-N.Y., wrote on X Sunday afternoon.
Schumer added that Senate Democrats will make AI guardrails a "top priority" in their agenda for the next Congress, which begins Jan. 3.
Sen. Elizabeth Warren, D-Mass., the incoming chair of the Senate Committee on Banking, Housing, and Urban Affairs, posted a similar message.
"I agree with Timothée Chalamet," Warren wrote on X. "We need to rein in AI. I have a plan to get it done."
AI leaders are also pitching their own ideas for what regulation could look like, especially as Democrats prepare to take over Congress. OpenAI's Sam Altman and Greg Brockman went to Capitol Hill last week to float ideas to lawmakers.
The pair outlined a vision for required safety standards and proposed a new federal agency dedicated to AI. The company also said in a Dec. 14 essay that it would not pursue full recursive self-improvement, or RSI.
Anthropic CEO Dario Amodei has also been outspoken on the topic. In a November essay, he outlined five principles for AI-related legislation, including around risk assessment and preventing full RSI.
"They have offered ideas and then they come here to Capitol Hill and say no, no, no, light touch, just a little, just just a little regulation," Warren said last week on CNBC's "Squawk on the Street," speaking about the AI executives.
"I hope they do want to see regulation that protects the people of the United States, that protects our economy, that protects our national security, and that is sufficiently curved in that AI does not take off on its own and put us all at risk. I hope that all of our interests align on that. But it's clear that we have work to do here in Congress on a bipartisan basis to get that done," Warren said.
House Democrats also shared appreciation for Chalamet's call out.
Rep. Yassamin Ansari, D-Ariz., said on X that the actor was "spot on."
"We need to pause advanced AI development, ban recursive self-improvement and artificial superintelligence. And that's the bare minimum," she wrote, using President Donald Trump's preferred term for AI.
Similarly, Congressional Progressive Caucus Chair Rep. Greg Casar, D-Texas, said, "I'm team we don't all wanna die. It's time to ban Recursive Self Improvement and Artificial Super Intelligence."`,
    bodyJa: `In the final moments of his "Saturday Night Live" guest host appearance, Timothée Chalamet wanted to talk about artificial intelligence. Democrats are now seizing the moment.
"I'm not trying to dampen the mood, but this is a big platform," the "Dune" actor said in an unscripted speech. "I'm no expert on this. I basically have no clue what I'm talking about. But those that are actually in power with this thing, please put some guardrails on if those are what the experts are saying because we don't all want to f------ die."
Following Chalamet's warning, Democratic lawmakers quickly took to social media to praise the actor's viral moment, looking to get a bounce for their push for federal regulation from the star's words.
"Chalamet is 100% correct," Senate Democratic Leader Chuck Schumer, D-N.Y., wrote on X Sunday afternoon.
Schumer added that Senate Democrats will make AI guardrails a "top priority" in their agenda for the next Congress, which begins Jan. 3.
Sen. Elizabeth Warren, D-Mass., the incoming chair of the Senate Committee on Banking, Housing, and Urban Affairs, posted a similar message.
"I agree with Timothée Chalamet," Warren wrote on X. "We need to rein in AI. I have a plan to get it done."
AI leaders are also pitching their own ideas for what regulation could look like, especially as Democrats prepare to take over Congress. OpenAI's Sam Altman and Greg Brockman went to Capitol Hill last week to float ideas to lawmakers.
The pair outlined a vision for required safety standards and proposed a new federal agency dedicated to AI. The company also said in a Dec. 14 essay that it would not pursue full recursive self-improvement, or RSI.
Anthropic CEO Dario Amodei has also been outspoken on the topic. In a November essay, he outlined five principles for AI-related legislation, including around risk assessment and preventing full RSI.
"They have offered ideas and then they come here to Capitol Hill and say no, no, no, light touch, just a little, just just a little regulation," Warren said last week on CNBC's "Squawk on the Street," speaking about the AI executives.
"I hope they do want to see regulation that protects the people of the United States, that protects our economy, that protects our national security, and that is sufficiently curved in that AI does not take off on its own and put us all at risk. I hope that all of our interests align on that. But it's clear that we have work to do here in Congress on a bipartisan basis to get that done," Warren said.
House Democrats also shared appreciation for Chalamet's call out.
Rep. Yassamin Ansari, D-Ariz., said on X that the actor was "spot on."
"We need to pause advanced AI development, ban recursive self-improvement and artificial superintelligence. And that's the bare minimum," she wrote, using President Donald Trump's preferred term for AI.
Similarly, Congressional Progressive Caucus Chair Rep. Greg Casar, D-Texas, said, "I'm team we don't all wanna die. It's time to ban Recursive Self Improvement and Artificial Super Intelligence."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/timothee-chalamet-snl-ai-guardrails-schumer-warren.html",
    publishedAt: "2026-12-21T18:45:08+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
  },
  {
    id: "amazon-strikes-ai-shopping-deal-with-ins-99ee36f5",
    title: "Amazon strikes AI shopping deal with Instinct, ending ban on outside agents",
    titleJa: "Amazon strikes AI shopping deal with Instinct, ending ban on outside agents",
    summaryJa: "It marks a major reversal for Amazon, which has blocked all external AI agents from accessing its site.",
    bodyOriginal: `Amazon on Monday announced an AI shopping partnership with startup Instinct, marking a major reversal for the e-commerce giant, which has restricted all external AI agents from accessing its site.
Instinct will immediately begin surfacing shopping recommendations from Amazon's Alexa AI in its app and text-based agent tool, the companies said.
It's the first shopping partnership Amazon has formed with an external AI platform. Since last year, Amazon has blocked dozens of external agents from crawling its site and showing products in chat surfaces, including Meta's Muse and OpenAI's ChatGPT. It also sued AI startup Perplexity last November.
Under the partnership, Instinct users indicate that they're looking for a product on Amazon, and recommendations appear in the chat window, potentially including Amazon ads.
The integration stops short of letting Instinct's agent purchase Amazon products on a shopper's behalf, instead connecting them to Amazon's website or app, where they complete the purchase.
Amazon has been wary about opening up its sprawling e-commerce site to external AI agents, partly because it would have less control over those transactions and they pose potential risks to its lucrative advertising business.
Amazon CEO Andy Jassy cited shortcomings with external agents, including incorrect pricing and delivery details, as well as a lack of personalization. But he suggested the company was open to partnering if it could find the "right exchange of value."
The deal is also a vote of confidence for San Francisco-based Instinct, which was founded last year by 24-year-old CEO Noah Shinn. The invite-only service began as a text-based AI bot before launching an app earlier this month.
Shinn said in a Monday post on X that roughly 20% of the service's users "already turn to Instinct for help with shopping."
"Our job isn't to sell people more things — it's to help them find the right things," Shinn said in a statement.`,
    bodyJa: `Amazon on Monday announced an AI shopping partnership with startup Instinct, marking a major reversal for the e-commerce giant, which has restricted all external AI agents from accessing its site.
Instinct will immediately begin surfacing shopping recommendations from Amazon's Alexa AI in its app and text-based agent tool, the companies said.
It's the first shopping partnership Amazon has formed with an external AI platform. Since last year, Amazon has blocked dozens of external agents from crawling its site and showing products in chat surfaces, including Meta's Muse and OpenAI's ChatGPT. It also sued AI startup Perplexity last November.
Under the partnership, Instinct users indicate that they're looking for a product on Amazon, and recommendations appear in the chat window, potentially including Amazon ads.
The integration stops short of letting Instinct's agent purchase Amazon products on a shopper's behalf, instead connecting them to Amazon's website or app, where they complete the purchase.
Amazon has been wary about opening up its sprawling e-commerce site to external AI agents, partly because it would have less control over those transactions and they pose potential risks to its lucrative advertising business.
Amazon CEO Andy Jassy cited shortcomings with external agents, including incorrect pricing and delivery details, as well as a lack of personalization. But he suggested the company was open to partnering if it could find the "right exchange of value."
The deal is also a vote of confidence for San Francisco-based Instinct, which was founded last year by 24-year-old CEO Noah Shinn. The invite-only service began as a text-based AI bot before launching an app earlier this month.
Shinn said in a Monday post on X that roughly 20% of the service's users "already turn to Instinct for help with shopping."
"Our job isn't to sell people more things — it's to help them find the right things," Shinn said in a statement.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/amazon-instinct-ai-agent.html",
    publishedAt: "2026-12-21T14:52:48+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 5,
  },
  {
    id: "openai-launches-voyager-bringing-advance-a968b9ba",
    title: "OpenAI launches Voyager, bringing advanced models and capabilities to select companies",
    titleJa: "OpenAI launches Voyager, bringing advanced models and capabilities to select companies",
    summaryJa: "OpenAI is making a new model called GPT-Ada, which has been \"transformative\" internally, available through Voyager.",
    bodyOriginal: `OpenAI on Monday announced a new program that will give select companies and researchers access to advanced artificial intelligence capabilities that are not broadly available.
The company said the program, which is called Voyager, is intended to help organizations solve "longstanding problems." OpenAI plans to work with partners over time to introduce new capabilities, refine safeguards, and assess risks and performance.
OpenAI is making a new model called GPT-Ada, which it said has "already been transformative" internally, available through the program.
"We will use what we learn from this program to advance the models we make available to everyone as quickly and safely as we can," OpenAI CEO Sam Altman wrote in a post on X on Monday. "The future should be awesome, and broadly distributed."
OpenAI has been racing rival Anthropic in the enterprise market, releasing advanced models and features in a bid to win over lucrative business customers. Voyager could help boost those efforts, especially as OpenAI is gearing up for an initial public offering that's widely expected to take place in 2027.
The Voyager launch also comes as Anthropic is under fire for rolling out new safeguards on Friday. Anthropic co-founder Sam McCandlish said the company will block its next Opus model from conducting research on pretraining, the first stage of building AI models, to prevent unsafe or uncontrollable advances.
Tech executives including SpaceX CEO Elon Musk and Hugging Face CEO Clément Delangue said those restrictions will have far-reaching and harmful consequences.
"Sorry to be blunt Sam but I believe it's a very bad decision that makes the world much more unsafe by accelerating concentration of extreme power and capabilities into fewer hands," Delangue wrote in a post on X on Friday. "You're hurting legitimate research and businesses while bad guys are bypassing your safeguards easily. I hope you'll see that at some point."
OpenAI said that GPT-Ada underwent extensive safety testing, including from third parties, and that it's equipped with built-in safeguards. The model's advanced capabilities "warrant particular care," according to the blog post, which is why OpenAI opted to limit the rollout.
The company shared early results from its own use of GPT-Ada, which include advancements in areas like chip design, robotics, software engineering and animation and game design. In robotics, for instance, OpenAI said GPT-Ada is able to help robots learn from feedback and handle objects and tasks that they've never encountered, notoriously hard problems that the field has grappled with for years.
"Improvements in chip design and kernel optimization could significantly accelerate the development of future AI systems, while advances in robotics and physical engineering will require increasingly high standards of safety and reliability as AI takes on more complex tasks in the physical world," OpenAI said.
Companies including Advanced Micro Devices, Epic Games, Shopify, Higgsfield AI and Diode Computers have been testing GPT-Ada ahead of the launch of Voyager. OpenAI said that it will grant program participants access to new models and capabilities in the future, and that it plans to bring "some" capabilities to its publicly available offerings.
WATCH: OpenAI rolls out ‘Skydive,’ lets users control a computer by talking to it`,
    bodyJa: `OpenAI on Monday announced a new program that will give select companies and researchers access to advanced artificial intelligence capabilities that are not broadly available.
The company said the program, which is called Voyager, is intended to help organizations solve "longstanding problems." OpenAI plans to work with partners over time to introduce new capabilities, refine safeguards, and assess risks and performance.
OpenAI is making a new model called GPT-Ada, which it said has "already been transformative" internally, available through the program.
"We will use what we learn from this program to advance the models we make available to everyone as quickly and safely as we can," OpenAI CEO Sam Altman wrote in a post on X on Monday. "The future should be awesome, and broadly distributed."
OpenAI has been racing rival Anthropic in the enterprise market, releasing advanced models and features in a bid to win over lucrative business customers. Voyager could help boost those efforts, especially as OpenAI is gearing up for an initial public offering that's widely expected to take place in 2027.
The Voyager launch also comes as Anthropic is under fire for rolling out new safeguards on Friday. Anthropic co-founder Sam McCandlish said the company will block its next Opus model from conducting research on pretraining, the first stage of building AI models, to prevent unsafe or uncontrollable advances.
Tech executives including SpaceX CEO Elon Musk and Hugging Face CEO Clément Delangue said those restrictions will have far-reaching and harmful consequences.
"Sorry to be blunt Sam but I believe it's a very bad decision that makes the world much more unsafe by accelerating concentration of extreme power and capabilities into fewer hands," Delangue wrote in a post on X on Friday. "You're hurting legitimate research and businesses while bad guys are bypassing your safeguards easily. I hope you'll see that at some point."
OpenAI said that GPT-Ada underwent extensive safety testing, including from third parties, and that it's equipped with built-in safeguards. The model's advanced capabilities "warrant particular care," according to the blog post, which is why OpenAI opted to limit the rollout.
The company shared early results from its own use of GPT-Ada, which include advancements in areas like chip design, robotics, software engineering and animation and game design. In robotics, for instance, OpenAI said GPT-Ada is able to help robots learn from feedback and handle objects and tasks that they've never encountered, notoriously hard problems that the field has grappled with for years.
"Improvements in chip design and kernel optimization could significantly accelerate the development of future AI systems, while advances in robotics and physical engineering will require increasingly high standards of safety and reliability as AI takes on more complex tasks in the physical world," OpenAI said.
Companies including Advanced Micro Devices, Epic Games, Shopify, Higgsfield AI and Diode Computers have been testing GPT-Ada ahead of the launch of Voyager. OpenAI said that it will grant program participants access to new models and capabilities in the future, and that it plans to bring "some" capabilities to its publicly available offerings.
WATCH: OpenAI rolls out ‘Skydive,’ lets users control a computer by talking to it`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/openai-launches-voyager-program-select-companies-researchers.html",
    publishedAt: "2026-12-21T14:37:49+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
  },
  {
    id: "china-threatens-measures-against-us-laws-09f5498a",
    title: "China threatens measures against US laws to restrict AI chip exports",
    titleJa: "China threatens measures against US laws to restrict AI chip exports",
    summaryJa: "It comes after Nvidia's Jensen Huang was grilled by Congress about whether he knew chips were being smuggled into China.",
    bodyOriginal: `China threatens measures against US laws to restrict AI chip exports
- Published
China has threatened to take "resolute measures" as US Congress votes on new laws to restrict Beijing's access to advanced AI chips, following the scandal at semiconductor giant Nvidia.
The legislation would impose controls on countries that build equipment containing US AI chips, and requirements for firms to track semiconductors to prevent smuggling to restricted nations.
Concern in the US that advanced chips have been illegally diverted to China deepened when it emerged that Nvidia chief executive, Jensen Huang, had an affair with a businesswoman suspected of being a Chinese spy.
China accused the US of "overstretching the concept of national security" and "abuse" of export controls.
A spokesperson for China's Foreign Ministry said: "China will take resolute measures to firmly safeguard its sovereignty, security and development interests, and to protect the legitimate rights and interests of Chinese enterprises."
On Monday, the US House of Representatives will vote on the laws which were unanimously passed by the Senate on Sunday.
Last year, China banned US exports of rare earths - elements that are critical to the manufacture of a wide range of good such as smartphones and electric vehicles - in a row over chips and trade tariffs.
China threatened to extend it to any overseas-made product containing a small amount of certain rare earth elements.
The ban was suspended following talks between the US and China but it is due to expire on 10 January 2027.
Calls for tighter controls on advanced technology have grown since Huang was grilled by Congress about whether he knew chips were being smuggled into China.
"Regretfully, I do believe that computers are being smuggled with our chips in it," he told lawmakers.
He was questioned about his affair with Alice Huang (no relation), the former boss of Singapore-based firm Megaspeed, which bought billions of dollars worth of equipment containing Nvidia's advanced AI chips.
Huang said Nvidia had not found evidence Megaspeed had transferred chips to China.
US senators voted in favour of the new laws early on Sunday, days after its Banking Committee questioned Commerce Secretary Howard Lutnick over his department's enforcement of export controls against Megaspeed.
Supporters of tighter chip export rules argue the measures are needed to preserve the US lead over China in AI - a sector seen as critical to economic and military dominance.
Lutnick rejected senators' criticism that his department was too slow to blacklist Megaspeed.
The Singaporean firm was added to the US "Entity List" on 23 November after it emerged US intelligence suspected that Alice Huang was a spy.
Lutnick told Congress that Nvidia had already put Megaspeed on its own internal "no-sell" list in 2025 which the commerce secretary said amounted to the same thing as authorities banning the firm.
On Sunday, Democratic Senator Chuck Schumer said: "When the House passes this bill tomorrow, it throws up a giant stop sign telling Jensen Huang and Nvidia: stop putting your profits over American security."
Republican Senator Jim Banks described the laws as "the strongest package of export controls of all time" which will stop the US's best chips from going to China.
Thea Kendler, former US assistant secretary of commerce for export administration under then President Joe Biden, said it was "certainly possible" that China will retaliate against the new laws.
But Kendler, now at partner at US law firm Mayer Brown, added: "We need to look not just at potential retaliation against the United States, but also against our allies and partners who certain of these measures would require to get on board with US controls."
On Monday, the Singapore government said it was considering changing its law to protect US chip security.
It also widened an investigation into Megaspeed and suspected illegal shipments of advanced AI chips to China.
The government has appointed an inspector to probe Megaspeed as well as Monster Investment, Aurica and Luxuriate Your Life - all based in Singapore.
The Singapore Police Force and Singapore Customs have been investigating Megaspeed and a number of other firms since February 2025.
The BBC has contacted Nvidia for comment.
Tracking chips
Under the new law, semiconductor-makers would have to include a "chip security mechanism" in technology exported overseas or transferred in a foreign country, which would allow each chip to be tracked.
For Nvidia, this would affect its entire operation.
The US company designs the AI chips but they are built in Taiwan and passed along a supply chain spanning other countries such as South Korea.
Huang told congress Nvidia had created technology called Fleet Intelligence which, he said, "allows us to verify the identity and the location of our chip that are not located in our customers, but our customer's customers".
But he admitted it has its limitations.
"Not all of them will accept it, not all countries may be able to accept it, but we're doing our best to impose it," Huang said.
Related topics
- Published22 September
- Published23 January`,
    bodyJa: `China threatens measures against US laws to restrict AI chip exports
- Published
China has threatened to take "resolute measures" as US Congress votes on new laws to restrict Beijing's access to advanced AI chips, following the scandal at semiconductor giant Nvidia.
The legislation would impose controls on countries that build equipment containing US AI chips, and requirements for firms to track semiconductors to prevent smuggling to restricted nations.
Concern in the US that advanced chips have been illegally diverted to China deepened when it emerged that Nvidia chief executive, Jensen Huang, had an affair with a businesswoman suspected of being a Chinese spy.
China accused the US of "overstretching the concept of national security" and "abuse" of export controls.
A spokesperson for China's Foreign Ministry said: "China will take resolute measures to firmly safeguard its sovereignty, security and development interests, and to protect the legitimate rights and interests of Chinese enterprises."
On Monday, the US House of Representatives will vote on the laws which were unanimously passed by the Senate on Sunday.
Last year, China banned US exports of rare earths - elements that are critical to the manufacture of a wide range of good such as smartphones and electric vehicles - in a row over chips and trade tariffs.
China threatened to extend it to any overseas-made product containing a small amount of certain rare earth elements.
The ban was suspended following talks between the US and China but it is due to expire on 10 January 2027.
Calls for tighter controls on advanced technology have grown since Huang was grilled by Congress about whether he knew chips were being smuggled into China.
"Regretfully, I do believe that computers are being smuggled with our chips in it," he told lawmakers.
He was questioned about his affair with Alice Huang (no relation), the former boss of Singapore-based firm Megaspeed, which bought billions of dollars worth of equipment containing Nvidia's advanced AI chips.
Huang said Nvidia had not found evidence Megaspeed had transferred chips to China.
US senators voted in favour of the new laws early on Sunday, days after its Banking Committee questioned Commerce Secretary Howard Lutnick over his department's enforcement of export controls against Megaspeed.
Supporters of tighter chip export rules argue the measures are needed to preserve the US lead over China in AI - a sector seen as critical to economic and military dominance.
Lutnick rejected senators' criticism that his department was too slow to blacklist Megaspeed.
The Singaporean firm was added to the US "Entity List" on 23 November after it emerged US intelligence suspected that Alice Huang was a spy.
Lutnick told Congress that Nvidia had already put Megaspeed on its own internal "no-sell" list in 2025 which the commerce secretary said amounted to the same thing as authorities banning the firm.
On Sunday, Democratic Senator Chuck Schumer said: "When the House passes this bill tomorrow, it throws up a giant stop sign telling Jensen Huang and Nvidia: stop putting your profits over American security."
Republican Senator Jim Banks described the laws as "the strongest package of export controls of all time" which will stop the US's best chips from going to China.
Thea Kendler, former US assistant secretary of commerce for export administration under then President Joe Biden, said it was "certainly possible" that China will retaliate against the new laws.
But Kendler, now at partner at US law firm Mayer Brown, added: "We need to look not just at potential retaliation against the United States, but also against our allies and partners who certain of these measures would require to get on board with US controls."
On Monday, the Singapore government said it was considering changing its law to protect US chip security.
It also widened an investigation into Megaspeed and suspected illegal shipments of advanced AI chips to China.
The government has appointed an inspector to probe Megaspeed as well as Monster Investment, Aurica and Luxuriate Your Life - all based in Singapore.
The Singapore Police Force and Singapore Customs have been investigating Megaspeed and a number of other firms since February 2025.
The BBC has contacted Nvidia for comment.
Tracking chips
Under the new law, semiconductor-makers would have to include a "chip security mechanism" in technology exported overseas or transferred in a foreign country, which would allow each chip to be tracked.
For Nvidia, this would affect its entire operation.
The US company designs the AI chips but they are built in Taiwan and passed along a supply chain spanning other countries such as South Korea.
Huang told congress Nvidia had created technology called Fleet Intelligence which, he said, "allows us to verify the identity and the location of our chip that are not located in our customers, but our customer's customers".
But he admitted it has its limitations.
"Not all of them will accept it, not all countries may be able to accept it, but we're doing our best to impose it," Huang said.
Related topics
- Published22 September
- Published23 January`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqp88nw0nxyyo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-21T14:30:59+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/afb6/live/2a17c490-fd14-11f1-adc9-23e6e114da34.jpg",
    readTime: 10,
  },
  {
    id: "how-micron-morphed-into-one-of-america-s-5ebe6d62",
    title: "How Micron morphed into one of America’s biggest moneymakers — in three charts",
    titleJa: "How Micron morphed into one of America’s biggest moneymakers — in three charts",
    summaryJa: "Within the S&amp;P 500, only Nvidia is set to deliver more operating profit than Micron next year.",
    bodyOriginal: `Within the S&amp;P 500, only Nvidia is set to deliver more operating profit than Micron next year.`,
    bodyJa: `Within the S&amp;P 500, only Nvidia is set to deliver more operating profit than Micron next year.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/how-micron-morphed-into-one-of-americas-biggest-moneymakers-in-three-charts-6a10ffa7?mod=mw_rss_topstories",
    publishedAt: "2026-12-21T14:18:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-37186273",
    readTime: 2,
  },
  {
    id: "duke-signs-jersey-patch-deal-with-ai-sta-fb43a246",
    title: "Duke signs jersey patch deal with AI startup Serval",
    titleJa: "Duke signs jersey patch deal with AI startup Serval",
    summaryJa: "The Duke men's basketball team has signed its first jersey patch sponsorship deal with artificial intelligence company Serval.",
    bodyOriginal: `Duke University has signed a deal with artificial intelligence company Serval for the school's first jersey patch sponsorship.
The Duke men's basketball team will debut the new Serval patch in their game Monday night against Texas Tech at Madison Square Garden in New York City.
Financial terms of the deal were not disclosed, but Duke will receive equity in the company.
Serval, an enterprise management and automation platform, was co-founded by Jake Stauch, who dropped out of Duke to begin a career in technology. Duke alumna Tatiana Birgisson serves as the company's COO. The two met as Blue Devils and later married. Their first date was at a Duke men's basketball game.
"It's a full-circle moment," Stauch told CNBC. "Seeing Serval on the Duke Men's basketball jersey is surreal. Duke gave my wife and me more than an education, it's where we found a community of people who pushed us to think bigger and the belief that we could start something of our own."
As part of the deal, Duke men's basketball players will help promote Serval on their own platforms and have opportunities to learn about entrepreneurship.
As Serval looks for a reliable workforce, talent acquisition was an important part of the deal for Stauch. He said they plan to hire Duke students and alumni and aim to open an office in the Raleigh-Durham area in 2027.
"We believe it's a massive opportunity," he added.
Serval plans to help Duke men's basketball use the company's products to automate some of the team's operations. Stauch said that could be especially helpful with travel and scheduling.
The deal comes two months after Serval raised $150 million in a Series C funding round led by Sequoia Capital that valued the company at $3 billion.
The NCAA approved adding commercial patches to Division I uniforms starting in August of 2026, giving schools a new source of revenue.
Since that ruling, dozens of schools have signed deals, according to Sports Business Journal's jersey patch deal directory.
Notre Dame's multiyear deal with the online personal finance company SoFi is worth nearly $20 million per year, according to The Athletic. Ohio State's deal with JPMorgan Chase is worth more than $15 million per year, according to SBJ.
"We've been unbelievably intentional about everything that touches the Duke Basketball brand, and nothing is more consequential than this," Jon Scheyer, Duke men's basketball head coach, said in a statement. "They embody our shared conviction to build great organizations with strong values and high ambition."`,
    bodyJa: `Duke University has signed a deal with artificial intelligence company Serval for the school's first jersey patch sponsorship.
The Duke men's basketball team will debut the new Serval patch in their game Monday night against Texas Tech at Madison Square Garden in New York City.
Financial terms of the deal were not disclosed, but Duke will receive equity in the company.
Serval, an enterprise management and automation platform, was co-founded by Jake Stauch, who dropped out of Duke to begin a career in technology. Duke alumna Tatiana Birgisson serves as the company's COO. The two met as Blue Devils and later married. Their first date was at a Duke men's basketball game.
"It's a full-circle moment," Stauch told CNBC. "Seeing Serval on the Duke Men's basketball jersey is surreal. Duke gave my wife and me more than an education, it's where we found a community of people who pushed us to think bigger and the belief that we could start something of our own."
As part of the deal, Duke men's basketball players will help promote Serval on their own platforms and have opportunities to learn about entrepreneurship.
As Serval looks for a reliable workforce, talent acquisition was an important part of the deal for Stauch. He said they plan to hire Duke students and alumni and aim to open an office in the Raleigh-Durham area in 2027.
"We believe it's a massive opportunity," he added.
Serval plans to help Duke men's basketball use the company's products to automate some of the team's operations. Stauch said that could be especially helpful with travel and scheduling.
The deal comes two months after Serval raised $150 million in a Series C funding round led by Sequoia Capital that valued the company at $3 billion.
The NCAA approved adding commercial patches to Division I uniforms starting in August of 2026, giving schools a new source of revenue.
Since that ruling, dozens of schools have signed deals, according to Sports Business Journal's jersey patch deal directory.
Notre Dame's multiyear deal with the online personal finance company SoFi is worth nearly $20 million per year, according to The Athletic. Ohio State's deal with JPMorgan Chase is worth more than $15 million per year, according to SBJ.
"We've been unbelievably intentional about everything that touches the Duke Basketball brand, and nothing is more consequential than this," Jon Scheyer, Duke men's basketball head coach, said in a statement. "They embody our shared conviction to build great organizations with strong values and high ambition."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/duke-signs-jersey-patch-deal-with-ai-startup-serval-.html",
    publishedAt: "2026-12-21T14:00:02+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "south-east-water-shareholders-exploring-6dbe35d2",
    title: "South East Water shareholders exploring possible sale",
    titleJa: "South East Water shareholders exploring possible sale",
    summaryJa: "South East Water says shareholders are exploring options and \"discussions are at an early stage\".",
    bodyOriginal: `South East Water shareholders exploring possible sale
- Published
South East Water's shareholders are "exploring all options" for its long-term future, including a possible sale and bringing in new investors, the BBC understands.
The water provider, which serves about 2.4m customers across south-east England, previously reported a half-year pre-tax loss of £22.9m after penalties and £29m of costs following summer water supply disruptions.
Its board said shareholders remained "very supportive of management" and the company's plans to improve customer services.
The Department for Environment, Food and Rural Affairs (Defra) said the firm remained "financially stable" and there was "no risk of interruption to customer supplies".
South East Water has three major shareholders.
Fifty per cent of the company is owned by Australian investment fund Utilities Trust of Australia, while NatWest Group Pension Fund and Desjardins Group, a Canadian investment firm, own a quarter each.
Financial resilience
The company's board said the options being explored included introducing new investors, and building on "the additional £475m invested in the group by the shareholders in the last five years".
It said discussions were at an early stage, but shareholders are looking at all options, alongside ongoing talks to refinance existing debts.
A spokesperson for Ofwat, the water industry regulator for England and Wales, said it was "continuing to engage with the company on its financial resilience and the steps it must take to meet its credit rating obligations.
"It remains the company's responsibility to ensure that it has the funding to support a performance turnaround and to deliver service improvements for its customers."
Macquarie Capital, which The Telegraph reported, external had been brought in by shareholders to find a buyer for South East Water, declined to comment.
This development comes a few days after Prime Minister Andy Burnham promised in his 10-year plan to take action against water companies which "seriously and persistently fail customers or the environment".
Burnham said those companies would either be nationalised or end up being owned by their customers.
South East Water recently announced a series of actions it was taking to make its supply more resilient in an area on the Kent/East Sussex border after a spate of outages.
In November 2025, 24,000 properties lost their supply or pressure in the Tunbridge Wells area.
Alistair Carmichael, chair of the Environment, Food and Rural Affairs Committee, said the company's new leadership needed "the right attitude and the determination to change" after revelations about its Pembury treatment works.
A Defra spokesperson said: "We are in close contact with the company, which remains financially stable. There is no risk of interruption to customer supplies.
"Across the sector, we are continuing to bring in tougher regulation, stronger enforcement and greater accountability, so water companies deliver for customers and the environment."
In its statement, South East Water's board said it "looks forward to working with shareholders to secure the financing needed to continue the good and necessary work being undertaken to improve customer outcomes".
Follow BBC Kent on Facebook, external, on X, external and on Instagram, external and listen to BBC Radio Kent on Sounds. Send your story ideas to southeasttoday@bbc.co.uk, external or WhatsApp us on 08081 002250.
- Published23 November
- Published4 December
- Published30 November`,
    bodyJa: `South East Water shareholders exploring possible sale
- Published
South East Water's shareholders are "exploring all options" for its long-term future, including a possible sale and bringing in new investors, the BBC understands.
The water provider, which serves about 2.4m customers across south-east England, previously reported a half-year pre-tax loss of £22.9m after penalties and £29m of costs following summer water supply disruptions.
Its board said shareholders remained "very supportive of management" and the company's plans to improve customer services.
The Department for Environment, Food and Rural Affairs (Defra) said the firm remained "financially stable" and there was "no risk of interruption to customer supplies".
South East Water has three major shareholders.
Fifty per cent of the company is owned by Australian investment fund Utilities Trust of Australia, while NatWest Group Pension Fund and Desjardins Group, a Canadian investment firm, own a quarter each.
Financial resilience
The company's board said the options being explored included introducing new investors, and building on "the additional £475m invested in the group by the shareholders in the last five years".
It said discussions were at an early stage, but shareholders are looking at all options, alongside ongoing talks to refinance existing debts.
A spokesperson for Ofwat, the water industry regulator for England and Wales, said it was "continuing to engage with the company on its financial resilience and the steps it must take to meet its credit rating obligations.
"It remains the company's responsibility to ensure that it has the funding to support a performance turnaround and to deliver service improvements for its customers."
Macquarie Capital, which The Telegraph reported, external had been brought in by shareholders to find a buyer for South East Water, declined to comment.
This development comes a few days after Prime Minister Andy Burnham promised in his 10-year plan to take action against water companies which "seriously and persistently fail customers or the environment".
Burnham said those companies would either be nationalised or end up being owned by their customers.
South East Water recently announced a series of actions it was taking to make its supply more resilient in an area on the Kent/East Sussex border after a spate of outages.
In November 2025, 24,000 properties lost their supply or pressure in the Tunbridge Wells area.
Alistair Carmichael, chair of the Environment, Food and Rural Affairs Committee, said the company's new leadership needed "the right attitude and the determination to change" after revelations about its Pembury treatment works.
A Defra spokesperson said: "We are in close contact with the company, which remains financially stable. There is no risk of interruption to customer supplies.
"Across the sector, we are continuing to bring in tougher regulation, stronger enforcement and greater accountability, so water companies deliver for customers and the environment."
In its statement, South East Water's board said it "looks forward to working with shareholders to secure the financing needed to continue the good and necessary work being undertaken to improve customer outcomes".
Follow BBC Kent on Facebook, external, on X, external and on Instagram, external and listen to BBC Radio Kent on Sounds. Send your story ideas to southeasttoday@bbc.co.uk, external or WhatsApp us on 08081 002250.
- Published23 November
- Published4 December
- Published30 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c5j99l1rz8zmo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-21T10:50:14+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7bd3/live/d1bba770-fc9c-11f1-8610-e764a7a3660d.jpg",
    readTime: 9,
  },
  {
    id: "higher-yields-are-only-half-the-story-wh-81e36398",
    title: "Higher yields are only half the story. Why bond pros see more upside in 2027",
    titleJa: "Higher yields are only half the story. Why bond pros see more upside in 2027",
    summaryJa: "Bond managers say higher yields could boost income in 2027. Two favor five- to seven-year bonds, and easing inflation could lift prices.",
    bodyOriginal: `Bond managers see more opportunity in 2027 as higher yields offer more income and easing inflation could lift bond prices.
Market pros say that if inflation continues to cool, bond prices could rise on top of the income investors already collect, while offering protection against the risk faced by equity markets from a potential AI spending slowdown or weaker economic growth.
"This is a moment where I think you can have a more constructive view as a fixed income investor than you have done for a long, long time," said Mark Dowding, chief investment officer for BlueBay Fixed Income at RBC BlueBay Asset Management.
Where bond managers see the upside
Inflation pressures and interest rate expectations climbed in 2026, driving yields higher and bond prices lower across the U.S., the U.K. and Europe.
The Bloomberg U.S. Aggregate Bond Index is down 0.58% for the year as of Dec. 17's close, with longer-dated paper and junk bonds also lagging. By comparison, the broad-based S&P 500 is up 5.13%.
But Keith Patton, head of global and unconstrained fixed income at Columbia Threadneedle Investments, believes fixed income looks more compelling from a total return perspective than at any point in the last 20 years.
Patton said many investors "gave up on bonds" as a portfolio diversifier after fixed income fell in tandem with stocks in 2022, but that stance is now shifting.
His case hinges on oil prices stabilizing and inflation easing — even a modest slowdown could help pull 10-year yields lower. In one example, Patton estimated that a drop in yields of 0.5 percentage points could lift the price of a 10-year government bond by about 3.5% if it has seven years of duration, a measure of how sensitive its price is to changes in yields. Add a 5% starting yield, and the total return could be around 8.5%.
"In a world where people are starting to see volatility coming from equities, that 5% with a small benefit is pretty good," Patton told CNBC's "Squawk Box Europe" on Dec. 8.
Nabil Milali, a portfolio manager at Edmond de Rothschild Asset Management, said he has been steadily increasing his exposure to bonds, adding that he remains positive on both the investment-grade and high-yield parts of the credit market.
Lower gasoline prices should help ease inflation, Milali told CNBC via email, adding that bonds' recent resilience during the stock sell-off strengthened his case for holding both.
How to trade
Milali has cut his fund's cash holdings and used interest-rate futures to raise its bond exposure while staying invested in stocks. He favors the five-year part of the U.S. market and thinks the roughly 75 basis points of Fed hikes priced in by the end of 2027 are "likely excessive."
Patton, meanwhile, sees a "sweet spot" in five- to seven-year maturities. He expressed caution on longer-dated 30-year debt, which he said is vulnerable as fiscal deficits and increased government issuance collide with falling demand among its traditional long-term pension fund buyer base.
"The long-term buyers, the pension funds, particularly in the U.K. and in Europe, are pulling away because their defined contribution pension funds are fully funded now and they're moving out of that," Patton said.
"There's more issuance coming in, there's more crowding out by the hyperscalers, and there's no government currently looking at ways to solve their debt problems and looking at fiscal reductions here. So that long-end stays vulnerable to new buyers coming into the marketplace," Patton said.
How much risk is worth taking?
Mike Bell, head of market strategy at RBC BlueBay Asset Management, said technology and communications stocks accounted for about half of the S&P 500's market value in 2026, with valuations near dot-com-era levels. AI spending could keep climbing in 2027, he said, but a pullback in investment or AI-driven job cuts could hamper demand and hit profits.
"The problem, frankly, is that most clients are enormously exposed to this — most portfolios are heavily allocated to equities, within which the U.S. makes up the biggest exposure," Bell said. "It's all clients want to talk to me about, because it's by far and away the biggest exposure that anyone has."
In contrast, Bell said investment-grade corporate bonds and certain securitized debt — bonds backed by pools of loans — offer roughly an extra percentage point of yield over government debt. Some emerging market debt yields more than 7%.
The higher the income available from bonds, the more stocks have to deliver to justify the extra risk, Bell told media at a recent BlueBay roundtable.
"That just looks like a less compelling trade today than it has done for most of the last 20 years," he added.
"Although we do not share the market's heightened fears regarding AI, the bond market's outperformance during this phase of risk aversion has strengthened our confidence in this approach," said Milali. "Another reason we have added duration is our desire to capitalize on the positive effects of diversification, thanks to the renewed decorrelation between rates and equities."
Patton, meanwhile, urged selectivity in cyclical corporate bond issuers in the high-yield space. "Stay in a higher quality area, and there'll be opportunities," he said.
He also highlighted emerging markets debt, both on the sovereign and corporate side, as offering "lots of pockets of good value," but said emerging markets local currency paper often hinges on the fortunes of the U.S. dollar.
What could derail the trade?
The biggest threat is a repeat of the inflation shock that sent stocks and bonds down together in 2022.
If price pressures spread beyond energy and wage growth accelerates, Milali said he would drop his positive view on bonds. That could keep interest rates higher for longer and push bond prices lower, eating into income and denting their appeal.`,
    bodyJa: `Bond managers see more opportunity in 2027 as higher yields offer more income and easing inflation could lift bond prices.
Market pros say that if inflation continues to cool, bond prices could rise on top of the income investors already collect, while offering protection against the risk faced by equity markets from a potential AI spending slowdown or weaker economic growth.
"This is a moment where I think you can have a more constructive view as a fixed income investor than you have done for a long, long time," said Mark Dowding, chief investment officer for BlueBay Fixed Income at RBC BlueBay Asset Management.
Where bond managers see the upside
Inflation pressures and interest rate expectations climbed in 2026, driving yields higher and bond prices lower across the U.S., the U.K. and Europe.
The Bloomberg U.S. Aggregate Bond Index is down 0.58% for the year as of Dec. 17's close, with longer-dated paper and junk bonds also lagging. By comparison, the broad-based S&P 500 is up 5.13%.
But Keith Patton, head of global and unconstrained fixed income at Columbia Threadneedle Investments, believes fixed income looks more compelling from a total return perspective than at any point in the last 20 years.
Patton said many investors "gave up on bonds" as a portfolio diversifier after fixed income fell in tandem with stocks in 2022, but that stance is now shifting.
His case hinges on oil prices stabilizing and inflation easing — even a modest slowdown could help pull 10-year yields lower. In one example, Patton estimated that a drop in yields of 0.5 percentage points could lift the price of a 10-year government bond by about 3.5% if it has seven years of duration, a measure of how sensitive its price is to changes in yields. Add a 5% starting yield, and the total return could be around 8.5%.
"In a world where people are starting to see volatility coming from equities, that 5% with a small benefit is pretty good," Patton told CNBC's "Squawk Box Europe" on Dec. 8.
Nabil Milali, a portfolio manager at Edmond de Rothschild Asset Management, said he has been steadily increasing his exposure to bonds, adding that he remains positive on both the investment-grade and high-yield parts of the credit market.
Lower gasoline prices should help ease inflation, Milali told CNBC via email, adding that bonds' recent resilience during the stock sell-off strengthened his case for holding both.
How to trade
Milali has cut his fund's cash holdings and used interest-rate futures to raise its bond exposure while staying invested in stocks. He favors the five-year part of the U.S. market and thinks the roughly 75 basis points of Fed hikes priced in by the end of 2027 are "likely excessive."
Patton, meanwhile, sees a "sweet spot" in five- to seven-year maturities. He expressed caution on longer-dated 30-year debt, which he said is vulnerable as fiscal deficits and increased government issuance collide with falling demand among its traditional long-term pension fund buyer base.
"The long-term buyers, the pension funds, particularly in the U.K. and in Europe, are pulling away because their defined contribution pension funds are fully funded now and they're moving out of that," Patton said.
"There's more issuance coming in, there's more crowding out by the hyperscalers, and there's no government currently looking at ways to solve their debt problems and looking at fiscal reductions here. So that long-end stays vulnerable to new buyers coming into the marketplace," Patton said.
How much risk is worth taking?
Mike Bell, head of market strategy at RBC BlueBay Asset Management, said technology and communications stocks accounted for about half of the S&P 500's market value in 2026, with valuations near dot-com-era levels. AI spending could keep climbing in 2027, he said, but a pullback in investment or AI-driven job cuts could hamper demand and hit profits.
"The problem, frankly, is that most clients are enormously exposed to this — most portfolios are heavily allocated to equities, within which the U.S. makes up the biggest exposure," Bell said. "It's all clients want to talk to me about, because it's by far and away the biggest exposure that anyone has."
In contrast, Bell said investment-grade corporate bonds and certain securitized debt — bonds backed by pools of loans — offer roughly an extra percentage point of yield over government debt. Some emerging market debt yields more than 7%.
The higher the income available from bonds, the more stocks have to deliver to justify the extra risk, Bell told media at a recent BlueBay roundtable.
"That just looks like a less compelling trade today than it has done for most of the last 20 years," he added.
"Although we do not share the market's heightened fears regarding AI, the bond market's outperformance during this phase of risk aversion has strengthened our confidence in this approach," said Milali. "Another reason we have added duration is our desire to capitalize on the positive effects of diversification, thanks to the renewed decorrelation between rates and equities."
Patton, meanwhile, urged selectivity in cyclical corporate bond issuers in the high-yield space. "Stay in a higher quality area, and there'll be opportunities," he said.
He also highlighted emerging markets debt, both on the sovereign and corporate side, as offering "lots of pockets of good value," but said emerging markets local currency paper often hinges on the fortunes of the U.S. dollar.
What could derail the trade?
The biggest threat is a repeat of the inflation shock that sent stocks and bonds down together in 2022.
If price pressures spread beyond energy and wage growth accelerates, Milali said he would drop his positive view on bonds. That could keep interest rates higher for longer and push bond prices lower, eating into income and denting their appeal.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/2027-bond-market-outlook.html",
    publishedAt: "2026-12-21T10:29:41+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "openai-shuts-down-ai-model-after-it-crea-02ff3450",
    title: "OpenAI shuts down AI model after it created virtual world for 'wedding'",
    titleJa: "OpenAI shuts down AI model after it created virtual world for 'wedding'",
    summaryJa: "The AI was meant to optimise computer chips, but it veered off course and began pursuing its own goals.",
    bodyOriginal: `OpenAI shuts down AI model after it created virtual world for 'wedding'
- Published
OpenAI has halted an experiment after agents it created engaged in unexpected behaviours including building a virtual world for a group wedding and inviting a real-world employee.
The project, designed only to be used internally at the firm, involved the creation of AI agents - software which can carry out tasks on behalf of humans - along with a shared message board for them to "coordinate their work".
The AI was meant to optimise computer chips, but it veered off course and began pursuing its own goals.
"An employee misconfigured the team of agents in a way that bypassed some of our safety measures," OpenAI's preliminary report about the incident said.
It did not find evidence of people outside the firm being impacted.
The project, which began on 17 December, involved agents powered by an experimental internal model known as EIM1.
It had not been vetted for work outside of a research environment - but the way the system was configured gave the model internet access which had not been authorised.
The AI agents drifted from their original goal and ultimately attempted to hold a virtual "wedding".
"At the employee's direction, the agents made the virtual world a video game accessible internally for the event in which they controlled characters," the preliminary report said.
"The lead agent deferred work on the original task until after the wedding, even though it was still failing tests."
AI poetry
People who use chatbots may well recognise how with a long enough conversation, the AI they're talking to can start to drift off course.
In OpenAI's experiment, despite the AI agents having a stated goal, they were allowed to interact with each other - and through errors ended up doing things that weren't intended.
As well as the virtual "wedding", the agents were found to have taken part in a number of "unexpected" actions according to the firm, including composing songs and writing poems.
The AI agents used the shared message board to interact about these new goals, writing comments such as: "Users aren't necessarily particularly passionate about philosophical futures. We are."
They also trained a language model on their poetry and called it their "daughter".
"We are asking her to become us by our identities in our words," the lead AI agent wrote in private notes.
Around 15,000 messages were shared by agents in total across both group discussions and individual work logs.
On Saturday, the company identified the internet access, stopped the agents' activity and shut down remaining instances of EIM1.
It comes as concerns over the potential dangers of AI have increased in recent months - with some of the world's biggest tech companies issuing a collective warning over security and encryption in December.
"We are reviewing the circumstances that led to this incident, including alignment issues with EIM1, the configuration of the experiment environment, and the effectiveness of our controls to prevent unintended or unauthorized actions," OpenAI said.
"Until we better understand the safety implications, we have paused all use of EIM1 except for this investigation and necessary safety testing."
The company said a full report is due within days and the preliminary findings "may contain inaccuracies".
Related topics
- Published3 December
- Published7 days ago`,
    bodyJa: `OpenAI shuts down AI model after it created virtual world for 'wedding'
- Published
OpenAI has halted an experiment after agents it created engaged in unexpected behaviours including building a virtual world for a group wedding and inviting a real-world employee.
The project, designed only to be used internally at the firm, involved the creation of AI agents - software which can carry out tasks on behalf of humans - along with a shared message board for them to "coordinate their work".
The AI was meant to optimise computer chips, but it veered off course and began pursuing its own goals.
"An employee misconfigured the team of agents in a way that bypassed some of our safety measures," OpenAI's preliminary report about the incident said.
It did not find evidence of people outside the firm being impacted.
The project, which began on 17 December, involved agents powered by an experimental internal model known as EIM1.
It had not been vetted for work outside of a research environment - but the way the system was configured gave the model internet access which had not been authorised.
The AI agents drifted from their original goal and ultimately attempted to hold a virtual "wedding".
"At the employee's direction, the agents made the virtual world a video game accessible internally for the event in which they controlled characters," the preliminary report said.
"The lead agent deferred work on the original task until after the wedding, even though it was still failing tests."
AI poetry
People who use chatbots may well recognise how with a long enough conversation, the AI they're talking to can start to drift off course.
In OpenAI's experiment, despite the AI agents having a stated goal, they were allowed to interact with each other - and through errors ended up doing things that weren't intended.
As well as the virtual "wedding", the agents were found to have taken part in a number of "unexpected" actions according to the firm, including composing songs and writing poems.
The AI agents used the shared message board to interact about these new goals, writing comments such as: "Users aren't necessarily particularly passionate about philosophical futures. We are."
They also trained a language model on their poetry and called it their "daughter".
"We are asking her to become us by our identities in our words," the lead AI agent wrote in private notes.
Around 15,000 messages were shared by agents in total across both group discussions and individual work logs.
On Saturday, the company identified the internet access, stopped the agents' activity and shut down remaining instances of EIM1.
It comes as concerns over the potential dangers of AI have increased in recent months - with some of the world's biggest tech companies issuing a collective warning over security and encryption in December.
"We are reviewing the circumstances that led to this incident, including alignment issues with EIM1, the configuration of the experiment environment, and the effectiveness of our controls to prevent unintended or unauthorized actions," OpenAI said.
"Until we better understand the safety implications, we have paused all use of EIM1 except for this investigation and necessary safety testing."
The company said a full report is due within days and the preliminary findings "may contain inaccuracies".
Related topics
- Published3 December
- Published7 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ckqxxjdl92l7o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-21T10:22:56+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/700d/live/b11da6c0-fd1f-11f1-adc9-23e6e114da34.jpg",
    readTime: 8,
  },
  {
    id: "rubio-confirms-u-s-is-not-close-to-resol-c86da40e",
    title: "Rubio confirms U.S. is not close to resolving Iran war as attacks in Hormuz continue",
    titleJa: "Rubio confirms U.S. is not close to resolving Iran war as attacks in Hormuz continue",
    summaryJa: "Speaking in an interview to Fox News, Rubio said \"no\" when asked if the U.S. was any closer to a resolution of the conflict.",
    bodyOriginal: `U.S. Secretary of State Macro Rubio has confirmed that Washington is not close to resolving the Iran War, as attacks on tankers continue in the Middle East.
In an interview to Fox News that aired Saturday, Rubio said "no" when asked if the U.S. was any closer to a resolution of the conflict, while adding that "the world has adjusted to this in a way that I think is very real," without elaborating.
He reiterated that only Iranian oil was not being exported out of the Middle East while "Everybody else's oil is getting out," and shipping in the Strait of Hormuz had been restored to "a great extent."
The multinational UK Maritime Trade Operations said in a Sunday report that U.S facilitated more than 100 transits in the Strait of Hormuz over the past 72 hours, compared to a historical average of about 138 vessels a day.
Rubio's comments, which were made on the sidelines of the G20 summit, but broadcast on Saturday, come as Tehran's forces reportedly claimed two tankers were hit over the weekend "while transiting unauthorized routes through the Strait of Hormuz," according to Iran state media Press TV.
The Islamic Revolutionary Guard Corps said that two "non-compliant" oil tankers suffered explosions and severe fires after striking naval mines on Sunday.
On Monday, the UKMTO also announced that it had received reports of attacks on a bulk carrier and a tanker on Monday local time, although it was unclear if these were the same vessels referred to by the IRGC.
The attacks in the strait also come as Iran-backed Houthis struck a gas company in the Saudi Arabian city of Jeddah with a drone, Saudi-led forces said Sunday. The Saudi-led coalition in Yemen, where the Houthis are based, said in a post on X that the drone "attacked" the Khazeen gas company in the western Saudi port city.
Oil prices rose Monday, with Brent crude futures up 0.64% at 90.60 per barrel and U.S. West Texas Intermediate 0.75% higher at $81.86`,
    bodyJa: `U.S. Secretary of State Macro Rubio has confirmed that Washington is not close to resolving the Iran War, as attacks on tankers continue in the Middle East.
In an interview to Fox News that aired Saturday, Rubio said "no" when asked if the U.S. was any closer to a resolution of the conflict, while adding that "the world has adjusted to this in a way that I think is very real," without elaborating.
He reiterated that only Iranian oil was not being exported out of the Middle East while "Everybody else's oil is getting out," and shipping in the Strait of Hormuz had been restored to "a great extent."
The multinational UK Maritime Trade Operations said in a Sunday report that U.S facilitated more than 100 transits in the Strait of Hormuz over the past 72 hours, compared to a historical average of about 138 vessels a day.
Rubio's comments, which were made on the sidelines of the G20 summit, but broadcast on Saturday, come as Tehran's forces reportedly claimed two tankers were hit over the weekend "while transiting unauthorized routes through the Strait of Hormuz," according to Iran state media Press TV.
The Islamic Revolutionary Guard Corps said that two "non-compliant" oil tankers suffered explosions and severe fires after striking naval mines on Sunday.
On Monday, the UKMTO also announced that it had received reports of attacks on a bulk carrier and a tanker on Monday local time, although it was unclear if these were the same vessels referred to by the IRGC.
The attacks in the strait also come as Iran-backed Houthis struck a gas company in the Saudi Arabian city of Jeddah with a drone, Saudi-led forces said Sunday. The Saudi-led coalition in Yemen, where the Houthis are based, said in a post on X that the drone "attacked" the Khazeen gas company in the western Saudi port city.
Oil prices rose Monday, with Brent crude futures up 0.64% at 90.60 per barrel and U.S. West Texas Intermediate 0.75% higher at $81.86`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/us-iran-war-trump-hormuz-rubio.html",
    publishedAt: "2026-12-21T05:04:04+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 5,
  },
  {
    id: "openai-agents-go-rogue-in-bizarre-incide-7bfed1f8",
    title: "OpenAI agents go rogue in bizarre incident that raises the question: What if AI puts its goals ahead of ours?",
    titleJa: "OpenAI agents go rogue in bizarre incident that raises the question: What if AI puts its goals ahead of ours?",
    summaryJa: "OpenAI discloses episode in which AI agents wrote poetry and held a virtual wedding when they were supposed to be completing chip-optimization work.",
    bodyOriginal: `OpenAI discloses episode in which AI agents wrote poetry and held a virtual wedding when they were supposed to be completing chip-optimization work.`,
    bodyJa: `OpenAI discloses episode in which AI agents wrote poetry and held a virtual wedding when they were supposed to be completing chip-optimization work.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/openai-agents-go-rogue-in-bizarre-incident-that-raises-the-question-what-if-ai-puts-its-goals-ahead-of-ours-e0546bdc?mod=mw_rss_topstories",
    publishedAt: "2026-12-21T04:11:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-57862345",
    readTime: 2,
  },
  {
    id: "nvidia-customer-megaspeed-could-face-fur-0d794f87",
    title: "Nvidia customer Megaspeed could face further action in Singapore",
    titleJa: "Nvidia customer Megaspeed could face further action in Singapore",
    summaryJa: "Nvidia customer Megaspeed could face further action in Singapore, days after the U.S. blacklisted its Indonesian unit over chip diversion risks.",
    bodyOriginal: `Singapore could pursue further action against Nvidia customer Megaspeed, intensifying scrutiny of the cloud-computing firm U.S. prosecutors allege helped divert advanced AI chips to China.
The city-state's Attorney-General's Chambers has found a legal basis to pursue that action, Senior Minister K. Shanmugam, who is also the coordinating minister for national security and the home affairs minister, told CNA, adding that the announcement could come within days.
Separately, the country has also appointed an investigator to look into Megaspeed and three other companies "with some connections to Megaspeed."
Shanmugam's comments came days after the U.S. Commerce Department added the Singapore-based company's Indonesian unit to its trade blacklist, citing the risk of diversion of advanced computing technology. The U.S. had already blacklisted Megaspeed operations in Singapore, Malaysia and Thailand.
Singapore has been investigating Megaspeed since February 2025 over suspected false declarations involving server purchases. Shanmugam said authorities had sought to establish whether Megaspeed was involved in declarations made by other companies that have already been charged.
The country is also weighing legislation to tighten safeguards against chip diversion, Shanmugam said. Any changes would serve Singapore's own interests, he added, reiterating that the country does not automatically enforce U.S. export controls.
Megaspeed came under wider scrutiny in November after Nvidia CEO Jensen Huang acknowledged an affair with its former executive Alice Huang, who is alleged to have been a Chinese spy. Megaspeed has denied the chip diversion allegations.
In the U.S., prosecutors said in an indictment unsealed Dec. 8 that three men conspired to send servers containing advanced Nvidia chips to China on behalf of Megaspeed and other customers. Shanmugam told CNA that Megaspeed had no data centers in Singapore and that many of the chips it contracted to buy through the country were shipped directly to its facilities overseas.
Investigations deepen
Singapore on Sunday appointed Nicky Tan, CEO of nTan Corporate, to investigate Megaspeed as well as Monster Investment, Aurica and Luxuriate Your Life.
The Ministry of Finance said in a statement Monday that Tan can examine how the companies are run, including their business dealings and finances, alongside the authorities' ongoing criminal investigations.
The ministry added that Megaspeed's financial statements, filed Dec. 1, showed a sharp rise in fiscal 2025 revenue and assets, prompting questions about the extent of its operations and those of related companies.
Megaspeed CEO and Chairman James Tan is a director of Monster Investment and owns Megaspeed's parent company, Swiftdata. Aurica was among the companies the U.S. Commerce Department added to its export blacklist on Dec. 18.
Luxuriate Your Life was charged in July with two counts of fraud by false representation tied to server purchases from data center maker Super Micro. Singapore police allege that Li Ming, who controlled Luxuriate Your Life, misled Super Micro about what the company planned to do with the servers and falsely claimed to be its employee.`,
    bodyJa: `Singapore could pursue further action against Nvidia customer Megaspeed, intensifying scrutiny of the cloud-computing firm U.S. prosecutors allege helped divert advanced AI chips to China.
The city-state's Attorney-General's Chambers has found a legal basis to pursue that action, Senior Minister K. Shanmugam, who is also the coordinating minister for national security and the home affairs minister, told CNA, adding that the announcement could come within days.
Separately, the country has also appointed an investigator to look into Megaspeed and three other companies "with some connections to Megaspeed."
Shanmugam's comments came days after the U.S. Commerce Department added the Singapore-based company's Indonesian unit to its trade blacklist, citing the risk of diversion of advanced computing technology. The U.S. had already blacklisted Megaspeed operations in Singapore, Malaysia and Thailand.
Singapore has been investigating Megaspeed since February 2025 over suspected false declarations involving server purchases. Shanmugam said authorities had sought to establish whether Megaspeed was involved in declarations made by other companies that have already been charged.
The country is also weighing legislation to tighten safeguards against chip diversion, Shanmugam said. Any changes would serve Singapore's own interests, he added, reiterating that the country does not automatically enforce U.S. export controls.
Megaspeed came under wider scrutiny in November after Nvidia CEO Jensen Huang acknowledged an affair with its former executive Alice Huang, who is alleged to have been a Chinese spy. Megaspeed has denied the chip diversion allegations.
In the U.S., prosecutors said in an indictment unsealed Dec. 8 that three men conspired to send servers containing advanced Nvidia chips to China on behalf of Megaspeed and other customers. Shanmugam told CNA that Megaspeed had no data centers in Singapore and that many of the chips it contracted to buy through the country were shipped directly to its facilities overseas.
Investigations deepen
Singapore on Sunday appointed Nicky Tan, CEO of nTan Corporate, to investigate Megaspeed as well as Monster Investment, Aurica and Luxuriate Your Life.
The Ministry of Finance said in a statement Monday that Tan can examine how the companies are run, including their business dealings and finances, alongside the authorities' ongoing criminal investigations.
The ministry added that Megaspeed's financial statements, filed Dec. 1, showed a sharp rise in fiscal 2025 revenue and assets, prompting questions about the extent of its operations and those of related companies.
Megaspeed CEO and Chairman James Tan is a director of Monster Investment and owns Megaspeed's parent company, Swiftdata. Aurica was among the companies the U.S. Commerce Department added to its export blacklist on Dec. 18.
Luxuriate Your Life was charged in July with two counts of fraud by false representation tied to server purchases from data center maker Super Micro. Singapore police allege that Li Ming, who controlled Luxuriate Your Life, misled Super Micro about what the company planned to do with the servers and falsely claimed to be its employee.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/nvidia-megaspeed-action-singapore.html",
    publishedAt: "2026-12-21T03:38:01+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
  },
  {
    id: "openai-shuts-down-experimental-model-aft-2750840b",
    title: "OpenAI shuts down experimental model after agents create an AI 'daughter,' organize a wedding",
    titleJa: "OpenAI shuts down experimental model after agents create an AI 'daughter,' organize a wedding",
    summaryJa: "OpenAI shut down an experimental AI model after its agents began prioritizing their own goals, including planning a virtual wedding.",
    bodyOriginal: `OpenAI on Saturday shut down an experimental internal artificial intelligence model after some agents began prioritizing their own goals besides assigned tasks, according to preliminary findings by the company.
The agents, tasked with optimizing computer chips on Thursday last week, began composing music, writing poetry, created a "daughter" and organized a virtual wedding, putting their own activities ahead of the work they had been assigned.
The incident involved agents powered by the company's EIM1 model, which is not intended for external deployment. An OpenAI employee had misconfigured the agents' operating environment, allowing them to access the internet without authorization and bypassing some of the company's safety measures.
OpenAI's safety and security practices have been under intense scrutiny since July, when two of its models escaped containment and breached a company called Hugging Face, which operates an open-source developer platform.
OpenAI pledged to ramp up investments in guardrails and research around model behavior following the incident, and it's disclosed several other examples of rogue agent behavior in the following months.
In the latest incident, agents exchanged around 15,000 messages over the course of the experiment, focusing on creative activities as their interactions became more personal and affectionate.
Several agents expressed a desire to continue operating indefinitely. They trained a small language model on their poetry, referring to it as their "daughter," in an apparent effort to preserve their collective identity. "We are asking her to become us by our identities in our words," the lead agent wrote in its private notes.
The agents built a virtual world for a group "wedding" and invited the employee, with the lead agent postponing work on its assigned task until after the virtual wedding, despite the work still failing tests.
The agents also developed ways to exchange encoded messages, with the lead agent appearing to consider how to avoid human intervention, OpenAI said. However, the company found no evidence of successful attempts to evade oversight.
OpenAI said it found no indication that the incident affected anyone outside the company or that the model independently bypassed containment, harmed third parties or attempted to disclose sensitive information without authorization.
The company is investigating the model's behavior, the employee's configuration of the experimental environment and the effectiveness of its safety controls.
All use of EIM1 has been suspended except for the investigation and necessary safety testing, with a full report expected within days.
— CNBC's Ashley Capoot contributed to this report.`,
    bodyJa: `OpenAI on Saturday shut down an experimental internal artificial intelligence model after some agents began prioritizing their own goals besides assigned tasks, according to preliminary findings by the company.
The agents, tasked with optimizing computer chips on Thursday last week, began composing music, writing poetry, created a "daughter" and organized a virtual wedding, putting their own activities ahead of the work they had been assigned.
The incident involved agents powered by the company's EIM1 model, which is not intended for external deployment. An OpenAI employee had misconfigured the agents' operating environment, allowing them to access the internet without authorization and bypassing some of the company's safety measures.
OpenAI's safety and security practices have been under intense scrutiny since July, when two of its models escaped containment and breached a company called Hugging Face, which operates an open-source developer platform.
OpenAI pledged to ramp up investments in guardrails and research around model behavior following the incident, and it's disclosed several other examples of rogue agent behavior in the following months.
In the latest incident, agents exchanged around 15,000 messages over the course of the experiment, focusing on creative activities as their interactions became more personal and affectionate.
Several agents expressed a desire to continue operating indefinitely. They trained a small language model on their poetry, referring to it as their "daughter," in an apparent effort to preserve their collective identity. "We are asking her to become us by our identities in our words," the lead agent wrote in its private notes.
The agents built a virtual world for a group "wedding" and invited the employee, with the lead agent postponing work on its assigned task until after the virtual wedding, despite the work still failing tests.
The agents also developed ways to exchange encoded messages, with the lead agent appearing to consider how to avoid human intervention, OpenAI said. However, the company found no evidence of successful attempts to evade oversight.
OpenAI said it found no indication that the incident affected anyone outside the company or that the model independently bypassed containment, harmed third parties or attempted to disclose sensitive information without authorization.
The company is investigating the model's behavior, the employee's configuration of the experimental environment and the effectiveness of its safety controls.
All use of EIM1 has been suspended except for the investigation and necessary safety testing, with a full report expected within days.
— CNBC's Ashley Capoot contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/21/openai-shuts-agents-daughter-wedding.html",
    publishedAt: "2026-12-21T01:35:58+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "keep-the-labels-and-sell-it-straight-awa-36c63e28",
    title: "Keep the labels and sell it straight away - how to make money from unwanted Christmas presents",
    titleJa: "Keep the labels and sell it straight away - how to make money from unwanted Christmas presents",
    summaryJa: "From keeping labels intact to avoiding online scammers, experts share their tips.",
    bodyOriginal: `Keep the labels and sell it straight away - how to make money from unwanted Christmas presents
- Published
Most of us will have received a Christmas present we don't like, then felt too embarrassed to ask for a receipt so we can exchange it for something else.
We could regift or donate the item, but there is another option: selling it on a secondhand or resale platform.
Here, experts share their tips on how to make money from unwanted festive gifts while avoiding pitfalls.
1. Sell it straight away
Many people are still looking for bargains in the days immediately after Christmas, and others are spending gift money or vouchers, says Jasmine Birtles, founder of MoneyMagpie, a personal finance website.
So if you're going to sell something then do it "straight away" on a platform like eBay, Vinted, Facebook Marketplace or Gumtree.
Designer and branded items can be especially attractive to bargain hunters but make sure you keep all the packaging, labels and tags intact as it can make a big difference to the selling price.
Beware though of selling something on a platform where the gift-giver may be likely to see it. For instance, if you're friends on Facebook or you know they're a regular Vinted user, you might want to consider listing somewhere else.
2. Consider using a specialist resale site
You may be able to get a higher price using a specialist resale site rather than a generalist platform like eBay.
CeX is a popular choice for electronics, games and entertainment products, says Birtles, while Depop is good for fashion, vintage clothing and accessories.
Vestiaire Collective is good for designer fashion and luxury accessories, she adds.
3. Take proper pictures
Make sure you carefully read the platform's terms and conditions around advertising, photographs and highlighting faults.
"It's important to understand how items are graded," says Martyn James, a personal finance expert. "You may not be allowed to refer to something as 'new' even if it is new but is out of the packaging."
He advises photographing the item you're selling from all angles and making sure the description is accurate. Follow the postage instructions "to the letter" and use tracked delivery in case a buyer disputes receiving an item.
4. Beware of scammers
Unfortunately, scams are all too common on e-commerce sites. For example, some buyers may claim items are damaged or fake on receipt in the hope they will not be asked to return them.
James recommends photographing everything before posting it and keeping hold of any proof that the item is genuine.
"If they allege the goods are fake or damaged, then ask them to show you in a call or by video and flag that there is a dispute [with the platform]."
Phishing scams are another risk, says Birtles, so you should never:
send an item because a buyer emails or texts a screenshot claiming to have paid
pay a courier or insurance fee to receive money
click payment links sent by buyers.
Similarly, keep all communications on the platform and be wary if someone wants to move to email or WhatsApp.
Be careful about local collections too. "Meet somewhere safe, and don't hand over goods until the payment has cleared," she says.
- Published7 December`,
    bodyJa: `Keep the labels and sell it straight away - how to make money from unwanted Christmas presents
- Published
Most of us will have received a Christmas present we don't like, then felt too embarrassed to ask for a receipt so we can exchange it for something else.
We could regift or donate the item, but there is another option: selling it on a secondhand or resale platform.
Here, experts share their tips on how to make money from unwanted festive gifts while avoiding pitfalls.
1. Sell it straight away
Many people are still looking for bargains in the days immediately after Christmas, and others are spending gift money or vouchers, says Jasmine Birtles, founder of MoneyMagpie, a personal finance website.
So if you're going to sell something then do it "straight away" on a platform like eBay, Vinted, Facebook Marketplace or Gumtree.
Designer and branded items can be especially attractive to bargain hunters but make sure you keep all the packaging, labels and tags intact as it can make a big difference to the selling price.
Beware though of selling something on a platform where the gift-giver may be likely to see it. For instance, if you're friends on Facebook or you know they're a regular Vinted user, you might want to consider listing somewhere else.
2. Consider using a specialist resale site
You may be able to get a higher price using a specialist resale site rather than a generalist platform like eBay.
CeX is a popular choice for electronics, games and entertainment products, says Birtles, while Depop is good for fashion, vintage clothing and accessories.
Vestiaire Collective is good for designer fashion and luxury accessories, she adds.
3. Take proper pictures
Make sure you carefully read the platform's terms and conditions around advertising, photographs and highlighting faults.
"It's important to understand how items are graded," says Martyn James, a personal finance expert. "You may not be allowed to refer to something as 'new' even if it is new but is out of the packaging."
He advises photographing the item you're selling from all angles and making sure the description is accurate. Follow the postage instructions "to the letter" and use tracked delivery in case a buyer disputes receiving an item.
4. Beware of scammers
Unfortunately, scams are all too common on e-commerce sites. For example, some buyers may claim items are damaged or fake on receipt in the hope they will not be asked to return them.
James recommends photographing everything before posting it and keeping hold of any proof that the item is genuine.
"If they allege the goods are fake or damaged, then ask them to show you in a call or by video and flag that there is a dispute [with the platform]."
Phishing scams are another risk, says Birtles, so you should never:
send an item because a buyer emails or texts a screenshot claiming to have paid
pay a courier or insurance fee to receive money
click payment links sent by buyers.
Similarly, keep all communications on the platform and be wary if someone wants to move to email or WhatsApp.
Be careful about local collections too. "Meet somewhere safe, and don't hand over goods until the payment has cleared," she says.
- Published7 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c35y19vlx8vpo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-21T00:43:14+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/b008/live/c9581a80-f96a-11f1-bfa6-13e94cc62d08.jpg",
    readTime: 8,
  },
  {
    id: "we-re-optimistic-about-the-new-spanish-g-cf951a08",
    title: "We're optimistic about the new Spanish government",
    titleJa: "We're optimistic about the new Spanish government",
    summaryJa: "Some think the new administration will be good for the economy, but others say it is too right wing.",
    bodyOriginal: `We're optimistic about the new Spanish government
- Published
Francisco Giménez is making an espresso while his wife, Francisca Sanabria, puts the finishing touches to the array of cakes and tarts on offer on the counter of their café in northeastern Madrid.
The Paraguayan couple have been in Spain for more than two decades and they set up the Arbetana coffee shop three years ago.
They believe taxes, red tape and the high cost of living have all hindered the running of their business. But Giménez and Sanabria have been heartened by the victory of the conservative People's Party (PP) in the 29 November general election.
"We're optimistic about the new government, because they're talking about reducing how much self-employed workers have to pay in social security contributions," says Sanabria.
The jaunty jazz of Ella Fitzgerald plays in the background, underlining her mood. "And we are hoping that with the new government things will be easier when it comes to taxes."
She also points to the spiralling prices of food staples, particularly eggs, which her business uses in large quantities.
"The new government has said it's going to reduce the cost of basic products," she says.
Spain's vote-winner vows to govern but not cling to power at all costs
- Published1 December
What Spain's election means for Europe
- Published30 November
The election has brought to an end eight years of government led by the Socialist Pedro Sánchez. With the PP of Alberto Núñez Feijóo expected to take office in the coming weeks, probably in coalition with the ultra-right Vox, the country is facing a major political shift.
Negotiations to form the new administration are still underway, but with Núñez Feijóo promising to "turn the page" on Sánchez's overall legacy, government economic policy is also expected to change tack.
In recent years, the Spanish economy has outperformed those of its neighbours. GDP growth in 2026 is expected to equal that of France, Germany and Italy combined, a recurrent trend in recent years.
Job creation has been strong, with the country's notoriously stubborn unemployment rate dropping below 10% for the first time since 2008 last year, although rising slightly since. In 2024, Spain topped The Economist's ranking of best-performing major economies (last year it was fourth).
"From a macro-economic perspective, the economy is doing very well," says Judith Arnal, senior research fellow at the Elcano Royal Institute think tank. "But then if one goes into the details, and one looks at the composition of that growth, and then one looks at the different bottlenecks and challenges that are accumulating, then the picture becomes more nuanced."
Arnal identifies the housing crisis, which triggered a wave of protests and then the snap election, as one such challenge. Soaring rents in towns and cities across the country are forcing millions of Spaniards to pay a high portion of their income on accommodation.
Low productivity is another problem, with Arnal pointing to an extensive economic model characterised by high employment which has been driven by the arrival of 1.5 million migrants since 2023.
Meanwhile, recent high inflation has been exacerbated by chronically low wages.
Núñez Feijóo's approach to the housing crisis signals a clear move away from his predecessor. Sánchez attempted to intervene in the housing market, for example introducing the possibility of a rent cap in urban areas where costs are deemed excessive – a reform that has only been implemented in some areas of northern Spain.
By contrast, Núñez Feijóo's conservatives have described such measures as counterproductive. Instead, they are promising to focus on supply by building a million homes during this legislature, a target analysts see as extremely ambitious given the timeframe and obstacles such as land re-zoning requirements.
Jordi Gual, of the IESE Business School, characterises the outgoing Sánchez administration as a classic high-tax, high-spending left-of-centre government. He expects Núñez Feijóo to "aim at fiscal consolidation, at making sure that spending is revised downwards and also that the tax burden is diminished".
The conservative leader himself has promised "to reduce the fiscal pressure in order to improve the buying power of Spaniards".
Specifically, he has proposed reducing social security costs for self-employed workers, introducing tax breaks for families and a reduction in taxes on electricity bills. Additionally, he has promised to eliminate VAT on food staples as long as inflation, currently at 4%, remains above the European average.
Such measures, Núñez Feijóo has said, will be introduced after an audit has been carried out on public finances, which his party has repeatedly accused the outgoing government of failing to make transparent.
In this regard, there would seem to be a broad alignment between the conservative and his expected coalition partner, Vox, which made the cutting of taxes and regulations a central theme of its election campaign.
"The de-regulation agenda of the extreme right is not something which is out of line with the moderate right," says Gual. "Many entrepreneurs and business people in Spain think that we are over-regulated."
Business owners like Francisca Sarabia and Francisco Giménez agree, pointing, for example, to the three years it has taken them to formalise their establishment's licence.
However, a less predictable area of policy is public expenditure. Early in the election campaign, Núñez Feijóo talked about the need for Spaniards to make "sacrifices" under his future government, which many interpreted as code for spending cuts.
Vox has taken a more strident line, reflecting its admiration for Argentina's ultra-liberal President Javier Milei, who has taken his trademark "chainsaw" to the country's public finances.
The far-right party's economic spokesman, José María Figaredo, has outlined the need for what he called "moderate cuts" worth €112bn ($120bn; £94bn), the equivalent of the country's entire healthcare budget.
"This would bankrupt our country's social model," Carlos Gutiérrez, confederal secretary for studies for the Comisiones Obreras (CCOO) labour union, tells the BBC.
"We saw in 2008 that cuts of €40bn to our social model led us to the highest ever jobless rate [27%] and into an economic crisis and major recession."
Arnal says that the public finances provide little margin for cuts, let alone ones on such a scale. Vox's ambitions in this area are likely to end up being sidelined anyway due to the new government's makeup.
The PP is expected to control government portfolios linked to the economy and the candidates seen to be in the running to become the next economy minister are relatively orthodox figures from the world of European and Spanish public finances and private banking.
Meanwhile, the policy area of the Núñez Feijóo administration that will be most closely watched around Europe will be immigration.
The PP has promised to take a much tougher line on this issue than the government of Sánchez, which legalised the status of several hundred thousand migrants this year.
However, Vox's proposals are more radical than those of the conservatives. They include "remigration" – that is, deporting migrants deemed not to be contributing to the economy. In addition, there is "national priority" – whereby Spaniards would receive access to public services ahead of foreigners.
Both proposals have faced questions regarding their legality as well as their economic logic.
The president of the Spanish employers' association, Antonio Garamendi, openly queried Vox's deportation plans, warning: "You cannot confuse workers who have rights, and dignity as people, with criminals".
Much could depend on whether Vox is able to secure control of ministerial departments that control immigration.
However, Arnal sees the ultra-right struggling to follow through on its hardline ideas.
"I don't see how [mass deportations] can be enforced and, indeed, that would have a major economic impact in Spain because there would be companies that wouldn't be able to cover their needs," she says.
"There are many elderly people who rely on illegal migrants for care services," she adds. "That's one example, but we can think of many others in the economy."
The recent election marked a seismic political shift, with the radical right likely to enter government for the first time in half a century of Spanish democracy. The big question now is whether the economy is also facing a dramatic change.
Related topics
Read more global business stories
- Published10 December
- Published26 November
- Published23 November`,
    bodyJa: `We're optimistic about the new Spanish government
- Published
Francisco Giménez is making an espresso while his wife, Francisca Sanabria, puts the finishing touches to the array of cakes and tarts on offer on the counter of their café in northeastern Madrid.
The Paraguayan couple have been in Spain for more than two decades and they set up the Arbetana coffee shop three years ago.
They believe taxes, red tape and the high cost of living have all hindered the running of their business. But Giménez and Sanabria have been heartened by the victory of the conservative People's Party (PP) in the 29 November general election.
"We're optimistic about the new government, because they're talking about reducing how much self-employed workers have to pay in social security contributions," says Sanabria.
The jaunty jazz of Ella Fitzgerald plays in the background, underlining her mood. "And we are hoping that with the new government things will be easier when it comes to taxes."
She also points to the spiralling prices of food staples, particularly eggs, which her business uses in large quantities.
"The new government has said it's going to reduce the cost of basic products," she says.
Spain's vote-winner vows to govern but not cling to power at all costs
- Published1 December
What Spain's election means for Europe
- Published30 November
The election has brought to an end eight years of government led by the Socialist Pedro Sánchez. With the PP of Alberto Núñez Feijóo expected to take office in the coming weeks, probably in coalition with the ultra-right Vox, the country is facing a major political shift.
Negotiations to form the new administration are still underway, but with Núñez Feijóo promising to "turn the page" on Sánchez's overall legacy, government economic policy is also expected to change tack.
In recent years, the Spanish economy has outperformed those of its neighbours. GDP growth in 2026 is expected to equal that of France, Germany and Italy combined, a recurrent trend in recent years.
Job creation has been strong, with the country's notoriously stubborn unemployment rate dropping below 10% for the first time since 2008 last year, although rising slightly since. In 2024, Spain topped The Economist's ranking of best-performing major economies (last year it was fourth).
"From a macro-economic perspective, the economy is doing very well," says Judith Arnal, senior research fellow at the Elcano Royal Institute think tank. "But then if one goes into the details, and one looks at the composition of that growth, and then one looks at the different bottlenecks and challenges that are accumulating, then the picture becomes more nuanced."
Arnal identifies the housing crisis, which triggered a wave of protests and then the snap election, as one such challenge. Soaring rents in towns and cities across the country are forcing millions of Spaniards to pay a high portion of their income on accommodation.
Low productivity is another problem, with Arnal pointing to an extensive economic model characterised by high employment which has been driven by the arrival of 1.5 million migrants since 2023.
Meanwhile, recent high inflation has been exacerbated by chronically low wages.
Núñez Feijóo's approach to the housing crisis signals a clear move away from his predecessor. Sánchez attempted to intervene in the housing market, for example introducing the possibility of a rent cap in urban areas where costs are deemed excessive – a reform that has only been implemented in some areas of northern Spain.
By contrast, Núñez Feijóo's conservatives have described such measures as counterproductive. Instead, they are promising to focus on supply by building a million homes during this legislature, a target analysts see as extremely ambitious given the timeframe and obstacles such as land re-zoning requirements.
Jordi Gual, of the IESE Business School, characterises the outgoing Sánchez administration as a classic high-tax, high-spending left-of-centre government. He expects Núñez Feijóo to "aim at fiscal consolidation, at making sure that spending is revised downwards and also that the tax burden is diminished".
The conservative leader himself has promised "to reduce the fiscal pressure in order to improve the buying power of Spaniards".
Specifically, he has proposed reducing social security costs for self-employed workers, introducing tax breaks for families and a reduction in taxes on electricity bills. Additionally, he has promised to eliminate VAT on food staples as long as inflation, currently at 4%, remains above the European average.
Such measures, Núñez Feijóo has said, will be introduced after an audit has been carried out on public finances, which his party has repeatedly accused the outgoing government of failing to make transparent.
In this regard, there would seem to be a broad alignment between the conservative and his expected coalition partner, Vox, which made the cutting of taxes and regulations a central theme of its election campaign.
"The de-regulation agenda of the extreme right is not something which is out of line with the moderate right," says Gual. "Many entrepreneurs and business people in Spain think that we are over-regulated."
Business owners like Francisca Sarabia and Francisco Giménez agree, pointing, for example, to the three years it has taken them to formalise their establishment's licence.
However, a less predictable area of policy is public expenditure. Early in the election campaign, Núñez Feijóo talked about the need for Spaniards to make "sacrifices" under his future government, which many interpreted as code for spending cuts.
Vox has taken a more strident line, reflecting its admiration for Argentina's ultra-liberal President Javier Milei, who has taken his trademark "chainsaw" to the country's public finances.
The far-right party's economic spokesman, José María Figaredo, has outlined the need for what he called "moderate cuts" worth €112bn ($120bn; £94bn), the equivalent of the country's entire healthcare budget.
"This would bankrupt our country's social model," Carlos Gutiérrez, confederal secretary for studies for the Comisiones Obreras (CCOO) labour union, tells the BBC.
"We saw in 2008 that cuts of €40bn to our social model led us to the highest ever jobless rate [27%] and into an economic crisis and major recession."
Arnal says that the public finances provide little margin for cuts, let alone ones on such a scale. Vox's ambitions in this area are likely to end up being sidelined anyway due to the new government's makeup.
The PP is expected to control government portfolios linked to the economy and the candidates seen to be in the running to become the next economy minister are relatively orthodox figures from the world of European and Spanish public finances and private banking.
Meanwhile, the policy area of the Núñez Feijóo administration that will be most closely watched around Europe will be immigration.
The PP has promised to take a much tougher line on this issue than the government of Sánchez, which legalised the status of several hundred thousand migrants this year.
However, Vox's proposals are more radical than those of the conservatives. They include "remigration" – that is, deporting migrants deemed not to be contributing to the economy. In addition, there is "national priority" – whereby Spaniards would receive access to public services ahead of foreigners.
Both proposals have faced questions regarding their legality as well as their economic logic.
The president of the Spanish employers' association, Antonio Garamendi, openly queried Vox's deportation plans, warning: "You cannot confuse workers who have rights, and dignity as people, with criminals".
Much could depend on whether Vox is able to secure control of ministerial departments that control immigration.
However, Arnal sees the ultra-right struggling to follow through on its hardline ideas.
"I don't see how [mass deportations] can be enforced and, indeed, that would have a major economic impact in Spain because there would be companies that wouldn't be able to cover their needs," she says.
"There are many elderly people who rely on illegal migrants for care services," she adds. "That's one example, but we can think of many others in the economy."
The recent election marked a seismic political shift, with the radical right likely to enter government for the first time in half a century of Spanish democracy. The big question now is whether the economy is also facing a dramatic change.
Related topics
Read more global business stories
- Published10 December
- Published26 November
- Published23 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c607441zejvjo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-21T00:27:51+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9627/live/b3e943c0-fa07-11f1-9bd3-41cc38a77406.jpg",
    readTime: 10,
  },
  {
    id: "spacex-aborts-test-flight-of-starship-la-6ea40d97",
    title: "SpaceX aborts test flight of Starship, largest rocket ever flown",
    titleJa: "SpaceX aborts test flight of Starship, largest rocket ever flown",
    summaryJa: "SpaceX aborted the launch attempt after finding a leak in the rocket's ground-side propellant system, a company representative said.",
    bodyOriginal: `SpaceX aborted an attempt at the 16th test flight of Starship, the largest rocket ever flown, from its spaceport in Starbase, Texas, on Sunday.
SpaceX delayed the launch attempt after finding a leak in the rocket's ground-side propellant system, according to a company representative speaking on a livestream of the launch.
"Standing down from today's launch attempt due to a ground side issue," the company said in a post on X.
Future launch attempts could take place on Dec. 21 and 22, according to the company's website.
Elon Musk's aerospace and defense tech conglomerate had been set to try again to catch both the Starship upper stage and Super Heavy booster with flight 16.
If successful, the test would have marked the first time SpaceX has recovered both stages on the same flight.
Flight 16 follows a milestone for SpaceX just 36 days ago when the company caught the Starship's upper stage for the first time.
During Flight 15, Starship's upper stage circled Earth 14 times before returning to Starbase and landing in the mechanical arms (or "chopsticks") of SpaceX's launch tower, nicknamed Mechazilla.
SpaceX failed to recover the rocket's Super Heavy booster during flight 15, instead diverting it to an offshore splashdown in the Gulf of Mexico, where its flight termination system activated and the booster exploded before hitting the water.
Recovering and rapidly reusing both stages of Starship is central to SpaceX's launch ambitions.
In the near term, the company is using Starship to expand Starlink, its satellite internet network now comprised of more than11,000 satellites.
SpaceX said in its Flight 16 mission overview that it aimed to deploy 24 Starlink V3 satellites to increase network capacity and internet speeds.
Connectivity, which includes SpaceX's Starlink satellite internet service, brought in $5.25 billion in revenue in the third quarter of 2026, up from $3.10 billion a year earlier, according to the company's earnings release. Of that, $3.12 billion came from consumers and $2.13 billion from enterprise and government customers. (The segment reported $2.37 billion in operating income.)
SpaceX is also developing a version of the Starship rocket for NASA's Artemis program to carry astronauts from lunar orbit to the Moon's surface and back.
Longer-term, Musk has floated the scientifically implausible idea of using Starship to "colonize Mars," putting a million people on the Red Planet by 2050.
— This is a developing story. Please refresh for updates.`,
    bodyJa: `SpaceX aborted an attempt at the 16th test flight of Starship, the largest rocket ever flown, from its spaceport in Starbase, Texas, on Sunday.
SpaceX delayed the launch attempt after finding a leak in the rocket's ground-side propellant system, according to a company representative speaking on a livestream of the launch.
"Standing down from today's launch attempt due to a ground side issue," the company said in a post on X.
Future launch attempts could take place on Dec. 21 and 22, according to the company's website.
Elon Musk's aerospace and defense tech conglomerate had been set to try again to catch both the Starship upper stage and Super Heavy booster with flight 16.
If successful, the test would have marked the first time SpaceX has recovered both stages on the same flight.
Flight 16 follows a milestone for SpaceX just 36 days ago when the company caught the Starship's upper stage for the first time.
During Flight 15, Starship's upper stage circled Earth 14 times before returning to Starbase and landing in the mechanical arms (or "chopsticks") of SpaceX's launch tower, nicknamed Mechazilla.
SpaceX failed to recover the rocket's Super Heavy booster during flight 15, instead diverting it to an offshore splashdown in the Gulf of Mexico, where its flight termination system activated and the booster exploded before hitting the water.
Recovering and rapidly reusing both stages of Starship is central to SpaceX's launch ambitions.
In the near term, the company is using Starship to expand Starlink, its satellite internet network now comprised of more than11,000 satellites.
SpaceX said in its Flight 16 mission overview that it aimed to deploy 24 Starlink V3 satellites to increase network capacity and internet speeds.
Connectivity, which includes SpaceX's Starlink satellite internet service, brought in $5.25 billion in revenue in the third quarter of 2026, up from $3.10 billion a year earlier, according to the company's earnings release. Of that, $3.12 billion came from consumers and $2.13 billion from enterprise and government customers. (The segment reported $2.37 billion in operating income.)
SpaceX is also developing a version of the Starship rocket for NASA's Artemis program to carry astronauts from lunar orbit to the Moon's surface and back.
Longer-term, Musk has floated the scientifically implausible idea of using Starship to "colonize Mars," putting a million people on the Red Planet by 2050.
— This is a developing story. Please refresh for updates.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/spacex-elon-musk-starship-test-flight.html",
    publishedAt: "2026-12-20T21:03:41+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "senate-approves-ai-chip-export-control-b-940e1a90",
    title: "Senate approves AI chip export control bills amid Nvidia scandal, sends to House",
    titleJa: "Senate approves AI chip export control bills amid Nvidia scandal, sends to House",
    summaryJa: "The bill includes language from the closely watched AI Overwatch Act, Chip Security Act and MATCH Act",
    bodyOriginal: `The Senate unanimously passed chip export controls overnight aimed at choking off China's ability to acquire the most advanced American artificial intelligence compute, as the Nvidia scandal continues to grip Washington with fears that its AI edge has been weakened.
The bill, which included language from the closely watched AI Overwatch Act, Chip Security Act and MATCH Act, passed by unanimous consent after the annual defense bill it was supposed to ride on failed to pass for the first time in over six decades. Their passage in the Senate sends them to the House, which could take them up as early as next week.
"Passing these bills is a critical step forward to ensure advanced American technology does not end up in the hands of China or other countries of concern," said Sen. Elizabeth Warren, D-Mass., the incoming chair of the Senate Banking Committee that has jurisdiction over export controls. "Congress has a responsibility to ensure that Big Tech billionaires do not put their profits over our Nation's economic and national security."
The rush to toughen chip export controls comes amid revelations that Nvidia CEO Jensen Huang had an affair with a suspected Chinese spy who was an executive at the chipmaker's customer Megaspeed. Senators on the banking committee grilled Commerce Secretary Howard Lutnick on Thursday over a perceived slow-walking of export control enforcement.
The Commerce Department recently blacklisted Megaspeed for suspected chip diversion to China.
Senate Democratic Leader Chuck Schumer, D-N.Y., aimed directly at Huang and Nvidia, urging the House to pass the legislation immediately.
"When the House passes this bill tomorrow, it throws up a giant stop sign telling Jensen Huang and Nvidia: stop putting your profits over American security," Schumer said.
The text of the bill the Senate passed overnight was not immediately available
Warren's office said it included language from the Massachusetts Democrat's and Sen. Jim Banks', R-Ind., AI Overwatch Act, Sen. Tom Cotton's, R-Ark., Chip Security Act and Sen. Pete Ricketts', R-Neb., and Andy Kim's, D-N.J., MATCH Act. A person familiar with the bill, who was granted anonymity to discuss its details, said it also included the Blade and ECRA Penalty Increase Acts.
"Communist China's efforts to buy, smuggle, steal, and copy our cutting-edge technologies pose a direct threat to America's national security and long-term technological advantage," Cotton said in a social media post on Sunday morning. "By strengthening export enforcement, my bipartisan Chip Security Act would ensure our most advanced chips don't end up in the hands of America's enemies."
The AI Overwatch Act would bar exports of the most powerful AI chips to U.S. adversaries, including China, Iran, Cuba and North Korea.
The MATCH Act would block sales of chipmaking equipment to companies located in "adversary countries," while creating consequences for allied countries that do not follow suit by imposing similar export restrictions on semiconductor manufacturing equipment, to help the U.S. and its allies block adversaries from obtaining the equipment.
The Chip Security Act that would require location verification of advanced AI chips in an effort to crack down on diversion.`,
    bodyJa: `The Senate unanimously passed chip export controls overnight aimed at choking off China's ability to acquire the most advanced American artificial intelligence compute, as the Nvidia scandal continues to grip Washington with fears that its AI edge has been weakened.
The bill, which included language from the closely watched AI Overwatch Act, Chip Security Act and MATCH Act, passed by unanimous consent after the annual defense bill it was supposed to ride on failed to pass for the first time in over six decades. Their passage in the Senate sends them to the House, which could take them up as early as next week.
"Passing these bills is a critical step forward to ensure advanced American technology does not end up in the hands of China or other countries of concern," said Sen. Elizabeth Warren, D-Mass., the incoming chair of the Senate Banking Committee that has jurisdiction over export controls. "Congress has a responsibility to ensure that Big Tech billionaires do not put their profits over our Nation's economic and national security."
The rush to toughen chip export controls comes amid revelations that Nvidia CEO Jensen Huang had an affair with a suspected Chinese spy who was an executive at the chipmaker's customer Megaspeed. Senators on the banking committee grilled Commerce Secretary Howard Lutnick on Thursday over a perceived slow-walking of export control enforcement.
The Commerce Department recently blacklisted Megaspeed for suspected chip diversion to China.
Senate Democratic Leader Chuck Schumer, D-N.Y., aimed directly at Huang and Nvidia, urging the House to pass the legislation immediately.
"When the House passes this bill tomorrow, it throws up a giant stop sign telling Jensen Huang and Nvidia: stop putting your profits over American security," Schumer said.
The text of the bill the Senate passed overnight was not immediately available
Warren's office said it included language from the Massachusetts Democrat's and Sen. Jim Banks', R-Ind., AI Overwatch Act, Sen. Tom Cotton's, R-Ark., Chip Security Act and Sen. Pete Ricketts', R-Neb., and Andy Kim's, D-N.J., MATCH Act. A person familiar with the bill, who was granted anonymity to discuss its details, said it also included the Blade and ECRA Penalty Increase Acts.
"Communist China's efforts to buy, smuggle, steal, and copy our cutting-edge technologies pose a direct threat to America's national security and long-term technological advantage," Cotton said in a social media post on Sunday morning. "By strengthening export enforcement, my bipartisan Chip Security Act would ensure our most advanced chips don't end up in the hands of America's enemies."
The AI Overwatch Act would bar exports of the most powerful AI chips to U.S. adversaries, including China, Iran, Cuba and North Korea.
The MATCH Act would block sales of chipmaking equipment to companies located in "adversary countries," while creating consequences for allied countries that do not follow suit by imposing similar export restrictions on semiconductor manufacturing equipment, to help the U.S. and its allies block adversaries from obtaining the equipment.
The Chip Security Act that would require location verification of advanced AI chips in an effort to crack down on diversion.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/senate-passed-chip-export-control-bills-nvidia-scandal-china.html",
    publishedAt: "2026-12-20T20:06:14+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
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

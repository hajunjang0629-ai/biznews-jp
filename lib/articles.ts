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
    id: "should-i-retire-to-become-a-babysitting-9cadc461",
    title: "‘Should I retire to become a babysitting grandma?’ was our most popular retirement question this year",
    titleJa: "‘Should I retire to become a babysitting grandma?’ was our most popular retirement question this year",
    summaryJa: "One woman’s daughter asked her to leave her job to take on a caregiving role for a future grandchild.",
    bodyOriginal: `One woman’s daughter asked her to leave her job to take on a caregiving role for a future grandchild.`,
    bodyJa: `One woman’s daughter asked her to leave her job to take on a caregiving role for a future grandchild.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/should-i-retire-to-become-a-babysitting-grandma-was-our-most-popular-retirement-question-this-year-40f5587e?mod=mw_rss_topstories",
    publishedAt: "2026-12-28T15:58:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-41093362",
    readTime: 2,
  },
  {
    id: "trump-says-cuba-posed-direct-threat-to-o-cf44bb44",
    title: "Trump says Cuba posed ‘direct threat to our homeland’ after U.S. attacks island",
    titleJa: "Trump says Cuba posed ‘direct threat to our homeland’ after U.S. attacks island",
    summaryJa: "Trump called the strike on Cuba a \"complete success,\" but suggested that further U.S. military action was still on the table.",
    bodyOriginal: `President Donald Trump and his top officials said Monday that the Cuban regime posed a threat to the U.S. that necessitated a preemptive strike on the island's missile and drone program overnight.
"This was not some remote or theoretical danger thousands of miles away. It was a direct threat to our homeland," Trump said at a press conference at his Florida residence Mar-a-Lago less than eight hours after announcing what he called a "precision strike" on Cuba.
But Trump also said the U.S. did not have evidence that Havana was planning an imminent attack.
"Did we find a statement somewhere along the line [saying] 'they will be attacking'? No," Trump said.
He insisted, however, that Cuba's "accumulation" of sophisticated weaponry showed that the island would have taken action eventually.
"We had a very strong indication that, based upon fact, that something would have happened at some point," he said. "It's not going to happen anymore."
The attack drastically escalates the Trump administration's aggressive stance against Cuba's communist government, which had steadily ratcheted up over the past year.
It was conducted without congressional authorization, and top lawmakers including incoming Senate Majority Leader Chuck Schumer, D-N.Y., said that Congress received no notice beforehand. Trump claimed at Monday's press conference, "We told Congress."
Trump in a series of Truth Social posts starting at 2:05 a.m. ET said a naval shipyard in Havana was "destroyed," and shared photos purporting to show Cuban military vessels. The posts did not include evidence that Cuba was planning to use the facility for any action against the U.S.
At Mar-a-Lago, Trump touted the strike as a "complete success in every facet," and expressed a desire for the attack to give way to diplomatic talks that would lead Cuba to "be free for its people."
But he said that the window for such talks would not stay open for long, and strongly suggested that further U.S. military action was still on the table.
"All options are always on the table to protect and defend American people, and we're willing to talk to them for a short period of time. But then we're going to act," Trump said.
"If they don't come up with the right answers, we're not finished," he later added.
Trump was accompanied at the presser by officials including Secretary of State Marco Rubio, Defense Secretary Pete Hegseth, Chairman of the Joint Chiefs of Staff Dan Caine and Director of National Intelligence Jay Clayton. Vice President JD Vance was not seen.
This is breaking news. Please refresh for updates.`,
    bodyJa: `President Donald Trump and his top officials said Monday that the Cuban regime posed a threat to the U.S. that necessitated a preemptive strike on the island's missile and drone program overnight.
"This was not some remote or theoretical danger thousands of miles away. It was a direct threat to our homeland," Trump said at a press conference at his Florida residence Mar-a-Lago less than eight hours after announcing what he called a "precision strike" on Cuba.
But Trump also said the U.S. did not have evidence that Havana was planning an imminent attack.
"Did we find a statement somewhere along the line [saying] 'they will be attacking'? No," Trump said.
He insisted, however, that Cuba's "accumulation" of sophisticated weaponry showed that the island would have taken action eventually.
"We had a very strong indication that, based upon fact, that something would have happened at some point," he said. "It's not going to happen anymore."
The attack drastically escalates the Trump administration's aggressive stance against Cuba's communist government, which had steadily ratcheted up over the past year.
It was conducted without congressional authorization, and top lawmakers including incoming Senate Majority Leader Chuck Schumer, D-N.Y., said that Congress received no notice beforehand. Trump claimed at Monday's press conference, "We told Congress."
Trump in a series of Truth Social posts starting at 2:05 a.m. ET said a naval shipyard in Havana was "destroyed," and shared photos purporting to show Cuban military vessels. The posts did not include evidence that Cuba was planning to use the facility for any action against the U.S.
At Mar-a-Lago, Trump touted the strike as a "complete success in every facet," and expressed a desire for the attack to give way to diplomatic talks that would lead Cuba to "be free for its people."
But he said that the window for such talks would not stay open for long, and strongly suggested that further U.S. military action was still on the table.
"All options are always on the table to protect and defend American people, and we're willing to talk to them for a short period of time. But then we're going to act," Trump said.
"If they don't come up with the right answers, we're not finished," he later added.
Trump was accompanied at the presser by officials including Secretary of State Marco Rubio, Defense Secretary Pete Hegseth, Chairman of the Joint Chiefs of Staff Dan Caine and Director of National Intelligence Jay Clayton. Vice President JD Vance was not seen.
This is breaking news. Please refresh for updates.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/trump-cuba-strikes-press-conference.html",
    publishedAt: "2026-12-28T15:54:58+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "markets-face-two-new-threats-as-a-wild-y-b5cb25cf",
    title: "Markets face two new threats as a wild year draws to a close",
    titleJa: "Markets face two new threats as a wild year draws to a close",
    summaryJa: "New export controls on chips and a U.S. strike against Cuba rattled investors on Monday.",
    bodyOriginal: `New export controls on chips and a U.S. strike against Cuba rattled investors on Monday.`,
    bodyJa: `New export controls on chips and a U.S. strike against Cuba rattled investors on Monday.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/markets-face-two-new-threats-as-a-wild-year-draws-to-a-close-6f5c72ff?mod=mw_rss_topstories",
    publishedAt: "2026-12-28T15:39:00+00:00",
    category: "貿易",
    imageUrl: "https://images.mktw.net/im-49702016",
    readTime: 2,
  },
  {
    id: "this-retirement-tax-move-spiked-25-over-4dae8dc6",
    title: "This retirement tax move spiked 25% over the past year — but millions still risk missing the Dec. 31 deadline",
    titleJa: "This retirement tax move spiked 25% over the past year — but millions still risk missing the Dec. 31 deadline",
    summaryJa: "You’re not too late yet, but it’s time to get those RMDs done and make charitable donations",
    bodyOriginal: `You’re not too late yet, but it’s time to get those RMDs done and make charitable donations`,
    bodyJa: `You’re not too late yet, but it’s time to get those RMDs done and make charitable donations`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/2-tax-moves-that-millions-of-retirees-still-need-to-make-before-the-dec-31-deadline-c30ed1da?mod=mw_rss_topstories",
    publishedAt: "2026-12-28T15:23:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-49207471",
    readTime: 2,
  },
  {
    id: "faa-bars-u-s-commercial-flights-from-cub-d1861220",
    title: "FAA bars U.S. commercial flights from Cuba airspace after attack",
    titleJa: "FAA bars U.S. commercial flights from Cuba airspace after attack",
    summaryJa: "American Airlines operates more flights between the U.S. and Cuba than any U.S. airline.",
    bodyOriginal: `The Federal Aviation Administration closed Cuban airspace to commercial flights Monday after the U.S. said it launched a "precision strike" there, targeting its drone and missile program. The FAA said the restriction applies to U.S. airlines and operators.
The ban is in effect due to "safety-of-flight risks associated with ongoing military activity," the FAA's notice to pilots said. The FAA said Canadian airlines should avoid the area as well.
American Airlines, which has the most service of any carrier between the U.S. and Cuba, said it canceled 24 flights between the two countries on Monday. American encouraged travelers flying to and from the Caribbean and Latin America to check their flight's status before going to the airport.
"American is closely monitoring the Cuban airspace closure issued by the FAA and making schedule adjustments as necessary with the safety and security of our customers and team members top of mind," American said in a statement. "We are doing all we can to minimize the impact of this airspace closure on our customers, including working quickly to reroute flights in the air at the time of the closure."
The airline said flights in the air at the time were rerouted around the closed airspace.
American waived fees for travelers to change their trips not only to and from Cuba but to Tulum, Mexico, and Ocho Rios in Jamaica.
There were 941 flights scheduled in and out of Cuba this month, 329 of them operated by American, according to aviation-data firm Cirium.
Delta Air Lines has one flight between Miami and Havana and the carrier said Monday it had canceled it and rerouted others.
Airlines have scaled back Cuba service recently as fuel shortages curtailed operations.
Airspace closures could mean longer routes for carriers and higher fuel costs, though "airspace closure remains the broader risk in the event Cuba retaliates," Raymond James airline analyst Savanthi Syth said in a note Monday.
Miami International Airport, where American's U.S.-Miami flights depart from, said in a statement that other flights, aside from those to the island, were experiencing delays due to FAA airspace restrictions over Cuba, resulting in baggage delivery delays and longer waits for travelers rebooking flights.
It encouraged travelers to check with their airlines on status updates and said it was opening a space to accommodate stranded passengers.`,
    bodyJa: `The Federal Aviation Administration closed Cuban airspace to commercial flights Monday after the U.S. said it launched a "precision strike" there, targeting its drone and missile program. The FAA said the restriction applies to U.S. airlines and operators.
The ban is in effect due to "safety-of-flight risks associated with ongoing military activity," the FAA's notice to pilots said. The FAA said Canadian airlines should avoid the area as well.
American Airlines, which has the most service of any carrier between the U.S. and Cuba, said it canceled 24 flights between the two countries on Monday. American encouraged travelers flying to and from the Caribbean and Latin America to check their flight's status before going to the airport.
"American is closely monitoring the Cuban airspace closure issued by the FAA and making schedule adjustments as necessary with the safety and security of our customers and team members top of mind," American said in a statement. "We are doing all we can to minimize the impact of this airspace closure on our customers, including working quickly to reroute flights in the air at the time of the closure."
The airline said flights in the air at the time were rerouted around the closed airspace.
American waived fees for travelers to change their trips not only to and from Cuba but to Tulum, Mexico, and Ocho Rios in Jamaica.
There were 941 flights scheduled in and out of Cuba this month, 329 of them operated by American, according to aviation-data firm Cirium.
Delta Air Lines has one flight between Miami and Havana and the carrier said Monday it had canceled it and rerouted others.
Airlines have scaled back Cuba service recently as fuel shortages curtailed operations.
Airspace closures could mean longer routes for carriers and higher fuel costs, though "airspace closure remains the broader risk in the event Cuba retaliates," Raymond James airline analyst Savanthi Syth said in a note Monday.
Miami International Airport, where American's U.S.-Miami flights depart from, said in a statement that other flights, aside from those to the island, were experiencing delays due to FAA airspace restrictions over Cuba, resulting in baggage delivery delays and longer waits for travelers rebooking flights.
It encouraged travelers to check with their airlines on status updates and said it was opening a space to accommodate stranded passengers.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/cuba-flights-halted-after-us-attack.html",
    publishedAt: "2026-12-28T15:08:28+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "from-ai-bets-to-oil-shocks-turbulent-202-74b5defc",
    title: "From AI bets to oil shocks: turbulent 2026 in six charts",
    titleJa: "From AI bets to oil shocks: turbulent 2026 in six charts",
    summaryJa: "A record-breaking stock rally, tumultuous AI trade, oil disruptions and a reversal in monetary policy shaped a year that tested investor risk appetite in 2026.",
    bodyOriginal: `Wall Street spent much of 2026 testing the limits of its conviction in artificial intelligence.
Stocks climbed to record highs only to later slide into a correction, as Nvidia, the poster child of the AI boom, found itself in a leadership crisis in the back half of the year. The year also saw some of Nvidia's chipmaking peers more than double in value. Signs of investors' risk appetite were also evident in the IPO market, with SpaceX setting a record for an initial offering in June, before being surpassed by Anthropic's public debut in November.
The upheaval extended beyond technology stocks. The Iran war that began in late February disrupted vital routes for global energy supplies, the Federal Reserve reversed course on interest rates in September and bitcoin's appeal as an alternative to gold came under pressure.
Here are six charts that defined 2026 on Wall Street.
1. S&P 500: A record rally met reality
The S&P 500 endured a turbulent 2026 as investors navigated tariff uncertainty, the Iran war, rising interest rates and shifting enthusiasm for all things artificial intelligence. The benchmark rallied more than 20% from its March lows to a record closing high of 7,818.93 on Oct. 6.
But the rally gave way to a correction in November before stocks staged another comeback heading into year-end.
2. Wall Street fell in and out of love with AI
In 2026, investors weighed the tech sector's growth potential against concerns over soaring spending and valuations.
Together, Amazon, Meta, Alphabet, Microsoft and Oracle were expected to invest a combined $800 billion in capital expenditures in 2026 and $1.2 trillion in 2027, according to consensus estimates compiled by Goldman Sachs.
Oracle projected capital spending of more than $90 billion for fiscal 2027 while taking on heavy debt to fund its data center buildout. Its shares fell more than 38% for the year through Dec. 24. Data center operator CoreWeave tumbled more than 20% amid scrutiny of its rising debt load and capital spending.
Yet investors didn't entirely abandon the AI trade.
Anthropic's record-breaking November debut at a roughly $1.5 trillion valuationm, and chipmakers Advanced Micro Devices and Micron Technology more than doubled in value during the year.
Meanwhile, Nvidia faced additional pressure in November amid uncertainty surrounding CEO Jensen Huang's future.
3. Nvidia: AI darling lost its shine
The chipmaker's troubles intensified in November, when the stock plunged 26% — its worst month in 2026 and leaving Nvidia down 24% for the year through Dec. 24.
4. Oil: War redrew global oil routes
Shipping traffic through the Strait of Hormuz plunged nearly 96% between the start of the Iran war and Dec. 20, based on a CNBC analysis, disrupting a critical artery for global energy supplies. Oil producers turned to alternative export routes, including Saudi Arabia's Red Sea port of Yanbu.
The disruption sent crude prices higher, rattled financial markets and reignited inflation concerns. U.S. gasoline prices jumped to $3.98 by late March from $2.98 a gallon in late February.
By Christmas Eve, prices had eased to $3.35, still 50 cents higher than a year earlier, according to AAA.
5. Fed reverses course
The Federal Reserve shifted back to tighter monetary policy in 2026 as inflation remained stubbornly above its 2% target. After Chairman Kevin Warsh took over as chair in May, the Fed in September delivered its first rate hike since 2023, followed by another in December, lifting its benchmark overnight lending rate to a range of 4.00% to 4.25%.
AI also emerged as a new focus for monetary policy under Warsh, with the Fed launching a productivity and jobs task force to examine the technology's economic impact. For investors, a key question heading into 2027 is whether AI-driven productivity gains can support stronger growth without fueling inflation, potentially easing pressure on interest rates and supporting equity valuations.
6. Bitcoin put to the test
Bitcoin plunged more than 45% from Jan. 2 through Dec. 24, nearly three times the decline in gold futures.
The gap widened in December as concerns over encryption security rattled cryptocurrency markets and bitcoin tumbled below $50,000, triggering a bearish technical signal known as a "death cross."
"Broader AI-related decryption concerns could support demand for physical gold if public confidence in financial assets is affected," Citigroup analysts wrote in December.`,
    bodyJa: `Wall Street spent much of 2026 testing the limits of its conviction in artificial intelligence.
Stocks climbed to record highs only to later slide into a correction, as Nvidia, the poster child of the AI boom, found itself in a leadership crisis in the back half of the year. The year also saw some of Nvidia's chipmaking peers more than double in value. Signs of investors' risk appetite were also evident in the IPO market, with SpaceX setting a record for an initial offering in June, before being surpassed by Anthropic's public debut in November.
The upheaval extended beyond technology stocks. The Iran war that began in late February disrupted vital routes for global energy supplies, the Federal Reserve reversed course on interest rates in September and bitcoin's appeal as an alternative to gold came under pressure.
Here are six charts that defined 2026 on Wall Street.
1. S&P 500: A record rally met reality
The S&P 500 endured a turbulent 2026 as investors navigated tariff uncertainty, the Iran war, rising interest rates and shifting enthusiasm for all things artificial intelligence. The benchmark rallied more than 20% from its March lows to a record closing high of 7,818.93 on Oct. 6.
But the rally gave way to a correction in November before stocks staged another comeback heading into year-end.
2. Wall Street fell in and out of love with AI
In 2026, investors weighed the tech sector's growth potential against concerns over soaring spending and valuations.
Together, Amazon, Meta, Alphabet, Microsoft and Oracle were expected to invest a combined $800 billion in capital expenditures in 2026 and $1.2 trillion in 2027, according to consensus estimates compiled by Goldman Sachs.
Oracle projected capital spending of more than $90 billion for fiscal 2027 while taking on heavy debt to fund its data center buildout. Its shares fell more than 38% for the year through Dec. 24. Data center operator CoreWeave tumbled more than 20% amid scrutiny of its rising debt load and capital spending.
Yet investors didn't entirely abandon the AI trade.
Anthropic's record-breaking November debut at a roughly $1.5 trillion valuationm, and chipmakers Advanced Micro Devices and Micron Technology more than doubled in value during the year.
Meanwhile, Nvidia faced additional pressure in November amid uncertainty surrounding CEO Jensen Huang's future.
3. Nvidia: AI darling lost its shine
The chipmaker's troubles intensified in November, when the stock plunged 26% — its worst month in 2026 and leaving Nvidia down 24% for the year through Dec. 24.
4. Oil: War redrew global oil routes
Shipping traffic through the Strait of Hormuz plunged nearly 96% between the start of the Iran war and Dec. 20, based on a CNBC analysis, disrupting a critical artery for global energy supplies. Oil producers turned to alternative export routes, including Saudi Arabia's Red Sea port of Yanbu.
The disruption sent crude prices higher, rattled financial markets and reignited inflation concerns. U.S. gasoline prices jumped to $3.98 by late March from $2.98 a gallon in late February.
By Christmas Eve, prices had eased to $3.35, still 50 cents higher than a year earlier, according to AAA.
5. Fed reverses course
The Federal Reserve shifted back to tighter monetary policy in 2026 as inflation remained stubbornly above its 2% target. After Chairman Kevin Warsh took over as chair in May, the Fed in September delivered its first rate hike since 2023, followed by another in December, lifting its benchmark overnight lending rate to a range of 4.00% to 4.25%.
AI also emerged as a new focus for monetary policy under Warsh, with the Fed launching a productivity and jobs task force to examine the technology's economic impact. For investors, a key question heading into 2027 is whether AI-driven productivity gains can support stronger growth without fueling inflation, potentially easing pressure on interest rates and supporting equity valuations.
6. Bitcoin put to the test
Bitcoin plunged more than 45% from Jan. 2 through Dec. 24, nearly three times the decline in gold futures.
The gap widened in December as concerns over encryption security rattled cryptocurrency markets and bitcoin tumbled below $50,000, triggering a bearish technical signal known as a "death cross."
"Broader AI-related decryption concerns could support demand for physical gold if public confidence in financial assets is affected," Citigroup analysts wrote in December.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/2026-markets-in-six-charts-sp-500-nvidia-oil-and-the-fed.html",
    publishedAt: "2026-12-28T13:29:58+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "trump-could-hike-tariffs-on-canadian-veh-2e3acae3",
    title: "Trump could hike tariffs on Canadian vehicles and auto parts to 50% on Jan. 1",
    titleJa: "Trump could hike tariffs on Canadian vehicles and auto parts to 50% on Jan. 1",
    summaryJa: "President Donald Trump announced the Jan. 1 deadline in a Truth Social post in August amid a lack of progress in trade talks between the countries.",
    bodyOriginal: `DETROIT — Tariffs on automotive parts and vehicles imported from Canada to the U.S. could double to 50% on Friday, though their implementation remains up in the air.
President Donald Trump announced the Jan. 1 deadline in a Truth Social post in August amid a lack of progress in trade talks between the countries. However, few substantial updates have been announced since then and Trump has yet to issue an order implementing the tariffs.
U.S. Ambassador to Canada Pete Hoekstra earlier this month said the tariff increase could be delayed depending on how the talks progress.
But Hoekstra also cautioned the threat should be taken "very, very seriously."
"We're hoping that we will have a deal or enough progress made that says we're going to extend this deadline for a short period of time," Hoekstra said Dec. 17, according to The Associated Press.
Hoekstra followed those comments with a video he posted on social media Dec. 21 that broadly discussed the talks this year. He did not address the potential tariff increase in the video.
"America will keep putting American workers and American security first. We expect Canada to do the exact same thing for its people, and will continue to work with a Canada ready to build, invest and defend. That's a partnership worth getting right," Hoekstra said in the roughly one-minute video.
Trump implemented 25% tariffs through Section 232 proclamations on vehicles imported from Canada in April 2025, followed by 25% levies on auto parts in May of that year. Those are still in effect despite a Supreme Court decision that overturned much of the president's tariff agenda.
Automakers and suppliers in North America have been monitoring the talks for updates, as vehicle parts can pass across U.S. and Canadian borders several times before being installed in a vehicle.
Honda Motor, which was the second-largest vehicle producer last year behind Toyota Motor in Canada, has been the most vocal company about potential industry impacts.
"That really would be catastrophic for the entire industry," Jennifer Thomas, senior vice president of corporate affairs at American Honda, said during an October conference in Detroit.
Thomas said, ideally, the countries would also include Mexico in the arrangement and reach a trilateral deal, like the United States-Mexico-Canada Agreement, or USMCA. Trade associations representing every major player in the U.S. automotive industry have been advocating for that more comprehensive accord and against arrangements between two countries.
David Christ, vice president and general manager of the Toyota division in North America, told media earlier this month that a North American trade deal and tariffs remain top of mind for the company.
"That is a concern going forward because the tariff for Canada is 25%. That's a huge issue for us, and obviously it's something we talk a lot about," he said. "We're hoping that we get some further discussion around USMCA to hopefully bring that percentage down."
Toyota and Honda produced roughly 1.23 million vehicles combined last year in Canada, representing 76.5% of the country's vehicle production, according to the Global Automakers of Canada trade group.`,
    bodyJa: `DETROIT — Tariffs on automotive parts and vehicles imported from Canada to the U.S. could double to 50% on Friday, though their implementation remains up in the air.
President Donald Trump announced the Jan. 1 deadline in a Truth Social post in August amid a lack of progress in trade talks between the countries. However, few substantial updates have been announced since then and Trump has yet to issue an order implementing the tariffs.
U.S. Ambassador to Canada Pete Hoekstra earlier this month said the tariff increase could be delayed depending on how the talks progress.
But Hoekstra also cautioned the threat should be taken "very, very seriously."
"We're hoping that we will have a deal or enough progress made that says we're going to extend this deadline for a short period of time," Hoekstra said Dec. 17, according to The Associated Press.
Hoekstra followed those comments with a video he posted on social media Dec. 21 that broadly discussed the talks this year. He did not address the potential tariff increase in the video.
"America will keep putting American workers and American security first. We expect Canada to do the exact same thing for its people, and will continue to work with a Canada ready to build, invest and defend. That's a partnership worth getting right," Hoekstra said in the roughly one-minute video.
Trump implemented 25% tariffs through Section 232 proclamations on vehicles imported from Canada in April 2025, followed by 25% levies on auto parts in May of that year. Those are still in effect despite a Supreme Court decision that overturned much of the president's tariff agenda.
Automakers and suppliers in North America have been monitoring the talks for updates, as vehicle parts can pass across U.S. and Canadian borders several times before being installed in a vehicle.
Honda Motor, which was the second-largest vehicle producer last year behind Toyota Motor in Canada, has been the most vocal company about potential industry impacts.
"That really would be catastrophic for the entire industry," Jennifer Thomas, senior vice president of corporate affairs at American Honda, said during an October conference in Detroit.
Thomas said, ideally, the countries would also include Mexico in the arrangement and reach a trilateral deal, like the United States-Mexico-Canada Agreement, or USMCA. Trade associations representing every major player in the U.S. automotive industry have been advocating for that more comprehensive accord and against arrangements between two countries.
David Christ, vice president and general manager of the Toyota division in North America, told media earlier this month that a North American trade deal and tariffs remain top of mind for the company.
"That is a concern going forward because the tariff for Canada is 25%. That's a huge issue for us, and obviously it's something we talk a lot about," he said. "We're hoping that we get some further discussion around USMCA to hopefully bring that percentage down."
Toyota and Honda produced roughly 1.23 million vehicles combined last year in Canada, representing 76.5% of the country's vehicle production, according to the Global Automakers of Canada trade group.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/trump-canada-auto-tariffs-jan-1.html",
    publishedAt: "2026-12-28T13:00:41+00:00",
    category: "自動車",
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    readTime: 8,
  },
  {
    id: "i-m-not-a-size-10-your-rights-to-return-ad98f60f",
    title: "'I'm not a size 10!' - Your rights to return Christmas presents",
    titleJa: "'I'm not a size 10!' - Your rights to return Christmas presents",
    summaryJa: "Consumers have various rights for returns, exchanges or refunds - but shops often go the extra mile at this time of year.",
    bodyOriginal: `'I'm not a size 10!' - Your rights to return Christmas presents
- Published
If you opened a Christmas present only to find it didn't fit, was faulty or you just didn't like it then things might have been a little awkward, but you do have some protections when things go wrong.
Your rights usually depend on how and where it was bought, and many retailers are more flexible than they need to be as they know goodwill can bring customer loyalty.
If something is damaged or faulty, then returns and exchanges should be fairly easy, but if something is not to your taste or you get clothes that don't fit then there are fewer rights.
Here are five things to know before you have that tricky conversation with a friend or relative about the gift they bought you.
1. The buyer is the customer, not the recipient
Technically, the customer with any rights is the person who bought the gift, not the one who received it.
Many shops are flexible, and lots give gift receipts, but in some cases you might need to chat to the person who gave you the present.
2. Faulty goods can go back
A shop or online retailer must take back something that is faulty, not as described, or fit for its purpose.
By law, you can get a full refund within 30 days of it being bought. After that, you are entitled to a repair or replacement. Some shops will still offer a refund, even when they don't have to.
Importantly, the burden is on the retailer, not the manufacturer, so you shouldn't get fobbed off and told to contact someone else.
3. There are fewer rights for bad taste
If you don't like something, or it doesn't fit, and the present was bought from a shop then you have no automatic right to a refund or exchange. That said, many retailers will be flexible at this time of year.
If the item was bought online, then there is a 14-day window from when the item arrives with the buyer (not from Christmas Day), when it can be returned for a refund without giving any reason. Some retailers extend this into January.
There are exemptions though. For instance, personalised items or perishable goods such as flowers are not eligible for a refund.
4. You don't need a receipt
Technically you don't need a receipt to get a refund. However, having one does help.
Otherwise a shop might ask for proof of purchase, such as a bank statement or an order form - and that means a quiet conversation with the person who bought it.
5. A credit card is a back-up option
If there is a problem that isn't sorted by the retailer, then the buyer can make a written complaint. If the retailer is signed up to an ombudsman service, then you can go on to get a resolution there.
Otherwise, if the buyer used a credit card, and they are generous enough to have bought a gift for more than £100, then they can make a claim via their credit card provider.
If all else fails, then re-gifting or donating it to charity might be the best move.
Related topics
- Published9 December
- Published8 December`,
    bodyJa: `'I'm not a size 10!' - Your rights to return Christmas presents
- Published
If you opened a Christmas present only to find it didn't fit, was faulty or you just didn't like it then things might have been a little awkward, but you do have some protections when things go wrong.
Your rights usually depend on how and where it was bought, and many retailers are more flexible than they need to be as they know goodwill can bring customer loyalty.
If something is damaged or faulty, then returns and exchanges should be fairly easy, but if something is not to your taste or you get clothes that don't fit then there are fewer rights.
Here are five things to know before you have that tricky conversation with a friend or relative about the gift they bought you.
1. The buyer is the customer, not the recipient
Technically, the customer with any rights is the person who bought the gift, not the one who received it.
Many shops are flexible, and lots give gift receipts, but in some cases you might need to chat to the person who gave you the present.
2. Faulty goods can go back
A shop or online retailer must take back something that is faulty, not as described, or fit for its purpose.
By law, you can get a full refund within 30 days of it being bought. After that, you are entitled to a repair or replacement. Some shops will still offer a refund, even when they don't have to.
Importantly, the burden is on the retailer, not the manufacturer, so you shouldn't get fobbed off and told to contact someone else.
3. There are fewer rights for bad taste
If you don't like something, or it doesn't fit, and the present was bought from a shop then you have no automatic right to a refund or exchange. That said, many retailers will be flexible at this time of year.
If the item was bought online, then there is a 14-day window from when the item arrives with the buyer (not from Christmas Day), when it can be returned for a refund without giving any reason. Some retailers extend this into January.
There are exemptions though. For instance, personalised items or perishable goods such as flowers are not eligible for a refund.
4. You don't need a receipt
Technically you don't need a receipt to get a refund. However, having one does help.
Otherwise a shop might ask for proof of purchase, such as a bank statement or an order form - and that means a quiet conversation with the person who bought it.
5. A credit card is a back-up option
If there is a problem that isn't sorted by the retailer, then the buyer can make a written complaint. If the retailer is signed up to an ombudsman service, then you can go on to get a resolution there.
Otherwise, if the buyer used a credit card, and they are generous enough to have bought a gift for more than £100, then they can make a claim via their credit card provider.
If all else fails, then re-gifting or donating it to charity might be the best move.
Related topics
- Published9 December
- Published8 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cj5y1z6kzzxro?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-28T09:25:52+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/3a3c/live/01c56390-f48f-11f1-95e4-7551c3b45a6e.jpg",
    readTime: 7,
  },
  {
    id: "trump-says-he-will-not-sign-bill-that-pu-9e6c0f3e",
    title: "Trump says he will not sign bill that puts tight limits on AI chip exports",
    titleJa: "Trump says he will not sign bill that puts tight limits on AI chip exports",
    summaryJa: "Donald Trump said the bill would damage the US relationship with China, but that he would still allow it to move forward without his signature.",
    bodyOriginal: `Trump says he will not sign bill that puts tight limits on AI chip exports
- Published
US President Donald Trump has said he will not sign a bill that would put tighter limits on AI chip exports, calling it "not necessary" and arguing that it would do "serious damage" to the US-China relationship.
He added that he would allow the legislation to move forward without his signature.
Trump's Sunday announcement marks a reversal from his position earlier this week, when he said he would sign the legislation Congress passed in December.
The Export Controls Modernization Act was passed unanimously by Congress, with lawmakers saying it would help protect national security and the US technology sector.
The legislation consolidates five separate bills into one aimed at restricting the sale of semiconductor chip manufacturing equipment to China and other countries considered American adversaries.
It also asks allies to match US action and limit their own exports.
The legislation has been criticised by China as "egregious in nature", with Beijing warning that it would lead to "massive disruption and chaos in international supply chains".
China added that it "will resolutely take countermeasures" to protect its interests.
The president described the bill as "hostile and insulting" to China on Sunday in his Truth Social post, in which he also referred to Taiwan as part of China.
"Remember, almost all Chips are made in China (Taiwan!)," Trump said, appearing to refer to Taiwan as part of China, despite Washington's longstanding policy of not formally recognising Beijing's sovereignty claims over the island.
China has long contended that Taiwan is part of its territory. Democratically governed Taiwan has rejected the claim, saying only the Taiwanese people can decide their future.
Trump argued that the bill would push China to accelerate its own chip-making capabilities to the detriment of the US and would do harm to American workers.
"I will allow this misguided Legislation to move forward, but will not sign it, because it is so bad and dangerous for our Country, and its National Security," Trump wrote.
The president also said the law could risk sparking a broader trade war with China, using Beijing ending a pledge to buy American agriculture exports like soybeans and corn as an example.
"Farmers, and everyone else, will be forced to pay a very Big Price," he wrote.
Trump also privately warned lawmakers in a text message that restricting chip exports could make a Chinese attack on Taiwan "inevitable", according to reports in the Wall Street Journal and Axios.
"Why do we want to pick a fight with China, a fight that could end up, literally, in World War III?", a message sent on behalf of the president said, according to the reports.
The BBC has not verified the authenticity of the messages, but contacted the White House for a response.
The European Union (EU) and Japan have also criticised the law.
European Council President António Costa said it would intrude on "autonomous decisions regarding export controls and national security".
The EU Chamber of Commerce in China said the legislation could leave its members facing US penalties for failing to comply and Chinese retaliation for complying.
The legislation will have a particular impact on ASML, Europe's most valuable company and maker of the most advanced chip-making machines in the world.
ASML said it could "further disrupt" global supply chains for chips, exacerbate shortages and negatively impact the US, Europe and other economies.
The most advanced of its machines have never been sold to China, but the law will impose restrictions on older machines and their servicing.
China warns of global economic chaos over US chip law
- Published2 days ago
Why new US chip controls will be all but impossible to enforce
- Published4 days ago
Tokyo, meanwhile, is concerned that the legislation risks "undermining the premise that each country conducts export controls while exercising its own sovereignty," said Japan's trade minister Ryosei Akazawa.
In addition to restricting AI chip exports, the legislation requires firms to track products to stop chips being smuggled to restricted countries.
It was passed following concerns by US lawmakers that chips are being illegally diverted to China after Nvidia boss, Jensen Huang, revealed he had an affair with a businesswoman suspected of being a Chinese spy.
Lawmakers have become increasingly worried in recent weeks about whether America can maintain its edge over China in the rollout of AI.
The House of Representatives passed the legislation on 21 December in a 331-0 vote, a day after the Senate unanimously passed the package. This is considered to be a veto-proof majority.`,
    bodyJa: `Trump says he will not sign bill that puts tight limits on AI chip exports
- Published
US President Donald Trump has said he will not sign a bill that would put tighter limits on AI chip exports, calling it "not necessary" and arguing that it would do "serious damage" to the US-China relationship.
He added that he would allow the legislation to move forward without his signature.
Trump's Sunday announcement marks a reversal from his position earlier this week, when he said he would sign the legislation Congress passed in December.
The Export Controls Modernization Act was passed unanimously by Congress, with lawmakers saying it would help protect national security and the US technology sector.
The legislation consolidates five separate bills into one aimed at restricting the sale of semiconductor chip manufacturing equipment to China and other countries considered American adversaries.
It also asks allies to match US action and limit their own exports.
The legislation has been criticised by China as "egregious in nature", with Beijing warning that it would lead to "massive disruption and chaos in international supply chains".
China added that it "will resolutely take countermeasures" to protect its interests.
The president described the bill as "hostile and insulting" to China on Sunday in his Truth Social post, in which he also referred to Taiwan as part of China.
"Remember, almost all Chips are made in China (Taiwan!)," Trump said, appearing to refer to Taiwan as part of China, despite Washington's longstanding policy of not formally recognising Beijing's sovereignty claims over the island.
China has long contended that Taiwan is part of its territory. Democratically governed Taiwan has rejected the claim, saying only the Taiwanese people can decide their future.
Trump argued that the bill would push China to accelerate its own chip-making capabilities to the detriment of the US and would do harm to American workers.
"I will allow this misguided Legislation to move forward, but will not sign it, because it is so bad and dangerous for our Country, and its National Security," Trump wrote.
The president also said the law could risk sparking a broader trade war with China, using Beijing ending a pledge to buy American agriculture exports like soybeans and corn as an example.
"Farmers, and everyone else, will be forced to pay a very Big Price," he wrote.
Trump also privately warned lawmakers in a text message that restricting chip exports could make a Chinese attack on Taiwan "inevitable", according to reports in the Wall Street Journal and Axios.
"Why do we want to pick a fight with China, a fight that could end up, literally, in World War III?", a message sent on behalf of the president said, according to the reports.
The BBC has not verified the authenticity of the messages, but contacted the White House for a response.
The European Union (EU) and Japan have also criticised the law.
European Council President António Costa said it would intrude on "autonomous decisions regarding export controls and national security".
The EU Chamber of Commerce in China said the legislation could leave its members facing US penalties for failing to comply and Chinese retaliation for complying.
The legislation will have a particular impact on ASML, Europe's most valuable company and maker of the most advanced chip-making machines in the world.
ASML said it could "further disrupt" global supply chains for chips, exacerbate shortages and negatively impact the US, Europe and other economies.
The most advanced of its machines have never been sold to China, but the law will impose restrictions on older machines and their servicing.
China warns of global economic chaos over US chip law
- Published2 days ago
Why new US chip controls will be all but impossible to enforce
- Published4 days ago
Tokyo, meanwhile, is concerned that the legislation risks "undermining the premise that each country conducts export controls while exercising its own sovereignty," said Japan's trade minister Ryosei Akazawa.
In addition to restricting AI chip exports, the legislation requires firms to track products to stop chips being smuggled to restricted countries.
It was passed following concerns by US lawmakers that chips are being illegally diverted to China after Nvidia boss, Jensen Huang, revealed he had an affair with a businesswoman suspected of being a Chinese spy.
Lawmakers have become increasingly worried in recent weeks about whether America can maintain its edge over China in the rollout of AI.
The House of Representatives passed the legislation on 21 December in a 331-0 vote, a day after the Senate unanimously passed the package. This is considered to be a veto-proof majority.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cr4ggw79p2qvo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-28T04:52:41+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/200f/live/e2ddc060-0241-11f2-8b00-e3013bf1b2ff.jpg",
    readTime: 10,
  },
  {
    id: "singapore-charges-former-nvidia-customer-609f3b44",
    title: "Singapore charges former Nvidia customer Megaspeed over $162 million in alleged criminal proceeds",
    titleJa: "Singapore charges former Nvidia customer Megaspeed over $162 million in alleged criminal proceeds",
    summaryJa: "Megaspeed was charged with conspiring to transfer 576 Nvidia-powered servers worth $161.84 million that prosecutors allege were proceeds of crime.",
    bodyOriginal: `Singapore charged former Nvidia customer Megaspeed on Monday with conspiring to transfer 576 servers worth $161.84 million that authorities allege were proceeds of fraud.
Megaspeed faces two charges under Singapore's Corruption, Drug Trafficking and Other Serious Crimes (Confiscation of Benefits) Act. Prosecutors allege the company conspired with Aperia International in 2024 to transfer servers that Aperia International then sold to Superphi, according to the charge sheets.
The first charge covers 512 Dell H800 servers valued at $142.8 million that authorities allege were proceeds of criminal conduct by Aperia International.
The second charge covers 64 Asus H800 servers valued at $19.04 million. Prosecutors allege there were reasonable grounds to believe those servers represented proceeds of criminal conduct by Aperia Cloud Services.
The charges are typically brought in money laundering cases, according to local news outlet CNA. If convicted, Megaspeed faces a standard maximum fine on each charge of S$1 million or twice the value of the criminal proceeds involved, whichever is higher.
Singapore authorities have been investigating Megaspeed since February 2025 over suspected false declarations involving server purchases.
Senior Minister K. Shanmugam, who is also the coordinating minister for national security and the home affairs minister, told CNA last week that authorities had examined whether Megaspeed was involved in declarations made by companies that have already been charged.
Separately, Singapore's finance ministry said Dec. 21 that it had appointed an inspector to examine the affairs of Megaspeed and three other companies: Monster Investment, Aurica and Luxuriate Your Life.
Megaspeed CEO and Chairman James Tan is Monster Investment's sole director and owns Megaspeed's parent company, Swiftdata.
The company drew wider scrutiny in November after Nvidia CEO Jensen Huang acknowledged an affair with former executive Alice Huang. The New York Times reported that U.S. intelligence officials had concluded she was working for Chinese intelligence, an allegation Beijing denied.
In a separate U.S. case, federal prosecutors said in an indictment unsealed Dec. 8 that Chinese executive Shuwei "Sam" Shao, who allegedly worked on behalf of Megaspeed, conspired with two co-defendants and others to divert servers containing advanced Nvidia chips to China, including on behalf of Megaspeed and its customers.
Megaspeed has denied the diversion allegations and said it never authorized Shao to act on its behalf.`,
    bodyJa: `Singapore charged former Nvidia customer Megaspeed on Monday with conspiring to transfer 576 servers worth $161.84 million that authorities allege were proceeds of fraud.
Megaspeed faces two charges under Singapore's Corruption, Drug Trafficking and Other Serious Crimes (Confiscation of Benefits) Act. Prosecutors allege the company conspired with Aperia International in 2024 to transfer servers that Aperia International then sold to Superphi, according to the charge sheets.
The first charge covers 512 Dell H800 servers valued at $142.8 million that authorities allege were proceeds of criminal conduct by Aperia International.
The second charge covers 64 Asus H800 servers valued at $19.04 million. Prosecutors allege there were reasonable grounds to believe those servers represented proceeds of criminal conduct by Aperia Cloud Services.
The charges are typically brought in money laundering cases, according to local news outlet CNA. If convicted, Megaspeed faces a standard maximum fine on each charge of S$1 million or twice the value of the criminal proceeds involved, whichever is higher.
Singapore authorities have been investigating Megaspeed since February 2025 over suspected false declarations involving server purchases.
Senior Minister K. Shanmugam, who is also the coordinating minister for national security and the home affairs minister, told CNA last week that authorities had examined whether Megaspeed was involved in declarations made by companies that have already been charged.
Separately, Singapore's finance ministry said Dec. 21 that it had appointed an inspector to examine the affairs of Megaspeed and three other companies: Monster Investment, Aurica and Luxuriate Your Life.
Megaspeed CEO and Chairman James Tan is Monster Investment's sole director and owns Megaspeed's parent company, Swiftdata.
The company drew wider scrutiny in November after Nvidia CEO Jensen Huang acknowledged an affair with former executive Alice Huang. The New York Times reported that U.S. intelligence officials had concluded she was working for Chinese intelligence, an allegation Beijing denied.
In a separate U.S. case, federal prosecutors said in an indictment unsealed Dec. 8 that Chinese executive Shuwei "Sam" Shao, who allegedly worked on behalf of Megaspeed, conspired with two co-defendants and others to divert servers containing advanced Nvidia chips to China, including on behalf of Megaspeed and its customers.
Megaspeed has denied the diversion allegations and said it never authorized Shao to act on its behalf.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/singapore-megaspeed-charges-nvidia-servers.html",
    publishedAt: "2026-12-28T04:04:59+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "singapore-becomes-first-country-to-charg-a217e26e",
    title: "Singapore becomes first country to charge Megaspeed in Nvidia chip scandal",
    titleJa: "Singapore becomes first country to charge Megaspeed in Nvidia chip scandal",
    summaryJa: "The firm is under scrutiny over alleged chip smuggling and an ex-executive's affair with Jensen Huang.",
    bodyOriginal: `Singapore becomes first country to charge Megaspeed in Nvidia chip scandal
- Published
Singapore has brought criminal charges against Megaspeed, the technology firm at the centre of Nvidia's unfolding scandal.
Megaspeed was a little-known firm based in Singapore until October, when it emerged that Nvidia's chief executive Jensen Huang had an affair with a former Megaspeed executive, a suspected Chinese government spy.
On Monday, Megaspeed was handed two charges related to the movement of Nvidia chips under an anti-corruption law - making it the first country in the world to bring charges against the company.
The US is currently also investigating Megaspeed, suspecting it of violating US export controls by helping to ship Nvidia's chips to China.
Megaspeed has been under investigation in Singapore since early 2025 over allegations that they had falsely declared purchases of computing servers and other related offences.
Monday's charges relate to laws regarding the movement of criminal proceeds from Singapore's jurisdiction.
Megaspeed and a firm called Aperia International allegedly conspired in 2024 to transfer computer servers that had been attained through criminal conduct, according to court documents.
Aperia, a technology company headquartered in Singapore, is accused by the US government of diverting chips to China.
The alleged conspiracy involves the illegal transfer of 576 servers containing Nvidia chips worth around $162m (£126m) to another Singapore-registered firm called Superphi, which had been charged in November, Singapore police said in a statement on Monday.
How the Jensen Huang scandal created a headache for business-friendly Singapore
- Published13 November
Singapore prosecutors agreed in court on Monday to an eight-week adjournment of court hearings after Megaspeed's lawyers said they had a "short period of time" to understand the charges they face.
The public prosecutors told the court that they had informed Megaspeed on 23 December of their intention to serve charges to them.
Speaking to reporters outside the court, Megaspeed's lawyer Sreenivasan Narayanan said that no charges were attached to a summons that was served to them.
A convicted company can face a fine of up to 1m Singapore dollars (£602,000; $770,000) or twice the value of the criminal proceeds if that figure is higher.
Once the biggest buyer of Nvidia chips in South East Asia, Megaspeed is suspected of helping divert advanced chips to China. The company had earlier this year said it had launched an internal investigation into its business.
The BBC has contacted Megaspeed and Nvidia for comment.
The Singapore police said that Megaspeed is the seventh company to be charged in the country as part of its probe involving Nvidia chips. It added that five individuals have also been charged in connection with this case.
"The cases relating to these companies are complex and transnational, involving multiple individuals and companies across several jurisdictions," the police said, adding that investigations are ongoing.
Former Megaspeed CEO Alice Huang, who is not related to the Nvidia chief executive, has been suspected by US officials of being a Chinese spy - a claim Beijing has denied. Megaspeed said Huang left the firm in 2025.
Nvidia boss Jensen Huang has sat through rounds of public and private testimony with lawmakers over his relationship with the former Megaspeed executive, saying he knew little about her role in the company.
Huang has said that he believes chips are being smuggled into China but that his firm has found no evidence that Megaspeed has been involved - an assessment that US attorneys have disagreed with.
Semiconductors sit at the heart of the US and China's AI race as chips are essential to powering the technology.
Related topics
- Published3 December
- Published4 days ago`,
    bodyJa: `Singapore becomes first country to charge Megaspeed in Nvidia chip scandal
- Published
Singapore has brought criminal charges against Megaspeed, the technology firm at the centre of Nvidia's unfolding scandal.
Megaspeed was a little-known firm based in Singapore until October, when it emerged that Nvidia's chief executive Jensen Huang had an affair with a former Megaspeed executive, a suspected Chinese government spy.
On Monday, Megaspeed was handed two charges related to the movement of Nvidia chips under an anti-corruption law - making it the first country in the world to bring charges against the company.
The US is currently also investigating Megaspeed, suspecting it of violating US export controls by helping to ship Nvidia's chips to China.
Megaspeed has been under investigation in Singapore since early 2025 over allegations that they had falsely declared purchases of computing servers and other related offences.
Monday's charges relate to laws regarding the movement of criminal proceeds from Singapore's jurisdiction.
Megaspeed and a firm called Aperia International allegedly conspired in 2024 to transfer computer servers that had been attained through criminal conduct, according to court documents.
Aperia, a technology company headquartered in Singapore, is accused by the US government of diverting chips to China.
The alleged conspiracy involves the illegal transfer of 576 servers containing Nvidia chips worth around $162m (£126m) to another Singapore-registered firm called Superphi, which had been charged in November, Singapore police said in a statement on Monday.
How the Jensen Huang scandal created a headache for business-friendly Singapore
- Published13 November
Singapore prosecutors agreed in court on Monday to an eight-week adjournment of court hearings after Megaspeed's lawyers said they had a "short period of time" to understand the charges they face.
The public prosecutors told the court that they had informed Megaspeed on 23 December of their intention to serve charges to them.
Speaking to reporters outside the court, Megaspeed's lawyer Sreenivasan Narayanan said that no charges were attached to a summons that was served to them.
A convicted company can face a fine of up to 1m Singapore dollars (£602,000; $770,000) or twice the value of the criminal proceeds if that figure is higher.
Once the biggest buyer of Nvidia chips in South East Asia, Megaspeed is suspected of helping divert advanced chips to China. The company had earlier this year said it had launched an internal investigation into its business.
The BBC has contacted Megaspeed and Nvidia for comment.
The Singapore police said that Megaspeed is the seventh company to be charged in the country as part of its probe involving Nvidia chips. It added that five individuals have also been charged in connection with this case.
"The cases relating to these companies are complex and transnational, involving multiple individuals and companies across several jurisdictions," the police said, adding that investigations are ongoing.
Former Megaspeed CEO Alice Huang, who is not related to the Nvidia chief executive, has been suspected by US officials of being a Chinese spy - a claim Beijing has denied. Megaspeed said Huang left the firm in 2025.
Nvidia boss Jensen Huang has sat through rounds of public and private testimony with lawmakers over his relationship with the former Megaspeed executive, saying he knew little about her role in the company.
Huang has said that he believes chips are being smuggled into China but that his firm has found no evidence that Megaspeed has been involved - an assessment that US attorneys have disagreed with.
Semiconductors sit at the heart of the US and China's AI race as chips are essential to powering the technology.
Related topics
- Published3 December
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6wyy9080x2mo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-28T03:37:58+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/c1ff/live/6ce91760-026e-11f2-a70b-6d17543dc6e0.jpg",
    readTime: 10,
  },
  {
    id: "the-federal-reserve-is-the-most-dangerou-e8bfb630",
    title: "The Federal Reserve is the 'most dangerous enemy' of the U.S., Trump says, calling for lower rates",
    titleJa: "The Federal Reserve is the 'most dangerous enemy' of the U.S., Trump says, calling for lower rates",
    summaryJa: "\"The Federal Reserve, not China, Russia, or anyone else, is our Country's biggest and most dangerous enemy\": Trump",
    bodyOriginal: `U.S. President Donald Trump has called the Federal Reserve the country's "most dangerous enemy," as he renewed his calls for lower interest rates.
On Sunday night stateside, Trump said on Truth Social that "The Federal Reserve, not China, Russia, or anyone else, is our Country's biggest and most dangerous enemy."
He accused the central bank of destroying American wealth and refusing to "allow the Great Economic Engine, that over the last two years has been built, to not do the job for which it was intended."
The U.S. president highlighted policy rates of economies, including Switzerland, Japan and the Euro Zone, and reiterated that the U.S. should "pay the lowest Interest Rates in the World." Some of the data was outdated, showing the Bank of Japan's rates at 1.25%, instead 1.5%, and the European Central Bank's at 2.5%, instead of 2.75%.
"Almost all of these countries that are paying a lower Interest Rate than us, are being substantially subsidized by the United States, and they are far less credit worthy," he alleged.
Switzerland has a higher credit rating than the U.S. across all the three major rating agencies, and Canada has a higher credit rating than the U.S. from Moody's, as well as S&P Global Ratings.
Trump's comments come as the Fed raised rates by 25 basis points in its last meeting of 2026 on Dec. 9, bringing the Federal Funds rate to 4.00%–4.25%.
Back then, Fed Chairman Kevin Warsh had defended the decision, saying that inflation was still too high, while adding that he did not believe the situation was deteriorating. Inflation in the U.S. stood at 3.7% in November, sharply above the Fed's 2% target.
The Fed's decision in December also came amid intensifying pressure from Trump to lower rates, with his aide Natalie Harp demanding rate cuts in an email to the Fed's board members.
Trump in his post Sunday claimed that interest costs were the country's "Number One cost, higher than the Military, or anything else!"
Interest costs for the financial year ending September 2026 came in at $1.05 trillion, making them the third largest outlay of the U.S. government, behind Social Security and Medicare costs. Spending for national defense came in at $965 billion, the fifth largest fiscal burden on the government.
Trump has accused the Fed of "doing everything possible to kill the potentially Greatest Economy in the History of America."
"Rather than raising Rates, they should lower them," he said.`,
    bodyJa: `U.S. President Donald Trump has called the Federal Reserve the country's "most dangerous enemy," as he renewed his calls for lower interest rates.
On Sunday night stateside, Trump said on Truth Social that "The Federal Reserve, not China, Russia, or anyone else, is our Country's biggest and most dangerous enemy."
He accused the central bank of destroying American wealth and refusing to "allow the Great Economic Engine, that over the last two years has been built, to not do the job for which it was intended."
The U.S. president highlighted policy rates of economies, including Switzerland, Japan and the Euro Zone, and reiterated that the U.S. should "pay the lowest Interest Rates in the World." Some of the data was outdated, showing the Bank of Japan's rates at 1.25%, instead 1.5%, and the European Central Bank's at 2.5%, instead of 2.75%.
"Almost all of these countries that are paying a lower Interest Rate than us, are being substantially subsidized by the United States, and they are far less credit worthy," he alleged.
Switzerland has a higher credit rating than the U.S. across all the three major rating agencies, and Canada has a higher credit rating than the U.S. from Moody's, as well as S&P Global Ratings.
Trump's comments come as the Fed raised rates by 25 basis points in its last meeting of 2026 on Dec. 9, bringing the Federal Funds rate to 4.00%–4.25%.
Back then, Fed Chairman Kevin Warsh had defended the decision, saying that inflation was still too high, while adding that he did not believe the situation was deteriorating. Inflation in the U.S. stood at 3.7% in November, sharply above the Fed's 2% target.
The Fed's decision in December also came amid intensifying pressure from Trump to lower rates, with his aide Natalie Harp demanding rate cuts in an email to the Fed's board members.
Trump in his post Sunday claimed that interest costs were the country's "Number One cost, higher than the Military, or anything else!"
Interest costs for the financial year ending September 2026 came in at $1.05 trillion, making them the third largest outlay of the U.S. government, behind Social Security and Medicare costs. Spending for national defense came in at $965 billion, the fifth largest fiscal burden on the government.
Trump has accused the Fed of "doing everything possible to kill the potentially Greatest Economy in the History of America."
"Rather than raising Rates, they should lower them," he said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/trump-fed-rates-inflation-warsh.html",
    publishedAt: "2026-12-28T02:29:02+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 6,
  },
  {
    id: "asia-s-year-in-review-who-had-it-best-an-4a84cfad",
    title: "Asia’s year in review: Who had it best — and who had it worst — in 2026",
    titleJa: "Asia’s year in review: Who had it best — and who had it worst — in 2026",
    summaryJa: "From a bruising year for farmers to a banner one for K-pop superstar Lisa, we look back at who had it best and worst in Asia in 2026.",
    bodyOriginal: `If 2025 seemed like a tough year, the present one for all too many across the region did not seem much better.
Asia's resilient soft power — including the return of K-pop superstars BTS on a record-breaking concert tour in Southeast Asia — proved one bright spot culturally and economically. U.S.-China relations stabilized.
Southeast Asia also saw Vietnam and the Philippines upgraded to the World Bank's "upper-middle-income" country status, and Laos graduate from the United Nations' "least-developed-country" category by the end of 2026.
Yet for consumers hammered by inflation, businesses struggling with tariffs and supply chain disruptions, and people out of a job — from everyday workers to the vice presidents of Indonesia and the Philippines — the year could not be over soon enough.
As 2026 comes to a close, we look back and see who had it bad and who had it good.
Worst year: Asia's beleaguered farmers
Asia and the Pacific is home to 70 percent of the world's family farmers, according to the U.N. Food and Agriculture Organization. But limited access to capital, finance, irrigation, markets and insurance, as well as often fragmented landholdings and the enduring threat of floods have often put their livelihoods at risk.
In 2026, it was even worse, from Bangladesh to Thailand to the Philippines.
The 2026/2027 El Niño is already costing millions to farmers in Southeast Asia — the heart of global rice production — according to a new FAO report. 2026, though, also brought the impact of war in the Middle East with the region's farmers facing rising fuel and, most critically, skyrocketing fertilizer costs.
Large parts of South and Southeast Asia rely heavily on fertilizer-intensive farming to produce staple crops such as wheat and rice. About 28% of Southeast Asia's workforce was employed in agriculture, forestry, and fishing in 2022.
In South Asia, the share was roughly 40% according to FAO estimates, with the agriculture sector now employing about 46 percent of the workforce in India, about 38 percent in Pakistan, nearly 40 percent in Bangladesh and more than 60 percent in Nepal.
As continued high fuel and fertilizer costs disrupt the path from farm to market, and make life on the margins even more difficult, Asia's beleaguered farmers earn the distinction of having the worst year in Asia.
Bad year: Cross-border climate casualties
It was a bad year for cross-border climate victims. The comparison to a fictitious Japanese "monster movie" could be understood.
Yet the images were all too real of a massive flash flood sweeping down on Aug. 26 from Tibet into Nepal, obliterating small towns, bridges, roads and buildings — including a China-Nepal border crossing — and killing thousands.
Ultimately, the total number of those killed on the Nepal side of the Himalayan border alone topped 4,000, with around 33,000 people affected and nearly 7,500 houses destroyed, according to the Nepal government. The cost of recovery and reconstruction in Nepal is estimated at around $4.8 billion.
Further south, the images were of haze-cloaked Southeast Asian streets and skyscrapers.
August also saw the return of a "trans-boundary haze crisis" in Southeast Asia, as cross-border air pollution stemming from Indonesian wildfires led to school closures, flight cancellations, work-from-home orders and hundreds of thousands of respiratory illness cases across the region.
Beyond Indonesia, impacted countries included Brunei, Malaysia, the Philippines, Thailand, Timor-Leste and Singapore. From China-Nepal to across Southeast Asia, hope rises that a deadly year of cross-border disasters may spur future cooperation.
Mixed Year: Asia's 'K-shaped' Economies
No, not the "K" powering "everything K," as in "Korea" from K-pop and K-drama to K-beauty, but the shape of growing divergence in Asia's prospects. For Asia's overall economy and individual economies, 2026 was decidedly mixed and increasingly unequal.
"We have a world economy that is like on one leg," said IMF Managing Director Kristalina Georgieva at the 2026 IMF-World Bank fall meetings in Bangkok, while also describing the global economy as increasingly "K-shaped."
Economies tied to the artificial intelligence boom and energy exports are pulling ahead, while many others face rising debt, inflation and high energy costs. Headline growth projections mask this widening divide, as this phenomenon is increasingly being experienced within countries too.
Even as the Asian Development Bank projects 5% growth for developing Asia and the Pacific in 2026, the region has seen this growing K-shaped divergence.
India, Japan, South Korea, Taiwan, mainland China, and parts of Southeast Asia benefit from investments in AI, semiconductors, electronics and advanced manufacturing.
The downward leg, consisting of the agriculture, textile manufacturing, construction and tourism sectors, has been especially hit by energy prices, trader barriers and inflation. Cambodia, Nepal and Indonesia are some of the countries struggling against these headwinds.
The result remains a year of uneven economic growth in Asia — a stark divide between a growing tech economy and a shrinking traditional one, with even mixed prospects emerging for the once all-powerful tech drivers of growth as the fallout over an unfolding NVIDIA scandal continues.
It's a challenge with no easy solution in sight.
Good Year: Asia's Tigers Back from the Brink
Asia is known for the success of its economic tigers, but it was also a good year for the growth of its feline kind as science offered up a bit of hope in 2026.
After decades of decline, wild tigers are returning in parts of Asia in one of conservation's most encouraging success stories. The wild tiger population has risen from around 3,200 in 2010 to roughly 5,700 today—a more than 70% increase, according to the World Wildlife Fund.
India has been at the center of this recovery with its tigers increasing from 121 in 2009 to 429 in 2026. Nepal's tigers increased from just 121 in 2009 to 429 in 2026. That's a threefold increase across both countries.
Thailand is another success story. In 2026, the country reported an estimated 210 wild tigers, up from 148 to 189 in 2022, making it the first Southeast Asian country to demonstrate an increase.
Tigers are expanding into areas where they mostly disappeared, including parts of China and Central Asia, though most Southeast Asian countries still have dangerously low tiger populations.
The comeback is driven by protected nature reserves and, most importantly, an emphasis on "people-and-tiger" coexistence where communities become a key part of the conservation efforts. Let's hope this good year and the ongoing comeback continue for Asia's apex predator.
Best Year: Beyond the K—Lisa's Stardom Goes Supernova
While BTS, as expected, continues to dominate concert ticket sales and music charts, 2026 also saw the continued rise of non-Korean stars across the region and, in at least one case, the world.
There are breakout years — and then there is a year that redefines an artist. For Thai rapper, singer, dancer and actress Lalisa Manobal, known mononymously as Lisa, 2026 was the latter.
Lisa debuted with the South Korean girl group Blackpink in 2016. But this year, her solo career turned into a global phenomenon on some of the world's biggest stages, including the FIFA World Cup opening ceremony.
She became the first Asian solo artist to win the MTV Video Music Awards for Best Pop recording for "Dream" featuring Kentaro Sakaguchi — beating Taylor Swift.
Her 2026 single "SaWaDiKa" landed on the Billboard Hot 100, and her documentary, "Always Lalisa," premiered at the Toronto International Film Festival. Partnerships with Nike, Bulgari and Louis Vuitton underscored her role as a fashion trendsetter and style icon.
In Las Vegas, she made history again with her show "VIVA LA LISA," becoming the first K-pop artist to headline a residency at Caesars Palace.
Lisa's accomplishments moved her well past her K-pop origins and placed her among pop culture's global elite. Not bad for a girl from Buriram, Thailand. For all these reasons and more, best year in Asia goes to Lalisa Manobal as she continues to chart her own destiny.
Here's to a happy, meaningful, joy-filled and prosperous year for all in 2027.
Curtis S. Chin, a former U.S. ambassador to the Asian Development Bank, is managing director of advisory firm RiverPeak Group and chair, senior fellows at Milken Institute. Jose B. Collazo is an analyst focusing on the Indo-Pacific region. Follow them on X at @CurtisSChin and @JoseBCollazo.`,
    bodyJa: `If 2025 seemed like a tough year, the present one for all too many across the region did not seem much better.
Asia's resilient soft power — including the return of K-pop superstars BTS on a record-breaking concert tour in Southeast Asia — proved one bright spot culturally and economically. U.S.-China relations stabilized.
Southeast Asia also saw Vietnam and the Philippines upgraded to the World Bank's "upper-middle-income" country status, and Laos graduate from the United Nations' "least-developed-country" category by the end of 2026.
Yet for consumers hammered by inflation, businesses struggling with tariffs and supply chain disruptions, and people out of a job — from everyday workers to the vice presidents of Indonesia and the Philippines — the year could not be over soon enough.
As 2026 comes to a close, we look back and see who had it bad and who had it good.
Worst year: Asia's beleaguered farmers
Asia and the Pacific is home to 70 percent of the world's family farmers, according to the U.N. Food and Agriculture Organization. But limited access to capital, finance, irrigation, markets and insurance, as well as often fragmented landholdings and the enduring threat of floods have often put their livelihoods at risk.
In 2026, it was even worse, from Bangladesh to Thailand to the Philippines.
The 2026/2027 El Niño is already costing millions to farmers in Southeast Asia — the heart of global rice production — according to a new FAO report. 2026, though, also brought the impact of war in the Middle East with the region's farmers facing rising fuel and, most critically, skyrocketing fertilizer costs.
Large parts of South and Southeast Asia rely heavily on fertilizer-intensive farming to produce staple crops such as wheat and rice. About 28% of Southeast Asia's workforce was employed in agriculture, forestry, and fishing in 2022.
In South Asia, the share was roughly 40% according to FAO estimates, with the agriculture sector now employing about 46 percent of the workforce in India, about 38 percent in Pakistan, nearly 40 percent in Bangladesh and more than 60 percent in Nepal.
As continued high fuel and fertilizer costs disrupt the path from farm to market, and make life on the margins even more difficult, Asia's beleaguered farmers earn the distinction of having the worst year in Asia.
Bad year: Cross-border climate casualties
It was a bad year for cross-border climate victims. The comparison to a fictitious Japanese "monster movie" could be understood.
Yet the images were all too real of a massive flash flood sweeping down on Aug. 26 from Tibet into Nepal, obliterating small towns, bridges, roads and buildings — including a China-Nepal border crossing — and killing thousands.
Ultimately, the total number of those killed on the Nepal side of the Himalayan border alone topped 4,000, with around 33,000 people affected and nearly 7,500 houses destroyed, according to the Nepal government. The cost of recovery and reconstruction in Nepal is estimated at around $4.8 billion.
Further south, the images were of haze-cloaked Southeast Asian streets and skyscrapers.
August also saw the return of a "trans-boundary haze crisis" in Southeast Asia, as cross-border air pollution stemming from Indonesian wildfires led to school closures, flight cancellations, work-from-home orders and hundreds of thousands of respiratory illness cases across the region.
Beyond Indonesia, impacted countries included Brunei, Malaysia, the Philippines, Thailand, Timor-Leste and Singapore. From China-Nepal to across Southeast Asia, hope rises that a deadly year of cross-border disasters may spur future cooperation.
Mixed Year: Asia's 'K-shaped' Economies
No, not the "K" powering "everything K," as in "Korea" from K-pop and K-drama to K-beauty, but the shape of growing divergence in Asia's prospects. For Asia's overall economy and individual economies, 2026 was decidedly mixed and increasingly unequal.
"We have a world economy that is like on one leg," said IMF Managing Director Kristalina Georgieva at the 2026 IMF-World Bank fall meetings in Bangkok, while also describing the global economy as increasingly "K-shaped."
Economies tied to the artificial intelligence boom and energy exports are pulling ahead, while many others face rising debt, inflation and high energy costs. Headline growth projections mask this widening divide, as this phenomenon is increasingly being experienced within countries too.
Even as the Asian Development Bank projects 5% growth for developing Asia and the Pacific in 2026, the region has seen this growing K-shaped divergence.
India, Japan, South Korea, Taiwan, mainland China, and parts of Southeast Asia benefit from investments in AI, semiconductors, electronics and advanced manufacturing.
The downward leg, consisting of the agriculture, textile manufacturing, construction and tourism sectors, has been especially hit by energy prices, trader barriers and inflation. Cambodia, Nepal and Indonesia are some of the countries struggling against these headwinds.
The result remains a year of uneven economic growth in Asia — a stark divide between a growing tech economy and a shrinking traditional one, with even mixed prospects emerging for the once all-powerful tech drivers of growth as the fallout over an unfolding NVIDIA scandal continues.
It's a challenge with no easy solution in sight.
Good Year: Asia's Tigers Back from the Brink
Asia is known for the success of its economic tigers, but it was also a good year for the growth of its feline kind as science offered up a bit of hope in 2026.
After decades of decline, wild tigers are returning in parts of Asia in one of conservation's most encouraging success stories. The wild tiger population has risen from around 3,200 in 2010 to roughly 5,700 today—a more than 70% increase, according to the World Wildlife Fund.
India has been at the center of this recovery with its tigers increasing from 121 in 2009 to 429 in 2026. Nepal's tigers increased from just 121 in 2009 to 429 in 2026. That's a threefold increase across both countries.
Thailand is another success story. In 2026, the country reported an estimated 210 wild tigers, up from 148 to 189 in 2022, making it the first Southeast Asian country to demonstrate an increase.
Tigers are expanding into areas where they mostly disappeared, including parts of China and Central Asia, though most Southeast Asian countries still have dangerously low tiger populations.
The comeback is driven by protected nature reserves and, most importantly, an emphasis on "people-and-tiger" coexistence where communities become a key part of the conservation efforts. Let's hope this good year and the ongoing comeback continue for Asia's apex predator.
Best Year: Beyond the K—Lisa's Stardom Goes Supernova
While BTS, as expected, continues to dominate concert ticket sales and music charts, 2026 also saw the continued rise of non-Korean stars across the region and, in at least one case, the world.
There are breakout years — and then there is a year that redefines an artist. For Thai rapper, singer, dancer and actress Lalisa Manobal, known mononymously as Lisa, 2026 was the latter.
Lisa debuted with the South Korean girl group Blackpink in 2016. But this year, her solo career turned into a global phenomenon on some of the world's biggest stages, including the FIFA World Cup opening ceremony.
She became the first Asian solo artist to win the MTV Video Music Awards for Best Pop recording for "Dream" featuring Kentaro Sakaguchi — beating Taylor Swift.
Her 2026 single "SaWaDiKa" landed on the Billboard Hot 100, and her documentary, "Always Lalisa," premiered at the Toronto International Film Festival. Partnerships with Nike, Bulgari and Louis Vuitton underscored her role as a fashion trendsetter and style icon.
In Las Vegas, she made history again with her show "VIVA LA LISA," becoming the first K-pop artist to headline a residency at Caesars Palace.
Lisa's accomplishments moved her well past her K-pop origins and placed her among pop culture's global elite. Not bad for a girl from Buriram, Thailand. For all these reasons and more, best year in Asia goes to Lalisa Manobal as she continues to chart her own destiny.
Here's to a happy, meaningful, joy-filled and prosperous year for all in 2027.
Curtis S. Chin, a former U.S. ambassador to the Asian Development Bank, is managing director of advisory firm RiverPeak Group and chair, senior fellows at Milken Institute. Jose B. Collazo is an analyst focusing on the Indo-Pacific region. Follow them on X at @CurtisSChin and @JoseBCollazo.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/asias-year-in-review-who-had-it-best-and-who-had-it-worst-in-2026.html",
    publishedAt: "2026-12-28T01:54:58+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "i-m-tired-of-being-gouged-buying-an-suv-a08d5a3f",
    title: "‘I’m tired of being gouged’: Buying an SUV could break my ‘rate lock’ and double my $1,700 car insurance. What can I do?",
    titleJa: "‘I’m tired of being gouged’: Buying an SUV could break my ‘rate lock’ and double my $1,700 car insurance. What can I do?",
    summaryJa: "“We have been under a rate lock with a major car-insurance company for a couple of years.”",
    bodyOriginal: `“We have been under a rate lock with a major car-insurance company for a couple of years.”`,
    bodyJa: `“We have been under a rate lock with a major car-insurance company for a couple of years.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/im-tired-of-being-gouged-buying-an-suv-could-break-my-rate-lock-and-double-my-1-700-car-insurance-what-can-i-do-1638e5f8?mod=mw_rss_topstories",
    publishedAt: "2026-12-28T00:15:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-56326553",
    readTime: 2,
  },
  {
    id: "trump-says-he-will-let-export-control-bi-f141d5b2",
    title: "Trump says he will let export-control bill become law without his signature",
    titleJa: "Trump says he will let export-control bill become law without his signature",
    summaryJa: "If Trump neither signs the chip export bill nor vetoes it within 10 days of receiving the legislation, the bill automatically becomes law.",
    bodyOriginal: `President Donald Trump said Sunday that he will not sign the U.S. export control bill on advanced artificial intelligence chips, which has drawn threats of retaliation from China.
Trump said in a post on Truth Social that he is refusing to sign the bipartisan legislation tightening export controls "because it is not necessary, and does serious damage to our relationship with China." The president also called the bill "bad and dangerous for our Country, and its National Security."
He added, however, that he would allow the Export Controls Modernization Act of 2026 to become law without his signature. If the president neither signs the bill nor vetoes it within 10 days of receiving the legislation, the bill automatically becomes law.
The bill moved swiftly through Congress, fueled by bipartisan fury over the Nvidia scandal involving CEO Jensen Huang, as well as Commerce Secretary Howard Lutnick's handling of how the chip giant's technology made its way to China.
The bill requires exported chips to include location verification technology, or other methods to ensure they are not improperly diverted. Those tougher controls come despite Lutnick's saying the Trump administration is working on a rule that would enhance chip tracking.
The measure also increases penalties for export-control violations and requires federal agencies to work more closely with U.S. allies to ensure semiconductor manufacturing equipment and other hardware are not exported to certain countries.
It also requires the administration to notify Congress whenever certain chips are approved for sale to China, while banning the sale of Nvidia's more advanced Blackwell chips to China.
Trump on Tuesday declined to commit to signing the bill, which passed both chambers of Congress. The bill would limit his administration's authority to approve advanced AI chip sales to China and press U.S. allies to restrict exports of chipmaking equipment.
Then, a day later, he warned in a text message to The Wall Street Journal that the bill could "likely cause a large-scale trade war."
China's Commerce Ministry last week threatened retaliation, warning that it would disrupt global semiconductor supply chains. Beijing was reportedly weighing broader restrictions on rare-earth exports, including a possible outright ban.
— CNBC's Luke Fountain and The Associated Press contributed to this report.`,
    bodyJa: `President Donald Trump said Sunday that he will not sign the U.S. export control bill on advanced artificial intelligence chips, which has drawn threats of retaliation from China.
Trump said in a post on Truth Social that he is refusing to sign the bipartisan legislation tightening export controls "because it is not necessary, and does serious damage to our relationship with China." The president also called the bill "bad and dangerous for our Country, and its National Security."
He added, however, that he would allow the Export Controls Modernization Act of 2026 to become law without his signature. If the president neither signs the bill nor vetoes it within 10 days of receiving the legislation, the bill automatically becomes law.
The bill moved swiftly through Congress, fueled by bipartisan fury over the Nvidia scandal involving CEO Jensen Huang, as well as Commerce Secretary Howard Lutnick's handling of how the chip giant's technology made its way to China.
The bill requires exported chips to include location verification technology, or other methods to ensure they are not improperly diverted. Those tougher controls come despite Lutnick's saying the Trump administration is working on a rule that would enhance chip tracking.
The measure also increases penalties for export-control violations and requires federal agencies to work more closely with U.S. allies to ensure semiconductor manufacturing equipment and other hardware are not exported to certain countries.
It also requires the administration to notify Congress whenever certain chips are approved for sale to China, while banning the sale of Nvidia's more advanced Blackwell chips to China.
Trump on Tuesday declined to commit to signing the bill, which passed both chambers of Congress. The bill would limit his administration's authority to approve advanced AI chip sales to China and press U.S. allies to restrict exports of chipmaking equipment.
Then, a day later, he warned in a text message to The Wall Street Journal that the bill could "likely cause a large-scale trade war."
China's Commerce Ministry last week threatened retaliation, warning that it would disrupt global semiconductor supply chains. Beijing was reportedly weighing broader restrictions on rare-earth exports, including a possible outright ban.
— CNBC's Luke Fountain and The Associated Press contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/27/trump-chip-export-control-bill.html",
    publishedAt: "2026-12-27T22:58:31+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "lawmakers-recoil-from-potential-war-with-5157c770",
    title: "Lawmakers recoil from potential war with Cuba, as Trump intensifies threats",
    titleJa: "Lawmakers recoil from potential war with Cuba, as Trump intensifies threats",
    summaryJa: "Democrats, who will assume power in the House and Senate next week, would forcefully push back on any new military conflicts.",
    bodyOriginal: `Bipartisan lawmakers are recoiling from a potential war with Cuba, as President Donald Trump continues to escalate threats against the Caribbean nation.
Trump has dangled the prospect of military action against Cuba, a longtime U.S. adversary, for months. Recent aircraft and warship movements to the Caribbean have sparked speculation that the president could soon order an assault.
Trump on Sunday escalated his rhetoric further, suggesting that an action could be imminent.
"We have a chance to free Cuba," Trump said in an interview with Fox News. The president also reportedly said its communist-led government is building more drones and missiles across the country.
The potential military action comes a week before Democrats assume control of the House and Senate. Democrats ran opposed to the Iran war, which Trump started last February.
"Wars of choice have consequences even ones against small countries like Cuba. Men and women in uniform will die. Innocent civilians will die," said Sen. Ruben Gallego, D-Ariz., in a social media post. "There are lot of key board warriors that haven't seen or felt it first hand. It is not worth it for a war of choice."
Gallego is a combat veteran of the Iraq War.
"Cuba's communist regime jails critics, silences the press, and lets its people go hungry. It must end," said Democratic Rep. Josh Gottheimer of New Jersey, a moderate. "But with no imminent threat to Americans, the answer is economic and diplomatic pressure, not military force."
Some Republicans, too, have demanded more from the administration if it is going to launch military action against Cuba.
"A preemptive attack on Cuba should be approved by Congress unless there is an imminent threat to the United States," said Sen. Bill Cassidy, R-La., who will leave office in January after losing his primary to a Trump-backed challenger. "There has been zero effort to make the case that Cuba represents a significant national security risk to the U.S."
Sen. Rand Paul, R-Ky., who has opposed the Iran war, said on social media: "Can we not start a new war please, some of us are still trying to stop the last one."
The Wall Street Journal reported on Wednesday that Trump is considering options, including proposals that involve killing or capturing senior political leaders in Cuba or an assault on some of its military defenses.`,
    bodyJa: `Bipartisan lawmakers are recoiling from a potential war with Cuba, as President Donald Trump continues to escalate threats against the Caribbean nation.
Trump has dangled the prospect of military action against Cuba, a longtime U.S. adversary, for months. Recent aircraft and warship movements to the Caribbean have sparked speculation that the president could soon order an assault.
Trump on Sunday escalated his rhetoric further, suggesting that an action could be imminent.
"We have a chance to free Cuba," Trump said in an interview with Fox News. The president also reportedly said its communist-led government is building more drones and missiles across the country.
The potential military action comes a week before Democrats assume control of the House and Senate. Democrats ran opposed to the Iran war, which Trump started last February.
"Wars of choice have consequences even ones against small countries like Cuba. Men and women in uniform will die. Innocent civilians will die," said Sen. Ruben Gallego, D-Ariz., in a social media post. "There are lot of key board warriors that haven't seen or felt it first hand. It is not worth it for a war of choice."
Gallego is a combat veteran of the Iraq War.
"Cuba's communist regime jails critics, silences the press, and lets its people go hungry. It must end," said Democratic Rep. Josh Gottheimer of New Jersey, a moderate. "But with no imminent threat to Americans, the answer is economic and diplomatic pressure, not military force."
Some Republicans, too, have demanded more from the administration if it is going to launch military action against Cuba.
"A preemptive attack on Cuba should be approved by Congress unless there is an imminent threat to the United States," said Sen. Bill Cassidy, R-La., who will leave office in January after losing his primary to a Trump-backed challenger. "There has been zero effort to make the case that Cuba represents a significant national security risk to the U.S."
Sen. Rand Paul, R-Ky., who has opposed the Iran war, said on social media: "Can we not start a new war please, some of us are still trying to stop the last one."
The Wall Street Journal reported on Wednesday that Trump is considering options, including proposals that involve killing or capturing senior political leaders in Cuba or an assault on some of its military defenses.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/27/lawmakers-recoil-from-potential-war-with-cuba-as-trump-intensifies-threats.html",
    publishedAt: "2026-12-27T22:45:36+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "serbia-s-student-led-movement-declares-v-a6be9054",
    title: "Serbia's student-led movement declares victory in presidential election",
    titleJa: "Serbia's student-led movement declares victory in presidential election",
    summaryJa: "Student List candidate Radomir Saičić secured 83.7% of the vote, according to preliminary data from pollster CRTA.",
    bodyOriginal: `Serbia's student-led movement declares victory in presidential election
- Published
Serbia's student led-movement has declared victory in the country's presidential election, with preliminary results showing their candidate, Radomir Saičić, winning more than 80% of the vote.
The Student List said their data showed Saičić won 86.6% of the vote, while pollster CRTA said his share was 83.7%.
Sunday's vote was held to decide who would replace long-time nationalist leader Aleksandar Vučić, who quit the post to stand in October's parliamentary vote in which he was ousted by Student List.
Turnout in the election was 33.2%, according to CRTA - considerably lower than in October's parliamentary elections.
"I sincerely believe that everyone who voted today, whether for me or another candidate, wanted a better and more beautiful Serbia," Saičić said after the announcement.
Campaigning had been overshadowed by the devastating blast earlier this month at Serbia's Prva Iskra explosives factory at Barič in which 20 people were killed and 1,800 were injured.
Outgoing interior minister Ivica Dačić, who has played a high-profile role in the caretaker government's response to the blast, was among those vying with Saičić for the role.
Dačić, the Socialist Party leader and a long-time coalition partner of Vučić, stood without his backing and won 9.2% of the vote, according to CRTA.
Vučić's SNS did not field a candidate in protest against what he complained was the political persecution the party has faced since losing power.
Boguljub Karić, a wealthy businessman and former telecoms chief, also stood in the presidential election, winning 4.1%.
Serbia's president serves a five-year term in a largely ceremonial role but nominates prime ministers and commands the armed forces.
The munitions factory at the centre of the 12 December explosion was one of the few in Europe that still produces TNT and Serbian officials have not ruled out sabotage.
Russia has categorically denied involvement, contradicting a US media report that suggested US intelligence believed Russia's GRU military intelligence was behind it.
Ensuring a full and transparent investigation into the Barič blast will be one of the next government's biggest challenges.
Saičić, who wants to speed up Serbia's accession towards the EU, said on Friday it was wrong to speculate too soon about who may be to blame for the blast, and that he wanted to wait for the preliminary results of an investigation.
If the tragedy is confirmed as anything more than a terrible accident, Serbia's new leaders will be plunged straight into a period of geopolitical uncertainty.
The student movement that toppled Vučić and his party's 14 years of political dominance began as a wave of protests demanding accountability for another disaster, the Novi Sad railway station canopy collapse in November 2024 that claimed 16 lives.
After two years of investigations, 13 people have been accused of criminal responsibility, but no trial date has yet been set.
Dejan Šoškić, whom Student List members voted to become their prime minister-elect earlier this week following their victory in the recent parliamentary elections, was among those casting his vote on Sunday.
"I am glad to see that democracy is returning to our country," Šoškić told reporters afterwards.
"Today, Serbia is confirming its democratic path. We have a chance to organise our country as it deserves."
Šoškić still needs parliamentary approval in order to take office.
- Published6 days ago`,
    bodyJa: `Serbia's student-led movement declares victory in presidential election
- Published
Serbia's student led-movement has declared victory in the country's presidential election, with preliminary results showing their candidate, Radomir Saičić, winning more than 80% of the vote.
The Student List said their data showed Saičić won 86.6% of the vote, while pollster CRTA said his share was 83.7%.
Sunday's vote was held to decide who would replace long-time nationalist leader Aleksandar Vučić, who quit the post to stand in October's parliamentary vote in which he was ousted by Student List.
Turnout in the election was 33.2%, according to CRTA - considerably lower than in October's parliamentary elections.
"I sincerely believe that everyone who voted today, whether for me or another candidate, wanted a better and more beautiful Serbia," Saičić said after the announcement.
Campaigning had been overshadowed by the devastating blast earlier this month at Serbia's Prva Iskra explosives factory at Barič in which 20 people were killed and 1,800 were injured.
Outgoing interior minister Ivica Dačić, who has played a high-profile role in the caretaker government's response to the blast, was among those vying with Saičić for the role.
Dačić, the Socialist Party leader and a long-time coalition partner of Vučić, stood without his backing and won 9.2% of the vote, according to CRTA.
Vučić's SNS did not field a candidate in protest against what he complained was the political persecution the party has faced since losing power.
Boguljub Karić, a wealthy businessman and former telecoms chief, also stood in the presidential election, winning 4.1%.
Serbia's president serves a five-year term in a largely ceremonial role but nominates prime ministers and commands the armed forces.
The munitions factory at the centre of the 12 December explosion was one of the few in Europe that still produces TNT and Serbian officials have not ruled out sabotage.
Russia has categorically denied involvement, contradicting a US media report that suggested US intelligence believed Russia's GRU military intelligence was behind it.
Ensuring a full and transparent investigation into the Barič blast will be one of the next government's biggest challenges.
Saičić, who wants to speed up Serbia's accession towards the EU, said on Friday it was wrong to speculate too soon about who may be to blame for the blast, and that he wanted to wait for the preliminary results of an investigation.
If the tragedy is confirmed as anything more than a terrible accident, Serbia's new leaders will be plunged straight into a period of geopolitical uncertainty.
The student movement that toppled Vučić and his party's 14 years of political dominance began as a wave of protests demanding accountability for another disaster, the Novi Sad railway station canopy collapse in November 2024 that claimed 16 lives.
After two years of investigations, 13 people have been accused of criminal responsibility, but no trial date has yet been set.
Dejan Šoškić, whom Student List members voted to become their prime minister-elect earlier this week following their victory in the recent parliamentary elections, was among those casting his vote on Sunday.
"I am glad to see that democracy is returning to our country," Šoškić told reporters afterwards.
"Today, Serbia is confirming its democratic path. We have a chance to organise our country as it deserves."
Šoškić still needs parliamentary approval in order to take office.
- Published6 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw2447qzr0vro?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T21:08:48+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1e69/live/55fcc310-0234-11f2-83aa-1be806eb3ef7.jpg",
    readTime: 9,
  },
  {
    id: "rail-passengers-in-parts-of-uk-urged-not-9baaeb0a",
    title: "Rail passengers in parts of UK urged not to travel due to disruption and 'extremely busy' services",
    titleJa: "Rail passengers in parts of UK urged not to travel due to disruption and 'extremely busy' services",
    summaryJa: "Rail authorities have warned of \"severe disruption\" on popular routes in northern England and into Scotland.",
    bodyOriginal: `Rail passengers in parts of UK urged not to travel due to disruption and 'extremely busy' services
- Published
Rail passengers have been asked not to travel in northern England on Sunday with "severe disruption" expected.
National Rail and London North Eastern Railway (LNER) have issued advisories warning of "extremely busy" services in the region and routes into Scotland.
The problems have been caused by a mixture of staffing shortages, engineering works and industrial action.
The date 27 December is already a traditionally busy day on the roads and railways with festive travellers on the move between their Christmas and New Year's Eve plans.
Some services were already encountering delays by Sunday lunchtime, with LNER's website listing 26 services with either minor delays or alterations and 15 Northern services between Manchester Piccadilly and Crewe axed.
National Rail said the East Coast Mainline between Doncaster, York, Darlington, Newcastle and Edinburgh, and services in the north west of England, would be particularly disrupted.
The agency added: "Where problems are expected, trains will be significantly disrupted and trains that do run are expected to be extremely busy, and we strongly advise you to avoid travelling if you can."
LNER, which runs inter-city services between London and Edinburgh, said: "Our services are expected to be exceptionally busy today, and it has been advised to avoid travel if possible."
An LNER spokesperson told BBC News it was still running a full timetable, adding: "Reduced services with other train operators mean we are expecting significantly more customers on board than originally anticipated."
Tickets for LNER dated 27 December can be used until and including 30 December, the rail operator said.
Earlier this weekend, some passengers reported on social media that LNER had stopped selling tickets for trains on the popular route because of overcrowding concerns.
Analysis by the BBC on Sunday morning showed all rail tickets between Edinburgh and London and vice versa unavailable and listed as a "full train" throughout Monday, with many Lumo services were also showing as full. Some were available to book later in the day.
CrossCountry and Northern services are expected to face problems too because of train crew availability, with tickets able to be used at different times.
Parts of the rail industry still rely heavily on staff overtime shifts on Sundays, which can contribute to shortages on these days.
Among the other issues:
CrossCountry said "most" services on its Bristol to Plymouth route will not run
Only "some" Crosscountry services will run on routes between Edinburgh and Derby via Newcastle, Leeds, Sheffield; Manchester and Birmingham; Derby and Bristol; and Birmingham and Bristol
Disruption from Nottingham to Coleshill Parkway and Cardiff, with rail replacement buses between Coleshill Parkway and Birmingham New Street
Birmingham New Street station is completely shut until 29 December because of Network Rail engineering works
Only a very limited number of TransPennine Express services will operate while members of the Rail, Maritime and Transport union take industrial action on 27 December and 31 December over pay and conditions
Services at London's Paddington station will be affected until Monday 4 January, with no Great Western Railway trains to or from the station before then
Further planned disruption over the festive period is listed here.
Some passengers complained on social media of "standing room only" on services as far south as the South Western Railway route from Exeter to London Waterloo on Sunday.
In the affected area in the north of England, HR consultant Sam Dickinson complained of "disgraceful service" from Northern as "over 50 people on the platform [were] refused entry" for a Newcastle-bound service.
Another passenger said he had been forced to stand for two hours on an LNER train having paid a £75 fare.
Joel James, who was on a standing room only LNER train from Newcastle to York, told the BBC: "It was extremely busy. All the CrossCountry and Transpennine Express services were cancelled so everyone had to get the LNER trains... there were four or five train loads on one train.
"The staff were great though, and only about a 20 minute delay. But it's not great for one of the busiest travel days of the year."
Sam Woolley, director of operations at industry body the Rail Delivery Group, apologised for any disruption and urged passengers to avoid travelling if possible on affected routes on Sunday.
"If you do need to travel, please check your journey before setting off using NationalRail.co.uk or your train operator's website," he added.
Get in touch
Are you experiencing disruption? Share your story.
- Published11 hours ago
- Published4 days ago`,
    bodyJa: `Rail passengers in parts of UK urged not to travel due to disruption and 'extremely busy' services
- Published
Rail passengers have been asked not to travel in northern England on Sunday with "severe disruption" expected.
National Rail and London North Eastern Railway (LNER) have issued advisories warning of "extremely busy" services in the region and routes into Scotland.
The problems have been caused by a mixture of staffing shortages, engineering works and industrial action.
The date 27 December is already a traditionally busy day on the roads and railways with festive travellers on the move between their Christmas and New Year's Eve plans.
Some services were already encountering delays by Sunday lunchtime, with LNER's website listing 26 services with either minor delays or alterations and 15 Northern services between Manchester Piccadilly and Crewe axed.
National Rail said the East Coast Mainline between Doncaster, York, Darlington, Newcastle and Edinburgh, and services in the north west of England, would be particularly disrupted.
The agency added: "Where problems are expected, trains will be significantly disrupted and trains that do run are expected to be extremely busy, and we strongly advise you to avoid travelling if you can."
LNER, which runs inter-city services between London and Edinburgh, said: "Our services are expected to be exceptionally busy today, and it has been advised to avoid travel if possible."
An LNER spokesperson told BBC News it was still running a full timetable, adding: "Reduced services with other train operators mean we are expecting significantly more customers on board than originally anticipated."
Tickets for LNER dated 27 December can be used until and including 30 December, the rail operator said.
Earlier this weekend, some passengers reported on social media that LNER had stopped selling tickets for trains on the popular route because of overcrowding concerns.
Analysis by the BBC on Sunday morning showed all rail tickets between Edinburgh and London and vice versa unavailable and listed as a "full train" throughout Monday, with many Lumo services were also showing as full. Some were available to book later in the day.
CrossCountry and Northern services are expected to face problems too because of train crew availability, with tickets able to be used at different times.
Parts of the rail industry still rely heavily on staff overtime shifts on Sundays, which can contribute to shortages on these days.
Among the other issues:
CrossCountry said "most" services on its Bristol to Plymouth route will not run
Only "some" Crosscountry services will run on routes between Edinburgh and Derby via Newcastle, Leeds, Sheffield; Manchester and Birmingham; Derby and Bristol; and Birmingham and Bristol
Disruption from Nottingham to Coleshill Parkway and Cardiff, with rail replacement buses between Coleshill Parkway and Birmingham New Street
Birmingham New Street station is completely shut until 29 December because of Network Rail engineering works
Only a very limited number of TransPennine Express services will operate while members of the Rail, Maritime and Transport union take industrial action on 27 December and 31 December over pay and conditions
Services at London's Paddington station will be affected until Monday 4 January, with no Great Western Railway trains to or from the station before then
Further planned disruption over the festive period is listed here.
Some passengers complained on social media of "standing room only" on services as far south as the South Western Railway route from Exeter to London Waterloo on Sunday.
In the affected area in the north of England, HR consultant Sam Dickinson complained of "disgraceful service" from Northern as "over 50 people on the platform [were] refused entry" for a Newcastle-bound service.
Another passenger said he had been forced to stand for two hours on an LNER train having paid a £75 fare.
Joel James, who was on a standing room only LNER train from Newcastle to York, told the BBC: "It was extremely busy. All the CrossCountry and Transpennine Express services were cancelled so everyone had to get the LNER trains... there were four or five train loads on one train.
"The staff were great though, and only about a 20 minute delay. But it's not great for one of the busiest travel days of the year."
Sam Woolley, director of operations at industry body the Rail Delivery Group, apologised for any disruption and urged passengers to avoid travelling if possible on affected routes on Sunday.
"If you do need to travel, please check your journey before setting off using NationalRail.co.uk or your train operator's website," he added.
Get in touch
Are you experiencing disruption? Share your story.
- Published11 hours ago
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c3qjjvvqk0zqo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T19:16:26+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/669c/live/833696e0-01e8-11f2-b488-ff1f5519e1dd.jpg",
    readTime: 10,
  },
  {
    id: "the-stock-market-hasn-t-bottomed-yet-her-eac27bb1",
    title: "The stock market hasn’t bottomed yet. Here’s why I’m buying anyway.",
    titleJa: "The stock market hasn’t bottomed yet. Here’s why I’m buying anyway.",
    summaryJa: "Why I buy stocks when the VIX spikes above 30, even when the warning signs suggest more downside ahead",
    bodyOriginal: `Why I buy stocks when the VIX spikes above 30, even when the warning signs suggest more downside ahead`,
    bodyJa: `Why I buy stocks when the VIX spikes above 30, even when the warning signs suggest more downside ahead`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/the-stock-market-hasnt-bottomed-yet-heres-why-im-buying-anyway-aa98ac39?mod=mw_rss_topstories",
    publishedAt: "2026-12-27T18:29:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-70688151",
    readTime: 2,
  },
  {
    id: "i-work-full-time-i-have-a-4-000-a-month-beca76c2",
    title: "‘I work full time’: I have a $4,000-a-month income and $146,000 in debt. At 69, how do I dig myself out of this hole?",
    titleJa: "‘I work full time’: I have a $4,000-a-month income and $146,000 in debt. At 69, how do I dig myself out of this hole?",
    summaryJa: "“I have $164,000 in equity in my home and own a piece of land valued at $60,000.”",
    bodyOriginal: `“I have $164,000 in equity in my home and own a piece of land valued at $60,000.”`,
    bodyJa: `“I have $164,000 in equity in my home and own a piece of land valued at $60,000.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/i-work-full-time-im-69-have-a-4-000-a-month-income-and-146-000-in-debt-how-do-i-recover-5d2af4ac?mod=mw_rss_topstories",
    publishedAt: "2026-12-27T16:45:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-83587290",
    readTime: 2,
  },
  {
    id: "historic-paris-bhv-department-store-clos-fe43ff05",
    title: "Historic Paris BHV department store closes after 170 years",
    titleJa: "Historic Paris BHV department store closes after 170 years",
    summaryJa: "The closure of the famous store, which opened in 1856, follows years of difficulties and recent failed takeover bids.",
    bodyOriginal: `Historic Paris BHV department store closes after 170 years
- Published
One of the most famous department stores in Paris, the BHV Marais, is closing its doors permanently on Sunday after 170 years in business.
The flagship store - known for selling a vast range of goods, from luxury pens to practical kitchen utensils - will close at 19:00 local time (18:00 GMT), as will its suburban branch in Le Chesnay-Rocquencourt.
The company was placed under restructuring proceedings in November, and no takeover bids met the necessary conditions.
A former regular customer, Marie-Hélène Ferbours, told the AFP news agency that a part of France was disappearing as "these department stores are going up in smoke".
Farid, 70, has been a BHV customer since childhood, according to Franceinfo.
He told the media outlet: "People used to say to each other: 'Ah, we have to go to BHV! You're always going to get something because there are a thousand and one things there.'"
As well as the Marais store, BHV Parly 2 - its suburban branch in Le Chesnay-Rocquencourt - will also close at the same time.
Other regional stores, which are operated by a different company, Société des Grands Magasins (SGM), remain open.
BHV (which stands for Bazar de l'Hôtel de Ville or City Hall Bazaar) first opened in 1856. It was founded by Xavier Ruel, a tanner's son and street hawker.
Branded "the cheapest in all Paris", BHV initially specialised in tools and hardware, but branched out into men's and women's clothing, furniture, lighting, tableware and stationery.
Ruel's family continued running the business after his death in 1900. In 1991, the store was acquired by the Galeries Lafayette group, which sold the business to SGM in 2023.
In 2025, BHV was caught up in a controversy over a partnership with Shein, which allowed the Chinese fast-fashion giant to open its first permanent physical store in the world.
The department store had faced difficulties for some years. After SGM sold the two Paris-area stores at a loss in June 2026 to several of its executives, a turnaround plan intended to rescue the company was announced.
But this ran into cash-flow problems and ultimately failed to revive the business.
Unable to pay its debts, the company was placed under restructuring proceedings by a Paris court in November.
Potential takeover bids were due to be examined at a hearing on 18 December, but none ultimately met the necessary conditions.
- Published5 November 2025`,
    bodyJa: `Historic Paris BHV department store closes after 170 years
- Published
One of the most famous department stores in Paris, the BHV Marais, is closing its doors permanently on Sunday after 170 years in business.
The flagship store - known for selling a vast range of goods, from luxury pens to practical kitchen utensils - will close at 19:00 local time (18:00 GMT), as will its suburban branch in Le Chesnay-Rocquencourt.
The company was placed under restructuring proceedings in November, and no takeover bids met the necessary conditions.
A former regular customer, Marie-Hélène Ferbours, told the AFP news agency that a part of France was disappearing as "these department stores are going up in smoke".
Farid, 70, has been a BHV customer since childhood, according to Franceinfo.
He told the media outlet: "People used to say to each other: 'Ah, we have to go to BHV! You're always going to get something because there are a thousand and one things there.'"
As well as the Marais store, BHV Parly 2 - its suburban branch in Le Chesnay-Rocquencourt - will also close at the same time.
Other regional stores, which are operated by a different company, Société des Grands Magasins (SGM), remain open.
BHV (which stands for Bazar de l'Hôtel de Ville or City Hall Bazaar) first opened in 1856. It was founded by Xavier Ruel, a tanner's son and street hawker.
Branded "the cheapest in all Paris", BHV initially specialised in tools and hardware, but branched out into men's and women's clothing, furniture, lighting, tableware and stationery.
Ruel's family continued running the business after his death in 1900. In 1991, the store was acquired by the Galeries Lafayette group, which sold the business to SGM in 2023.
In 2025, BHV was caught up in a controversy over a partnership with Shein, which allowed the Chinese fast-fashion giant to open its first permanent physical store in the world.
The department store had faced difficulties for some years. After SGM sold the two Paris-area stores at a loss in June 2026 to several of its executives, a turnaround plan intended to rescue the company was announced.
But this ran into cash-flow problems and ultimately failed to revive the business.
Unable to pay its debts, the company was placed under restructuring proceedings by a Paris court in November.
Potential takeover bids were due to be examined at a hearing on 18 December, but none ultimately met the necessary conditions.
- Published5 November 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c60rrq5gnxpro?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T16:09:39+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/797d/live/de2d4030-020b-11f2-8513-c3d68b3d46ba.jpg",
    readTime: 6,
  },
  {
    id: "iran-s-nuclear-activities-are-stronger-t-dd711453",
    title: "Iran's nuclear activities are 'stronger than before,' atomic energy chief says",
    titleJa: "Iran's nuclear activities are 'stronger than before,' atomic energy chief says",
    summaryJa: "The head of the Atomic Energy Organization of Iran said his country has no plans on allowing in international inspectors.",
    bodyOriginal: `Iran's nuclear activities have continued despite U.S.-led attacks, the head of the country's Atomic Energy Organization was quoted as saying Sunday.
"Without a doubt, the acceleration of the country's nuclear industry activities has not slowed down, and the volume of activities has not decreased," the country's state-backed Islamic Republic News Agency quoted Mohammad Eslami, vice president and head of the Atomic Energy Organization of Iran, as saying.
"Without any doubt, we are stronger than before and we will continue on our path," Eslami said, according to a Google translation of IRNA's report.
Iran has long claimed that its nuclear program is for peaceful purposes. But Western countries and Israel have accused it of pursuing nuclear weapons.
During his first term in office, U.S. President Donald Trump scrapped the Joint Comprehensive Plan of Action, which was agreed to in 2015 under the Obama administration, calling it "an embarrassment" to him as a U.S. citizen.
Trump said last year that U.S. military strikes in June 2025 had "totally obliterated" Iran's nuclear program.
Inspections on hold
Reza Najafi, Iran's ambassador to the U.N.'s nuclear watchdog, the International Atomic Energy Agency (IAEA), said in March that U.S. and Israeli airstrikes had targeted the Natanz nuclear facility at the start of the current war that began on Feb. 28.
In June, the head of the IAEA, Rafael Grossi, said that an interim peace deal between the U.S. and Iran signed that month gave the organization's inspectors access to Iran's nuclear sites. The June agreement broke down weeks after it was signed.
Eslami said there are no plans to allow international inspectors into Iranian nuclear facilities.
"In all inspections, there are written arrangements and the manner of inspection must be approved, determined and agreed upon. In other words, the institution that is visited and inspected must agree on the inspection arrangements," IRNA quoted Eslami as saying.
"There are no such arrangements for wartime conditions and military attacks."
Eslami also said Iran and Russia are cooperating to design and build small-scale nuclear reactors to supply electricity to areas facing shortages.
"Fortunately, Iran-Russia cooperation is a mutual and balanced cooperation; meaning that the Atomic Energy Organization of Iran has achievements that Russia needs, and the relations between the two countries are strategic and expanding," Eslami said.`,
    bodyJa: `Iran's nuclear activities have continued despite U.S.-led attacks, the head of the country's Atomic Energy Organization was quoted as saying Sunday.
"Without a doubt, the acceleration of the country's nuclear industry activities has not slowed down, and the volume of activities has not decreased," the country's state-backed Islamic Republic News Agency quoted Mohammad Eslami, vice president and head of the Atomic Energy Organization of Iran, as saying.
"Without any doubt, we are stronger than before and we will continue on our path," Eslami said, according to a Google translation of IRNA's report.
Iran has long claimed that its nuclear program is for peaceful purposes. But Western countries and Israel have accused it of pursuing nuclear weapons.
During his first term in office, U.S. President Donald Trump scrapped the Joint Comprehensive Plan of Action, which was agreed to in 2015 under the Obama administration, calling it "an embarrassment" to him as a U.S. citizen.
Trump said last year that U.S. military strikes in June 2025 had "totally obliterated" Iran's nuclear program.
Inspections on hold
Reza Najafi, Iran's ambassador to the U.N.'s nuclear watchdog, the International Atomic Energy Agency (IAEA), said in March that U.S. and Israeli airstrikes had targeted the Natanz nuclear facility at the start of the current war that began on Feb. 28.
In June, the head of the IAEA, Rafael Grossi, said that an interim peace deal between the U.S. and Iran signed that month gave the organization's inspectors access to Iran's nuclear sites. The June agreement broke down weeks after it was signed.
Eslami said there are no plans to allow international inspectors into Iranian nuclear facilities.
"In all inspections, there are written arrangements and the manner of inspection must be approved, determined and agreed upon. In other words, the institution that is visited and inspected must agree on the inspection arrangements," IRNA quoted Eslami as saying.
"There are no such arrangements for wartime conditions and military attacks."
Eslami also said Iran and Russia are cooperating to design and build small-scale nuclear reactors to supply electricity to areas facing shortages.
"Fortunately, Iran-Russia cooperation is a mutual and balanced cooperation; meaning that the Atomic Energy Organization of Iran has achievements that Russia needs, and the relations between the two countries are strategic and expanding," Eslami said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/27/irans-nuclear-activities-stronger-than-before-atomic-energy-chief.html",
    publishedAt: "2026-12-27T13:42:06+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 6,
  },
  {
    id: "el-ni-o-linked-heatwave-in-bolivia-kills-78d6415c",
    title: "El Niño-linked heatwave in Bolivia kills 13, president says",
    titleJa: "El Niño-linked heatwave in Bolivia kills 13, president says",
    summaryJa: "President Rodrigo Paz says he's \"deeply saddened\" by the deaths, as temperatures reached 40C.",
    bodyOriginal: `El Niño-linked heatwave in Bolivia kills 13, president says
- Published
Thirteen people have died as a result of a heatwave in southern Bolivia linked to this year's intense El Niño phenomenon, the country's president says.
President Rodrigo Paz said he was "deeply saddened" by the deaths in the region of Tarija, where temperatures reached 40C in the past week.
At the same time, heavy rainfall in the Bolivian capital, La Paz, has caused rivers to overflow, resulting in floods that killed nine people, he said.
The weather extremes in the South American nation, facilitated by its diverse geography, show the varied influence that the same El Niño can have on weather patterns.
This year's record El Niño - a periodic warming of sea surface temperatures in the Pacific - has already caused flooding and landslides in the mountainous Andes region, while having wider effects on weather systems around the globe.
Eight of the 13 people killed by extreme heat in southern Bolivia were in Bermejo, including homeless people, according to state news agency ABI. The other five were in Villa Montes, including elderly people with health conditions.
Temperatures in Tarija are expected to fall this week but are still forecast to reach 30C on 30 December, according to BBC Weather.
Paz said he was "deeply saddened" by the deaths and offered his "embrace and deepest condolences" to the families.
The regional health department said it had strengthened medical services at public hospitals and advised residents to stay properly hydrated.
In the western La Paz region, heavy rainfall has affected about 2,000 families, Governor Luis Revilla said on Saturday. Authorities have declared a state of disaster.
Rainfall and rising river levels have also damaged homes, crops, infrastructure and transport routes, leaving communities cut off, according to ABI.
Paz said Bolivia's defence ministry was delivering food supplies to affected communities, while rescuers would continue searching for a three-year-old boy who had gone missing.
It comes after a flash flood trapped 28 workers in a gold mine near La Paz, killing one person. Another was able to escape and the remaining 26 were rescued.
Meanwhile, landslides caused by heavy rain in neighbouring Peru have killed dozens in recent weeks.
The unusually warm surface water that typifies an El Niño pushes more energy and moisture into the atmosphere, affecting and intensifying weather patterns in different ways.
This causes increased precipitation when that moisture is released from the atmosphere. But the extra heat released into the atmosphere from the warmer waters can also make heatwaves more likely.
Related topics
- Published10 December
- Published3 December
- Published3 days ago
- Published18 December`,
    bodyJa: `El Niño-linked heatwave in Bolivia kills 13, president says
- Published
Thirteen people have died as a result of a heatwave in southern Bolivia linked to this year's intense El Niño phenomenon, the country's president says.
President Rodrigo Paz said he was "deeply saddened" by the deaths in the region of Tarija, where temperatures reached 40C in the past week.
At the same time, heavy rainfall in the Bolivian capital, La Paz, has caused rivers to overflow, resulting in floods that killed nine people, he said.
The weather extremes in the South American nation, facilitated by its diverse geography, show the varied influence that the same El Niño can have on weather patterns.
This year's record El Niño - a periodic warming of sea surface temperatures in the Pacific - has already caused flooding and landslides in the mountainous Andes region, while having wider effects on weather systems around the globe.
Eight of the 13 people killed by extreme heat in southern Bolivia were in Bermejo, including homeless people, according to state news agency ABI. The other five were in Villa Montes, including elderly people with health conditions.
Temperatures in Tarija are expected to fall this week but are still forecast to reach 30C on 30 December, according to BBC Weather.
Paz said he was "deeply saddened" by the deaths and offered his "embrace and deepest condolences" to the families.
The regional health department said it had strengthened medical services at public hospitals and advised residents to stay properly hydrated.
In the western La Paz region, heavy rainfall has affected about 2,000 families, Governor Luis Revilla said on Saturday. Authorities have declared a state of disaster.
Rainfall and rising river levels have also damaged homes, crops, infrastructure and transport routes, leaving communities cut off, according to ABI.
Paz said Bolivia's defence ministry was delivering food supplies to affected communities, while rescuers would continue searching for a three-year-old boy who had gone missing.
It comes after a flash flood trapped 28 workers in a gold mine near La Paz, killing one person. Another was able to escape and the remaining 26 were rescued.
Meanwhile, landslides caused by heavy rain in neighbouring Peru have killed dozens in recent weeks.
The unusually warm surface water that typifies an El Niño pushes more energy and moisture into the atmosphere, affecting and intensifying weather patterns in different ways.
This causes increased precipitation when that moisture is released from the atmosphere. But the extra heat released into the atmosphere from the warmer waters can also make heatwaves more likely.
Related topics
- Published10 December
- Published3 December
- Published3 days ago
- Published18 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c3y0085rxvlko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T13:34:38+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/780b/live/dab3a470-01f8-11f2-857b-116d6e26972c.jpg",
    readTime: 7,
  },
  {
    id: "two-women-killed-by-intercepted-houthi-m-444fcb21",
    title: "Two women killed by intercepted Houthi missile debris in Riyadh, officials say",
    titleJa: "Two women killed by intercepted Houthi missile debris in Riyadh, officials say",
    summaryJa: "The deaths are the first in the Saudi capital as a consequence of fighting with the Iran-backed rebel group since October.",
    bodyOriginal: `Two women killed by intercepted Houthi missile debris in Riyadh, officials say
- Published
Two women have been killed by falling debris from an intercepted Houthi missile in Riyadh, Saudi Arabia's civil defence agency has said.
One was Egyptian and the other Syrian, it said, adding that 24 others were injured by the shrapnel, including eight Saudi citizens. Civilian infrastructure suffered "limited" damage, authorities said.
The deaths, which occurred on Saturday, are the first reported in the Saudi capital since October related to ongoing fighting between the country and Iran-backed Yemeni militant group.
Houthi spokesman Yahya Sarea claimed that it successfully hit two power stations in the city, as well as a target in Khamis Mushait, which has not been officially confirmed.
The Saudi civil defence agency said that among the injured were people of Yemeni, Syrian, Egyptian, Bangladeshi, Filipino, Indian and Ethiopian nationality.
"Authorities responded to the incident immediately," it added.
The Houthis have been launching attacks on targets across Saudi Arabia as part of a fresh wave of fighting with a Saudi-led coalition tasked with defeating the separatist group, which controls most of Yemen's north-west.
While shrapnel from two intercepted ballistic missiles damaged Riyadh's Kingdom Tower and injured 13 earlier this month, the last deadly attack on the Saudi capital was on 8 October, when three Saudi nationals were killed in strikes on its airport.
Earlier that week, three more people were killed in two separate attacks on two different airports.
The Houthis say they are retaliating for what they call a Saudi blockade of their territory, as well as strikes on the Yemeni capital, Sanaa.
Sarea said on Saturday that Saudi warplanes had launched 197 air strikes on Sanaa in the prior 24 hours, killing and injuring "dozens".
A Saudi-led coalition has been fighting the Houthis for more than a decade in support of Yemen's internationally recognised government.
Although the conflict had largely been dormant in recent years, fighting has intensified following the outbreak of the Iran war.
An informal ceasefire unravelled in July after the Tehran-backed Houthis announced a "maritime embargo" against Saudi Arabia and began missile and drone attacks on Saudi airports, oil facilities and tankers in the Red Sea.
Related topics
- Published13 October`,
    bodyJa: `Two women killed by intercepted Houthi missile debris in Riyadh, officials say
- Published
Two women have been killed by falling debris from an intercepted Houthi missile in Riyadh, Saudi Arabia's civil defence agency has said.
One was Egyptian and the other Syrian, it said, adding that 24 others were injured by the shrapnel, including eight Saudi citizens. Civilian infrastructure suffered "limited" damage, authorities said.
The deaths, which occurred on Saturday, are the first reported in the Saudi capital since October related to ongoing fighting between the country and Iran-backed Yemeni militant group.
Houthi spokesman Yahya Sarea claimed that it successfully hit two power stations in the city, as well as a target in Khamis Mushait, which has not been officially confirmed.
The Saudi civil defence agency said that among the injured were people of Yemeni, Syrian, Egyptian, Bangladeshi, Filipino, Indian and Ethiopian nationality.
"Authorities responded to the incident immediately," it added.
The Houthis have been launching attacks on targets across Saudi Arabia as part of a fresh wave of fighting with a Saudi-led coalition tasked with defeating the separatist group, which controls most of Yemen's north-west.
While shrapnel from two intercepted ballistic missiles damaged Riyadh's Kingdom Tower and injured 13 earlier this month, the last deadly attack on the Saudi capital was on 8 October, when three Saudi nationals were killed in strikes on its airport.
Earlier that week, three more people were killed in two separate attacks on two different airports.
The Houthis say they are retaliating for what they call a Saudi blockade of their territory, as well as strikes on the Yemeni capital, Sanaa.
Sarea said on Saturday that Saudi warplanes had launched 197 air strikes on Sanaa in the prior 24 hours, killing and injuring "dozens".
A Saudi-led coalition has been fighting the Houthis for more than a decade in support of Yemen's internationally recognised government.
Although the conflict had largely been dormant in recent years, fighting has intensified following the outbreak of the Iran war.
An informal ceasefire unravelled in July after the Tehran-backed Houthis announced a "maritime embargo" against Saudi Arabia and began missile and drone attacks on Saudi airports, oil facilities and tankers in the Red Sea.
Related topics
- Published13 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmrllk3glgp1o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T12:01:12+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/4a14/live/40acc630-01e5-11f2-b488-ff1f5519e1dd.jpg",
    readTime: 6,
  },
  {
    id: "us-ambassador-says-cuba-s-regime-is-shak-549102a5",
    title: "US ambassador says Cuba's regime is 'shaky' as military activity draws attention",
    titleJa: "US ambassador says Cuba's regime is 'shaky' as military activity draws attention",
    summaryJa: "UN ambassador Mike Waltz's remarks come as speculation grows that the US is considering taking military action against its Caribbean neighbour.",
    bodyOriginal: `US ambassador says Cuba's regime is 'shaky' as military activity draws attention
- Published
The US ambassador to the UN has said Cuba's regime is "shaky" and "losing its footing".
Mike Waltz said on Saturday the country was "the most diplomatically isolated that it has ever been", as speculation grows that US President Donald Trump's administration is considering taking military action to topple the communist government there.
The US military said it was conducting "maritime and amphibious training events" in the Caribbean, including near Guantanamo Bay. A US Navy warship was also spotted off the coast of Cuba this week.
Cuban President Miguel Díaz-Canel said his country would not surrender in the face of "the latent danger of aggression".
Footage verified by Reuters shows the USS Hershel "Woody" Williams about 7.5 miles (12km) off the coast of the eastern tip of Cuba as of Thursday morning. It was filmed by a cruise ship passenger.
The BBC confirmed via satellite firm Kpler that a vessel matching the warship's description was at that location at that time. It said the ship was last seen just after 23:00 on Friday to the south-east of Guantanamo Bay.
A spokesperson for US Southern Command told the BBC that activity in the region was part of ongoing training events.
This included "maritime interdiction, personnel recovery, casualty evacuation, among other activities that strengthen the ability of US forces to operate across a range of maritime and amphibious operations against all hemispheric threats", it said.
The Miami Herald also reported that more than a dozen US Air Force aerial refuelling tankers flew to Florida on Friday and Saturday.
Why are tensions high between the US and Cuba right now?
- Published19 hours ago
Trump has repeatedly suggested possible military action in Cuba since returning to office and the successful capture of Venezuelan President Nicolás Maduro in a raid in January.
However, his rhetoric on the Communist island state has ramped up of late.
Earlier this week, he said he would review whether military action was required and make a decision "over the next couple of weeks".
The Trump administration argues the Caribbean nation - just 90 miles (145km) south of Florida - is a national security threat to the US.
Cuba's economy woes have been exacerbated by a US "maximum pressure" campaign that has included sanctions and an effective oil blockade since January.
Much of Cuba's energy relied heavily on Venezuelan imports that have dried up since Maduro's capture, with many other shipments blocked by the US. This has caused nationwide rolling blackouts and worsened food and medicine shortages.
On Saturday, the Dominican Republic announced that it had seized 70,000 gallons of diesel that had been headed to Cuba with the help of US inspectors.
Earlier this week, Trinidad and Tobago withdrew its diplomats from Havana.
"The mythology, the fake propaganda on which it's sustained itself for nearly seven decades is crumbling and falling apart before the eyes of the world," Waltz, the incoming White House press secretary, said in the video posted on social media on Saturday.
Cuban President Díaz-Canel was quoted by state-owned news outlet Granma the same day as saying: "We are fully aware of the challenges we are facing and the latent danger of aggression against the country - a scenario for which we have been preparing - because there will be no surrender and no surprises here."
Cuba's ambassador to the UN, Ernesto Soberón Guzmán, told CBS News, the BBC's US news partner, on Thursday that his country was prepared for potential US military action.
"The US government needs to understand that Cuba is an independent country and sovereign country, and they don't have the right to tell us what we have to do," he said.
Relations between Cuba and the US showed signs of thawing earlier in the year, with the two engaging in several rounds of talks and the CIA director visiting Havana to discuss security concerns.
However, public rhetoric has remained combative.
Trump said last week: "I don't want to be talking about toppling a regime or anybody else right now, but there are some that are going to topple. They're not going to have a choice but to topple."
US Secretary of State Marco Rubio, a Cuban-American, called Havana a "failed state" that "has to change".
While other Cuban-Americans have welcomed the prospect of regime change, some US lawmakers have cautioned against potential military action.
Senator Bill Cassidy, a Republican from Louisiana, argued that the Trump administration had made "zero effort" to prove Cuba was a risk to national security and said he wanted any pre-emptive attack to be approved by Congress.
Senator-elect Abdul El-Sayed, a Democrat from Michigan, called potential US military action "unethical, immoral, unjustifiable and illegal".
Any such action would be "completely in opposition to what the American public told us that they wanted", he said on Saturday.
Additional reporting by the BBC Verify team
Related topics
- Published4 days ago
- Published4 December
- Published21 August`,
    bodyJa: `US ambassador says Cuba's regime is 'shaky' as military activity draws attention
- Published
The US ambassador to the UN has said Cuba's regime is "shaky" and "losing its footing".
Mike Waltz said on Saturday the country was "the most diplomatically isolated that it has ever been", as speculation grows that US President Donald Trump's administration is considering taking military action to topple the communist government there.
The US military said it was conducting "maritime and amphibious training events" in the Caribbean, including near Guantanamo Bay. A US Navy warship was also spotted off the coast of Cuba this week.
Cuban President Miguel Díaz-Canel said his country would not surrender in the face of "the latent danger of aggression".
Footage verified by Reuters shows the USS Hershel "Woody" Williams about 7.5 miles (12km) off the coast of the eastern tip of Cuba as of Thursday morning. It was filmed by a cruise ship passenger.
The BBC confirmed via satellite firm Kpler that a vessel matching the warship's description was at that location at that time. It said the ship was last seen just after 23:00 on Friday to the south-east of Guantanamo Bay.
A spokesperson for US Southern Command told the BBC that activity in the region was part of ongoing training events.
This included "maritime interdiction, personnel recovery, casualty evacuation, among other activities that strengthen the ability of US forces to operate across a range of maritime and amphibious operations against all hemispheric threats", it said.
The Miami Herald also reported that more than a dozen US Air Force aerial refuelling tankers flew to Florida on Friday and Saturday.
Why are tensions high between the US and Cuba right now?
- Published19 hours ago
Trump has repeatedly suggested possible military action in Cuba since returning to office and the successful capture of Venezuelan President Nicolás Maduro in a raid in January.
However, his rhetoric on the Communist island state has ramped up of late.
Earlier this week, he said he would review whether military action was required and make a decision "over the next couple of weeks".
The Trump administration argues the Caribbean nation - just 90 miles (145km) south of Florida - is a national security threat to the US.
Cuba's economy woes have been exacerbated by a US "maximum pressure" campaign that has included sanctions and an effective oil blockade since January.
Much of Cuba's energy relied heavily on Venezuelan imports that have dried up since Maduro's capture, with many other shipments blocked by the US. This has caused nationwide rolling blackouts and worsened food and medicine shortages.
On Saturday, the Dominican Republic announced that it had seized 70,000 gallons of diesel that had been headed to Cuba with the help of US inspectors.
Earlier this week, Trinidad and Tobago withdrew its diplomats from Havana.
"The mythology, the fake propaganda on which it's sustained itself for nearly seven decades is crumbling and falling apart before the eyes of the world," Waltz, the incoming White House press secretary, said in the video posted on social media on Saturday.
Cuban President Díaz-Canel was quoted by state-owned news outlet Granma the same day as saying: "We are fully aware of the challenges we are facing and the latent danger of aggression against the country - a scenario for which we have been preparing - because there will be no surrender and no surprises here."
Cuba's ambassador to the UN, Ernesto Soberón Guzmán, told CBS News, the BBC's US news partner, on Thursday that his country was prepared for potential US military action.
"The US government needs to understand that Cuba is an independent country and sovereign country, and they don't have the right to tell us what we have to do," he said.
Relations between Cuba and the US showed signs of thawing earlier in the year, with the two engaging in several rounds of talks and the CIA director visiting Havana to discuss security concerns.
However, public rhetoric has remained combative.
Trump said last week: "I don't want to be talking about toppling a regime or anybody else right now, but there are some that are going to topple. They're not going to have a choice but to topple."
US Secretary of State Marco Rubio, a Cuban-American, called Havana a "failed state" that "has to change".
While other Cuban-Americans have welcomed the prospect of regime change, some US lawmakers have cautioned against potential military action.
Senator Bill Cassidy, a Republican from Louisiana, argued that the Trump administration had made "zero effort" to prove Cuba was a risk to national security and said he wanted any pre-emptive attack to be approved by Congress.
Senator-elect Abdul El-Sayed, a Democrat from Michigan, called potential US military action "unethical, immoral, unjustifiable and illegal".
Any such action would be "completely in opposition to what the American public told us that they wanted", he said on Saturday.
Additional reporting by the BBC Verify team
Related topics
- Published4 days ago
- Published4 December
- Published21 August`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmn44xd9ndxzo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T08:33:11+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/2a86/live/d0243600-0167-11f2-a655-b7e2774b9899.jpg",
    readTime: 10,
  },
  {
    id: "record-rush-to-court-before-no-fault-evi-2062b7b8",
    title: "Record rush to court before no-fault evictions ended",
    titleJa: "Record rush to court before no-fault evictions ended",
    summaryJa: "No-fault evictions were abolished in May but landlords who had served notice had until 31 July to start court proceedings.",
    bodyOriginal: `Record rush to court before no-fault evictions ended
- Published
Landlords made a record number of court claims to evict tenants without giving a reason ahead of the final deadline for no-fault evictions, figures show.
Ministry of Justice data shows there were 12,156 accelerated possession claims in England and Wales between July and September, up 68% on a year earlier.
London accounted for four in 10 claims with 4,833, up 80% on the same period last year.
A couple ordered to leave the Brent home they have rented from the Church of England for seven years told of how their lives had been left "in limbo". The London Diocese Fund said the house was to be sold.
No-fault evictions under Section 21 of the Housing Act 1988 were abolished in England under the new Renters' Rights Act on 1 May but landlords who had already served notice had until 31 July to start court proceedings.
London's total was the highest since 2015, when no-fault eviction claims were at their previous peak.
The figures count claims not evictions. A claim is a landlord asking a court for their property back and many cases end without a tenant being removed by bailiffs.
Cases filed before the deadline are still going through the courts.
Claims fell after 2015, when new rules made Section 21 notices harder to use and tax changes made buy-to-let less attractive.
London's summer rush to file claims before the grace period ended in July got close to the previous peak but did not pass it, although the national figure did.
Enfield had the most claims of any London borough, with 375, double the number a year earlier. It was followed by Newham with 327, Brent with 310, Barnet with 307 and Ealing with 249.
Among those served with a notice before the deadline were Brent residents Douglas and Wilma Horsburgh.
They had been renting a house in Dollis Hill, north-west London, from the Church of England, specifically the London Diocesan Fund, for seven years and received a Section 21 notice at the end of February.
Wilma had been due to have a hip replacement the following month.
"We felt very intimidated when we first got this notice and it's horrible. It's a real shock, because when we moved here, we did up the house, we've looked after it well," she told BBC London.
"I remember crying a lot, because I was going to have my hip replaced in March and I'd had to cancel it."
She had the operation in July, after her doctor told her not to turn down the next date "no matter what happens".
'In limbo'
Wilma added: "This whole idea that you can just be uprooted at a whim or financial decision is, yeah, it's a bit unjust really.
"It's all very well they got the law changed. But in the meantime, thousands of people have just been dumped."
In October, a judge at Willesden County Court made a possession order on mandatory grounds, meaning the court could not refuse it once the legal requirements were met, and ordered the couple to leave by 24 November. They are still in the house and do not know where they will go.
"Our lives are sort of in limbo at the moment," said Douglas, who is about to start cancer treatment.
"We've started packing up the house, but it's a lot to do and we don't know where we will go."
The property is to be sold, the London Diocese Fund confirmed, saying the couple's tenancy began in December 2019 and had run on a rolling basis since the end of 2024.
It said the two months' notice it served expired on 4 May, and that the property is to be marketed for sale.
It added that its managing agents had contacted utility providers as part of the standard end-of-tenancy process, to tell them the account details would be changing, and that the couple's supply had not been interrupted.
The National Residential Landlords Association has been approached for comment.
Between July and September, no-fault eviction claims more than doubled in 11 of London's 32 boroughs compared with the same period last year, and trebled in Barnet. Richmond upon Thames had the fewest of any borough apart from the City of London, with 36.
The court with the most claims was Clerkenwell and Shoreditch, with 955, up from 580 a year earlier, followed by Edmonton with 648 and Willesden with 592.
No-fault eviction claims had been falling across London through 2025, dropping to 2,338 between January and March this year.
They rose to 3,218 between April and June, when Section 21 was abolished, and then to 4,833 between July and September, when landlords had their last chance to go to court using notices served before the ban.
The rise was similar across England and Wales. Claims were up 16% on a year earlier between April and June, and over the six months from April to September there were 20,723, up 42%.
Since May, landlords have had to give a legal reason, such as rent arrears or wanting to sell, to end a tenancy. It is too early for the figures to show whether claims on these grounds are rising because longer notice periods mean few such cases will have reached court yet.
Listen to the best of BBC Radio London on Sounds and follow BBC London on Facebook, external, X, external and Instagram, external. Send your story ideas to hello.bbclondon@bbc.co.uk, external
- Published6 days ago
- Published13 November 2025
- Published14 August 2025`,
    bodyJa: `Record rush to court before no-fault evictions ended
- Published
Landlords made a record number of court claims to evict tenants without giving a reason ahead of the final deadline for no-fault evictions, figures show.
Ministry of Justice data shows there were 12,156 accelerated possession claims in England and Wales between July and September, up 68% on a year earlier.
London accounted for four in 10 claims with 4,833, up 80% on the same period last year.
A couple ordered to leave the Brent home they have rented from the Church of England for seven years told of how their lives had been left "in limbo". The London Diocese Fund said the house was to be sold.
No-fault evictions under Section 21 of the Housing Act 1988 were abolished in England under the new Renters' Rights Act on 1 May but landlords who had already served notice had until 31 July to start court proceedings.
London's total was the highest since 2015, when no-fault eviction claims were at their previous peak.
The figures count claims not evictions. A claim is a landlord asking a court for their property back and many cases end without a tenant being removed by bailiffs.
Cases filed before the deadline are still going through the courts.
Claims fell after 2015, when new rules made Section 21 notices harder to use and tax changes made buy-to-let less attractive.
London's summer rush to file claims before the grace period ended in July got close to the previous peak but did not pass it, although the national figure did.
Enfield had the most claims of any London borough, with 375, double the number a year earlier. It was followed by Newham with 327, Brent with 310, Barnet with 307 and Ealing with 249.
Among those served with a notice before the deadline were Brent residents Douglas and Wilma Horsburgh.
They had been renting a house in Dollis Hill, north-west London, from the Church of England, specifically the London Diocesan Fund, for seven years and received a Section 21 notice at the end of February.
Wilma had been due to have a hip replacement the following month.
"We felt very intimidated when we first got this notice and it's horrible. It's a real shock, because when we moved here, we did up the house, we've looked after it well," she told BBC London.
"I remember crying a lot, because I was going to have my hip replaced in March and I'd had to cancel it."
She had the operation in July, after her doctor told her not to turn down the next date "no matter what happens".
'In limbo'
Wilma added: "This whole idea that you can just be uprooted at a whim or financial decision is, yeah, it's a bit unjust really.
"It's all very well they got the law changed. But in the meantime, thousands of people have just been dumped."
In October, a judge at Willesden County Court made a possession order on mandatory grounds, meaning the court could not refuse it once the legal requirements were met, and ordered the couple to leave by 24 November. They are still in the house and do not know where they will go.
"Our lives are sort of in limbo at the moment," said Douglas, who is about to start cancer treatment.
"We've started packing up the house, but it's a lot to do and we don't know where we will go."
The property is to be sold, the London Diocese Fund confirmed, saying the couple's tenancy began in December 2019 and had run on a rolling basis since the end of 2024.
It said the two months' notice it served expired on 4 May, and that the property is to be marketed for sale.
It added that its managing agents had contacted utility providers as part of the standard end-of-tenancy process, to tell them the account details would be changing, and that the couple's supply had not been interrupted.
The National Residential Landlords Association has been approached for comment.
Between July and September, no-fault eviction claims more than doubled in 11 of London's 32 boroughs compared with the same period last year, and trebled in Barnet. Richmond upon Thames had the fewest of any borough apart from the City of London, with 36.
The court with the most claims was Clerkenwell and Shoreditch, with 955, up from 580 a year earlier, followed by Edmonton with 648 and Willesden with 592.
No-fault eviction claims had been falling across London through 2025, dropping to 2,338 between January and March this year.
They rose to 3,218 between April and June, when Section 21 was abolished, and then to 4,833 between July and September, when landlords had their last chance to go to court using notices served before the ban.
The rise was similar across England and Wales. Claims were up 16% on a year earlier between April and June, and over the six months from April to September there were 20,723, up 42%.
Since May, landlords have had to give a legal reason, such as rent arrears or wanting to sell, to end a tenancy. It is too early for the figures to show whether claims on these grounds are rising because longer notice periods mean few such cases will have reached court yet.
Listen to the best of BBC Radio London on Sounds and follow BBC London on Facebook, external, X, external and Instagram, external. Send your story ideas to hello.bbclondon@bbc.co.uk, external
- Published6 days ago
- Published13 November 2025
- Published14 August 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqvg2y8lz9pdo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T08:03:38+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1609/live/761b3f00-f8a7-11f1-94a5-a7bbb50a8a75.jpg",
    readTime: 10,
  },
  {
    id: "i-m-no-warren-buffett-i-just-sold-a-pro-4cea01d5",
    title: "‘I’m no Warren Buffett’: I just sold a property for $2.5 million. How do I replace the $150,000-a-year rental income?",
    titleJa: "‘I’m no Warren Buffett’: I just sold a property for $2.5 million. How do I replace the $150,000-a-year rental income?",
    summaryJa: "“I have no other income beyond Social Security, which I started receiving at 62.”",
    bodyOriginal: `“I have no other income beyond Social Security, which I started receiving at 62.”`,
    bodyJa: `“I have no other income beyond Social Security, which I started receiving at 62.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/im-no-warren-buffett-i-just-sold-a-property-for-2-5-million-how-do-i-replace-the-150-000-a-year-rental-income-490148c3?mod=mw_rss_topstories",
    publishedAt: "2026-12-27T06:27:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-81259084",
    readTime: 2,
  },
  {
    id: "china-s-lookalike-cars-are-forcing-weste-fe13ab78",
    title: "China's lookalike cars are forcing Western automakers into a fight on two fronts",
    titleJa: "China's lookalike cars are forcing Western automakers into a fight on two fronts",
    summaryJa: "BYD is challenging U.K. design rights for the Land Rover Defender, while Chery’s Jaecoo 7, which resembles the Evoque, has topped Britain’s new-car charts.",
    bodyOriginal: `First, Western automakers had to defend their market share from Chinese rivals. Now, they're having to defend their intellectual property rights.
China's rapid auto sector growth has invited regulatory scrutiny in Western markets amid allegations of anti-competitive practices, with both the U.S. and European Union imposing duties on Chinese-made EVs to protect traditionally dominant American and European brands.
A dispute between China's BYD and Britain's Jaguar Land Rover has thrust the trend of so-called copycat cars back into the spotlight.
BYD filed a case in the High Court in London earlier this month seeking to invalidate design rights protecting JLR's Defender sport utility vehicle. The challenge came shortly after a Dutch court issued a preliminary injunction provisionally banning BYD from selling the hybrid version of its seven-seater Ti 7 SUV in the EU after finding it infringed on JLR's design rights for the Land Rover Defender.
BYD has said it "categorically rejects" any suggestion that its Ti 7 infringes upon JLR's intellectual property rights, according to Reuters, while JLR has said it will protect its design rights and take legal action when necessary. JLR told CNBC that a spokesperson could not comment further as legal proceedings were ongoing.
A spokesperson for BYD has not responded to a CNBC request for comment. The European Commission, the EU's executive arm, declined to comment.
Even heritage luxury marques aren't immune, as we saw when Ferrari's recent Luce launch drew unexpected visual comparisons to a Nissan Leaf from diehard purists.Ian PlummerChief customer officer of Autotrader
Industry experts have noted several other examples of Chinese lookalike vehicles, ranging from similarities between the Jaecoo 7 and JLR's Range Rover Evoque to Shuanghuan SCEO's likeness to the BMW X5.
In BMW's case, the German carmaker secured a sales ban against the SCEO's local importer in 2008 after a Munich court found that the SUV infringed on the first-generation's X5 registered designs. An Italian court rejected BMW's challenge later that same year, however, allowing sales in the country to continue.
"There may be more coming in because product portfolios are now building up … so we can expect some more cases like this I'm afraid," Rico Luman, senior sector economist for transport and logistics at Dutch bank ING, told CNBC in a video interview.
Made by China's Chery, Jaecoo has grown rapidly since entering the U.K. market at the start of 2025.
The Jaecoo 7, a mid-sized model nicknamed the "Temu Range Rover," boasts a significant price advantage over the Range Rover Evoque and has repeatedly ranked among the country's best-selling cars in recent months.
"This is a copycat car ... and it is doing pretty well, which is scary," Luman said.
A 100% tariff has effectively shut China's EV juggernaut out of the U.S. But the U.K. opened its door with just a standard 10% import duty on all foreign cars — although ministers are reportedly weighing an increase to bring U.K. tariffs closer to EU levels, where Chinese-made battery EVs face additional duties of up to 35.3%, depending on the manufacturer.
A U.K. government spokesperson told CNBC in October that it continues to "engage closely with industry so that our approach reflects the sector's and UK's national interests."
An industry-wide reality
The phenomenon of copycat cars goes beyond Chinese models resembling designs of Western rivals. Analysts describe design convergence as an industry-wide reality.
"There are only so many ways to package a modern passenger car, so some visual overlap is inevitable," Ian Plummer, chief customer officer of Autotrader, a U.K. car marketplace, told CNBC by email.
"Once you get under the bonnet and look at the onboard technology and cabin architecture as well as how a car actually behaves when you're behind the wheel, distinct brand identities quickly emerge," he added.
Reflecting on global vehicle trends, Plummer said that aerodynamic demands and battery packaging have produced a wave of mid-sized EVs and hybrid SUVs with "remarkably similar" profiles across Western volume and premium brands alike.
"Even heritage luxury marques aren't immune, as we saw when Ferrari's recent Luce launch drew unexpected visual comparisons to a Nissan Leaf from diehard purists," he added.`,
    bodyJa: `First, Western automakers had to defend their market share from Chinese rivals. Now, they're having to defend their intellectual property rights.
China's rapid auto sector growth has invited regulatory scrutiny in Western markets amid allegations of anti-competitive practices, with both the U.S. and European Union imposing duties on Chinese-made EVs to protect traditionally dominant American and European brands.
A dispute between China's BYD and Britain's Jaguar Land Rover has thrust the trend of so-called copycat cars back into the spotlight.
BYD filed a case in the High Court in London earlier this month seeking to invalidate design rights protecting JLR's Defender sport utility vehicle. The challenge came shortly after a Dutch court issued a preliminary injunction provisionally banning BYD from selling the hybrid version of its seven-seater Ti 7 SUV in the EU after finding it infringed on JLR's design rights for the Land Rover Defender.
BYD has said it "categorically rejects" any suggestion that its Ti 7 infringes upon JLR's intellectual property rights, according to Reuters, while JLR has said it will protect its design rights and take legal action when necessary. JLR told CNBC that a spokesperson could not comment further as legal proceedings were ongoing.
A spokesperson for BYD has not responded to a CNBC request for comment. The European Commission, the EU's executive arm, declined to comment.
Even heritage luxury marques aren't immune, as we saw when Ferrari's recent Luce launch drew unexpected visual comparisons to a Nissan Leaf from diehard purists.Ian PlummerChief customer officer of Autotrader
Industry experts have noted several other examples of Chinese lookalike vehicles, ranging from similarities between the Jaecoo 7 and JLR's Range Rover Evoque to Shuanghuan SCEO's likeness to the BMW X5.
In BMW's case, the German carmaker secured a sales ban against the SCEO's local importer in 2008 after a Munich court found that the SUV infringed on the first-generation's X5 registered designs. An Italian court rejected BMW's challenge later that same year, however, allowing sales in the country to continue.
"There may be more coming in because product portfolios are now building up … so we can expect some more cases like this I'm afraid," Rico Luman, senior sector economist for transport and logistics at Dutch bank ING, told CNBC in a video interview.
Made by China's Chery, Jaecoo has grown rapidly since entering the U.K. market at the start of 2025.
The Jaecoo 7, a mid-sized model nicknamed the "Temu Range Rover," boasts a significant price advantage over the Range Rover Evoque and has repeatedly ranked among the country's best-selling cars in recent months.
"This is a copycat car ... and it is doing pretty well, which is scary," Luman said.
A 100% tariff has effectively shut China's EV juggernaut out of the U.S. But the U.K. opened its door with just a standard 10% import duty on all foreign cars — although ministers are reportedly weighing an increase to bring U.K. tariffs closer to EU levels, where Chinese-made battery EVs face additional duties of up to 35.3%, depending on the manufacturer.
A U.K. government spokesperson told CNBC in October that it continues to "engage closely with industry so that our approach reflects the sector's and UK's national interests."
An industry-wide reality
The phenomenon of copycat cars goes beyond Chinese models resembling designs of Western rivals. Analysts describe design convergence as an industry-wide reality.
"There are only so many ways to package a modern passenger car, so some visual overlap is inevitable," Ian Plummer, chief customer officer of Autotrader, a U.K. car marketplace, told CNBC by email.
"Once you get under the bonnet and look at the onboard technology and cabin architecture as well as how a car actually behaves when you're behind the wheel, distinct brand identities quickly emerge," he added.
Reflecting on global vehicle trends, Plummer said that aerodynamic demands and battery packaging have produced a wave of mid-sized EVs and hybrid SUVs with "remarkably similar" profiles across Western volume and premium brands alike.
"Even heritage luxury marques aren't immune, as we saw when Ferrari's recent Luce launch drew unexpected visual comparisons to a Nissan Leaf from diehard purists," he added.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/27/autos-china-copycat-cars-byd-jlr-evs.html",
    publishedAt: "2026-12-27T06:00:01+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "hezbollah-s-top-military-commander-kille-0e82ace4",
    title: "Hezbollah's top military commander killed in Israeli air strike",
    titleJa: "Hezbollah's top military commander killed in Israeli air strike",
    summaryJa: "It marks the most significant Israeli attack on Hezbollah since Gadi Eisenkot became prime minister earlier this month.",
    bodyOriginal: `Hezbollah's top military commander killed in Israeli air strike
- Published
The Israeli military has assassinated Hezbollah's top military commander in an air strike south of Beirut.
In a social media post, the Israel Defense Forces (IDF) said it struck Bilal Abu Issa, chief of staff for the Iran-backed Shia Islamist group, "at a hideout in the Mount Lebanon area in order to remove an immediate threat".
In a post on a Telegram account linked to Hezbollah, the group confirmed the death of its "senior Jihadi commander" Abu Issa, "following a treacherous Israeli attack".
The strike marks Israel's most significant attack on Hezbollah since Gadi Eisenkot replaced Benjamin Netanyahu as prime minister this month.
Israel also killed a Hamas West Bank leader, Shakib al-Awiwi, in a strike near Gaza City on Saturday - one of 11 people Gaza emergency services say were killed by Israel that day.
Abu Issa was second in command to Hezbollah Secretary-General Naim Qassem, taking the role about one year ago. He is the third Hezbollah military chief to have been killed by Israel since October 2023, when Hezbollah began firing at Israeli positions in what it said was in support of Palestinians in Gaza.
A ceasefire was agreed in November 2024, but fighting resumed in March this year when Hezbollah launched rockets into Israel in retaliation for the killing of Iran's supreme leader in an Israeli strike at the start of the US-Israeli war against Iran.
Israel accused Abu Issa of directing combat operations during that war, and of being behind Hezbollah's "force build up, operational planning and reconstruction efforts".
Hezbollah said Abu Issa joined the ranks in the mid 1980s and participated in high-profile operations prior to the end of Israel's occupation of southern Lebanon in 2000.
It said he led the organisation's military operations during Israel's "Operation Protective Edge" - the 2014 Gaza war - and oversaw capacity building operations in his final role as military commander.
Israel, Lebanon and the US agreed a ceasefire framework in June providing for Hezbollah's disarmament and the gradual withdrawal of Israeli forces from southern Lebanon as the Lebanese army takes control.
However, Hezbollah has rejected the plan, and Israeli forces continue to occupy dozens of towns and villages in southern Lebanon while carrying out strikes on what they say are Hezbollah fighters, weapons and infrastructure.
At least 4,390 people have been killed in Israeli attacks in Lebanon since March, including 660 children and women, according to the Lebanese health ministry, whose figures do not differentiate between combatants and civilians.
Israeli authorities say at least 41 Israeli soldiers and one civilian military contractor have been killed during combat operations in Lebanon, while two civilians have been killed by Hezbollah attacks in Israel and a third civilian has been killed by Israeli shellfire.
The assassination of Abu Issa could have regional implications, Dr Randa Slim, Program Lead of the Middle East Program at the Stimson Center in Washington DC, told the BBC.
"Iran has vowed in the past that they would react to any attack on Beirut's southern suburbs, or any attack targeting senior Hezbollah people, with their own on Israel. We don't know if Iran will follow up on this claim, this vow, but we will see," she said.
The Israeli military also said it had assassinated a Hamas military leader in a separate operation on Saturday. In a joint statement the IDF and ShinBet - Israel's domestic security agency - said a strike near Gaza City had "eliminated" Shakib al-Awiwi, whom they described as the head of Hamas' West Bank headquarters.
It said al-Awiwi was among 1,000 individuals released in 2011 as part of a prisoner exchange for an Israeli soldier held hostage by Hamas, and had since been involved in "directing Hamas efforts to advance attacks" in the West Bank.
Hamas acknowledged al-Awiwi's death, according to AFP, saying he was "a member of the movement's West Bank leadership office".
The Palestinian Civil Defence in Gaza said one other person was killed in the operation against al-Awiwi, and nine more in other Israeli operations on Saturday. Among the reported deaths was a 12-year-old child killed by Israeli gunfire in Jabalia, the civil defence agency said.
The IDF said it had "eliminated [two] terrorists" in northern Gaza who crossed the Yellow Line - which demarcates the two thirds of the strip that Israeli troops occupy - and told AFP it struck "several terrorists" in Gaza City and Al-Shati refugee camp. It told AFP it was not aware of any incidents in Jabalia, where the child was allegedly killed, or Khan Younis, where another man was also shot, according to the civil defence agency.
Palestinian health officials have previously said at least 57 Palestinians have been killed in attacks since Eisenkot took office, among them at least seven children and four women. Israel says it has killed at least 24 Hamas and allied Islamic Jihad militants during that time.
More than 1,700 people in Gaza have been killed in Israeli attacks since the start of the ceasefire on 10 October last year, according to Gaza's Hamas-run health ministry, whose figures are considered reliable by the UN.
- Published6 hours ago
- Published5 December
- Published6 August`,
    bodyJa: `Hezbollah's top military commander killed in Israeli air strike
- Published
The Israeli military has assassinated Hezbollah's top military commander in an air strike south of Beirut.
In a social media post, the Israel Defense Forces (IDF) said it struck Bilal Abu Issa, chief of staff for the Iran-backed Shia Islamist group, "at a hideout in the Mount Lebanon area in order to remove an immediate threat".
In a post on a Telegram account linked to Hezbollah, the group confirmed the death of its "senior Jihadi commander" Abu Issa, "following a treacherous Israeli attack".
The strike marks Israel's most significant attack on Hezbollah since Gadi Eisenkot replaced Benjamin Netanyahu as prime minister this month.
Israel also killed a Hamas West Bank leader, Shakib al-Awiwi, in a strike near Gaza City on Saturday - one of 11 people Gaza emergency services say were killed by Israel that day.
Abu Issa was second in command to Hezbollah Secretary-General Naim Qassem, taking the role about one year ago. He is the third Hezbollah military chief to have been killed by Israel since October 2023, when Hezbollah began firing at Israeli positions in what it said was in support of Palestinians in Gaza.
A ceasefire was agreed in November 2024, but fighting resumed in March this year when Hezbollah launched rockets into Israel in retaliation for the killing of Iran's supreme leader in an Israeli strike at the start of the US-Israeli war against Iran.
Israel accused Abu Issa of directing combat operations during that war, and of being behind Hezbollah's "force build up, operational planning and reconstruction efforts".
Hezbollah said Abu Issa joined the ranks in the mid 1980s and participated in high-profile operations prior to the end of Israel's occupation of southern Lebanon in 2000.
It said he led the organisation's military operations during Israel's "Operation Protective Edge" - the 2014 Gaza war - and oversaw capacity building operations in his final role as military commander.
Israel, Lebanon and the US agreed a ceasefire framework in June providing for Hezbollah's disarmament and the gradual withdrawal of Israeli forces from southern Lebanon as the Lebanese army takes control.
However, Hezbollah has rejected the plan, and Israeli forces continue to occupy dozens of towns and villages in southern Lebanon while carrying out strikes on what they say are Hezbollah fighters, weapons and infrastructure.
At least 4,390 people have been killed in Israeli attacks in Lebanon since March, including 660 children and women, according to the Lebanese health ministry, whose figures do not differentiate between combatants and civilians.
Israeli authorities say at least 41 Israeli soldiers and one civilian military contractor have been killed during combat operations in Lebanon, while two civilians have been killed by Hezbollah attacks in Israel and a third civilian has been killed by Israeli shellfire.
The assassination of Abu Issa could have regional implications, Dr Randa Slim, Program Lead of the Middle East Program at the Stimson Center in Washington DC, told the BBC.
"Iran has vowed in the past that they would react to any attack on Beirut's southern suburbs, or any attack targeting senior Hezbollah people, with their own on Israel. We don't know if Iran will follow up on this claim, this vow, but we will see," she said.
The Israeli military also said it had assassinated a Hamas military leader in a separate operation on Saturday. In a joint statement the IDF and ShinBet - Israel's domestic security agency - said a strike near Gaza City had "eliminated" Shakib al-Awiwi, whom they described as the head of Hamas' West Bank headquarters.
It said al-Awiwi was among 1,000 individuals released in 2011 as part of a prisoner exchange for an Israeli soldier held hostage by Hamas, and had since been involved in "directing Hamas efforts to advance attacks" in the West Bank.
Hamas acknowledged al-Awiwi's death, according to AFP, saying he was "a member of the movement's West Bank leadership office".
The Palestinian Civil Defence in Gaza said one other person was killed in the operation against al-Awiwi, and nine more in other Israeli operations on Saturday. Among the reported deaths was a 12-year-old child killed by Israeli gunfire in Jabalia, the civil defence agency said.
The IDF said it had "eliminated [two] terrorists" in northern Gaza who crossed the Yellow Line - which demarcates the two thirds of the strip that Israeli troops occupy - and told AFP it struck "several terrorists" in Gaza City and Al-Shati refugee camp. It told AFP it was not aware of any incidents in Jabalia, where the child was allegedly killed, or Khan Younis, where another man was also shot, according to the civil defence agency.
Palestinian health officials have previously said at least 57 Palestinians have been killed in attacks since Eisenkot took office, among them at least seven children and four women. Israel says it has killed at least 24 Hamas and allied Islamic Jihad militants during that time.
More than 1,700 people in Gaza have been killed in Israeli attacks since the start of the ceasefire on 10 October last year, according to Gaza's Hamas-run health ministry, whose figures are considered reliable by the UN.
- Published6 hours ago
- Published5 December
- Published6 August`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw5yy4l24873o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T05:17:18+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a6cf/live/ce43c980-01a4-11f2-83aa-1be806eb3ef7.jpg",
    readTime: 10,
  },
  {
    id: "scores-injured-as-pro-netanyahu-proteste-75a3868a",
    title: "Scores injured as Pro-Netanyahu protesters clash with Israeli police",
    titleJa: "Scores injured as Pro-Netanyahu protesters clash with Israeli police",
    summaryJa: "Riot police use stun grenades as hundreds of demonstrators break through barricades onto Tel Aviv's main highway.",
    bodyOriginal: `Scores injured as Pro-Netanyahu protesters clash with Israeli police
- Published
At least 31 Israeli police officers have been injured in new clashes with anti-government protesters in Tel Aviv, police say.
Police used stun grenades as hundreds of right-wing demonstrators broke through security perimeters onto the city's main Ayalon Highway on Saturday. The police said 29 "rioters" were arrested.
Meanwhile, Israel's Magen David Adom (MDA) ambulance service said it treated 123 people, including 37 police.
Former Prime Minister Benjamin Netanyahu said rallies would continue until Gadi Eisenkot's new government was ousted.
Eisenkot said he supported Israelis' right to protest but warned a clear line must be drawn between legitimate rallies and "dangerous, false incitement".
"So far, 31 police officers have been injured and 29 rioters arrested," Israeli police wrote on X late on Saturday.
The police added: "We will continue to allow everyone to make their voices heard and exercise their right to protest, but we will not allow violence, harm to police officers or endangerment of human life."
The MDA was later quoted by Israeli media as saying its responders had treated 123 people.
It added that 74 of them - including 23 police officers - required further hospital treatment. The other 49 people - including 14 officers - were treated on site.
In the past few weeks Israel has seen a number of anti-government street protests, which often turned violent. Last weekend protests in Tel Aviv saw more than 30 people taken to hospital, including 13 police officers, and dozens of protesters arrested.
Netanyahu has described such rallies against Eisenkot's coalition government - formed last month with the support of Arab parties - as a "fight" for their home and identity, adding that the government should have a "solid Jewish majority".
Eisenkot called for calm after recent violence against Arab people and asked his opposition to "act responsibly".
Netanyahu, Israel's longest serving prime minister who still commands wide support in the country, has become an increasingly divisive figure among Israelis over the past four years.
Eisenkot's election is seen by many - both inside Israel and outside it - as a moment of significant change.
Related topics
- Published11 December`,
    bodyJa: `Scores injured as Pro-Netanyahu protesters clash with Israeli police
- Published
At least 31 Israeli police officers have been injured in new clashes with anti-government protesters in Tel Aviv, police say.
Police used stun grenades as hundreds of right-wing demonstrators broke through security perimeters onto the city's main Ayalon Highway on Saturday. The police said 29 "rioters" were arrested.
Meanwhile, Israel's Magen David Adom (MDA) ambulance service said it treated 123 people, including 37 police.
Former Prime Minister Benjamin Netanyahu said rallies would continue until Gadi Eisenkot's new government was ousted.
Eisenkot said he supported Israelis' right to protest but warned a clear line must be drawn between legitimate rallies and "dangerous, false incitement".
"So far, 31 police officers have been injured and 29 rioters arrested," Israeli police wrote on X late on Saturday.
The police added: "We will continue to allow everyone to make their voices heard and exercise their right to protest, but we will not allow violence, harm to police officers or endangerment of human life."
The MDA was later quoted by Israeli media as saying its responders had treated 123 people.
It added that 74 of them - including 23 police officers - required further hospital treatment. The other 49 people - including 14 officers - were treated on site.
In the past few weeks Israel has seen a number of anti-government street protests, which often turned violent. Last weekend protests in Tel Aviv saw more than 30 people taken to hospital, including 13 police officers, and dozens of protesters arrested.
Netanyahu has described such rallies against Eisenkot's coalition government - formed last month with the support of Arab parties - as a "fight" for their home and identity, adding that the government should have a "solid Jewish majority".
Eisenkot called for calm after recent violence against Arab people and asked his opposition to "act responsibly".
Netanyahu, Israel's longest serving prime minister who still commands wide support in the country, has become an increasingly divisive figure among Israelis over the past four years.
Eisenkot's election is seen by many - both inside Israel and outside it - as a moment of significant change.
Related topics
- Published11 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c50mmvep8xwzo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-27T00:40:13+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/bbca/live/6a21fa70-01a5-11f2-a80c-658aed1e6a74.jpg",
    readTime: 6,
  },
  {
    id: "beirut-suspends-all-flights-as-protests-63104632",
    title: "Beirut suspends all flights as protests block roads again after Christmas pause",
    titleJa: "Beirut suspends all flights as protests block roads again after Christmas pause",
    summaryJa: "Travellers were forced to drag luggage on foot amid worst showdown between Hezbollah and the government in years.",
    bodyOriginal: `Beirut suspends all flights as protests block roads again after Christmas pause
- Published
Beirut authorities suspended all flights on Sunday after anti-government protests by Hezbollah supporters resumed, blocking roads leading to the city's airport again.
The showdown between the Iran-backed group and the government was triggered by a move by the authorities to disarm it, which Hezbollah has rejected.
The disruption coincided with the busy holiday season, and passengers were forced to walk the last stretch to and from Beirut airport, dragging their luggage with them. Burning tyres and mounds of dirt and rubble dumped on the main road blocked the way.
On Saturday airport authorities said all flights to and from Beirut would be suspended from 06:00 (04:00 GMT) until midday on Monday.
"The decision comes because flight crews, airline staff and airport workers are unable to reach their workplaces due to protesters blocking the roads leading to the airport," the announcement said.
The protests had paused for two days over Christmas but resumed on Saturday. Such scenes have become familiar during more than three weeks of protest mobilised by Hezbollah.
There have also been heightened tensions in the town of Khaldeh, just to the south of Beirut, where Hezbollah supporters tried to block roads. Security forces intervened to try to restore calm after heavy gunfire was reported.
The standoff was triggered by the government's decision to refer the seizure of half a tonne of Hezbollah explosives to a national security court several weeks ago.
Hezbollah, which has been seriously weakened by Israel's war against it this year and in 2024, has portrayed the move as both an existential threat and a sign that the government is caving in to foreign pressure, especially from the US.
On Saturday the Israeli military said it had targeted Hezbollah's chief of staff, Bilal Abu Issa, with an air strike on a residential apartment block south of Beirut. If confirmed, Abu Issa would be the third Hezbollah military leader Israel has assassinated since October 2023.
Hezbollah insists, as it has done for decades - that it has the right to bear weapons on the grounds that it remains the only effective resistance force in Lebanon against Israel.
Many Lebanese - and not just from the Shia community to which Hezbollah belongs - believe this.
But many others have increasingly had enough and blame the group for dragging Lebanon back into conflict with Israel. Many also see Hezbollah itself as serving the interests of a foreign entity, Iran - its key backer.
Earlier this week, the burning down of a Christmas tree in central Beirut caused widespread outrage in Lebanon.
It became a symbol for those in the country who think Hezbollah has increasingly put its interests ahead of those of the country - as well as contradicting the image of Lebanon as a state that embraces the many religious groups within it.
Hezbollah denied any involvement in the incident but subsequently stepped back from confrontation in the streets on Christmas Eve and Christmas Day.
On Friday, the most powerful Christian religious figure in Lebanon - the Maronite Patriarch, Bechara Rai - said he doubted Hezbollah's "Lebanese identity".
Lebanese President Joseph Aoun has called on Hezbollah to "resolve the problem through dialogue". But he said this must be done without preconditions and within the framework of the constitution.
For now, there is no sign of any such resolution. For Hezbollah, the goal may be to try to redraw the political framework in Lebanon, established after the 1975-1990 civil war, to ensure what it sees as a more equitable share of power between the three dominant communities - Christian, Sunni and Shia.
To achieve this, both sides would need to compromise - and the fear is that before then the unrest might escalate beyond the point of return.
- Published3 days ago
- Published16 December`,
    bodyJa: `Beirut suspends all flights as protests block roads again after Christmas pause
- Published
Beirut authorities suspended all flights on Sunday after anti-government protests by Hezbollah supporters resumed, blocking roads leading to the city's airport again.
The showdown between the Iran-backed group and the government was triggered by a move by the authorities to disarm it, which Hezbollah has rejected.
The disruption coincided with the busy holiday season, and passengers were forced to walk the last stretch to and from Beirut airport, dragging their luggage with them. Burning tyres and mounds of dirt and rubble dumped on the main road blocked the way.
On Saturday airport authorities said all flights to and from Beirut would be suspended from 06:00 (04:00 GMT) until midday on Monday.
"The decision comes because flight crews, airline staff and airport workers are unable to reach their workplaces due to protesters blocking the roads leading to the airport," the announcement said.
The protests had paused for two days over Christmas but resumed on Saturday. Such scenes have become familiar during more than three weeks of protest mobilised by Hezbollah.
There have also been heightened tensions in the town of Khaldeh, just to the south of Beirut, where Hezbollah supporters tried to block roads. Security forces intervened to try to restore calm after heavy gunfire was reported.
The standoff was triggered by the government's decision to refer the seizure of half a tonne of Hezbollah explosives to a national security court several weeks ago.
Hezbollah, which has been seriously weakened by Israel's war against it this year and in 2024, has portrayed the move as both an existential threat and a sign that the government is caving in to foreign pressure, especially from the US.
On Saturday the Israeli military said it had targeted Hezbollah's chief of staff, Bilal Abu Issa, with an air strike on a residential apartment block south of Beirut. If confirmed, Abu Issa would be the third Hezbollah military leader Israel has assassinated since October 2023.
Hezbollah insists, as it has done for decades - that it has the right to bear weapons on the grounds that it remains the only effective resistance force in Lebanon against Israel.
Many Lebanese - and not just from the Shia community to which Hezbollah belongs - believe this.
But many others have increasingly had enough and blame the group for dragging Lebanon back into conflict with Israel. Many also see Hezbollah itself as serving the interests of a foreign entity, Iran - its key backer.
Earlier this week, the burning down of a Christmas tree in central Beirut caused widespread outrage in Lebanon.
It became a symbol for those in the country who think Hezbollah has increasingly put its interests ahead of those of the country - as well as contradicting the image of Lebanon as a state that embraces the many religious groups within it.
Hezbollah denied any involvement in the incident but subsequently stepped back from confrontation in the streets on Christmas Eve and Christmas Day.
On Friday, the most powerful Christian religious figure in Lebanon - the Maronite Patriarch, Bechara Rai - said he doubted Hezbollah's "Lebanese identity".
Lebanese President Joseph Aoun has called on Hezbollah to "resolve the problem through dialogue". But he said this must be done without preconditions and within the framework of the constitution.
For now, there is no sign of any such resolution. For Hezbollah, the goal may be to try to redraw the political framework in Lebanon, established after the 1975-1990 civil war, to ensure what it sees as a more equitable share of power between the three dominant communities - Christian, Sunni and Shia.
To achieve this, both sides would need to compromise - and the fear is that before then the unrest might escalate beyond the point of return.
- Published3 days ago
- Published16 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6y44ped40gzo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-26T23:03:13+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/6073/live/48b2de40-0150-11f2-857b-116d6e26972c.jpg",
    readTime: 10,
  },
  {
    id: "u-s-navy-warship-spotted-off-cuba-as-fea-0183efce",
    title: "U.S. Navy warship spotted off Cuba as fears of a strike grow",
    titleJa: "U.S. Navy warship spotted off Cuba as fears of a strike grow",
    summaryJa: "Cruise passengers spotted a U.S. Navy ship off Cuba on Christmas Eve as U.S. officials weighed possible military options.",
    bodyOriginal: `Fears that the Trump administration is considering possible military action against political leaders in Cuba have the region on edge.
Cruise passengers spotted a U.S. Navy warship off Cuba on Christmas Eve as the island's communist government prepared for a possible U.S. strike and the Trump administration raised the prospect of an invasion.
A passenger's video showed the USS Hershel "Woody" Williams about 7.5 miles from Cuba's Playa Covarrubias beach, Reuters reported on Dec. 25. Reuters said the U.S. Southern Command has yet to explain the ship's purpose in the region.
Separately, more than a dozen Air Force aerial-refueling tankers landed in Florida on Friday and Saturday, the Miami Herald reported, citing flight-tracking data. At least eight KC-135 Stratotankers landed at MacDill Air Force Base in Tampa and eight KC-46A Pegasus planes landed at Cecil Airport in Jacksonville, according to the paper. The Herald said the Defense Department has not publicly explained the flights.
The White House and the Defense Department did not immediately respond to CNBC's request for comment.
The warship sighting comes as the U.S. military has conducted multiple maritime and amphibious drills in the Caribbean over recent days, prompting the Cuban government to update its own defense plans and raising fears about the possibility of strikes over the Christmas holiday.
President Donald Trump is weighing options to force political change in communist-run Cuba, including proposals that involve killing or capturing senior political leaders or an assault on some of its military defenses, The Wall Street Journal reported Wednesday, citing people familiar with the matter.
Trump told reporters on Dec. 24 that Secretary of State Marco Rubio had been speaking to the Cuban government, warning that the island should have no weapons capable of threatening the United States.
A reporter asked whether he wanted Cuba's leaders ousted.
"We'll see what happens with Cuba," Trump said.
UN Ambassador Mike Waltz posted a video on social media early Saturday criticizing the international community's past support to end the U.S. embargo on Cuba, calling the island's annual UN resolution a way to "whitewash its crimes" and "blame America for its own failures."
"Folks, the regime is losing its footing. It's shaky. It's the most diplomatically isolated than it has ever been and the mythology, the fake propaganda on which it's sustained itself for nearly seven decades, is crumbling and falling apart before the eyes of the world," Waltz said.
In October, the UN General Assembly once again called for an end to the Cuban embargo, though the backing for the resolution was at its weakest levels in two decades. The vote ended with 130 countries in favor, 17 against and 25 abstaining.
The Trump administration imposed new sanctions in November on Cuban state entities and an oil shipping network. At the time, Trump said he wants to "get Cuba done" before leaving office in 2029.
In January, Washington cut off Venezuelan oil shipments to Cuba after U.S. forces captured Venezuelan President Nicolás Maduro. The oil cutoff has exacerbated Cuba's already severe economic crisis.
Despite Trump's call for action against Cuba, U.S. lawmakers have raised concerns about the possibility of an attack against the Caribbean island nation.
On Christmas Day, Sen. Bill Cassidy, R-La., said Congress should approve any preemptive strike absent an imminent threat, adding that the administration had made "zero effort" to show Cuba posed a serious national security risk. On Monday, Rep. Gregory Meeks, D-N.Y., said Democrats would introduce legislation to block funding for what he called an "illegal war against Cuba."`,
    bodyJa: `Fears that the Trump administration is considering possible military action against political leaders in Cuba have the region on edge.
Cruise passengers spotted a U.S. Navy warship off Cuba on Christmas Eve as the island's communist government prepared for a possible U.S. strike and the Trump administration raised the prospect of an invasion.
A passenger's video showed the USS Hershel "Woody" Williams about 7.5 miles from Cuba's Playa Covarrubias beach, Reuters reported on Dec. 25. Reuters said the U.S. Southern Command has yet to explain the ship's purpose in the region.
Separately, more than a dozen Air Force aerial-refueling tankers landed in Florida on Friday and Saturday, the Miami Herald reported, citing flight-tracking data. At least eight KC-135 Stratotankers landed at MacDill Air Force Base in Tampa and eight KC-46A Pegasus planes landed at Cecil Airport in Jacksonville, according to the paper. The Herald said the Defense Department has not publicly explained the flights.
The White House and the Defense Department did not immediately respond to CNBC's request for comment.
The warship sighting comes as the U.S. military has conducted multiple maritime and amphibious drills in the Caribbean over recent days, prompting the Cuban government to update its own defense plans and raising fears about the possibility of strikes over the Christmas holiday.
President Donald Trump is weighing options to force political change in communist-run Cuba, including proposals that involve killing or capturing senior political leaders or an assault on some of its military defenses, The Wall Street Journal reported Wednesday, citing people familiar with the matter.
Trump told reporters on Dec. 24 that Secretary of State Marco Rubio had been speaking to the Cuban government, warning that the island should have no weapons capable of threatening the United States.
A reporter asked whether he wanted Cuba's leaders ousted.
"We'll see what happens with Cuba," Trump said.
UN Ambassador Mike Waltz posted a video on social media early Saturday criticizing the international community's past support to end the U.S. embargo on Cuba, calling the island's annual UN resolution a way to "whitewash its crimes" and "blame America for its own failures."
"Folks, the regime is losing its footing. It's shaky. It's the most diplomatically isolated than it has ever been and the mythology, the fake propaganda on which it's sustained itself for nearly seven decades, is crumbling and falling apart before the eyes of the world," Waltz said.
In October, the UN General Assembly once again called for an end to the Cuban embargo, though the backing for the resolution was at its weakest levels in two decades. The vote ended with 130 countries in favor, 17 against and 25 abstaining.
The Trump administration imposed new sanctions in November on Cuban state entities and an oil shipping network. At the time, Trump said he wants to "get Cuba done" before leaving office in 2029.
In January, Washington cut off Venezuelan oil shipments to Cuba after U.S. forces captured Venezuelan President Nicolás Maduro. The oil cutoff has exacerbated Cuba's already severe economic crisis.
Despite Trump's call for action against Cuba, U.S. lawmakers have raised concerns about the possibility of an attack against the Caribbean island nation.
On Christmas Day, Sen. Bill Cassidy, R-La., said Congress should approve any preemptive strike absent an imminent threat, adding that the administration had made "zero effort" to show Cuba posed a serious national security risk. On Monday, Rep. Gregory Meeks, D-N.Y., said Democrats would introduce legislation to block funding for what he called an "illegal war against Cuba."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/26/us-cuba-navy-warship.html",
    publishedAt: "2026-12-26T21:04:40+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 9,
  },
  {
    id: "the-house-feels-hostile-as-we-age-we-sp-030b761a",
    title: "‘The house feels hostile as we age’: We spent $35,000 making our ‘forever’ home safe for our retirement",
    titleJa: "‘The house feels hostile as we age’: We spent $35,000 making our ‘forever’ home safe for our retirement",
    summaryJa: "Our home of 30 years isn’t meant for aging in place, but we can’t afford to leave it.",
    bodyOriginal: `Our home of 30 years isn’t meant for aging in place, but we can’t afford to leave it.`,
    bodyJa: `Our home of 30 years isn’t meant for aging in place, but we can’t afford to leave it.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/the-house-feels-hostile-as-we-age-we-spent-35-000-making-our-forever-home-safe-for-our-retirement-dc9fb13f?mod=mw_rss_topstories",
    publishedAt: "2026-12-26T19:58:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-55163284",
    readTime: 2,
  },
  {
    id: "turkey-put-hamas-chief-under-protection-a7e76374",
    title: "Turkey put Hamas chief under protection over Israel assassination fears, Palestinian official tells BBC",
    titleJa: "Turkey put Hamas chief under protection over Israel assassination fears, Palestinian official tells BBC",
    summaryJa: "The official claims Turkey told Khalil al-Hayya they had tracked secret messages indicating an Israeli plot to kill Hamas leaders there.",
    bodyOriginal: `Turkey put Hamas chief under protection over Israel assassination fears, Palestinian official tells BBC
- Published
Turkey placed the head of Hamas under tight security protection and restricted his communications in the final weeks of Israeli Prime Minister Benjamin Netanyahu's time in office over fears of an assassination attempt, a Palestinian official familiar with the step has told the BBC.
The official said Turkish authorities moved Khalil al-Hayya to a heavily fortified facility in Istanbul and stopped him from using electronic communications.
He claimed Turkey had informed al-Hayya they had tracked secret messages indicating an Israeli plot to kill Hamas leaders there.
The BBC has approached Turkish and Israeli officials for comment.
Al-Hayya succeeded Yahya Sinwar, widely considered to have mastermind the 7 October 2023 attack on Israel, as Hamas's overall leader after Sinwar was killed by Israeli forces in October 2024.
He survived an Israeli air strike on his office in Doha, Qatar, on 9 September 2025, alongside other senior Hamas officials.
The attack targeted the movement's leadership as it was meeting to discuss a US proposal for a ceasefire in Gaza.
Hamas has accused Israel of carrying out assassinations of its officials in Jordan, the United Arab Emirates, Malaysia, Lebanon, Iran and Qatar.
Israel has a long history of targeting Hamas's political and military leaders abroad but never on Turkish soil - a place Hamas has considered a safe haven.
Turkey has announced on several occasions that it had arrested individuals and dismantled alleged Mossad-linked networks operating inside the country.
Ankara said these networks had been monitoring the movements of Palestinian political figures affiliated with Hamas and other factions who were living in Turkey.
Relations between Israel and Turkey have sharply deteriorated in recent years, particularly over Israel's war in Gaza and Turkish President Recep Tayyip Erdogan's outspoken criticism of Israel.
Israel continues to launch near-daily attacks on targets in Gaza, killing more than 1,700 Palestinians since the ceasefire, according to the Hamas-run health ministry.
The attacks have raised serious questions about the viability of the October 2025 ceasefire and the prospects for moving to its next phase.
The BBC understands that contact between Hamas officials and a Lebanese-American adviser working with Donald Trump's son-in-law Jared Kushner's team took place in Istanbul just over a week ago. The relatively junior-level official had urged Hamas to give the Eisenkot government a chance to succeed.
A Palestinian official familiar with the discussions told the BBC Hamas reaffirmed to the Americans and mediators from Qatar, Egypt and Turkey its full commitment to Trump's 20-point peace plan for Gaza, provided Israel also honoured its commitments.
He said Hamas remained committed to the agreement's terms, which provide for handing over its offensive weapons to a Palestinian entity, on condition that they are stored in Gaza and not transferred to Israel. Under the Trump plan, Israel would withdraw from Gaza in stages in return.
The official said a new round of negotiations was expected to begin in Cairo next week.
Related topics
- Published31 July`,
    bodyJa: `Turkey put Hamas chief under protection over Israel assassination fears, Palestinian official tells BBC
- Published
Turkey placed the head of Hamas under tight security protection and restricted his communications in the final weeks of Israeli Prime Minister Benjamin Netanyahu's time in office over fears of an assassination attempt, a Palestinian official familiar with the step has told the BBC.
The official said Turkish authorities moved Khalil al-Hayya to a heavily fortified facility in Istanbul and stopped him from using electronic communications.
He claimed Turkey had informed al-Hayya they had tracked secret messages indicating an Israeli plot to kill Hamas leaders there.
The BBC has approached Turkish and Israeli officials for comment.
Al-Hayya succeeded Yahya Sinwar, widely considered to have mastermind the 7 October 2023 attack on Israel, as Hamas's overall leader after Sinwar was killed by Israeli forces in October 2024.
He survived an Israeli air strike on his office in Doha, Qatar, on 9 September 2025, alongside other senior Hamas officials.
The attack targeted the movement's leadership as it was meeting to discuss a US proposal for a ceasefire in Gaza.
Hamas has accused Israel of carrying out assassinations of its officials in Jordan, the United Arab Emirates, Malaysia, Lebanon, Iran and Qatar.
Israel has a long history of targeting Hamas's political and military leaders abroad but never on Turkish soil - a place Hamas has considered a safe haven.
Turkey has announced on several occasions that it had arrested individuals and dismantled alleged Mossad-linked networks operating inside the country.
Ankara said these networks had been monitoring the movements of Palestinian political figures affiliated with Hamas and other factions who were living in Turkey.
Relations between Israel and Turkey have sharply deteriorated in recent years, particularly over Israel's war in Gaza and Turkish President Recep Tayyip Erdogan's outspoken criticism of Israel.
Israel continues to launch near-daily attacks on targets in Gaza, killing more than 1,700 Palestinians since the ceasefire, according to the Hamas-run health ministry.
The attacks have raised serious questions about the viability of the October 2025 ceasefire and the prospects for moving to its next phase.
The BBC understands that contact between Hamas officials and a Lebanese-American adviser working with Donald Trump's son-in-law Jared Kushner's team took place in Istanbul just over a week ago. The relatively junior-level official had urged Hamas to give the Eisenkot government a chance to succeed.
A Palestinian official familiar with the discussions told the BBC Hamas reaffirmed to the Americans and mediators from Qatar, Egypt and Turkey its full commitment to Trump's 20-point peace plan for Gaza, provided Israel also honoured its commitments.
He said Hamas remained committed to the agreement's terms, which provide for handing over its offensive weapons to a Palestinian entity, on condition that they are stored in Gaza and not transferred to Israel. Under the Trump plan, Israel would withdraw from Gaza in stages in return.
The official said a new round of negotiations was expected to begin in Cairo next week.
Related topics
- Published31 July`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crz99gl7dpdzo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-26T19:03:59+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/eac0/live/bf189e20-015b-11f2-bc13-2bdd798e3731.jpg",
    readTime: 8,
  },
  {
    id: "it-pays-to-book-your-spring-break-flight-b8aedfc0",
    title: "It pays to book your spring-break flight now — yes, during the holidays — if you use this travel hack",
    titleJa: "It pays to book your spring-break flight now — yes, during the holidays — if you use this travel hack",
    summaryJa: "Locking in a spring 2027 flight now might feel premature, but peak routes can get pricier fast. Here’s how to protect yourself if airfares drop.",
    bodyOriginal: `Locking in a spring 2027 flight now might feel premature, but peak routes can get pricier fast. Here’s how to protect yourself if airfares drop.`,
    bodyJa: `Locking in a spring 2027 flight now might feel premature, but peak routes can get pricier fast. Here’s how to protect yourself if airfares drop.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/it-pays-to-book-your-spring-break-flight-now-yes-during-the-holidays-if-you-use-this-travel-hack-b4ee5961?mod=mw_rss_topstories",
    publishedAt: "2026-12-26T18:38:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-58821547",
    readTime: 2,
  },
  {
    id: "boxing-day-sales-footfall-down-11-year-o-d33d86a8",
    title: "Boxing Day sales footfall down 11% year on year",
    titleJa: "Boxing Day sales footfall down 11% year on year",
    summaryJa: "Figures from MRI Software show footfall across all UK retail destinations was 11% below last year's level.",
    bodyOriginal: `Boxing Day sales footfall down 11% year on year
- Published
The Boxing Day sales have seen 11% less footfall than 2025, with high streets hit the hardest, according to figures.
Data released by MRI Software showed footfall at all UK retail destinations by 17:00 GMT on Saturday was down, after preliminary midday figures suggested sales were off to a steady start.
High streets saw the sharpest decline with a 15.5% fall since 2025, followed by retail parks at 10.8%.
MRI said that although the figures suggest "a more subdued Boxing Day than last year", unsettled weather may have had an impact - adding that the post-Christmas period is "far from over" with retailers hoping for more visits before the New Year.
Footfall up until midday on Saturday across all UK retail destinations was 0.2% below last year's level, according to MRI's preliminary data.
MRI suggested the post-midday dip may have been driven by "worsening weather" which could have "discouraged some shoppers from heading out", particularly on more leisurely shopping visits.
Shopping centres, which had recorded a 6% increase at midday, also slipped into the negative territory with a 2% decrease on last year's footfall.
"Boxing Day is no longer solely about shopping; people may be heading into towns and cities to enjoy dining, cinema trips and other leisure activities, alongside browsing the sales, so the weather may have influenced these decisions too," MRI said.
The figures come after a survey commissioned by Barclays found that more than a third of UK adults planned on shopping, an increase from 26% last year, but that overall spending was projected to fall from £3.6bn last year to about £3bn this year.
Much of the spending is also expected to take place online, the survey found. Some major retailers including Aldi, John Lewis, Marks and Spencer, and Next have kept most of their physical shops shut on Boxing Day this year.
Senior lecturer Dr Amna Khan told BBC News that Boxing Day "isn't what it used to be", partly because of "economic uncertainty" which she says makes shoppers more "conscious, considered and intentional" with their spend.
"[Boxing Day shopping] can be a social event. It's not just about grabbing a bargain, it can be to actually connect with other people too", said Khan, who specialises in consumer behaviour and retailing at Manchester Metropolitan University Business School.
She added that fashion retailers have "suffered a bit this year" in the lead up to Christmas, due to the milder Christmas Day weather.
The winter discount period has also extended with Black Friday sales becoming a key part of the shopping calendar from late November.
Related topics
- Published59 minutes ago
- Published26 December 2025`,
    bodyJa: `Boxing Day sales footfall down 11% year on year
- Published
The Boxing Day sales have seen 11% less footfall than 2025, with high streets hit the hardest, according to figures.
Data released by MRI Software showed footfall at all UK retail destinations by 17:00 GMT on Saturday was down, after preliminary midday figures suggested sales were off to a steady start.
High streets saw the sharpest decline with a 15.5% fall since 2025, followed by retail parks at 10.8%.
MRI said that although the figures suggest "a more subdued Boxing Day than last year", unsettled weather may have had an impact - adding that the post-Christmas period is "far from over" with retailers hoping for more visits before the New Year.
Footfall up until midday on Saturday across all UK retail destinations was 0.2% below last year's level, according to MRI's preliminary data.
MRI suggested the post-midday dip may have been driven by "worsening weather" which could have "discouraged some shoppers from heading out", particularly on more leisurely shopping visits.
Shopping centres, which had recorded a 6% increase at midday, also slipped into the negative territory with a 2% decrease on last year's footfall.
"Boxing Day is no longer solely about shopping; people may be heading into towns and cities to enjoy dining, cinema trips and other leisure activities, alongside browsing the sales, so the weather may have influenced these decisions too," MRI said.
The figures come after a survey commissioned by Barclays found that more than a third of UK adults planned on shopping, an increase from 26% last year, but that overall spending was projected to fall from £3.6bn last year to about £3bn this year.
Much of the spending is also expected to take place online, the survey found. Some major retailers including Aldi, John Lewis, Marks and Spencer, and Next have kept most of their physical shops shut on Boxing Day this year.
Senior lecturer Dr Amna Khan told BBC News that Boxing Day "isn't what it used to be", partly because of "economic uncertainty" which she says makes shoppers more "conscious, considered and intentional" with their spend.
"[Boxing Day shopping] can be a social event. It's not just about grabbing a bargain, it can be to actually connect with other people too", said Khan, who specialises in consumer behaviour and retailing at Manchester Metropolitan University Business School.
She added that fashion retailers have "suffered a bit this year" in the lead up to Christmas, due to the milder Christmas Day weather.
The winter discount period has also extended with Black Friday sales becoming a key part of the shopping calendar from late November.
Related topics
- Published59 minutes ago
- Published26 December 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cvy00939y8ydo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-26T18:08:04+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a6dd/live/8fccf430-014d-11f2-b462-6bbda1ac84cb.jpg",
    readTime: 7,
  },
  {
    id: "finland-accuses-russia-of-new-airspace-v-8fa8dc50",
    title: "Finland accuses Russia of new airspace violation, days after shooting down suspected missile",
    titleJa: "Finland accuses Russia of new airspace violation, days after shooting down suspected missile",
    summaryJa: "Finland's defence minister said it took the \"suspected territorial violation\" seriously and an investigation has been launched.",
    bodyOriginal: `Finland accuses Russia of new airspace violation, days after shooting down suspected missile
- Published
Finland has accused a Russian military plane of violating its airspace, just hours after announcing that an object shot down earlier in the week was most likely a Russian missile.
The Finnish Defence Ministry said the incursion happened over the Gulf of Finland, near the southern city of Porvoo.
Defence minister Antti Hakkanen said Finland took the "suspected territorial violation seriously and an investigation has been initiated immediately".
Perhaps the more serious incident happened on 23 December, when what is now thought to be a Russian Kh-101 cruise missile entered Finnish airspace.
F/A-18 Hornet fighters scrambled to follow it, shooting it down over open countryside in Havukkamäki.
It was thought to be the first time an unidentified object has been shot down over Finnish airspace since World War Two.
According to air force commander Maj Gen Timo Herranen, it was flying on a path that would have taken it over one of the country's most important ammunition depots.
Speaking at a press conference, he also said that Russian air traffic control had warned their Finnish counterparts before the object entered Finnish airspace.
Writing on social media, President Alexander Stubb said it was "extremely serious and exceptional". He did, however, say that his assessment was that "Finland is not facing a military threat."
Finland's allies quickly condemned the violation. Nato Secretary General Mark Rutte said it was "yet another dangerous incident" caused by Russia's invasion of Ukraine. The EU's top diplomat, Kaja Kallas, called it the latest in "an ever-growing series of reckless provocations by Moscow."
Finland's Foreign Minister Elina Valtonen told the BBC News Channel that Nato would be reinforcing defences on its eastern and northern flanks.
She also said her country "will be closely co-operating" with members of the alliance, adding that she had been in contact with the UK's Foreign Secretary Ed Miliband.
"I think this is a very critical situation where each and every one in the alliance needs to make sure that we bolster our defence and deterrence," Valtonen said.
Russia is yet to comment on either incident, but their ambassador has been summoned by authorities in Helsinki.
Finland's defence committee chairman Heikki Autto said that Russia's full-scale invasion of Ukraine, which began in 2022, was causing "all kinds of dangerous situations all around Europe".
However, he told BBC Radio 4's Today programme it did not have any evidence to suggest the latest alleged airspace violation had been deliberate and the government did not see "any immediate threat".
According to Justin Crump, CEO of the defence intelligence firm Sibylline, a deliberate provocation is nonetheless the most likely explanation for the missile flying into Finnish territory.
He told the BBC it was unlikely that a "comparatively modern missile with electronic systems that are quite sophisticated" went off course in this way, especially since it was "on a route that would take it to Finland's main armaments depot, and if you extend it far enough, the Norwegian military headquarters".
For Crump, it is more likely that a missile was deliberately sent into Finnish territory, in such a way that it would test defences and resolve, without causing an escalation.
He said it would be "very useful for the Russians to learn an awful lot about Nato air defences, reaction times over Finland, how quick we'll respond to something", all the while maintaining "plausible deniability".
There have been growing warnings about Russian grey-zone or hybrid warfare in Europe, from explosive drones found in Leipzig airport to allegations of arson and sabotage plots at defence manufacturing sites.
The ultimate goal, he argues, is to "paralyse us in terms of our decision-making by lots of small incidents happening until you don't know where the threshold is anymore."`,
    bodyJa: `Finland accuses Russia of new airspace violation, days after shooting down suspected missile
- Published
Finland has accused a Russian military plane of violating its airspace, just hours after announcing that an object shot down earlier in the week was most likely a Russian missile.
The Finnish Defence Ministry said the incursion happened over the Gulf of Finland, near the southern city of Porvoo.
Defence minister Antti Hakkanen said Finland took the "suspected territorial violation seriously and an investigation has been initiated immediately".
Perhaps the more serious incident happened on 23 December, when what is now thought to be a Russian Kh-101 cruise missile entered Finnish airspace.
F/A-18 Hornet fighters scrambled to follow it, shooting it down over open countryside in Havukkamäki.
It was thought to be the first time an unidentified object has been shot down over Finnish airspace since World War Two.
According to air force commander Maj Gen Timo Herranen, it was flying on a path that would have taken it over one of the country's most important ammunition depots.
Speaking at a press conference, he also said that Russian air traffic control had warned their Finnish counterparts before the object entered Finnish airspace.
Writing on social media, President Alexander Stubb said it was "extremely serious and exceptional". He did, however, say that his assessment was that "Finland is not facing a military threat."
Finland's allies quickly condemned the violation. Nato Secretary General Mark Rutte said it was "yet another dangerous incident" caused by Russia's invasion of Ukraine. The EU's top diplomat, Kaja Kallas, called it the latest in "an ever-growing series of reckless provocations by Moscow."
Finland's Foreign Minister Elina Valtonen told the BBC News Channel that Nato would be reinforcing defences on its eastern and northern flanks.
She also said her country "will be closely co-operating" with members of the alliance, adding that she had been in contact with the UK's Foreign Secretary Ed Miliband.
"I think this is a very critical situation where each and every one in the alliance needs to make sure that we bolster our defence and deterrence," Valtonen said.
Russia is yet to comment on either incident, but their ambassador has been summoned by authorities in Helsinki.
Finland's defence committee chairman Heikki Autto said that Russia's full-scale invasion of Ukraine, which began in 2022, was causing "all kinds of dangerous situations all around Europe".
However, he told BBC Radio 4's Today programme it did not have any evidence to suggest the latest alleged airspace violation had been deliberate and the government did not see "any immediate threat".
According to Justin Crump, CEO of the defence intelligence firm Sibylline, a deliberate provocation is nonetheless the most likely explanation for the missile flying into Finnish territory.
He told the BBC it was unlikely that a "comparatively modern missile with electronic systems that are quite sophisticated" went off course in this way, especially since it was "on a route that would take it to Finland's main armaments depot, and if you extend it far enough, the Norwegian military headquarters".
For Crump, it is more likely that a missile was deliberately sent into Finnish territory, in such a way that it would test defences and resolve, without causing an escalation.
He said it would be "very useful for the Russians to learn an awful lot about Nato air defences, reaction times over Finland, how quick we'll respond to something", all the while maintaining "plausible deniability".
There have been growing warnings about Russian grey-zone or hybrid warfare in Europe, from explosive drones found in Leipzig airport to allegations of arson and sabotage plots at defence manufacturing sites.
The ultimate goal, he argues, is to "paralyse us in terms of our decision-making by lots of small incidents happening until you don't know where the threshold is anymore."`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmq55l7xl5qpo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-26T16:48:08+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/6630/live/dca7bb10-012e-11f2-b23c-992667df8a33.jpg",
    readTime: 10,
  },
  {
    id: "buffett-s-children-remain-in-control-at-c0353450",
    title: "Buffett's children remain in control at Berkshire... for now",
    titleJa: "Buffett's children remain in control at Berkshire... for now",
    summaryJa: "The Estate of Warren E. Buffett is now the official owner of Berkshire Hathaway shares representing nearly 30% of the shareholders' voting power.",
    bodyOriginal: `(This is the Warren Buffett Watch newsletter, news and analysis on all things Warren Buffett and Berkshire Hathaway. You can sign up here to receive it every Friday evening in your inbox.)
Buffett's children remain in control at Berkshire ... for now
The Estate of Warren E. Buffett is now the official owner of Berkshire Hathaway shares representing nearly 30% of the shareholder voting power, retaining the effective control over the company that Buffett maintained for six decades since taking over the failing textile company in 1965.
SEC filings this week formally disclose the estate owns 182,140 Class A shares, which is 38.4% of outstanding A shares.
It also owns 1,162 Class B shares. That's less than 0.01% of B shares outstanding.
The share numbers are unchanged from Warren Buffett's reported holdings as of mid-November, after he made his $5.5 billion of Thanksgiving donations to four family foundations.
The B shares carry 1/1,500th of the A shares' economic interest but have only 1/10,000th of the A shares' voting power. (Investopedia has an explainer.)
As a result, the filing says the estate controls "29.6% of the aggregate voting power of the outstanding shares of both classes and 12.9% of the economic interest of the outstanding shares of both classes."
As of Thursday's close, the estate's shares are valued at $160.6 billion.
The filing notes that in keeping with Buffett's will, his three children, Susan A. Buffett, Howard G. Buffett, and Peter A. Buffett, were "duly appointed" on December 14 by a Douglas County (Nebraska) probate court to jointly administer the estate, and "unless otherwise provided by Mr. Buffett's last will and testament, must act jointly in voting and disposing of the shares."
In July, Buffett said he wanted all his Berkshire shares to be donated by the end of 2034.
His death and that mandate have raised concerns on the board and elsewhere that Berkshire, and its almost $400 billion in cash, could be targeted by activist investors. Some shareholders may also push Berkshire to drop Buffett's long-standing refusal to pay a dividend.
At the 2016 annual meeting, Buffett said he thought an activist attack was "very, very unlikely" because the "numbers would be staggering" and Berkshire share buybacks would keep its share price roughly in line with its intrinsic value so there would not be "a lot of money to be made by breaking [the company] up." (See Highlights from CNBC's Buffett Archive below.)
That was, though, before Berkshire had accumulated its very large cash pile.
Even so, Buffett's longtime friend, corporate governance expert Lawrence Cunningham tells Fortune he predicts any attack is probably several years away.
While he guesses "at least one [to] three of the giant activist firms have somebody who is knowledgeable and paying some attention to this," the Buffett family still has voting control, and it takes a lot of time to organize a campaign.
In addition, Berkshire's stock has remained strong. Cunningham says CEO Greg Abel has to make sure there are no weak spots for activists to exploit.
"The primary test of whether an activist will go after a company is performance. If a company outperforms every year, the activist has no case to challenge. Greg's first line of defense is just to maintain performance."
Prominent VC: Buffett was 'obituary maxxing' with 'left-wing contributions.' Musk apparently agrees.
Some prominent venture capitalists, including President Trump's former AI and crypto czar David Sacks, are criticizing Warren Buffett for donating almost all of his more than $160 billion net worth to "woke" charities instead of leaving it to his family.
The comments last Friday by Sacks and two of his co-hosts on their "All-In" podcast, Jason Calacanis and Chamath Palihapitiya, generated lots of internet comments, including a one-word post from Elon Musk, the world's richest person.
In an X post responding to an excerpt of the podcast, Musk wrote, "Yeah."
In the clip, Sacks said Buffett was directing his money to foundations that "are run by people with super left-wing views...who are paying for abortions and funding a bunch of things that only very woke people, I think, could ever really agree with. It doesn't really benefit the average person."
Sacks said giving huge amounts to charities is a "great model," but he thinks Buffett should have donated to "libraries and parks and public works — things that benefit the public," as steel industrialist Andrew Carnegie did at the beginning of the 20th century.
He agreed with a co-host's suggestion Buffett should have donated Berkshire shares to American children through Trump Accounts, but "that doesn't get you a better obituary in The New York Times... He was obituary maxxing."
Sacks thinks it was "kind of weird" that Buffett's grandchildren each received just $500,000 and each of his children got $20 million. "I guess they can buy a nice beach house, but they don't have the money to upkeep it."
Business Insider quotes a fourth co-host, David Friedberg, offering what it calls a "partial defense," arguing that Buffett gave his children a "blessing" by allowing them the "opportunity to spend their lives being charitable."
It also quotes from a statement it received from Sacks saying he has praised Buffett as "one of the greatest investors who ever lived" with "tremendous integrity," but his "comments about his will stand."
BI reports clips of the podcast "drew criticism from other members of the tech and VC communities," including Seth Bannon who wrote an extensive rebuttal on X, contending the criticism reflects the "moral rot" in modern society.
"People who criticize this are essentially saying 'You should use your wealth to spend on yourself, on your family, and on your friends. Not on some poor child you've never met in a city you've never even been to.'
"We must reject that with everything we've got."
BUFFETT & BERKSHIRE AROUND THE INTERNET
Some links may require a subscription:
- Fortune on MSN: Warren Buffett's Berkshire made an estimated $7 billion on BYD. Now Michael Burry owns the stock too
- Fortune on MSN (opinion): Warren Buffett's will reveals why the great wealth transfer isn't really going to women
- Harvard Business School: Remembering Warren Buffett: 'A model of integrity, care and optimism'
- New Hampshire Union Leader (opinion): Jeff Woodburn: A lesson Warren Buffett learned in NH
- Stansberry Research (Whitney Tilson): What Warren Buffett Taught Me
HIGHLIGHTS FROM CNBC'S BUFFETT ARCHIVE
Should Berkshire guard against activist investors? (2016)
Warren Buffett and Charlie Munger explain why they're not that concerned about the threat of activist investors to Berkshire's future.
CAROL LOOMIS: Have you considered installing corporate defenses that might prevent future generations of activists from trying to break up Berkshire Hathaway?
WARREN BUFFETT: Yeah, I used to worry more about that than I do now.
Partly, size is one factor.
I think the more important factor would be that Berkshire will always be in a position to repurchase very significant amounts of stock, and as long as it's willing to buy that stock at some price — and it should be — close to intrinsic value, there should not be a large margin, in terms of anybody that might come along and think there'd be a lot of money to be made by breaking up.
There would be money lost by breaking it up, in terms of we'd lose — there'd be certain advantages lost...
I think the numbers involved would be staggering, and I think we have a shareholder base that recognizes the advantages of both the Berkshire businesses and its culture and — so I think it's very, very unlikely...
But there have been periods in business history where stocks sold at — where practically all stocks — sold at dramatic discounts from what you might call intrinsic value. And it's interesting that very little activity occurred there.
CHARLIE MUNGER: I think we have almost no worries at all on this subject, and that most other people have a lot of thoroughly justifiable worry, and I think that helps us. So, I look forward on this subject with optimism.
WARREN BUFFETT: You want to explain how it helps us, Charlie?
CHARLIE MUNGER: Well, if you're being attacked by people you regard as evil and destructive and so on, and you want a strong ally, how many people would you pick in preference to Berkshire?
WARREN BUFFETT: My name is Warren Buffett and I approve of that message. (Laughter)
BERKSHIRE STOCK WATCH
Four weeks
Twelve months
BRK.A stock price: $882,000.00
BRK.B stock price: $587.84
BRK.B P/E (TTM): 16.41
Berkshire market capitalization: $1,248,992,912,377
Berkshire Cash as of Sept. 30: $377.4 billion (Up 3.3% from June 30)
Excluding Rail Cash and Subtracting T-Bills Payable: $352.3 billion (Down 1.9% from June 30)
Berkshire repurchased $9.6 billion of its shares in Q3 2026.
BERKSHIRE'S TOP EQUITY HOLDINGS - Dec. 24, 2026
Berkshire's top holdings of disclosed publicly traded stocks in the U.S. and Japan, by market value, based on the latest closing prices.
Holdings are as of September 30, 2026, as reported in Berkshire Hathaway's 13F filing on November 16, 2026, except for:
- Mitsubishi, which is as of April 30, 2026
The full list of holdings and current market values is available from CNBC.com's Berkshire Hathaway Portfolio Tracker.
QUESTIONS OR COMMENTS
Correction: Last week's newsletter included an erroneous link to Berkshire's SEC filing disclosing its purchase of Delta Air Lines shares. This is the correct link.
Please send any questions or comments about the newsletter to me at alex.crippen@cnbc.com. (Sorry, but we don't forward questions or comments to Berkshire Hathaway.)
If you aren't already subscribed to this newsletter, you can sign up here.
Previous newsletters are available here.
Also, Buffett's annual letters to shareholders are highly recommended reading. They are collected here on Berkshire's website.
-- Alex Crippen, Editor, Warren Buffett Watch`,
    bodyJa: `(This is the Warren Buffett Watch newsletter, news and analysis on all things Warren Buffett and Berkshire Hathaway. You can sign up here to receive it every Friday evening in your inbox.)
Buffett's children remain in control at Berkshire ... for now
The Estate of Warren E. Buffett is now the official owner of Berkshire Hathaway shares representing nearly 30% of the shareholder voting power, retaining the effective control over the company that Buffett maintained for six decades since taking over the failing textile company in 1965.
SEC filings this week formally disclose the estate owns 182,140 Class A shares, which is 38.4% of outstanding A shares.
It also owns 1,162 Class B shares. That's less than 0.01% of B shares outstanding.
The share numbers are unchanged from Warren Buffett's reported holdings as of mid-November, after he made his $5.5 billion of Thanksgiving donations to four family foundations.
The B shares carry 1/1,500th of the A shares' economic interest but have only 1/10,000th of the A shares' voting power. (Investopedia has an explainer.)
As a result, the filing says the estate controls "29.6% of the aggregate voting power of the outstanding shares of both classes and 12.9% of the economic interest of the outstanding shares of both classes."
As of Thursday's close, the estate's shares are valued at $160.6 billion.
The filing notes that in keeping with Buffett's will, his three children, Susan A. Buffett, Howard G. Buffett, and Peter A. Buffett, were "duly appointed" on December 14 by a Douglas County (Nebraska) probate court to jointly administer the estate, and "unless otherwise provided by Mr. Buffett's last will and testament, must act jointly in voting and disposing of the shares."
In July, Buffett said he wanted all his Berkshire shares to be donated by the end of 2034.
His death and that mandate have raised concerns on the board and elsewhere that Berkshire, and its almost $400 billion in cash, could be targeted by activist investors. Some shareholders may also push Berkshire to drop Buffett's long-standing refusal to pay a dividend.
At the 2016 annual meeting, Buffett said he thought an activist attack was "very, very unlikely" because the "numbers would be staggering" and Berkshire share buybacks would keep its share price roughly in line with its intrinsic value so there would not be "a lot of money to be made by breaking [the company] up." (See Highlights from CNBC's Buffett Archive below.)
That was, though, before Berkshire had accumulated its very large cash pile.
Even so, Buffett's longtime friend, corporate governance expert Lawrence Cunningham tells Fortune he predicts any attack is probably several years away.
While he guesses "at least one [to] three of the giant activist firms have somebody who is knowledgeable and paying some attention to this," the Buffett family still has voting control, and it takes a lot of time to organize a campaign.
In addition, Berkshire's stock has remained strong. Cunningham says CEO Greg Abel has to make sure there are no weak spots for activists to exploit.
"The primary test of whether an activist will go after a company is performance. If a company outperforms every year, the activist has no case to challenge. Greg's first line of defense is just to maintain performance."
Prominent VC: Buffett was 'obituary maxxing' with 'left-wing contributions.' Musk apparently agrees.
Some prominent venture capitalists, including President Trump's former AI and crypto czar David Sacks, are criticizing Warren Buffett for donating almost all of his more than $160 billion net worth to "woke" charities instead of leaving it to his family.
The comments last Friday by Sacks and two of his co-hosts on their "All-In" podcast, Jason Calacanis and Chamath Palihapitiya, generated lots of internet comments, including a one-word post from Elon Musk, the world's richest person.
In an X post responding to an excerpt of the podcast, Musk wrote, "Yeah."
In the clip, Sacks said Buffett was directing his money to foundations that "are run by people with super left-wing views...who are paying for abortions and funding a bunch of things that only very woke people, I think, could ever really agree with. It doesn't really benefit the average person."
Sacks said giving huge amounts to charities is a "great model," but he thinks Buffett should have donated to "libraries and parks and public works — things that benefit the public," as steel industrialist Andrew Carnegie did at the beginning of the 20th century.
He agreed with a co-host's suggestion Buffett should have donated Berkshire shares to American children through Trump Accounts, but "that doesn't get you a better obituary in The New York Times... He was obituary maxxing."
Sacks thinks it was "kind of weird" that Buffett's grandchildren each received just $500,000 and each of his children got $20 million. "I guess they can buy a nice beach house, but they don't have the money to upkeep it."
Business Insider quotes a fourth co-host, David Friedberg, offering what it calls a "partial defense," arguing that Buffett gave his children a "blessing" by allowing them the "opportunity to spend their lives being charitable."
It also quotes from a statement it received from Sacks saying he has praised Buffett as "one of the greatest investors who ever lived" with "tremendous integrity," but his "comments about his will stand."
BI reports clips of the podcast "drew criticism from other members of the tech and VC communities," including Seth Bannon who wrote an extensive rebuttal on X, contending the criticism reflects the "moral rot" in modern society.
"People who criticize this are essentially saying 'You should use your wealth to spend on yourself, on your family, and on your friends. Not on some poor child you've never met in a city you've never even been to.'
"We must reject that with everything we've got."
BUFFETT & BERKSHIRE AROUND THE INTERNET
Some links may require a subscription:
- Fortune on MSN: Warren Buffett's Berkshire made an estimated $7 billion on BYD. Now Michael Burry owns the stock too
- Fortune on MSN (opinion): Warren Buffett's will reveals why the great wealth transfer isn't really going to women
- Harvard Business School: Remembering Warren Buffett: 'A model of integrity, care and optimism'
- New Hampshire Union Leader (opinion): Jeff Woodburn: A lesson Warren Buffett learned in NH
- Stansberry Research (Whitney Tilson): What Warren Buffett Taught Me
HIGHLIGHTS FROM CNBC'S BUFFETT ARCHIVE
Should Berkshire guard against activist investors? (2016)
Warren Buffett and Charlie Munger explain why they're not that concerned about the threat of activist investors to Berkshire's future.
CAROL LOOMIS: Have you considered installing corporate defenses that might prevent future generations of activists from trying to break up Berkshire Hathaway?
WARREN BUFFETT: Yeah, I used to worry more about that than I do now.
Partly, size is one factor.
I think the more important factor would be that Berkshire will always be in a position to repurchase very significant amounts of stock, and as long as it's willing to buy that stock at some price — and it should be — close to intrinsic value, there should not be a large margin, in terms of anybody that might come along and think there'd be a lot of money to be made by breaking up.
There would be money lost by breaking it up, in terms of we'd lose — there'd be certain advantages lost...
I think the numbers involved would be staggering, and I think we have a shareholder base that recognizes the advantages of both the Berkshire businesses and its culture and — so I think it's very, very unlikely...
But there have been periods in business history where stocks sold at — where practically all stocks — sold at dramatic discounts from what you might call intrinsic value. And it's interesting that very little activity occurred there.
CHARLIE MUNGER: I think we have almost no worries at all on this subject, and that most other people have a lot of thoroughly justifiable worry, and I think that helps us. So, I look forward on this subject with optimism.
WARREN BUFFETT: You want to explain how it helps us, Charlie?
CHARLIE MUNGER: Well, if you're being attacked by people you regard as evil and destructive and so on, and you want a strong ally, how many people would you pick in preference to Berkshire?
WARREN BUFFETT: My name is Warren Buffett and I approve of that message. (Laughter)
BERKSHIRE STOCK WATCH
Four weeks
Twelve months
BRK.A stock price: $882,000.00
BRK.B stock price: $587.84
BRK.B P/E (TTM): 16.41
Berkshire market capitalization: $1,248,992,912,377
Berkshire Cash as of Sept. 30: $377.4 billion (Up 3.3% from June 30)
Excluding Rail Cash and Subtracting T-Bills Payable: $352.3 billion (Down 1.9% from June 30)
Berkshire repurchased $9.6 billion of its shares in Q3 2026.
BERKSHIRE'S TOP EQUITY HOLDINGS - Dec. 24, 2026
Berkshire's top holdings of disclosed publicly traded stocks in the U.S. and Japan, by market value, based on the latest closing prices.
Holdings are as of September 30, 2026, as reported in Berkshire Hathaway's 13F filing on November 16, 2026, except for:
- Mitsubishi, which is as of April 30, 2026
The full list of holdings and current market values is available from CNBC.com's Berkshire Hathaway Portfolio Tracker.
QUESTIONS OR COMMENTS
Correction: Last week's newsletter included an erroneous link to Berkshire's SEC filing disclosing its purchase of Delta Air Lines shares. This is the correct link.
Please send any questions or comments about the newsletter to me at alex.crippen@cnbc.com. (Sorry, but we don't forward questions or comments to Berkshire Hathaway.)
If you aren't already subscribed to this newsletter, you can sign up here.
Previous newsletters are available here.
Also, Buffett's annual letters to shareholders are highly recommended reading. They are collected here on Berkshire's website.
-- Alex Crippen, Editor, Warren Buffett Watch`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/26/buffetts-children-remain-in-control-at-berkshire-for-now.html",
    publishedAt: "2026-12-26T13:52:10+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "these-two-professors-say-the-unlikely-so-d4d06da3",
    title: "These two professors say the unlikely solutions to America’s affordability crisis may come from the world’s poorest countries",
    titleJa: "These two professors say the unlikely solutions to America’s affordability crisis may come from the world’s poorest countries",
    summaryJa: "Vijay Govindarajan and Amos Winter, authors of ‘Global by Design,’ explain why products built for poor countries can disrupt rich ones",
    bodyOriginal: `Vijay Govindarajan and Amos Winter, authors of ‘Global by Design,’ explain why products built for poor countries can disrupt rich ones`,
    bodyJa: `Vijay Govindarajan and Amos Winter, authors of ‘Global by Design,’ explain why products built for poor countries can disrupt rich ones`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/these-two-professors-say-the-unlikely-solutions-to-americas-affordability-crisis-may-come-from-the-worlds-poorest-countries-effb44cb?mod=mw_rss_topstories",
    publishedAt: "2026-12-26T12:35:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-43624261",
    readTime: 2,
  },
  {
    id: "keep-the-labels-and-sell-it-straight-awa-36c63e28",
    title: "Keep the labels and sell it straight away - how to make money from unwanted Christmas presents",
    titleJa: "Keep the labels and sell it straight away - how to make money from unwanted Christmas presents",
    summaryJa: "From keeping labels intact to avoiding online scammers, experts share their tips.",
    bodyOriginal: `Keep the labels and sell it straight away - how to make money from unwanted Christmas presents
- Published
It's the day after Christmas, and most of us have received a present we don't like, then felt too embarrassed to ask for a receipt so we can exchange it for something else.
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
It's the day after Christmas, and most of us have received a present we don't like, then felt too embarrassed to ask for a receipt so we can exchange it for something else.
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
    publishedAt: "2026-12-26T09:50:53+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/2eab/live/c470a780-fd34-11f1-83aa-1be806eb3ef7.jpg",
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

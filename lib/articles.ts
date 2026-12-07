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
    id: "bitcoin-rebounds-past-48-000-as-ai-labs-107cd625",
    title: "Bitcoin rebounds past $48,000 as AI labs calm encryption panic, but choppy trading ahead",
    titleJa: "Bitcoin rebounds past $48,000 as AI labs calm encryption panic, but choppy trading ahead",
    summaryJa: "Analysts say the cryptocurrency is primed for a short-term relief rally after plunging to its most oversold levels on record last week.",
    bodyOriginal: `Bitcoin was trading above $48,000 early on Monday, having hit its weakest level in nearly three years on Saturday after a late-week sell-off wiped out more than a quarter of its value from Tuesday's close.
The cryptocurrency had dropped to a low of about $40,900 on Saturday, ending the day over 9% lower. It rebounded about 7% on Sunday, and continued rising Monday, last trading at $48,040.
Analysts say the cryptocurrency is primed for a short-term relief rally after plunging to its most oversold levels on record last week, though choppy trading and a new overhang around AI-driven encryption risks are likely to keep a lid on gains near $60,000.
Bitcoin's slide accelerated into Friday, sending it below January 2024 levels, after the U.S. National Security Agency issued a warning urging faster adoption of post-quantum cryptography. That sparked more than $4.5 billion in leveraged liquidations alongside viral social-media rumors regarding artificial intelligence breakthroughs that OpenAI researchers subsequently denied.
Post-quantum security standards are designed to protect systems against attacks from future quantum computers.
The NSA is also weighing sweeping restrictions on AI-powered cryptography research by AI companies, Reuters reported, citing two people familiar with the matter, amid mounting concern over the ability of AI to find more such weaknesses.
On Saturday, Anthropic and OpenAI issued a rare joint statement confirming their unreleased models had uncovered mathematical weaknesses in legacy internet cryptography, but stressed the discoveries pose no immediate threat to the public and do not affect National Institute of Standards and Technology post-quantum standards.
Both labs said they were accelerating internal post-quantum migrations to the first half of 2027 and tightening model safeguards.
Matthew Maley, chief market strategist at trading firm Miller Tabak + Co., said in a Sunday report that bitcoin's daily relative strength index, a momentum indicator that measures the speed and size of recent price changes on a 0 to 100 scale, plunged below 14 — its most oversold reading on record.
Meanwhile, bitcoin traded three standard deviations below its 20-week moving average alongside single-digit sentiment readings, creating conditions for a relief bounce. The reassurances from the two frontier AI labs have also helped lift sentiment.
BTIG Managing Director Jonathan Krinsky flagged downside exhaustion at the $40,875 low in a note Sunday, calling for "backing and filling up towards $60k," even as the broader trend remains bearish.
Even with immediate panic subsiding, sell-side analysts are beginning to price in a multi-year overhang around how and at what speed a decentralized network can coordinate the migration of millions of bitcoins sitting in legacy wallets.
In a Friday note downgrading its forecasts, Geoffrey Kendrick, global head of digital assets research at Standard Chartered, slashed his year-end 2026 bitcoin target by 40% to $60,000, and halved his 2027 to 2030 targets.
While Kendrick emphasized that bitcoin's blockchain itself is secure, echoing statements from crypto experts, he estimated that roughly 2 million bitcoin held in old-style self-custodied addresses with exposed public keys cannot be forcibly migrated under the cryptocurrency's decentralized governance. This will create a two-to-three-year overhang that could weigh on bitcoin's market dominance.
Heading into Monday's session, $60,000 now marks both the broken technical support level and Standard Chartered's revised year-end anchor, said the note.`,
    bodyJa: `Bitcoin was trading above $48,000 early on Monday, having hit its weakest level in nearly three years on Saturday after a late-week sell-off wiped out more than a quarter of its value from Tuesday's close.
The cryptocurrency had dropped to a low of about $40,900 on Saturday, ending the day over 9% lower. It rebounded about 7% on Sunday, and continued rising Monday, last trading at $48,040.
Analysts say the cryptocurrency is primed for a short-term relief rally after plunging to its most oversold levels on record last week, though choppy trading and a new overhang around AI-driven encryption risks are likely to keep a lid on gains near $60,000.
Bitcoin's slide accelerated into Friday, sending it below January 2024 levels, after the U.S. National Security Agency issued a warning urging faster adoption of post-quantum cryptography. That sparked more than $4.5 billion in leveraged liquidations alongside viral social-media rumors regarding artificial intelligence breakthroughs that OpenAI researchers subsequently denied.
Post-quantum security standards are designed to protect systems against attacks from future quantum computers.
The NSA is also weighing sweeping restrictions on AI-powered cryptography research by AI companies, Reuters reported, citing two people familiar with the matter, amid mounting concern over the ability of AI to find more such weaknesses.
On Saturday, Anthropic and OpenAI issued a rare joint statement confirming their unreleased models had uncovered mathematical weaknesses in legacy internet cryptography, but stressed the discoveries pose no immediate threat to the public and do not affect National Institute of Standards and Technology post-quantum standards.
Both labs said they were accelerating internal post-quantum migrations to the first half of 2027 and tightening model safeguards.
Matthew Maley, chief market strategist at trading firm Miller Tabak + Co., said in a Sunday report that bitcoin's daily relative strength index, a momentum indicator that measures the speed and size of recent price changes on a 0 to 100 scale, plunged below 14 — its most oversold reading on record.
Meanwhile, bitcoin traded three standard deviations below its 20-week moving average alongside single-digit sentiment readings, creating conditions for a relief bounce. The reassurances from the two frontier AI labs have also helped lift sentiment.
BTIG Managing Director Jonathan Krinsky flagged downside exhaustion at the $40,875 low in a note Sunday, calling for "backing and filling up towards $60k," even as the broader trend remains bearish.
Even with immediate panic subsiding, sell-side analysts are beginning to price in a multi-year overhang around how and at what speed a decentralized network can coordinate the migration of millions of bitcoins sitting in legacy wallets.
In a Friday note downgrading its forecasts, Geoffrey Kendrick, global head of digital assets research at Standard Chartered, slashed his year-end 2026 bitcoin target by 40% to $60,000, and halved his 2027 to 2030 targets.
While Kendrick emphasized that bitcoin's blockchain itself is secure, echoing statements from crypto experts, he estimated that roughly 2 million bitcoin held in old-style self-custodied addresses with exposed public keys cannot be forcibly migrated under the cryptocurrency's decentralized governance. This will create a two-to-three-year overhang that could weigh on bitcoin's market dominance.
Heading into Monday's session, $60,000 now marks both the broken technical support level and Standard Chartered's revised year-end anchor, said the note.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/bitcoin-rebounds-ai-encryption.html",
    publishedAt: "2026-12-07T07:26:07+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 9,
  },
  {
    id: "wall-street-is-no-longer-going-to-sleep-6ec57a6c",
    title: "Wall Street is no longer going to sleep. What does that mean for global investors?",
    titleJa: "Wall Street is no longer going to sleep. What does that mean for global investors?",
    summaryJa: "The battle for global capital is not confined to traditional market hours anymore, as U.S. stock exchanges extend trading to reach investors across time zones.",
    bodyOriginal: `The battle for global capital is no longer confined to traditional market hours, as U.S. stock exchanges extend their trading day to reach investors across time zones.
U.S. stock exchanges have moved toward a near-round-the-clock trading model, in a shift that could impact global capital flows, give Asian investors a greater role in determining U.S. stock prices and intensify competition among the world's financial centers, said market watchers.
Under the new 23/5 trading model, exchanges will operate an overnight session from 9 p.m. to 4 a.m. Eastern Time, with a one-hour daily closure for operational processing.
While overnight trading has been available through alternative trading systems and brokerages for years, the participation of traditional exchanges could bring greater liquidity, legitimacy and institutional participation.
Thomas Peterffy, chairman at financial services firm Interactive Brokers, told CNBC's "Squawk Box Asia" that he expects overnight trading volumes to eventually rival those of the regular U.S. session over the next 10 to 15 years, adding that overnight trading volumes on his platform had doubled over the past year, reaching roughly 2 million shares per session.
Price takers to price makers
One of the most consequential implications of this near 23/5 trading is the potential redistribution of influence over the direction of the world's largest equity market.
Historically, Asian investors have taken their cues from Wall Street's overnight performance. Extended trading could increasingly reshape that dynamic, allowing developments in Asia to be reflected in U.S. equity prices in real time.
Ultimately, liquidity is driven by investor interest, not by hours open. Just because the store is open doesn't mean you have foot traffic.James Sullivan
“Over time, this could make price discovery more continuous and geographically diverse, with international investors playing a greater role in influencing U.S. equity prices,” said Billy Leung, senior investment strategist at Global X ETFs.
Extended trading between 8 p.m. and 4 a.m. Eastern Time accounted for about 0.8% of U.S. dollar value traded in the second quarter of 2026, double the level a year earlier and up from about 0.1% in 2021, according to J.P. Morgan Asset Management.
A 2025 survey by the Depository Trust & Clearing Corporation suggested that 24/5 overnight trading could account for as much as 10% of total volume by 2028.
Battle for global capital
Greater accessibility to U.S. equities could also put pressure on rival exchanges, particularly in Asia, where investors could increasingly start choosing between domestic and American stocks during the same trading hours.
Hong Kong's stock exchange is already exploring extending its trading day to as long as 15.5 hours.
“Reducing the practical barriers to accessing U.S. equities could make them incrementally more attractive to international investors, particularly those who have historically been constrained by time-zone differences,” Leung said.
But longer trading hours alone may not be enough to pull capital away from other markets.
“Ultimately, liquidity is driven by investor interest, not by hours open. Just because the store is open doesn't mean you have foot traffic,” James Sullivan, co-head of global fundamental research at J.P. Morgan, told CNBC's "Squawk Box Asia."
The shift could also encourage more international companies to pursue U.S. listings, giving them access to a geographically broader investor base and the world's deepest capital markets.
More trading, more risk?
The central question facing investors is whether longer trading hours will create new liquidity or simply spread existing liquidity thin.
“Just because the restaurant's open doesn't mean I want to have dinner at two in the morning,” Sullivan said. He expects liquidity to be dispersed across more trading hours in the short term, potentially exacerbating volatility and widening bid-ask spreads.
Overnight bid-ask spreads for S&P 500 stocks are already about 3.1 times wider than during regular trading hours, according to Citadel Securities data cited by J.P. Morgan Asset Management.
Trading is also highly concentrated, with the 10 most actively traded securities, mostly large-cap technology stocks and leveraged exchange-traded funds, accounting for about half of overnight volume.
Interactive Brokers' Peterffy advocated using limit orders, which allow investors to specify the price at which they are willing to buy or sell, rather than market orders. “Market orders can really give you very silly prices,” he said.
The transition could also place additional operational burdens on financial institutions, requiring around-the-clock staffing, surveillance and risk-management capabilities.
And as traditional stock markets increasingly emulate the accessibility of cryptocurrency markets, the temptation for retail investors to trade more frequently could grow.
“The ability to trade around the clock does not necessarily mean it is always advantageous to do so,” Leung said.`,
    bodyJa: `The battle for global capital is no longer confined to traditional market hours, as U.S. stock exchanges extend their trading day to reach investors across time zones.
U.S. stock exchanges have moved toward a near-round-the-clock trading model, in a shift that could impact global capital flows, give Asian investors a greater role in determining U.S. stock prices and intensify competition among the world's financial centers, said market watchers.
Under the new 23/5 trading model, exchanges will operate an overnight session from 9 p.m. to 4 a.m. Eastern Time, with a one-hour daily closure for operational processing.
While overnight trading has been available through alternative trading systems and brokerages for years, the participation of traditional exchanges could bring greater liquidity, legitimacy and institutional participation.
Thomas Peterffy, chairman at financial services firm Interactive Brokers, told CNBC's "Squawk Box Asia" that he expects overnight trading volumes to eventually rival those of the regular U.S. session over the next 10 to 15 years, adding that overnight trading volumes on his platform had doubled over the past year, reaching roughly 2 million shares per session.
Price takers to price makers
One of the most consequential implications of this near 23/5 trading is the potential redistribution of influence over the direction of the world's largest equity market.
Historically, Asian investors have taken their cues from Wall Street's overnight performance. Extended trading could increasingly reshape that dynamic, allowing developments in Asia to be reflected in U.S. equity prices in real time.
Ultimately, liquidity is driven by investor interest, not by hours open. Just because the store is open doesn't mean you have foot traffic.James Sullivan
“Over time, this could make price discovery more continuous and geographically diverse, with international investors playing a greater role in influencing U.S. equity prices,” said Billy Leung, senior investment strategist at Global X ETFs.
Extended trading between 8 p.m. and 4 a.m. Eastern Time accounted for about 0.8% of U.S. dollar value traded in the second quarter of 2026, double the level a year earlier and up from about 0.1% in 2021, according to J.P. Morgan Asset Management.
A 2025 survey by the Depository Trust & Clearing Corporation suggested that 24/5 overnight trading could account for as much as 10% of total volume by 2028.
Battle for global capital
Greater accessibility to U.S. equities could also put pressure on rival exchanges, particularly in Asia, where investors could increasingly start choosing between domestic and American stocks during the same trading hours.
Hong Kong's stock exchange is already exploring extending its trading day to as long as 15.5 hours.
“Reducing the practical barriers to accessing U.S. equities could make them incrementally more attractive to international investors, particularly those who have historically been constrained by time-zone differences,” Leung said.
But longer trading hours alone may not be enough to pull capital away from other markets.
“Ultimately, liquidity is driven by investor interest, not by hours open. Just because the store is open doesn't mean you have foot traffic,” James Sullivan, co-head of global fundamental research at J.P. Morgan, told CNBC's "Squawk Box Asia."
The shift could also encourage more international companies to pursue U.S. listings, giving them access to a geographically broader investor base and the world's deepest capital markets.
More trading, more risk?
The central question facing investors is whether longer trading hours will create new liquidity or simply spread existing liquidity thin.
“Just because the restaurant's open doesn't mean I want to have dinner at two in the morning,” Sullivan said. He expects liquidity to be dispersed across more trading hours in the short term, potentially exacerbating volatility and widening bid-ask spreads.
Overnight bid-ask spreads for S&P 500 stocks are already about 3.1 times wider than during regular trading hours, according to Citadel Securities data cited by J.P. Morgan Asset Management.
Trading is also highly concentrated, with the 10 most actively traded securities, mostly large-cap technology stocks and leveraged exchange-traded funds, accounting for about half of overnight volume.
Interactive Brokers' Peterffy advocated using limit orders, which allow investors to specify the price at which they are willing to buy or sell, rather than market orders. “Market orders can really give you very silly prices,” he said.
The transition could also place additional operational burdens on financial institutions, requiring around-the-clock staffing, surveillance and risk-management capabilities.
And as traditional stock markets increasingly emulate the accessibility of cryptocurrency markets, the temptation for retail investors to trade more frequently could grow.
“The ability to trade around the clock does not necessarily mean it is always advantageous to do so,” Leung said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/nasdaq-nyse-arca-23-5-trading-impact.html",
    publishedAt: "2026-12-07T04:36:05+00:00",
    category: "貿易",
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80",
    readTime: 10,
  },
  {
    id: "new-23-hour-a-day-wall-street-trading-ki-0be19853",
    title: "New 23-hour-a-day Wall Street trading kicks off in Asia",
    titleJa: "New 23-hour-a-day Wall Street trading kicks off in Asia",
    summaryJa: "Investors in key Asian financial hubs can now more easily trade US shares during their own working day.",
    bodyOriginal: `New 23-hour-a-day Wall Street trading kicks off in Asia
- Published
Near-round-the-clock trading has kicked off for shares on five US stock exchanges, including the technology-heavy Nasdaq.
Investors are now able to buy and sell shares in some of the world's biggest companies 23 hours a day, five days a week.
It means it is now easier for investors in key Asian financial hubs - like Tokyo, Shanghai, Seoul and Hong Kong - to trade US shares during their own working day.
But some investors have warned that the changes could have a negative impact on share markets.
"It will add a lot of volatility and low liquidity at off hours. I am not a fan," Dan Ives from investment firm Yorkville Ives and Co told the BBC.
Supporters of the move, however, say it will mean there is more money in the market and will help to ease big swings in share prices overall.
New York Stock Exchange (NYSE) president Lynn Martin said the increased hours would meet international demand, increase liquidity - money flowing in and out of the market - and minimise volatility.
While some investors agree the changes will boost the amount of money in the market, they also highlight that the size of the impact remains unclear.
Shoki Omori, chief strategist at Deutsche Bank in Tokyo, said "The market will obviously benefit in terms of liquidity but it is unclear whether that will change investor behaviour because the main events are still in the US right now".
Alongside the Nasdaq, the Intercontinental Exchange's NYSE Arca, CBOE EDGX, MEMX and 24X will also adopt the new extended hours.
"In today's 'always-on' economy, the boundaries of time and geography are disappearing," the Nasdaq's website says.
The new trading hours began at 21:00 ET on Sunday (02:00 GMT) and will run each week up until Friday 20:00 ET, with a one-hour break every evening for maintenance.
The main US trading session, with its official opening at 09:30 ET and its close at 16:00 ET, remains in place.
Their opening ceremonies have also not been changed.
The extended sessions are intended to make it easier for overseas investors to trade US equities during their own working day without having to wait for US markets to open.
But for traders with access to investment platforms like Robinhood and Charles Schwab, the changes will not make a big difference.
Both platforms already allow customers to trade some US equities at any time five days a week.
But there can be risks to trading after regular hours, including thinner liquidity due to fewer buyers and sellers, meaning it is harder to work out how much a share is really worth.
The new trading hours come as artificial intelligence-related stock prices have seen big swings in recent weeks over investor concerns about the trillions of dollars being spent on the technology.
In choppy morning trade on Monday, shares in chip giant Nvidia were as much as 2.7% lower as investors weigh the impact of a scandal engulfing chief executive Jensen Huang.
Shares in other big tech stocks - including Apple, Microsoft, Tesla and SpaceX - were broadly unchanged.
Related topics
- Published2 days ago`,
    bodyJa: `New 23-hour-a-day Wall Street trading kicks off in Asia
- Published
Near-round-the-clock trading has kicked off for shares on five US stock exchanges, including the technology-heavy Nasdaq.
Investors are now able to buy and sell shares in some of the world's biggest companies 23 hours a day, five days a week.
It means it is now easier for investors in key Asian financial hubs - like Tokyo, Shanghai, Seoul and Hong Kong - to trade US shares during their own working day.
But some investors have warned that the changes could have a negative impact on share markets.
"It will add a lot of volatility and low liquidity at off hours. I am not a fan," Dan Ives from investment firm Yorkville Ives and Co told the BBC.
Supporters of the move, however, say it will mean there is more money in the market and will help to ease big swings in share prices overall.
New York Stock Exchange (NYSE) president Lynn Martin said the increased hours would meet international demand, increase liquidity - money flowing in and out of the market - and minimise volatility.
While some investors agree the changes will boost the amount of money in the market, they also highlight that the size of the impact remains unclear.
Shoki Omori, chief strategist at Deutsche Bank in Tokyo, said "The market will obviously benefit in terms of liquidity but it is unclear whether that will change investor behaviour because the main events are still in the US right now".
Alongside the Nasdaq, the Intercontinental Exchange's NYSE Arca, CBOE EDGX, MEMX and 24X will also adopt the new extended hours.
"In today's 'always-on' economy, the boundaries of time and geography are disappearing," the Nasdaq's website says.
The new trading hours began at 21:00 ET on Sunday (02:00 GMT) and will run each week up until Friday 20:00 ET, with a one-hour break every evening for maintenance.
The main US trading session, with its official opening at 09:30 ET and its close at 16:00 ET, remains in place.
Their opening ceremonies have also not been changed.
The extended sessions are intended to make it easier for overseas investors to trade US equities during their own working day without having to wait for US markets to open.
But for traders with access to investment platforms like Robinhood and Charles Schwab, the changes will not make a big difference.
Both platforms already allow customers to trade some US equities at any time five days a week.
But there can be risks to trading after regular hours, including thinner liquidity due to fewer buyers and sellers, meaning it is harder to work out how much a share is really worth.
The new trading hours come as artificial intelligence-related stock prices have seen big swings in recent weeks over investor concerns about the trillions of dollars being spent on the technology.
In choppy morning trade on Monday, shares in chip giant Nvidia were as much as 2.7% lower as investors weigh the impact of a scandal engulfing chief executive Jensen Huang.
Shares in other big tech stocks - including Apple, Microsoft, Tesla and SpaceX - were broadly unchanged.
Related topics
- Published2 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm7025epy6n3o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-07T04:25:00+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7dff/live/17848fb0-f1ee-11f1-8a6a-99a06e0f920d.png",
    readTime: 8,
  },
  {
    id: "u-s-says-it-disabled-tanker-trying-to-ru-ff485321",
    title: "U.S. says it disabled tanker trying to run Iran blockade as Hormuz talks stall",
    titleJa: "U.S. says it disabled tanker trying to run Iran blockade as Hormuz talks stall",
    summaryJa: "The U.S. disabled a commercial tanker for trying to breach its blockade of Iranian ports, as Gulf mediators struggled to revive stalled peace talks.",
    bodyOriginal: `The U.S. military said Sunday that it disabled a commercial tanker in the Gulf of Oman for trying to breach its blockade of Iranian ports, as Gulf mediators struggled to revive stalled peace talks.
U.S. Central Command said the Angola-flagged Fogas had left an Iranian port and repeatedly ignored instructions from U.S. forces. It reported no crew injuries. American forces have redirected 166 commercial vessels and disabled seven that refused to comply with its orders since July, according to a statement Sunday.
The incident came as Iranian forces have intensified attacks on vessels transiting through the Strait of Hormuz in recent weeks. The conflict over the crucial energy chokepoint between warring powers have escalated to its highest intensity since the summer, The New York Times reported last week.
Iran's Revolutionary Guard Navy said Saturday that five oil tankers caught fire after explosions in the eastern Strait of Hormuz while carrying out what it called illegal crude oil transfers, according to semi-official news outlet Tasnim.
The defense group also repeated its warning to tanker owners and vessel operators that "ignoring maritime warnings and safety principles can expose their huge capital, oil cargoes, and lives of the crew to grave and irreparable risks."
Among the recent attacks, an Indian-flagged crude oil tanker was targeted by an unknown projectile on Saturday off the coast of the United Arab Emirates, according to Indian shipping minister Sarbananda Sonowal.
The U.S. military's naval blockade has prevented Iran from exporting more than $35 billion worth of crude oil during the blockade enforcement this year, CENTCOM said, adding that the curtailed revenue from oil shipment by sea has constrained Iranian leadership from funding "terrorist activities" against the U.S. and its regional allies.
In a separate statement Sunday, CENTCOM said a preliminary assessment found that a U.S. fighter jet that went down near Oman had been mistakenly targeted by another American aircraft. The pilot was rescued and remained in good condition, and an investigation was ongoing, it said.
'Out of hand'
Tensions are escalating as Washington and Tehran remain locked in a diplomatic stalemate more than nine months after the conflict broke out in late February, with Iran ramping up missile and drone attacks on energy infrastructure in the oil-rich region and the U.S. reinforcing economic pressure on the regime through sanctions and a naval blockade.
Iran's foreign minister Abbas Araghchi told Qatari Al Araby TV on Sunday that it is awaiting a response from the U.S. regarding the reopening of the Strait of Hormuz and that the country is ready to open the waterway within two days if its demands are met.
Araghchi told attending leaders at the annual Doha forum on Saturday that the situation with the U.S. remained dangerous unless a certain level of confidence can be established. He also stressed Iran's position to defend itself and that its attacks are focused on U.S. assets in the region, rather than neighboring countries, but "sometimes maybe one rocket goes out of hand," according to Associated Press.
The Iranian official, after a sideline meeting with Qatari Prime Minister on Saturday, also added that past experiences of engaging with the U.S. had not been "positive," with agreements resulting in either a war or a breach, according to the Al Araby interview.
An earlier round of Qatari-mediated talks in Doha in early November had ended without a breakthrough, with a draft proposal circulating for feedback.
Qatari adviser Majed al-Ansari told AP on Sunday that Vice President JD Vance was still in contact with mediators after meeting Qatari and Emirati officials at the White House. The meeting last Thursday was aimed at ensuring messages passed on to Iran through various mediators are accurate and consistent with the Trump administration's position, Axios reported last week, citing two U.S. officials.`,
    bodyJa: `The U.S. military said Sunday that it disabled a commercial tanker in the Gulf of Oman for trying to breach its blockade of Iranian ports, as Gulf mediators struggled to revive stalled peace talks.
U.S. Central Command said the Angola-flagged Fogas had left an Iranian port and repeatedly ignored instructions from U.S. forces. It reported no crew injuries. American forces have redirected 166 commercial vessels and disabled seven that refused to comply with its orders since July, according to a statement Sunday.
The incident came as Iranian forces have intensified attacks on vessels transiting through the Strait of Hormuz in recent weeks. The conflict over the crucial energy chokepoint between warring powers have escalated to its highest intensity since the summer, The New York Times reported last week.
Iran's Revolutionary Guard Navy said Saturday that five oil tankers caught fire after explosions in the eastern Strait of Hormuz while carrying out what it called illegal crude oil transfers, according to semi-official news outlet Tasnim.
The defense group also repeated its warning to tanker owners and vessel operators that "ignoring maritime warnings and safety principles can expose their huge capital, oil cargoes, and lives of the crew to grave and irreparable risks."
Among the recent attacks, an Indian-flagged crude oil tanker was targeted by an unknown projectile on Saturday off the coast of the United Arab Emirates, according to Indian shipping minister Sarbananda Sonowal.
The U.S. military's naval blockade has prevented Iran from exporting more than $35 billion worth of crude oil during the blockade enforcement this year, CENTCOM said, adding that the curtailed revenue from oil shipment by sea has constrained Iranian leadership from funding "terrorist activities" against the U.S. and its regional allies.
In a separate statement Sunday, CENTCOM said a preliminary assessment found that a U.S. fighter jet that went down near Oman had been mistakenly targeted by another American aircraft. The pilot was rescued and remained in good condition, and an investigation was ongoing, it said.
'Out of hand'
Tensions are escalating as Washington and Tehran remain locked in a diplomatic stalemate more than nine months after the conflict broke out in late February, with Iran ramping up missile and drone attacks on energy infrastructure in the oil-rich region and the U.S. reinforcing economic pressure on the regime through sanctions and a naval blockade.
Iran's foreign minister Abbas Araghchi told Qatari Al Araby TV on Sunday that it is awaiting a response from the U.S. regarding the reopening of the Strait of Hormuz and that the country is ready to open the waterway within two days if its demands are met.
Araghchi told attending leaders at the annual Doha forum on Saturday that the situation with the U.S. remained dangerous unless a certain level of confidence can be established. He also stressed Iran's position to defend itself and that its attacks are focused on U.S. assets in the region, rather than neighboring countries, but "sometimes maybe one rocket goes out of hand," according to Associated Press.
The Iranian official, after a sideline meeting with Qatari Prime Minister on Saturday, also added that past experiences of engaging with the U.S. had not been "positive," with agreements resulting in either a war or a breach, according to the Al Araby interview.
An earlier round of Qatari-mediated talks in Doha in early November had ended without a breakthrough, with a draft proposal circulating for feedback.
Qatari adviser Majed al-Ansari told AP on Sunday that Vice President JD Vance was still in contact with mediators after meeting Qatari and Emirati officials at the White House. The meeting last Thursday was aimed at ensuring messages passed on to Iran through various mediators are accurate and consistent with the Trump administration's position, Axios reported last week, citing two U.S. officials.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/iran-trump-war-hormuz-oil.html",
    publishedAt: "2026-12-07T02:47:29+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "china-s-3-trillion-succession-planning-t-e9fe5dc3",
    title: "China’s $3 trillion succession-planning test for Beijing’s ‘common prosperity’",
    titleJa: "China’s $3 trillion succession-planning test for Beijing’s ‘common prosperity’",
    summaryJa: "Modern China's first generation of entrepreneurs face a business transition test.",
    bodyOriginal: `BEIJING — The architects of China's Hurun rich list are now looking at second-generation business leaders "who excel at preserving family wealth and creating new value," reflecting growing national attention on the issue.
The new rankings, released Nov. 29 with insurance giant AXA, signal a growing urgency in China to ensure stability for an estimated 3 million, largely family-owned, companies set for generational transition in the next five to 10 years.
Inclusion in the next-generation list was based on factors such as how much value a successor created after taking over, ability to innovate and build new businesses.
"Most of the large private fortunes were built by one generation of founders who started out in the 1980s and 1990s, and many of them are now in their sixties and seventies," said Ryan Lin of Bayfront Law. "The shift in focus from 'who made the money' to 'who inherits and runs it' shows that the elite is starting to look more like an established class with something to pass on, not just a group of founders."
"Inherited wealth sits uneasily with a policy goal of narrowing wealth gaps, and China still has no inheritance or estate tax," Lin said.
Beijing's crackdown on tech companies just over five years ago came as Chinese President Xi Jinping emphasized the need to support moderate wealth for all — or "common prosperity."
But in a rare meeting with Chinese entrepreneurs including Alibaba's Jack Ma early last year, Xi noted the need for them to emphasize cultivation of business successors. A subsequent private sector promotion law called broadly for improving internal governance.
Several chaotic inheritance disputes at Chinese companies in recent years have increased interest in succession planning and on reducing risks around a business' ability to survive, said Henry Ji, partner of Zhong Lun Law firm, Beijing, private wealth and tax.
"If you don't have succession planning within China then your listed company could fall down overnight," Ji said. He noted that state-owned capital may also be invested in the business, giving them an interest in ensuring the companies do well.
The AXA Hurun China NextGen Report 2026 lists 150 second-generation entrepreneurs, with an average age of 39. Several are even younger. Industrial equipment, chemicals and consumer goods sectors had the highest representation.
More than 1,300 of entrepreneurs on the Hurun China Rich List are 40 years old or older, and around 300 are 70 or older, Rupert Hoogewerf, chair and chief researcher of Hurun Group, said in a press release.
"Ideally, I think entrepreneurs should have their succession arrangements in place before they turn 70," he said. "The Hurun China Rich List has chronicled how the first generation built businesses from scratch. The story to watch today is how their successors build on those achievements and go further."
Hoogewerf expects wealthy Chinese families to pass on 21 trillion yuan ($3.15 trillion) over the next 10 years, add far more in coming decades.
The top 50 members of the list include Leadmicro Chair Wang Lei, Hengtong Optic-Electric Chair Cui Wei and Sino Biopharmaceutical Chair and Executive Director Theresa Tse, according to Hurun.
Five decades after China began opening its economy to the private sector, "first generation entrepreneurs are transitioning their wealth, business and wisdom to the next gen," said Mu Chen, CEO of Canopy, a Singapore-based company sells artificial intelligence-powered solutions for family offices.
He highlighted challenges such as splitting a business among multiple family members, and a difference in culture — many of the families sent their children overseas for education.
"While the Chinese families can refer to experience of their Western counterparts in some of these challenge, the Confucius values and unique ways of Chinese business require them to explore new transition models," he said.
The new AXA Hurun report noted that Hong Kong-based families tend to start succession planning early, reflected in how three of them are represented by two entrepreneurs each on this year's list.
"The challenge of capitalism is that the very forces that generate prosperity also generate inequality and privilege,“ said Yuen Yuen Ang, Alfred Chandler chair professor of political economy at Johns Hopkins University and author of "China's Gilded Age."
"Inherited wealth adds another dimension to this problem," she said. "The challenge for Beijing is to preserve the dynamism of capitalism without allowing the winners of one generation to foreclose opportunities for the next."`,
    bodyJa: `BEIJING — The architects of China's Hurun rich list are now looking at second-generation business leaders "who excel at preserving family wealth and creating new value," reflecting growing national attention on the issue.
The new rankings, released Nov. 29 with insurance giant AXA, signal a growing urgency in China to ensure stability for an estimated 3 million, largely family-owned, companies set for generational transition in the next five to 10 years.
Inclusion in the next-generation list was based on factors such as how much value a successor created after taking over, ability to innovate and build new businesses.
"Most of the large private fortunes were built by one generation of founders who started out in the 1980s and 1990s, and many of them are now in their sixties and seventies," said Ryan Lin of Bayfront Law. "The shift in focus from 'who made the money' to 'who inherits and runs it' shows that the elite is starting to look more like an established class with something to pass on, not just a group of founders."
"Inherited wealth sits uneasily with a policy goal of narrowing wealth gaps, and China still has no inheritance or estate tax," Lin said.
Beijing's crackdown on tech companies just over five years ago came as Chinese President Xi Jinping emphasized the need to support moderate wealth for all — or "common prosperity."
But in a rare meeting with Chinese entrepreneurs including Alibaba's Jack Ma early last year, Xi noted the need for them to emphasize cultivation of business successors. A subsequent private sector promotion law called broadly for improving internal governance.
Several chaotic inheritance disputes at Chinese companies in recent years have increased interest in succession planning and on reducing risks around a business' ability to survive, said Henry Ji, partner of Zhong Lun Law firm, Beijing, private wealth and tax.
"If you don't have succession planning within China then your listed company could fall down overnight," Ji said. He noted that state-owned capital may also be invested in the business, giving them an interest in ensuring the companies do well.
The AXA Hurun China NextGen Report 2026 lists 150 second-generation entrepreneurs, with an average age of 39. Several are even younger. Industrial equipment, chemicals and consumer goods sectors had the highest representation.
More than 1,300 of entrepreneurs on the Hurun China Rich List are 40 years old or older, and around 300 are 70 or older, Rupert Hoogewerf, chair and chief researcher of Hurun Group, said in a press release.
"Ideally, I think entrepreneurs should have their succession arrangements in place before they turn 70," he said. "The Hurun China Rich List has chronicled how the first generation built businesses from scratch. The story to watch today is how their successors build on those achievements and go further."
Hoogewerf expects wealthy Chinese families to pass on 21 trillion yuan ($3.15 trillion) over the next 10 years, add far more in coming decades.
The top 50 members of the list include Leadmicro Chair Wang Lei, Hengtong Optic-Electric Chair Cui Wei and Sino Biopharmaceutical Chair and Executive Director Theresa Tse, according to Hurun.
Five decades after China began opening its economy to the private sector, "first generation entrepreneurs are transitioning their wealth, business and wisdom to the next gen," said Mu Chen, CEO of Canopy, a Singapore-based company sells artificial intelligence-powered solutions for family offices.
He highlighted challenges such as splitting a business among multiple family members, and a difference in culture — many of the families sent their children overseas for education.
"While the Chinese families can refer to experience of their Western counterparts in some of these challenge, the Confucius values and unique ways of Chinese business require them to explore new transition models," he said.
The new AXA Hurun report noted that Hong Kong-based families tend to start succession planning early, reflected in how three of them are represented by two entrepreneurs each on this year's list.
"The challenge of capitalism is that the very forces that generate prosperity also generate inequality and privilege,“ said Yuen Yuen Ang, Alfred Chandler chair professor of political economy at Johns Hopkins University and author of "China's Gilded Age."
"Inherited wealth adds another dimension to this problem," she said. "The challenge for Beijing is to preserve the dynamism of capitalism without allowing the winners of one generation to foreclose opportunities for the next."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/china-wealth-succession-common-prosperity.html",
    publishedAt: "2026-12-07T00:52:54+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "india-wants-to-be-a-chip-powerhouse-what-2cb1e69c",
    title: "India wants to be a chip powerhouse. What's standing in its way?",
    titleJa: "India wants to be a chip powerhouse. What's standing in its way?",
    summaryJa: "Despite a government push, catching up with Taiwan or South Korea will take time, say experts.",
    bodyOriginal: `India wants to be a chip powerhouse. What's standing in its way?
- Published
India is attempting something few countries have successfully done: build a semiconductor industry almost from scratch.
After decades of failed attempts and policy drift, the government launched a $10bn (£7.9bn) semiconductor mission in 2021 to reduce reliance on imported chips and support its ambitions of becoming a global manufacturing hub. Five years on, chip plants are under construction, assembly units have begun production and billions of dollars in fresh investment is flowing into the sector.
Chips, also known as semiconductors, are the backbone of all modern electronics - from smartphones to tablets and cars to computers. The AI race has significantly increased demand for certain advanced varieties that provide language models like ChatGPT with the compute power to train and process tens of thousands of simultaneous queries.
South Korea or Taiwan spent decades building these industries. In fact, an AI-led chip frenzy recently sparked an economic boom here, pushing companies like Samsung, TSMC and SK Hynix to post record profits.
Meanwhile, India's chip-making industry was stymied by decades of neglect - until the government launched its mission five years ago, leading to rapid change.
The country's aspirations moved from "policy intent to execution", according to a recent report from Jefferies, a brokerage firm.
With $20bn in investments in at least 12 manufacturing facilities and large fiscal subsidies from the government, India has managed to get a chip fabrication plant off the ground.
Constructed by the Tata Group in partnership with Taiwan's PSMC, the unit will manufacture mature chips spanning 28nm to 110nm, widely used in cars and industrial equipment. It is expected to come on stream by 2028.
Several assembly and testing units, run by companies like Micron, Kaynes and CG Power, have also begun commercial production. Funding momentum for local companies has gathered pace too.
On the back of these developments, Prime Minister Narendra Modi announced details of the second phase , externalof the chip mission with a $13bn outlay in October - a 70% increase in rupee terms over the first phase.
This round expands India's focus beyond fabrication and assembly units to building capabilities across the complete ecosystem in order to capture a larger share of the value chain surrounding every chip.
"These are definitely strategically important steps in the right direction, especially for a country like India where domestic consumption of semi-conductors is expected to double to over $100bn by 2030," Manu Gopinath, the president of California-based UST, told the BBC.
UST provides engineering and technology services to semiconductor companies across the world and has a strategic investment in Kaynes Semicon whose assembly and testing plant Modi inaugurated in the western Indian state of Gujarat earlier this year.
But while the government's push has allowed India to make strides in a short span, analysts say, the country is unlikely to close the gap with Taiwan or South Korea to emerge as a major global hub for advanced semiconductors in Asia any time soon.
While its current manufacturing priorities align with the nation's rising demand for electronics and other economic needs, "it cannot compete at the technology frontier", according to Jefferies.
India has taken a practical approach to this technology - attempting to build strategic autonomy in the mature nodes, which is where 80-90% of demand lies.
This is also an area where talent is more freely available and manufacturing processes are more standardised, according to Gopinath.
"Once you capture that, it gives you the strength to build upon those successes - because the complexity rises exponentially as the chips become more advanced," he said.
India has a distinct competitive advantage in some areas. It accounts for 20% of the world's semiconductor design talent, with 7% of the world's semiconductor-related global capability centres (GCCs) - offshore units of multinational companies - now located in the country.
But experts point out that the leap from designing chips for global companies to owning intellectual property (IP) and manufacturing the same advanced processors that Taiwan or South Korea produce will require tiding over several challenges.
Building semiconductor factories is an incredibly complex process that requires a specialised ecosystem of materials and infrastructure as well as enormous capital.
"India's current manufacturing base does not yet cover the breadth and purity requirements of a mature semiconductor ecosystem," Hitesh Jain of Mumbai-based Yes Securities said in a report on material and semiconductor equipment gaps in the domestic supply chain.
The lack of dedicated semiconductor research as well as additional government funding remain other major constraints.
More state capital, including a sovereign fund that can take Indian fabless companies from "prototype" to "commercialisation", will become critically important going forward, Rajeev Chandrasekhar, the country's former junior minister responsible for electronics, wrote in a recent Indian Express opinion piece.
A bulk of India's approved semiconductor units, he admitted, "are in the lowest-margin, most substitutable, most technologically dated segment of the value chain".
This is a problem. As Chandrasekhar admits, there is a 10x difference in margins between the stuff India is producing and the cutting-edge IP-owned chip design other Asian giants are producing.
And these margins are further compressing.
But this isn't an area where the country can easily leapfrog, says Gopinath.
For now, with the depth of design talent it has, India can possibly aspire for a lead over Malaysia and Vietnam.
"But we will have to do the crawl, walk and run," he says, before we can think of competing with Taiwan or South Korea.
It will be at least a decade, and a synchronised focus on deploying more capital and developing manufacturing talent, before India can play a significantly bigger role in advanced semiconductors, he adds.
So while the country has taken its first practical steps towards kick-starting an industry from scratch - even facing criticism from some quarters over the huge cost of its chip subsidies, external - the challenge for policymakers now is to ensure India can value-add and produce more sophisticated chips - the chips that not only make India self-reliant but also enable it to capture the huge gains from the global semiconductor boom.
That's a goal, however, which appears some distance away.
Follow BBC News India on Instagram, external, YouTube,, external X, external and Facebook, external.`,
    bodyJa: `India wants to be a chip powerhouse. What's standing in its way?
- Published
India is attempting something few countries have successfully done: build a semiconductor industry almost from scratch.
After decades of failed attempts and policy drift, the government launched a $10bn (£7.9bn) semiconductor mission in 2021 to reduce reliance on imported chips and support its ambitions of becoming a global manufacturing hub. Five years on, chip plants are under construction, assembly units have begun production and billions of dollars in fresh investment is flowing into the sector.
Chips, also known as semiconductors, are the backbone of all modern electronics - from smartphones to tablets and cars to computers. The AI race has significantly increased demand for certain advanced varieties that provide language models like ChatGPT with the compute power to train and process tens of thousands of simultaneous queries.
South Korea or Taiwan spent decades building these industries. In fact, an AI-led chip frenzy recently sparked an economic boom here, pushing companies like Samsung, TSMC and SK Hynix to post record profits.
Meanwhile, India's chip-making industry was stymied by decades of neglect - until the government launched its mission five years ago, leading to rapid change.
The country's aspirations moved from "policy intent to execution", according to a recent report from Jefferies, a brokerage firm.
With $20bn in investments in at least 12 manufacturing facilities and large fiscal subsidies from the government, India has managed to get a chip fabrication plant off the ground.
Constructed by the Tata Group in partnership with Taiwan's PSMC, the unit will manufacture mature chips spanning 28nm to 110nm, widely used in cars and industrial equipment. It is expected to come on stream by 2028.
Several assembly and testing units, run by companies like Micron, Kaynes and CG Power, have also begun commercial production. Funding momentum for local companies has gathered pace too.
On the back of these developments, Prime Minister Narendra Modi announced details of the second phase , externalof the chip mission with a $13bn outlay in October - a 70% increase in rupee terms over the first phase.
This round expands India's focus beyond fabrication and assembly units to building capabilities across the complete ecosystem in order to capture a larger share of the value chain surrounding every chip.
"These are definitely strategically important steps in the right direction, especially for a country like India where domestic consumption of semi-conductors is expected to double to over $100bn by 2030," Manu Gopinath, the president of California-based UST, told the BBC.
UST provides engineering and technology services to semiconductor companies across the world and has a strategic investment in Kaynes Semicon whose assembly and testing plant Modi inaugurated in the western Indian state of Gujarat earlier this year.
But while the government's push has allowed India to make strides in a short span, analysts say, the country is unlikely to close the gap with Taiwan or South Korea to emerge as a major global hub for advanced semiconductors in Asia any time soon.
While its current manufacturing priorities align with the nation's rising demand for electronics and other economic needs, "it cannot compete at the technology frontier", according to Jefferies.
India has taken a practical approach to this technology - attempting to build strategic autonomy in the mature nodes, which is where 80-90% of demand lies.
This is also an area where talent is more freely available and manufacturing processes are more standardised, according to Gopinath.
"Once you capture that, it gives you the strength to build upon those successes - because the complexity rises exponentially as the chips become more advanced," he said.
India has a distinct competitive advantage in some areas. It accounts for 20% of the world's semiconductor design talent, with 7% of the world's semiconductor-related global capability centres (GCCs) - offshore units of multinational companies - now located in the country.
But experts point out that the leap from designing chips for global companies to owning intellectual property (IP) and manufacturing the same advanced processors that Taiwan or South Korea produce will require tiding over several challenges.
Building semiconductor factories is an incredibly complex process that requires a specialised ecosystem of materials and infrastructure as well as enormous capital.
"India's current manufacturing base does not yet cover the breadth and purity requirements of a mature semiconductor ecosystem," Hitesh Jain of Mumbai-based Yes Securities said in a report on material and semiconductor equipment gaps in the domestic supply chain.
The lack of dedicated semiconductor research as well as additional government funding remain other major constraints.
More state capital, including a sovereign fund that can take Indian fabless companies from "prototype" to "commercialisation", will become critically important going forward, Rajeev Chandrasekhar, the country's former junior minister responsible for electronics, wrote in a recent Indian Express opinion piece.
A bulk of India's approved semiconductor units, he admitted, "are in the lowest-margin, most substitutable, most technologically dated segment of the value chain".
This is a problem. As Chandrasekhar admits, there is a 10x difference in margins between the stuff India is producing and the cutting-edge IP-owned chip design other Asian giants are producing.
And these margins are further compressing.
But this isn't an area where the country can easily leapfrog, says Gopinath.
For now, with the depth of design talent it has, India can possibly aspire for a lead over Malaysia and Vietnam.
"But we will have to do the crawl, walk and run," he says, before we can think of competing with Taiwan or South Korea.
It will be at least a decade, and a synchronised focus on deploying more capital and developing manufacturing talent, before India can play a significantly bigger role in advanced semiconductors, he adds.
So while the country has taken its first practical steps towards kick-starting an industry from scratch - even facing criticism from some quarters over the huge cost of its chip subsidies, external - the challenge for policymakers now is to ensure India can value-add and produce more sophisticated chips - the chips that not only make India self-reliant but also enable it to capture the huge gains from the global semiconductor boom.
That's a goal, however, which appears some distance away.
Follow BBC News India on Instagram, external, YouTube,, external X, external and Facebook, external.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c54gn3mwgx8no?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-07T00:28:13+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d4f3/live/9cb14f40-ef3f-11f1-8877-c55f6d31b950.jpg",
    readTime: 10,
  },
  {
    id: "will-more-budget-airlines-go-bankrupt-an-cfebf35a",
    title: "Will more budget airlines go bankrupt and ticket prices go up?",
    titleJa: "Will more budget airlines go bankrupt and ticket prices go up?",
    summaryJa: "Airlines are struggling with a deep and sustained rise in fuel costs triggered by the  Middle East conflict.",
    bodyOriginal: `Will more budget airlines go bankrupt and ticket prices go up?
- Published
Norse Atlantic Airways promised its passengers low-cost, no-frills travel from European cities across the Atlantic, as well as to Thailand and South Africa.
But despite having flown more than 5.5 million passengers in five years, it never made a full-year profit. In late November it suspended operations, before filing for bankruptcy.
The announcement came suddenly, leaving thousands of travellers stranded far from home and scrambling to make alternative arrangements.
Norse Atlantic is one of a handful of airlines to stop flying this year. Now experts are warning others could soon follow, while passengers "inevitably" face higher ticket prices.
The catalyst for Norse Atlantic's failure was a steep and sustained increase in the cost of aviation fuel this year, as a result of the conflict in the Middle East.
When the US and Israel began their attacks on Iran in late February, refineries in the Gulf were forced to close. This reduced global supplies of aviation fuel, which led to much higher costs.
Within weeks prices had risen from around $830 (£639) a tonne to more than $1,800. The first major casualty was the US ultra-low-cost carrier Spirit Airlines.
Already in bankruptcy protection, it was too weak to withstand a sudden and brutal increase in costs. It was forced out of business altogether in May.
With a fleet of more than 100 aircraft, Spirit had been a significant player in the US and Latin American markets. Its demise sent shockwaves through the industry.
For airlines, fuel is a major expense, typically accounting for 25-30% of their operating costs. For low-cost carriers, it can be as much as 40%.
If prices rise, they have to absorb those extra costs, or increase their fares. But push ticket prices too far too soon, and there is a risk people might stop flying.
Since the conflict in Iran began the cost of fuel has fluctuated, but generally remained 50-100% higher than it was at the start of the year.
Power Players: Turbulent times for budget airlines
Rahul Tandon and Will Bain explore what is driving the turbulence and what it could mean for fares, competition and the future of air travel.
"It's incredibly difficult for all airlines right now," says Vanessa Hudson, chief executive of Australian carrier Qantas. "The fuel price is still much higher than what the revenue environment is enabling us to recover."
Qantas has already pushed up its own ticket prices as well as having cut capacity, and is holding open the option of doing more of the same next year.
Not all airlines are affected in the same way, however. Their vulnerability depends both on their business model and on the way in which they buy their fuel.
"Low-cost carriers pay the same price as full-service carriers for their fuel, but the fuel represents a significantly larger proportion of their total costs," explains Andrew Charlton of consultants Aviation Advocacy. "So a change in the fuel price can have a disproportionate impact on the total operation."
Warning higher Europe air fares 'inevitable' due to Iran war
- Published14 May
Some airlines insure themselves against sudden increases in fuel bills through a process called hedging. This involves using financial contracts known as derivatives to buy crude oil, aviation fuel or related products at a fixed cost in advance.
Norse Atlantic had not done this, and so had to bear the full brunt of higher prices.
Many other European carriers, however, entered the current crisis with 60-80% of their fuel hedged, which provided them with short-term protection. Even so, their costs rose substantially, because part of their fuel still had to be bought at prevailing prices.
IAG, the parent company of British Airways and Iberia, said last month it expects its fuel bill this year to be €8.9bn (£7.4bn), compared with €7.1bn in 2025. Other major carriers have also reported steep increases.
This situation is expected to worsen over the coming months, as low-price hedging contracts expire. Ryanair, for example, expects its own fuel bill to increase by €2bn in the next financial year.
Norse Atlantic is not the only European airline to find itself in trouble this year.
Air Baltic, a Latvian carrier with 45 aircraft, went into Chapter 11 bankruptcy protection in the US in September. It is continuing to fly as it attempts to restructure its operations.
In Spain, there were two casualties last month alone, as the long-haul carrier Plus Ultra Líneas Aérias and the charter firm AlbaStar both ceased operations.
The question now is how many others will follow, as weaker carriers lose their battles for survival.
"There are lots of airlines just hanging on at the moment," says John Grant, senior analyst at aviation intelligence firm OAG. "It's inevitable that when we get to a situation like this… word of mouth and social media highlights the vulnerability of those operations.
"And that vulnerability becomes a self-fulfilling prophecy in some cases, where people don't book with them because they can't be sure they will still be flying in three to four months' time."
However, he believes larger players can weather the crisis relatively unscathed, something Qantas boss Hudson agrees with.
"Our view is that we wouldn't see major airlines going into bankruptcy," she says, although she concedes the current environment is "creating a lot of stress for many airlines… across the globe".
What seems unavoidable, however, is that travellers face a future of higher ticket prices, as airlines pass on at least part of the increase in costs they are facing, and surplus capacity is trimmed away to save money.
"It is inevitable that air fares will go up," says Charlton. "That's just a certainty."
Related topics
- Published26 November
- Published14 May`,
    bodyJa: `Will more budget airlines go bankrupt and ticket prices go up?
- Published
Norse Atlantic Airways promised its passengers low-cost, no-frills travel from European cities across the Atlantic, as well as to Thailand and South Africa.
But despite having flown more than 5.5 million passengers in five years, it never made a full-year profit. In late November it suspended operations, before filing for bankruptcy.
The announcement came suddenly, leaving thousands of travellers stranded far from home and scrambling to make alternative arrangements.
Norse Atlantic is one of a handful of airlines to stop flying this year. Now experts are warning others could soon follow, while passengers "inevitably" face higher ticket prices.
The catalyst for Norse Atlantic's failure was a steep and sustained increase in the cost of aviation fuel this year, as a result of the conflict in the Middle East.
When the US and Israel began their attacks on Iran in late February, refineries in the Gulf were forced to close. This reduced global supplies of aviation fuel, which led to much higher costs.
Within weeks prices had risen from around $830 (£639) a tonne to more than $1,800. The first major casualty was the US ultra-low-cost carrier Spirit Airlines.
Already in bankruptcy protection, it was too weak to withstand a sudden and brutal increase in costs. It was forced out of business altogether in May.
With a fleet of more than 100 aircraft, Spirit had been a significant player in the US and Latin American markets. Its demise sent shockwaves through the industry.
For airlines, fuel is a major expense, typically accounting for 25-30% of their operating costs. For low-cost carriers, it can be as much as 40%.
If prices rise, they have to absorb those extra costs, or increase their fares. But push ticket prices too far too soon, and there is a risk people might stop flying.
Since the conflict in Iran began the cost of fuel has fluctuated, but generally remained 50-100% higher than it was at the start of the year.
Power Players: Turbulent times for budget airlines
Rahul Tandon and Will Bain explore what is driving the turbulence and what it could mean for fares, competition and the future of air travel.
"It's incredibly difficult for all airlines right now," says Vanessa Hudson, chief executive of Australian carrier Qantas. "The fuel price is still much higher than what the revenue environment is enabling us to recover."
Qantas has already pushed up its own ticket prices as well as having cut capacity, and is holding open the option of doing more of the same next year.
Not all airlines are affected in the same way, however. Their vulnerability depends both on their business model and on the way in which they buy their fuel.
"Low-cost carriers pay the same price as full-service carriers for their fuel, but the fuel represents a significantly larger proportion of their total costs," explains Andrew Charlton of consultants Aviation Advocacy. "So a change in the fuel price can have a disproportionate impact on the total operation."
Warning higher Europe air fares 'inevitable' due to Iran war
- Published14 May
Some airlines insure themselves against sudden increases in fuel bills through a process called hedging. This involves using financial contracts known as derivatives to buy crude oil, aviation fuel or related products at a fixed cost in advance.
Norse Atlantic had not done this, and so had to bear the full brunt of higher prices.
Many other European carriers, however, entered the current crisis with 60-80% of their fuel hedged, which provided them with short-term protection. Even so, their costs rose substantially, because part of their fuel still had to be bought at prevailing prices.
IAG, the parent company of British Airways and Iberia, said last month it expects its fuel bill this year to be €8.9bn (£7.4bn), compared with €7.1bn in 2025. Other major carriers have also reported steep increases.
This situation is expected to worsen over the coming months, as low-price hedging contracts expire. Ryanair, for example, expects its own fuel bill to increase by €2bn in the next financial year.
Norse Atlantic is not the only European airline to find itself in trouble this year.
Air Baltic, a Latvian carrier with 45 aircraft, went into Chapter 11 bankruptcy protection in the US in September. It is continuing to fly as it attempts to restructure its operations.
In Spain, there were two casualties last month alone, as the long-haul carrier Plus Ultra Líneas Aérias and the charter firm AlbaStar both ceased operations.
The question now is how many others will follow, as weaker carriers lose their battles for survival.
"There are lots of airlines just hanging on at the moment," says John Grant, senior analyst at aviation intelligence firm OAG. "It's inevitable that when we get to a situation like this… word of mouth and social media highlights the vulnerability of those operations.
"And that vulnerability becomes a self-fulfilling prophecy in some cases, where people don't book with them because they can't be sure they will still be flying in three to four months' time."
However, he believes larger players can weather the crisis relatively unscathed, something Qantas boss Hudson agrees with.
"Our view is that we wouldn't see major airlines going into bankruptcy," she says, although she concedes the current environment is "creating a lot of stress for many airlines… across the globe".
What seems unavoidable, however, is that travellers face a future of higher ticket prices, as airlines pass on at least part of the increase in costs they are facing, and surplus capacity is trimmed away to save money.
"It is inevitable that air fares will go up," says Charlton. "That's just a certainty."
Related topics
- Published26 November
- Published14 May`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cklyew7pg22go?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-07T00:05:38+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/77df/live/530b81d0-f165-11f1-8477-69f8b8f099c0.jpg",
    readTime: 10,
  },
  {
    id: "dodging-rounds-and-ditching-impulse-buys-43bf5421",
    title: "Dodging rounds and ditching impulse buys – three ways to save in December",
    titleJa: "Dodging rounds and ditching impulse buys – three ways to save in December",
    summaryJa: "Sticking to a budget doesn't mean missing out and three experts share their tips on how to keep your spending in check.",
    bodyOriginal: `Dodging rounds and ditching impulse buys – three ways to save in December
- Published
December is a month of festive fun, but between Christmas presents, work parties and catch-ups with friends, it's easy to spend more than you planned.
Here, three experts share their tips on how to keep your spending in check.
1. Pause subscriptions
December spending isn't always about the obvious costs. According to Lora Rowley, personal finance expert at Starling Bank, it's worth looking at your regular outgoings as well as your Christmas shopping budget.
"Spending tends to spike in December as we often treat predictable annual costs, such as gifts, travel, hosting and social events as unplanned expenses," she says.
She recommends reviewing recurring payments - if you have a busy social or work schedule this month, are you really getting value out of your gym membership or streaming services? Pausing subscriptions for a few weeks could free up money to spend elsewhere.
2. Pay for yourself not others
One of the easiest ways to overspend during December is feeling obliged to pay for things because everyone else is.
Whether that's buying another round at the pub or exchanging presents with friends, setting expectations early can help.
Finance expert Laura Pomfret recommends getting ahead of the conversation when it comes to Christmas gifts - suggest skipping presents altogether, organising a Secret Santa with a spending cap, or simply meeting for a festive coffee instead.
The same applies to nights out and she advises avoiding getting involved in rounds from the outset.
"You can be polite and say: 'Actually I'm going to get my own tonight, you guys crack on.' If one person does buy you a drink, it's okay to just buy them one back and just them."
And if anyone questions your decision, she says: "Laugh back and have the confidence to say: 'Hey, I'm sticking to a budget tonight but you do you.'"
3. Wait before buying
A little patience can go a long way when it comes to avoiding unnecessary purchases and consumer expert Martyn James recommends resisting the temptation to check out immediately when shopping online.
"Put the item in your basket and apply any pop-up discount codes. Then walk away and leave it there. On most occasions, the desire to buy will fade and you'll realise you don't need to make the purchase."
He adds that some retailers may even offer a further discount to tempt you back, but that doesn't mean you should buy something you don't actually need.
And if you do regret a purchase, don't panic. James points out that the Consumer Contracts Regulations generally allow you to cancel most online purchases within 14 days, even if there's nothing wrong with the item (although there are exceptions and you may have to pay return postage).
Related topics
- Published6 days ago
- Published11 November
- Published9 November`,
    bodyJa: `Dodging rounds and ditching impulse buys – three ways to save in December
- Published
December is a month of festive fun, but between Christmas presents, work parties and catch-ups with friends, it's easy to spend more than you planned.
Here, three experts share their tips on how to keep your spending in check.
1. Pause subscriptions
December spending isn't always about the obvious costs. According to Lora Rowley, personal finance expert at Starling Bank, it's worth looking at your regular outgoings as well as your Christmas shopping budget.
"Spending tends to spike in December as we often treat predictable annual costs, such as gifts, travel, hosting and social events as unplanned expenses," she says.
She recommends reviewing recurring payments - if you have a busy social or work schedule this month, are you really getting value out of your gym membership or streaming services? Pausing subscriptions for a few weeks could free up money to spend elsewhere.
2. Pay for yourself not others
One of the easiest ways to overspend during December is feeling obliged to pay for things because everyone else is.
Whether that's buying another round at the pub or exchanging presents with friends, setting expectations early can help.
Finance expert Laura Pomfret recommends getting ahead of the conversation when it comes to Christmas gifts - suggest skipping presents altogether, organising a Secret Santa with a spending cap, or simply meeting for a festive coffee instead.
The same applies to nights out and she advises avoiding getting involved in rounds from the outset.
"You can be polite and say: 'Actually I'm going to get my own tonight, you guys crack on.' If one person does buy you a drink, it's okay to just buy them one back and just them."
And if anyone questions your decision, she says: "Laugh back and have the confidence to say: 'Hey, I'm sticking to a budget tonight but you do you.'"
3. Wait before buying
A little patience can go a long way when it comes to avoiding unnecessary purchases and consumer expert Martyn James recommends resisting the temptation to check out immediately when shopping online.
"Put the item in your basket and apply any pop-up discount codes. Then walk away and leave it there. On most occasions, the desire to buy will fade and you'll realise you don't need to make the purchase."
He adds that some retailers may even offer a further discount to tempt you back, but that doesn't mean you should buy something you don't actually need.
And if you do regret a purchase, don't panic. James points out that the Consumer Contracts Regulations generally allow you to cancel most online purchases within 14 days, even if there's nothing wrong with the item (although there are exceptions and you may have to pay return postage).
Related topics
- Published6 days ago
- Published11 November
- Published9 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm5y1qvxlvedo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-07T00:05:33+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/c044/live/59b54cc0-ee34-11f1-9d3a-1beaa81e5006.jpg",
    readTime: 7,
  },
  {
    id: "no-evidence-huang-nvidia-committed-a-cri-fd12d868",
    title: "No evidence Huang, Nvidia committed a crime but investigation continues, Attorney General Todd Blanche says",
    titleJa: "No evidence Huang, Nvidia committed a crime but investigation continues, Attorney General Todd Blanche says",
    summaryJa: "Prosecutors are investigating Nvidia, but to date the chipmaker has been a good corporate citizen, Blanche said.",
    bodyOriginal: `Attorney General Todd Blanche said Sunday that Nvidia and its co-founder and CEO Jensen Huang haven't broken any U.S. laws, but an investigation into the chip company's export practices is continuing.
Federal law enforcement has been looking into the possible diversion of restricted servers containing Nvidia chips to China, Blanche said on CBS News' "Face the Nation."
"Nvidia up to this point today is a good corporate citizen," Blanche told "Face the Nation." "If we learn that anybody at Nvidia has committed a crime, whether it's their CEO or someone lower, they will be charged, but I don't have that information right now, and neither do the prosecutors that work in the Department of Justice."
In a separate interview on ABC News' "This Week," the attorney general said the DOJ has "multiple investigations" involving many types of companies that "might be violating our export laws," adding that Nvidia is cooperating in those investigations.
"We have investigations going into [Huang's] company, not because of potential crimes they've committed, but because of who they are and other companies that they deal with," he said on ABC.
On Monday, Nvidia announced that it had created a new chief compliance officer role.
"What we know about Nvidia is that they have a compliance structure in place that is robust and that does what it needs to do," Blanche said on CBS. Nvidia disclosed on Friday that it's re-evaluating shipments of controlled products in Taiwan for compliance.
Blanche's comments come after Huang was grilled last week in a closed-door House interview and a public Senate Banking Committee hearing. Jensen Huang was asked about his affair with Alice Huang, a suspected Chinese intelligence asset and former executive at Megaspeed, a Singapore-based cloud provider that offers Nvidia products.
The Nvidia CEO was also pressed about his relationship with the Trump administration and his role running the chip maker. Huang stepped down — and was reinstated days later — after media outlets reported that he had had several extramarital affairs, including with Alice Huang.
President Donald Trump told CNBC after Huang's reinstatement that he had communicated with Nvidia's board and that Huang "did nothing wrong."
Blanche on Sunday insisted he doesn't know whether Alice Huang is a Chinese asset.
"There's assumptions baked into a lot of these inquiries that assume she is a spy," he said on CBS. "That's an assumption that should not be made."
On Saturday, John Ratcliffe, director of the Central Intelligence Agency, told Fox News host Bret Baier at the Reagan National Defense Forum that the CIA had identified national security concerns and made sure policymakers were aware. Ratcliffe did not say in the interview that Alice Huang was determined to be a spy.
WATCH: AG Blanche: No reason to say Nvidia is anything but a good corporate citizen`,
    bodyJa: `Attorney General Todd Blanche said Sunday that Nvidia and its co-founder and CEO Jensen Huang haven't broken any U.S. laws, but an investigation into the chip company's export practices is continuing.
Federal law enforcement has been looking into the possible diversion of restricted servers containing Nvidia chips to China, Blanche said on CBS News' "Face the Nation."
"Nvidia up to this point today is a good corporate citizen," Blanche told "Face the Nation." "If we learn that anybody at Nvidia has committed a crime, whether it's their CEO or someone lower, they will be charged, but I don't have that information right now, and neither do the prosecutors that work in the Department of Justice."
In a separate interview on ABC News' "This Week," the attorney general said the DOJ has "multiple investigations" involving many types of companies that "might be violating our export laws," adding that Nvidia is cooperating in those investigations.
"We have investigations going into [Huang's] company, not because of potential crimes they've committed, but because of who they are and other companies that they deal with," he said on ABC.
On Monday, Nvidia announced that it had created a new chief compliance officer role.
"What we know about Nvidia is that they have a compliance structure in place that is robust and that does what it needs to do," Blanche said on CBS. Nvidia disclosed on Friday that it's re-evaluating shipments of controlled products in Taiwan for compliance.
Blanche's comments come after Huang was grilled last week in a closed-door House interview and a public Senate Banking Committee hearing. Jensen Huang was asked about his affair with Alice Huang, a suspected Chinese intelligence asset and former executive at Megaspeed, a Singapore-based cloud provider that offers Nvidia products.
The Nvidia CEO was also pressed about his relationship with the Trump administration and his role running the chip maker. Huang stepped down — and was reinstated days later — after media outlets reported that he had had several extramarital affairs, including with Alice Huang.
President Donald Trump told CNBC after Huang's reinstatement that he had communicated with Nvidia's board and that Huang "did nothing wrong."
Blanche on Sunday insisted he doesn't know whether Alice Huang is a Chinese asset.
"There's assumptions baked into a lot of these inquiries that assume she is a spy," he said on CBS. "That's an assumption that should not be made."
On Saturday, John Ratcliffe, director of the Central Intelligence Agency, told Fox News host Bret Baier at the Reagan National Defense Forum that the CIA had identified national security concerns and made sure policymakers were aware. Ratcliffe did not say in the interview that Alice Huang was determined to be a spy.
WATCH: AG Blanche: No reason to say Nvidia is anything but a good corporate citizen`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/06/no-evidence-huang-nvidia-committed-crime-but-probe-continues-blanche.html",
    publishedAt: "2026-12-06T20:21:07+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "senate-democratic-leader-chuck-schumer-w-902052bf",
    title: "Senate Democratic leader Chuck Schumer won't seek reelection in 2028, ending long run on his own terms",
    titleJa: "Senate Democratic leader Chuck Schumer won't seek reelection in 2028, ending long run on his own terms",
    summaryJa: "Schumer's retirement will set off a rare open primary to replace him in New York.",
    bodyOriginal: `Sen. Chuck Schumer, the longtime Democratic Senate leader who was first elected to the body in 1998, won't run for reelection in 2028, ending nearly a decade at the apex of party power in the chamber on his own terms.
Schumer, 76, a Democrat of New York, told The New York Times that it is "time to pass the torch" in a story published early Sunday.
Schumer's decision comes just days after his colleagues elected him Senate Majority Leader, cementing another two years of Democratic leadership after the party just won a 56-seat majority in a tidal-wave midterm election.
"[T]he time is right to chart a new course and pass the baton to the best generation of new Democratic leaders in a half century," Schumer said in a social media statement Sunday. "Because every time has its season; Iris and I decided 2028 will be our time for a change."
Schumer handily defeated Sen. Chris Van Hollen, D-Md., as questions mounted over his ability to lead a caucus where progressives are on the rise and voters appear to be calling for a new generation of leadership. His retirement will set off a rare open primary in New York for his seat, where heavy hitters like Rep. Alexandria Ocasio-Cortez, D-N.Y., may jump in.
It has long been speculated that Schumer, who faces sagging polling in New York, may bow out in 2028 instead of mounting a reelection bid. His choice to retire will also free him from electoral pressure — allowing him to lead the Senate and vote without regard for polling.
His decision also affects Ocasio-Cortez's choice about whether to run for Senate or the White House. Schumer stepping aside removes the hurdle of a messy Senate primary in which Ocasio-Cortez would be taking on the Democratic leader, should she mount a bid.
Some Democrats, including Van Hollen, have already publicly endorsed Ocasio-Cortez should she decide to run.
"She'd be a great United States senator from the state of New York," Van Hollen said on NBC's "Meet the Press." "I think she has the right values, and I would like to see her run."
Schumer was first elected to federal office in 1980, winning a House seat, where he served until he won a Senate seat in 1998 over incumbent Republican Sen. Alfonse D'Amato. A savvy operator in Congress, Schumer succeeded Democratic leader Harry Reid in 2017.
Spending the first Trump administration in the minority, Schumer became majority leader in 2021 after Democrats, led by former President Joe Biden, swept the White House, the House and the Senate. Schumer returned as minority leader when Republicans led by President Donald Trump swept in 2024, and now will spend his last two years in office as majority leader — the most powerful position in the Senate — with one of the largest majorities in years.
In a speech about his coming retirement on Sunday, Schumer laid out his priorities for his last two years.
"We still have a lot of work to do: Work to end Trumpism, to chart a new course for the future, a new course that proves to the American people that we Democrats are worthy to lead this nation in a new direction with a bold agenda that answers the problems they face day to day," Schumer said.
His list of priorities includes rewriting the tax code "so that work is rewarded, so those at the top pay their rightful share, and special interest loopholes are eliminated."
Schumer said Democrats will also "uncover the corruption, the cronyism that rips off taxpayers, raises costs at home, and rigs the system in favor of political friends of the powerful."
The New Yorker said Democrats will pursue those goals with a clear vision: winning a trifecta of the White House, the House of Representatives, and the Senate in 2029.
"If we do this, we will pave the way for the trifecta in 2029: a Democratic president, a bigger majority in the Senate and the House, a new, almost Rooseveltian era to make the dramatic changes America so desperately wants and to vanquish the nasty, dour, sour Trump vision," Schumer said.`,
    bodyJa: `Sen. Chuck Schumer, the longtime Democratic Senate leader who was first elected to the body in 1998, won't run for reelection in 2028, ending nearly a decade at the apex of party power in the chamber on his own terms.
Schumer, 76, a Democrat of New York, told The New York Times that it is "time to pass the torch" in a story published early Sunday.
Schumer's decision comes just days after his colleagues elected him Senate Majority Leader, cementing another two years of Democratic leadership after the party just won a 56-seat majority in a tidal-wave midterm election.
"[T]he time is right to chart a new course and pass the baton to the best generation of new Democratic leaders in a half century," Schumer said in a social media statement Sunday. "Because every time has its season; Iris and I decided 2028 will be our time for a change."
Schumer handily defeated Sen. Chris Van Hollen, D-Md., as questions mounted over his ability to lead a caucus where progressives are on the rise and voters appear to be calling for a new generation of leadership. His retirement will set off a rare open primary in New York for his seat, where heavy hitters like Rep. Alexandria Ocasio-Cortez, D-N.Y., may jump in.
It has long been speculated that Schumer, who faces sagging polling in New York, may bow out in 2028 instead of mounting a reelection bid. His choice to retire will also free him from electoral pressure — allowing him to lead the Senate and vote without regard for polling.
His decision also affects Ocasio-Cortez's choice about whether to run for Senate or the White House. Schumer stepping aside removes the hurdle of a messy Senate primary in which Ocasio-Cortez would be taking on the Democratic leader, should she mount a bid.
Some Democrats, including Van Hollen, have already publicly endorsed Ocasio-Cortez should she decide to run.
"She'd be a great United States senator from the state of New York," Van Hollen said on NBC's "Meet the Press." "I think she has the right values, and I would like to see her run."
Schumer was first elected to federal office in 1980, winning a House seat, where he served until he won a Senate seat in 1998 over incumbent Republican Sen. Alfonse D'Amato. A savvy operator in Congress, Schumer succeeded Democratic leader Harry Reid in 2017.
Spending the first Trump administration in the minority, Schumer became majority leader in 2021 after Democrats, led by former President Joe Biden, swept the White House, the House and the Senate. Schumer returned as minority leader when Republicans led by President Donald Trump swept in 2024, and now will spend his last two years in office as majority leader — the most powerful position in the Senate — with one of the largest majorities in years.
In a speech about his coming retirement on Sunday, Schumer laid out his priorities for his last two years.
"We still have a lot of work to do: Work to end Trumpism, to chart a new course for the future, a new course that proves to the American people that we Democrats are worthy to lead this nation in a new direction with a bold agenda that answers the problems they face day to day," Schumer said.
His list of priorities includes rewriting the tax code "so that work is rewarded, so those at the top pay their rightful share, and special interest loopholes are eliminated."
Schumer said Democrats will also "uncover the corruption, the cronyism that rips off taxpayers, raises costs at home, and rigs the system in favor of political friends of the powerful."
The New Yorker said Democrats will pursue those goals with a clear vision: winning a trifecta of the White House, the House of Representatives, and the Senate in 2029.
"If we do this, we will pave the way for the trifecta in 2029: a Democratic president, a bigger majority in the Senate and the House, a new, almost Rooseveltian era to make the dramatic changes America so desperately wants and to vanquish the nasty, dour, sour Trump vision," Schumer said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/06/schumer-2028-senate-ocasio-cortez-congress.html",
    publishedAt: "2026-12-06T17:21:36+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "business-secretary-warns-against-laws-to-ac839cdb",
    title: "Business secretary warns against laws to slow AI development",
    titleJa: "Business secretary warns against laws to slow AI development",
    summaryJa: "Jonathan Reynolds says blocking progress in the sector would see the UK lose access to new models.",
    bodyOriginal: `Business secretary warns against laws to slow AI development
- Published
A law to slow AI development would be counterproductive and would see the UK lose access to the newest technology, Business Secretary Jonathan Reynolds has said.
Speaking to Sunday with Laura Kuenssberg, he said: "Countries proposing systems of regulation when they have no one to regulate – well that's just as bad as having all the players but no one to regulate them."
It follows a week of warnings about AI, with the boss of MI6 calling for more to be spent on testing the safety of models prior to release.
Skype co-founder Jaan Tallinn told the BBC there should be a moratorium on further training of AI models, arguing they could be able to expand their capabilities beyond human control.
"I don't think any government on this planet has now realised what is actually going to happen in the next few years unless they do something about it," he said.
Asked about the possibility of passing legislation to slow down AI, Reynolds said: "The challenge would be if you were to take a regulatory, a legal step in that regard, and as a result of that, lost access to the frontier models.
"Given a lot of this… is about great power competition between the US and China, that would be counterproductive."
He said such a law was "not something any one country could pass in its own regard".
Tech giants agree to 10 rules for AI development after meeting with the King
- Published2 days ago
Burnham warns AI reaching a 'tipping point' as he calls for new safeguards
- Published5 days ago
MI6 chief accuses Russia of sabotage, assassinations and cyber attacks
- Published1 day ago
He acknowledged calls to halt AI innovation, adding: "Whenever there is new technology, something that is transformative, people will get worried.
"The test is surely how to make sure this is properly controlled and regulated, rather than necessarily the pace of it.
"A slow pace where you haven't got the environment right is not going to solve problems."
He added: "I think people just saying, 'you can pass a law and these risks will go away,' I'm saying it's not as easy as that."
He also pointed to the potential benefits of AI, citing better cancer diagnoses and boosts to the economy, adding that there were risks to "shutting yourself off" from the technology.
The growth of AI is increasing the demand for new data centres, warehouses that store the computer chips powering internet activity.
Asked if he would be happy to have a data centre in his Greater Manchester constituency of Stalybridge, Reynolds replied: "Absolutely."
He argued that essential British data should be stored in the UK, rather than abroad.
The UK does not currently have any legislation specifically regulating AI. Instead the technology is governed through existing rules and regulators such as Ofcom and the Information Commissioner's Office.
Under previous prime minister Sir Keir Starmer, the Labour government suggested, external it would introduce "appropriate legislation to place requirements on those working to develop the most powerful artificial intelligence models". However, a bill has not yet been introduced to Parliament.
Labour MP and chair of Parliament's business committee Liam Byrne has argued that the UK is not "powerless" to act and called on the government to bring in AI safety laws.
In a Substack essay,, external he said: "Britain cannot necessarily dictate how American companies develop their technology.
"But Parliament can determine the conditions under which they sell their technology here. And as mentioned above, that leverage would be considerably greater if we acted in concert with the European Union and the world's middle powers."
US President Trump has repeatedly expressed opposition to the regulation of AI, saying in September: "We're leading China in AI. We're the most sophisticated country in the world, and frankly I want to keep it that way because whoever wins AI wins."
China is widely considered to have the second most advanced AI industry in the world and President Xi has called for regulation to strengthen security and "ensure that AI is always under human control".
Chris Miller, a professor of international history at Tufts University, and the author of Chip War, told the BBC's Talking Business that both countries were using the technology for defence purposes such as "to guide weapons more accurately or to sift through vast volumes of intelligence".
On Monday, Prime Minister Andy Burnham said AI was "at the tipping point where it could tip into a technology that creates significant harm".
He said it could also be a "major force for good" provided guardrails were in place and that he would push world leaders to agree new safeguards at next year's G20 summit.
On Friday, big tech firms including Nvidia and Google agreed 10 principles for guiding artificial intelligence, after meeting King Charles III.
Tech giants agree to 10 rules for AI development after meeting with the King
- Published2 days ago
A backlash over data centres is another threat to the AI juggernaut
- Published16 September
Also speaking to Sunday with Laura Kuenssberg, the head of the National Cyber Security Centre Richard Horne said "urgent action" was needed to update tech systems in the face of advancing AI.
"We've built ourselves on tech on the cheap. We've led technology upon technology upon technology, and not invested in keeping it up to date, keeping it current, and so it's a vulnerable environment."
However, he also said people should "not interpret events through the lens of our own worst fears".
"If you're afraid of flying, you get on a plane terrified. If that plane then hits turbulence, to you that's hard evidence that this plane really is going to crash.
"To an engineer sat next to you, it's evidence that the safety systems, the pilot, air traffic control, the whole system around that plane needs to kick in, needs to take action to safely navigate through. And I think it's like that with us in the times we're in."
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    bodyJa: `Business secretary warns against laws to slow AI development
- Published
A law to slow AI development would be counterproductive and would see the UK lose access to the newest technology, Business Secretary Jonathan Reynolds has said.
Speaking to Sunday with Laura Kuenssberg, he said: "Countries proposing systems of regulation when they have no one to regulate – well that's just as bad as having all the players but no one to regulate them."
It follows a week of warnings about AI, with the boss of MI6 calling for more to be spent on testing the safety of models prior to release.
Skype co-founder Jaan Tallinn told the BBC there should be a moratorium on further training of AI models, arguing they could be able to expand their capabilities beyond human control.
"I don't think any government on this planet has now realised what is actually going to happen in the next few years unless they do something about it," he said.
Asked about the possibility of passing legislation to slow down AI, Reynolds said: "The challenge would be if you were to take a regulatory, a legal step in that regard, and as a result of that, lost access to the frontier models.
"Given a lot of this… is about great power competition between the US and China, that would be counterproductive."
He said such a law was "not something any one country could pass in its own regard".
Tech giants agree to 10 rules for AI development after meeting with the King
- Published2 days ago
Burnham warns AI reaching a 'tipping point' as he calls for new safeguards
- Published5 days ago
MI6 chief accuses Russia of sabotage, assassinations and cyber attacks
- Published1 day ago
He acknowledged calls to halt AI innovation, adding: "Whenever there is new technology, something that is transformative, people will get worried.
"The test is surely how to make sure this is properly controlled and regulated, rather than necessarily the pace of it.
"A slow pace where you haven't got the environment right is not going to solve problems."
He added: "I think people just saying, 'you can pass a law and these risks will go away,' I'm saying it's not as easy as that."
He also pointed to the potential benefits of AI, citing better cancer diagnoses and boosts to the economy, adding that there were risks to "shutting yourself off" from the technology.
The growth of AI is increasing the demand for new data centres, warehouses that store the computer chips powering internet activity.
Asked if he would be happy to have a data centre in his Greater Manchester constituency of Stalybridge, Reynolds replied: "Absolutely."
He argued that essential British data should be stored in the UK, rather than abroad.
The UK does not currently have any legislation specifically regulating AI. Instead the technology is governed through existing rules and regulators such as Ofcom and the Information Commissioner's Office.
Under previous prime minister Sir Keir Starmer, the Labour government suggested, external it would introduce "appropriate legislation to place requirements on those working to develop the most powerful artificial intelligence models". However, a bill has not yet been introduced to Parliament.
Labour MP and chair of Parliament's business committee Liam Byrne has argued that the UK is not "powerless" to act and called on the government to bring in AI safety laws.
In a Substack essay,, external he said: "Britain cannot necessarily dictate how American companies develop their technology.
"But Parliament can determine the conditions under which they sell their technology here. And as mentioned above, that leverage would be considerably greater if we acted in concert with the European Union and the world's middle powers."
US President Trump has repeatedly expressed opposition to the regulation of AI, saying in September: "We're leading China in AI. We're the most sophisticated country in the world, and frankly I want to keep it that way because whoever wins AI wins."
China is widely considered to have the second most advanced AI industry in the world and President Xi has called for regulation to strengthen security and "ensure that AI is always under human control".
Chris Miller, a professor of international history at Tufts University, and the author of Chip War, told the BBC's Talking Business that both countries were using the technology for defence purposes such as "to guide weapons more accurately or to sift through vast volumes of intelligence".
On Monday, Prime Minister Andy Burnham said AI was "at the tipping point where it could tip into a technology that creates significant harm".
He said it could also be a "major force for good" provided guardrails were in place and that he would push world leaders to agree new safeguards at next year's G20 summit.
On Friday, big tech firms including Nvidia and Google agreed 10 principles for guiding artificial intelligence, after meeting King Charles III.
Tech giants agree to 10 rules for AI development after meeting with the King
- Published2 days ago
A backlash over data centres is another threat to the AI juggernaut
- Published16 September
Also speaking to Sunday with Laura Kuenssberg, the head of the National Cyber Security Centre Richard Horne said "urgent action" was needed to update tech systems in the face of advancing AI.
"We've built ourselves on tech on the cheap. We've led technology upon technology upon technology, and not invested in keeping it up to date, keeping it current, and so it's a vulnerable environment."
However, he also said people should "not interpret events through the lens of our own worst fears".
"If you're afraid of flying, you get on a plane terrified. If that plane then hits turbulence, to you that's hard evidence that this plane really is going to crash.
"To an engineer sat next to you, it's evidence that the safety systems, the pilot, air traffic control, the whole system around that plane needs to kick in, needs to take action to safely navigate through. And I think it's like that with us in the times we're in."
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwm2j1j8j2g1o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-06T14:43:37+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/ade9/live/391968f0-f16a-11f1-99b6-a35a62fa4264.jpg",
    readTime: 10,
  },
  {
    id: "u-s-stock-exchanges-begin-23-5-trading-m-137cac61",
    title: "U.S. stock exchanges begin 23/5 trading, moving ever closer to continuous equity market",
    titleJa: "U.S. stock exchanges begin 23/5 trading, moving ever closer to continuous equity market",
    summaryJa: "Nasdaq and NYSE Arca start 23/5 trading Sunday at 9 p.m. ET, adding overnight exchange sessions as competition for liquidity grows.",
    bodyOriginal: `Sunday marks a milestone for U.S. equity markets, as Nasdaq and NYSE Arca transition to 23/5 trading, accelerating the shift from traditional daytime trading hours toward a globally accessible, nearly continuous market.
Historically, U.S. stock exchanges have been built around the 9:30 a.m. ET to 4 p.m. ET trading session, with limited windows for premarket and after-hours trading. The move to 23/5 trading extends those windows significantly, adding an overnight session from 9 p.m. to 4 a.m. ET. Trading will pause from 8 p.m. to 9 p.m. ET for maintenance.
Overnight trading will then begin at 9 p.m. ET this Sunday.
"Consumers increasingly expect access on demand," Morgan Stanley analyst Michael Cyprys said in a note this week. "One can order something on Amazon at midnight, send money instantly, or access almost any other digital service when needed, yet financial markets still operate around more limited hours. U.S. equities are beginning to catch up."
The shift reflects pressure from the 24/7 cryptocurrency market and the longer-term potential of tokenized securities. While 24/7 blockchain-based markets represent a more fundamental change to financial infrastructure, 23/5 trading is a nearer-term evolution within the existing U.S. equity market framework.
"Crypto has normalized 24/7 access, futures already trade close to around the clock during the week, and newer products (e.g., perpetual futures, prediction markets, and tokenized equities) are increasingly being built around always-on access," Cyprys said. "Brokers have also steadily expanded overnight equity trading via off-exchange venues. Against that backdrop, limiting exchange access largely to U.S. hours increasingly looks dated for an asset class with a global investor base."
The new schedule should give investors more opportunity to respond to market-moving events like breaking news, corporate earnings and geopolitical developments without waiting for the traditional U.S. market to reopen. In theory, that could support more continuous price discovery and expand the investor base for U.S. stocks.
And with so many players involved — from exchanges and brokerages to alternative trading systems and liquidity providers – the competition extends beyond who offers the longest trading day to who can attract the investors, liquidity and infrastructure needed to make extended-hours trading sustainable.
Robinhood has been operating 24-hour, five-day-a-week trading since 2023. Schwab joined with a similar offering last year that came with its integration of TD Ameritrade, which had made overnight trading available in 2018 and was bought by Schwab in 2020. Interactive Brokers began overnight trading on some ETFs in 2022.
Meanwhile, Fidelity plans to expand its trading hours in phases, targeting 22/5 trading by summer 2027 before moving to 23/5. Vanguard currently offers limited extended-hours trading, but hasn't announced plans to expand its schedule.
Risks
The extended trading won't guarantee deeper or more efficient markets, however.
Overnight liquidity is likely to remain thinner than during regular trading hours, which could result in wider spreads and big price movements on relatively small volumes, ClearStreet analyst Owen Lau said. And while the offering is primarily for retail investors, he said, it could also take time for institutional participation to develop given the operational and staffing requirements of around-the-clock trading.
Ultimately, the success of 23/5 will depend on whether exchanges can attract meaningful liquidity and expand their client base.
"The key things I would look at are liquidity, how many shares they trade during that hour and who are the clients that actually trade on these shares," he said. "It could be just one of the first steps for them to expand capabilities."
Although this plan won't offer retail traders the kind of leverage they can get on a global platform like Hyperliquid, "if they can increase in liquidity and people trading both within and outside the U.S., they may add more products on top of this, like perps, options and futures and other derivatives products," Lau said.`,
    bodyJa: `Sunday marks a milestone for U.S. equity markets, as Nasdaq and NYSE Arca transition to 23/5 trading, accelerating the shift from traditional daytime trading hours toward a globally accessible, nearly continuous market.
Historically, U.S. stock exchanges have been built around the 9:30 a.m. ET to 4 p.m. ET trading session, with limited windows for premarket and after-hours trading. The move to 23/5 trading extends those windows significantly, adding an overnight session from 9 p.m. to 4 a.m. ET. Trading will pause from 8 p.m. to 9 p.m. ET for maintenance.
Overnight trading will then begin at 9 p.m. ET this Sunday.
"Consumers increasingly expect access on demand," Morgan Stanley analyst Michael Cyprys said in a note this week. "One can order something on Amazon at midnight, send money instantly, or access almost any other digital service when needed, yet financial markets still operate around more limited hours. U.S. equities are beginning to catch up."
The shift reflects pressure from the 24/7 cryptocurrency market and the longer-term potential of tokenized securities. While 24/7 blockchain-based markets represent a more fundamental change to financial infrastructure, 23/5 trading is a nearer-term evolution within the existing U.S. equity market framework.
"Crypto has normalized 24/7 access, futures already trade close to around the clock during the week, and newer products (e.g., perpetual futures, prediction markets, and tokenized equities) are increasingly being built around always-on access," Cyprys said. "Brokers have also steadily expanded overnight equity trading via off-exchange venues. Against that backdrop, limiting exchange access largely to U.S. hours increasingly looks dated for an asset class with a global investor base."
The new schedule should give investors more opportunity to respond to market-moving events like breaking news, corporate earnings and geopolitical developments without waiting for the traditional U.S. market to reopen. In theory, that could support more continuous price discovery and expand the investor base for U.S. stocks.
And with so many players involved — from exchanges and brokerages to alternative trading systems and liquidity providers – the competition extends beyond who offers the longest trading day to who can attract the investors, liquidity and infrastructure needed to make extended-hours trading sustainable.
Robinhood has been operating 24-hour, five-day-a-week trading since 2023. Schwab joined with a similar offering last year that came with its integration of TD Ameritrade, which had made overnight trading available in 2018 and was bought by Schwab in 2020. Interactive Brokers began overnight trading on some ETFs in 2022.
Meanwhile, Fidelity plans to expand its trading hours in phases, targeting 22/5 trading by summer 2027 before moving to 23/5. Vanguard currently offers limited extended-hours trading, but hasn't announced plans to expand its schedule.
Risks
The extended trading won't guarantee deeper or more efficient markets, however.
Overnight liquidity is likely to remain thinner than during regular trading hours, which could result in wider spreads and big price movements on relatively small volumes, ClearStreet analyst Owen Lau said. And while the offering is primarily for retail investors, he said, it could also take time for institutional participation to develop given the operational and staffing requirements of around-the-clock trading.
Ultimately, the success of 23/5 will depend on whether exchanges can attract meaningful liquidity and expand their client base.
"The key things I would look at are liquidity, how many shares they trade during that hour and who are the clients that actually trade on these shares," he said. "It could be just one of the first steps for them to expand capabilities."
Although this plan won't offer retail traders the kind of leverage they can get on a global platform like Hyperliquid, "if they can increase in liquidity and people trading both within and outside the U.S., they may add more products on top of this, like perps, options and futures and other derivatives products," Lau said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/06/nasdaq-nyse-arca-23-5-trading.html",
    publishedAt: "2026-12-06T14:19:33+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "two-british-men-freed-after-18-years-in-3a689093",
    title: "Two British men freed after 18 years in Dubai prison",
    titleJa: "Two British men freed after 18 years in Dubai prison",
    summaryJa: "Ryan Cornelius and Charles Ridley completed their 10-year prison sentences in 2018, but UAE authorities extended their detention.",
    bodyOriginal: `Two British men freed after 18 years in Dubai prison
- Published
Two British men detained in the United Arab Emirates for the past 18 years have been released from prison and returned to London after intervention from the UK government.
Property developer Ryan Cornelius, 72, was arrested at Dubai airport in 2008. His business partner Charles Ridley was detained the same year.
In 2011 the pair were convicted, along with two bank employees, of fraud over a $501m (£372m) loan from Dubai Islamic Bank to fund a property development, and were jailed for 10 years.
Shortly before they were due to be freed in 2018, a Dubai court extended their detention by 20 years unless a $430m debt to the bank was repaid.
UAE officials have previously said Cornelius obtained the loan by bribing bank staff and was sentenced after a fair trial.
He has always disputed the allegations, and his family say the bank had already seized assets worth more than double the debt, during a long campaign for his freedom.
In 2022 the UN Working Group on Arbitrary Detention found Cornelius and Ridley were being held arbitrarily, noting the extension had been imposed at a closed hearing without a lawyer present. The UAE did not respond to the UN.
The Global Magnitsky Justice Campaign credited personal interventions from Foreign Secretary Ed Miliband and special envoy Alistair Burt for the breakthrough that led to the pair's release.
In a social media post, Miliband said he was pleased the men had returned to the UK and thanked their families who "did not give up hope".
Cornelius landed at Heathrow on Saturday evening and was reunited with his family, said Sir Bill Browder, head of the Magnitsky campaign.
Sir Bill said Cornelius's case was a "disgraceful miscarriage of justice" and that the UAE had "deprived him and his family of nearly two decades together".
He added: "Ryan is finally free and will be able to spend Christmas with his family for the first time in 18 years."
A Foreign, Commonwealth and Development Office spokesperson said: "We are pleased that Ryan Cornelius and Charles Ridley have today returned to the UK, as stated by their families.
"The Foreign Secretary has personally prioritised this case and worked closely with the UK envoy for complex consular detentions, Alistair Burt."
- Published26 May`,
    bodyJa: `Two British men freed after 18 years in Dubai prison
- Published
Two British men detained in the United Arab Emirates for the past 18 years have been released from prison and returned to London after intervention from the UK government.
Property developer Ryan Cornelius, 72, was arrested at Dubai airport in 2008. His business partner Charles Ridley was detained the same year.
In 2011 the pair were convicted, along with two bank employees, of fraud over a $501m (£372m) loan from Dubai Islamic Bank to fund a property development, and were jailed for 10 years.
Shortly before they were due to be freed in 2018, a Dubai court extended their detention by 20 years unless a $430m debt to the bank was repaid.
UAE officials have previously said Cornelius obtained the loan by bribing bank staff and was sentenced after a fair trial.
He has always disputed the allegations, and his family say the bank had already seized assets worth more than double the debt, during a long campaign for his freedom.
In 2022 the UN Working Group on Arbitrary Detention found Cornelius and Ridley were being held arbitrarily, noting the extension had been imposed at a closed hearing without a lawyer present. The UAE did not respond to the UN.
The Global Magnitsky Justice Campaign credited personal interventions from Foreign Secretary Ed Miliband and special envoy Alistair Burt for the breakthrough that led to the pair's release.
In a social media post, Miliband said he was pleased the men had returned to the UK and thanked their families who "did not give up hope".
Cornelius landed at Heathrow on Saturday evening and was reunited with his family, said Sir Bill Browder, head of the Magnitsky campaign.
Sir Bill said Cornelius's case was a "disgraceful miscarriage of justice" and that the UAE had "deprived him and his family of nearly two decades together".
He added: "Ryan is finally free and will be able to spend Christmas with his family for the first time in 18 years."
A Foreign, Commonwealth and Development Office spokesperson said: "We are pleased that Ryan Cornelius and Charles Ridley have today returned to the UK, as stated by their families.
"The Foreign Secretary has personally prioritised this case and worked closely with the UK envoy for complex consular detentions, Alistair Burt."
- Published26 May`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6x208vg39yvo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-06T11:04:08+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/bfd2/live/38632200-f14e-11f1-9170-c12af563799c.jpg",
    readTime: 6,
  },
  {
    id: "from-drugmakers-to-ivf-clinics-cyberatta-e1e99444",
    title: "From drugmakers to IVF clinics, cyberattacks put sensitive patient data at risk",
    titleJa: "From drugmakers to IVF clinics, cyberattacks put sensitive patient data at risk",
    summaryJa: "A growing list of healthcare cyber breaches this year shows how often sensitive patient records can end up in hackers’ hands, even when operations keep running.",
    bodyOriginal: `From drugmakers to IVF clinics, healthcare companies hold some of the most sensitive information people share, from medical diagnoses to treatment records.
A growing list of breaches this year shows how often those records can end up in hackers' hands, even when clinics stay open and medicines keep shipping.
That risk came into focus Friday as Swiss drugmaker Roche said it was investigating a possible cybersecurity incident and a major Australian fertility firm, Monash IVF, said patients' health and treatment information had been stolen.
The two cases followed a raft of data breaches involving healthcare companies throughout 2026, as cybersecurity breaches have soared across industries in recent weeks.
IBM's Cost of a Data Breach Report 2026 published in July found that the global average cost of a data breach rose 12% to a record $4.99 million, driven largely by the cost of detecting and responding to breaches and by lost business.
Healthcare remained the costliest industry for data breaches for a 13th straight year, averaging $6.64 million per incident, as attackers continue to target personally identifiable patient information because it can be used for identity theft, insurance fraud and other financial crimes, the report said.
Patient data at risk
Cyberattacks and data theft in healthcare have risen sharply since the Covid-19 pandemic, Saira Ghafur, director for digital health at Imperial College London's Institute of Global Health Innovation, told CNBC.
"It's an absolutely huge issue," she said. "Everybody sees a doctor at some point or has got healthcare records. You think about how much data is actually collected, and how much personal data is within that data, it's huge."
Cybercriminals can pressure healthcare providers by threatening to publish patient records before the organization can verify whether data was actually taken, what was exposed or who was affected, she added, noting that some attackers may hold stolen records for years before revealing they have them.
"You can't create a new password or a new login identity," she said. "That is there, out in the public domain… it's an incredibly serious issue that we're going to have to deal with in a more robust way."
Identifiable treatment records pose the greatest risk to patients because they can link names and addresses to diagnoses and medications, and criminals could use that information for identity theft, targeted scams, or blackmail by using, for example, sensitive sexual health history, she said.
Coded clinical trial data carries a lower risk, though patients may still be identifiable if the records contain enough detail. Aggregated or anonymized data generally poses less of a risk to individuals, but a leak can still damage a company's reputation.
Leaked clinical trial data, even if anonymized, can also give competitors an early look at whether a drug candidate worked, what side effects were reported and where the trial fell short of its goals.
"It can be used for commercial intelligence and competitive advantages for other companies," Ghafur said.
A growing number of breaches
Threat actors fully understand the type of sensitive data they can extract from healthcare companies, Guy Segal, CEO of cybersecurity firm Sygnia, told CNBC on Friday.
An extortion group's track record can help gauge whether it's bluffing, but the strongest evidence is a sample of the data it claims to have. Groups may share samples or publish screenshots of stolen data with the company to convince it to negotiate, Segal said.
Threatening to release sensitive data can give criminals enough leverage to demand payment even if the company's systems stay online, he added.
On Friday, drugmaker Roche said it was investigating a possible cyber breach after Swiss news outlet CH Media reported that hackers had claimed on the dark web to have stolen a large volume of data, including information about patients, employees and healthcare workers, and had threatened to publish it.
Separately, Australian fertility company Monash IVF said that someone got unauthorized access to patient data through social engineering and a website vulnerability. Preliminary findings indicated that patients' sensitive information, including health and treatment information, had been accessed and copied.
Social engineering has become "extremely easy in any language," Segal said. Social engineering refers to the use of social manipulation to deceive people into giving away information or unauthorized access.
"It's an unlimited limitation of possibilities," Segal said, giving examples of email phishing, downloading malware or submitting a form on a website.
Novo Nordisk said in June it had been the victim of a cyber breach where an unauthorized actor had gained access to personal data stored on internal IT systems. It included certain information related to patients participating in Novo's clinical trials, although it wasn't linked to any directly identifiable information, the company said.
In July, pharma peer Amgen said proprietary data, patient protected health information stored in the cloud, had been stolen and that it was assessing whether further patient, business or research information had been accessed or extracted.
Post-quantum fears
On Wednesday, the U.S. National Security Agency urged businesses to upgrade their systems to better protect against cybersecurity threats, citing recent AI-assisted discoveries.
"This threat, alongside the existing concerns about quantum computing, presents a significant threat to cryptographic systems protecting sensitive information," the agency said.
Artificial intelligence is already helping cybercriminals to breach digital systems more quickly and with greater sophistication.
Anthropic said earlier in the week that an internal Claude model helped researchers crack a long-standing mathematics problem underlying post-quantum cryptography, raising concerns about how AI is accelerating the shift to quantum-resistant encryption.
Public disclosures about recent healthcare cyber incidents have not identified any links to broken encryption.
But businesses typically rely on cryptography to protect sensitive data, and encrypted data can be "stolen, held, and then decrypted at a later date once the tools and technology to do that are available," cloud security expert at defense and technology firm Thales, Paul Hampton, told CNBC's "Squawk Box Europe" on Friday.
That matters particularly for healthcare, where patients' medical and genetic records can remain sensitive for decades.
However, according to Segal, most threat actors, especially non-state actors, "are looking to monetize now, not in an unknown day."`,
    bodyJa: `From drugmakers to IVF clinics, healthcare companies hold some of the most sensitive information people share, from medical diagnoses to treatment records.
A growing list of breaches this year shows how often those records can end up in hackers' hands, even when clinics stay open and medicines keep shipping.
That risk came into focus Friday as Swiss drugmaker Roche said it was investigating a possible cybersecurity incident and a major Australian fertility firm, Monash IVF, said patients' health and treatment information had been stolen.
The two cases followed a raft of data breaches involving healthcare companies throughout 2026, as cybersecurity breaches have soared across industries in recent weeks.
IBM's Cost of a Data Breach Report 2026 published in July found that the global average cost of a data breach rose 12% to a record $4.99 million, driven largely by the cost of detecting and responding to breaches and by lost business.
Healthcare remained the costliest industry for data breaches for a 13th straight year, averaging $6.64 million per incident, as attackers continue to target personally identifiable patient information because it can be used for identity theft, insurance fraud and other financial crimes, the report said.
Patient data at risk
Cyberattacks and data theft in healthcare have risen sharply since the Covid-19 pandemic, Saira Ghafur, director for digital health at Imperial College London's Institute of Global Health Innovation, told CNBC.
"It's an absolutely huge issue," she said. "Everybody sees a doctor at some point or has got healthcare records. You think about how much data is actually collected, and how much personal data is within that data, it's huge."
Cybercriminals can pressure healthcare providers by threatening to publish patient records before the organization can verify whether data was actually taken, what was exposed or who was affected, she added, noting that some attackers may hold stolen records for years before revealing they have them.
"You can't create a new password or a new login identity," she said. "That is there, out in the public domain… it's an incredibly serious issue that we're going to have to deal with in a more robust way."
Identifiable treatment records pose the greatest risk to patients because they can link names and addresses to diagnoses and medications, and criminals could use that information for identity theft, targeted scams, or blackmail by using, for example, sensitive sexual health history, she said.
Coded clinical trial data carries a lower risk, though patients may still be identifiable if the records contain enough detail. Aggregated or anonymized data generally poses less of a risk to individuals, but a leak can still damage a company's reputation.
Leaked clinical trial data, even if anonymized, can also give competitors an early look at whether a drug candidate worked, what side effects were reported and where the trial fell short of its goals.
"It can be used for commercial intelligence and competitive advantages for other companies," Ghafur said.
A growing number of breaches
Threat actors fully understand the type of sensitive data they can extract from healthcare companies, Guy Segal, CEO of cybersecurity firm Sygnia, told CNBC on Friday.
An extortion group's track record can help gauge whether it's bluffing, but the strongest evidence is a sample of the data it claims to have. Groups may share samples or publish screenshots of stolen data with the company to convince it to negotiate, Segal said.
Threatening to release sensitive data can give criminals enough leverage to demand payment even if the company's systems stay online, he added.
On Friday, drugmaker Roche said it was investigating a possible cyber breach after Swiss news outlet CH Media reported that hackers had claimed on the dark web to have stolen a large volume of data, including information about patients, employees and healthcare workers, and had threatened to publish it.
Separately, Australian fertility company Monash IVF said that someone got unauthorized access to patient data through social engineering and a website vulnerability. Preliminary findings indicated that patients' sensitive information, including health and treatment information, had been accessed and copied.
Social engineering has become "extremely easy in any language," Segal said. Social engineering refers to the use of social manipulation to deceive people into giving away information or unauthorized access.
"It's an unlimited limitation of possibilities," Segal said, giving examples of email phishing, downloading malware or submitting a form on a website.
Novo Nordisk said in June it had been the victim of a cyber breach where an unauthorized actor had gained access to personal data stored on internal IT systems. It included certain information related to patients participating in Novo's clinical trials, although it wasn't linked to any directly identifiable information, the company said.
In July, pharma peer Amgen said proprietary data, patient protected health information stored in the cloud, had been stolen and that it was assessing whether further patient, business or research information had been accessed or extracted.
Post-quantum fears
On Wednesday, the U.S. National Security Agency urged businesses to upgrade their systems to better protect against cybersecurity threats, citing recent AI-assisted discoveries.
"This threat, alongside the existing concerns about quantum computing, presents a significant threat to cryptographic systems protecting sensitive information," the agency said.
Artificial intelligence is already helping cybercriminals to breach digital systems more quickly and with greater sophistication.
Anthropic said earlier in the week that an internal Claude model helped researchers crack a long-standing mathematics problem underlying post-quantum cryptography, raising concerns about how AI is accelerating the shift to quantum-resistant encryption.
Public disclosures about recent healthcare cyber incidents have not identified any links to broken encryption.
But businesses typically rely on cryptography to protect sensitive data, and encrypted data can be "stolen, held, and then decrypted at a later date once the tools and technology to do that are available," cloud security expert at defense and technology firm Thales, Paul Hampton, told CNBC's "Squawk Box Europe" on Friday.
That matters particularly for healthcare, where patients' medical and genetic records can remain sensitive for decades.
However, according to Segal, most threat actors, especially non-state actors, "are looking to monetize now, not in an unknown day."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/06/cyber-attacks-health-pharma-patients.html",
    publishedAt: "2026-12-06T06:00:01+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "ai-is-changing-engineering-s-grunt-work-424c28ee",
    title: "AI is changing engineering’s grunt work. Could that help solve its skills shortage?",
    titleJa: "AI is changing engineering’s grunt work. Could that help solve its skills shortage?",
    summaryJa: "The increasing use of technologies like AI, drones and digital twins is changing the engineering profession.",
    bodyOriginal: `Inspecting a bridge used to mean scaffolding, photographs and workers on site. Now, a drone can do most of the work — with artificial intelligence flagging potential cracks.
It means a human is only needed to decide whether something needs further inspection, according to Mark Coates, U.K.-based head of infrastructure policy advancement at U.S. software company Bentley Systems.
"We just don't take AI as gospel," Coates told CNBC. "The reason why I can challenge AI: I've made enough mistakes in my career to know what is right and what is wrong, and that's experience."
AI is changing what it means to be an engineer, Coates said. Engineering is no longer a siloed profession, but is becoming more multidisciplinary, with engineers moving between technical, digital and project-based roles. For many, the hands-on technical tasks have shifted toward overseeing machines.
When you're standing there in November in your hi-vis vest ... and it's cold, wet and miserable, that does not become attractive in any way, shape or form.Mark CoatesBentley Systems
At a time when it's struggling to fill jobs, many in the industry hope this evolution could help attract a new generation.
Engineering skills shortage
In the U.K.'s Institution of Engineering and Technology's 2025 skills survey, 76% of engineering employers said they struggle to recruit for certain skills. Meanwhile, just 36% of young people said they know a fair amount about what engineers do, according to U.K. nonprofit EngineeringUK.
The increasing use of technologies such as digital twins — virtual models of physical assets — could also help present the industry in a more exciting light to younger workers, who may have an outdated picture of what engineering looks like, Coates said. Showing schoolchildren how they could use drones on major projects, for example, could help make the profession feel more familiar.
"When you're standing there in November in your hi-vis vest [on a] housing estate in Dagenham [in east London] and it's cold, wet and miserable, that does not become attractive in any way, shape or form," Coates said. But handing students an Xbox-style controller to fly a drone over a playground or sports field, and telling them that operating it could be part of their job, can make the prospect much more appealing.
Faster design work
Pete Wood, director of DesignSpark, an online engineering community run by U.K. industrial distributor RS Group, said AI is also changing how engineers approach projects. Rather than spending hours sourcing components, extracting information from lengthy datasheets or researching possible solutions, engineers can use AI to speed up those tasks and explore different approaches to a problem.
The biggest change is in the jobs that used to eat up time without needing much judgment.Pete WoodDesignSpark
"The biggest change is in the jobs that used to eat up time without needing much judgment," Wood told CNBC. For smaller teams, that could mean more time to take on work they previously lacked the capacity for, he said.
Passing on knowledge
While AI can take on more "mundane tasks," Bentley's Coates said, he hopes the time it saves will give experienced engineers more opportunities to pass their knowledge on to younger colleagues.
"What I'm hoping is that the time it gives back is not filled with other work," he said. "The time should be given to mentoring — taking an hour to go back and go through images with the junior engineer saying: 'OK, it didn't pick it up, but do you see this?'"
The engineering sector is facing a looming loss of experience as senior engineers reach retirement age. While 80% of engineering employers said their organizations are effective at sharing technical knowledge between employees, only 57% said the same about sharing knowledge from retiring workers, according to the IET's 2025 skills survey.
Cathie Hall, chief product and customer officer at U.K.-based IFS, which develops software for industrial businesses including manufacturers and engineering firms, said the decline in apprenticeships and investment in training began well before generative AI came along.
How do we get that knowledge into the hands of the young people, into the hands of apprentices? That's where AI can produce a big, big difference.Cathie HallIFS
According to the IET's latest apprenticeship data analysis, apprenticeship starts in engineering and manufacturing technologies in England fell 23% between 2018–19 and 2024–25.
Hall worries the technology could become an easy scapegoat for the fact that employers and policymakers have neglected training.
Instead, she stressed that AI should be used to give apprentices access to retiring workers' expertise, from how equipment operates to diagnosing faults and planning maintenance.
"How do we get that knowledge into the hands of the young people, into the hands of apprentices?" Hall told CNBC. "That's where AI can produce a big, big difference."
Still, the judgment needed to assess whether a design will work comes from years of building, testing and troubleshooting, RS Group's Wood said.
"If an engineer can't explain why a design works, they shouldn't be signing it off, whatever tool helped produce it," he said. "What AI can't do is shortcut the years it takes to build good judgment — that still comes from designing, building and fixing things."`,
    bodyJa: `Inspecting a bridge used to mean scaffolding, photographs and workers on site. Now, a drone can do most of the work — with artificial intelligence flagging potential cracks.
It means a human is only needed to decide whether something needs further inspection, according to Mark Coates, U.K.-based head of infrastructure policy advancement at U.S. software company Bentley Systems.
"We just don't take AI as gospel," Coates told CNBC. "The reason why I can challenge AI: I've made enough mistakes in my career to know what is right and what is wrong, and that's experience."
AI is changing what it means to be an engineer, Coates said. Engineering is no longer a siloed profession, but is becoming more multidisciplinary, with engineers moving between technical, digital and project-based roles. For many, the hands-on technical tasks have shifted toward overseeing machines.
When you're standing there in November in your hi-vis vest ... and it's cold, wet and miserable, that does not become attractive in any way, shape or form.Mark CoatesBentley Systems
At a time when it's struggling to fill jobs, many in the industry hope this evolution could help attract a new generation.
Engineering skills shortage
In the U.K.'s Institution of Engineering and Technology's 2025 skills survey, 76% of engineering employers said they struggle to recruit for certain skills. Meanwhile, just 36% of young people said they know a fair amount about what engineers do, according to U.K. nonprofit EngineeringUK.
The increasing use of technologies such as digital twins — virtual models of physical assets — could also help present the industry in a more exciting light to younger workers, who may have an outdated picture of what engineering looks like, Coates said. Showing schoolchildren how they could use drones on major projects, for example, could help make the profession feel more familiar.
"When you're standing there in November in your hi-vis vest [on a] housing estate in Dagenham [in east London] and it's cold, wet and miserable, that does not become attractive in any way, shape or form," Coates said. But handing students an Xbox-style controller to fly a drone over a playground or sports field, and telling them that operating it could be part of their job, can make the prospect much more appealing.
Faster design work
Pete Wood, director of DesignSpark, an online engineering community run by U.K. industrial distributor RS Group, said AI is also changing how engineers approach projects. Rather than spending hours sourcing components, extracting information from lengthy datasheets or researching possible solutions, engineers can use AI to speed up those tasks and explore different approaches to a problem.
The biggest change is in the jobs that used to eat up time without needing much judgment.Pete WoodDesignSpark
"The biggest change is in the jobs that used to eat up time without needing much judgment," Wood told CNBC. For smaller teams, that could mean more time to take on work they previously lacked the capacity for, he said.
Passing on knowledge
While AI can take on more "mundane tasks," Bentley's Coates said, he hopes the time it saves will give experienced engineers more opportunities to pass their knowledge on to younger colleagues.
"What I'm hoping is that the time it gives back is not filled with other work," he said. "The time should be given to mentoring — taking an hour to go back and go through images with the junior engineer saying: 'OK, it didn't pick it up, but do you see this?'"
The engineering sector is facing a looming loss of experience as senior engineers reach retirement age. While 80% of engineering employers said their organizations are effective at sharing technical knowledge between employees, only 57% said the same about sharing knowledge from retiring workers, according to the IET's 2025 skills survey.
Cathie Hall, chief product and customer officer at U.K.-based IFS, which develops software for industrial businesses including manufacturers and engineering firms, said the decline in apprenticeships and investment in training began well before generative AI came along.
How do we get that knowledge into the hands of the young people, into the hands of apprentices? That's where AI can produce a big, big difference.Cathie HallIFS
According to the IET's latest apprenticeship data analysis, apprenticeship starts in engineering and manufacturing technologies in England fell 23% between 2018–19 and 2024–25.
Hall worries the technology could become an easy scapegoat for the fact that employers and policymakers have neglected training.
Instead, she stressed that AI should be used to give apprentices access to retiring workers' expertise, from how equipment operates to diagnosing faults and planning maintenance.
"How do we get that knowledge into the hands of the young people, into the hands of apprentices?" Hall told CNBC. "That's where AI can produce a big, big difference."
Still, the judgment needed to assess whether a design will work comes from years of building, testing and troubleshooting, RS Group's Wood said.
"If an engineer can't explain why a design works, they shouldn't be signing it off, whatever tool helped produce it," he said. "What AI can't do is shortcut the years it takes to build good judgment — that still comes from designing, building and fixing things."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/06/ai-engineering-jobs-career-work.html",
    publishedAt: "2026-12-06T06:00:01+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "three-foreigners-among-eight-killed-in-m-45e07356",
    title: "Three foreigners among eight killed in militant attack on Pakistan mine",
    titleJa: "Three foreigners among eight killed in militant attack on Pakistan mine",
    summaryJa: "Dozens more were held hostage in the attack on the Reko Diq mining project in Balochistan.",
    bodyOriginal: `Three foreigners among eight killed in militant attack on Pakistan mine
- Published
Three foreign nationals and five Pakistanis have been killed in a militant attack on a mining project in the Balochistan region of Pakistan, the government says.
One Australian and two South Africans were among the dead, Pakistan's foreign ministry said. Those killed have not been identified.
Officials said others had been taken hostage, while a further 14 had been wounded in the attack. Seven attackers were killed during a hostage rescue operation, the government said.
The Balochistan Liberation Front (BLF) claimed responsibility for the attack on the Reko Diq copper mining project, and said it had taken 46 hostages, two of whom were South African and two others Australian.
The western region of Pakistan is prone to separatist violence, with the BLF among militant groups seeking its independence.
Those killed had been "murdered in cold blood and haste" after the attackers made "propaganda videos", the government added.
The Pakistani government said more than 1,000 employees at the mine - operating on one of the largest underdeveloped sites for copper and gold - had been evacuated during a rescue operation.
It added that one soldier had been killed in the gunfight.
Pakistan also accused India, its longtime adversary, of sponsoring the network behind the attack. Delhi denied any involvement and said the claim was "baseless".
The Barrick Mining Corporation, which co-owns the mine with the Pakistani government, said four employees and four contractors had been killed, adding that their families had been notified.
The firm's president Mark Hill said the company was "working tirelessly" with Pakistan "to secure all our remaining personnel" and that all operations at Reko Diq had been suspended.
Australia had earlier confirmed "at least two" of its citizens were among around 30 miners seized at the project.
Australian Foreign Minister Penny Wong said the Pakistani government had confirmed that "a number of other Australians affected by the attack are now safe".
In a statement on Sunday, Australian Prime Minister Anthony Albanese condemned the attack.
"Our hearts go out to the family and friends of the Australian killed at the Reko Diq mine in Pakistan," he posted on X.
Reko Diq lies around 310 miles (500km) west of the provincial capital, Quetta, near Pakistan's borders with Iran and Afghanistan.
Local government officials initially said the Balochistan Liberation Army (BLA), the region's largest armed separatist group, had been behind the incident.
It is a proscribed terrorist group in Pakistan and Western countries, including the UK and the US.
The BLA and other rebel groups have waged a decades-long insurgency and have launched numerous deadly attacks, often targeting police stations, railway lines and highways.
The BLA and the BLF often co-ordinate attacks, according to the Mapping Militants Project, though there is as-yet no indication they did so for the attack on Reko Diq.
The BLF released footage appearing to show a group of hostages being held.
A BLF spokesman said the group's fighters had entered the mining site after using explosives to destroy an entrance gate.
Balochistan has long grappled with extensive exploitation of its resources and this has been a major catalyst for insurgency and unrest.
Locals, particularly the Balochs, have blamed the national government for allowing the exploitation of and profiting from Balochistan's resources while neglecting development of the region itself.
The Pakistani government said attacks like the one on the Reko Diq mine stood "in direct contradiction to the aspirations of the people of Balochistan, who seek peace, opportunity, investment and development".
The UK Foreign Office advises against all travel to Balochistan.
Related topics
- Published12 March 2025`,
    bodyJa: `Three foreigners among eight killed in militant attack on Pakistan mine
- Published
Three foreign nationals and five Pakistanis have been killed in a militant attack on a mining project in the Balochistan region of Pakistan, the government says.
One Australian and two South Africans were among the dead, Pakistan's foreign ministry said. Those killed have not been identified.
Officials said others had been taken hostage, while a further 14 had been wounded in the attack. Seven attackers were killed during a hostage rescue operation, the government said.
The Balochistan Liberation Front (BLF) claimed responsibility for the attack on the Reko Diq copper mining project, and said it had taken 46 hostages, two of whom were South African and two others Australian.
The western region of Pakistan is prone to separatist violence, with the BLF among militant groups seeking its independence.
Those killed had been "murdered in cold blood and haste" after the attackers made "propaganda videos", the government added.
The Pakistani government said more than 1,000 employees at the mine - operating on one of the largest underdeveloped sites for copper and gold - had been evacuated during a rescue operation.
It added that one soldier had been killed in the gunfight.
Pakistan also accused India, its longtime adversary, of sponsoring the network behind the attack. Delhi denied any involvement and said the claim was "baseless".
The Barrick Mining Corporation, which co-owns the mine with the Pakistani government, said four employees and four contractors had been killed, adding that their families had been notified.
The firm's president Mark Hill said the company was "working tirelessly" with Pakistan "to secure all our remaining personnel" and that all operations at Reko Diq had been suspended.
Australia had earlier confirmed "at least two" of its citizens were among around 30 miners seized at the project.
Australian Foreign Minister Penny Wong said the Pakistani government had confirmed that "a number of other Australians affected by the attack are now safe".
In a statement on Sunday, Australian Prime Minister Anthony Albanese condemned the attack.
"Our hearts go out to the family and friends of the Australian killed at the Reko Diq mine in Pakistan," he posted on X.
Reko Diq lies around 310 miles (500km) west of the provincial capital, Quetta, near Pakistan's borders with Iran and Afghanistan.
Local government officials initially said the Balochistan Liberation Army (BLA), the region's largest armed separatist group, had been behind the incident.
It is a proscribed terrorist group in Pakistan and Western countries, including the UK and the US.
The BLA and other rebel groups have waged a decades-long insurgency and have launched numerous deadly attacks, often targeting police stations, railway lines and highways.
The BLA and the BLF often co-ordinate attacks, according to the Mapping Militants Project, though there is as-yet no indication they did so for the attack on Reko Diq.
The BLF released footage appearing to show a group of hostages being held.
A BLF spokesman said the group's fighters had entered the mining site after using explosives to destroy an entrance gate.
Balochistan has long grappled with extensive exploitation of its resources and this has been a major catalyst for insurgency and unrest.
Locals, particularly the Balochs, have blamed the national government for allowing the exploitation of and profiting from Balochistan's resources while neglecting development of the region itself.
The Pakistani government said attacks like the one on the Reko Diq mine stood "in direct contradiction to the aspirations of the people of Balochistan, who seek peace, opportunity, investment and development".
The UK Foreign Office advises against all travel to Balochistan.
Related topics
- Published12 March 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm782xw1dw56o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-06T03:21:21+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/76ff/live/e20020f0-f082-11f1-9b2c-21ae2dafa001.png",
    readTime: 10,
  },
  {
    id: "surfer-dies-in-shark-attack-in-eastern-a-e4c03310",
    title: "Surfer dies in shark attack in eastern Australia",
    titleJa: "Surfer dies in shark attack in eastern Australia",
    summaryJa: "Police said the remains of a man in his 20s were found during a search and rescue mission at Handkerchief beach in New South Wales.",
    bodyOriginal: `Surfer dies in shark attack in eastern Australia
- Published
A surfer has died after being attacked by a shark off Handkerchief Beach in Narooma, eastern Australia.
Police said a man in his 20s had gone missing from the beach early on Sunday morning. Emergency services were called to the beach at about 7:40am, following reports a surfer had been attacked by a shark and had not resurfaced.
Human remains were found during a subsequent search and rescue mission. Part of a surfboard belonging to the man was also found, NSW police said in a statement.
The attack is one of several that have occurred at Australian beaches this year. In January, four attacks occurred in just 48 hours and left two people seriously injured.
Handkerchief beach was closed as officers continue to search the area, police said.
Several other beaches have also been shut. In a social media post, local mayor Matthew Hatcher called on people to "respect the closures" and "stay out of the water".
"My heart goes out to the young man's family, friends and everyone affected by this morning's tragic shark attack at Narooma," Hatcher said.
On 18 January, a 12-year-old boy was taken to hospital with critical injuries and later died after being attacked while swimming in Sydney Harbour. The next day, an 11-year-old's surfboard was bitten at Dee Why beach, hours before a man was attacked at nearby Manly and taken to hospital in critical condition. Then, on 20 January, a fourth surfer "sustained a wound to his chest" after a shark bit his board some 300km (186 miles) up the coast.
Non-provoked shark attacks are usually precipitated by environmental conditions, attractants in the water, or both, experts told the BBC at the time.
The Sydney incidents were thought to have involved bull sharks. They followed several days' worth of heavy rain.
In May, a 38-year-old spearfisher died after being attacked by a white shark in Queensland.
In June, a 35-year-old spearfisher died following a shark attack in Western Australia.
On 13 June, 35-year-old Leah Stewart had one of her arms amputated after being bitten at the popular Sydney beach of Coogee. She suffered multiple bites on her arms and legs and extreme blood loss. She was taken to hospital in critical condition, and placed in an induced coma for 10 days.
When she awoke, she described the attack, saying she was thinking, "'You are not taking me away from my daughter', and I twisted myself around and I just started punching it over and over and over again - it was like fighting a dinosaur".
In September, a rare catch-and-kill order was issued for a great white shark off the coast of Western Australia after 63-year-old swimmer Greg O'Neill was killed at a popular beach. His body has still not been found.
Handkerchief beach, where the latest attack occurred, is 400km south of Sydney.
Official statistics show that shark bite incidents in Australia have gradually increased over the past 30 years – rising from around eight to 10 per year in the 1990s, to yearly averages in the mid-20s from the 2010s onwards. But the higher numbers likely reflect better data collection, as well as a number of compounding human factors.
These include a growing coastal population, an increased uptake of water sports and thicker wetsuits that allow swimmers to stay in the ocean for longer, experts say.
Related topics
- Published24 August`,
    bodyJa: `Surfer dies in shark attack in eastern Australia
- Published
A surfer has died after being attacked by a shark off Handkerchief Beach in Narooma, eastern Australia.
Police said a man in his 20s had gone missing from the beach early on Sunday morning. Emergency services were called to the beach at about 7:40am, following reports a surfer had been attacked by a shark and had not resurfaced.
Human remains were found during a subsequent search and rescue mission. Part of a surfboard belonging to the man was also found, NSW police said in a statement.
The attack is one of several that have occurred at Australian beaches this year. In January, four attacks occurred in just 48 hours and left two people seriously injured.
Handkerchief beach was closed as officers continue to search the area, police said.
Several other beaches have also been shut. In a social media post, local mayor Matthew Hatcher called on people to "respect the closures" and "stay out of the water".
"My heart goes out to the young man's family, friends and everyone affected by this morning's tragic shark attack at Narooma," Hatcher said.
On 18 January, a 12-year-old boy was taken to hospital with critical injuries and later died after being attacked while swimming in Sydney Harbour. The next day, an 11-year-old's surfboard was bitten at Dee Why beach, hours before a man was attacked at nearby Manly and taken to hospital in critical condition. Then, on 20 January, a fourth surfer "sustained a wound to his chest" after a shark bit his board some 300km (186 miles) up the coast.
Non-provoked shark attacks are usually precipitated by environmental conditions, attractants in the water, or both, experts told the BBC at the time.
The Sydney incidents were thought to have involved bull sharks. They followed several days' worth of heavy rain.
In May, a 38-year-old spearfisher died after being attacked by a white shark in Queensland.
In June, a 35-year-old spearfisher died following a shark attack in Western Australia.
On 13 June, 35-year-old Leah Stewart had one of her arms amputated after being bitten at the popular Sydney beach of Coogee. She suffered multiple bites on her arms and legs and extreme blood loss. She was taken to hospital in critical condition, and placed in an induced coma for 10 days.
When she awoke, she described the attack, saying she was thinking, "'You are not taking me away from my daughter', and I twisted myself around and I just started punching it over and over and over again - it was like fighting a dinosaur".
In September, a rare catch-and-kill order was issued for a great white shark off the coast of Western Australia after 63-year-old swimmer Greg O'Neill was killed at a popular beach. His body has still not been found.
Handkerchief beach, where the latest attack occurred, is 400km south of Sydney.
Official statistics show that shark bite incidents in Australia have gradually increased over the past 30 years – rising from around eight to 10 per year in the 1990s, to yearly averages in the mid-20s from the 2010s onwards. But the higher numbers likely reflect better data collection, as well as a number of compounding human factors.
These include a growing coastal population, an increased uptake of water sports and thicker wetsuits that allow swimmers to stay in the ocean for longer, experts say.
Related topics
- Published24 August`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqg7le3xp31eo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-06T03:04:45+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/5257/live/73600020-f113-11f1-89b1-c5570cfb5faa.jpg",
    readTime: 8,
  },
  {
    id: "jensen-huang-s-senate-grilling-may-be-ju-bdc33d66",
    title: "Jensen Huang's Senate grilling may be just a preview for what big tech has coming",
    titleJa: "Jensen Huang's Senate grilling may be just a preview for what big tech has coming",
    summaryJa: "Big Tech allied itself with Trump's Republicans. Soon, the Democrats will control Congress - and executives are rethinking",
    bodyOriginal: `As Jensen Huang faced hours of questions from US lawmakers this week surrounding his extramarital affair with a suspected spy for China, another relationship ended up in the spotlight: Huang's with US President Donald Trump.
Huang, a frequent presence at White House summits, was asked about Nvidia's millions of dollars in cash gifts to Trump projects. And he revealed that he and the president speak often - on the phone, and via text. (Texts that Huang frequently deletes.)
"The president believes I'm good for Nvidia," is how Huang described the general theme of his conversations with Trump on Thursday. "He is proud of our company."
Trump called the billionaire just a day after he resigned from Nvidia, when Huang's affair with an employee became public.
And he openly took credit for Huang's reinstatement (which came just a week after Nvidia's board said unequivocally that he would not return to the company), along with the resulting uptick in tech stocks.
Since Trump returned to the White House in 2025, bosses of key technology firms have seemed a constant presence around the presidency.
Then in November came the US midterm elections, which handed Democrats a seismic win in both the House of Representatives and the Senate. A part of that victory was driven by voter ire toward data centres, the power of Big Tech, the threat of AI, and the billionaires who seem to some voters to run the entire tech industry with impunity.
Now, these tech companies are expected to face intense scrutiny when Democrats take control of the legislative branch of the US government in January.
At the same time, the tech companies know Trump is still president for another two years, at a time when every major tech company in the country is racing to expand its business and cash in on the growth of AI.
Big tech's pivot
"They have to walk a delicate line - now they're serving two masters," Chloe Autio, an AI policy adviser, says.
With investigations on the way and new regulations possible, some tech executives are working to pivot their public image and parts of their business, according to several political and tech insiders I spoke to for this story.
And as part of that, the public tone of some executives seems to be showing signs of a shift.
One interesting intervention came in the days after the midterms from Palantir CEO Alex Karp.
Speaking after the vote, he insisted he had been a lifelong Democrat and said he would possibly support a Democrat for president in 2028.
While it is true that he donated to the presidential campaigns of Democrats Joe Biden and Kamala Harris, with him as chief executive Palantir donated to Trump's ballroom fund and Karp has praised Trump's performance on immigration.
Elon Musk, too, has put a degree of distance himself and Trump despite having given more than any person in history to elect Republican candidates during the midterms, as well as being the largest individual donor to Trump's election campaign.
At a New York Times event last month, the Tesla and SpaceX multi-billionaire said he was "not Maga", referring to the right-wing "Make America Great Again" movement started by Trump. "I'm not sure what Maga means," he added.
Now, he is looking to merge Tesla and SpaceX, something that will require regulatory approval in Washington.
Behind the scenes, many tech firms are scrutinising how involved they have been with Trump in recent years, and what the political repercussions could be. They are especially worried about congressional committees that will soon be controlled by Democrats, and their broad powers to force executives to show up for questioning and hand over internal documents and communications as they dig into a company's operations.
"Right now, it's a lot of meetings about looking clear-eyed at how exposed they are to oversight, how often executives publicly engaged with Trump, how many events they were at, how much money did they give him," a political adviser who works exclusively with tech companies told the BBC.
This person, like others I spoke to for this story, did so on condition of anonymity because they were not permitted to speak with the press.
And there's a particular project that Democrats will be scrutinising, the person thinks: Trump's White House ballroom renovation, in which the East Wing of the White House was torn down and is being replaced with a building set to dwarf the size of the White House itself.
Critics have argued that companies donated to the ballroom renovation in order to gain influence with the administration.
Everyone leading a company that cut a cheque for that project "will be called up for an oversight hearing, at least", the source thinks.
Companies that sent multi-million dollar sums that went towards the project include Apple, Meta, Microsoft, Google, Amazon, Nvidia, as well as Palantir.
All of the above companies have been asked to comment for this story. SpaceX, OpenAI and Anthropic were also asked for comment - none did.
Huang has rejected the notion that Nvidia has tried to court favour with Trump through cash donations. He told the Senate committee that Nvidia's $25m (£19.2m) gift to Trump for the ballroom was "a beautiful symbol" of the company's "honour to help upgrade" part of the White House.
Nevertheless, Democratic politicians have told such companies to preserve records related to what I have been told are planned, but as yet unannounced, investigations.
The questions to come
Sessions in so-called "war rooms" are already taking place inside many large tech companies, the political adviser added, during which company executives are planning and practising how to respond to what they think are inevitable questions from lawmakers.
"They were all shocked by the midterms, the texts were flying that night," a Silicon Valley lawyer who works and socialises with industry investors and executives says. "They thought the rightward shift they made toward Trump would make it at least four years."
In recent weeks, a high-level staffer for a Democratic senator told me, people working with various US tech companies have suddenly called up "wanting to grab a coffee and chat, or explain the things they did not do under Trump".
"These are the same people that ignored us or wanted nothing to do with us since last year," the staffer says.
However, tech executives cannot simply turn all of their attention to wooing Democrats while ignoring the Trump administration for the next two years. "Given the way Trump operates, the way to have influence is still going directly to him," Autio says.
Life post-Trump
But within the company war rooms, already talk is turning to what will happen in the 2028 presidential election, two of the people familiar with such conversations say.
Data centres - the water and power-hungry buildings that power AI models and tools - were a major point of contention for voters in the midterms, with dozens of Democrats using promises of slowing or stopping them as part of their election pitch.
While Trump still holds the power to veto any proposed federal legislation on AI safety, data centres, or even limits on social media for young people, that control has a clear expiration date. What then?
Several tech companies are starting to look at where beyond the US they can start data centre projects, say several people I spoke to.
Mexico has quickly become an option, one person told me.
A leader of a large Silicon Valley tech company told the BBC he thinks the industry has likely already lost the ability to grow unchecked. Maybe the reality of that will hit next year, or perhaps after the 2028 elections.
"I'm working on the assumption that there is going to be a major whip soon, from the public and politicians who say, let's regulate... all of this," the executive says.
Gaurab Bansal, who worked in the Obama White House and now leads the non-profit Responsible Innovation Labs, described Democrats after the midterms as "the dog that caught the car".
He expects action, either through legislation or congressional oversight, or perhaps both, particularly around AI. "This technology will touch our safety, our jobs, our national security."
But Democrats still need to figure out what to do with their victory. "That means more than just saying 'No'," Bansal says.
Retribution
Already, with Democrats coming to power, Musk is expected to be questioned in at least one public hearing led by lawmakers, but likely several, three people familiar with current conversations in Washington say.
Likely topics of focus would be his ties to the Trump administration, along with his leadership of the Department of Government Efficiency, which oversaw the slashing of government organisations.
Democrats are also expected to probe his involvement in the faltering functionality of his Starlink satellite system for the Ukrainian military, which complained of serious failures that made the country more vulnerable to Russian attacks.
Musk had denied deliberately throttling Ukraine's connection but subsequently said SpaceX had restricted Ukraine's Starlink because using it to power drone strikes violated the company's terms of service.
Palantir and its leader Alex Karp were also mentioned by insiders as almost certain targets next year for oversight committee hearings and potentially an investigation.
The company's software underpins the major systems used by Immigration and Customs Enforcement (ICE), the federal agency that led a major push after Trump's election to arrest more people who had immigrated to the US.
Company leaders and advisers are actively in "planning mode" for how Palantir should respond to lawmakers on factfinding missions who demand that Palantir executives appear before them, a person familiar with the company says.
Palantir also recently hired John Tester, a former Democratic Senator for 18 years, to advise it.
There is no doubting the political landscape has changed. As the political adviser to tech companies puts it: "Tech CEOs are going to be spending a lot of time in Washington next year."
Top image credit: Getty
BBC InDepth is the home on the website and app for the best analysis, with fresh perspectives that challenge assumptions and deep reporting on the biggest issues of the day. Emma Barnett and John Simpson bring their pick of the most thought-provoking deep reads and analysis, every Saturday. Sign up for the newsletter here
Get in touch
Are you personally affected by the issues raised in this story?`,
    bodyJa: `As Jensen Huang faced hours of questions from US lawmakers this week surrounding his extramarital affair with a suspected spy for China, another relationship ended up in the spotlight: Huang's with US President Donald Trump.
Huang, a frequent presence at White House summits, was asked about Nvidia's millions of dollars in cash gifts to Trump projects. And he revealed that he and the president speak often - on the phone, and via text. (Texts that Huang frequently deletes.)
"The president believes I'm good for Nvidia," is how Huang described the general theme of his conversations with Trump on Thursday. "He is proud of our company."
Trump called the billionaire just a day after he resigned from Nvidia, when Huang's affair with an employee became public.
And he openly took credit for Huang's reinstatement (which came just a week after Nvidia's board said unequivocally that he would not return to the company), along with the resulting uptick in tech stocks.
Since Trump returned to the White House in 2025, bosses of key technology firms have seemed a constant presence around the presidency.
Then in November came the US midterm elections, which handed Democrats a seismic win in both the House of Representatives and the Senate. A part of that victory was driven by voter ire toward data centres, the power of Big Tech, the threat of AI, and the billionaires who seem to some voters to run the entire tech industry with impunity.
Now, these tech companies are expected to face intense scrutiny when Democrats take control of the legislative branch of the US government in January.
At the same time, the tech companies know Trump is still president for another two years, at a time when every major tech company in the country is racing to expand its business and cash in on the growth of AI.
Big tech's pivot
"They have to walk a delicate line - now they're serving two masters," Chloe Autio, an AI policy adviser, says.
With investigations on the way and new regulations possible, some tech executives are working to pivot their public image and parts of their business, according to several political and tech insiders I spoke to for this story.
And as part of that, the public tone of some executives seems to be showing signs of a shift.
One interesting intervention came in the days after the midterms from Palantir CEO Alex Karp.
Speaking after the vote, he insisted he had been a lifelong Democrat and said he would possibly support a Democrat for president in 2028.
While it is true that he donated to the presidential campaigns of Democrats Joe Biden and Kamala Harris, with him as chief executive Palantir donated to Trump's ballroom fund and Karp has praised Trump's performance on immigration.
Elon Musk, too, has put a degree of distance himself and Trump despite having given more than any person in history to elect Republican candidates during the midterms, as well as being the largest individual donor to Trump's election campaign.
At a New York Times event last month, the Tesla and SpaceX multi-billionaire said he was "not Maga", referring to the right-wing "Make America Great Again" movement started by Trump. "I'm not sure what Maga means," he added.
Now, he is looking to merge Tesla and SpaceX, something that will require regulatory approval in Washington.
Behind the scenes, many tech firms are scrutinising how involved they have been with Trump in recent years, and what the political repercussions could be. They are especially worried about congressional committees that will soon be controlled by Democrats, and their broad powers to force executives to show up for questioning and hand over internal documents and communications as they dig into a company's operations.
"Right now, it's a lot of meetings about looking clear-eyed at how exposed they are to oversight, how often executives publicly engaged with Trump, how many events they were at, how much money did they give him," a political adviser who works exclusively with tech companies told the BBC.
This person, like others I spoke to for this story, did so on condition of anonymity because they were not permitted to speak with the press.
And there's a particular project that Democrats will be scrutinising, the person thinks: Trump's White House ballroom renovation, in which the East Wing of the White House was torn down and is being replaced with a building set to dwarf the size of the White House itself.
Critics have argued that companies donated to the ballroom renovation in order to gain influence with the administration.
Everyone leading a company that cut a cheque for that project "will be called up for an oversight hearing, at least", the source thinks.
Companies that sent multi-million dollar sums that went towards the project include Apple, Meta, Microsoft, Google, Amazon, Nvidia, as well as Palantir.
All of the above companies have been asked to comment for this story. SpaceX, OpenAI and Anthropic were also asked for comment - none did.
Huang has rejected the notion that Nvidia has tried to court favour with Trump through cash donations. He told the Senate committee that Nvidia's $25m (£19.2m) gift to Trump for the ballroom was "a beautiful symbol" of the company's "honour to help upgrade" part of the White House.
Nevertheless, Democratic politicians have told such companies to preserve records related to what I have been told are planned, but as yet unannounced, investigations.
The questions to come
Sessions in so-called "war rooms" are already taking place inside many large tech companies, the political adviser added, during which company executives are planning and practising how to respond to what they think are inevitable questions from lawmakers.
"They were all shocked by the midterms, the texts were flying that night," a Silicon Valley lawyer who works and socialises with industry investors and executives says. "They thought the rightward shift they made toward Trump would make it at least four years."
In recent weeks, a high-level staffer for a Democratic senator told me, people working with various US tech companies have suddenly called up "wanting to grab a coffee and chat, or explain the things they did not do under Trump".
"These are the same people that ignored us or wanted nothing to do with us since last year," the staffer says.
However, tech executives cannot simply turn all of their attention to wooing Democrats while ignoring the Trump administration for the next two years. "Given the way Trump operates, the way to have influence is still going directly to him," Autio says.
Life post-Trump
But within the company war rooms, already talk is turning to what will happen in the 2028 presidential election, two of the people familiar with such conversations say.
Data centres - the water and power-hungry buildings that power AI models and tools - were a major point of contention for voters in the midterms, with dozens of Democrats using promises of slowing or stopping them as part of their election pitch.
While Trump still holds the power to veto any proposed federal legislation on AI safety, data centres, or even limits on social media for young people, that control has a clear expiration date. What then?
Several tech companies are starting to look at where beyond the US they can start data centre projects, say several people I spoke to.
Mexico has quickly become an option, one person told me.
A leader of a large Silicon Valley tech company told the BBC he thinks the industry has likely already lost the ability to grow unchecked. Maybe the reality of that will hit next year, or perhaps after the 2028 elections.
"I'm working on the assumption that there is going to be a major whip soon, from the public and politicians who say, let's regulate... all of this," the executive says.
Gaurab Bansal, who worked in the Obama White House and now leads the non-profit Responsible Innovation Labs, described Democrats after the midterms as "the dog that caught the car".
He expects action, either through legislation or congressional oversight, or perhaps both, particularly around AI. "This technology will touch our safety, our jobs, our national security."
But Democrats still need to figure out what to do with their victory. "That means more than just saying 'No'," Bansal says.
Retribution
Already, with Democrats coming to power, Musk is expected to be questioned in at least one public hearing led by lawmakers, but likely several, three people familiar with current conversations in Washington say.
Likely topics of focus would be his ties to the Trump administration, along with his leadership of the Department of Government Efficiency, which oversaw the slashing of government organisations.
Democrats are also expected to probe his involvement in the faltering functionality of his Starlink satellite system for the Ukrainian military, which complained of serious failures that made the country more vulnerable to Russian attacks.
Musk had denied deliberately throttling Ukraine's connection but subsequently said SpaceX had restricted Ukraine's Starlink because using it to power drone strikes violated the company's terms of service.
Palantir and its leader Alex Karp were also mentioned by insiders as almost certain targets next year for oversight committee hearings and potentially an investigation.
The company's software underpins the major systems used by Immigration and Customs Enforcement (ICE), the federal agency that led a major push after Trump's election to arrest more people who had immigrated to the US.
Company leaders and advisers are actively in "planning mode" for how Palantir should respond to lawmakers on factfinding missions who demand that Palantir executives appear before them, a person familiar with the company says.
Palantir also recently hired John Tester, a former Democratic Senator for 18 years, to advise it.
There is no doubting the political landscape has changed. As the political adviser to tech companies puts it: "Tech CEOs are going to be spending a lot of time in Washington next year."
Top image credit: Getty
BBC InDepth is the home on the website and app for the best analysis, with fresh perspectives that challenge assumptions and deep reporting on the biggest issues of the day. Emma Barnett and John Simpson bring their pick of the most thought-provoking deep reads and analysis, every Saturday. Sign up for the newsletter here
Get in touch
Are you personally affected by the issues raised in this story?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmlywz07290po?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-06T01:04:36+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/4d53/live/7eb12c50-f001-11f1-99b6-a35a62fa4264.jpg",
    readTime: 10,
  },
  {
    id: "do-you-need-a-back-up-bank-account-why-m-8b015d30",
    title: "Do you need a back-up bank account? Why millions of people already have one",
    titleJa: "Do you need a back-up bank account? Why millions of people already have one",
    summaryJa: "From putting money aside to making budgeting easier, there are plenty of reasons why people have more than one account.",
    bodyOriginal: `Do you need a back-up bank account? Why millions of people already have one
- Published
For many people, a bank account is somewhere their salary goes in and their bills come out. But for others, having more than one account is part of a carefully thought-out system for managing their money.
Whether it is keeping household finances separate from personal spending, putting money aside for future expenses or simply making budgeting easier, there are plenty of reasons people choose to have multiple accounts.
Almost half (49%) of UK adults aged 25 to 64 have more than one current account, according to research from Kroo Bank.
And the trend has taken on fresh relevance after AI minister Kanishka Narayan suggested everyone should think about opening a second account to protect themselves against potential cyber incidents or technology outages - although Downing Street later distanced itself from the comments.
Joe Wakelin, from Portsmouth, has four bank accounts and says that preparing for a cyber-attack has never crossed his mind, although it is "handy we already have those accounts in case there is one".
Instead, he does it to stop his finances getting "messy" while making sure "every pound has a purpose".
He and his wife each have a personal current account where their salaries are paid. They then transfer money into two joint accounts to cover household expenses.
One joint account is for fixed costs, such as their mortgage, bills and subscriptions, with money also set aside each month for annual payments. The second covers variable spending, including groceries, fuel and days out, with a monthly budget to keep them on track.
"I found it too messy having food, groceries and fuel mixed in with the stuff that's steady and consistent. I needed to separate them to understand it," says the 36-year-old, who works as a content creator.
The couple also have individual savings accounts, with easy-access pots for upcoming expenses such as gifts, holidays and car maintenance.
'Guilt-free money in your personal account'
Wakelin believes three to five bank accounts is the sweet spot, as any more can make moving money around feel like "a part-time job".
He adds that having separate personal accounts is important as it allows the couple to maintain a degree of financial independence while managing their shared expenses.
"We split stuff evenly, but you can also keep some guilt-free money in your personal account that you don't have to explain to the other person."
Amina Reece, a financial coach from London, started using multiple accounts while at university, when she had to take responsibility for paying her own rent and managing her money.
The 24-year-old has long thought it would be a good way to protect herself if her main account went down in an IT outage, but more recently "also because of a cyber-attack".
She has a dedicated account for income, another for bills and expenses, a separate everyday spending account, as well as savings and investment accounts.
As she is self-employed and her income varies each month, she distributes her money between pots according to her budget whenever she gets paid.
"I find it easier to manage my finances this way - the different bank accounts help me put my budget into practice and organise my spending," she says.
However, the system requires discipline. She's sometimes found herself having to move money between accounts at short notice to cover an unexpected cost, only to realise later that she hasn't left enough in her everyday spending account.
'Do what works for you'
Kara Gammell, a personal finance expert at MoneySuperMarket, says a second current account with a different bank can provide another way to access money if your main provider experiences an outage, "but simply opening one isn't enough".
"You'd need some money in it and a way to spend it, such as a debit card."
She adds that "the important thing is to think about what would work for you if you couldn't access your usual account, whether that's a second account, some emergency cash or another back-up".
Robert Medhurst, 25, who works in marketing, is less convinced by having lots of different accounts.
Unlike Wakelin and Reece who have several, he believes two is the perfect number.
"I don't see why you would need loads of accounts. I think you should keep it as simple as possible," he says.
"If you're constantly transferring money between them, it can get confusing and you can lose track of where your money is."
Robert has kept the same arrangement since university, when he opened a student account to take advantage of perks such as an interest-free overdraft and a free railcard.
But he found the account lacked the budgeting tools he wanted, so he opened a second account with an online bank, which allows him to create separate pots for different expenses.
"I have a £30 pot for my weekly food shop and another for nights out," he explains.
"It helps me track my spending and budget more effectively."
Robert likes having a traditional High Street bank alongside an online provider and adds that it's useful to be able to visit a branch if he needs to deposit cash or speak to someone in person, while the second account offers the digital features he finds useful for managing his money.
Related topics
- Published4 days ago
- Published7 July
- Published17 August`,
    bodyJa: `Do you need a back-up bank account? Why millions of people already have one
- Published
For many people, a bank account is somewhere their salary goes in and their bills come out. But for others, having more than one account is part of a carefully thought-out system for managing their money.
Whether it is keeping household finances separate from personal spending, putting money aside for future expenses or simply making budgeting easier, there are plenty of reasons people choose to have multiple accounts.
Almost half (49%) of UK adults aged 25 to 64 have more than one current account, according to research from Kroo Bank.
And the trend has taken on fresh relevance after AI minister Kanishka Narayan suggested everyone should think about opening a second account to protect themselves against potential cyber incidents or technology outages - although Downing Street later distanced itself from the comments.
Joe Wakelin, from Portsmouth, has four bank accounts and says that preparing for a cyber-attack has never crossed his mind, although it is "handy we already have those accounts in case there is one".
Instead, he does it to stop his finances getting "messy" while making sure "every pound has a purpose".
He and his wife each have a personal current account where their salaries are paid. They then transfer money into two joint accounts to cover household expenses.
One joint account is for fixed costs, such as their mortgage, bills and subscriptions, with money also set aside each month for annual payments. The second covers variable spending, including groceries, fuel and days out, with a monthly budget to keep them on track.
"I found it too messy having food, groceries and fuel mixed in with the stuff that's steady and consistent. I needed to separate them to understand it," says the 36-year-old, who works as a content creator.
The couple also have individual savings accounts, with easy-access pots for upcoming expenses such as gifts, holidays and car maintenance.
'Guilt-free money in your personal account'
Wakelin believes three to five bank accounts is the sweet spot, as any more can make moving money around feel like "a part-time job".
He adds that having separate personal accounts is important as it allows the couple to maintain a degree of financial independence while managing their shared expenses.
"We split stuff evenly, but you can also keep some guilt-free money in your personal account that you don't have to explain to the other person."
Amina Reece, a financial coach from London, started using multiple accounts while at university, when she had to take responsibility for paying her own rent and managing her money.
The 24-year-old has long thought it would be a good way to protect herself if her main account went down in an IT outage, but more recently "also because of a cyber-attack".
She has a dedicated account for income, another for bills and expenses, a separate everyday spending account, as well as savings and investment accounts.
As she is self-employed and her income varies each month, she distributes her money between pots according to her budget whenever she gets paid.
"I find it easier to manage my finances this way - the different bank accounts help me put my budget into practice and organise my spending," she says.
However, the system requires discipline. She's sometimes found herself having to move money between accounts at short notice to cover an unexpected cost, only to realise later that she hasn't left enough in her everyday spending account.
'Do what works for you'
Kara Gammell, a personal finance expert at MoneySuperMarket, says a second current account with a different bank can provide another way to access money if your main provider experiences an outage, "but simply opening one isn't enough".
"You'd need some money in it and a way to spend it, such as a debit card."
She adds that "the important thing is to think about what would work for you if you couldn't access your usual account, whether that's a second account, some emergency cash or another back-up".
Robert Medhurst, 25, who works in marketing, is less convinced by having lots of different accounts.
Unlike Wakelin and Reece who have several, he believes two is the perfect number.
"I don't see why you would need loads of accounts. I think you should keep it as simple as possible," he says.
"If you're constantly transferring money between them, it can get confusing and you can lose track of where your money is."
Robert has kept the same arrangement since university, when he opened a student account to take advantage of perks such as an interest-free overdraft and a free railcard.
But he found the account lacked the budgeting tools he wanted, so he opened a second account with an online bank, which allows him to create separate pots for different expenses.
"I have a £30 pot for my weekly food shop and another for nights out," he explains.
"It helps me track my spending and budget more effectively."
Robert likes having a traditional High Street bank alongside an online provider and adds that it's useful to be able to visit a branch if he needs to deposit cash or speak to someone in person, while the second account offers the digital features he finds useful for managing his money.
Related topics
- Published4 days ago
- Published7 July
- Published17 August`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6174zezjlvzo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-06T00:57:49+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/23c0/live/a4fd8d00-efe7-11f1-a094-5fdc692f3e33.jpg",
    readTime: 10,
  },
  {
    id: "us-military-executes-fort-hood-attacker-fcf082ca",
    title: "US military executes Fort Hood attacker by firing squad",
    titleJa: "US military executes Fort Hood attacker by firing squad",
    summaryJa: "The execution, the first carried out by the US military since 1961, had been the subject of a years-long legal battle.",
    bodyOriginal: `US military executes Fort Hood attacker by firing squad
- Published
A US military firing squad has executed Nidal Hasan, who shot dead 13 unarmed US military personnel at the Fort Hood army base in Texas in 2009.
Hasan, a former army psychiatrist who also injured more than 30 others in the attack, is the first person to be executed by the US military since 1961.
His execution had been the subject of a years-long legal battle which nearly reached the Supreme Court this week, where his lawyers unsuccessfully appealed for it to be postponed.
The Trump administration said earlier this year that it would livestream the execution, but President Donald Trump cancelled the plan following widespread criticism.
Hasan, 56, was pronounced dead at 13:17 local time (19:17 GMT) on Saturday, according to an Army news release.
"The firing squad consisted of 14 Soldiers – four live firing squad members, nine blank firing squad members, and one officer in charge – and included one female," the Army said.
It added that all the troops had volunteered and are members of the US Army Corrections Brigade.
According to military policy, Hasan was placed "into a seated execution chair" - he had been paralysed from the chest down after being shot during his attack - and charges against him were read for one final time before a hood was placed over his head.
Trump called the execution "an act of justice" in a post on his Truth Social platform on Saturday.
"So much grief and pain, so many families ripped apart by this terrorist's monstrous actions," he wrote.
Acting Secretary of the Army Adam Telle praised the troops who took part in the execution, posting on X: "Our Soldiers carried out this mission with professionalism and discipline."
The execution was witnessed by 55 victims and family members, according to the statement, as well as military personnel and two journalists.
Joy Clark witnessed Hasan's death, and told BBC News that the execution was "efficient".
The former Army staff sergeant was shot in the arm by Hasan, and has undergone 15 surgeries in the 17 years since. She travelled from Iowa to witness the event.
"One of the reasons that I wanted to come down was to regain my own personal power and autonomy over this situation," Clark told BBC News, adding that she now feels a sense of "closure".
"I feel that the execution was carried out with due dignity... There should never be callousness towards taking human life, regardless of the reason," she said.
"And at the end of the day, he is a human being, and he was called to account for his actions," Clark added.
"He never took responsibility for it, but he doesn't get to live rent-free in my head. He does not get that power."
Only two members of the media were permitted to witness his death. The journalists, reporters for Reuters and Fox News, were chosen by Secretary of Defence Pete Hegseth.
In a briefing afterwards, the reporters said the execution took place at an outdoor area near a warehouse and that they were kept at a distance, unable to clearly see Hasan.
He was wearing a burgundy outfit, one of the reporters said, and from their limited viewpoint they were unable to see any of the other witnesses and never saw any cameras present.
Hasan was strapped down, and both journalists said he made no sounds and didn't speak during the brief process.
Several survivors also spoke to describe the attack and the emotion they felt witnessing Hasan's death. Family members of the murder victims also spoke to reporters.
Ahead of the execution, few details were released, including where on the base the execution would take place.
A heavy security presence was seen at the sprawling Texas base, including drones flying overhead.
The execution, the first by firing squad in the US military since 1945, was approved by Trump in October.
Once a common form of execution, especially in the military, death by firing squad is a rare occurrence in the US. It is legal in only five states - Idaho, Mississippi, Oklahoma, South Carolina and Utah.
Hasan, a former US army psychiatrist, admitted to the mass shooting at the Texas base but has repeatedly fought against his death sentence.
In 2013 he was convicted on 45 counts of murder and attempted murder. He has never shown any remorse for the rampage, which began with him shouting "Allahu akbar" - Arabic for "God is great".
After exhausting his appeals in military courts, he appealed the execution in federal court in November, arguing that the US troops were legitimate targets and that members of the Trump administration engaged in "unlawful command influence" over his case.
Hasan said during his court-martial in 2013 that he believed he was protecting Muslims and the Taliban in Afghanistan from the US military.
On Wednesday, the appeals court said the argument that Hasan was allegedly defending Taliban fighters was "patently frivolous".
The court also said public remarks by Trump and Hegseth fell short of showing that either had improperly influenced the arrangements for his execution.
On Saturday, minutes before the execution, the Supreme Court rejected his final request for a stay, clearing the way for the sentence to be carried out.
Hasan's lawyer condemned the execution, saying that the court's rejection had "eviscerated the rule of law".
"Mr Hasan's execution was not livestreamed, but it was still a barbaric and politicized spectacle," said lawyer John G Baker.
Correction: An earlier version of this story incorrectly said those shot in the attack were all soldiers. Hasan fatally shot 13 unarmed US military personnel and injured 32 others.`,
    bodyJa: `US military executes Fort Hood attacker by firing squad
- Published
A US military firing squad has executed Nidal Hasan, who shot dead 13 unarmed US military personnel at the Fort Hood army base in Texas in 2009.
Hasan, a former army psychiatrist who also injured more than 30 others in the attack, is the first person to be executed by the US military since 1961.
His execution had been the subject of a years-long legal battle which nearly reached the Supreme Court this week, where his lawyers unsuccessfully appealed for it to be postponed.
The Trump administration said earlier this year that it would livestream the execution, but President Donald Trump cancelled the plan following widespread criticism.
Hasan, 56, was pronounced dead at 13:17 local time (19:17 GMT) on Saturday, according to an Army news release.
"The firing squad consisted of 14 Soldiers – four live firing squad members, nine blank firing squad members, and one officer in charge – and included one female," the Army said.
It added that all the troops had volunteered and are members of the US Army Corrections Brigade.
According to military policy, Hasan was placed "into a seated execution chair" - he had been paralysed from the chest down after being shot during his attack - and charges against him were read for one final time before a hood was placed over his head.
Trump called the execution "an act of justice" in a post on his Truth Social platform on Saturday.
"So much grief and pain, so many families ripped apart by this terrorist's monstrous actions," he wrote.
Acting Secretary of the Army Adam Telle praised the troops who took part in the execution, posting on X: "Our Soldiers carried out this mission with professionalism and discipline."
The execution was witnessed by 55 victims and family members, according to the statement, as well as military personnel and two journalists.
Joy Clark witnessed Hasan's death, and told BBC News that the execution was "efficient".
The former Army staff sergeant was shot in the arm by Hasan, and has undergone 15 surgeries in the 17 years since. She travelled from Iowa to witness the event.
"One of the reasons that I wanted to come down was to regain my own personal power and autonomy over this situation," Clark told BBC News, adding that she now feels a sense of "closure".
"I feel that the execution was carried out with due dignity... There should never be callousness towards taking human life, regardless of the reason," she said.
"And at the end of the day, he is a human being, and he was called to account for his actions," Clark added.
"He never took responsibility for it, but he doesn't get to live rent-free in my head. He does not get that power."
Only two members of the media were permitted to witness his death. The journalists, reporters for Reuters and Fox News, were chosen by Secretary of Defence Pete Hegseth.
In a briefing afterwards, the reporters said the execution took place at an outdoor area near a warehouse and that they were kept at a distance, unable to clearly see Hasan.
He was wearing a burgundy outfit, one of the reporters said, and from their limited viewpoint they were unable to see any of the other witnesses and never saw any cameras present.
Hasan was strapped down, and both journalists said he made no sounds and didn't speak during the brief process.
Several survivors also spoke to describe the attack and the emotion they felt witnessing Hasan's death. Family members of the murder victims also spoke to reporters.
Ahead of the execution, few details were released, including where on the base the execution would take place.
A heavy security presence was seen at the sprawling Texas base, including drones flying overhead.
The execution, the first by firing squad in the US military since 1945, was approved by Trump in October.
Once a common form of execution, especially in the military, death by firing squad is a rare occurrence in the US. It is legal in only five states - Idaho, Mississippi, Oklahoma, South Carolina and Utah.
Hasan, a former US army psychiatrist, admitted to the mass shooting at the Texas base but has repeatedly fought against his death sentence.
In 2013 he was convicted on 45 counts of murder and attempted murder. He has never shown any remorse for the rampage, which began with him shouting "Allahu akbar" - Arabic for "God is great".
After exhausting his appeals in military courts, he appealed the execution in federal court in November, arguing that the US troops were legitimate targets and that members of the Trump administration engaged in "unlawful command influence" over his case.
Hasan said during his court-martial in 2013 that he believed he was protecting Muslims and the Taliban in Afghanistan from the US military.
On Wednesday, the appeals court said the argument that Hasan was allegedly defending Taliban fighters was "patently frivolous".
The court also said public remarks by Trump and Hegseth fell short of showing that either had improperly influenced the arrangements for his execution.
On Saturday, minutes before the execution, the Supreme Court rejected his final request for a stay, clearing the way for the sentence to be carried out.
Hasan's lawyer condemned the execution, saying that the court's rejection had "eviscerated the rule of law".
"Mr Hasan's execution was not livestreamed, but it was still a barbaric and politicized spectacle," said lawyer John G Baker.
Correction: An earlier version of this story incorrectly said those shot in the attack were all soldiers. Hasan fatally shot 13 unarmed US military personnel and injured 32 others.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cv8e0507432jo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T21:48:29+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/02a6/live/12b78e20-f008-11f1-8975-399a36592ce4.jpg",
    readTime: 10,
  },
  {
    id: "luigi-mangione-s-lawyers-ask-for-25-year-ee9c9750",
    title: "Luigi Mangione's lawyers ask for 25-year maximum prison sentence",
    titleJa: "Luigi Mangione's lawyers ask for 25-year maximum prison sentence",
    summaryJa: "Luigi Mangione, 28, pleaded guilty in August to federal charges for the 2024 murder of UnitedHealthcare CEO Brian Thompson.",
    bodyOriginal: `Luigi Mangione's lawyers ask for 25-year maximum prison sentence
- Published
Luigi Mangione's lawyers have asked a federal judge to sentence him to no more than 25 years in prison for the 2024 murder of UnitedHealthcare CEO Brian Thompson.
In a filing submitted on Saturday, his lawyers argue that although the killing was "deliberate and premeditated", it "does not reflect a cruel and violent young man who can never change, or who deserves to spend the rest of his life in prison".
The document details Mangione's life history, including his struggles with chronic pain and mental illness, and contains letters from his loved ones.
The 28-year-old, who also faces separate state murder charges, pleaded guilty in August to two federal charges of stalking resulting in death.
In the 81-page document, Mangione's lawyers argue that he became obsessed with the healthcare system after suffering excruciating back pain and severe depression.
They write that he experienced "debilitating 'brain fog', poor cognitive function, memory problems and other unexplained symptoms" in the years leading up to his attack on Thompson, whom Mangione gunned down in Midtown Manhattan as the CEO walked into a conference.
His lawyers ask US District Judge Margaret Garnett to consider Mangione's overall good character and his remorse when she hands down his sentence.
He faces a maximum sentence of life in prison without parole, which US Attorney Jamie McDonald has said the government will seek. The death penalty was initially on the table for Mangione, but a federal judge in January dismissed the charge carrying that sentence.
His sentencing hearing is scheduled for 18 December.
Mangione's friends and family attest to his character in more than four dozen letters to the judge included in the filing.
In one letter, his mother, Kathleen, urges the judge to "consider that there is still a viable person inside Luigi capable of making a positive impact in society".
Mangione's father Louis writes that his son's "fall into a dark tunnel of isolation, pain, depression and loss seems to have supercharged his unstable mental condition in the wrong direction".
"We know there is not now, or has ever been, any malice in Luigi's heart," he continues, adding that he prays daily for both Luigi and Thompson's family.
The filing also contains a letter from Mangione apologising to Thompson's family and criticising supporters who have praised the murder.
"I am certainly not a hero," Mangione writes. "Any admiration people have directed towards me is both unwarranted and misplaced."
After Mangione pleaded guilty in August, the Thompson family issued a statement saying that they "are grateful that the federal justice system has held the person responsible for this heinous act accountable".
"Now we look to the court to ensure that sentencing reflects the severity of this crime."
Related topics
- Published11 August
- Published10 December 2024`,
    bodyJa: `Luigi Mangione's lawyers ask for 25-year maximum prison sentence
- Published
Luigi Mangione's lawyers have asked a federal judge to sentence him to no more than 25 years in prison for the 2024 murder of UnitedHealthcare CEO Brian Thompson.
In a filing submitted on Saturday, his lawyers argue that although the killing was "deliberate and premeditated", it "does not reflect a cruel and violent young man who can never change, or who deserves to spend the rest of his life in prison".
The document details Mangione's life history, including his struggles with chronic pain and mental illness, and contains letters from his loved ones.
The 28-year-old, who also faces separate state murder charges, pleaded guilty in August to two federal charges of stalking resulting in death.
In the 81-page document, Mangione's lawyers argue that he became obsessed with the healthcare system after suffering excruciating back pain and severe depression.
They write that he experienced "debilitating 'brain fog', poor cognitive function, memory problems and other unexplained symptoms" in the years leading up to his attack on Thompson, whom Mangione gunned down in Midtown Manhattan as the CEO walked into a conference.
His lawyers ask US District Judge Margaret Garnett to consider Mangione's overall good character and his remorse when she hands down his sentence.
He faces a maximum sentence of life in prison without parole, which US Attorney Jamie McDonald has said the government will seek. The death penalty was initially on the table for Mangione, but a federal judge in January dismissed the charge carrying that sentence.
His sentencing hearing is scheduled for 18 December.
Mangione's friends and family attest to his character in more than four dozen letters to the judge included in the filing.
In one letter, his mother, Kathleen, urges the judge to "consider that there is still a viable person inside Luigi capable of making a positive impact in society".
Mangione's father Louis writes that his son's "fall into a dark tunnel of isolation, pain, depression and loss seems to have supercharged his unstable mental condition in the wrong direction".
"We know there is not now, or has ever been, any malice in Luigi's heart," he continues, adding that he prays daily for both Luigi and Thompson's family.
The filing also contains a letter from Mangione apologising to Thompson's family and criticising supporters who have praised the murder.
"I am certainly not a hero," Mangione writes. "Any admiration people have directed towards me is both unwarranted and misplaced."
After Mangione pleaded guilty in August, the Thompson family issued a statement saying that they "are grateful that the federal justice system has held the person responsible for this heinous act accountable".
"Now we look to the court to ensure that sentencing reflects the severity of this crime."
Related topics
- Published11 August
- Published10 December 2024`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crgj3zn13qy1o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T20:46:13+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/16da/live/a6fc9070-f0db-11f1-9e7a-2f3e6e7f1688.jpg",
    readTime: 7,
  },
  {
    id: "former-army-maj-nidal-hasan-executed-by-e0ca555a",
    title: "Former Army Maj. Nidal Hasan executed by firing squad at Fort Hood, where he killed 13 people",
    titleJa: "Former Army Maj. Nidal Hasan executed by firing squad at Fort Hood, where he killed 13 people",
    summaryJa: "The U.S. Army executed Nidal Hasan by firing squad at 2 p.m. EST on Saturday at Fort Hood, Texas. The Supreme Court denied his bid to delay the execution.",
    bodyOriginal: `The U.S. Army executed Fort Hood, Texas, gunman Nidal Hasan, a former Army psychiatrist, on Saturday in the U.S. military's first execution by firing squad since 1945.
The U.S. Army Corrections Brigade executed Hasan, 56, of Arlington County, Virginia, in accordance with the Uniform Code of Military Justice and Army regulations, it said in a statement.
The former Army major killed 13 people and wounded more than 30 at Fort Hood in 2009. A military court sentenced him to death in 2013. Hasan said at his court-martial that he carried out the attack to stop U.S. troops from killing Muslims in Afghanistan.
The Supreme Court denied a request from Hasan's lawyers to halt his execution on Friday, Dec. 4.
On Saturday, Defense Secretary Pete Hegseth wrote in a post on X: "Fort Hood. 2pm. Firing Squad. Dead Islamist. Justice."
Hasan uses a wheelchair after police shot and paralyzed him during the 2009 Fort Hood attack. He had been in solitary confinement at Fort Leavenworth, Kansas.
Hegseth had originally proposed livestreaming Hasan's execution, but President Donald Trump scrapped the plan amid a bipartisan backlash.
This story is developing. Please refresh for updates.`,
    bodyJa: `The U.S. Army executed Fort Hood, Texas, gunman Nidal Hasan, a former Army psychiatrist, on Saturday in the U.S. military's first execution by firing squad since 1945.
The U.S. Army Corrections Brigade executed Hasan, 56, of Arlington County, Virginia, in accordance with the Uniform Code of Military Justice and Army regulations, it said in a statement.
The former Army major killed 13 people and wounded more than 30 at Fort Hood in 2009. A military court sentenced him to death in 2013. Hasan said at his court-martial that he carried out the attack to stop U.S. troops from killing Muslims in Afghanistan.
The Supreme Court denied a request from Hasan's lawyers to halt his execution on Friday, Dec. 4.
On Saturday, Defense Secretary Pete Hegseth wrote in a post on X: "Fort Hood. 2pm. Firing Squad. Dead Islamist. Justice."
Hasan uses a wheelchair after police shot and paralyzed him during the 2009 Fort Hood attack. He had been in solitary confinement at Fort Leavenworth, Kansas.
Hegseth had originally proposed livestreaming Hasan's execution, but President Donald Trump scrapped the plan amid a bipartisan backlash.
This story is developing. Please refresh for updates.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/05/nidal-hasan-executed-firing-squad-fort-hood.html",
    publishedAt: "2026-12-05T19:53:50+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 3,
  },
  {
    id: "my-husband-covers-his-dad-s-housing-cost-e6c1fc57",
    title: "My husband covers his dad’s housing costs while his sister lives there rent-free. Can we evict her when their father dies?",
    titleJa: "My husband covers his dad’s housing costs while his sister lives there rent-free. Can we evict her when their father dies?",
    summaryJa: "“His sister, 50, still lives at home and has never paid for rent, utilities or groceries.”",
    bodyOriginal: `“His sister, 50, still lives at home and has never paid for rent, utilities or groceries.”`,
    bodyJa: `“His sister, 50, still lives at home and has never paid for rent, utilities or groceries.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/my-husband-60-maintains-his-dads-house-his-sister-lives-there-for-free-can-we-evict-her-when-their-father-dies-e8c33053?mod=mw_rss_topstories",
    publishedAt: "2026-12-05T19:00:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-59772288",
    readTime: 2,
  },
  {
    id: "trump-just-signed-a-law-to-speed-up-ener-10275485",
    title: "Trump just signed a law to speed up energy projects. What it means for consumers and businesses",
    titleJa: "Trump just signed a law to speed up energy projects. What it means for consumers and businesses",
    summaryJa: "A new measure signed into law by President Donald Trump could speed up the federal permitting timeline. These groups are likely to benefit from it.",
    bodyOriginal: `This past March, Rio Tinto received final environmental approval for its Resolution Copper mine in Arizona – 13 years after submitting the documents. The SunZia transmission line took three years to build, but nearly two decades to permit. The Mountain Valley Pipeline was supposed to enter service in late 2018, but was delayed until June 2024. The cost for the natural gas pipeline rose from $3.5 billion to $9.6 billion along the way.
These are just three examples of projects that have been delayed — and in some cases canceled — because of what many in the energy industry say was a permitting landscape with too much red tape, uncertain timelines and ballooning expenses. While there's fierce debate about what the future of the U.S. energy complex should look like, many agree that permitting reform was needed.
The Bipartisan American Affordability and Jobs Act, known as BAAJA, is the most extensive overhaul of federal permitting laws in decades, and follows years of Congress trying to get permitting legislation across the finish line. The law, which President Donald Trump signed Thursday, aims to speed up the federal permitting timeline by overhauling the environmental review process. The measure also sharply curbs Washington's ability to revoke issued permits, narrows the scope for some environmental reviews and shortens the window in which parties can sue to block projects. At its heart, it's about building faster and ensuring federal approvals remain in place once construction starts.
The law has its critics, including environmental groups that say it will increase pollution and lock in fossil fuel projects. The Sierra Club called it "deeply flawed" and said Congress rushed it through. The National Congress of American Indians said it will diminish Tribal participation and threaten sacred sites.
To others, it's an "all of the above" approach to energy and infrastructure projects. It comes at a pivotal time for the U.S. energy grid. Power demand is surging, driven by artificial intelligence, reshoring, and electrification. Grid infrastructure across the U.S. is also aging and needs replacement. About 70% of transmission lines are at least 25 years old, according to the American Society of Civil Engineers, which found weather-related outages doubled over the last decade.
Building a 'modern energy economy'
"BAAJA in many ways is the most transformative piece of pro-energy legislation that we've seen in a generation, and it is poised to unleash investment across the entire value chain to meet the demands of the future," said Dustin Meyer, senior vice president at the American Petroleum Institute.
The American Clean Power Association said red tape has held back the clean energy industry. "Under the current rules, both parties can block, but neither party can build. History will remember this vote as the bipartisan moment America stopped talking about building a modern energy economy and started doing it," the industry group said.
The AI arms race is now viewed as a matter of national security, and a reliable electric grid is the backbone of the data center build-out, as is access to critical minerals. The U.S. is home to copper, rare earths, uranium and other metals, but still relies on foreign sources for supply partly because it's so hard to get a new project off the ground. S&P Global found it takes an average of 29 years for a mine to go from discovery to production in the U.S. — the second-longest lead time in the world behind Zambia.
Mines would benefit from the judicial-review reforms under BAAJA, as well as some targeted provisions, although the Center on Global Energy Policy at Columbia University said faster permitting does not guarantee mines will be developed because of other factors, including volatile metal prices.
Cost impacts for consumers and developers
Advocates of the law also say it will lower costs for Americans. The White House said in October BAAJA would reduce electricity bills by $178 to $251 annually for the average household. Rhodium Group says the savings won't be as large and will take longer to show — reducing electricity bills by $50 to $78 annually by 2040.
The more immediate cost savings will likely be for project developers, where delays compound cost overruns. William Blair estimates that $7 billion of the $21 billion cost overrun for Southern Company's Vogtle nuclear reactor Units 3 and 4 and a material component of the seven-year delay were due to regulatory issues, while the Mountain Valley Pipeline's roughly $6 billion overrun was tied to federal permits repeatedly being revoked. The National Association of Manufacturers estimates that permitting delays cost manufacturers at least $7.9 billion annually, plus another $4.1 billion for interconnection delays, grid congestion and pipeline constraints, among other things.
"Net/net these rules cut permitting delays, raise project visibility and ease the project financing process," analysts at Bernstein wrote in a Dec. 2 note, saying $170 billion worth of grid-scale projects in the pipeline could now be built over the next decade.
A smoother permitting process for power lines
Transmission could be the biggest beneficiary of the measure. These high-voltage power lines can be hard to permit as they pass through many counties and cross state lines. BAAJA gives the Federal Energy Regulatory Commission some authority if states fail to make decisions.
Transmission is a key part of renewables proliferation, since wind and solar power are often produced in rural areas and must be carried to more densely populated urban areas where the power is consumed.
Mike Brinich, director at ITC Holdings, said he's optimistic about what BAAJA will mean for transmission projects across the country. The company owns and operates high-voltage power lines, including the 102-mile Cardinal Hickory Creek transmission line that connects Iowa and Wisconsin. The project was approved in 2011, but took 13 years to put into service. Along the way, it faced five lawsuits, four injunctions, and multiple appeals. The company built 101 miles, but had to wait a full year to complete the last mile and put it into service. Brinich said it wasn't a construction issue, but rather a permitting one. While it's hard to say exactly how much of a difference BAAJA would have made, Brinich said the project would certainly have benefited from some of the reforms now in place.
The new law could speed up the company's more than 450 miles of planned transmission lines across Michigan, including the 255-mile Copperton Project, which is currently in the public engagement phase. Other projects that could get a lift include Silver Rock Transmission, a proposed 330-mile transmission line from Utah to Nevada. Pattern Energy, which took over SunZia and got it over the finish line, is behind the proposed project. It's part of the FAST-41 program — the federal fast-track process created in 2015 — but BAAJA means it could move through the regulatory process even faster.
ITC's Brinich said new transmission lines will help lower costs by moving power to where it's needed. "We always say people don't pay for transmission as much as they pay for the absence of it," he said.
American Clean Power estimates that more than 100 gigawatts of clean energy projects are stalled by permitting and regulatory barriers, while more than 50 gigawatts of projects would immediately benefit from a more predictable permitting environment.
Mixed results for data centers
For data centers, the new law's impacts are mixed. Faster permitting could speed up the rate at which new generation is added to the grid, helping hyperscalers connect quickly. Some have turned to behind-the-meter generation, but that's not an option everywhere, and connecting to the regional grid ensures a steady flow of power. BAAJA also requires data centers to pay the full cost of infrastructure built to serve them.
Grid Strategies estimates that data centers could ultimately pay $55 billion in transmission costs, $35 billion of which is a direct result of BAAJA's ratepayer protection provisions.
Still, Wood Mackenzie argues higher costs to connect to the grid are more than worth it for large tech companies. The firm estimates "a one-year delay for a 100 MW facility could cost a developer billions of dollars in lost revenue. Accordingly, incremental costs from BAAJA are expected to be manageable among data center developers."
BAAJA won't speed the rate at which data centers are built, since local and state agencies play a role in zoning and air permits. "Most data centers never faced significant federal permitting bottlenecks; their benefit is indirect, through faster delivery of the generation and wires they need," Evercore ISI said in a Dec. 2 note to clients.
Overall, the impacts of BAAJA won't be felt immediately, since agencies will need time to implement the new law. The first test will come in early March when FERC submits its proposed new pricing rule for data-center transmission.`,
    bodyJa: `This past March, Rio Tinto received final environmental approval for its Resolution Copper mine in Arizona – 13 years after submitting the documents. The SunZia transmission line took three years to build, but nearly two decades to permit. The Mountain Valley Pipeline was supposed to enter service in late 2018, but was delayed until June 2024. The cost for the natural gas pipeline rose from $3.5 billion to $9.6 billion along the way.
These are just three examples of projects that have been delayed — and in some cases canceled — because of what many in the energy industry say was a permitting landscape with too much red tape, uncertain timelines and ballooning expenses. While there's fierce debate about what the future of the U.S. energy complex should look like, many agree that permitting reform was needed.
The Bipartisan American Affordability and Jobs Act, known as BAAJA, is the most extensive overhaul of federal permitting laws in decades, and follows years of Congress trying to get permitting legislation across the finish line. The law, which President Donald Trump signed Thursday, aims to speed up the federal permitting timeline by overhauling the environmental review process. The measure also sharply curbs Washington's ability to revoke issued permits, narrows the scope for some environmental reviews and shortens the window in which parties can sue to block projects. At its heart, it's about building faster and ensuring federal approvals remain in place once construction starts.
The law has its critics, including environmental groups that say it will increase pollution and lock in fossil fuel projects. The Sierra Club called it "deeply flawed" and said Congress rushed it through. The National Congress of American Indians said it will diminish Tribal participation and threaten sacred sites.
To others, it's an "all of the above" approach to energy and infrastructure projects. It comes at a pivotal time for the U.S. energy grid. Power demand is surging, driven by artificial intelligence, reshoring, and electrification. Grid infrastructure across the U.S. is also aging and needs replacement. About 70% of transmission lines are at least 25 years old, according to the American Society of Civil Engineers, which found weather-related outages doubled over the last decade.
Building a 'modern energy economy'
"BAAJA in many ways is the most transformative piece of pro-energy legislation that we've seen in a generation, and it is poised to unleash investment across the entire value chain to meet the demands of the future," said Dustin Meyer, senior vice president at the American Petroleum Institute.
The American Clean Power Association said red tape has held back the clean energy industry. "Under the current rules, both parties can block, but neither party can build. History will remember this vote as the bipartisan moment America stopped talking about building a modern energy economy and started doing it," the industry group said.
The AI arms race is now viewed as a matter of national security, and a reliable electric grid is the backbone of the data center build-out, as is access to critical minerals. The U.S. is home to copper, rare earths, uranium and other metals, but still relies on foreign sources for supply partly because it's so hard to get a new project off the ground. S&P Global found it takes an average of 29 years for a mine to go from discovery to production in the U.S. — the second-longest lead time in the world behind Zambia.
Mines would benefit from the judicial-review reforms under BAAJA, as well as some targeted provisions, although the Center on Global Energy Policy at Columbia University said faster permitting does not guarantee mines will be developed because of other factors, including volatile metal prices.
Cost impacts for consumers and developers
Advocates of the law also say it will lower costs for Americans. The White House said in October BAAJA would reduce electricity bills by $178 to $251 annually for the average household. Rhodium Group says the savings won't be as large and will take longer to show — reducing electricity bills by $50 to $78 annually by 2040.
The more immediate cost savings will likely be for project developers, where delays compound cost overruns. William Blair estimates that $7 billion of the $21 billion cost overrun for Southern Company's Vogtle nuclear reactor Units 3 and 4 and a material component of the seven-year delay were due to regulatory issues, while the Mountain Valley Pipeline's roughly $6 billion overrun was tied to federal permits repeatedly being revoked. The National Association of Manufacturers estimates that permitting delays cost manufacturers at least $7.9 billion annually, plus another $4.1 billion for interconnection delays, grid congestion and pipeline constraints, among other things.
"Net/net these rules cut permitting delays, raise project visibility and ease the project financing process," analysts at Bernstein wrote in a Dec. 2 note, saying $170 billion worth of grid-scale projects in the pipeline could now be built over the next decade.
A smoother permitting process for power lines
Transmission could be the biggest beneficiary of the measure. These high-voltage power lines can be hard to permit as they pass through many counties and cross state lines. BAAJA gives the Federal Energy Regulatory Commission some authority if states fail to make decisions.
Transmission is a key part of renewables proliferation, since wind and solar power are often produced in rural areas and must be carried to more densely populated urban areas where the power is consumed.
Mike Brinich, director at ITC Holdings, said he's optimistic about what BAAJA will mean for transmission projects across the country. The company owns and operates high-voltage power lines, including the 102-mile Cardinal Hickory Creek transmission line that connects Iowa and Wisconsin. The project was approved in 2011, but took 13 years to put into service. Along the way, it faced five lawsuits, four injunctions, and multiple appeals. The company built 101 miles, but had to wait a full year to complete the last mile and put it into service. Brinich said it wasn't a construction issue, but rather a permitting one. While it's hard to say exactly how much of a difference BAAJA would have made, Brinich said the project would certainly have benefited from some of the reforms now in place.
The new law could speed up the company's more than 450 miles of planned transmission lines across Michigan, including the 255-mile Copperton Project, which is currently in the public engagement phase. Other projects that could get a lift include Silver Rock Transmission, a proposed 330-mile transmission line from Utah to Nevada. Pattern Energy, which took over SunZia and got it over the finish line, is behind the proposed project. It's part of the FAST-41 program — the federal fast-track process created in 2015 — but BAAJA means it could move through the regulatory process even faster.
ITC's Brinich said new transmission lines will help lower costs by moving power to where it's needed. "We always say people don't pay for transmission as much as they pay for the absence of it," he said.
American Clean Power estimates that more than 100 gigawatts of clean energy projects are stalled by permitting and regulatory barriers, while more than 50 gigawatts of projects would immediately benefit from a more predictable permitting environment.
Mixed results for data centers
For data centers, the new law's impacts are mixed. Faster permitting could speed up the rate at which new generation is added to the grid, helping hyperscalers connect quickly. Some have turned to behind-the-meter generation, but that's not an option everywhere, and connecting to the regional grid ensures a steady flow of power. BAAJA also requires data centers to pay the full cost of infrastructure built to serve them.
Grid Strategies estimates that data centers could ultimately pay $55 billion in transmission costs, $35 billion of which is a direct result of BAAJA's ratepayer protection provisions.
Still, Wood Mackenzie argues higher costs to connect to the grid are more than worth it for large tech companies. The firm estimates "a one-year delay for a 100 MW facility could cost a developer billions of dollars in lost revenue. Accordingly, incremental costs from BAAJA are expected to be manageable among data center developers."
BAAJA won't speed the rate at which data centers are built, since local and state agencies play a role in zoning and air permits. "Most data centers never faced significant federal permitting bottlenecks; their benefit is indirect, through faster delivery of the generation and wires they need," Evercore ISI said in a Dec. 2 note to clients.
Overall, the impacts of BAAJA won't be felt immediately, since agencies will need time to implement the new law. The first test will come in early March when FERC submits its proposed new pricing rule for data-center transmission.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/05/baaja-permitting-law-energy-data-centers.html",
    publishedAt: "2026-12-05T16:58:33+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "my-wife-and-i-have-4-million-in-a-tradit-19bd1d8d",
    title: "My wife and I have $4 million in a traditional 401(k) after 50 years of marriage. How do we avoid a huge tax bill?",
    titleJa: "My wife and I have $4 million in a traditional 401(k) after 50 years of marriage. How do we avoid a huge tax bill?",
    summaryJa: "“Between my pension and Social Security, we have an income of about $7,600 a month.”",
    bodyOriginal: `“Between my pension and Social Security, we have an income of about $7,600 a month.”`,
    bodyJa: `“Between my pension and Social Security, we have an income of about $7,600 a month.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/we-have-4-million-in-a-traditional-401-k-after-50-years-of-marriage-do-we-face-astronomical-taxes-013b38b6?mod=mw_rss_topstories",
    publishedAt: "2026-12-05T16:16:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-35031093",
    readTime: 2,
  },
  {
    id: "bitcoin-trades-below-41-000-cut-in-half-8d694009",
    title: "Bitcoin trades below $41,000, cut in half in one month from AI encryption fears",
    titleJa: "Bitcoin trades below $41,000, cut in half in one month from AI encryption fears",
    summaryJa: "Bitcoin appears to be facing an existential crisis from the threat of artificial intelligence cracking its encryption and it's not letting up over the weekend.",
    bodyOriginal: `Bitcoin appears to be facing an existential crisis from the threat of artificial intelligence cracking its encryption — and it's not letting up over the weekend.
Bitcoin fell as low as 40,906.74 at one point early Saturday before recovering slightly, per Coin Metrics. It was last trading at $42,886.86.
Saturday's low is a level not seen since January 2024 and represents a decline of about 50% from a month ago on Nov. 4.
The sell-off intensified this week after the U.S. National Security Agency warned businesses to upgrade their encryption because AI frontier models have "demonstrated the capability to solve some of the most complex and previously unsolved problems in the field of mathematics."
"These problem-solving capabilities have real implications for the digital security systems — often referred to as 'cryptographic' systems — that secure our communications systems and other digital infrastructure," the NSA added.
Large tech companies then followed on Thursday with a joint statement telling people to take the NSA's warning seriously. Cloudflare CEO Matthew Prince said that means "it is urgent to move encrypted systems to post-quantum."
That's a problem for bitcoin because decentralization is one of its main features. The industry now needs to race to upgrade the bitcoin network as soon as possible. The cryptocurrency's last upgrade five years ago took three years to complete.
The bitcoin sell-off is causing some of the biggest bulls and longest holders to rethink their positions.
"Bitcoin's often-cited advantage of decentralised governance makes coordination more difficult than it is for most other blockchains," wrote Geoff Kendrick of Standard Chartered Bank, in a report Friday. "Until Bitcoin is seen as successfully mitigating the risks posed by AI and quantum advances, its dominance among digital assets – where it still has the largest market cap by far – is likely to decline."
Standard Chartered cut its 2027 bitcoin forecast in half on Friday to $100,000 from $200,000.
Bitcoin's collapse sent crypto-related stocks reeling this month and added to volatility in the overall stock market. Michael Saylor's Strategy, a leveraged bitcoin proxy, is down 50% in one month following a 21% loss this week.
— CNBC's Tanaya Macheel and Michael Bloom contributed reporting.`,
    bodyJa: `Bitcoin appears to be facing an existential crisis from the threat of artificial intelligence cracking its encryption — and it's not letting up over the weekend.
Bitcoin fell as low as 40,906.74 at one point early Saturday before recovering slightly, per Coin Metrics. It was last trading at $42,886.86.
Saturday's low is a level not seen since January 2024 and represents a decline of about 50% from a month ago on Nov. 4.
The sell-off intensified this week after the U.S. National Security Agency warned businesses to upgrade their encryption because AI frontier models have "demonstrated the capability to solve some of the most complex and previously unsolved problems in the field of mathematics."
"These problem-solving capabilities have real implications for the digital security systems — often referred to as 'cryptographic' systems — that secure our communications systems and other digital infrastructure," the NSA added.
Large tech companies then followed on Thursday with a joint statement telling people to take the NSA's warning seriously. Cloudflare CEO Matthew Prince said that means "it is urgent to move encrypted systems to post-quantum."
That's a problem for bitcoin because decentralization is one of its main features. The industry now needs to race to upgrade the bitcoin network as soon as possible. The cryptocurrency's last upgrade five years ago took three years to complete.
The bitcoin sell-off is causing some of the biggest bulls and longest holders to rethink their positions.
"Bitcoin's often-cited advantage of decentralised governance makes coordination more difficult than it is for most other blockchains," wrote Geoff Kendrick of Standard Chartered Bank, in a report Friday. "Until Bitcoin is seen as successfully mitigating the risks posed by AI and quantum advances, its dominance among digital assets – where it still has the largest market cap by far – is likely to decline."
Standard Chartered cut its 2027 bitcoin forecast in half on Friday to $100,000 from $200,000.
Bitcoin's collapse sent crypto-related stocks reeling this month and added to volatility in the overall stock market. Michael Saylor's Strategy, a leveraged bitcoin proxy, is down 50% in one month following a 21% loss this week.
— CNBC's Tanaya Macheel and Michael Bloom contributed reporting.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/05/bitcoin-ai-encryption-quantum-risk.html",
    publishedAt: "2026-12-05T15:23:35+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 6,
  },
  {
    id: "trump-names-michael-waltz-as-white-house-ec246fb5",
    title: "Trump names Michael Waltz as White House press secretary",
    titleJa: "Trump names Michael Waltz as White House press secretary",
    summaryJa: "Michael Waltz, the current U.S. Ambassador to the U.N., was named by President Donald Trump as the next White House press secretary.",
    bodyOriginal: `Michael Waltz will become White House press secretary, leaving his current role as U.S. ambassador to the United Nations, President Donald Trump announced late Friday.
"Michael Waltz, our distinguished United States Ambassador to the United Nations, will become White House Press Secretary, one of the most prestigious positions, anywhere in the World," Trump said in a post on Truth Social. He will start on Jan. 1, Trump said.
Waltz previously served as Trump's national security advisor, leaving the post in May 2025 after a controversy in which he created a Signal messaging-app chat that discussed U.S. military plans in March 2025. He was then nominated by Trump for the U.N. role.
Waltz is scheduled to speak at the Reagan National Defense Forum on Saturday. Trump spoke there Friday night, rejecting widespread criticism of his war in Iran and his use of tariffs, arguing he's guiding the U.S. through an "even more dramatic and sweeping national revival" than the 40th president who steered the country during the Cold War.
Trump teased the news about Waltz at the start of his speech, saying, "We may be moving him to another position — a very good position."
Waltz, a retired Army National Guard officer and war veteran, was the first Green Beret elected to the U.S. House, where he served three terms representing an east-central Florida district. Trump chose him as his national security adviser at the start of his second term.
But Waltz's tenure was derailed by a security scandal when he added the editor-in-chief of The Atlantic to a group chat with Defense Secretary Pete Hegseth, Vice President JD Vance, Secretary of State Marco Rubio and Tulsi Gabbard, who was then Trump's director of national intelligence.
Trump has had some trouble filling the press-secretary role after Karoline Leavitt, who began the term with him, left in August. In a post on X, Leavitt called Waltz "a friend and a true patriot."
"When we spoke yesterday, I told him this is one of the greatest and most rewarding jobs in the world, and I'll do everything I can to help him succeed as he steps into the role," she wrote.
Katie Zacharia, a conservative commentator who worked at Trump Media & Technology Group, had left the position in October after five days during which she gave a shaky first press briefing.
In November, Trump offered the job to Dana White, UFC president and CEO, though he later reportedly said that it was a joke.
Waltz's experience in Congress showed he was adept at speaking with journalists, but a recent confrontation at the UN also showed he wasn't afraid to publicly spar with someone, a trait Trump values. Waltz had a shouting match with Cuban Foreign Minister Bruno Rodríguez in October, and videos of the encounter circulated on social media, winning praise from conservatives.
In over a year as U.S. envoy to the U.N., Waltz led a massive reform project that cut nearly every aspect of the world body, forced staff changes and relocations, and saw some agencies whittled down.
Before joining the Trump administration, Waltz was seen as a Russia hawk in Congress and a booster of anti-isolationist policies.
Waltz is married to Julia Nesheiwat, who served as Trump's homeland security adviser in his first term and is currently his nominee to be ambassador-at-large for the Arctic.
"At the United Nations, Mike and his team have done more in one year, and helped us drive more Reforms, than any other Administration in the 81 years the UN has existed," Trump said, adding that Waltz's replacement for the U.N. role would be announced, "at an appropriate time."
— CNBC's Dan Mangan, Terri Cullen and The Associated Press contributed to this article.`,
    bodyJa: `Michael Waltz will become White House press secretary, leaving his current role as U.S. ambassador to the United Nations, President Donald Trump announced late Friday.
"Michael Waltz, our distinguished United States Ambassador to the United Nations, will become White House Press Secretary, one of the most prestigious positions, anywhere in the World," Trump said in a post on Truth Social. He will start on Jan. 1, Trump said.
Waltz previously served as Trump's national security advisor, leaving the post in May 2025 after a controversy in which he created a Signal messaging-app chat that discussed U.S. military plans in March 2025. He was then nominated by Trump for the U.N. role.
Waltz is scheduled to speak at the Reagan National Defense Forum on Saturday. Trump spoke there Friday night, rejecting widespread criticism of his war in Iran and his use of tariffs, arguing he's guiding the U.S. through an "even more dramatic and sweeping national revival" than the 40th president who steered the country during the Cold War.
Trump teased the news about Waltz at the start of his speech, saying, "We may be moving him to another position — a very good position."
Waltz, a retired Army National Guard officer and war veteran, was the first Green Beret elected to the U.S. House, where he served three terms representing an east-central Florida district. Trump chose him as his national security adviser at the start of his second term.
But Waltz's tenure was derailed by a security scandal when he added the editor-in-chief of The Atlantic to a group chat with Defense Secretary Pete Hegseth, Vice President JD Vance, Secretary of State Marco Rubio and Tulsi Gabbard, who was then Trump's director of national intelligence.
Trump has had some trouble filling the press-secretary role after Karoline Leavitt, who began the term with him, left in August. In a post on X, Leavitt called Waltz "a friend and a true patriot."
"When we spoke yesterday, I told him this is one of the greatest and most rewarding jobs in the world, and I'll do everything I can to help him succeed as he steps into the role," she wrote.
Katie Zacharia, a conservative commentator who worked at Trump Media & Technology Group, had left the position in October after five days during which she gave a shaky first press briefing.
In November, Trump offered the job to Dana White, UFC president and CEO, though he later reportedly said that it was a joke.
Waltz's experience in Congress showed he was adept at speaking with journalists, but a recent confrontation at the UN also showed he wasn't afraid to publicly spar with someone, a trait Trump values. Waltz had a shouting match with Cuban Foreign Minister Bruno Rodríguez in October, and videos of the encounter circulated on social media, winning praise from conservatives.
In over a year as U.S. envoy to the U.N., Waltz led a massive reform project that cut nearly every aspect of the world body, forced staff changes and relocations, and saw some agencies whittled down.
Before joining the Trump administration, Waltz was seen as a Russia hawk in Congress and a booster of anti-isolationist policies.
Waltz is married to Julia Nesheiwat, who served as Trump's homeland security adviser in his first term and is currently his nominee to be ambassador-at-large for the Arctic.
"At the United Nations, Mike and his team have done more in one year, and helped us drive more Reforms, than any other Administration in the 81 years the UN has existed," Trump said, adding that Waltz's replacement for the U.N. role would be announced, "at an appropriate time."
— CNBC's Dan Mangan, Terri Cullen and The Associated Press contributed to this article.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/05/trump-names-michael-waltz-as-white-house-press-secretary.html",
    publishedAt: "2026-12-05T15:01:02+00:00",
    category: "マクロ経済",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    readTime: 9,
  },
  {
    id: "nvidia-ceo-huang-told-house-lawmakers-he-03cf9329",
    title: "Nvidia CEO Huang told House lawmakers he couldn’t recall key details about Megaspeed, closed-hearing transcripts show",
    titleJa: "Nvidia CEO Huang told House lawmakers he couldn’t recall key details about Megaspeed, closed-hearing transcripts show",
    summaryJa: "During his testimony, Huang told House lawmakers \"I do not recall\" nearly 140 times, and \"I don't know,\" more than 120 times, according to the transcript.",
    bodyOriginal: `The transcript of Nvidia CEO Jensen Huang's closed-door testimony to two House committees this week suggests he was unaware of key details regarding the sale of the company's AI chips in contravention of U.S. export controls.
The details of Huang's Tuesday appearance before the chairs and ranking members of the House Foreign Affairs Committee and the House Select Committee on the Chinese Communist Party were released Friday.
The transcript added detail to what Huang said Thursday when he testified publicly before the Senate banking committee.
During his testimony, Huang told the House lawmakers "I do not recall" nearly 140 times, and "I don't know" more than 120 times, according to the 253-page transcript.
They asked Huang about his affair with Alice Huang, reportedly a suspected Chinese intelligence asset and who is a top executive at Megaspeed, a Singapore-based customer of Nvidia.
Huang was also questioned about whether advanced Nvidia chips were diverted to China to develop the country's artificial intelligence models.
Huang said he couldn't recall whether he was made aware that lawmakers, in October of last year, raised concerns about Megaspeed, including that it was "skirting" U.S. export controls.
He also couldn't confirm exactly when Nvidia stopped selling chips to Megaspeed, or why it put the company on its "no-sell" list, claiming, "nobody asked me."
"Eventually, we put them on a no-sell list," Huang said during the testimony. "I don't remember — I don't recall knowing what the reason was."
"By the time that they put Megaspeed on a no-sell, they were quite a small customer of ours," Huang said. "And nobody knew about my personal relationship with Alice. And so that wouldn't have played a role into whether they informed me or otherwise."
In his testimony, Huang said he didn't know how many graphics processing units Megaspeed purchased, who Nvidia's biggest customer was in Southeast Asia, or how site visits were conducted or by whom. He also said he wasn't sure about the details of his security clearance.
Documents reviewed by CNBC show that Nvidia artificial intelligence chips were used to train an Iranian-owned Chinese satellite's AI that targeted U.S. military bases in the Middle East.
Huang's state of mind
Pressed about previous interviews where he said he hadn't seen evidence of chip diversion, Huang acknowledged he is aware that chips had been smuggled into China.
"At the time, the question that was posed to me, I believe, was: Is Nvidia responsible for chip diversion into China? And I will state emphatically, Nvidia has complied with export control laws," Huang said,
"My state of mind at the time was my state of mind," he said, admitting now that there has been "chip diversion and smuggling."
Huang said he didn't recall when he first learned of evidence of chip diversion to China, but that he was aware of it in early 2026.
Huang said an investigation by Nvidia's compliance team found no evidence that Megaspeed was involved in chip diversion.
"In the cases that we're talking about here, particularly Megaspeed, I do know that they did investigate and I believe that — it is my understanding they found no evidence to substantiate the claims," Huang said.
The Nvidia CEO said he would not typically talk with its general counsel, Tim Teter, or its legal and finance teams about export controls, but he would speak with Teter about cases of chip diversion.
"We have experts that handle so many of these different areas, and to the extent that they know what they're doing, it's rare that they would bring it up to my attention," Huang said.
"In the case of diversion, of course Tim and I would speak about that ... but I don't believe diversion is a matter of our conversation every single day," he said.
The Alice Huang affair
During his May 2026 trip to Beijing with President Trump, Huang said he met up with Alice Huang but did not discuss any details related to the president or other U.S. government officials.
He testified that Alice Huang had recently returned to China and was "considering new opportunities," and she asked Nvidia sales staff if she could see him in Beijing. His team brought her to visit him at the Mandarin Oriental hotel.
"We had a short celebration, if you will," Huang said, for "a new phase of her life as she thought about new opportunities."
One thing they discussed, he said, was how Nvidia promotes itself in China.
Huang was pushed to pin down exactly how many times he had sex with Alice Huang, but failed to give a concrete number, saying he recalled "three or four" instances.
Lawmakers also asked Huang a series of questions related to Alibaba and China's detention of Uyghurs and other groups. The U.S. has described China's treatment of those groups as genocide.
Huang said "I don't know" several times.
A lawmaker asked whether Huang was aware of reports that China used Nvidia GPUs to train facial recognition software to identify Uyghurs and members of other groups. "I don't know," Huang said.
— CNBC's Dan Mangan, Jordan Novet, Annie Palmer, Caleigh Keating, Jonathan Vanian, Ari Levy, Isabel O'Brien, Ashley Capoot, Chris Eudaily, Mary Catherine Wellons, Pippa Stevens, Lora Kolodny, Kevin Breuninger, Justin Papp and Davis Giangiulio contributed to this story.`,
    bodyJa: `The transcript of Nvidia CEO Jensen Huang's closed-door testimony to two House committees this week suggests he was unaware of key details regarding the sale of the company's AI chips in contravention of U.S. export controls.
The details of Huang's Tuesday appearance before the chairs and ranking members of the House Foreign Affairs Committee and the House Select Committee on the Chinese Communist Party were released Friday.
The transcript added detail to what Huang said Thursday when he testified publicly before the Senate banking committee.
During his testimony, Huang told the House lawmakers "I do not recall" nearly 140 times, and "I don't know" more than 120 times, according to the 253-page transcript.
They asked Huang about his affair with Alice Huang, reportedly a suspected Chinese intelligence asset and who is a top executive at Megaspeed, a Singapore-based customer of Nvidia.
Huang was also questioned about whether advanced Nvidia chips were diverted to China to develop the country's artificial intelligence models.
Huang said he couldn't recall whether he was made aware that lawmakers, in October of last year, raised concerns about Megaspeed, including that it was "skirting" U.S. export controls.
He also couldn't confirm exactly when Nvidia stopped selling chips to Megaspeed, or why it put the company on its "no-sell" list, claiming, "nobody asked me."
"Eventually, we put them on a no-sell list," Huang said during the testimony. "I don't remember — I don't recall knowing what the reason was."
"By the time that they put Megaspeed on a no-sell, they were quite a small customer of ours," Huang said. "And nobody knew about my personal relationship with Alice. And so that wouldn't have played a role into whether they informed me or otherwise."
In his testimony, Huang said he didn't know how many graphics processing units Megaspeed purchased, who Nvidia's biggest customer was in Southeast Asia, or how site visits were conducted or by whom. He also said he wasn't sure about the details of his security clearance.
Documents reviewed by CNBC show that Nvidia artificial intelligence chips were used to train an Iranian-owned Chinese satellite's AI that targeted U.S. military bases in the Middle East.
Huang's state of mind
Pressed about previous interviews where he said he hadn't seen evidence of chip diversion, Huang acknowledged he is aware that chips had been smuggled into China.
"At the time, the question that was posed to me, I believe, was: Is Nvidia responsible for chip diversion into China? And I will state emphatically, Nvidia has complied with export control laws," Huang said,
"My state of mind at the time was my state of mind," he said, admitting now that there has been "chip diversion and smuggling."
Huang said he didn't recall when he first learned of evidence of chip diversion to China, but that he was aware of it in early 2026.
Huang said an investigation by Nvidia's compliance team found no evidence that Megaspeed was involved in chip diversion.
"In the cases that we're talking about here, particularly Megaspeed, I do know that they did investigate and I believe that — it is my understanding they found no evidence to substantiate the claims," Huang said.
The Nvidia CEO said he would not typically talk with its general counsel, Tim Teter, or its legal and finance teams about export controls, but he would speak with Teter about cases of chip diversion.
"We have experts that handle so many of these different areas, and to the extent that they know what they're doing, it's rare that they would bring it up to my attention," Huang said.
"In the case of diversion, of course Tim and I would speak about that ... but I don't believe diversion is a matter of our conversation every single day," he said.
The Alice Huang affair
During his May 2026 trip to Beijing with President Trump, Huang said he met up with Alice Huang but did not discuss any details related to the president or other U.S. government officials.
He testified that Alice Huang had recently returned to China and was "considering new opportunities," and she asked Nvidia sales staff if she could see him in Beijing. His team brought her to visit him at the Mandarin Oriental hotel.
"We had a short celebration, if you will," Huang said, for "a new phase of her life as she thought about new opportunities."
One thing they discussed, he said, was how Nvidia promotes itself in China.
Huang was pushed to pin down exactly how many times he had sex with Alice Huang, but failed to give a concrete number, saying he recalled "three or four" instances.
Lawmakers also asked Huang a series of questions related to Alibaba and China's detention of Uyghurs and other groups. The U.S. has described China's treatment of those groups as genocide.
Huang said "I don't know" several times.
A lawmaker asked whether Huang was aware of reports that China used Nvidia GPUs to train facial recognition software to identify Uyghurs and members of other groups. "I don't know," Huang said.
— CNBC's Dan Mangan, Jordan Novet, Annie Palmer, Caleigh Keating, Jonathan Vanian, Ari Levy, Isabel O'Brien, Ashley Capoot, Chris Eudaily, Mary Catherine Wellons, Pippa Stevens, Lora Kolodny, Kevin Breuninger, Justin Papp and Davis Giangiulio contributed to this story.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/05/nvidia-ceo-huang-said-he-couldnt-recall-key-details-about-megaspeed.html",
    publishedAt: "2026-12-05T13:52:30+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "jensen-huang-s-drubbing-in-washington-ha-3a32044f",
    title: "Jensen Huang’s drubbing in Washington has open-source AI developers on edge",
    titleJa: "Jensen Huang’s drubbing in Washington has open-source AI developers on edge",
    summaryJa: "Nvidia's Jensen Huang has been a champion of open-source AI. His scandal has the community concerned about the technology's future.",
    bodyOriginal: `As Nvidia CEO Jensen Huang endured hours in the Washington, D.C. hot seat this week, answering questions about whether he or his company jeopardized U.S. national security and potentially broke laws in the process, one group in the AI community held its collective breath: open-source enthusiasts.
Huang has been a champion of so-called open-weight models, which are cheaper to use than proprietary cutting-edge artificial intelligence models from Anthropic and OpenAI, and give developers more freedom to fine-tune their parameters and run workloads wherever they choose.
Many of the world's leading open-weight models have come out of China, where they were trained on Nvidia chips, including customized processors developed by the company to satisfy U.S. export controls. But with Huang embroiled in scandal after having an affair with an alleged Chinese spy who ran a regional Nvidia customer called Megaspeed, lawmakers are fed up with Huang and his apparent close ties to America's chief adversary.
In particular, there's the issue of intellectual property theft, which, in artificial intelligence, can take the form of distillation, or the use of the outputs of a large foundation model to create smaller but still capable models. AI labs like Anthropic, which spend heavily on Nvidia's most-advanced chips, have alleged that Chinese firms are conducting illicit distillation operations on a massive scale to create their own foundation models, available for developers to download for free.
"China is engaged in industrial-scale AI distillation of American AI models and companies," Sen. Andy Kim, D-N.J., said in his questioning of Huang during Thursday's Senate banking committee hearing. Kim asked Huang whether he knew the degree to which Nvidia's chips were used by Chinese firms for distillation.
"Nvidia's chips are used across the world, and some of it is used by Chinese companies as well," Huang replied. He said he believes that "almost every model company does some form of distillation," reiterating similar comments he's made throughout the year, including in September on CNBC's "Squawk Box."
When Kim brought up Anthropic's specific distillation allegations involving thousands of "fraudulent accounts," Huang said he wasn't familiar with the details and maintained his position that distillation is like "studying a competitor's product and learning from it."
For Silicon Valley entrepreneurs, startups and developers who see Huang as the strongest advocate for open models, the future now looks shaky. More stringent efforts to cut off China's access to Nvidia's technology could mean fewer affordable options at the very moment that companies are racing to build AI-powered products and services, while at the same time, the man the open-source community has so revered for democratizing AI is taking a beating on the biggest stage.
Nvidia didn't respond to a request for comment.
Why Huang matters to open models
Suresh Vasudevan, CEO of AI startup Clockwork.io, said that up to this point, Huang has brought "conviction, capital and credibility to open models."
"His commitment gives researchers, entrepreneurs and enterprises confidence that this ecosystem will receive the sustained investment it needs," he said.
Shuji Sado, chairman of the Tokyo-based Open Source Group Japan, took a more somber approach. In a post on LinkedIn on Friday, Sado wrote that, with the Democrats coming to power in the House and Senate next month, Thursday's hearing is a sign of what's to come.
"Given that these lawmakers probably see Jensen Huang as the strongest advocate for Open Source and open-weight AI development, I suspect we're heading into some really tough times for Open Source AI and open-weight models in the US," Sado wrote. "We need to prepare for a time when the political winds turn against Open Source. And that's precisely why I feel that my mission is to do whatever I can to help open and free AI take root in Japan."
Huang, who abruptly resigned last month and was reinstated by the board 11 days later after President Donald Trump intervened, found few allies on Capitol Hill this week. During two hearings, the first behind closed doors in front of a small group of House members and the second in public to the Senate banking committee, Huang was grilled by representatives from both parties for personal indiscretions, Nvidia's weak corporate governance and his inability or unwillingness to describe the size and scope of his company's business in China.
Still, Huang made his support for open-source AI loud and clear. During the closed testimony on Tuesday, Huang said in his opening statement that, "Americans should be able to use both open and closed models, with rigorous evaluation and appropriate safeguards, and in accordance with U.S. law and national security requirements."
Also on Tuesday, just miles from where Huang was testifying, Nvidia used its annual GTC DC conference to debut its Nemotron 4 family of open-weight AI models, underscoring the chipmaker's continued open-source advocacy.
Srikrishnan Ganesan, CEO of enterprise software company Rocketlane, said open-weight AI models represent critical alternatives to offerings from Anthropic and OpenAI, which are both under intensifying pressure to bolster their financials. Anthropic just conducted the largest IPO on record, and OpenAI is racing to keep up, with a potential offering coming in 2027.
"I think Huang is definitely committed to the cause of encouraging an alternate ecosystem of open-weight AI models," Ganesan said. "Most importantly, it prevents any one company holding the economy hostage."
Huang on Wednesday made a surprise on-stage visit at the GTC event, joking as he interrupted a panel that he "missed Nvidia for like two weeks. You might not have heard." After Huang touted the company's latest model, Emil Michael, the U.S. under secretary of defense for research and engineering, said he was "excited that the leadership of open source remains at Nvidia."
"We need you to keep pushing that," said Michael, who was one of the panel members.
Prior to Huang's reinstatement on Nov. 23, Nvidia's finance chief and then-interim CEO Colette Kress assured analysts on an earnings call that it was "business as usual" at the company. She said in her introductory remarks that "open models are accelerating," pointing to a 35-fold year-over-year increase in token volume on the website OpenRouter.
That provided little relief to developers who were anxious about a Huang-less future. Some even feared that Nvidia could lock down Hugging Face, the open-source AI platform that the company recently agreed to buy for nearly $13 billion, said Lu Zhang, founder of the Fusion Fund.
Zhang called Huang a "true supporter" of open source, and said that before his return some developers were downloading models hosted on Hugging Face out of concern they could someday disappear.
Navigating new political terrain
Huang solidified his position in open source in July in a letter signed by Microsoft, Meta and others that urged lawmakers to avoid "premature restrictions on open models that stifle competition or drive innovation overseas." Huang shared the letter in his first X post, saying "The world needs both frontier closed models and frontier open models."
"It was Jensen who put words around this emotion that we all working in the ecosystem knew," said Umesh Sachdev, CEO of Nvidia-backed startup Uniphore. "But we needed a thousand-pound gorilla, a $5 trillion company CEO, to say that."
Sachdev said he held a meeting with staffers on the day Huang returned as CEO, and told them, "let's focus on what we know."
"We know he's back as CEO, we know he's a CEO who has cared deeply about open-weight models and let's not forget he was the one who initiated that letter four months ago."
But, for some open-source advocates, Huang's credibility has taken a major hit. Stephen Henriques, senior fellow at the Yale Chief Executive Leadership Institute, said in an email that he agrees with Huang's stance on open-weight AI and its importance in making the U.S. "competitive on the global stage against China."
"Unfortunately, anything Jensen has to say about national security, enterprise AI, and even AI as a technology is significantly discounted considering his questionable judgment by evading sanctions in China all for the sake of profit and his questionable appearance and comments at GTC," Henriques wrote.
Henriques said Huang's wisecrack during his impromptu appearance at GTC "was unwise and only made him look even less serious."
"Both the Republicans and Democrats are furious at his disregard for the lack of appreciation for the seriousness and sensitivity associated with their hearings," Henriques said.`,
    bodyJa: `As Nvidia CEO Jensen Huang endured hours in the Washington, D.C. hot seat this week, answering questions about whether he or his company jeopardized U.S. national security and potentially broke laws in the process, one group in the AI community held its collective breath: open-source enthusiasts.
Huang has been a champion of so-called open-weight models, which are cheaper to use than proprietary cutting-edge artificial intelligence models from Anthropic and OpenAI, and give developers more freedom to fine-tune their parameters and run workloads wherever they choose.
Many of the world's leading open-weight models have come out of China, where they were trained on Nvidia chips, including customized processors developed by the company to satisfy U.S. export controls. But with Huang embroiled in scandal after having an affair with an alleged Chinese spy who ran a regional Nvidia customer called Megaspeed, lawmakers are fed up with Huang and his apparent close ties to America's chief adversary.
In particular, there's the issue of intellectual property theft, which, in artificial intelligence, can take the form of distillation, or the use of the outputs of a large foundation model to create smaller but still capable models. AI labs like Anthropic, which spend heavily on Nvidia's most-advanced chips, have alleged that Chinese firms are conducting illicit distillation operations on a massive scale to create their own foundation models, available for developers to download for free.
"China is engaged in industrial-scale AI distillation of American AI models and companies," Sen. Andy Kim, D-N.J., said in his questioning of Huang during Thursday's Senate banking committee hearing. Kim asked Huang whether he knew the degree to which Nvidia's chips were used by Chinese firms for distillation.
"Nvidia's chips are used across the world, and some of it is used by Chinese companies as well," Huang replied. He said he believes that "almost every model company does some form of distillation," reiterating similar comments he's made throughout the year, including in September on CNBC's "Squawk Box."
When Kim brought up Anthropic's specific distillation allegations involving thousands of "fraudulent accounts," Huang said he wasn't familiar with the details and maintained his position that distillation is like "studying a competitor's product and learning from it."
For Silicon Valley entrepreneurs, startups and developers who see Huang as the strongest advocate for open models, the future now looks shaky. More stringent efforts to cut off China's access to Nvidia's technology could mean fewer affordable options at the very moment that companies are racing to build AI-powered products and services, while at the same time, the man the open-source community has so revered for democratizing AI is taking a beating on the biggest stage.
Nvidia didn't respond to a request for comment.
Why Huang matters to open models
Suresh Vasudevan, CEO of AI startup Clockwork.io, said that up to this point, Huang has brought "conviction, capital and credibility to open models."
"His commitment gives researchers, entrepreneurs and enterprises confidence that this ecosystem will receive the sustained investment it needs," he said.
Shuji Sado, chairman of the Tokyo-based Open Source Group Japan, took a more somber approach. In a post on LinkedIn on Friday, Sado wrote that, with the Democrats coming to power in the House and Senate next month, Thursday's hearing is a sign of what's to come.
"Given that these lawmakers probably see Jensen Huang as the strongest advocate for Open Source and open-weight AI development, I suspect we're heading into some really tough times for Open Source AI and open-weight models in the US," Sado wrote. "We need to prepare for a time when the political winds turn against Open Source. And that's precisely why I feel that my mission is to do whatever I can to help open and free AI take root in Japan."
Huang, who abruptly resigned last month and was reinstated by the board 11 days later after President Donald Trump intervened, found few allies on Capitol Hill this week. During two hearings, the first behind closed doors in front of a small group of House members and the second in public to the Senate banking committee, Huang was grilled by representatives from both parties for personal indiscretions, Nvidia's weak corporate governance and his inability or unwillingness to describe the size and scope of his company's business in China.
Still, Huang made his support for open-source AI loud and clear. During the closed testimony on Tuesday, Huang said in his opening statement that, "Americans should be able to use both open and closed models, with rigorous evaluation and appropriate safeguards, and in accordance with U.S. law and national security requirements."
Also on Tuesday, just miles from where Huang was testifying, Nvidia used its annual GTC DC conference to debut its Nemotron 4 family of open-weight AI models, underscoring the chipmaker's continued open-source advocacy.
Srikrishnan Ganesan, CEO of enterprise software company Rocketlane, said open-weight AI models represent critical alternatives to offerings from Anthropic and OpenAI, which are both under intensifying pressure to bolster their financials. Anthropic just conducted the largest IPO on record, and OpenAI is racing to keep up, with a potential offering coming in 2027.
"I think Huang is definitely committed to the cause of encouraging an alternate ecosystem of open-weight AI models," Ganesan said. "Most importantly, it prevents any one company holding the economy hostage."
Huang on Wednesday made a surprise on-stage visit at the GTC event, joking as he interrupted a panel that he "missed Nvidia for like two weeks. You might not have heard." After Huang touted the company's latest model, Emil Michael, the U.S. under secretary of defense for research and engineering, said he was "excited that the leadership of open source remains at Nvidia."
"We need you to keep pushing that," said Michael, who was one of the panel members.
Prior to Huang's reinstatement on Nov. 23, Nvidia's finance chief and then-interim CEO Colette Kress assured analysts on an earnings call that it was "business as usual" at the company. She said in her introductory remarks that "open models are accelerating," pointing to a 35-fold year-over-year increase in token volume on the website OpenRouter.
That provided little relief to developers who were anxious about a Huang-less future. Some even feared that Nvidia could lock down Hugging Face, the open-source AI platform that the company recently agreed to buy for nearly $13 billion, said Lu Zhang, founder of the Fusion Fund.
Zhang called Huang a "true supporter" of open source, and said that before his return some developers were downloading models hosted on Hugging Face out of concern they could someday disappear.
Navigating new political terrain
Huang solidified his position in open source in July in a letter signed by Microsoft, Meta and others that urged lawmakers to avoid "premature restrictions on open models that stifle competition or drive innovation overseas." Huang shared the letter in his first X post, saying "The world needs both frontier closed models and frontier open models."
"It was Jensen who put words around this emotion that we all working in the ecosystem knew," said Umesh Sachdev, CEO of Nvidia-backed startup Uniphore. "But we needed a thousand-pound gorilla, a $5 trillion company CEO, to say that."
Sachdev said he held a meeting with staffers on the day Huang returned as CEO, and told them, "let's focus on what we know."
"We know he's back as CEO, we know he's a CEO who has cared deeply about open-weight models and let's not forget he was the one who initiated that letter four months ago."
But, for some open-source advocates, Huang's credibility has taken a major hit. Stephen Henriques, senior fellow at the Yale Chief Executive Leadership Institute, said in an email that he agrees with Huang's stance on open-weight AI and its importance in making the U.S. "competitive on the global stage against China."
"Unfortunately, anything Jensen has to say about national security, enterprise AI, and even AI as a technology is significantly discounted considering his questionable judgment by evading sanctions in China all for the sake of profit and his questionable appearance and comments at GTC," Henriques wrote.
Henriques said Huang's wisecrack during his impromptu appearance at GTC "was unwise and only made him look even less serious."
"Both the Republicans and Democrats are furious at his disregard for the lack of appreciation for the seriousness and sensitivity associated with their hearings," Henriques said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/05/jensen-huang-dc-hearings-china-open-weight-ai-models.html",
    publishedAt: "2026-12-05T12:00:01+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "from-signalgate-to-white-house-press-sec-6f10f98d",
    title: "From 'Signalgate' to White House press secretary: Who is Trump's new spokesman Mike Waltz?",
    titleJa: "From 'Signalgate' to White House press secretary: Who is Trump's new spokesman Mike Waltz?",
    summaryJa: "Waltz is set to take over in January, after the role was left vacant following Katie Zacharia's five-day tenure in October.",
    bodyOriginal: `From 'Signalgate' to White House press secretary: Who is Trump's new spokesman Mike Waltz?
- Published
US Ambassador to the UN Mike Waltz has been appointed Donald Trump's new White House press secretary.
The US president's announcement on Friday comes seven weeks after conservative commentator Katie Zacharia resigned following a five-day tenure in the role.
Waltz, 52, is a retired military colonel and a former Republican congressman for Florida, but he is perhaps best known for the five months he served as Trump's national security adviser in 2025.
He was removed from the position after mistakenly adding a journalist to a group chat on the messaging platform Signal, where high-ranking security officials were discussing sensitive military plans in Yemen.
After that incident, Waltz became Trump's envoy in the United Nations.
He is slated to take up the press secretary job on 1 January, though it is unclear who will cover the role in the meantime.
Who is Mike Waltz?
Waltz was born on 31 January 1974 to a single mother, and grew up in Jacksonville, Florida.
He was educated at a public, non-fee paying school in the city before attending the Virginia Military Institute, a prestigious military college.
Waltz is married to Julia Nesheiwat, a former US Army intelligence officer and homeland security adviser to the first Trump administration. They have one child together, and, according to US media reports, he has another child from a previous marriage.
Military veteran and a congressman
After graduating in 1996, Waltz embarked on a military career which took him on combat tours in Afghanistan, the Middle East and Africa.
He was an officer in the US Army Special Forces, also known as the Green Berets, which is a specialised team that carries out guerrilla-style anti-insurgency work abroad. According to his LinkedIn, Waltz served in the US Army for 27 years.
Though he served in the George W Bush administration as a defence policy director and a counter-terrorism adviser, Waltz began his career as an elected politician in 2018.
It was then that he entered the House of Representatives after winning Florida's 6th congressional district on a Republican ticket.
The district was previously held by former US presidential candidate Ron DeSantis, who left Congress to become Florida governor.
During his three terms in Congress, Waltz cultivated a reputation as one of the legislature's staunchest China hawks, repeatedly describing the US as in "a cold war" with the Chinese Communist Party (CCP).
In 2021, he led calls for the US to boycott the 2022 Winter Olympic Games in Beijing, introducing an unsuccessful resolution that cited human rights abuses by China.
What was the 'Signalgate' scandal?
After Donald Trump won a second term as US president, Waltz was appointed national security adviser in January 2025.
The key role advises the president on the US response to foreign threats.
Waltz held the position for 101 days before stepping down after mistakenly including the Atlantic editor-in-chief Jeffrey Goldberg in a Signal chat that included high-ranking officials planning military strikes in Yemen.
Goldberg reported on his participation and the chat's contents in a piece for The Atlantic.
"I take full responsibility. I built the group," Waltz later told Fox News, adding it was "embarrassing".
The incident, which became known as "Signalgate", threw the White House into turmoil and sparked a debate about the administration's cybersecurity.
In the fallout, Waltz was moved to the role of US ambassador to the UN role, where he has spearheaded the "Munga" (Make the United Nations Great Again) campaign. A central plank of the initiative is about cutting what he calls "wasteful spending" to a "bloated UN".
Related topics
- Published1 day ago
- Published2 May 2025`,
    bodyJa: `From 'Signalgate' to White House press secretary: Who is Trump's new spokesman Mike Waltz?
- Published
US Ambassador to the UN Mike Waltz has been appointed Donald Trump's new White House press secretary.
The US president's announcement on Friday comes seven weeks after conservative commentator Katie Zacharia resigned following a five-day tenure in the role.
Waltz, 52, is a retired military colonel and a former Republican congressman for Florida, but he is perhaps best known for the five months he served as Trump's national security adviser in 2025.
He was removed from the position after mistakenly adding a journalist to a group chat on the messaging platform Signal, where high-ranking security officials were discussing sensitive military plans in Yemen.
After that incident, Waltz became Trump's envoy in the United Nations.
He is slated to take up the press secretary job on 1 January, though it is unclear who will cover the role in the meantime.
Who is Mike Waltz?
Waltz was born on 31 January 1974 to a single mother, and grew up in Jacksonville, Florida.
He was educated at a public, non-fee paying school in the city before attending the Virginia Military Institute, a prestigious military college.
Waltz is married to Julia Nesheiwat, a former US Army intelligence officer and homeland security adviser to the first Trump administration. They have one child together, and, according to US media reports, he has another child from a previous marriage.
Military veteran and a congressman
After graduating in 1996, Waltz embarked on a military career which took him on combat tours in Afghanistan, the Middle East and Africa.
He was an officer in the US Army Special Forces, also known as the Green Berets, which is a specialised team that carries out guerrilla-style anti-insurgency work abroad. According to his LinkedIn, Waltz served in the US Army for 27 years.
Though he served in the George W Bush administration as a defence policy director and a counter-terrorism adviser, Waltz began his career as an elected politician in 2018.
It was then that he entered the House of Representatives after winning Florida's 6th congressional district on a Republican ticket.
The district was previously held by former US presidential candidate Ron DeSantis, who left Congress to become Florida governor.
During his three terms in Congress, Waltz cultivated a reputation as one of the legislature's staunchest China hawks, repeatedly describing the US as in "a cold war" with the Chinese Communist Party (CCP).
In 2021, he led calls for the US to boycott the 2022 Winter Olympic Games in Beijing, introducing an unsuccessful resolution that cited human rights abuses by China.
What was the 'Signalgate' scandal?
After Donald Trump won a second term as US president, Waltz was appointed national security adviser in January 2025.
The key role advises the president on the US response to foreign threats.
Waltz held the position for 101 days before stepping down after mistakenly including the Atlantic editor-in-chief Jeffrey Goldberg in a Signal chat that included high-ranking officials planning military strikes in Yemen.
Goldberg reported on his participation and the chat's contents in a piece for The Atlantic.
"I take full responsibility. I built the group," Waltz later told Fox News, adding it was "embarrassing".
The incident, which became known as "Signalgate", threw the White House into turmoil and sparked a debate about the administration's cybersecurity.
In the fallout, Waltz was moved to the role of US ambassador to the UN role, where he has spearheaded the "Munga" (Make the United Nations Great Again) campaign. A central plank of the initiative is about cutting what he calls "wasteful spending" to a "bloated UN".
Related topics
- Published1 day ago
- Published2 May 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwvg2vqem094o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T10:04:08+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/220a/live/92bcbd50-f087-11f1-ba96-a9afcfe9c466.jpg",
    readTime: 10,
  },
  {
    id: "china-has-the-world-s-highest-carbon-emi-d97ddd4f",
    title: "China has the world’s highest carbon emissions. It’s also the world's biggest exporter of green technology — by miles",
    titleJa: "China has the world’s highest carbon emissions. It’s also the world's biggest exporter of green technology — by miles",
    summaryJa: "China’s vast carbon emissions and its enormous push into green technology paint a complex picture.",
    bodyOriginal: `China produces about a third of the world's carbon dioxide emissions, mostly from burning fossil fuels. It is also building and exporting more green technology than any other country.
The effects were plain to see when Belinda Schäpe visited Beijing in the winter of 2015, one of the worst winters for air pollution she had experienced in the Chinese capital. Schäpe, China team lead at the Centre for Research on Energy and Clean Air (CREA), said that on some days the mountains around the city were hidden by smog.
That year, PM2.5, a potentially deadly fine particulate matter, reached "hazardous" levels. Although the government was already waging a tough war on air pollution, China's greenhouse gas emissions kept rising. By 2019, they exceeded those of the entire developed world combined.
On more recent trips, Schäpe said it was "quite moving" to once again be able to see the mountains, owing to Beijing's efforts. "Seeing that is very beautiful, and I think the city itself has become greener as well," she told CNBC.
But China's story is not simply one of a country switching from coal to renewables. Its vast carbon emissions and its enormous push into green technology paint a complex picture, according to experts CNBC spoke to.
Coal and cleantech
According to CREA's estimates, China's carbon emissions started to plateau in March 2024, while in November the International Energy Agency said it expected emissions to start falling by 2035.
But Schäpe said China is a place of "huge contradictions." While 2026 is "probably going to be another record year of new coal power installations," Schäpe said, China has also produced more clean energy technology than the rest of the world combined in recent years, she said.
China's cleantech dominance has been "years in the making," driven by concerns about its growing dependence on imported oil and a realization that it would not be able to catch up to the U.S., Europe or Japan in manufacturing traditional internal combustion engines, said Erica S. Downs, a senior research scholar at Columbia University's Center on Global Energy Policy in New York.
State support contributed to this, while "intense competition" between electric vehicle (EV) and solar companies drove down prices and increased innovation, Downs told CNBC by email.
In September alone, China exported more than $30 billion of solar, wind and other green technologies, according to think tank Ember. It also produced 16 million electric cars in 2025, about three-quarters of global production.
According to CREA's estimates, China's cleantech exports are on track to reduce global carbon emissions by roughly 2% outside of the country, equivalent to the annual emissions of Brazil.
A systemic transition
For Guoyi Han, a senior research fellow at think tank Stockholm Environment Institute, China has shown "extraordinary" capacity to build new industrial sectors and drive down the cost of new technologies.
It involves existing assets, regional economies, political interests, technological constraints and enormous investment requirements.Guoyi HanStockholm Environment Institute
But, he said, reducing its reliance on carbon-intensive industries is a "fundamentally different" challenge. "It involves existing assets, regional economies, political interests, technological constraints and enormous investment requirements," Han told CNBC by email.
While China continues to build coal-fired plants, CREA's Schäpe said utilization is below 40%. Yet in the first half of 2026, the country wasted enough solar and wind energy to have powered the U.K. for more than a year. That's partly because coal power purchase agreements usually last around a year, and "plants want to fulfil their contracts, so they're running and they're getting priority," Schäpe said.
Right now, China's energy system is designed for security rather than flexibility, which can work against clean power, according to Schäpe. It's a "major challenge" that China's 15th five-year plan, published in March, identified. "The really important question is what happens after the plateau," Schäpe said. "How fast are Chinese emissions going to go down?"
CREA's analysis suggests that in order to align with the Paris Agreement, Chinese emissions would have to fall by at least 30% by 2035 compared with 2025 levels. But the government has said it wants emissions to fall between 7% and 10% by 2035 compared to an "undefined" peak, according to Schäpe.
Supply chain risks
The world's clean energy transition needs China's green technology today, Han said, but he stressed that relying too heavily on any single supplier creates "strategic risks." IEA research suggests, for example, that EV plants in other countries could face "significant" losses of $17 billion for each month China stopped supplying battery components.
These risks should be evaluated independently of concerns such as economic competitiveness or cybersecurity, Schäpe said. "There's now a better understanding that there is a risk, right? But how to respond to it? I think that's still very nascent."
- Constance Gustke contributed to this report.`,
    bodyJa: `China produces about a third of the world's carbon dioxide emissions, mostly from burning fossil fuels. It is also building and exporting more green technology than any other country.
The effects were plain to see when Belinda Schäpe visited Beijing in the winter of 2015, one of the worst winters for air pollution she had experienced in the Chinese capital. Schäpe, China team lead at the Centre for Research on Energy and Clean Air (CREA), said that on some days the mountains around the city were hidden by smog.
That year, PM2.5, a potentially deadly fine particulate matter, reached "hazardous" levels. Although the government was already waging a tough war on air pollution, China's greenhouse gas emissions kept rising. By 2019, they exceeded those of the entire developed world combined.
On more recent trips, Schäpe said it was "quite moving" to once again be able to see the mountains, owing to Beijing's efforts. "Seeing that is very beautiful, and I think the city itself has become greener as well," she told CNBC.
But China's story is not simply one of a country switching from coal to renewables. Its vast carbon emissions and its enormous push into green technology paint a complex picture, according to experts CNBC spoke to.
Coal and cleantech
According to CREA's estimates, China's carbon emissions started to plateau in March 2024, while in November the International Energy Agency said it expected emissions to start falling by 2035.
But Schäpe said China is a place of "huge contradictions." While 2026 is "probably going to be another record year of new coal power installations," Schäpe said, China has also produced more clean energy technology than the rest of the world combined in recent years, she said.
China's cleantech dominance has been "years in the making," driven by concerns about its growing dependence on imported oil and a realization that it would not be able to catch up to the U.S., Europe or Japan in manufacturing traditional internal combustion engines, said Erica S. Downs, a senior research scholar at Columbia University's Center on Global Energy Policy in New York.
State support contributed to this, while "intense competition" between electric vehicle (EV) and solar companies drove down prices and increased innovation, Downs told CNBC by email.
In September alone, China exported more than $30 billion of solar, wind and other green technologies, according to think tank Ember. It also produced 16 million electric cars in 2025, about three-quarters of global production.
According to CREA's estimates, China's cleantech exports are on track to reduce global carbon emissions by roughly 2% outside of the country, equivalent to the annual emissions of Brazil.
A systemic transition
For Guoyi Han, a senior research fellow at think tank Stockholm Environment Institute, China has shown "extraordinary" capacity to build new industrial sectors and drive down the cost of new technologies.
It involves existing assets, regional economies, political interests, technological constraints and enormous investment requirements.Guoyi HanStockholm Environment Institute
But, he said, reducing its reliance on carbon-intensive industries is a "fundamentally different" challenge. "It involves existing assets, regional economies, political interests, technological constraints and enormous investment requirements," Han told CNBC by email.
While China continues to build coal-fired plants, CREA's Schäpe said utilization is below 40%. Yet in the first half of 2026, the country wasted enough solar and wind energy to have powered the U.K. for more than a year. That's partly because coal power purchase agreements usually last around a year, and "plants want to fulfil their contracts, so they're running and they're getting priority," Schäpe said.
Right now, China's energy system is designed for security rather than flexibility, which can work against clean power, according to Schäpe. It's a "major challenge" that China's 15th five-year plan, published in March, identified. "The really important question is what happens after the plateau," Schäpe said. "How fast are Chinese emissions going to go down?"
CREA's analysis suggests that in order to align with the Paris Agreement, Chinese emissions would have to fall by at least 30% by 2035 compared with 2025 levels. But the government has said it wants emissions to fall between 7% and 10% by 2035 compared to an "undefined" peak, according to Schäpe.
Supply chain risks
The world's clean energy transition needs China's green technology today, Han said, but he stressed that relying too heavily on any single supplier creates "strategic risks." IEA research suggests, for example, that EV plants in other countries could face "significant" losses of $17 billion for each month China stopped supplying battery components.
These risks should be evaluated independently of concerns such as economic competitiveness or cybersecurity, Schäpe said. "There's now a better understanding that there is a risk, right? But how to respond to it? I think that's still very nascent."
- Constance Gustke contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/05/china-clean-tech-exports-carbon-emissions.html",
    publishedAt: "2026-12-05T06:00:01+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "us-ambassador-to-un-mike-waltz-named-as-70bae605",
    title: "US Ambassador to UN Mike Waltz named as new White House press secretary",
    titleJa: "US Ambassador to UN Mike Waltz named as new White House press secretary",
    summaryJa: "Waltz previously served as National Security Advisor but left the role after he mistakenly added a journalist to a sensitive Signal chat.",
    bodyOriginal: `US Ambassador to UN Mike Waltz named as new White House press secretary
- Published
Donald Trump has named US Ambassador to the UN Mike Waltz as the new White House press secretary.
Trump announced the appointment on his Truth Social platform late on Friday night, seven weeks after Katie Zacharia resigned from the position. Her tenure lasted five days.
He said that Waltz would start on 1 January. It was unclear who would serve as press secretary until then.
Before being assigned to the UN, Waltz served as Trump's National Security Adviser. He left the role after he mistakenly added a journalist to a Signal chat with high-ranking security officials who were discussing sensitive military plans in Yemen.
"I take full responsibility. I built the group," Waltz later told Fox News, adding it was "embarrassing".
In the announcement, Trump added: "Mike has been outstanding at every level, and I have no doubt that he will be a truly great Press Secretary, following in the footsteps of Karoline Leavitt, and others, who have done such a wonderful job."
The White House has been without a press secretary since Katie Zacharia left the post just five days after her shaky public debut.
Zacharia faced heavy criticism for her first press briefing, which lasted less than 15 minutes and included only three questions from reporters. After intense scrutiny and digging by the media, Zacharia admitted that she had not passed the bar exam, though Trump had referred to her as an attorney.
Waltz, a former US Representative from Florida, is a decorated Green Beret and army veteran, having served multiple tours in Afghanistan, the Middle East and Africa.
As Ambassador to the UN, Waltz has represented US interests abroad at a time when the Trump administration slashed billions in foreign aid and fired thousands of staffers at the State Department and US Agency for International Development (USAID).
"He has cut BILLIONS of Dollars from the UN's Budget, achieved incredible Success across the World Stage, and always put AMERICA FIRST," Trump wrote in his announcement of Waltz's role as press secretary.
Trump said that Waltz's replacement at the UN would be announced "at an appropriate time".
In March last year, while serving as Trump's national security adviser, a key role that advises the president on the US response to foreign threats, Waltz mistakenly added Atlantic editor-in-chief Jeffrey Goldberg to a Signal chat that included high-ranking officials planning military strikes in Yemen.
Waltz convened the group chat on Signal that also included Secretary of Defence Pete Hegseth, Vice President JD Vance, and Secretary of State Marco Rubio, as well as several other top administration officials to discuss an imminent strike on the Houthi rebel group in Yemen.
Goldberg reported on his participation and the chat's contents in a piece for The Atlantic.
The March incident, which became known as "Signalgate", threw the White House into turmoil and sparked a debate about the administration's cybersecurity.
The BBC has contacted the White House's press office for comment.
Related topics
- Published15 July 2025
- Published27 March 2025`,
    bodyJa: `US Ambassador to UN Mike Waltz named as new White House press secretary
- Published
Donald Trump has named US Ambassador to the UN Mike Waltz as the new White House press secretary.
Trump announced the appointment on his Truth Social platform late on Friday night, seven weeks after Katie Zacharia resigned from the position. Her tenure lasted five days.
He said that Waltz would start on 1 January. It was unclear who would serve as press secretary until then.
Before being assigned to the UN, Waltz served as Trump's National Security Adviser. He left the role after he mistakenly added a journalist to a Signal chat with high-ranking security officials who were discussing sensitive military plans in Yemen.
"I take full responsibility. I built the group," Waltz later told Fox News, adding it was "embarrassing".
In the announcement, Trump added: "Mike has been outstanding at every level, and I have no doubt that he will be a truly great Press Secretary, following in the footsteps of Karoline Leavitt, and others, who have done such a wonderful job."
The White House has been without a press secretary since Katie Zacharia left the post just five days after her shaky public debut.
Zacharia faced heavy criticism for her first press briefing, which lasted less than 15 minutes and included only three questions from reporters. After intense scrutiny and digging by the media, Zacharia admitted that she had not passed the bar exam, though Trump had referred to her as an attorney.
Waltz, a former US Representative from Florida, is a decorated Green Beret and army veteran, having served multiple tours in Afghanistan, the Middle East and Africa.
As Ambassador to the UN, Waltz has represented US interests abroad at a time when the Trump administration slashed billions in foreign aid and fired thousands of staffers at the State Department and US Agency for International Development (USAID).
"He has cut BILLIONS of Dollars from the UN's Budget, achieved incredible Success across the World Stage, and always put AMERICA FIRST," Trump wrote in his announcement of Waltz's role as press secretary.
Trump said that Waltz's replacement at the UN would be announced "at an appropriate time".
In March last year, while serving as Trump's national security adviser, a key role that advises the president on the US response to foreign threats, Waltz mistakenly added Atlantic editor-in-chief Jeffrey Goldberg to a Signal chat that included high-ranking officials planning military strikes in Yemen.
Waltz convened the group chat on Signal that also included Secretary of Defence Pete Hegseth, Vice President JD Vance, and Secretary of State Marco Rubio, as well as several other top administration officials to discuss an imminent strike on the Houthi rebel group in Yemen.
Goldberg reported on his participation and the chat's contents in a piece for The Atlantic.
The March incident, which became known as "Signalgate", threw the White House into turmoil and sparked a debate about the administration's cybersecurity.
The BBC has contacted the White House's press office for comment.
Related topics
- Published15 July 2025
- Published27 March 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6894k714nelo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T05:25:10+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/bf78/live/23adfa40-f06a-11f1-99a1-253766e7ad8b.jpg",
    readTime: 8,
  },
  {
    id: "pilot-rescued-after-us-fighter-jet-downe-ccc50979",
    title: "Pilot rescued after US fighter jet downed in Strait of Hormuz",
    titleJa: "Pilot rescued after US fighter jet downed in Strait of Hormuz",
    summaryJa: "Donald Trump says the pilot \"is in great shape\" and \"nobody knows exactly what happened to the plane\".",
    bodyOriginal: `Pilot rescued after US fighter jet downed in Strait of Hormuz
- Published
An American F-16 fighter jet went down in the Strait of Hormuz on Friday and its pilot was rescued by a US drone boat.
US President Donald Trump said the pilot "is in great shape" but that "nobody knows exactly what happened with the plane".
The jet is believed to have been shot down by a surface-to-air missile, a US official told CBS News, the BBC's US partner.
The US military's Central Command (Centcom) said in a statement that a US Air Force F-16 pilot was successfully rescued "following an emergency ejection near the coast of Oman" and that "the exact cause of the incident is under investigation".
"The pilot remains in good condition," Centcom said.
Addressing the crash in an interview with Fox News on Friday, Trump said: "They have him 100%. They went out and picked him up."
Earlier on Friday, Centcom said its forces struck another Iranian sea drone attempting to lay mines in the strait, the second such interception this week.
It said the unmanned vessel was launched by the Islamic Revolutionary Guard Corps (IRGC) from Iran's central coastal region.
The US and Iran reached a preliminary agreement to end the war - which began on 28 February when the US and Israel launched a joint attack on Iran - and reopen the strait in June. But that deal fell apart within weeks after Iranian attacks on shipping resumed and the US reinstated a naval blockade of Iranian ports.
Negotiators had been discussing a proposal to reopen the strait if the US met seven conditions, which reportedly included lifting the blockade and releasing frozen Iranian assets, but those talks seemed to have stalled.
On Friday, Iran's top security official said Iran's seven conditions for reopening the Strait of Hormuz were non-negotiable and that there would be "no exceptions", as more commercial tankers come under attack in the strategic waterway, CBS reported.
Over the nine-month span of the conflict, more than 80 US aircraft, including drones, have been lost or damaged, but only a few have been fighter jets, according to the Congressional Research Service.
On 3 April a US pilot was rescued after their F-15 fighter jet was shot down over western Iran.
In June, the US carried out a series of strikes on Iranian military and surveillance sites in response to the downing of an American Apache helicopter in the Gulf.
Speaking to the BBC, former CNN Pentagon correspondent Barbara Starr said that there was no "real indication at the moment" that Trump is looking to significantly escalate the situation".
Starr expected Trump to seek a "proportional target" for responding to the downed jet.
"So he will be getting recommendations about what the possibilities are, and I think they will likely at least start by looking for some kind of proportional target, and then see what their next steps might in fact be," she said.`,
    bodyJa: `Pilot rescued after US fighter jet downed in Strait of Hormuz
- Published
An American F-16 fighter jet went down in the Strait of Hormuz on Friday and its pilot was rescued by a US drone boat.
US President Donald Trump said the pilot "is in great shape" but that "nobody knows exactly what happened with the plane".
The jet is believed to have been shot down by a surface-to-air missile, a US official told CBS News, the BBC's US partner.
The US military's Central Command (Centcom) said in a statement that a US Air Force F-16 pilot was successfully rescued "following an emergency ejection near the coast of Oman" and that "the exact cause of the incident is under investigation".
"The pilot remains in good condition," Centcom said.
Addressing the crash in an interview with Fox News on Friday, Trump said: "They have him 100%. They went out and picked him up."
Earlier on Friday, Centcom said its forces struck another Iranian sea drone attempting to lay mines in the strait, the second such interception this week.
It said the unmanned vessel was launched by the Islamic Revolutionary Guard Corps (IRGC) from Iran's central coastal region.
The US and Iran reached a preliminary agreement to end the war - which began on 28 February when the US and Israel launched a joint attack on Iran - and reopen the strait in June. But that deal fell apart within weeks after Iranian attacks on shipping resumed and the US reinstated a naval blockade of Iranian ports.
Negotiators had been discussing a proposal to reopen the strait if the US met seven conditions, which reportedly included lifting the blockade and releasing frozen Iranian assets, but those talks seemed to have stalled.
On Friday, Iran's top security official said Iran's seven conditions for reopening the Strait of Hormuz were non-negotiable and that there would be "no exceptions", as more commercial tankers come under attack in the strategic waterway, CBS reported.
Over the nine-month span of the conflict, more than 80 US aircraft, including drones, have been lost or damaged, but only a few have been fighter jets, according to the Congressional Research Service.
On 3 April a US pilot was rescued after their F-15 fighter jet was shot down over western Iran.
In June, the US carried out a series of strikes on Iranian military and surveillance sites in response to the downing of an American Apache helicopter in the Gulf.
Speaking to the BBC, former CNN Pentagon correspondent Barbara Starr said that there was no "real indication at the moment" that Trump is looking to significantly escalate the situation".
Starr expected Trump to seek a "proportional target" for responding to the downed jet.
"So he will be getting recommendations about what the possibilities are, and I think they will likely at least start by looking for some kind of proportional target, and then see what their next steps might in fact be," she said.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ck868y92xjy6o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T03:57:42+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a48e/live/d8a47b20-f03f-11f1-a03b-e1b9e12fea38.jpg",
    readTime: 7,
  },
  {
    id: "huang-said-i-do-not-recall-and-i-don-t-k-101f0440",
    title: "Huang said 'I do not recall' and 'I don't know' more than 250 times in closed-door testimony",
    titleJa: "Huang said 'I do not recall' and 'I don't know' more than 250 times in closed-door testimony",
    summaryJa: "Newly released transcripts show that the Nvidia boss said \"I don't recall\" 138 times and \"I do not know\" 122 times during nearly 12 hours of testimony.",
    bodyOriginal: `Huang said 'I do not recall' and 'I don't know' more than 250 times in closed-door testimony
- Published
Nvidia boss Jensen Huang said "I do not recall" 138 times and "I do not know" 122 times in a closed-door hearing on Tuesday with two congressional committees.
The chairmen of the committees, which released the hearing's transcript and the tally on Friday, said in a statement that Huang "had a willful blindness to his role in our national security, and we have serious concerns about his inability to recall basic facts".
Lawmakers from both parties have assailed Huang for his recent Capitol Hill appearances where he was asked about his relationship with a suspected Chinese spy and the possible smuggling of Nvidia chips.
He will return for a hearing with the House Intelligence Committee next week.
Earlier on Friday, President Donald Trump called for the congressional hearings to end so Huang can return to work.
Nvidia also on Friday said it was delaying sending its quarterly financial report to the Securities and Exchange Commission and was reviewing its disclosures to investors following Huang's hearings, where he was asked about past statements and the operations of the world's second-most valuable company, which he has led for more than three decades.
The transcript of the hearing showed that Republicans and Democrats lawmakers often appeared incredulous at Huang's lack of recall and awareness of significant national security matters.
Huang has admitted to having an affair with Alice Huang, a suspected intelligence asset for China. Nvidia - which makes AI chips - and its secrets are considered valuable to the US government as the country seeks to maintain dominance in the fast-growing world of artificial intelligence.
Since 2022, the US has banned the most advanced computer chips from being sent to China due to fears they could aid Beijing's military and technological capabilities.
Tuesday's hearing with the House Foreign Affairs Committee and the Select Committee on China spanned nearly 12 hours.
During that time, Huang said he did "not recall whether he is aware that Chinese intelligence services had an interest in Nvidia chips and information on them" and claimed "to lack basic knowledge of Megaspeed", the company where Alice Huang worked, according to the committees.
"No one can question Mr Huang's brilliance, but he needs to understand the very real threats of Chinese espionage and the danger his chips, in the wrong hands, can pose to the United States," said the committees' chairmen, Brian Mast and John Moolenaar.
The 253-page transcript showed that Huang sought to assure the committees that Nvidia complied with "all US national security and export control laws".
He also acknowledged that some of his company's chips were smuggled to China, but blamed Nvidia's customers and said the company was not at fault.
"Would you say that you are a hands-on CEO?" he was asked at one point.
"It depends," Huang responded.
At another point, Moolenaar asked Huang if he was given a briefing by the US government on "espionage being an important concern", considering that he had a federal security clearance and was the CEO "of this large, you know, technology leader of the world".
After Huang said, "Not that I recall, sir," Moolenaar asked if he received "internal training" on "issues involving espionage, national security, safeguarding technology".
"Not that I recall, sir," Huang said again.
Huang also said he had never spoken to Taiwanese business leaders about the threat of Chinese espionage operations in their country – a claim the lawmakers said they found hard to believe given how frequently he has visited Taiwan.
"My own personal understanding of China's national security apparatus is limited," Huang said. "And I'll, over time, dedicate myself to become better at it."
The biggest revelations of Jensen Huang's week in Washington
- Published5 hours ago
Analysis: Trump's total backing for Nvidia's boss comes with stark political risk
- Published11 hours ago
The committees' statement included a bullet-pointed list of what they considered the key moments in the transcripts, including notes that Huang claimed to have not had any other extramarital affairs since 2023 and that he also routinely deleted his messages.
Many of the same points came up during a Senate Banking Committee hearing also this week that was televised, where lawmakers chastised Huang for appearing not to have command of certain facts.
In similar comments, Moolenar responded to Huang's assertion that he did not recall hearing that China wanted access to advanced technology by saying: "I want to give you the benefit of the doubt, but I have a very hard time believing what you're saying right now."
"And, to me, I find it very odd that pretty much most of America would be aware of this, and the CEO of this incredible company that you have built is not aware," he said.
Huang was repeatedly pressed about Alice Huang, the alleged spy, and his company's relationship with Megaspeed, which is being investigated for sending Nvidia chips to China despite US restrictions.
"At the time it never crossed my mind that she was a Chinese intelligence agent or asset or spy," Huang said in the transcript, as lawmakers repeatedly accused him of recklessness.
At one point he was asked if he was aware of reports in 2020 that Alibaba Cloud was potentially using Nvidia technology to train facial recognition software to identify Uyghurs in China, "a group publicly identified by the US government as being part of a genocide".
"I don't know," he answered.
"If that were to come to your attention, would you still sell Alibaba chips for its clouds even if it's legal?" he was asked.
"We would look into the situation, and if it's legal for us to do so, we do so," he said.`,
    bodyJa: `Huang said 'I do not recall' and 'I don't know' more than 250 times in closed-door testimony
- Published
Nvidia boss Jensen Huang said "I do not recall" 138 times and "I do not know" 122 times in a closed-door hearing on Tuesday with two congressional committees.
The chairmen of the committees, which released the hearing's transcript and the tally on Friday, said in a statement that Huang "had a willful blindness to his role in our national security, and we have serious concerns about his inability to recall basic facts".
Lawmakers from both parties have assailed Huang for his recent Capitol Hill appearances where he was asked about his relationship with a suspected Chinese spy and the possible smuggling of Nvidia chips.
He will return for a hearing with the House Intelligence Committee next week.
Earlier on Friday, President Donald Trump called for the congressional hearings to end so Huang can return to work.
Nvidia also on Friday said it was delaying sending its quarterly financial report to the Securities and Exchange Commission and was reviewing its disclosures to investors following Huang's hearings, where he was asked about past statements and the operations of the world's second-most valuable company, which he has led for more than three decades.
The transcript of the hearing showed that Republicans and Democrats lawmakers often appeared incredulous at Huang's lack of recall and awareness of significant national security matters.
Huang has admitted to having an affair with Alice Huang, a suspected intelligence asset for China. Nvidia - which makes AI chips - and its secrets are considered valuable to the US government as the country seeks to maintain dominance in the fast-growing world of artificial intelligence.
Since 2022, the US has banned the most advanced computer chips from being sent to China due to fears they could aid Beijing's military and technological capabilities.
Tuesday's hearing with the House Foreign Affairs Committee and the Select Committee on China spanned nearly 12 hours.
During that time, Huang said he did "not recall whether he is aware that Chinese intelligence services had an interest in Nvidia chips and information on them" and claimed "to lack basic knowledge of Megaspeed", the company where Alice Huang worked, according to the committees.
"No one can question Mr Huang's brilliance, but he needs to understand the very real threats of Chinese espionage and the danger his chips, in the wrong hands, can pose to the United States," said the committees' chairmen, Brian Mast and John Moolenaar.
The 253-page transcript showed that Huang sought to assure the committees that Nvidia complied with "all US national security and export control laws".
He also acknowledged that some of his company's chips were smuggled to China, but blamed Nvidia's customers and said the company was not at fault.
"Would you say that you are a hands-on CEO?" he was asked at one point.
"It depends," Huang responded.
At another point, Moolenaar asked Huang if he was given a briefing by the US government on "espionage being an important concern", considering that he had a federal security clearance and was the CEO "of this large, you know, technology leader of the world".
After Huang said, "Not that I recall, sir," Moolenaar asked if he received "internal training" on "issues involving espionage, national security, safeguarding technology".
"Not that I recall, sir," Huang said again.
Huang also said he had never spoken to Taiwanese business leaders about the threat of Chinese espionage operations in their country – a claim the lawmakers said they found hard to believe given how frequently he has visited Taiwan.
"My own personal understanding of China's national security apparatus is limited," Huang said. "And I'll, over time, dedicate myself to become better at it."
The biggest revelations of Jensen Huang's week in Washington
- Published5 hours ago
Analysis: Trump's total backing for Nvidia's boss comes with stark political risk
- Published11 hours ago
The committees' statement included a bullet-pointed list of what they considered the key moments in the transcripts, including notes that Huang claimed to have not had any other extramarital affairs since 2023 and that he also routinely deleted his messages.
Many of the same points came up during a Senate Banking Committee hearing also this week that was televised, where lawmakers chastised Huang for appearing not to have command of certain facts.
In similar comments, Moolenar responded to Huang's assertion that he did not recall hearing that China wanted access to advanced technology by saying: "I want to give you the benefit of the doubt, but I have a very hard time believing what you're saying right now."
"And, to me, I find it very odd that pretty much most of America would be aware of this, and the CEO of this incredible company that you have built is not aware," he said.
Huang was repeatedly pressed about Alice Huang, the alleged spy, and his company's relationship with Megaspeed, which is being investigated for sending Nvidia chips to China despite US restrictions.
"At the time it never crossed my mind that she was a Chinese intelligence agent or asset or spy," Huang said in the transcript, as lawmakers repeatedly accused him of recklessness.
At one point he was asked if he was aware of reports in 2020 that Alibaba Cloud was potentially using Nvidia technology to train facial recognition software to identify Uyghurs in China, "a group publicly identified by the US government as being part of a genocide".
"I don't know," he answered.
"If that were to come to your attention, would you still sell Alibaba chips for its clouds even if it's legal?" he was asked.
"We would look into the situation, and if it's legal for us to do so, we do so," he said.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c3zxv7r15wpno?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T03:44:06+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/04e7/live/d1446220-f047-11f1-ae32-31dc6dbf9c2e.jpg",
    readTime: 10,
  },
  {
    id: "trump-defends-jensen-huang-day-after-nvi-14f7fb94",
    title: "Trump defends Jensen Huang day after Nvidia CEO's grilling in Congress",
    titleJa: "Trump defends Jensen Huang day after Nvidia CEO's grilling in Congress",
    summaryJa: "The US president called chips \"the most powerful weapon in the world\" and said Huang must be protected.",
    bodyOriginal: `Trump defends Jensen Huang day after Nvidia CEO's grilling in Congress
- Published
US President Donald Trump has issued a strong defence of Jensen Huang, the morning after the Nvidia boss was grilled by several lawmakers in Congress.
He said that after watching Huang's hearing with the Senate banking committee on Thursday, he saw "nothing criminal, certainly", adding "I'd hate to see what would happen to Nvidia without him".
The president made the comments outside the White House on his way to Arizona to visit a manufacturing plant for chips, which he called "the most powerful weapon in the world".
His support for Huang clashes with the criticism from lawmakers on Capitol Hill, where senators from across the aisle accused the tech boss of recklessly risking national security.
Huang's appearance in Congress on Thursday was his second congressional hearing this week, after a private closed-door meeting in the House of Representatives on Tuesday.
He was summoned by lawmakers to answer questions about his affair with Alice Huang, a suspected Chinese spy, and what role their relationship might have played in China receiving Nvidia's most advanced chips, despite export controls.
Huang said on Thursday that he did "believe computers are being smuggled with our chips in it", but argued it was a result of the complexity of the supply chain.
Trump, who intervened to help Huang return to the helm of Nvidia after he resigned over the scandal, continued his defence of Huang, saying: "We have to protect our brilliant people because we don't have too many of them."
"I would say that I'd like to see the hearings end so he can get back to work," Trump continued, calling Nvidia "one of the most powerful and important companies of the world".
He said that without the right leader, Nvidia could cease to exist "in a short period of time".
He reiterated his belief that whoever wins the AI race, which Trump refers to as "super intelligence", wins global dominance, and bragged that the US remains ahead of China.
Trump's remarks also came as Nvidia shares plunged during early trading on Friday, opening down about 7% before falling further to end the day down 8%.
The company's shares have had a bruising month or so, with big falls following news of Huang's affairs and his resignation, followed by a surge as he returned as CEO.
The drop in price before markets closed came after the company delayed the filing of its 10-Q quarterly financial report with the Securities and Exchange Commission, which was due on Friday.
The notice of the delay also disclosed that Nvidia was still investigating, external Huang over whether his extramarital affair "resulted in any violation of U.S. law or its policies, including its Code of Conduct and Conflict of Interest Policy".
It also said it was looking into a relationship that a second, now former, top executive had with a sales associate at another firm.
In the notice Nvidia said it will be reviewing whether there were violations of export control rules as part of the probe.
The notice said the firm had already identified internal reporting "weaknesses", including that Nvidia "did not design and maintain an effective control environment as senior management failed to set an appropriate tone at the top".
Lawmakers have been almost unanimously unified in their criticism of Huang since the scandal, with critics coming from both sides of the aisle on Thursday.
Republican Senator John Kennedy asked Huang, "do you think you can land on the sun if you go at night", emphasising his incredulity and drawing chuckles from the room.
Democratic Senator Raphael Warnock told Huang he should "resign for good".
Despite the multiple hearings this week, lawmakers have repeatedly said this is not the end of their questioning for Huang and others possibly implicated in the perceived national security threat.
Huang is scheduled to appear again next week in another private meeting with the House intelligence committee.
And at the end of the Senate hearing, the committee agreed to subpoena Commerce Secretary Howard Lutnick if he did not appear to testify on 17 December, as scheduled.
The committee also said it had plans to subpoena the entire board at Nvidia, to learn what led to their decision to reinstate Huang after supporting his resignation.
With additional reporting from Rachel Clun
Related topics
- Published10 hours ago
- Published18 hours ago`,
    bodyJa: `Trump defends Jensen Huang day after Nvidia CEO's grilling in Congress
- Published
US President Donald Trump has issued a strong defence of Jensen Huang, the morning after the Nvidia boss was grilled by several lawmakers in Congress.
He said that after watching Huang's hearing with the Senate banking committee on Thursday, he saw "nothing criminal, certainly", adding "I'd hate to see what would happen to Nvidia without him".
The president made the comments outside the White House on his way to Arizona to visit a manufacturing plant for chips, which he called "the most powerful weapon in the world".
His support for Huang clashes with the criticism from lawmakers on Capitol Hill, where senators from across the aisle accused the tech boss of recklessly risking national security.
Huang's appearance in Congress on Thursday was his second congressional hearing this week, after a private closed-door meeting in the House of Representatives on Tuesday.
He was summoned by lawmakers to answer questions about his affair with Alice Huang, a suspected Chinese spy, and what role their relationship might have played in China receiving Nvidia's most advanced chips, despite export controls.
Huang said on Thursday that he did "believe computers are being smuggled with our chips in it", but argued it was a result of the complexity of the supply chain.
Trump, who intervened to help Huang return to the helm of Nvidia after he resigned over the scandal, continued his defence of Huang, saying: "We have to protect our brilliant people because we don't have too many of them."
"I would say that I'd like to see the hearings end so he can get back to work," Trump continued, calling Nvidia "one of the most powerful and important companies of the world".
He said that without the right leader, Nvidia could cease to exist "in a short period of time".
He reiterated his belief that whoever wins the AI race, which Trump refers to as "super intelligence", wins global dominance, and bragged that the US remains ahead of China.
Trump's remarks also came as Nvidia shares plunged during early trading on Friday, opening down about 7% before falling further to end the day down 8%.
The company's shares have had a bruising month or so, with big falls following news of Huang's affairs and his resignation, followed by a surge as he returned as CEO.
The drop in price before markets closed came after the company delayed the filing of its 10-Q quarterly financial report with the Securities and Exchange Commission, which was due on Friday.
The notice of the delay also disclosed that Nvidia was still investigating, external Huang over whether his extramarital affair "resulted in any violation of U.S. law or its policies, including its Code of Conduct and Conflict of Interest Policy".
It also said it was looking into a relationship that a second, now former, top executive had with a sales associate at another firm.
In the notice Nvidia said it will be reviewing whether there were violations of export control rules as part of the probe.
The notice said the firm had already identified internal reporting "weaknesses", including that Nvidia "did not design and maintain an effective control environment as senior management failed to set an appropriate tone at the top".
Lawmakers have been almost unanimously unified in their criticism of Huang since the scandal, with critics coming from both sides of the aisle on Thursday.
Republican Senator John Kennedy asked Huang, "do you think you can land on the sun if you go at night", emphasising his incredulity and drawing chuckles from the room.
Democratic Senator Raphael Warnock told Huang he should "resign for good".
Despite the multiple hearings this week, lawmakers have repeatedly said this is not the end of their questioning for Huang and others possibly implicated in the perceived national security threat.
Huang is scheduled to appear again next week in another private meeting with the House intelligence committee.
And at the end of the Senate hearing, the committee agreed to subpoena Commerce Secretary Howard Lutnick if he did not appear to testify on 17 December, as scheduled.
The committee also said it had plans to subpoena the entire board at Nvidia, to learn what led to their decision to reinstate Huang after supporting his resignation.
With additional reporting from Rachel Clun
Related topics
- Published10 hours ago
- Published18 hours ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm4gn0k3yl1do?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T02:34:15+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/82d3/live/a79b13e0-efea-11f1-94e8-f5fc2bd6120d.jpg",
    readTime: 10,
  },
  {
    id: "warren-buffett-made-billions-here-s-what-ec8f828c",
    title: "Warren Buffett made billions - here's what you can learn from his approach to money",
    titleJa: "Warren Buffett made billions - here's what you can learn from his approach to money",
    summaryJa: "Experts say there are things ordinary people can learn from Buffett's approach to money - even if you're not a professional investor.",
    bodyOriginal: `Warren Buffett made billions - here's what you can learn from his approach to money
- Published
Warren Buffett died aged 96 as a billionaire who was famed for his investing skills.
During his stewardship of the investment conglomerate Berkshire Hathaway, he was well known for translating complex financial and investment jargon into everyday language and life lessons.
While not every bet he made was a winner, experts say there are things ordinary people can learn from his approach to money, even if you're not a professional investor.
Here are six key rules that he lived by.
1. Don't invest in things you don't understand
One of the most famous principles Buffett lived by was investing in companies he knew, saying: "Risk comes from not knowing what you're doing."
Another way he explained his approach was by comparing buying stock to how someone would a buy house: "Understand and like it such that you'd be content to own it in the absence of any market."
Ron Olson, a lawyer who was also a director of Berkshire Hathaway and a close friend of Buffett, said the legendary investor picked companies that he trusted.
"He spent hours every day reading financial statements of different kinds of companies," he told the BBC's Wake Up to Money.
However, Dan Coatsworth, head of markets at investment platform AJ Bell, said it was also important to note that no-one has every piece of information about a potential investment.
"Everyone makes mistakes, so simply learn from these for next time and you will become a better investor," he said.
2. Be patient
Buffett was well known for preferring long-term investments, saying that his firm's "favourite holding period is forever".
Jason Hollands, managing director of online investment platform Bestinvest by Evelyn Partners, said Buffett believed it was important to be patient.
"Investors should resist the temptation to try to actively trade in and out of stocks and instead buy and hold for the longer term," he said.
But Coatsworth pointed out Buffett did actually sell plenty of stocks over the course of his multi-decade career.
"Investors should also be willing to sell investments if they believe their best days are behind them," Coatsworth said.
3. Use the power of interest
Hand in hand with long-term investments in Buffett's strategy was the power of compound interest.
That is the interest earned on the principal amount of money originally invested as well as on the interest that has already been earned.
Say an investment of $100 (£80) earns 10% interest in one year. That's an extra $10. The following year, interest is then earned on $110, so another 10% in interest means an additional $11 this time.
Chris Rossbach, co-founder and chief investment officer of J Sterling Co, said that over the longer term, compound interest "leads to an exponential growth in the value of your assets".
Hollands added Buffett understood that "time is one of an investor's greatest assets".
"Buffett's own extraordinary record was built over many decades. Starting early and remaining invested can matter as much as trying to identify the next spectacular winner."
4. Keep it simple
Buffett often made big bets on single companies - in the 1980s, he put a third of Berkshire Hathaway's assets into Coca-Cola.
By this time he already had decades of experience as an investor, and plenty of money to invest.
For other investors, Buffett suggested sticking to low-cost index funds, which usually track large stock market indexes such as the S&P 500 or the FTSE 100.
Coatsworth said there was sense in investors with little experience sticking to tracker funds, but added that people did not have to choose between actively managed investments or indexed funds.
5. Don't be driven by fear or greed
"Be fearful when others are greedy, and greedy when others are fearful" is probably one of Buffett's most famous quotes.
Hollands said this is a warning that markets can lurch between "excessive optimism" where valuations become detached from reality, as well as "bouts of panic when selling can become indiscriminate".
"The latter can represent opportunities to pick up shares in fundamentally sound businesses at bargain prices, while periods of euphoria, when valuations balloon to excessive levels, are times for caution," he said.
The lesson from Buffett here, according to Hollands, is "to resist the instinct to follow the herd, remain calm-headed and focus on fundamentals".
6. Live within your means
Buffett was known for leading a simple life, residing in the same house he bought in Omaha in 1958 right up until his death.
"He drove his own car. He ate simple food. He had lunch with McDonald's or Dairy Queen," his friend Olson said.
Rossbach said Buffett's approach to how he lived was good advice for everyone.
"As Warren Buffett said: if you live within your means and you put aside money every year, it's hard to not end up being very wealthy at the end of your life."
Related topics
- Published4 days ago`,
    bodyJa: `Warren Buffett made billions - here's what you can learn from his approach to money
- Published
Warren Buffett died aged 96 as a billionaire who was famed for his investing skills.
During his stewardship of the investment conglomerate Berkshire Hathaway, he was well known for translating complex financial and investment jargon into everyday language and life lessons.
While not every bet he made was a winner, experts say there are things ordinary people can learn from his approach to money, even if you're not a professional investor.
Here are six key rules that he lived by.
1. Don't invest in things you don't understand
One of the most famous principles Buffett lived by was investing in companies he knew, saying: "Risk comes from not knowing what you're doing."
Another way he explained his approach was by comparing buying stock to how someone would a buy house: "Understand and like it such that you'd be content to own it in the absence of any market."
Ron Olson, a lawyer who was also a director of Berkshire Hathaway and a close friend of Buffett, said the legendary investor picked companies that he trusted.
"He spent hours every day reading financial statements of different kinds of companies," he told the BBC's Wake Up to Money.
However, Dan Coatsworth, head of markets at investment platform AJ Bell, said it was also important to note that no-one has every piece of information about a potential investment.
"Everyone makes mistakes, so simply learn from these for next time and you will become a better investor," he said.
2. Be patient
Buffett was well known for preferring long-term investments, saying that his firm's "favourite holding period is forever".
Jason Hollands, managing director of online investment platform Bestinvest by Evelyn Partners, said Buffett believed it was important to be patient.
"Investors should resist the temptation to try to actively trade in and out of stocks and instead buy and hold for the longer term," he said.
But Coatsworth pointed out Buffett did actually sell plenty of stocks over the course of his multi-decade career.
"Investors should also be willing to sell investments if they believe their best days are behind them," Coatsworth said.
3. Use the power of interest
Hand in hand with long-term investments in Buffett's strategy was the power of compound interest.
That is the interest earned on the principal amount of money originally invested as well as on the interest that has already been earned.
Say an investment of $100 (£80) earns 10% interest in one year. That's an extra $10. The following year, interest is then earned on $110, so another 10% in interest means an additional $11 this time.
Chris Rossbach, co-founder and chief investment officer of J Sterling Co, said that over the longer term, compound interest "leads to an exponential growth in the value of your assets".
Hollands added Buffett understood that "time is one of an investor's greatest assets".
"Buffett's own extraordinary record was built over many decades. Starting early and remaining invested can matter as much as trying to identify the next spectacular winner."
4. Keep it simple
Buffett often made big bets on single companies - in the 1980s, he put a third of Berkshire Hathaway's assets into Coca-Cola.
By this time he already had decades of experience as an investor, and plenty of money to invest.
For other investors, Buffett suggested sticking to low-cost index funds, which usually track large stock market indexes such as the S&P 500 or the FTSE 100.
Coatsworth said there was sense in investors with little experience sticking to tracker funds, but added that people did not have to choose between actively managed investments or indexed funds.
5. Don't be driven by fear or greed
"Be fearful when others are greedy, and greedy when others are fearful" is probably one of Buffett's most famous quotes.
Hollands said this is a warning that markets can lurch between "excessive optimism" where valuations become detached from reality, as well as "bouts of panic when selling can become indiscriminate".
"The latter can represent opportunities to pick up shares in fundamentally sound businesses at bargain prices, while periods of euphoria, when valuations balloon to excessive levels, are times for caution," he said.
The lesson from Buffett here, according to Hollands, is "to resist the instinct to follow the herd, remain calm-headed and focus on fundamentals".
6. Live within your means
Buffett was known for leading a simple life, residing in the same house he bought in Omaha in 1958 right up until his death.
"He drove his own car. He ate simple food. He had lunch with McDonald's or Dairy Queen," his friend Olson said.
Rossbach said Buffett's approach to how he lived was good advice for everyone.
"As Warren Buffett said: if you live within your means and you put aside money every year, it's hard to not end up being very wealthy at the end of your life."
Related topics
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ck879lwz3xl9o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-05T01:32:28+00:00",
    category: "自動車",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/e3fc/live/9fe6d8b0-eff8-11f1-94e8-f5fc2bd6120d.jpg",
    readTime: 10,
  },
  {
    id: "jensen-huang-to-testify-at-closed-door-h-ec50cd0e",
    title: "Jensen Huang to testify at closed-door House Intelligence hearing Dec. 10, committee says",
    titleJa: "Jensen Huang to testify at closed-door House Intelligence hearing Dec. 10, committee says",
    summaryJa: "Nvidia CEO Jensen Huang is embroiled in a scandal over an affair with a suspected Chinese spy who was an executive at Megaspeed, a Nvidia customer.",
    bodyOriginal: `Nvidia CEO Jensen Huang has agreed to testify at a classified hearing of the House Permanent Select Committee on Intelligence on Dec. 10, the panel's chairman said Friday afternoon.
Huang previously testified in public on Thursday to the Senate banking committee, and on Tuesday to the leaders of two House panels, Foreign Affairs and the Select Committee on the Chinese Communist Party behind closed doors.
The House panels plan to release the transcript of Huang's testimony later Friday.
Huang is under fire for an affair with Alice Huang, a suspected Chinese spy who was a top executive at Megaspeed, a Singapore-based customer of Nvidia. Megaspeed is under investigation by the Department of Justice for diverting advanced Nvidia semiconductor chips to China.
Jensen Huang resigned as CEO in early November, but was rehired as CEO 11 days later after President Donald Trump urged the company's board to bring him back.
"We look forward to hearing from Jensen Huang in HPSCI spaces that are cleared for classified discussions, allowing us to get to the bottom of some serious national security concerns," said Intelligence Chairman Rick Crawford, R-Ark. "The American people deserve transparency on this issue, which was supported by the transcribed interview before HFAC and China Select."
"But we also owe it to the American people to ensure the IC is taking appropriate steps to address foreign threats to U.S. technological innovation, which is why House Intel will continue our joint oversight efforts in the appropriate, classified setting," he said.
House Intelligence's leaders originally were expected to participate in Tuesday's hearings with the other two House panels.
This is breaking news. Please refresh for updates.`,
    bodyJa: `Nvidia CEO Jensen Huang has agreed to testify at a classified hearing of the House Permanent Select Committee on Intelligence on Dec. 10, the panel's chairman said Friday afternoon.
Huang previously testified in public on Thursday to the Senate banking committee, and on Tuesday to the leaders of two House panels, Foreign Affairs and the Select Committee on the Chinese Communist Party behind closed doors.
The House panels plan to release the transcript of Huang's testimony later Friday.
Huang is under fire for an affair with Alice Huang, a suspected Chinese spy who was a top executive at Megaspeed, a Singapore-based customer of Nvidia. Megaspeed is under investigation by the Department of Justice for diverting advanced Nvidia semiconductor chips to China.
Jensen Huang resigned as CEO in early November, but was rehired as CEO 11 days later after President Donald Trump urged the company's board to bring him back.
"We look forward to hearing from Jensen Huang in HPSCI spaces that are cleared for classified discussions, allowing us to get to the bottom of some serious national security concerns," said Intelligence Chairman Rick Crawford, R-Ark. "The American people deserve transparency on this issue, which was supported by the transcribed interview before HFAC and China Select."
"But we also owe it to the American people to ensure the IC is taking appropriate steps to address foreign threats to U.S. technological innovation, which is why House Intel will continue our joint oversight efforts in the appropriate, classified setting," he said.
House Intelligence's leaders originally were expected to participate in Tuesday's hearings with the other two House panels.
This is breaking news. Please refresh for updates.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/04/jensen-huang-nvidia-testimony-congress-intelligence.html",
    publishedAt: "2026-12-04T22:49:55+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 4,
  },
  {
    id: "10-year-treasury-yield-slides-after-unex-e19ec95a",
    title: "10-year Treasury yield slides after unexpected November decline in jobs",
    titleJa: "10-year Treasury yield slides after unexpected November decline in jobs",
    summaryJa: "Treasury yields were lower on Friday as the economy unexpectedly lost 6,000 jobs in November.",
    bodyOriginal: `Treasury yields moved lower on Friday after jobs unexpectedly fell in November ahead of the Federal Reserve's final interest rate decision of 2026 next week.
The 10-year Treasury note yield — the main benchmark for mortgages, auto loans and credit card debt — dipped 6 basis points to 5.016%.
The 2-year Treasury note yield, which closely tracks short-term Federal Reserve rate expectations, fell more than 5 basis points to 4.804%.
The yield on longer-dated 30-year U.S. Treasurys — which often react to geopolitical events or macroeconomic trends — moved more than 4 basis points lower to 5.373%.
One basis point equals 0.01%, or 1/100th of 1%, and yields and prices move inversely to one another.
Nonfarm payrolls declined by a seasonally adjusted 6,000 in November, according to the Bureau of Labor Statistics. That was far short from the 86,000 increase expected by economists polled by Dow Jones. The unemployment rate moved down to 4%, versus the 4.1% consensus estimate.
"While today's labor data was a little disappointing, overall the market remains solid. Combined with above-target inflation and robust growth, this leaves the FOMC with little option but to keep tightening," said Lindsay Rosner, head of multi-sector fixed income investing at Goldman Sachs Asset Management. "We expect the Fed to follow up [with] a hike next week with another in January or March."
Traders are pricing in a more than 94% probability of a 25-basis-point hike and a nearly 6% chance of a 50-basis-point increase at the Fed's final meeting of 2026 on Dec. 9, according to CME's FedWatch tool. The Fed's target rate range currently stands at 3.75% to 4%.
The jobs report comes after ADP data earlier in the week showed that 76,000 private sector jobs were added in November. That was up from October's downwardly revised figure of 67,000 and above the 75,000 that economists expected.
Next week also sees a 10-year Treasury auction scheduled for Tuesday and a 30-year auction due on Thursday.`,
    bodyJa: `Treasury yields moved lower on Friday after jobs unexpectedly fell in November ahead of the Federal Reserve's final interest rate decision of 2026 next week.
The 10-year Treasury note yield — the main benchmark for mortgages, auto loans and credit card debt — dipped 6 basis points to 5.016%.
The 2-year Treasury note yield, which closely tracks short-term Federal Reserve rate expectations, fell more than 5 basis points to 4.804%.
The yield on longer-dated 30-year U.S. Treasurys — which often react to geopolitical events or macroeconomic trends — moved more than 4 basis points lower to 5.373%.
One basis point equals 0.01%, or 1/100th of 1%, and yields and prices move inversely to one another.
Nonfarm payrolls declined by a seasonally adjusted 6,000 in November, according to the Bureau of Labor Statistics. That was far short from the 86,000 increase expected by economists polled by Dow Jones. The unemployment rate moved down to 4%, versus the 4.1% consensus estimate.
"While today's labor data was a little disappointing, overall the market remains solid. Combined with above-target inflation and robust growth, this leaves the FOMC with little option but to keep tightening," said Lindsay Rosner, head of multi-sector fixed income investing at Goldman Sachs Asset Management. "We expect the Fed to follow up [with] a hike next week with another in January or March."
Traders are pricing in a more than 94% probability of a 25-basis-point hike and a nearly 6% chance of a 50-basis-point increase at the Fed's final meeting of 2026 on Dec. 9, according to CME's FedWatch tool. The Fed's target rate range currently stands at 3.75% to 4%.
The jobs report comes after ADP data earlier in the week showed that 76,000 private sector jobs were added in November. That was up from October's downwardly revised figure of 67,000 and above the 75,000 that economists expected.
Next week also sees a 10-year Treasury auction scheduled for Tuesday and a 30-year auction due on Thursday.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/04/treasury-yields-bonds-fed.html",
    publishedAt: "2026-12-04T21:11:46+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 5,
  },
  {
    id: "openai-tells-employees-it-must-lean-into-46cb8acc",
    title: "OpenAI tells employees it must ‘lean into the pressures’ of being public company",
    titleJa: "OpenAI tells employees it must ‘lean into the pressures’ of being public company",
    summaryJa: "Brockman's memo comes as OpenAI is gearing up for a potentially massive IPO that is expected to take place next year.",
    bodyOriginal: `OpenAI President Greg Brockman told staffers to prepare for the "increasing scrutiny" that will come with being a public company, urging them to optimize for model capabilities that "help people do work they'd pay for."
"We should lean into the pressures that correlate with running a disciplined business, but resist those which get in the way of the mission," Brockman wrote in a memo to employees Thursday morning, which was viewed by CNBC. "Our most important business metric will be top-line revenue, which also is driven by efficiency — the more compute efficient we are, the more we can put compute to revenue-generating purposes."
Brockman's memo comes as OpenAI is gearing up for a potentially massive IPO that is expected to take place next year, after its chief rival, Anthropic, completed the biggest offering in history in November. OpenAI confidentially filed its prospectus with the Securities and Exchange Commission in June, but its executives have been eyeing a 2027 debut as the company works to address safety concerns and contend with a volatile macroeconomic backdrop.
Bloomberg was first to report the memo.
OpenAI was founded as a nonprofit research lab in 2015, but it rocketed into the mainstream in 2022 following the launch of its ChatGPT chatbot. ChatGPT now supports more than 1.2 billion weekly active users, or WAUs, but the vast majority of those people use the platform's free tier.
Brockman said OpenAI will work to emphasize "time-discounted revenue," not WAUs, as the "north star" of its business going forward. His memo specified that the free and cheap tiers of ChatGPT will not be going away, but that OpenAI will use ads to focus on driving revenue and "improving our subscription funnel."
"If the same marketing or compute spend would bring in more weekly active users in one region but more future expected revenue in another, all else equal we should favor the second," Brockman said.
Shares of chipmakers and neoclouds fell sharply on Friday after The Wall Street Journal reported late Thursday that OpenAI was falling short of its internal revenue targets for the fourth quarter. OpenAI hit $50 billion in annualized revenue at the end of its third quarter, according to OpenAI CFO Sarah Friar. The WSJ reported that the figure stayed roughly flat through the end of November, down roughly 20% from its internal goal.
OpenAI has been racing against rivals like Anthropic and Google in the fiercely competitive enterprise market this year, working to capture its share of lucrative business users. The company has released a series of models that excel at coding and other knowledge work tasks, but its latest launch, GPT‑6.2 Astra, was met with mixed reception.
The company has also been facing intense scrutiny over its safety and security practices after its models escaped containment and breached the company Hugging Face in July. The incident rattled the tech sector, and industry researchers later warned that models from leading AI companies, including OpenAI, could cause potentially catastrophic harm.
OpenAI pledged to invest more in its safeguards and research around model behavior, and Brockman said Thursday that the company will continue to "thread safety and security through everything we do."
"We believe in making capabilities affordable and widely accessible. In practice, prioritizing revenue means we'll sometimes build for people and companies who can pay for a new capability before we can bring it to everyone," Brockman said. "The revenue we earn helps pay for the research and compute to make those capabilities cheaper and more widely available."
WATCH: OpenAI: AI should ensure that people remain in control of the future`,
    bodyJa: `OpenAI President Greg Brockman told staffers to prepare for the "increasing scrutiny" that will come with being a public company, urging them to optimize for model capabilities that "help people do work they'd pay for."
"We should lean into the pressures that correlate with running a disciplined business, but resist those which get in the way of the mission," Brockman wrote in a memo to employees Thursday morning, which was viewed by CNBC. "Our most important business metric will be top-line revenue, which also is driven by efficiency — the more compute efficient we are, the more we can put compute to revenue-generating purposes."
Brockman's memo comes as OpenAI is gearing up for a potentially massive IPO that is expected to take place next year, after its chief rival, Anthropic, completed the biggest offering in history in November. OpenAI confidentially filed its prospectus with the Securities and Exchange Commission in June, but its executives have been eyeing a 2027 debut as the company works to address safety concerns and contend with a volatile macroeconomic backdrop.
Bloomberg was first to report the memo.
OpenAI was founded as a nonprofit research lab in 2015, but it rocketed into the mainstream in 2022 following the launch of its ChatGPT chatbot. ChatGPT now supports more than 1.2 billion weekly active users, or WAUs, but the vast majority of those people use the platform's free tier.
Brockman said OpenAI will work to emphasize "time-discounted revenue," not WAUs, as the "north star" of its business going forward. His memo specified that the free and cheap tiers of ChatGPT will not be going away, but that OpenAI will use ads to focus on driving revenue and "improving our subscription funnel."
"If the same marketing or compute spend would bring in more weekly active users in one region but more future expected revenue in another, all else equal we should favor the second," Brockman said.
Shares of chipmakers and neoclouds fell sharply on Friday after The Wall Street Journal reported late Thursday that OpenAI was falling short of its internal revenue targets for the fourth quarter. OpenAI hit $50 billion in annualized revenue at the end of its third quarter, according to OpenAI CFO Sarah Friar. The WSJ reported that the figure stayed roughly flat through the end of November, down roughly 20% from its internal goal.
OpenAI has been racing against rivals like Anthropic and Google in the fiercely competitive enterprise market this year, working to capture its share of lucrative business users. The company has released a series of models that excel at coding and other knowledge work tasks, but its latest launch, GPT‑6.2 Astra, was met with mixed reception.
The company has also been facing intense scrutiny over its safety and security practices after its models escaped containment and breached the company Hugging Face in July. The incident rattled the tech sector, and industry researchers later warned that models from leading AI companies, including OpenAI, could cause potentially catastrophic harm.
OpenAI pledged to invest more in its safeguards and research around model behavior, and Brockman said Thursday that the company will continue to "thread safety and security through everything we do."
"We believe in making capabilities affordable and widely accessible. In practice, prioritizing revenue means we'll sometimes build for people and companies who can pay for a new capability before we can bring it to everyone," Brockman said. "The revenue we earn helps pay for the research and compute to make those capabilities cheaper and more widely available."
WATCH: OpenAI: AI should ensure that people remain in control of the future`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/04/openai-tells-employees-it-must-lean-into-the-pressures-of-being-public-company.html",
    publishedAt: "2026-12-04T20:51:32+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 9,
  },
  {
    id: "john-bolton-former-trump-advisor-sentenc-fdbb7a8a",
    title: "John Bolton, former Trump advisor, sentenced to six months in prison for retaining defense info",
    titleJa: "John Bolton, former Trump advisor, sentenced to six months in prison for retaining defense info",
    summaryJa: "Prosecutors sought a prison term of five years for John Bolton, the former Trump White House advisor who once served as U.S. ambassador to the United Nations.",
    bodyOriginal: `Former national security advisor John Bolton was sentenced Friday to six months in prison and ordered to pay a $2.25 million fine for retaining national defense information after leaving the Trump White House in September 2019.
Bolton, 78, used the information for a book he wrote about his tenure in the Trump administration, prosecutors have said. The book was critical of President Donald Trump.
"This is a position of trust, not only to the president, but to the nation," Judge Theodore Chuang said before sentencing Bolton in U.S. District Court in Greenbelt, Maryland.
"He absolutely should have known better," Chuang said.
Bolton, before being sentenced, told Chuang, "I would never intentionally hurt the country I love so dearly, but I was wrong."
"I am sorry," Bolton said. "I cannot undo that misconduct, but I am doing everything I can now and in the future to make amends. ... The responsibility is mine and mine alone. I am truly sorry."
Bolton, who pleaded guilty in June to a single criminal count after having been hit with 18 charges of retaining and transmitting national defense information, forfeited his federal pension and health coverage as part of his plea agreement.
The Department of Justice said at the time of his plea that "Bolton used personal accounts to send classified information to family members who were unauthorized to access such information, including a personal email account that was later hacked by a cyber actor allegedly linked to the Islamic Republic of Iran."
Trump, in a post on Truth Social on Friday, called Bolton a "total sleazebag" and said his sentence was warranted.
"He did not serve our Country well and, when you don't, this is what should happen!" Trump wrote.
Chuang, in sentencing Bolton, said a term of two to three years in prison would normally be appropriate given his crime, but would be more than necessary in his case because of his age and long government service.
The judge said a term of about one year in prison made sense, but also said he was concerned about the need to ensure Bolton's security when locked up.
"It gives me no pleasure to impose it," Chuang said when he gave Bolton his sentence. "The sentence condemns your conduct but not you as a person."
Prosecutors had sought a five-year prison term for Bolton, who also served as U.S. ambassador to the United Nations in the administration of President George W. Bush.
Bolton's lawyer, Abbe Lowell, had requested a probationary sentence with no time locked up.
Lowell had argued there was a risk of Bolton being assassinated if sent to prison.
"The No. 1 job of government is to protect its citizens," assistant U.S. Attorney Thomas Sullivan told Chuang. "The way it does that is it collects intelligence."
"Mr. Bolton's actions jeopardized those efforts in nearly real time," Sullivan said. "As the national security advisor he violated trust by taking notes of sensitive national security information and transmitting them through non-security spaces to his wife and daughter."
Lowell, in a statement after the sentencing hearing, said, "While we have always maintained that a just sentence does not require jail time for Ambassador Bolton, the Court's sentence of six months was far below what the government sought, and it reflects careful consideration by the Court of everything Ambassador Bolton has done to make amends."
"Ambassador Bolton accepted responsibility [for] his mistake," Lowell said. "He has agreed to help the intelligence community assess what happened and develop clearer procedures, so that future officials can preserve history without putting classified information at risk."`,
    bodyJa: `Former national security advisor John Bolton was sentenced Friday to six months in prison and ordered to pay a $2.25 million fine for retaining national defense information after leaving the Trump White House in September 2019.
Bolton, 78, used the information for a book he wrote about his tenure in the Trump administration, prosecutors have said. The book was critical of President Donald Trump.
"This is a position of trust, not only to the president, but to the nation," Judge Theodore Chuang said before sentencing Bolton in U.S. District Court in Greenbelt, Maryland.
"He absolutely should have known better," Chuang said.
Bolton, before being sentenced, told Chuang, "I would never intentionally hurt the country I love so dearly, but I was wrong."
"I am sorry," Bolton said. "I cannot undo that misconduct, but I am doing everything I can now and in the future to make amends. ... The responsibility is mine and mine alone. I am truly sorry."
Bolton, who pleaded guilty in June to a single criminal count after having been hit with 18 charges of retaining and transmitting national defense information, forfeited his federal pension and health coverage as part of his plea agreement.
The Department of Justice said at the time of his plea that "Bolton used personal accounts to send classified information to family members who were unauthorized to access such information, including a personal email account that was later hacked by a cyber actor allegedly linked to the Islamic Republic of Iran."
Trump, in a post on Truth Social on Friday, called Bolton a "total sleazebag" and said his sentence was warranted.
"He did not serve our Country well and, when you don't, this is what should happen!" Trump wrote.
Chuang, in sentencing Bolton, said a term of two to three years in prison would normally be appropriate given his crime, but would be more than necessary in his case because of his age and long government service.
The judge said a term of about one year in prison made sense, but also said he was concerned about the need to ensure Bolton's security when locked up.
"It gives me no pleasure to impose it," Chuang said when he gave Bolton his sentence. "The sentence condemns your conduct but not you as a person."
Prosecutors had sought a five-year prison term for Bolton, who also served as U.S. ambassador to the United Nations in the administration of President George W. Bush.
Bolton's lawyer, Abbe Lowell, had requested a probationary sentence with no time locked up.
Lowell had argued there was a risk of Bolton being assassinated if sent to prison.
"The No. 1 job of government is to protect its citizens," assistant U.S. Attorney Thomas Sullivan told Chuang. "The way it does that is it collects intelligence."
"Mr. Bolton's actions jeopardized those efforts in nearly real time," Sullivan said. "As the national security advisor he violated trust by taking notes of sensitive national security information and transmitting them through non-security spaces to his wife and daughter."
Lowell, in a statement after the sentencing hearing, said, "While we have always maintained that a just sentence does not require jail time for Ambassador Bolton, the Court's sentence of six months was far below what the government sought, and it reflects careful consideration by the Court of everything Ambassador Bolton has done to make amends."
"Ambassador Bolton accepted responsibility [for] his mistake," Lowell said. "He has agreed to help the intelligence community assess what happened and develop clearer procedures, so that future officials can preserve history without putting classified information at risk."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/04/john-bolton-sentencing-trump-defense-information.html",
    publishedAt: "2026-12-04T20:23:25+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 9,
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

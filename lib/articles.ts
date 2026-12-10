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
    id: "lawmakers-slam-nvidia-ceo-jensen-huang-a-b06202cd",
    title: "Lawmakers slam Nvidia CEO Jensen Huang after closed-door hearing",
    titleJa: "Lawmakers slam Nvidia CEO Jensen Huang after closed-door hearing",
    summaryJa: "Lawmakers on the House Intelligence Committee said they didn't like what they hard from Nvidia's Jensen Huang in his closed-door testimony.",
    bodyOriginal: `Republican House lawmakers on Thursday slammed Nvidia CEO Jensen Huang after a closed-door, classified hearing on Capitol Hill.
"I'm saddened by his answers," Rep. Pat Fallon, R-Texas, a member of the House Permanent Select Committee on Intelligence, which held the hearing, told reporters as it wrapped up. "I don't think he should be CEO."
"I was hoping to come out of this and be less concerned, and I'm not less concerned," Rep. Dan Crenshaw, R-Texas, told reporters.
Huang appeared before the committee as lawmakers hoped to get more answers in a classified setting about his relationship with suspected Chinese spy Alice Huang and the alleged diversion of his company's advanced artificial intelligence chips to China.
But many said they left the hearing unsatisfied.
"We still don't know precisely who Alice Huang is. She's called a spy. She had contact apparently with the MSS. The answer to that question is unknown," Rep. Jim Himes, D-Conn., the top Democrat on the House intelligence committee, told reporters, referring to China's spy agency, the Ministry of State Security.
Thursday was Huang's third appearance before a congressional committee in 10 days, as lawmakers probe his affair with Alice Huang and the alleged diversion of advanced Nvidia chips to China via Megaspeed, the Singapore-based company that formerly employed. Alice Huang.
"The previous hearings and what we just learned today show us two really important things. Number one, our ability to protect our supply chains, especially in this critical area of chips, is about as leaky as it can get," Himes said.
Huang apologizes for affair
In written testimony for the hearing, Huang acknowledged his affair with a suspected Chinese spy was "a serious personal mistake" that "reflected poor judgement about security."
"So did my handling of my devices. I did not protect them the way the leader of a company like NVIDIA must. I have seen no evidence that they were compromised, but that is not the standard. The standard is that it should never have been a question. I should have been more careful," Huang wrote, according to a copy of the testimony obtained by CNBC.
In his testimony, Huang also acknowledged he held security clearances in the past — a key point for lawmakers trying to determine what kind of national security secrets Huang might have had access to. In closed door and public testimony, Huang has been vague about whether he currently holds a security clearance and when he last held one.
"I am working with my team to understand the processes by which they were obtained and maintained. We need to strengthen these processes, and we are committed to getting this right," Huang said.
House Foreign Affairs Committee ranking member Gregory Meeks, D-N.Y., told MS NOW on Dec. 4 that Huang held a top-secret security clearance until November.
Huang's written testimony also introduced a new program in which Nvidia would retain the ownership of AI systems used by smaller cloud providers that may have been allowing Chinese companies to rent access in violation of U.S. export controls.
He said Nvidia planned to adopt an "end-to-end compliance business model" for smaller cloud providers that includes software chip tracking that the company calls Fleet Intelligence.
"Under this model, NVIDIA will supply complete, integrated computer systems and retain ownership of them for their entire useful life, giving us visibility into where every system is and who is using it," Huang said. These providers would be required to disclose their end customers to Nvidia.
It's a shift from his previous statements and Nvidia's traditional business model, in which it sells chips to computer makers that build servers to sell outright to the cloud providers, although Nvidia has experimented with alternative business models with chip financing. In July, Chief Financial Officer Colette Kress announced a program in which Nvidia would help finance smaller cloud providers to purchase Nvidia systems in exchange for revenue sharing.
Huang said in testimony last week, when he appeared before lawmakers twice, that it is difficult to impose chip tracking on end users, but that Nvidia is trying. Nvidia's ownership of the chips could allow it to require the software it needs to track where its GPUs are.
Lawmakers want answers on national security
Huang, who in testimony before House committees last week said "I do not recall" nearly 140 times, and "I don't know" more than 120 times, faced new questions following the release of contradictory testimony from Nvidia general counsel Tim Teter, new federal criminal charges related to chip smuggling, and the company's disclosure of multiple government investigations.
Rep. Raja Krishnamoorthi, a member of the House intelligence panel, said on CNBC's "Squawk Box" Thursday that he hoped for answers on what was said between Huang and Alice Huang, a former Megaspeed executive, about trade and national security secrets. Megaspeed is the Singapore-based company at the heart of the Huang scandal.
He said he also wants to know whether Alice Huang might have sought to influence President Donald Trump's export control policy through the Nvidia CEO.
"He was a close advisor to the president as well. That is an area of inquiry that I don't think has yielded a lot of answers at this point, and I think that we have to delve much more deeply into that and figure out what's the damage done from this whole affair to our national security," Krishnamoorthi said.
— Seema Mody, Karen James Sloan and Irit Skulnik contributed to this report.`,
    bodyJa: `Republican House lawmakers on Thursday slammed Nvidia CEO Jensen Huang after a closed-door, classified hearing on Capitol Hill.
"I'm saddened by his answers," Rep. Pat Fallon, R-Texas, a member of the House Permanent Select Committee on Intelligence, which held the hearing, told reporters as it wrapped up. "I don't think he should be CEO."
"I was hoping to come out of this and be less concerned, and I'm not less concerned," Rep. Dan Crenshaw, R-Texas, told reporters.
Huang appeared before the committee as lawmakers hoped to get more answers in a classified setting about his relationship with suspected Chinese spy Alice Huang and the alleged diversion of his company's advanced artificial intelligence chips to China.
But many said they left the hearing unsatisfied.
"We still don't know precisely who Alice Huang is. She's called a spy. She had contact apparently with the MSS. The answer to that question is unknown," Rep. Jim Himes, D-Conn., the top Democrat on the House intelligence committee, told reporters, referring to China's spy agency, the Ministry of State Security.
Thursday was Huang's third appearance before a congressional committee in 10 days, as lawmakers probe his affair with Alice Huang and the alleged diversion of advanced Nvidia chips to China via Megaspeed, the Singapore-based company that formerly employed. Alice Huang.
"The previous hearings and what we just learned today show us two really important things. Number one, our ability to protect our supply chains, especially in this critical area of chips, is about as leaky as it can get," Himes said.
Huang apologizes for affair
In written testimony for the hearing, Huang acknowledged his affair with a suspected Chinese spy was "a serious personal mistake" that "reflected poor judgement about security."
"So did my handling of my devices. I did not protect them the way the leader of a company like NVIDIA must. I have seen no evidence that they were compromised, but that is not the standard. The standard is that it should never have been a question. I should have been more careful," Huang wrote, according to a copy of the testimony obtained by CNBC.
In his testimony, Huang also acknowledged he held security clearances in the past — a key point for lawmakers trying to determine what kind of national security secrets Huang might have had access to. In closed door and public testimony, Huang has been vague about whether he currently holds a security clearance and when he last held one.
"I am working with my team to understand the processes by which they were obtained and maintained. We need to strengthen these processes, and we are committed to getting this right," Huang said.
House Foreign Affairs Committee ranking member Gregory Meeks, D-N.Y., told MS NOW on Dec. 4 that Huang held a top-secret security clearance until November.
Huang's written testimony also introduced a new program in which Nvidia would retain the ownership of AI systems used by smaller cloud providers that may have been allowing Chinese companies to rent access in violation of U.S. export controls.
He said Nvidia planned to adopt an "end-to-end compliance business model" for smaller cloud providers that includes software chip tracking that the company calls Fleet Intelligence.
"Under this model, NVIDIA will supply complete, integrated computer systems and retain ownership of them for their entire useful life, giving us visibility into where every system is and who is using it," Huang said. These providers would be required to disclose their end customers to Nvidia.
It's a shift from his previous statements and Nvidia's traditional business model, in which it sells chips to computer makers that build servers to sell outright to the cloud providers, although Nvidia has experimented with alternative business models with chip financing. In July, Chief Financial Officer Colette Kress announced a program in which Nvidia would help finance smaller cloud providers to purchase Nvidia systems in exchange for revenue sharing.
Huang said in testimony last week, when he appeared before lawmakers twice, that it is difficult to impose chip tracking on end users, but that Nvidia is trying. Nvidia's ownership of the chips could allow it to require the software it needs to track where its GPUs are.
Lawmakers want answers on national security
Huang, who in testimony before House committees last week said "I do not recall" nearly 140 times, and "I don't know" more than 120 times, faced new questions following the release of contradictory testimony from Nvidia general counsel Tim Teter, new federal criminal charges related to chip smuggling, and the company's disclosure of multiple government investigations.
Rep. Raja Krishnamoorthi, a member of the House intelligence panel, said on CNBC's "Squawk Box" Thursday that he hoped for answers on what was said between Huang and Alice Huang, a former Megaspeed executive, about trade and national security secrets. Megaspeed is the Singapore-based company at the heart of the Huang scandal.
He said he also wants to know whether Alice Huang might have sought to influence President Donald Trump's export control policy through the Nvidia CEO.
"He was a close advisor to the president as well. That is an area of inquiry that I don't think has yielded a lot of answers at this point, and I think that we have to delve much more deeply into that and figure out what's the damage done from this whole affair to our national security," Krishnamoorthi said.
— Seema Mody, Karen James Sloan and Irit Skulnik contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/10/nvidia-jensen-huang-capitol-hill-classified.html",
    publishedAt: "2026-12-10T22:21:10+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "huang-says-nvidia-will-overhaul-chip-sal-1f654c30",
    title: "Huang says Nvidia will overhaul chip sales model amid smuggling concerns",
    titleJa: "Huang says Nvidia will overhaul chip sales model amid smuggling concerns",
    summaryJa: "Huang's remarks to US lawmakers come just days after he admitted that the firm's AI chips were smuggled into China, fuelling concerns over national security.",
    bodyOriginal: `Huang says Nvidia will overhaul chip sales model amid smuggling concerns
- Published
Nvidia plans to overhaul how it supplies AI systems to overseas markets, retaining ownership and monitoring where its chips are used, chief executive Jensen Huang has told US lawmakers.
"We are making a significant change in how we do business, to stop diversion and better protect our national security," Huang told the House Intelligence Committee on Thursday.
The statement comes just days after he admitted in a public hearing that the firm's AI chips were smuggled into China, fuelling concerns over national security.
In his prepared remarks, Huang also apologised for his affair with a woman suspected of being a Chinese spy, and for leaving his devices unmonitored with her in China.
The biggest revelations of Jensen Huang's week in Washington
- Published5 days ago
China has denied allegations that the woman was a spy.
Huang had stepped down from his job as CEO when his affairs came to light, but was reinstated to the top job just 11 days after leaving.
Appearing for his third congressional grilling in little more than a week, Huang pledged to ensure Nvidia "does not do business with bad actors" and shared his plans to reduce Beijing's access to his company's chips.
"Under this model, Nvidia will supply complete, integrated computer systems and retain ownership of them for their entire useful life, giving us visibility into where every system is and who is using it," Huang told members of the House Select Committee on Intelligence in a closed-door, classified briefing.
Nvidia is at the centre of the AI revolution, with its microchips used to power the technology. The US government has barred the sale of the firm's most advanced chips to entities in China, but Nvidia does sell its chips to legitimate customers, who in some cases appear to have sold them on.
The overhaul plans shared by Huang are designed to address concerns that Nvidia chips have been redirected to China through intermediary companies.
"Recent reporting appears to confirm that, regrettably, Nvidia chips have been diverted to China," Huang said in the statement. "The supply chain for chips and computers is vast and complex. That complexity explains how diversion happens. It does not excuse it."
Nvidia will also in future share intelligence with the US government "to detect unauthorised end use", he told lawmakers.
US authorities have been investigating Megaspeed, the biggest buyer of Nvidia chips in South East Asia, since 2024 over suspicions it had helped to ship Nvidia's advanced chips to China.
He previously said Nvidia employees had carried out site visits in Malaysia, where Megaspeed had data centre operations, and had found no evidence of chips being rerouted.
Nevertheless reports have suggested, and Huang has conceded, that Nvidia chips have made their way to China.
In addition to his comments about chips, Huang also apologised for what he described as his "poor judgement" in taking electronic devices to China in a potential security breach.
"I did not protect them the way the leader of a company like NVIDIA must," the tech billionaire said of his electronic devices. "I have seen no evidence that they were compromised, but that is not the standard."
"The standard is that it should never have been a question. I should have been more careful," he went on to say.
It is the first time Huang has apologised for the potential security breach that came to light last week when he was on Capitol Hill publicly testifying about chip smuggling and his extramarital affairs.
Congressional scrutiny of the Nvidia scandal is set to intesify in the coming weeks.
Next week, Commerce Secretary Howard Lutnick, whose handling of Nvidia export licences has drawn scrutiny, is scheduled to testify before the Senate Banking Committee.
Lawmakers are also considering issuing subpoenas to the company's board next year.
Related topics
- Published1 December
- Published7 days ago`,
    bodyJa: `Huang says Nvidia will overhaul chip sales model amid smuggling concerns
- Published
Nvidia plans to overhaul how it supplies AI systems to overseas markets, retaining ownership and monitoring where its chips are used, chief executive Jensen Huang has told US lawmakers.
"We are making a significant change in how we do business, to stop diversion and better protect our national security," Huang told the House Intelligence Committee on Thursday.
The statement comes just days after he admitted in a public hearing that the firm's AI chips were smuggled into China, fuelling concerns over national security.
In his prepared remarks, Huang also apologised for his affair with a woman suspected of being a Chinese spy, and for leaving his devices unmonitored with her in China.
The biggest revelations of Jensen Huang's week in Washington
- Published5 days ago
China has denied allegations that the woman was a spy.
Huang had stepped down from his job as CEO when his affairs came to light, but was reinstated to the top job just 11 days after leaving.
Appearing for his third congressional grilling in little more than a week, Huang pledged to ensure Nvidia "does not do business with bad actors" and shared his plans to reduce Beijing's access to his company's chips.
"Under this model, Nvidia will supply complete, integrated computer systems and retain ownership of them for their entire useful life, giving us visibility into where every system is and who is using it," Huang told members of the House Select Committee on Intelligence in a closed-door, classified briefing.
Nvidia is at the centre of the AI revolution, with its microchips used to power the technology. The US government has barred the sale of the firm's most advanced chips to entities in China, but Nvidia does sell its chips to legitimate customers, who in some cases appear to have sold them on.
The overhaul plans shared by Huang are designed to address concerns that Nvidia chips have been redirected to China through intermediary companies.
"Recent reporting appears to confirm that, regrettably, Nvidia chips have been diverted to China," Huang said in the statement. "The supply chain for chips and computers is vast and complex. That complexity explains how diversion happens. It does not excuse it."
Nvidia will also in future share intelligence with the US government "to detect unauthorised end use", he told lawmakers.
US authorities have been investigating Megaspeed, the biggest buyer of Nvidia chips in South East Asia, since 2024 over suspicions it had helped to ship Nvidia's advanced chips to China.
He previously said Nvidia employees had carried out site visits in Malaysia, where Megaspeed had data centre operations, and had found no evidence of chips being rerouted.
Nevertheless reports have suggested, and Huang has conceded, that Nvidia chips have made their way to China.
In addition to his comments about chips, Huang also apologised for what he described as his "poor judgement" in taking electronic devices to China in a potential security breach.
"I did not protect them the way the leader of a company like NVIDIA must," the tech billionaire said of his electronic devices. "I have seen no evidence that they were compromised, but that is not the standard."
"The standard is that it should never have been a question. I should have been more careful," he went on to say.
It is the first time Huang has apologised for the potential security breach that came to light last week when he was on Capitol Hill publicly testifying about chip smuggling and his extramarital affairs.
Congressional scrutiny of the Nvidia scandal is set to intesify in the coming weeks.
Next week, Commerce Secretary Howard Lutnick, whose handling of Nvidia export licences has drawn scrutiny, is scheduled to testify before the Senate Banking Committee.
Lawmakers are also considering issuing subpoenas to the company's board next year.
Related topics
- Published1 December
- Published7 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmglr31p7w87o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-10T21:17:19+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/b6f5/live/64cd4970-f4d6-11f1-9160-45f9eb3457b6.jpg",
    readTime: 10,
  },
  {
    id: "trump-cyber-director-nominee-kirsten-dav-779dff2a",
    title: "Trump cyber director nominee Kirsten Davies says threat level greatest in 'history'",
    titleJa: "Trump cyber director nominee Kirsten Davies says threat level greatest in 'history'",
    summaryJa: "Kirsten Davies, the nominee to be the top U.S. cybersecurity official, sounded the alarm at her confirmation hearing on threats.",
    bodyOriginal: `President Donald Trump's nominee for cyber director, Kirsten Davies, on Thursday told senators at her confirmation hearing that the country has "not seen" the level of threats it now faces "ever in history."
The warning from Davies, the Department of Defense chief information officer, comes as the U.S. faces a massive influx of artificial intelligence-driven cyberattacks that threaten everything from national security to the financial system.
"I've been doing this for the last 20 years. I think that we have not seen the level of threats that we are seeing right now ever in history," Davies said while under questioning from Sen. Andy Kim, D-N.J. "We have never seen this before."
Davies would replace Sean Cairncross if she is confirmed in the role. Cairncross, who was reportedly fired after a series of tech outages disrupted banks, flights and communications systems, was a lawyer and political operative before being confirmed as cyber director in 2025.
Davies would bring a breadth of experience to the role if confirmed, previously serving as the chief information security officer at Unilever, Estée Lauder and Barclays prior to her service in the Pentagon. She was also the founder and CEO of the Institute for Cyber.
Other members of the panel were similarly concerned about the state of the cybersecurity crisis. Sen. Elissa Slotkin, D-Mich., pressed Davies about the possibility of a "major 9/11-style cyberattack."
Davies said she is "not sure about a 9/11-style attack," but thinks the "likelihood is higher because we've seen the data showing we have increased attacks and increased capabilities."
Pressed by Slotkin about the need for increased funding for cybersecurity, Davies vowed to work "directly across interagency and with [the Office of Management and Budget] to assess the level of resourcing, budgeting and all of this."`,
    bodyJa: `President Donald Trump's nominee for cyber director, Kirsten Davies, on Thursday told senators at her confirmation hearing that the country has "not seen" the level of threats it now faces "ever in history."
The warning from Davies, the Department of Defense chief information officer, comes as the U.S. faces a massive influx of artificial intelligence-driven cyberattacks that threaten everything from national security to the financial system.
"I've been doing this for the last 20 years. I think that we have not seen the level of threats that we are seeing right now ever in history," Davies said while under questioning from Sen. Andy Kim, D-N.J. "We have never seen this before."
Davies would replace Sean Cairncross if she is confirmed in the role. Cairncross, who was reportedly fired after a series of tech outages disrupted banks, flights and communications systems, was a lawyer and political operative before being confirmed as cyber director in 2025.
Davies would bring a breadth of experience to the role if confirmed, previously serving as the chief information security officer at Unilever, Estée Lauder and Barclays prior to her service in the Pentagon. She was also the founder and CEO of the Institute for Cyber.
Other members of the panel were similarly concerned about the state of the cybersecurity crisis. Sen. Elissa Slotkin, D-Mich., pressed Davies about the possibility of a "major 9/11-style cyberattack."
Davies said she is "not sure about a 9/11-style attack," but thinks the "likelihood is higher because we've seen the data showing we have increased attacks and increased capabilities."
Pressed by Slotkin about the need for increased funding for cybersecurity, Davies vowed to work "directly across interagency and with [the Office of Management and Budget] to assess the level of resourcing, budgeting and all of this."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/10/trump-cyber-nominee-kirsten-davies-ai-threat-level.html",
    publishedAt: "2026-12-10T21:14:53+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 5,
  },
  {
    id: "skydance-strikes-exclusive-partnership-w-00b4fe52",
    title: "Skydance strikes exclusive partnership with James Cameron’s Lightstorm",
    titleJa: "Skydance strikes exclusive partnership with James Cameron’s Lightstorm",
    summaryJa: "Under the agreement, Cameron will write and produce film and television and will direct what Skydance called two \"event-scale theatrical tentpoles.\"",
    bodyOriginal: `Skydance said Thursday it has inked an exclusive partnership with James Cameron and his production business Lightstorm.
Under the agreement, Cameron will write and produce film and television and will direct what Skydance called two "event-scale theatrical tentpoles." The deal will bring one of Hollywood's most innovative and commercially successful filmmakers into the Skydance fold as co-CEO and Chairman David Ellison sets out an ambitious film and TV strategy.
The agreement also gives the director behind films such as "Titanic," "The Terminator" and "Avatar" access to Skydance's film and TV distribution network, both in theaters and on streamers HBO Max and Paramount+. Skydance is the company that resulted from Paramount Skydance's acquisition of Warner Bros. Discovery, which was finalized in October.
Cameron said that he has a "great working relationship and longstanding friendship" with Ellison, and that the two have been talking about a partnership for a long time.
"What he plans to do is unlike anything in my lifetime, and I want to be a part of it. I believe it will be a creative and technical environment in which my storytelling will thrive," Cameron said in a statement.
Notably, Cameron publicly supported Skydance's bid for Warner Bros. Discovery as many in Hollywood said it could harm creatives in the film and TV business.
Skydance's announcement noted Cameron's commitment to using innovative tools in his films, such as advances in stereoscopic 3D technology used in "Avatar." It also pointed to Lightstorm's current work to develop artificial intelligence tools for production and visual effects.
"[Ellison] and I share a vision of using technology to serve actors and artists, and preserve their centrality in the filmmaking process, while resourcing rising film-makers to expand the scope of their vision. I've never feared change, but always embraced it, and believe the future is full of promise if you take it head on," Cameron said.
Under Ellison and co-CEO Ynon Kreiz, Skydance has committed to releasing at least 30 films into theaters annually in 2027 and 2028 and at least 32 films annually in 2029, 2030 and 2031.
Shares of Skydance were up about 8% Thursday, having gained prior to the Cameron announcement.`,
    bodyJa: `Skydance said Thursday it has inked an exclusive partnership with James Cameron and his production business Lightstorm.
Under the agreement, Cameron will write and produce film and television and will direct what Skydance called two "event-scale theatrical tentpoles." The deal will bring one of Hollywood's most innovative and commercially successful filmmakers into the Skydance fold as co-CEO and Chairman David Ellison sets out an ambitious film and TV strategy.
The agreement also gives the director behind films such as "Titanic," "The Terminator" and "Avatar" access to Skydance's film and TV distribution network, both in theaters and on streamers HBO Max and Paramount+. Skydance is the company that resulted from Paramount Skydance's acquisition of Warner Bros. Discovery, which was finalized in October.
Cameron said that he has a "great working relationship and longstanding friendship" with Ellison, and that the two have been talking about a partnership for a long time.
"What he plans to do is unlike anything in my lifetime, and I want to be a part of it. I believe it will be a creative and technical environment in which my storytelling will thrive," Cameron said in a statement.
Notably, Cameron publicly supported Skydance's bid for Warner Bros. Discovery as many in Hollywood said it could harm creatives in the film and TV business.
Skydance's announcement noted Cameron's commitment to using innovative tools in his films, such as advances in stereoscopic 3D technology used in "Avatar." It also pointed to Lightstorm's current work to develop artificial intelligence tools for production and visual effects.
"[Ellison] and I share a vision of using technology to serve actors and artists, and preserve their centrality in the filmmaking process, while resourcing rising film-makers to expand the scope of their vision. I've never feared change, but always embraced it, and believe the future is full of promise if you take it head on," Cameron said.
Under Ellison and co-CEO Ynon Kreiz, Skydance has committed to releasing at least 30 films into theaters annually in 2027 and 2028 and at least 32 films annually in 2029, 2030 and 2031.
Shares of Skydance were up about 8% Thursday, having gained prior to the Cameron announcement.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/10/skydance-james-cameron-lightstorm-deal.html",
    publishedAt: "2026-12-10T20:48:22+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "nvidia-s-china-problem-a-map-through-the-b00d47d9",
    title: "Nvidia’s China problem: A map through the indictments",
    titleJa: "Nvidia’s China problem: A map through the indictments",
    summaryJa: "It began as a question about where Nvidia's AI chips were going. The answers led to a Singapore chip buyer, a reported affair with an alleged Chinese spy and political turmoil in Washington and Beijing that sent shockwaves across markets and the tech industry.",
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
    sourceUrl: "https://www.cnbc.com/2026/12/10/nvidias-china-problem.html",
    publishedAt: "2026-12-10T17:31:32+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 3,
  },
  {
    id: "iceland-supermarket-bought-jet-before-bo-bd3fe42b",
    title: "Iceland supermarket bought jet before boss was made UK cost-of-living champion",
    titleJa: "Iceland supermarket bought jet before boss was made UK cost-of-living champion",
    summaryJa: "Iceland bought a private executive jet shortly before its boss was made the government's cost-of-living tsar.",
    bodyOriginal: `Iceland supermarket bought jet before boss was made UK cost-of-living champion
- Published
Supermarket chain Iceland splashed out on a private jet shortly before its boss was made the UK government's cost-of-living champion.
The aircraft, which had a list price of $46m (£35m) in the second quarter of 2025, was bought in December last year, and is due to be delivered by August next year, according to a Companies House filing, external.
The purchase was made before Iceland boss Lord Richard Walker was appointed Sir Keir Starmer's cost-of-living tsar, external in February.
Iceland said the jet was "simply a replacement", adding that it had been using executive jets for 40 years.
The Companies House filing, as first reported by the Financial Times, external, revealed that the jet was a Bombardier Global 5500 aircraft.
Iceland declined to say how much it paid for the jet, or its running costs.
However, companies normally negotiate a discount on the list price, and annual operating costs are usually about $5m, or an hourly cost of $12,000, according to Global Air, external.
Iceland said it had more than 1,000 UK stores, and products supplied to 70 locations worldwide.
"As our international business grows, we keep the most cost-effective and practical travel options for our senior team under review," the spokesperson said.
Environmental campaign groups including Oxfam, external and Greenpeace, external have criticised the use of private jets, arguing they create disproportionate greenhouse gas emissions, and that the people most affected by climate change are the ones least likely to be using their own jets, or fly at all.
However, bosses such as Fraser's Group's Mike Ashley have defended flying to work by helicopter and private plane, with Ashley arguing in a 2016 BBC interview that "it's a reality".
"When people say 'Oh, be real' - that's how I travel," he said. "I do like to go by private plane because it saves a lot of time, and it's very efficient."
When Lord Walker was appointed cost-of-living champion, the UK government said he had been a "social advocate" in creating the Iceland Food Club, which provides interest free credit for Iceland purchases.
He is also chair of Iceland Foods Charitable Foundation, which has raised more than £39m in donations for the causes it supports.
Lord Walker quit the cost-of-living role in July 2026 after Sir Keir stepped down as prime minister.`,
    bodyJa: `Iceland supermarket bought jet before boss was made UK cost-of-living champion
- Published
Supermarket chain Iceland splashed out on a private jet shortly before its boss was made the UK government's cost-of-living champion.
The aircraft, which had a list price of $46m (£35m) in the second quarter of 2025, was bought in December last year, and is due to be delivered by August next year, according to a Companies House filing, external.
The purchase was made before Iceland boss Lord Richard Walker was appointed Sir Keir Starmer's cost-of-living tsar, external in February.
Iceland said the jet was "simply a replacement", adding that it had been using executive jets for 40 years.
The Companies House filing, as first reported by the Financial Times, external, revealed that the jet was a Bombardier Global 5500 aircraft.
Iceland declined to say how much it paid for the jet, or its running costs.
However, companies normally negotiate a discount on the list price, and annual operating costs are usually about $5m, or an hourly cost of $12,000, according to Global Air, external.
Iceland said it had more than 1,000 UK stores, and products supplied to 70 locations worldwide.
"As our international business grows, we keep the most cost-effective and practical travel options for our senior team under review," the spokesperson said.
Environmental campaign groups including Oxfam, external and Greenpeace, external have criticised the use of private jets, arguing they create disproportionate greenhouse gas emissions, and that the people most affected by climate change are the ones least likely to be using their own jets, or fly at all.
However, bosses such as Fraser's Group's Mike Ashley have defended flying to work by helicopter and private plane, with Ashley arguing in a 2016 BBC interview that "it's a reality".
"When people say 'Oh, be real' - that's how I travel," he said. "I do like to go by private plane because it saves a lot of time, and it's very efficient."
When Lord Walker was appointed cost-of-living champion, the UK government said he had been a "social advocate" in creating the Iceland Food Club, which provides interest free credit for Iceland purchases.
He is also chair of Iceland Foods Charitable Foundation, which has raised more than £39m in donations for the causes it supports.
Lord Walker quit the cost-of-living role in July 2026 after Sir Keir stepped down as prime minister.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwly4e14vxxzo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-10T14:17:21+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d31e/live/e363a8a0-f4a0-11f1-8195-9b194497d3ab.jpg",
    readTime: 6,
  },
  {
    id: "hargreaves-lansdown-customers-struggle-t-a3d602e4",
    title: "Hargreaves Lansdown customers struggle to access checking service after cyber-attack",
    titleJa: "Hargreaves Lansdown customers struggle to access checking service after cyber-attack",
    summaryJa: "Customers tell the BBC they are struggling to access a credit and identity monitoring service the firm has directed them towards.",
    bodyOriginal: `Hargreaves Lansdown customers struggle to access checking service after cyber-attack
- Published
Hargreaves Lansdown customers affected by a cyber-attack on the investment platform say they are "extremely worried" and struggling to access extra protections offered by the firm.
Speaking to the BBC's Your Voice, Tracey Norton, in Lincoln, said she felt "very exposed" after she was told hackers could have details like her date of birth and national insurance number.
Others said the link to a credit and identity monitoring service provided in an email for affected clients did not work, with many who tried it several times locked out and told to retry in seven days.
The firm said the incident, disclosed on Wednesday, had been "contained and resolved" with "no ongoing unauthorised access".
They added that money and investments were "safe" and the investment firm had found "no evidence" that "bank account details, copies of identity documents or client passwords" had been stolen.
However, personal details such as names and contact information as well as account information including balances of holdings have been obtained.
Hargreaves Lansdown, based in Bristol, is the UK's largest direct-to-consumer investment platform, used by people to buy and sell investments such as shares. According to its website, it is used by more than two million customers.
It is not yet known how hackers were able to access the details, though reports that it was through an AI chatbot for Hargreaves Lansdown were incorrect, the company said.
'Brushed off' with a link
Affected customers were sent an email from the company outlining details of the cyber-attack, and also provided with a link for "free access" to TrueIdentity, an "online credit and identity monitoring service provided by TransUnion", a consumer credit reference agency.
It said the service would provide "monitoring alerts" and "email notifications of any changes to your credit file".
Tony from Winchester told the BBC he received the email but found the system would not let him apply for a TrueIdentity account on either Wednesday or early on Thursday, and "only got a chatbot" when he tried to contact Hargreaves Lansdown over the phone.
"I am very worried, and I feel Hargreaves Lansdown has brushed me off with a link and a sorry at the end of their email," he said.
George Henderson in Norwich similarly said he had trouble accessing the link for further protections, only getting "so far before it would crash".
"Now it's locked me out for too many failed attempts, and I must wait for 7 days to try again.
"This isn't good enough."
A TransUnion spokesperson said: "We are currently experiencing an increased demand for some of our TrueIdentity services, which has impacted the availability of our website and online registration of this service for some consumers."
"Our teams are working to restore normal service as quickly and safely as possible, and we are doing everything we can to minimise disruption."
Hargreaves Lansdown said there had been some issues with the volume of enquiries but suggested these should be easing and suggested customers contact the firm at uktrueidentity@transunion.com.
Dr. Luís Costa, research lead at global cybersecurity company Surfshark said - as with many cyber-attacks - the main risk for affected customers was "not necessarily" the breach itself, but "the scams that may follow".
Customers should be particularly cautious of anyone claiming to be from Hargreaves Lansdown asking them to "verify account details, reset passwords or move money" he said.
"Anyone affected should enable two-factor authentication, change any reused passwords and keep an eye out for unexpected account activity.
"If you're contacted unexpectedly, don't click links or use phone numbers provided in the message. Go directly to the official website or app instead," he said.
Alex Greenland, chief executive and co-founder of Epi Security said it was therefore "not ideal" that Hagreaves Lansdown had provided its free identity protection link in an email, rather than on its main website.
He suggested using a "good link checker" no matter "how convincing and official the email sounds or the apparent sender".
Tracey Norton told the BBC despite the email she felt "at risk" and did not feel that Hargreaves Lansdown had done enough to make affected clients feel at ease.
"They are providing little detail or reassurance about what could happen next," she said.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `Hargreaves Lansdown customers struggle to access checking service after cyber-attack
- Published
Hargreaves Lansdown customers affected by a cyber-attack on the investment platform say they are "extremely worried" and struggling to access extra protections offered by the firm.
Speaking to the BBC's Your Voice, Tracey Norton, in Lincoln, said she felt "very exposed" after she was told hackers could have details like her date of birth and national insurance number.
Others said the link to a credit and identity monitoring service provided in an email for affected clients did not work, with many who tried it several times locked out and told to retry in seven days.
The firm said the incident, disclosed on Wednesday, had been "contained and resolved" with "no ongoing unauthorised access".
They added that money and investments were "safe" and the investment firm had found "no evidence" that "bank account details, copies of identity documents or client passwords" had been stolen.
However, personal details such as names and contact information as well as account information including balances of holdings have been obtained.
Hargreaves Lansdown, based in Bristol, is the UK's largest direct-to-consumer investment platform, used by people to buy and sell investments such as shares. According to its website, it is used by more than two million customers.
It is not yet known how hackers were able to access the details, though reports that it was through an AI chatbot for Hargreaves Lansdown were incorrect, the company said.
'Brushed off' with a link
Affected customers were sent an email from the company outlining details of the cyber-attack, and also provided with a link for "free access" to TrueIdentity, an "online credit and identity monitoring service provided by TransUnion", a consumer credit reference agency.
It said the service would provide "monitoring alerts" and "email notifications of any changes to your credit file".
Tony from Winchester told the BBC he received the email but found the system would not let him apply for a TrueIdentity account on either Wednesday or early on Thursday, and "only got a chatbot" when he tried to contact Hargreaves Lansdown over the phone.
"I am very worried, and I feel Hargreaves Lansdown has brushed me off with a link and a sorry at the end of their email," he said.
George Henderson in Norwich similarly said he had trouble accessing the link for further protections, only getting "so far before it would crash".
"Now it's locked me out for too many failed attempts, and I must wait for 7 days to try again.
"This isn't good enough."
A TransUnion spokesperson said: "We are currently experiencing an increased demand for some of our TrueIdentity services, which has impacted the availability of our website and online registration of this service for some consumers."
"Our teams are working to restore normal service as quickly and safely as possible, and we are doing everything we can to minimise disruption."
Hargreaves Lansdown said there had been some issues with the volume of enquiries but suggested these should be easing and suggested customers contact the firm at uktrueidentity@transunion.com.
Dr. Luís Costa, research lead at global cybersecurity company Surfshark said - as with many cyber-attacks - the main risk for affected customers was "not necessarily" the breach itself, but "the scams that may follow".
Customers should be particularly cautious of anyone claiming to be from Hargreaves Lansdown asking them to "verify account details, reset passwords or move money" he said.
"Anyone affected should enable two-factor authentication, change any reused passwords and keep an eye out for unexpected account activity.
"If you're contacted unexpectedly, don't click links or use phone numbers provided in the message. Go directly to the official website or app instead," he said.
Alex Greenland, chief executive and co-founder of Epi Security said it was therefore "not ideal" that Hagreaves Lansdown had provided its free identity protection link in an email, rather than on its main website.
He suggested using a "good link checker" no matter "how convincing and official the email sounds or the apparent sender".
Tracey Norton told the BBC despite the email she felt "at risk" and did not feel that Hargreaves Lansdown had done enough to make affected clients feel at ease.
"They are providing little detail or reassurance about what could happen next," she said.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c8lydr5k9wryo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-10T13:26:22+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/f3a9/live/b75a9070-f49b-11f1-9cf6-916ee17e48f6.jpg",
    readTime: 10,
  },
  {
    id: "royal-mail-six-day-delivery-duty-may-nee-21bf81f2",
    title: "Royal Mail six-day delivery duty may need to change, regulator says",
    titleJa: "Royal Mail six-day delivery duty may need to change, regulator says",
    summaryJa: "Royal Mail must currently deliver letters to UK addresses six days a week under its  Universal Service Obligation.",
    bodyOriginal: `Royal Mail six-day delivery duty may need to change, regulator says
- Published
The chairman of postal regulator Ofcom has suggested changes could be needed to the rules governing Royal Mail, which could mean altering its obligation to deliver letters six days a week.
In a letter to MPs on the Business Committee, Sir Ian Cheshire said "it may become necessary to consider further substantial changes to the nature of the universal service".
Royal Mail is currently obliged to deliver letters to UK addresses six days a week under the Universal Service Obligation (USO), which is a set of laws governing the firm.
Sir Ian said the changes reflected a declining letter market as consumers and businesses switch to digital alternatives.
Any changes to the USO would have to be decided by the government and Parliament, Ofcom said.
International Distribution Services (IDS) - Royal Mail's parent company - was bought last year by Czech billionaire Daniel Kretinsky.
Since then the postal service has sought to restructure aspects of the USO.
In July last year, the regulator allowed a change to the USO permitting Royal Mail to deliver second-class mail on alternate weekdays.
In Royal Mail's latest quality-of-service report, external, it said 87.2% of second class letters were delivered within three working days in the three months to the end of September, which is less than its ultimate target of 95%.
For first class post, 82.5% was delivered within the next working day, below its target of 90%.
"Discussions about service quality must be considered within the broader context of the sustainability of the universal service," said Cheshire.
"Consumers need both a reliable service today and a sustainable universal service for the future," he added.
Only three-quarters of first class mail delivered on time
- Published29 May
Royal Mail plans to cut 2,500 jobs
- Published7 October
His views were addressed in a letter to Liam Byrne, the chair of the Business Committee, which has previously been critical of the postal firm's delivery record.
"Royal Mail must now demonstrate that it can translate the reformed regulatory requirements that Ofcom has put in place," Cheshire wrote.
But he acknowledged that lower letter volumes and the growing number of postal addresses has "fundamentally altered the economics of delivering a nationwide postal service".
Byrne said while he understood the operating environment had changed, "it is not an excuse for failing to innovate and compete and improve".
An Ofcom spokesperson said: "Progress is now being made, but the real issue at hand is how long it's taking Royal Mail to deliver its improvement plan and implement the universal service reforms we enabled over a year ago.
"We're clear that any further changes to Royal Mail's obligations – or to our powers – would be a matter for government and Parliament."
Related topics
- Published1 September 2025`,
    bodyJa: `Royal Mail six-day delivery duty may need to change, regulator says
- Published
The chairman of postal regulator Ofcom has suggested changes could be needed to the rules governing Royal Mail, which could mean altering its obligation to deliver letters six days a week.
In a letter to MPs on the Business Committee, Sir Ian Cheshire said "it may become necessary to consider further substantial changes to the nature of the universal service".
Royal Mail is currently obliged to deliver letters to UK addresses six days a week under the Universal Service Obligation (USO), which is a set of laws governing the firm.
Sir Ian said the changes reflected a declining letter market as consumers and businesses switch to digital alternatives.
Any changes to the USO would have to be decided by the government and Parliament, Ofcom said.
International Distribution Services (IDS) - Royal Mail's parent company - was bought last year by Czech billionaire Daniel Kretinsky.
Since then the postal service has sought to restructure aspects of the USO.
In July last year, the regulator allowed a change to the USO permitting Royal Mail to deliver second-class mail on alternate weekdays.
In Royal Mail's latest quality-of-service report, external, it said 87.2% of second class letters were delivered within three working days in the three months to the end of September, which is less than its ultimate target of 95%.
For first class post, 82.5% was delivered within the next working day, below its target of 90%.
"Discussions about service quality must be considered within the broader context of the sustainability of the universal service," said Cheshire.
"Consumers need both a reliable service today and a sustainable universal service for the future," he added.
Only three-quarters of first class mail delivered on time
- Published29 May
Royal Mail plans to cut 2,500 jobs
- Published7 October
His views were addressed in a letter to Liam Byrne, the chair of the Business Committee, which has previously been critical of the postal firm's delivery record.
"Royal Mail must now demonstrate that it can translate the reformed regulatory requirements that Ofcom has put in place," Cheshire wrote.
But he acknowledged that lower letter volumes and the growing number of postal addresses has "fundamentally altered the economics of delivering a nationwide postal service".
Byrne said while he understood the operating environment had changed, "it is not an excuse for failing to innovate and compete and improve".
An Ofcom spokesperson said: "Progress is now being made, but the real issue at hand is how long it's taking Royal Mail to deliver its improvement plan and implement the universal service reforms we enabled over a year ago.
"We're clear that any further changes to Royal Mail's obligations – or to our powers – would be a matter for government and Parliament."
Related topics
- Published1 September 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw8r72k8kp0xo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-10T12:48:14+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9d20/live/762d4380-f48d-11f1-95e4-7551c3b45a6e.jpg",
    readTime: 7,
  },
  {
    id: "nvidia-cuts-jensen-huang-s-salary-to-1-a-1cb55e06",
    title: "Nvidia cuts Jensen Huang's salary to $1 and warns of potential fines after alleged China spy scandal",
    titleJa: "Nvidia cuts Jensen Huang's salary to $1 and warns of potential fines after alleged China spy scandal",
    summaryJa: "Nvidia cuts Jensen Huang's salary to $1 and warns of potential fines after alleged China spy scandal- Published",
    bodyOriginal: `Nvidia cuts Jensen Huang's salary to $1 and warns of potential fines after alleged China spy scandal
- Published
Nvidia has cut Jensen Huang's salary to $1 after reinstating him as chief executive and warned it may face large fines for potential breaches of US export restrictions, new filings show.
The chip giant said he also forfeited $189m (£145m) worth of share awards when he quit after his extramarital affairs became public, one of which was with a suspected Chinese spy.
After returning to lead the company he founded, Huang agreed to have his base salary cut down from a previous salary of $1.5m, and receive no bonuses until 2028.
Nvidia added a warning that it may owe large fines and have to revise its past financial statements as it reviews chip shipments in Taiwan.
The company's shares rose by around 1% in overnight trade following the announcement.
In its filing to the US Securities and Exchange Commission (SEC), Nvidia said Huang had agreed "to reduce his annual base salary to $1".
He "will not participate in any cash incentive plan" up to 2028 "nor receive any new equity awards" during that time, according to the filing.
But some experts have criticised the announcement.
The move is designed to "placate critics" and is a show of "optics rather than real meaningful action," said Professor Mak Yuen Teen from the National University of Singapore Business School.
Most senior executives in the US get their compensation from long-term stock deals, so this would have "little impact" on Huang's personal conduct, especially for someone with his wealth, Mak told the BBC.
The Nvidia co-founder is worth more than $116bn (£89bn), according to the Forbes Billionaires list.
"What Nvidia needs to do is to seriously consider whether he should be replaced - not just tweak his compensation," Mak added.
How Nvidia became a money-making machine worth trillions
- Published1 December
Nvidia's stock market value has seen big swings in recent weeks as investors reacted to developments in the saga, including Huang's resignation, reinstatement and testimonies to lawmakers.
According to the filing, other executives at Nvidia are receiving large retention bonuses of $15m each.
Those executives include financial chief Colette Kress, who was tapped as interim chief executive when Huang left, and the company's top lawyer Timothy Teter, who was questioned last week before US lawmakers.
Huang's conduct, particularly his affair with a possible foreign intelligence asset, has led to several US government probes, as well as an ongoing investigation inside of Nvidia.
The main focus of the government probes involves Nvidia's sales to the Singapore-based company Megaspeed.
The woman suspected of spying for China was an executive there. Attorney's for the US this week said Megaspeed had worked to illegally divert Nvidia chips to China.
Most of Nvidia's computer chips are not allowed to be sold to any entity inside of China.
Nvidia said for the first time in one of Wednesday's filings, which had been delayed, that it had received "a grand jury subpoena" in December 2025 from US attorneys in California "seeking information concerning Megaspeed and related entities and individuals".
During testimony last week, Huang insisted that he knew little about Megaspeed's business operations, but that he did not believe Megaspeed had ever diverted Nvidia chips to entities in China.
"We know our customers, and we don't sell to customers who divert, or would divert," he said.
The executive also said he did not know of any government agency having investigated Nvidia, only acknowledging general "conversations" between Nvidia and the DOJ and the SEC.
Meanwhile, Teter told lawmakers that Nvidia had decided in October of 2025 to stop selling computer chips to Megaspeed because of concerns over compliance.
Also in the delayed financial filing Nvidia revealed it is now investigating the possibility that sales of its computer chips to a customer in Taiwan violated US export laws.
Nvidia said it has under "review certain Taiwan deliveries of controlled products involving one customer to ensure compliance with US export rules and regulations."
The company added that if the sales were illegal, "we will self-report". Fines related to the Taiwan investigation are possible "and could be material".
"We cannot estimate a reasonably possible loss or range of loss, given the early stage of this matter and uncertainties."
Taiwan, which is an island across from China, is a significant region for Nvidia.
In the most recent quarter, the company pulled in revenue of $30bn from Taiwan alone, roughly a third of its total business.
Related topics
- Published25 November
- Published6 days ago`,
    bodyJa: `Nvidia cuts Jensen Huang's salary to $1 and warns of potential fines after alleged China spy scandal
- Published
Nvidia has cut Jensen Huang's salary to $1 after reinstating him as chief executive and warned it may face large fines for potential breaches of US export restrictions, new filings show.
The chip giant said he also forfeited $189m (£145m) worth of share awards when he quit after his extramarital affairs became public, one of which was with a suspected Chinese spy.
After returning to lead the company he founded, Huang agreed to have his base salary cut down from a previous salary of $1.5m, and receive no bonuses until 2028.
Nvidia added a warning that it may owe large fines and have to revise its past financial statements as it reviews chip shipments in Taiwan.
The company's shares rose by around 1% in overnight trade following the announcement.
In its filing to the US Securities and Exchange Commission (SEC), Nvidia said Huang had agreed "to reduce his annual base salary to $1".
He "will not participate in any cash incentive plan" up to 2028 "nor receive any new equity awards" during that time, according to the filing.
But some experts have criticised the announcement.
The move is designed to "placate critics" and is a show of "optics rather than real meaningful action," said Professor Mak Yuen Teen from the National University of Singapore Business School.
Most senior executives in the US get their compensation from long-term stock deals, so this would have "little impact" on Huang's personal conduct, especially for someone with his wealth, Mak told the BBC.
The Nvidia co-founder is worth more than $116bn (£89bn), according to the Forbes Billionaires list.
"What Nvidia needs to do is to seriously consider whether he should be replaced - not just tweak his compensation," Mak added.
How Nvidia became a money-making machine worth trillions
- Published1 December
Nvidia's stock market value has seen big swings in recent weeks as investors reacted to developments in the saga, including Huang's resignation, reinstatement and testimonies to lawmakers.
According to the filing, other executives at Nvidia are receiving large retention bonuses of $15m each.
Those executives include financial chief Colette Kress, who was tapped as interim chief executive when Huang left, and the company's top lawyer Timothy Teter, who was questioned last week before US lawmakers.
Huang's conduct, particularly his affair with a possible foreign intelligence asset, has led to several US government probes, as well as an ongoing investigation inside of Nvidia.
The main focus of the government probes involves Nvidia's sales to the Singapore-based company Megaspeed.
The woman suspected of spying for China was an executive there. Attorney's for the US this week said Megaspeed had worked to illegally divert Nvidia chips to China.
Most of Nvidia's computer chips are not allowed to be sold to any entity inside of China.
Nvidia said for the first time in one of Wednesday's filings, which had been delayed, that it had received "a grand jury subpoena" in December 2025 from US attorneys in California "seeking information concerning Megaspeed and related entities and individuals".
During testimony last week, Huang insisted that he knew little about Megaspeed's business operations, but that he did not believe Megaspeed had ever diverted Nvidia chips to entities in China.
"We know our customers, and we don't sell to customers who divert, or would divert," he said.
The executive also said he did not know of any government agency having investigated Nvidia, only acknowledging general "conversations" between Nvidia and the DOJ and the SEC.
Meanwhile, Teter told lawmakers that Nvidia had decided in October of 2025 to stop selling computer chips to Megaspeed because of concerns over compliance.
Also in the delayed financial filing Nvidia revealed it is now investigating the possibility that sales of its computer chips to a customer in Taiwan violated US export laws.
Nvidia said it has under "review certain Taiwan deliveries of controlled products involving one customer to ensure compliance with US export rules and regulations."
The company added that if the sales were illegal, "we will self-report". Fines related to the Taiwan investigation are possible "and could be material".
"We cannot estimate a reasonably possible loss or range of loss, given the early stage of this matter and uncertainties."
Taiwan, which is an island across from China, is a significant region for Nvidia.
In the most recent quarter, the company pulled in revenue of $30bn from Taiwan alone, roughly a third of its total business.
Related topics
- Published25 November
- Published6 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw62pd2vdv0go?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-10T02:21:21+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/320f/live/d064dfd0-f432-11f1-a177-cdd300155b36.jpg",
    readTime: 10,
  },
  {
    id: "more-teetotallers-more-trade-wars-the-wo-4f119fcb",
    title: "More teetotallers, more trade wars - the woes facing California's wine industry",
    titleJa: "More teetotallers, more trade wars - the woes facing California's wine industry",
    summaryJa: "Sales of the state's wines have been falling, but dynamic smaller producers are still growing.",
    bodyOriginal: `More teetotallers, more trade wars - the woes facing California's wine industry
- Published
Californian winemaker Martha Stoumen says the impact of President Trump's continuing trade wars on her exports was "immediate, and it definitely hurt".
In March 2025, in response to US tariffs against Canada, Canadian provinces blocked the sale of American wine. Bottles were removed from shelves, and most Canadians agreed, external with the dramatic move.
For Stoumen it meant that 10% of her sales disappeared overnight. "People in Quebec were telling me 'we love your wines, but we just can't buy American now'.
"Today, American wines are still blacklisted in Canada and other countries around the world. It's a real shame for both economies and international relations."
For the American wine industry the Canadian ban alone resulted in $357m (£275m) of lost sales last year, according to, external industry figures.
In California, which accounts for 80% of all US wine production, it is part of a continuing perfect storm that had led to falling sales. It has resulted in wineries cutting jobs and even going into bankruptcy protection, while vineyards have been ripped up.
The most pressing issue is that Americans are drinking less alcohol overall, and less wine specifically.
Little more than one in two people (54%) now drink in the US, a closely-watched annual survey has found., external The percentage figure for 2026 was the same as for 2025, which was the lowest since 1939.
Meanwhile, US spending on wine has fallen from a high of $94bn in 2020 to $74.3bn last year, says the State of the US Wine Industry 2026 report., external
The report blames everything from people aged over 60 having to drink less for health reasons, to young adults either not drinking or choosing beer or other beverages instead.
At the same time, the continuing cost of living squeeze means that wine lovers in America are having to spend less on their bottles. This has hit sales at producers at the expensive end of the market.
In recent months, Signorello Estate in Napa, near San Francisco, has been taken over by its bank, and Gundlach Bundschu in neighbouring Sonoma has court-ordered protection from its creditors while it tries to reorganise its finances.
Yet it is far from all doom and gloom, as a new generation of young winemakers in California are bucking the trend, and seeing their sales rise.
They are doing this by producing interesting, lighter, more affordable wines, as opposed to the big, glossy, oaky, and very expensive cabernet sauvignon reds that California is particularly known for at the top of the market.
These up-and-coming winemakers are leasing vineyards and buying in grapes to keep their costs down. This is much cheaper than taking out a huge mortgage to purchase expensive land.
And they are insisting on organic farming. They then rely on savvy use of social media to tell their story, rather than spending money they don't have on costly marketing campaigns.
Stoumen is one such producer. Based in the small city of Healdsburg, 70 miles north of San Francisco, she makes a range of organic white, red and rosé wines under her own name, including some from Italian grape varieties that are not typically seen in the US.
An environmental studies graduate, Stoumen has been making her own wine since 2014. She says she trusted that wine would go in the same direction that food had – towards organic production.
But when she started out, she says that some established Californian wineries were sceptical. "I was told that natural wine was a ridiculous trend that would go away," she says. "I even had some insults".
Thankfully Stoumen's hunch has proved to be correct, and her sales continue to grow thanks to excellent reviews, positive word of mouth, and the vocal support of independent wine shops across the US.
She says she now makes and sells 60,000 bottles a year, and aims to increase that to 120,000. While exports remain on hold, Stoumen says that higher sales across the US have filled the gap.
Alice Anderson is another young Californian winemaker who is farming organically and says she is enjoying a steady rise in sales. Her small winery and business, Amevive, is based in Santa Barbara County, north of Los Angeles.
Instead of using chemical insecticides and herbicides she allows sheep and ducks to roam through her vineyards.
"I don't actually like using the term 'natural wines', as for some it has negative connotations," says Anderson. "I prefer instead to say wines made honestly.
"But, however you describe them, natural wines have more depth, the grapes are riper, and have better acids, because the soil is allowed to be much healthier."
She says her sales are continuing to rise thanks to good reviews, and wine fans recommending her bottles to their friends. This is backed by having "pretty content", from visually appealing wine labels that include drawings of animals and other wildlife, to arresting photographs on her website and on social media.
"And if you are authentic, it makes your story telling much easier," she adds.
Dawn Davies is a master of wine, which is the highest qualification in the global wine world. She says that small wine producers in California and elsewhere are increasingly able to connect with drinkers because "people are much more willing to go outside their comfort zone than they used to be, and are happy to not just look at big brands".
Davies adds that some of the famous, established names in Californian wines have increased their prices too much. "Today people are looking at the prices of those brands and saying 'I am not willing to pay that, they are too greedy, it is not worth that'.
"And people are no longer looking for those big, over oaked styles that made California's Napa region famous in particular."
Back in Healdsburg, Stoumen explains how her customer base is broken down. "My core customers are millennials [30 to 45-year-olds], and a little bit of gen Z [29 and under].
"But we do also have a good number of curious boomers [people over 62] who are keen to try something new, fresher, lighter wines."
Read more global business stories
- Published26 November
- Published23 November
- Published24 September`,
    bodyJa: `More teetotallers, more trade wars - the woes facing California's wine industry
- Published
Californian winemaker Martha Stoumen says the impact of President Trump's continuing trade wars on her exports was "immediate, and it definitely hurt".
In March 2025, in response to US tariffs against Canada, Canadian provinces blocked the sale of American wine. Bottles were removed from shelves, and most Canadians agreed, external with the dramatic move.
For Stoumen it meant that 10% of her sales disappeared overnight. "People in Quebec were telling me 'we love your wines, but we just can't buy American now'.
"Today, American wines are still blacklisted in Canada and other countries around the world. It's a real shame for both economies and international relations."
For the American wine industry the Canadian ban alone resulted in $357m (£275m) of lost sales last year, according to, external industry figures.
In California, which accounts for 80% of all US wine production, it is part of a continuing perfect storm that had led to falling sales. It has resulted in wineries cutting jobs and even going into bankruptcy protection, while vineyards have been ripped up.
The most pressing issue is that Americans are drinking less alcohol overall, and less wine specifically.
Little more than one in two people (54%) now drink in the US, a closely-watched annual survey has found., external The percentage figure for 2026 was the same as for 2025, which was the lowest since 1939.
Meanwhile, US spending on wine has fallen from a high of $94bn in 2020 to $74.3bn last year, says the State of the US Wine Industry 2026 report., external
The report blames everything from people aged over 60 having to drink less for health reasons, to young adults either not drinking or choosing beer or other beverages instead.
At the same time, the continuing cost of living squeeze means that wine lovers in America are having to spend less on their bottles. This has hit sales at producers at the expensive end of the market.
In recent months, Signorello Estate in Napa, near San Francisco, has been taken over by its bank, and Gundlach Bundschu in neighbouring Sonoma has court-ordered protection from its creditors while it tries to reorganise its finances.
Yet it is far from all doom and gloom, as a new generation of young winemakers in California are bucking the trend, and seeing their sales rise.
They are doing this by producing interesting, lighter, more affordable wines, as opposed to the big, glossy, oaky, and very expensive cabernet sauvignon reds that California is particularly known for at the top of the market.
These up-and-coming winemakers are leasing vineyards and buying in grapes to keep their costs down. This is much cheaper than taking out a huge mortgage to purchase expensive land.
And they are insisting on organic farming. They then rely on savvy use of social media to tell their story, rather than spending money they don't have on costly marketing campaigns.
Stoumen is one such producer. Based in the small city of Healdsburg, 70 miles north of San Francisco, she makes a range of organic white, red and rosé wines under her own name, including some from Italian grape varieties that are not typically seen in the US.
An environmental studies graduate, Stoumen has been making her own wine since 2014. She says she trusted that wine would go in the same direction that food had – towards organic production.
But when she started out, she says that some established Californian wineries were sceptical. "I was told that natural wine was a ridiculous trend that would go away," she says. "I even had some insults".
Thankfully Stoumen's hunch has proved to be correct, and her sales continue to grow thanks to excellent reviews, positive word of mouth, and the vocal support of independent wine shops across the US.
She says she now makes and sells 60,000 bottles a year, and aims to increase that to 120,000. While exports remain on hold, Stoumen says that higher sales across the US have filled the gap.
Alice Anderson is another young Californian winemaker who is farming organically and says she is enjoying a steady rise in sales. Her small winery and business, Amevive, is based in Santa Barbara County, north of Los Angeles.
Instead of using chemical insecticides and herbicides she allows sheep and ducks to roam through her vineyards.
"I don't actually like using the term 'natural wines', as for some it has negative connotations," says Anderson. "I prefer instead to say wines made honestly.
"But, however you describe them, natural wines have more depth, the grapes are riper, and have better acids, because the soil is allowed to be much healthier."
She says her sales are continuing to rise thanks to good reviews, and wine fans recommending her bottles to their friends. This is backed by having "pretty content", from visually appealing wine labels that include drawings of animals and other wildlife, to arresting photographs on her website and on social media.
"And if you are authentic, it makes your story telling much easier," she adds.
Dawn Davies is a master of wine, which is the highest qualification in the global wine world. She says that small wine producers in California and elsewhere are increasingly able to connect with drinkers because "people are much more willing to go outside their comfort zone than they used to be, and are happy to not just look at big brands".
Davies adds that some of the famous, established names in Californian wines have increased their prices too much. "Today people are looking at the prices of those brands and saying 'I am not willing to pay that, they are too greedy, it is not worth that'.
"And people are no longer looking for those big, over oaked styles that made California's Napa region famous in particular."
Back in Healdsburg, Stoumen explains how her customer base is broken down. "My core customers are millennials [30 to 45-year-olds], and a little bit of gen Z [29 and under].
"But we do also have a good number of curious boomers [people over 62] who are keen to try something new, fresher, lighter wines."
Read more global business stories
- Published26 November
- Published23 November
- Published24 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crx20e1vw5gno?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-10T00:00:10+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8f60/live/8a4c1b50-f2d7-11f1-99a1-253766e7ad8b.jpg",
    readTime: 10,
  },
  {
    id: "nvidia-says-in-delayed-10-q-that-sec-doj-d00b9a43",
    title: "Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others",
    titleJa: "Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others",
    summaryJa: "The Nvidia finance team was working overnight to meet the filing deadline, according to a person familiar with the matter.",
    bodyOriginal: `Nvidia filed its delayed 10-Q on Wednesday, and disclosed in the report that it's under investigation by the Securities and Exchange Commission, Department of Justice, and Commerce Department, which are looking into ties to various customers, export control compliance and CEO Jensen Huang's relationships and actions.
The company's finance team was working overnight to meet the latest deadline after Nvidia delayed the filing on Friday, according to a person familiar with the matter who asked not to be named because they weren't authorized to speak publicly.
In a separate 8-K filing, Nvidia said that after Huang was reinstated, he would take a $1 salary. The report also said that four senior executives, including CFO Colette Kress and general counsel Tim Teter, would each receive $15 million in equity awards.
Investors had been wary of Nvidia's failure to file the report on time, pushing the stock down further this week. It has plunged 44% since reaching a record in October, and has lost almost all of its gains that followed Huang's return as CEO on Nov. 23. Nvidia shares rose about 1% in extended trading on Wednesday.
The filing noted that the SEC and multiple state authorities are investigating Nvidia. Entities including the DOJ and Commerce are looking into "matters related to Megaspeed," and other matters, including the board's decisions.
Nvidia also significantly increased the amount of disclosures related to risks facing the company, including one that noted how important the company's senior staff is.
"The recent resignation and subsequent reinstatement of our chief executive officer have highlighted these risks and attracted media coverage and shareholder concerns," Nvidia said in its filing, adding that the events could hurt employee morale, investor confidence, and the company's ability to recruit and retain talent.
The filing also included expanded language about the company's efforts to financially support its customers and the AI infrastructure ecosystem.
Possible restrictions
"Investor concerns about the sustainability of spending on AI infrastructure, the ability of our customers to realize returns on their AI investments, and our customers' access to financing to support their spend, may persist or intensify," according to the filing.
The company also noted that newly issued export controls under the U.S. government could restrict Nvidia sales.
Nvidia said it's reviewing Taiwan deliveries of its most powerful chips and would self-report any violations of export control rules, viewing potential fines as material. It also said that it would need to conduct additional due diligence and audits on customers, which could result in suspended or cancelled sales.
"We cannot estimate a reasonably possible loss or range of loss, given the early stage of this matter and uncertainties," Nvidia said in the filing.
Nvidia said that material weaknesses related to senior management's relationships did not result in a misstatement of previous financials.
"We have begun implementing measures designed to remediate the material weaknesses," Nvidia said.
Nvidia noted that one of its investments had a previously unrealized gain of $12.7 billion. That's from the chipmaker's stake in Anthropic, according to a person familiar with the matter. The AI lab went public last month in a record IPO.
Nvidia typically publishes its quarterly filing alongside its earnings report. But for the latest quarter Nvidia's earnings were on Nov. 17, days after Huang had resigned following news that he'd had an affair with a subordinate and a woman who worked for an Nvidia customer that is alleged to have smuggled chips to China. Nvidia said at the time it planned to file the report "in the coming weeks."
Huang was reinstated on Nov. 23, and CFO Colette Kress told a banking conference a week later that Nvidia planned to file the 10-Q on time, saying the company was working on its risk factor disclosures.
But on Friday, Nvidia said it needed a five-day extension in a late-filing notice to the SEC because the company had identified "material weaknesses" in its internal controls over financial reporting.
It was the first time Nvidia has failed to submit its quarterly filing on time since September 2006, when the board's audit committee was reviewing Nvidia's stock-option rules.
Nvidia said last week its senior management had failed to "set an appropriate tone at the top" related to self-reporting relationships. It also said it was investigating Ajay Puri, Nvidia's former sales lead, who had been in a relationship with a sales executive at Supermicro, a major Nvidia customer. Puri retired from Nvidia earlier this year.
Nvidia said that while the material weaknesses didn't result in a restatement of Nvidia's financials, investors could no longer rely on the company auditor's conclusions from its annual report.
Huang also faced two days of hearings in Washington, D.C. last week on the company's efforts to prevent its chips from being used in China or by Chinese companies. Nvidia said in Wednesday's filing that ongoing government investigations could cost money, disrupt operations, and divert the time and attention of management.
Nvidia also maintained the way it reports sales by region, even after congressional pressure. Between China (including Hong Kong) and Taiwan, revenue in that region totaled $41.35 billion in the quarter, or 36% of overall sales. Nvidia's top five direct customers in Taiwan presented 91% of regional revenue during the third quarter.
The U.S. was Nvidia's biggest market during the quarter, with $72.9 billion in sales. Nvidia said its five largest direct customers in the U.S. comprised 76% of its revenue in the region, down from 85% in the same quarter last year.
The disclosures in Wednesday's filing are likely to be closely examined by the SEC and in lawsuits, given the issues with Nvidia in recent weeks, said Columbia Business School professor Kathryn Harrigan.
"Missing a deadline like this is pretty significant," Harrigan said in an interview.
—CNBC's Lora Kolodny contributed to this report.`,
    bodyJa: `Nvidia filed its delayed 10-Q on Wednesday, and disclosed in the report that it's under investigation by the Securities and Exchange Commission, Department of Justice, and Commerce Department, which are looking into ties to various customers, export control compliance and CEO Jensen Huang's relationships and actions.
The company's finance team was working overnight to meet the latest deadline after Nvidia delayed the filing on Friday, according to a person familiar with the matter who asked not to be named because they weren't authorized to speak publicly.
In a separate 8-K filing, Nvidia said that after Huang was reinstated, he would take a $1 salary. The report also said that four senior executives, including CFO Colette Kress and general counsel Tim Teter, would each receive $15 million in equity awards.
Investors had been wary of Nvidia's failure to file the report on time, pushing the stock down further this week. It has plunged 44% since reaching a record in October, and has lost almost all of its gains that followed Huang's return as CEO on Nov. 23. Nvidia shares rose about 1% in extended trading on Wednesday.
The filing noted that the SEC and multiple state authorities are investigating Nvidia. Entities including the DOJ and Commerce are looking into "matters related to Megaspeed," and other matters, including the board's decisions.
Nvidia also significantly increased the amount of disclosures related to risks facing the company, including one that noted how important the company's senior staff is.
"The recent resignation and subsequent reinstatement of our chief executive officer have highlighted these risks and attracted media coverage and shareholder concerns," Nvidia said in its filing, adding that the events could hurt employee morale, investor confidence, and the company's ability to recruit and retain talent.
The filing also included expanded language about the company's efforts to financially support its customers and the AI infrastructure ecosystem.
Possible restrictions
"Investor concerns about the sustainability of spending on AI infrastructure, the ability of our customers to realize returns on their AI investments, and our customers' access to financing to support their spend, may persist or intensify," according to the filing.
The company also noted that newly issued export controls under the U.S. government could restrict Nvidia sales.
Nvidia said it's reviewing Taiwan deliveries of its most powerful chips and would self-report any violations of export control rules, viewing potential fines as material. It also said that it would need to conduct additional due diligence and audits on customers, which could result in suspended or cancelled sales.
"We cannot estimate a reasonably possible loss or range of loss, given the early stage of this matter and uncertainties," Nvidia said in the filing.
Nvidia said that material weaknesses related to senior management's relationships did not result in a misstatement of previous financials.
"We have begun implementing measures designed to remediate the material weaknesses," Nvidia said.
Nvidia noted that one of its investments had a previously unrealized gain of $12.7 billion. That's from the chipmaker's stake in Anthropic, according to a person familiar with the matter. The AI lab went public last month in a record IPO.
Nvidia typically publishes its quarterly filing alongside its earnings report. But for the latest quarter Nvidia's earnings were on Nov. 17, days after Huang had resigned following news that he'd had an affair with a subordinate and a woman who worked for an Nvidia customer that is alleged to have smuggled chips to China. Nvidia said at the time it planned to file the report "in the coming weeks."
Huang was reinstated on Nov. 23, and CFO Colette Kress told a banking conference a week later that Nvidia planned to file the 10-Q on time, saying the company was working on its risk factor disclosures.
But on Friday, Nvidia said it needed a five-day extension in a late-filing notice to the SEC because the company had identified "material weaknesses" in its internal controls over financial reporting.
It was the first time Nvidia has failed to submit its quarterly filing on time since September 2006, when the board's audit committee was reviewing Nvidia's stock-option rules.
Nvidia said last week its senior management had failed to "set an appropriate tone at the top" related to self-reporting relationships. It also said it was investigating Ajay Puri, Nvidia's former sales lead, who had been in a relationship with a sales executive at Supermicro, a major Nvidia customer. Puri retired from Nvidia earlier this year.
Nvidia said that while the material weaknesses didn't result in a restatement of Nvidia's financials, investors could no longer rely on the company auditor's conclusions from its annual report.
Huang also faced two days of hearings in Washington, D.C. last week on the company's efforts to prevent its chips from being used in China or by Chinese companies. Nvidia said in Wednesday's filing that ongoing government investigations could cost money, disrupt operations, and divert the time and attention of management.
Nvidia also maintained the way it reports sales by region, even after congressional pressure. Between China (including Hong Kong) and Taiwan, revenue in that region totaled $41.35 billion in the quarter, or 36% of overall sales. Nvidia's top five direct customers in Taiwan presented 91% of regional revenue during the third quarter.
The U.S. was Nvidia's biggest market during the quarter, with $72.9 billion in sales. Nvidia said its five largest direct customers in the U.S. comprised 76% of its revenue in the region, down from 85% in the same quarter last year.
The disclosures in Wednesday's filing are likely to be closely examined by the SEC and in lawsuits, given the issues with Nvidia in recent weeks, said Columbia Business School professor Kathryn Harrigan.
"Missing a deadline like this is pretty significant," Harrigan said in an interview.
—CNBC's Lora Kolodny contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html",
    publishedAt: "2026-12-09T23:53:13+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "here-are-the-five-key-takeaways-from-the-f3890316",
    title: "Here are the five key takeaways from the Fed rate decision and Warsh's press conference",
    titleJa: "Here are the five key takeaways from the Fed rate decision and Warsh's press conference",
    summaryJa: "The Federal Reserve on Wednesday delivered on a quarter-percentage-point rate increase",
    bodyOriginal: `The Federal Reserve on Wednesday delivered on a quarter-percentage-point rate increase, and Chairman Kevin Warsh dropped a few clues about his thinking and what's ahead for the central bank.
Here's a look at five key takeaways from the day's proceedings:
A hawkish hike surprise: While the rate increase was fully baked into the markets, a nod toward two more hikes in 2027 — and a potential third — was at least a little bit of a surprise given recent labor market softness and a rising conviction that inflation could be on the run.
Sorry, Mr. President: The decision saw some 11th-hour drama after CNBC broke a story that Natalie Harp, a close confidante of President Donald Trump, emailed members of the Fed Board of Governors — excluding Warsh — to press the case for lower rates. Not only did the Fed hike, it reaffirmed a clear message that presidential pressure does not apply. Warsh, meanwhile, seemed unaffected. "The president, leaders in Congress, the Treasury secretary, they can express their views on a whole range of matters, including monetary policy. It doesn't upset me, trouble me. I'm interested in their views."
The economy is all good, thank you: Warsh spoke at some pretty serious length in the opening statement of his news conference, and much of the talk touted economic virility. Even with a low level of payroll growth, the chairman said the labor market was doing fine. Warsh said the economy is expanding "at a strong pace," though he did note rising uncertainty "owing in part to geopolitical developments."
Except for inflation: Indeed, inflation remains economic Public Enemy No. 1 in Warsh's book, and he restated the Fed's pledge to get it under control. Inflation "erodes people's sense of well-being, making it among the most regressive and unfair burdens for our fellow Americans. Well, we at the Fed are working to do something about it," he said.
Communication breakdown: Warsh has made no secret of his disdain for the way the central bank has traditionally indicated its thinking and broadcast its policy intentions. From his refusal to participate in the "dot plot" of rate expectations to his approach to the post-meeting news conference, Warsh has been a communication critic. Near the end of the parley with reporters Wednesday afternoon, he delivered vague signs of what's to come, declining to commit to regular news conferences in 2027 and noting, "I'll have more to say about communications and that strategy early next year."
They said it:
"The Fed did what everyone expected and hiked rates 25 [basis points]. (I say "everyone", but the President was hoping for a rate CUT, especially after he wrote to the FOMC demanding such a move. Traitors!)" — Dario Perkins, managing director of global macro at TS Lombard.
Warsh "went out of his way this time to say inflation harms Main Street and erodes 'people's sense of well-being.' Warsh appears to be trying to counter President Trump's rhetoric calling for lower rates to help the economy and affordability pressures." — Heather Long, chief economist, Navy Federal Credit Union.
"Many market participants are drawing parallels to the 2018 hiking cycle and suggesting the Fed could be making a mistake. Markets might decline because of higher rates, but that doesn't mean the Fed has made a mistake. A major difference between now and 2018 is that inflation continues to run well above target, and the Fed failing to act and losing further credibility would be the real mistake and much more costly in the long run." — Lon Erickson, portfolio manager at Thornburg Investment Management.`,
    bodyJa: `The Federal Reserve on Wednesday delivered on a quarter-percentage-point rate increase, and Chairman Kevin Warsh dropped a few clues about his thinking and what's ahead for the central bank.
Here's a look at five key takeaways from the day's proceedings:
A hawkish hike surprise: While the rate increase was fully baked into the markets, a nod toward two more hikes in 2027 — and a potential third — was at least a little bit of a surprise given recent labor market softness and a rising conviction that inflation could be on the run.
Sorry, Mr. President: The decision saw some 11th-hour drama after CNBC broke a story that Natalie Harp, a close confidante of President Donald Trump, emailed members of the Fed Board of Governors — excluding Warsh — to press the case for lower rates. Not only did the Fed hike, it reaffirmed a clear message that presidential pressure does not apply. Warsh, meanwhile, seemed unaffected. "The president, leaders in Congress, the Treasury secretary, they can express their views on a whole range of matters, including monetary policy. It doesn't upset me, trouble me. I'm interested in their views."
The economy is all good, thank you: Warsh spoke at some pretty serious length in the opening statement of his news conference, and much of the talk touted economic virility. Even with a low level of payroll growth, the chairman said the labor market was doing fine. Warsh said the economy is expanding "at a strong pace," though he did note rising uncertainty "owing in part to geopolitical developments."
Except for inflation: Indeed, inflation remains economic Public Enemy No. 1 in Warsh's book, and he restated the Fed's pledge to get it under control. Inflation "erodes people's sense of well-being, making it among the most regressive and unfair burdens for our fellow Americans. Well, we at the Fed are working to do something about it," he said.
Communication breakdown: Warsh has made no secret of his disdain for the way the central bank has traditionally indicated its thinking and broadcast its policy intentions. From his refusal to participate in the "dot plot" of rate expectations to his approach to the post-meeting news conference, Warsh has been a communication critic. Near the end of the parley with reporters Wednesday afternoon, he delivered vague signs of what's to come, declining to commit to regular news conferences in 2027 and noting, "I'll have more to say about communications and that strategy early next year."
They said it:
"The Fed did what everyone expected and hiked rates 25 [basis points]. (I say "everyone", but the President was hoping for a rate CUT, especially after he wrote to the FOMC demanding such a move. Traitors!)" — Dario Perkins, managing director of global macro at TS Lombard.
Warsh "went out of his way this time to say inflation harms Main Street and erodes 'people's sense of well-being.' Warsh appears to be trying to counter President Trump's rhetoric calling for lower rates to help the economy and affordability pressures." — Heather Long, chief economist, Navy Federal Credit Union.
"Many market participants are drawing parallels to the 2018 hiking cycle and suggesting the Fed could be making a mistake. Markets might decline because of higher rates, but that doesn't mean the Fed has made a mistake. A major difference between now and 2018 is that inflation continues to run well above target, and the Fed failing to act and losing further credibility would be the real mistake and much more costly in the long run." — Lon Erickson, portfolio manager at Thornburg Investment Management.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/09/fed-rate-decision-warshs-press-conference-takeaways.html",
    publishedAt: "2026-12-09T22:10:57+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 9,
  },
  {
    id: "federal-reserve-hikes-us-interest-rate-a-75233cfb",
    title: "Federal Reserve hikes US interest rate and signals further rises likely in 2027",
    titleJa: "Federal Reserve hikes US interest rate and signals further rises likely in 2027",
    summaryJa: "It comes after Trump called higher interest rates \"very unfair\" and said lower rates would help the government pay down its debt.",
    bodyOriginal: `Federal Reserve hikes US interest rate and signals further rises likely in 2027
- Published
The US Federal Reserve has hiked interest rates and signalled more increases are likely despite pressure from President Donald Trump to lower them instead.
It raised rates to between 4% and 4.25% as inflation remains above its target, with Fed chair Kevin Warsh saying the central bank is serious about reducing inflation.
"We needed more action. That's why we voted unanimously to raise rates," Warsh said.
Reacting to the rate rise, Trump said the Fed was "doing everything possible to kill the potentially Greatest Economy in the History of America".
Warsh said the US economy was strong and consumer spending remained resilient despite geopolitical uncertainty, with the jobs market seeing close to full employment.
A strong economy needs lower inflation, he added.
"In a vigorous, resilient economy, quite near full employment, our aim is to make this period of expansion longer, more durable, and more far-reaching," he said.
Higher inflation hurts consumers, eroding their sense of wellbeing and "making it among the most aggressive and unfair burdens for our fellow Americans".
"Consumers are showing their resilience, and they will be the biggest beneficiaries of lower inflation," Warsh said.
Prices rose by 3.8% in the year to October - nearly double the Fed's target of 2%.
Most members of the central bank's Open Market Committee think two or three more rate rises will be needed to bring inflation down.
Eight of the committee members think interest rates will need to rise as high as 4.75%-5% to get inflation under control next year, according to its latest economic projections, while another nine foresee a peak of 4.5%-4.75%. Just one member has pencilled in cuts.
Michael Pearce, Oxford Economics' chief US economist, said that while today's increase was expected, the projections for next year were a surprise.
"In the near term, the key uncertainty is disagreement over how quickly to deliver rate hikes," he says.
Kit Rees, investment strategist at Quilter, said inflation remains "stuck". She pointed to the AI boom underpinning the strength of the US economy.
But she said the Fed will look at whether the potential for more regulation of the technology, particularly the rollout of data centres, could hit economic growth.
"For now, though, the economy remains just about robust enough to keep ploughing on in the face of rate hikes."
Trump comments don't upset Warsh
Trump has repeatedly urged the Fed to lower rates.
Following the rate decision, Trump said lower rates would help the US government pay down debt.
In a post on Truth Social, Trump said the Fed has got the "inflation 'yips', and don't realise that SUCCESS does not cause Inflation, STUPIDITY does. LET OUR COUNTRY GROW LIKE NEVER BEFORE!"
Earlier, Trump also shared more direct thoughts with people within the Fed.
Warsh said several of his colleagues received emails from the US president calling for reductions.
The Fed chair said the contents of the email reflected what Trump has said publicly and that the decision to hike rates was not intended as a message to the president.
The Fed chair and the president speak regularly, Warsh said, adding that the pair have a good relationship and he welcomed views from a variety of people.
"I said that we would be independent in the conduct of monetary policy, and that's exactly what we've been. But I want to maybe offer one other point: independent does not mean isolated," he said.
"The president, leaders in Congress, the treasury secretary, they can express their views on a whole range of matters, including monetary policy. That doesn't upset me, trouble me. I'm interested in their views."
- Published5 hours ago`,
    bodyJa: `Federal Reserve hikes US interest rate and signals further rises likely in 2027
- Published
The US Federal Reserve has hiked interest rates and signalled more increases are likely despite pressure from President Donald Trump to lower them instead.
It raised rates to between 4% and 4.25% as inflation remains above its target, with Fed chair Kevin Warsh saying the central bank is serious about reducing inflation.
"We needed more action. That's why we voted unanimously to raise rates," Warsh said.
Reacting to the rate rise, Trump said the Fed was "doing everything possible to kill the potentially Greatest Economy in the History of America".
Warsh said the US economy was strong and consumer spending remained resilient despite geopolitical uncertainty, with the jobs market seeing close to full employment.
A strong economy needs lower inflation, he added.
"In a vigorous, resilient economy, quite near full employment, our aim is to make this period of expansion longer, more durable, and more far-reaching," he said.
Higher inflation hurts consumers, eroding their sense of wellbeing and "making it among the most aggressive and unfair burdens for our fellow Americans".
"Consumers are showing their resilience, and they will be the biggest beneficiaries of lower inflation," Warsh said.
Prices rose by 3.8% in the year to October - nearly double the Fed's target of 2%.
Most members of the central bank's Open Market Committee think two or three more rate rises will be needed to bring inflation down.
Eight of the committee members think interest rates will need to rise as high as 4.75%-5% to get inflation under control next year, according to its latest economic projections, while another nine foresee a peak of 4.5%-4.75%. Just one member has pencilled in cuts.
Michael Pearce, Oxford Economics' chief US economist, said that while today's increase was expected, the projections for next year were a surprise.
"In the near term, the key uncertainty is disagreement over how quickly to deliver rate hikes," he says.
Kit Rees, investment strategist at Quilter, said inflation remains "stuck". She pointed to the AI boom underpinning the strength of the US economy.
But she said the Fed will look at whether the potential for more regulation of the technology, particularly the rollout of data centres, could hit economic growth.
"For now, though, the economy remains just about robust enough to keep ploughing on in the face of rate hikes."
Trump comments don't upset Warsh
Trump has repeatedly urged the Fed to lower rates.
Following the rate decision, Trump said lower rates would help the US government pay down debt.
In a post on Truth Social, Trump said the Fed has got the "inflation 'yips', and don't realise that SUCCESS does not cause Inflation, STUPIDITY does. LET OUR COUNTRY GROW LIKE NEVER BEFORE!"
Earlier, Trump also shared more direct thoughts with people within the Fed.
Warsh said several of his colleagues received emails from the US president calling for reductions.
The Fed chair said the contents of the email reflected what Trump has said publicly and that the decision to hike rates was not intended as a message to the president.
The Fed chair and the president speak regularly, Warsh said, adding that the pair have a good relationship and he welcomed views from a variety of people.
"I said that we would be independent in the conduct of monetary policy, and that's exactly what we've been. But I want to maybe offer one other point: independent does not mean isolated," he said.
"The president, leaders in Congress, the treasury secretary, they can express their views on a whole range of matters, including monetary policy. That doesn't upset me, trouble me. I'm interested in their views."
- Published5 hours ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cxlylp5lg25vo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T21:02:37+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/dcf2/live/bf058e30-f41c-11f1-90a5-01f102bdb52c.jpg",
    readTime: 9,
  },
  {
    id: "ni-numbers-and-account-information-stole-b5de3048",
    title: "NI numbers and account information stolen in Hargreaves Lansdown cyber-attack",
    titleJa: "NI numbers and account information stolen in Hargreaves Lansdown cyber-attack",
    summaryJa: "Other personal information including names and dates of birth was compromised in the incident.",
    bodyOriginal: `NI numbers and account information stolen in Hargreaves Lansdown cyber-attack
- Published
UK financial services giant Hargreaves Lansdown says an unauthorised third party has obtained some client data, including National Insurance (NI) numbers.
A spokesperson told the BBC that money and investments were "safe". Other personal information of some clients, including names and dates of birth, were accessed.
Hargreaves Lansdown is the UK's largest direct-to-consumer investment platform, used by people to buy and sell investments such as shares. According to its website, it is used by more than two million people.
The spokesperson said the investment firm had found "no evidence" that "bank account details, copies of identity documents or client passwords" had been stolen.
The incident has been "contained and resolved", they added, with "no ongoing unauthorised access". They added that relevant authorities had been notified.
Clients are being contacted directly with information on how they may have been affected and any steps they should take.
An email seen by the BBC, sent from Hargreaves Lansdown to an affected customer, said contact information and "account information such as balances of holdings" had also been stolen.
The email warned customers to be wary of unexpected communication claiming to be from the firm, and that it would never ask them to disclose details such as login credentials or ask for money to be moved to another account.
It said it had arranged "free access" to an online credit and identity monitoring service for affected clients "to provide additional protection".
The Information Commissioner's Office confirmed it had received a breach report. It advised customers to check for updates from Hargreaves Lansdown and follow advice from them.
A spokesperson added: "We understand that these incidents can be concerning for the public."
Sam Richardson, editor of Which? Money, said it was "deeply worrying that such a well-known financial institution has been the subject of a hack in which personal data has been lost".
He said it was "essential" for the firm to provide "clear and timely updates to affected customers", adding that clients would "undoubtedly be worried about the impact of their personal data falling into the hands of hackers".
In March, Hargreaves Lansdown was hit by technical issues which affected thousands of clients trying to use the mobile app and website.
'Collective action'
Marijus Briedis, chief technology officer at NordVPN, said the knowledge of how much someone had invested, as well as their personal details, set up a "dream scenario for cybercriminals".
"Hargreaves Lansdown has reassured people that their money and investments are safe, but stolen information can remain useful to criminals for years," he said.
"You can change a password, but your date of birth and National Insurance number stay with you for life."
The news of the incident comes the same day the government announced plans to give police and courts new powers to block cyber-crime suspects from certain online activity.
Setting out the plan in East London, security minister Dan Jarvis said: "We have seen the cost of cyber-attacks to businesses across the country, from major British brands having to halt operations, to swathes of start-ups crippled before they have a chance to thrive."
He said the issue was a "shared responsibility that demands collective action".
On 26 November, the Department of Work and Pensions was hit by a cyber-attack, which Prime Minister Andy Burnham later told MPs was probably carried out using AI tools.
Millions were without access to online pensions and benefits systems for several days after the government was forced to take platforms offline as a precautionary measure.
Get in touch
How have you been affected by the issues raised in this story? Get in touch.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `NI numbers and account information stolen in Hargreaves Lansdown cyber-attack
- Published
UK financial services giant Hargreaves Lansdown says an unauthorised third party has obtained some client data, including National Insurance (NI) numbers.
A spokesperson told the BBC that money and investments were "safe". Other personal information of some clients, including names and dates of birth, were accessed.
Hargreaves Lansdown is the UK's largest direct-to-consumer investment platform, used by people to buy and sell investments such as shares. According to its website, it is used by more than two million people.
The spokesperson said the investment firm had found "no evidence" that "bank account details, copies of identity documents or client passwords" had been stolen.
The incident has been "contained and resolved", they added, with "no ongoing unauthorised access". They added that relevant authorities had been notified.
Clients are being contacted directly with information on how they may have been affected and any steps they should take.
An email seen by the BBC, sent from Hargreaves Lansdown to an affected customer, said contact information and "account information such as balances of holdings" had also been stolen.
The email warned customers to be wary of unexpected communication claiming to be from the firm, and that it would never ask them to disclose details such as login credentials or ask for money to be moved to another account.
It said it had arranged "free access" to an online credit and identity monitoring service for affected clients "to provide additional protection".
The Information Commissioner's Office confirmed it had received a breach report. It advised customers to check for updates from Hargreaves Lansdown and follow advice from them.
A spokesperson added: "We understand that these incidents can be concerning for the public."
Sam Richardson, editor of Which? Money, said it was "deeply worrying that such a well-known financial institution has been the subject of a hack in which personal data has been lost".
He said it was "essential" for the firm to provide "clear and timely updates to affected customers", adding that clients would "undoubtedly be worried about the impact of their personal data falling into the hands of hackers".
In March, Hargreaves Lansdown was hit by technical issues which affected thousands of clients trying to use the mobile app and website.
'Collective action'
Marijus Briedis, chief technology officer at NordVPN, said the knowledge of how much someone had invested, as well as their personal details, set up a "dream scenario for cybercriminals".
"Hargreaves Lansdown has reassured people that their money and investments are safe, but stolen information can remain useful to criminals for years," he said.
"You can change a password, but your date of birth and National Insurance number stay with you for life."
The news of the incident comes the same day the government announced plans to give police and courts new powers to block cyber-crime suspects from certain online activity.
Setting out the plan in East London, security minister Dan Jarvis said: "We have seen the cost of cyber-attacks to businesses across the country, from major British brands having to halt operations, to swathes of start-ups crippled before they have a chance to thrive."
He said the issue was a "shared responsibility that demands collective action".
On 26 November, the Department of Work and Pensions was hit by a cyber-attack, which Prime Minister Andy Burnham later told MPs was probably carried out using AI tools.
Millions were without access to online pensions and benefits systems for several days after the government was forced to take platforms offline as a precautionary measure.
Get in touch
How have you been affected by the issues raised in this story? Get in touch.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6vg2zw3z7wqo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T19:19:54+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9bba/live/ba06fef0-f3ef-11f1-b8ff-c92a45682c89.jpg",
    readTime: 10,
  },
  {
    id: "businesses-told-to-patch-systems-over-vu-c2bfdd71",
    title: "Businesses told to patch systems over vulnerability in Microsoft software",
    titleJa: "Businesses told to patch systems over vulnerability in Microsoft software",
    summaryJa: "The NCSC says the weakness could allow malicious actors to remotely execute code on a computer.",
    bodyOriginal: `Businesses told to patch systems over vulnerability in Microsoft software
- Published
Businesses in the UK have been told to take "immediate action" over a "critical vulnerability" with a Microsoft software platform.
The National Cyber Security Centre said the weakness with Microsoft .Net Framework could allow malicious actors to remotely execute code on a computer.
It said it was aware of "active exploitation" of the vulnerability.
The .Net Framework is a ready-made layer of computer code, allowing developers to more quickly and easily create websites and applications that run online.
It has been widely used by web developers for years since its release by Microsoft in the early 2000s.
Microsoft has told customers to apply the latest security update to servers running affected versions of .Net "as soon as possible".
It said the vulnerability impacted .Net Framework versions 3.5, 4.6.2, 4.7, 4.7.1, 4.7.2, 4.8 and 4.8.1.
The central fear over the .Net vulnerability is websites and applications being attacked through what's referred to as "code injection".
That process includes a hacker or another unauthorized entity breaching a web platform or tool and essentially rewriting the code to take control.
Cyber security firm Huntress said it had seen more than 500 servers across 465 businesses, external impacted by efforts to exploit the flaw.
And the Internet Storm Center, which monitors cyber threats, raised the threat level to "yellow" - warning it was "extremely dangerous".
"It is a reminder, not that we need one, of the volume of activity that we are currently experiencing with regard to cyber criminality," security minister Dan Jarvis told Radio 4's PM.
"The prime minister is particularly keen to use the chairship of the G20 to make sure that collectively with our international allies we are best-placed to guard against the nature of the threat that undoubtedly we are facing and will continue to face in the future."
Microsoft credited vulnerability researcher Adam Kues with finding the flaw.
He wrote in a blog post, external that he used OpenAI's frontier AI model Daybreak to identify the issue.
Kues did not publish a detailed technical explanation of how the vulnerability works due to how "easy-to-exploit" it is, as well as the widespread use of the Microsoft software it targets.
It comes the day after Microsoft President Brad Smith told the BBC the world was on "borrowed time" with AI safety.
"When we talk to people who work in the labs, they worry that what they're creating for 2027 is even more powerful than what they created for 2026 and it will be even more difficult to control," he told BBC Radio 4's World at One.
"I think the fundamental question for all of us is, are we going to wait for something truly catastrophic to happen, or will we act before there is this kind of accident?"
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `Businesses told to patch systems over vulnerability in Microsoft software
- Published
Businesses in the UK have been told to take "immediate action" over a "critical vulnerability" with a Microsoft software platform.
The National Cyber Security Centre said the weakness with Microsoft .Net Framework could allow malicious actors to remotely execute code on a computer.
It said it was aware of "active exploitation" of the vulnerability.
The .Net Framework is a ready-made layer of computer code, allowing developers to more quickly and easily create websites and applications that run online.
It has been widely used by web developers for years since its release by Microsoft in the early 2000s.
Microsoft has told customers to apply the latest security update to servers running affected versions of .Net "as soon as possible".
It said the vulnerability impacted .Net Framework versions 3.5, 4.6.2, 4.7, 4.7.1, 4.7.2, 4.8 and 4.8.1.
The central fear over the .Net vulnerability is websites and applications being attacked through what's referred to as "code injection".
That process includes a hacker or another unauthorized entity breaching a web platform or tool and essentially rewriting the code to take control.
Cyber security firm Huntress said it had seen more than 500 servers across 465 businesses, external impacted by efforts to exploit the flaw.
And the Internet Storm Center, which monitors cyber threats, raised the threat level to "yellow" - warning it was "extremely dangerous".
"It is a reminder, not that we need one, of the volume of activity that we are currently experiencing with regard to cyber criminality," security minister Dan Jarvis told Radio 4's PM.
"The prime minister is particularly keen to use the chairship of the G20 to make sure that collectively with our international allies we are best-placed to guard against the nature of the threat that undoubtedly we are facing and will continue to face in the future."
Microsoft credited vulnerability researcher Adam Kues with finding the flaw.
He wrote in a blog post, external that he used OpenAI's frontier AI model Daybreak to identify the issue.
Kues did not publish a detailed technical explanation of how the vulnerability works due to how "easy-to-exploit" it is, as well as the widespread use of the Microsoft software it targets.
It comes the day after Microsoft President Brad Smith told the BBC the world was on "borrowed time" with AI safety.
"When we talk to people who work in the labs, they worry that what they're creating for 2027 is even more powerful than what they created for 2026 and it will be even more difficult to control," he told BBC Radio 4's World at One.
"I think the fundamental question for all of us is, are we going to wait for something truly catastrophic to happen, or will we act before there is this kind of accident?"
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6j9mpxz8e7go?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T19:05:08+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/432f/live/05be2300-f3f5-11f1-b8ff-c92a45682c89.jpg",
    readTime: 7,
  },
  {
    id: "megaspeed-denies-links-to-man-accused-of-f601d82d",
    title: "Megaspeed denies links to man accused of diverting Nvidia chips to China",
    titleJa: "Megaspeed denies links to man accused of diverting Nvidia chips to China",
    summaryJa: "Megaspeed's boss said a man claiming to act on the company's behalf was 'never authorised' to do so.",
    bodyOriginal: `Megaspeed denies links to man accused of diverting Nvidia chips to China
- Published
Megaspeed has denied it has any ties to a man accused of smuggling billions of dollars worth of Nvidia chips into China.
The Singaporean technology firm is at the centre of the ongoing scandal surrounding Nvidia and its chief executive Jensen Huang - who had an affair with its former executive, a suspected Chinese intelligence asset.
US federal attorneys on Monday charged a Chinese national, Shuwei "Sam" Shao, with diverting Nvidia chips on behalf of Megaspeed for the benefit of its customers in China.
Tan Yong Pong, Megaspeed's chairman and chief executive, rejected the claims, saying the firm had "never authorised Shao to act on its behalf in any capacity".
Pong went on to state: "Any activities conducted by Shao under the name of Megaspeed are entirely unrelated to the company."
Megaspeed was a little known firm based in Singapore until October, when allegations about Alice Huang working for China and her personal involvement with Jensen Huang became public.
Jensen Huang has already sat through days of private and public testimony over his extramarital affair with Alice Huang, saying he knew little about her or Megaspeed.
However, Huang said last week he did not believe Megaspeed had ever diverted Nvidia chips to entities in China.
"We know our customers, and we don't sell to customers who divert, or would divert," he said.
US attorneys made clear they disagreed with that assessment, referring to Megaspeed as a company "that purports to provide legitimate cloud computing services but also facilitates the diversion of export-controlled technology to China".
As for Megaspeed, it had earlier distanced itself from Alice Huang, saying last month that she left the firm in 2025.
Pong suggested on Tuesday that Megaspeed may pursue its own legal action against Shao, noting the company could "seek remedies against Shao for any losses or damages caused to the Company as a result of his unauthorised or unlawful use of the Company's name".
"The company is undertaking an internal investigation and is committed to fully cooperating with the US government," Pong added.
In an unsealed indictment of Shao, US attorneys for the Department of Justice in New York said he had worked since at least 2024 to purchase 1,000 or more computer servers containing Nvidia chips.
He did so with the help of two other men, Yih-Shyan "Wally" Liaw and Ruei-Tsang "Steven" Chang. Liaw co-founded and was a top executive of Super Micro Computer Inc., a company based in Silicon Valley that manufactures computer servers. Chang was a sales manager in Taiwan for the company.
The value of the purchases Shao allegedly facilitated was at least $2.5 billion, US attorneys said.
The Nvidia chips within the servers were barred under US export laws from being sold to any entity within China.
However, Shao, Liaw and Chang allegedly conspired to make it appear as though the computer servers that had been purchased were to be used in the US.
They set up "dummy" servers that could pass inspections by representatives of Supermicro, which had previously refused to sell directly to Megaspeed due to compliance issues.
"In fact the actual servers had already been unlawfully shipped to China," the US attorneys said on Tuesday.
The US attorneys also claimed that Liaw, the Supermicro executive, admitted in private messages that Megaspeed was the "downstream buyer" of the transactions taking place through Shao.`,
    bodyJa: `Megaspeed denies links to man accused of diverting Nvidia chips to China
- Published
Megaspeed has denied it has any ties to a man accused of smuggling billions of dollars worth of Nvidia chips into China.
The Singaporean technology firm is at the centre of the ongoing scandal surrounding Nvidia and its chief executive Jensen Huang - who had an affair with its former executive, a suspected Chinese intelligence asset.
US federal attorneys on Monday charged a Chinese national, Shuwei "Sam" Shao, with diverting Nvidia chips on behalf of Megaspeed for the benefit of its customers in China.
Tan Yong Pong, Megaspeed's chairman and chief executive, rejected the claims, saying the firm had "never authorised Shao to act on its behalf in any capacity".
Pong went on to state: "Any activities conducted by Shao under the name of Megaspeed are entirely unrelated to the company."
Megaspeed was a little known firm based in Singapore until October, when allegations about Alice Huang working for China and her personal involvement with Jensen Huang became public.
Jensen Huang has already sat through days of private and public testimony over his extramarital affair with Alice Huang, saying he knew little about her or Megaspeed.
However, Huang said last week he did not believe Megaspeed had ever diverted Nvidia chips to entities in China.
"We know our customers, and we don't sell to customers who divert, or would divert," he said.
US attorneys made clear they disagreed with that assessment, referring to Megaspeed as a company "that purports to provide legitimate cloud computing services but also facilitates the diversion of export-controlled technology to China".
As for Megaspeed, it had earlier distanced itself from Alice Huang, saying last month that she left the firm in 2025.
Pong suggested on Tuesday that Megaspeed may pursue its own legal action against Shao, noting the company could "seek remedies against Shao for any losses or damages caused to the Company as a result of his unauthorised or unlawful use of the Company's name".
"The company is undertaking an internal investigation and is committed to fully cooperating with the US government," Pong added.
In an unsealed indictment of Shao, US attorneys for the Department of Justice in New York said he had worked since at least 2024 to purchase 1,000 or more computer servers containing Nvidia chips.
He did so with the help of two other men, Yih-Shyan "Wally" Liaw and Ruei-Tsang "Steven" Chang. Liaw co-founded and was a top executive of Super Micro Computer Inc., a company based in Silicon Valley that manufactures computer servers. Chang was a sales manager in Taiwan for the company.
The value of the purchases Shao allegedly facilitated was at least $2.5 billion, US attorneys said.
The Nvidia chips within the servers were barred under US export laws from being sold to any entity within China.
However, Shao, Liaw and Chang allegedly conspired to make it appear as though the computer servers that had been purchased were to be used in the US.
They set up "dummy" servers that could pass inspections by representatives of Supermicro, which had previously refused to sell directly to Megaspeed due to compliance issues.
"In fact the actual servers had already been unlawfully shipped to China," the US attorneys said on Tuesday.
The US attorneys also claimed that Liaw, the Supermicro executive, admitted in private messages that Megaspeed was the "downstream buyer" of the transactions taking place through Shao.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6jd7pvllve8o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T17:45:48+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/128c/live/34719bb0-f3ef-11f1-b8ff-c92a45682c89.jpg",
    readTime: 9,
  },
  {
    id: "auto-giant-stellantis-shares-hit-lowest-2a4727bd",
    title: "Auto giant Stellantis shares hit lowest level since 2021 merger as investors question its comeback",
    titleJa: "Auto giant Stellantis shares hit lowest level since 2021 merger as investors question its comeback",
    summaryJa: "Moody’s recently lowered its outlook on Stellantis’ bond ratings to negative, warning that continued cash burn in 2027 could strain its balance sheet.",
    bodyOriginal: `Shares of auto giant Stellantis have fallen to their lowest level since the formation of the group in early 2021, as analysts cast serious doubt over its 60-billion-euro ($65 billion) turnaround plan to restore profitability.
Milan-listed shares of Stellantis fell 1% on Wednesday morning, reversing earlier gains and notching fresh record lows.
The stock, which is down nearly 70% so far this year, closed 5.6% lower in the previous session, hitting its lowest level since the company was formed via the merger of Fiat Chrysler Automobiles and Groupe PSA in January 2021.
The multinational conglomerate, which owns household names including Jeep, Dodge, Fiat, Chrysler and Peugeot, has been under growing pressure in recent weeks, following a flurry of downgrades from banks and rating agencies.
Moody's Ratings lowered the outlook on Stellantis' bond ratings to negative earlier this week, citing risks that the company will not be able to contain its cash burn into next year, negatively affecting its balance sheet and potentially further delaying its comeback.
UBS and Oddo both previously downgraded their ratings for the stock, according to multiple media reports.
Stellantis' turnaround plan, announced in May, includes a 36-billion-euro investment in its portfolio of automotive brands, with 60% of the cash earmarked for its struggling North America unit. It also plans to introduce new vehicles, refresh models, and incorporate new technologies in its products.
Speaking to investors in late October, Stellantis CEO Antonio Filosa said the company's turnaround plan was ahead of schedule, adding that he expects the group to exceed its previously announced cost-cutting target of 6 billion euros by 2028.
The company also reconfirmed its 2026 guidance and target to achieve positive free cash flow next year, a key focus for investors.
Robust competition
Speaking to CNBC in an interview recorded ahead of the Paris Motor Show in October, Stellantis' Filosa called on the European Commission, the EU's executive arm, to help establish a "real level playing field" for automotive manufacturers as Chinese car brands continue to hoover up market share.
"What does it mean? That in concrete terms means to work on true regulation. CO2 emission number one. Number two, Made in Europe," Filosa told CNBC's Charlotte Reed.
The proposed Made in Europe legislation, part of the EU's Industrial Accelerator Act, is designed to protect the bloc's industries from unfair international competition by prioritizing European-made goods.
Filosa said the legislation should be designed to incentivize, reward and protect companies that design, engineer and produce cars in Europe.
Western car giants are currently battling crises on multiple fronts, with rising production costs, intense competition from China, and a bumpy electric vehicle transition all showing their strain.
Staff at German luxury car manufacturer Mercedes-Benz Group, for example, recently agreed to work an additional 2.5 hours per week without pay as part of a labor deal designed to keep its German factories from closure. The negotiated deal remains subject to approval by relevant bodies.
— CNBC's Michael Wayland and Sawdah Bhaimiya both contributed to this report.`,
    bodyJa: `Shares of auto giant Stellantis have fallen to their lowest level since the formation of the group in early 2021, as analysts cast serious doubt over its 60-billion-euro ($65 billion) turnaround plan to restore profitability.
Milan-listed shares of Stellantis fell 1% on Wednesday morning, reversing earlier gains and notching fresh record lows.
The stock, which is down nearly 70% so far this year, closed 5.6% lower in the previous session, hitting its lowest level since the company was formed via the merger of Fiat Chrysler Automobiles and Groupe PSA in January 2021.
The multinational conglomerate, which owns household names including Jeep, Dodge, Fiat, Chrysler and Peugeot, has been under growing pressure in recent weeks, following a flurry of downgrades from banks and rating agencies.
Moody's Ratings lowered the outlook on Stellantis' bond ratings to negative earlier this week, citing risks that the company will not be able to contain its cash burn into next year, negatively affecting its balance sheet and potentially further delaying its comeback.
UBS and Oddo both previously downgraded their ratings for the stock, according to multiple media reports.
Stellantis' turnaround plan, announced in May, includes a 36-billion-euro investment in its portfolio of automotive brands, with 60% of the cash earmarked for its struggling North America unit. It also plans to introduce new vehicles, refresh models, and incorporate new technologies in its products.
Speaking to investors in late October, Stellantis CEO Antonio Filosa said the company's turnaround plan was ahead of schedule, adding that he expects the group to exceed its previously announced cost-cutting target of 6 billion euros by 2028.
The company also reconfirmed its 2026 guidance and target to achieve positive free cash flow next year, a key focus for investors.
Robust competition
Speaking to CNBC in an interview recorded ahead of the Paris Motor Show in October, Stellantis' Filosa called on the European Commission, the EU's executive arm, to help establish a "real level playing field" for automotive manufacturers as Chinese car brands continue to hoover up market share.
"What does it mean? That in concrete terms means to work on true regulation. CO2 emission number one. Number two, Made in Europe," Filosa told CNBC's Charlotte Reed.
The proposed Made in Europe legislation, part of the EU's Industrial Accelerator Act, is designed to protect the bloc's industries from unfair international competition by prioritizing European-made goods.
Filosa said the legislation should be designed to incentivize, reward and protect companies that design, engineer and produce cars in Europe.
Western car giants are currently battling crises on multiple fronts, with rising production costs, intense competition from China, and a bumpy electric vehicle transition all showing their strain.
Staff at German luxury car manufacturer Mercedes-Benz Group, for example, recently agreed to work an additional 2.5 hours per week without pay as part of a labor deal designed to keep its German factories from closure. The negotiated deal remains subject to approval by relevant bodies.
— CNBC's Michael Wayland and Sawdah Bhaimiya both contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/09/stellantis-shares-turnaround-plan.html",
    publishedAt: "2026-12-09T10:48:36+00:00",
    category: "自動車",
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    readTime: 8,
  },
  {
    id: "spotify-to-cut-5-of-its-workforce-sees-m-739521e2",
    title: "Spotify to cut 5% of its workforce, sees more reductions in 2027",
    titleJa: "Spotify to cut 5% of its workforce, sees more reductions in 2027",
    summaryJa: "Spotify is set to reduce its workforce by about 5%, as part of a broader shake-up of its organization which could see further cuts next year.",
    bodyOriginal: `Spotify said Wednesday it plans to reduce its workforce by about 5% as part of a broader shake-up that could see its Netherlands office close, with further cuts expected next year.
The music giant is reorganizing its leadership and "simplifying" how the company operates, Spotify co-CEOs Alex Norström and Gustav Söderström announced in a joint statement.
"Today, that means saying goodbye to approximately 5% of our workforce, around 400 colleagues," Norström and Söderström said. "This is the hardest kind of decision we make."
"We are also proposing changes in some countries, subject to workers council consultation, that may affect around 250 roles in 2027," they added.
The company cited the industry's "biggest shift since piracy and the move to mobile" for the cuts, saying it needs "clearer ownership and resourceful teams that decide and act quickly."
Shares in the digital streaming service were up 1% in extended trading, having closed 1.07% higher on Tuesday.
Artificial intelligence has sparked major disruption in the music industry as labels struggle to protect artists from copyright issues as AI-generated music imitating singers floods social media platforms.
Spotify announced a deal with Universal Music Group in May that will let users create covers and remixes using the voices of artists and songwriters who agree.
Earlier this year, Spotify reduced contractors, closed some open roles, and saved money on real estate, software, and vendors, in order to reduce the number of job cuts.
The company laid off 2% of its workforce, or 200 employees, in 2023 as part of a pivot in its podcasting unit.
Spotify is also planning to reduce its engineering footprint in Germany so its R&D missions can be concentrated in fewer locations, such as key cities like London, São Paulo, New York, Singapore and Los Angeles.
The digital streaming service saw revenue rise 16% to 4.97 billion euros ($5.4 billion) in the third quarter. Premium subscribers rose 9% year-on-year to 306 million, it said in an October statement.
— Hugh Leask contributed to this report`,
    bodyJa: `Spotify said Wednesday it plans to reduce its workforce by about 5% as part of a broader shake-up that could see its Netherlands office close, with further cuts expected next year.
The music giant is reorganizing its leadership and "simplifying" how the company operates, Spotify co-CEOs Alex Norström and Gustav Söderström announced in a joint statement.
"Today, that means saying goodbye to approximately 5% of our workforce, around 400 colleagues," Norström and Söderström said. "This is the hardest kind of decision we make."
"We are also proposing changes in some countries, subject to workers council consultation, that may affect around 250 roles in 2027," they added.
The company cited the industry's "biggest shift since piracy and the move to mobile" for the cuts, saying it needs "clearer ownership and resourceful teams that decide and act quickly."
Shares in the digital streaming service were up 1% in extended trading, having closed 1.07% higher on Tuesday.
Artificial intelligence has sparked major disruption in the music industry as labels struggle to protect artists from copyright issues as AI-generated music imitating singers floods social media platforms.
Spotify announced a deal with Universal Music Group in May that will let users create covers and remixes using the voices of artists and songwriters who agree.
Earlier this year, Spotify reduced contractors, closed some open roles, and saved money on real estate, software, and vendors, in order to reduce the number of job cuts.
The company laid off 2% of its workforce, or 200 employees, in 2023 as part of a pivot in its podcasting unit.
Spotify is also planning to reduce its engineering footprint in Germany so its R&D missions can be concentrated in fewer locations, such as key cities like London, São Paulo, New York, Singapore and Los Angeles.
The digital streaming service saw revenue rise 16% to 4.97 billion euros ($5.4 billion) in the third quarter. Premium subscribers rose 9% year-on-year to 306 million, it said in an October statement.
— Hugh Leask contributed to this report`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/09/spotify-layoff-workforce-job-cuts.html",
    publishedAt: "2026-12-09T10:33:14+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 5,
  },
  {
    id: "ferrari-boss-says-controversial-ev-was-l-805c21fb",
    title: "Ferrari boss says controversial EV was launched in wrong colour",
    titleJa: "Ferrari boss says controversial EV was launched in wrong colour",
    summaryJa: "The luxury car brand faced a fierce fan backlash when the Luce was unveiled in May.",
    bodyOriginal: `Ferrari boss says controversial EV was launched in wrong colour
- Published
The Ferrari Luce, the supercar maker's first electric vehicle, was released in the wrong colour, the firm's boss Benedetto Vigna has said.
The firm faced a fierce backlash in May after it unveiled a light-blue version of the $600,000 (£460,820) Luce, the work of Apple iPhone designer Jony Ive.
"We got that wrong. Full stop," Vigna told Italian newspaper Il Sole 24 Ore on Tuesday. "I would have chosen darker, more elegant shades."
Without a petrol engine or the sleek profile of typical Ferraris, the Luce is unlike most models produced by the luxury brand, leading to a slew of criticism and memes mocking the car.
It marked a departure from Ferrari's previous decision to rule out the production of electric cars to focus on hybrid vehicles powered by both petrol and electricity.
The Luce also lacks the distinctive engine noise and low-sitting profile of a traditional petrol-powered Ferrari sportscar, frustrating some fans.
Pictures of the car in light blue, a shade the firm calls Azzurro La Plata, no longer appear on the Luce's main page on Ferrari's website.
The BBC has contacted Ferrari for comment.
In the interview, the Ferrari boss said the light-blue Luce may have been popular in some markets around the world - like California, China, and India - but did not work in the company's home country, Italy.
"Around here, how many people do you see dressed like that?" Vigna said.
The shade of blue is inspired by Argentinian racing teams from the 1950s and has for years been used for many Ferrari sports cars.
The traditional Ferrari red is known as Rosso Corsa (race red). It was originally the national racing colour for Italian cars, used by the likes of Alfa Romeo and Maserati as well as Ferrari.
Vigna said the days that followed the Luce's launch were "challenging" but continued to defend the Luce, citing "strong interest" from buyers.
"True innovation is never consensual, people need time to understand it," Vigna said.
But not all Ferrari fans are convinced. Australia-based luxury car dealer Shaun Baker told the BBC: "It doesn't matter what colour you make that car."
"It will still be ugly and it will still be electric which would still cause Enzo [Ferrari] to roll in his grave," Baker said, referring to the firm's founder.
The high-profile launch of the Luce in May included a viewing by Pope Leo XIV.
Investors and even politicians weighed in with their opinions about the car, which is Italian for "light".
"This is supposed to be innovation? I wonder what Enzo Ferrari would say," Italy's deputy prime minister and transport minister Matteo Salvini said.
Former Ferrari chairman Luca Cordero di Montezemolo said earlier this year that the Luce risks "the destruction of a legend" and the firm should remove its iconic badge from the car.
Ferrari's shares fell by 8% the day after its unveiling.
The firm's chief marketing and commercial officer, Enrico Galliera, left the company just weeks after the Luce's launch.
The executive had worked at Ferrari for 16 years, though there was no mention of the car's launch in the statement about Galliera's departure.
Despite the backlash, Ferrari said in October that its order books for the Luce had already been filled for the whole of 2027.
A white version of the car fetched $40m at a charity sale in August, setting a record for a new vehicle sold at auction.
Related topics
- Published27 May`,
    bodyJa: `Ferrari boss says controversial EV was launched in wrong colour
- Published
The Ferrari Luce, the supercar maker's first electric vehicle, was released in the wrong colour, the firm's boss Benedetto Vigna has said.
The firm faced a fierce backlash in May after it unveiled a light-blue version of the $600,000 (£460,820) Luce, the work of Apple iPhone designer Jony Ive.
"We got that wrong. Full stop," Vigna told Italian newspaper Il Sole 24 Ore on Tuesday. "I would have chosen darker, more elegant shades."
Without a petrol engine or the sleek profile of typical Ferraris, the Luce is unlike most models produced by the luxury brand, leading to a slew of criticism and memes mocking the car.
It marked a departure from Ferrari's previous decision to rule out the production of electric cars to focus on hybrid vehicles powered by both petrol and electricity.
The Luce also lacks the distinctive engine noise and low-sitting profile of a traditional petrol-powered Ferrari sportscar, frustrating some fans.
Pictures of the car in light blue, a shade the firm calls Azzurro La Plata, no longer appear on the Luce's main page on Ferrari's website.
The BBC has contacted Ferrari for comment.
In the interview, the Ferrari boss said the light-blue Luce may have been popular in some markets around the world - like California, China, and India - but did not work in the company's home country, Italy.
"Around here, how many people do you see dressed like that?" Vigna said.
The shade of blue is inspired by Argentinian racing teams from the 1950s and has for years been used for many Ferrari sports cars.
The traditional Ferrari red is known as Rosso Corsa (race red). It was originally the national racing colour for Italian cars, used by the likes of Alfa Romeo and Maserati as well as Ferrari.
Vigna said the days that followed the Luce's launch were "challenging" but continued to defend the Luce, citing "strong interest" from buyers.
"True innovation is never consensual, people need time to understand it," Vigna said.
But not all Ferrari fans are convinced. Australia-based luxury car dealer Shaun Baker told the BBC: "It doesn't matter what colour you make that car."
"It will still be ugly and it will still be electric which would still cause Enzo [Ferrari] to roll in his grave," Baker said, referring to the firm's founder.
The high-profile launch of the Luce in May included a viewing by Pope Leo XIV.
Investors and even politicians weighed in with their opinions about the car, which is Italian for "light".
"This is supposed to be innovation? I wonder what Enzo Ferrari would say," Italy's deputy prime minister and transport minister Matteo Salvini said.
Former Ferrari chairman Luca Cordero di Montezemolo said earlier this year that the Luce risks "the destruction of a legend" and the firm should remove its iconic badge from the car.
Ferrari's shares fell by 8% the day after its unveiling.
The firm's chief marketing and commercial officer, Enrico Galliera, left the company just weeks after the Luce's launch.
The executive had worked at Ferrari for 16 years, though there was no mention of the car's launch in the statement about Galliera's departure.
Despite the backlash, Ferrari said in October that its order books for the Luce had already been filled for the whole of 2027.
A white version of the car fetched $40m at a charity sale in August, setting a record for a new vehicle sold at auction.
Related topics
- Published27 May`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6qj5pe2znj9o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T09:57:07+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d750/live/61a08e50-f388-11f1-b1cc-9feef72b348a.jpg",
    readTime: 9,
  },
  {
    id: "anthropic-tries-to-block-claude-ai-from-71f560df",
    title: "Anthropic tries to block Claude AI from being used to crack security systems",
    titleJa: "Anthropic tries to block Claude AI from being used to crack security systems",
    summaryJa: "Tech giants have urged organisations to beef up cyber-security measures over fears of AI attacks.",
    bodyOriginal: `Anthropic tries to block Claude AI from being used to crack security systems
- Published
Artificial intelligence (AI) giant Anthropic has announced safety measures to try to stop its Claude models from being used to find ways to break into crucial digital security systems.
Anthropic and rival OpenAI have both recently warned that AI could be used to target newly discovered vulnerabilities across the internet and called for urgent action.
Sam McCandlish, Anthropic's chief architect, said that AI's capabilities in maths and cryptography were "improving rapidly" and its safeguards "need to keep pace".
Cryptography uses complex maths to protect data from unauthorised access, including information stored or transmitted by banking apps and online databases.
McCandlish said: "Our goal is to make Claude as hard as possible to misuse while putting increasingly powerful AI in the hands of defenders."
His comments came after Microsoft president Brad Smith told the BBC that the world is on "borrowed time" as he called for global action to address AI's risks.
Writing on social media platform X, McCandlish said Anthropic had expanded its cyber-security safeguards for AI models Claude Fable 5.2, Claude Opus 5.5, and Claude Mythos 5.2 and has also updated the firm's usage policy.
He added: "We aim to stop Claude from being used to advance methods to break the cryptography that the world's digital infrastructure depends on."
Last week the US National Security Agency (NSA) issued a warning that recent but undisclosed findings by leading AI companies could pose "a significant threat" to digital systems that contain sensitive information.
While there was no "immediate and widespread threat", the agency said, it is "incumbent upon industry and the government to work together" to address the issues.
OpenAI and Anthropic later said they were responsible for discoveries that prompted the NSA's warning.
They added that they had been working with the government on "what to disclose and when, while emphasising the need to move responsibly and quickly".
Speaking to the BBC Radio 4's World at One, Smith warned that left unchecked, AI could create problems like a cyber-attack on a city's water supply as soon as 2027.
He said his biggest concern was the next stage of AI development, when the technology could learn to improve itself, potentially creating greater risks.
"I think the fundamental question for all of us is, are we going to wait for something truly catastrophic to happen, or will we act before there is this kind of accident?"
In June, Anthropic suspended some of its AI platforms after US authorities imposed an export ban on its most advanced models over concerns that they could be used by hackers to target computer systems.
The restrictions were lifted several weeks later after the US Department of Commerce said Anthropic had addressed the risks.
Other major tech firms, including Amazon and Google, that are all competing to develop increasingly advanced AI models, have also called for stronger guardrails.
Industry experts have also raised concerns that the technology could pose an existential threat to humanity.
What is the threat to online security and how worried should we be?
- Published5 days ago
Tech companies issue urgent call for advanced security over AI threat
- Published5 days ago
Tech companies are racing to develop advanced AI models while, at the same time, raising concerns.
Some critics have said it benefits AI companies to keep people focused on potential risks to distract from other worries about the technology.
Others have also said that some warnings could be "PR and marketing" for AI giants to boost investments and show how powerful their models are.
The NSA has urged firms, especially critical infrastructure operators, to turn to a new generation of cyber-security systems - called post-quantum cryptography - as a way to address the threat "before outdated systems can be exploited".
There have been fears that next-generation quantum computers could eventually be powerful enough to break into systems guarding bank transfers and online conversations.
AI told the BBC how to build and detonate a bomb
- Published19 hours ago
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `Anthropic tries to block Claude AI from being used to crack security systems
- Published
Artificial intelligence (AI) giant Anthropic has announced safety measures to try to stop its Claude models from being used to find ways to break into crucial digital security systems.
Anthropic and rival OpenAI have both recently warned that AI could be used to target newly discovered vulnerabilities across the internet and called for urgent action.
Sam McCandlish, Anthropic's chief architect, said that AI's capabilities in maths and cryptography were "improving rapidly" and its safeguards "need to keep pace".
Cryptography uses complex maths to protect data from unauthorised access, including information stored or transmitted by banking apps and online databases.
McCandlish said: "Our goal is to make Claude as hard as possible to misuse while putting increasingly powerful AI in the hands of defenders."
His comments came after Microsoft president Brad Smith told the BBC that the world is on "borrowed time" as he called for global action to address AI's risks.
Writing on social media platform X, McCandlish said Anthropic had expanded its cyber-security safeguards for AI models Claude Fable 5.2, Claude Opus 5.5, and Claude Mythos 5.2 and has also updated the firm's usage policy.
He added: "We aim to stop Claude from being used to advance methods to break the cryptography that the world's digital infrastructure depends on."
Last week the US National Security Agency (NSA) issued a warning that recent but undisclosed findings by leading AI companies could pose "a significant threat" to digital systems that contain sensitive information.
While there was no "immediate and widespread threat", the agency said, it is "incumbent upon industry and the government to work together" to address the issues.
OpenAI and Anthropic later said they were responsible for discoveries that prompted the NSA's warning.
They added that they had been working with the government on "what to disclose and when, while emphasising the need to move responsibly and quickly".
Speaking to the BBC Radio 4's World at One, Smith warned that left unchecked, AI could create problems like a cyber-attack on a city's water supply as soon as 2027.
He said his biggest concern was the next stage of AI development, when the technology could learn to improve itself, potentially creating greater risks.
"I think the fundamental question for all of us is, are we going to wait for something truly catastrophic to happen, or will we act before there is this kind of accident?"
In June, Anthropic suspended some of its AI platforms after US authorities imposed an export ban on its most advanced models over concerns that they could be used by hackers to target computer systems.
The restrictions were lifted several weeks later after the US Department of Commerce said Anthropic had addressed the risks.
Other major tech firms, including Amazon and Google, that are all competing to develop increasingly advanced AI models, have also called for stronger guardrails.
Industry experts have also raised concerns that the technology could pose an existential threat to humanity.
What is the threat to online security and how worried should we be?
- Published5 days ago
Tech companies issue urgent call for advanced security over AI threat
- Published5 days ago
Tech companies are racing to develop advanced AI models while, at the same time, raising concerns.
Some critics have said it benefits AI companies to keep people focused on potential risks to distract from other worries about the technology.
Others have also said that some warnings could be "PR and marketing" for AI giants to boost investments and show how powerful their models are.
The NSA has urged firms, especially critical infrastructure operators, to turn to a new generation of cyber-security systems - called post-quantum cryptography - as a way to address the threat "before outdated systems can be exploited".
There have been fears that next-generation quantum computers could eventually be powerful enough to break into systems guarding bank transfers and online conversations.
AI told the BBC how to build and detonate a bomb
- Published19 hours ago
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmg46px4gee7o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T09:49:37+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/2fa6/live/966c3810-f3b9-11f1-a094-5fdc692f3e33.jpg",
    readTime: 10,
  },
  {
    id: "jcb-boss-called-before-mps-over-claims-i-5148ccbb",
    title: "JCB boss called before MPs over claims its diggers are being sold to Russia",
    titleJa: "JCB boss called before MPs over claims its diggers are being sold to Russia",
    summaryJa: "The company said it opposes Russia's war in Ukraine and has acted within 'the letter and the spirit of the law'.",
    bodyOriginal: `JCB boss called before MPs over claims its diggers are being sold to Russia
- Published
The boss of construction giant JCB has been called before MPs over allegations its machinery is being shipped to Russia and used in its war against Ukraine.
Business Committee chair Liam Byrne has written to Graeme Macdonald demanding his urgent appearance before the committee and saying the public will "rightly be outraged" by the claims
It follows a Channel 4 News report, external claiming Russia has received £200m worth of JCB equipment since sanctions were imposed after the 2022 invasion.
The British digger maker said: "We take these issues extremely seriously and utterly reject any suggestion that we have not obeyed both the letter and the spirit of the law."
Channel 4's report, which was based on leaked customs data, said more than 2,000 JCB construction vehicles, as well as 15,000 shipments of parts, have been supplied to Russia since sanctions were imposed after its full-scale invasion of Ukraine in 2022.
The report added that JCB machines have been used to build a weapons factory, dig trenches, clear the rubble of destroyed Ukrainian settlements and clear up after mass killings.
Responding to the report, a JCB spokesperson said: "JCB stands resolutely with Ukraine. We have done so since the very beginning of the Russian invasion which we unequivocally condemn.
"We supply equipment to Ukraine as part of its efforts to resist Russian attacks and attempts to rebuild its infrastructure."
The company said it has fully complied with its own policies banning trade with Russia and all UK sanctions. It added that it has been in regular contact with the UK's sanctions watchdog "to ensure that we remain compliant at all times".
"We will continue to work with the UK Government to ensure the sanctions regime is as robust as it can possibly be and of course continue to enforce our own compliance and due diligence protocols," the spokesman said.
Byrne said the public "will rightly be outraged at the suggestion that a British company has contributed, knowingly or unknowingly, to Vladimir Putin's atrocities".
He added: "These JCB products have reportedly materially contributed to the illegal Russian war in Ukraine, including being used directly by the Russian military."
The committee asked trade minister Lord Sarwar and the Office of Trade Sanctions Implementation to appear on the same day in January.`,
    bodyJa: `JCB boss called before MPs over claims its diggers are being sold to Russia
- Published
The boss of construction giant JCB has been called before MPs over allegations its machinery is being shipped to Russia and used in its war against Ukraine.
Business Committee chair Liam Byrne has written to Graeme Macdonald demanding his urgent appearance before the committee and saying the public will "rightly be outraged" by the claims
It follows a Channel 4 News report, external claiming Russia has received £200m worth of JCB equipment since sanctions were imposed after the 2022 invasion.
The British digger maker said: "We take these issues extremely seriously and utterly reject any suggestion that we have not obeyed both the letter and the spirit of the law."
Channel 4's report, which was based on leaked customs data, said more than 2,000 JCB construction vehicles, as well as 15,000 shipments of parts, have been supplied to Russia since sanctions were imposed after its full-scale invasion of Ukraine in 2022.
The report added that JCB machines have been used to build a weapons factory, dig trenches, clear the rubble of destroyed Ukrainian settlements and clear up after mass killings.
Responding to the report, a JCB spokesperson said: "JCB stands resolutely with Ukraine. We have done so since the very beginning of the Russian invasion which we unequivocally condemn.
"We supply equipment to Ukraine as part of its efforts to resist Russian attacks and attempts to rebuild its infrastructure."
The company said it has fully complied with its own policies banning trade with Russia and all UK sanctions. It added that it has been in regular contact with the UK's sanctions watchdog "to ensure that we remain compliant at all times".
"We will continue to work with the UK Government to ensure the sanctions regime is as robust as it can possibly be and of course continue to enforce our own compliance and due diligence protocols," the spokesman said.
Byrne said the public "will rightly be outraged at the suggestion that a British company has contributed, knowingly or unknowingly, to Vladimir Putin's atrocities".
He added: "These JCB products have reportedly materially contributed to the illegal Russian war in Ukraine, including being used directly by the Russian military."
The committee asked trade minister Lord Sarwar and the Office of Trade Sanctions Implementation to appear on the same day in January.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cq1j62w4drdgo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T07:34:38+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/db56/live/bfd01190-f355-11f1-8968-a1a462b8c8fa.jpg",
    readTime: 6,
  },
  {
    id: "trump-aide-natalie-harp-emailed-fed-boar-ac944174",
    title: "Trump aide Natalie Harp emailed Fed board members to demand interest-rate cuts",
    titleJa: "Trump aide Natalie Harp emailed Fed board members to demand interest-rate cuts",
    summaryJa: "Natalie Harp’s email to Fed governors conveying Trump’s views on interest rates shows the president escalating efforts to influence the central bank.",
    bodyOriginal: `Natalie Harp, an aide to President Donald Trump, emailed members of the Federal Reserve's Board of Governors over the weekend to convey a message from Trump demanding that the Fed lower interest rates, two people familiar with the email said.
The unusual direct email to members of the Fed's top governing body — sent days before a Fed meeting — is an escalation of Trump's efforts to push the central bank to cut interest rates, even as inflation remains well above the Fed's 2% target. Fed Chairman Kevin Warsh is widely expected to announce a quarter-point increase to the federal funds rate on Wednesday afternoon.
Harp is an assistant to Trump who has garnered attention during his second term for her closeness with him, including often being physically present in the Oval Office and with the president during travel. She was the subject of a New York Magazine article published Monday and was discussed in the book "Regime Change" by journalists Maggie Haberman and Jonathan Swan that came out in June.
A White House official, who spoke on condition of anonymity to discuss the private correspondence, when asked by CNBC about Harp's email said, "The Fed is totally political. They should know the facts."
A spokesperson for the Fed declined to comment.
The Fed's independent ability to set interest rates based on its own judgements about the economy is core to the functioning of the central bank. Economists have found that independent central banks are generally associated with lower inflation.
Harp's email, which was described to CNBC by the sources, was sent after Trump has pressed Warsh and the Fed to cut rates, revisiting a theme he has hit repeatedly throughout his terms in the White House.
CNBC couldn't determine the precise contents of the emails sent to the governors. One person said it was similar to a post Trump shared Tuesday evening on Truth Social. Addressing "Members of the Federal Reserve Board," Trump said the U.S. should have the lowest interest rate in the world.
The Fed's policy rate is currently at 3.75-4.0% and is expected to rise by 25 basis points Wednesday. The Fed sets its rate with the dual goal of ensuring stable prices and maximum employment.
Trump added in Tuesday's post that the U.S. could raise its growth rate from the most recent reading of 4.3% to 20-25% if only the U.S. had lower interest rates. The post included a graphic comparing the U.S.'s interest rates with those of other countries. One of CNBC's sources said the email from Harp included that graphic.
Trump appointed four of the seven members of the Fed's Board of Governors, including Warsh and his predecessor, Jerome Powell. But Trump has long been at odds with Powell, who remains on the Fed's board after stepping down from the chairmanship in the spring.
Trump has accused the board of being hostile, but has generally defended Warsh.
The board's members make up seven of the 12 votes on the Federal Open Market Committee. The other votes are cast by the president of the New York Fed and a rotating group of other presidents of regional reserve banks.
Trump on Thursday said he had spoken with Warsh. Trump said Warsh had called him "just to say hello."
There is no law forbidding contact between the president and Fed chairman, or other Fed officials, but it has historically been rare. Congress designed the Fed to make interest-rate decisions independently of political considerations, because politicians often want lower interest rates, even if that might hurt the economy.
According to internal Fed policy, officials in the week before the meeting and for two days after are in a "blackout period" where they are not allowed to discuss monetary-policy issues publicly.
Warsh was asked in his confirmation hearing in April about Trump's frequent public demands for lower interest rates.
"Now, the president, as you might know, much like virtually all presidents I've either known or studied, presidents tend to be for cutting rates," Warsh said.
"I think the difference is President Trump expresses it quite publicly without surrogates or subterfuge, but presidents want lower rates."
It is up to the Fed to make independent decisions, Warsh said.
— Eamon Javers contributed to this report.`,
    bodyJa: `Natalie Harp, an aide to President Donald Trump, emailed members of the Federal Reserve's Board of Governors over the weekend to convey a message from Trump demanding that the Fed lower interest rates, two people familiar with the email said.
The unusual direct email to members of the Fed's top governing body — sent days before a Fed meeting — is an escalation of Trump's efforts to push the central bank to cut interest rates, even as inflation remains well above the Fed's 2% target. Fed Chairman Kevin Warsh is widely expected to announce a quarter-point increase to the federal funds rate on Wednesday afternoon.
Harp is an assistant to Trump who has garnered attention during his second term for her closeness with him, including often being physically present in the Oval Office and with the president during travel. She was the subject of a New York Magazine article published Monday and was discussed in the book "Regime Change" by journalists Maggie Haberman and Jonathan Swan that came out in June.
A White House official, who spoke on condition of anonymity to discuss the private correspondence, when asked by CNBC about Harp's email said, "The Fed is totally political. They should know the facts."
A spokesperson for the Fed declined to comment.
The Fed's independent ability to set interest rates based on its own judgements about the economy is core to the functioning of the central bank. Economists have found that independent central banks are generally associated with lower inflation.
Harp's email, which was described to CNBC by the sources, was sent after Trump has pressed Warsh and the Fed to cut rates, revisiting a theme he has hit repeatedly throughout his terms in the White House.
CNBC couldn't determine the precise contents of the emails sent to the governors. One person said it was similar to a post Trump shared Tuesday evening on Truth Social. Addressing "Members of the Federal Reserve Board," Trump said the U.S. should have the lowest interest rate in the world.
The Fed's policy rate is currently at 3.75-4.0% and is expected to rise by 25 basis points Wednesday. The Fed sets its rate with the dual goal of ensuring stable prices and maximum employment.
Trump added in Tuesday's post that the U.S. could raise its growth rate from the most recent reading of 4.3% to 20-25% if only the U.S. had lower interest rates. The post included a graphic comparing the U.S.'s interest rates with those of other countries. One of CNBC's sources said the email from Harp included that graphic.
Trump appointed four of the seven members of the Fed's Board of Governors, including Warsh and his predecessor, Jerome Powell. But Trump has long been at odds with Powell, who remains on the Fed's board after stepping down from the chairmanship in the spring.
Trump has accused the board of being hostile, but has generally defended Warsh.
The board's members make up seven of the 12 votes on the Federal Open Market Committee. The other votes are cast by the president of the New York Fed and a rotating group of other presidents of regional reserve banks.
Trump on Thursday said he had spoken with Warsh. Trump said Warsh had called him "just to say hello."
There is no law forbidding contact between the president and Fed chairman, or other Fed officials, but it has historically been rare. Congress designed the Fed to make interest-rate decisions independently of political considerations, because politicians often want lower interest rates, even if that might hurt the economy.
According to internal Fed policy, officials in the week before the meeting and for two days after are in a "blackout period" where they are not allowed to discuss monetary-policy issues publicly.
Warsh was asked in his confirmation hearing in April about Trump's frequent public demands for lower interest rates.
"Now, the president, as you might know, much like virtually all presidents I've either known or studied, presidents tend to be for cutting rates," Warsh said.
"I think the difference is President Trump expresses it quite publicly without surrogates or subterfuge, but presidents want lower rates."
It is up to the Fed to make independent decisions, Warsh said.
— Eamon Javers contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/08/trump-natalie-harp-fed-interest-rates.html",
    publishedAt: "2026-12-09T03:01:08+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "are-you-one-of-the-millions-who-will-get-1095531d",
    title: "Are you one of the millions who will get a £10 Christmas bonus?",
    titleJa: "Are you one of the millions who will get a £10 Christmas bonus?",
    summaryJa: "Nearly 19 million people will receive a small amount of free money from the government in the run-up to Christmas.",
    bodyOriginal: `Are you one of the millions who will get a £10 Christmas bonus?
- Published
Nearly 19 million people will receive a small amount of free money from the government in the run-up to Christmas.
It's the £10 Christmas bonus that was introduced in 1972 by the then-Prime Minister Edward Heath.
The same amount is still paid today.
But how do you know if you're eligible and when will you receive it?
Who gets it?
In order to qualify for the payment you need to be in receipt of one of around 24 benefits in the first full week of December - this year that's the week commencing Monday 7 December.
These include the state pension and pension credit but also some disability benefits like Personal Independence Payment, Attendance Allowance, Carer's Allowance and their Scottish equivalents, as well as War Pensions of various sorts, and widow's benefits.
You can find the full list here, external.
It is just one payment of £10 even if you receive multiple benefits but it's tax-free and doesn't affect any of those other benefits.
When will I get it and what should I do if I don't receive it?
People who qualify for it don't need to claim as the Department for Work and Pensions (DWP) will pay the money automatically into their normal bank account alongside their regular benefit.
Payments will start to be made this week.
If you think you should receive it but have not done so by 1 January, the government advises you to contact the Jobcentre Plus office that deals with your payments or the Pension Service.
Why hasn't it gone up with inflation?
While any tax-free money would no doubt be welcomed by many people, if the £10 had gone up with inflation the Christmas bonus would now be worth nearly £125, according to the Bank of England inflation calculator.
The Social Security Advisory Committee has described the Christmas bonus as an example of "functional obsolescence", external in the benefits system, saying "its present value is too low to perform any substantial version of its original seasonal income-support function".
So why, after all these years, has it not been increased?
The DWP told the BBC: "This bonus is a long-standing annual, tax-free payment to pensioners and working-age people in receipt of certain benefits.
"There are no plans to revise the current arrangement."
Get in touch
Are you affected by issues covered in this story?`,
    bodyJa: `Are you one of the millions who will get a £10 Christmas bonus?
- Published
Nearly 19 million people will receive a small amount of free money from the government in the run-up to Christmas.
It's the £10 Christmas bonus that was introduced in 1972 by the then-Prime Minister Edward Heath.
The same amount is still paid today.
But how do you know if you're eligible and when will you receive it?
Who gets it?
In order to qualify for the payment you need to be in receipt of one of around 24 benefits in the first full week of December - this year that's the week commencing Monday 7 December.
These include the state pension and pension credit but also some disability benefits like Personal Independence Payment, Attendance Allowance, Carer's Allowance and their Scottish equivalents, as well as War Pensions of various sorts, and widow's benefits.
You can find the full list here, external.
It is just one payment of £10 even if you receive multiple benefits but it's tax-free and doesn't affect any of those other benefits.
When will I get it and what should I do if I don't receive it?
People who qualify for it don't need to claim as the Department for Work and Pensions (DWP) will pay the money automatically into their normal bank account alongside their regular benefit.
Payments will start to be made this week.
If you think you should receive it but have not done so by 1 January, the government advises you to contact the Jobcentre Plus office that deals with your payments or the Pension Service.
Why hasn't it gone up with inflation?
While any tax-free money would no doubt be welcomed by many people, if the £10 had gone up with inflation the Christmas bonus would now be worth nearly £125, according to the Bank of England inflation calculator.
The Social Security Advisory Committee has described the Christmas bonus as an example of "functional obsolescence", external in the benefits system, saying "its present value is too low to perform any substantial version of its original seasonal income-support function".
So why, after all these years, has it not been increased?
The DWP told the BBC: "This bonus is a long-standing annual, tax-free payment to pensioners and working-age people in receipt of certain benefits.
"There are no plans to revise the current arrangement."
Get in touch
Are you affected by issues covered in this story?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cv8e08le9z0eo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T00:00:11+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/ded3/live/f4782b60-f352-11f1-8968-a1a462b8c8fa.jpg",
    readTime: 6,
  },
  {
    id: "a-resurgence-for-the-soap-that-grows-on-8311f521",
    title: "A resurgence for the soap that grows on trees",
    titleJa: "A resurgence for the soap that grows on trees",
    summaryJa: "After centuries of use as a cleaning product, start-ups want to use soapnuts on a commercial scale.",
    bodyOriginal: `A resurgence for the soap that grows on trees
- Published
For years Malini Seetharamaya did the washing using regular shop-bought cleaning products.
"Slowly, I realised that my hands were reacting badly to them. They would burn like they were on fire after washing clothes or utensils, I would have to apply coconut oil to get some relief. I knew I had to find another way," says Malini, who is based in the southern Indian city of Bengaluru.
For relief she turned to a product familiar to her mother and grandmother - soapnuts.
Soapnuts are the fruit of the Sapindus species of trees and shrubs, which grow in parts of India and Nepal.
The shell of the fruit contains saponins, which foam when mixed with water and have been used for hundreds of years for washing.
Over the last few years it has changed the way Malini cleans.
"Today, I use soapnut for almost everything. I wash my clothes with it, clean my utensils, scrub my bathroom tiles and clean my toilets. I even make my own shampoo using soapnut."
While soapnuts might not be strong enough for the dirtiest jobs, they've become popular with people like Malini who react badly to regular cleaning products.
And Indian entrepreneurs believe there's a bigger market out there.
"We have seen increasing interest in natural cleaning products in Europe, partly influenced by changing regulations around detergent ingredients. In India too, awareness of household chemicals and alternative cleaning products has increased," says Manas Nanda, the founder of Harvest Wild. Based in Bengaluru, it makes cleaning products derived from soapnut extracts.
Others have also noticed a rise in interest in the fruit.
Balwinder Singh Saini, from Faridabad in the north of India, is the founder of Natural Herb, which exports soapnuts.
"The international market is increasingly interested in soapnut as a plant-based source of saponins," he says.
But expanding the production of soapnuts to meet that demand is not straightforward.
"At present, much of India's soapnut supply comes from naturally growing trees in forest areas. There is very little organised commercial cultivation," says Rajesh Panduranga Gunaga, associate professor, at the College of Forestry, Navsari Agricultural University, in Gujarat.
As a result, the industry depends on seasonal collection and a variable supply, he says.
To raise productivity, Gunaga and his team are examining the genetic variation among soapnut trees.
"The objective is to identify superior genetic material that can eventually support commercial production," he says.
"A tree that produces a higher quantity of fruit with a higher concentration of saponin could have much greater commercial value."
But his work will take time.
"One of the challenges with tree crops is the time required before they start producing fruit. Trees raised from seeds take approximately eight to 10 years to reach the fruiting stage," says Gunaga.
In the meantime, there are other routes to raising supply.
Chandrashekhar Biradar is a scientist who has been studying food production and land use for 30 years.
"Soapnut has enormous potential, but for years we have treated it largely as a forest product rather than an economic crop," says Biradar, who is based in Bengaluru.
He is encouraging farmers to grows soapnut trees alongside coffee, black pepper and nutmeg, where it can provide shade and attract honeybees and other pollinators.
"Farmers are already experimenting with plots ranging from five to 12 acres, integrating soapnut with other commercially valuable crops. The approach is designed to diversify farm income while improving the ecological value of agricultural land," says Biradar.
Innovation is also needed in the way soapnuts are harvested and processed.
"One of the biggest challenges with soapnut is preserving it after harvesting. The fruit is seasonal, and its shells absorb moisture very easily. If they are not dried properly and stored in controlled conditions, moisture can affect their quality and encourage deterioration," says Saina.
For wholesalers like Saina, storage in remote and humid areas is a big problem.
The next step in the soapnut journey is separating the valuable shell from the seed inside, is also challenging.
It's a job mostly done by hand - slow and labour intensive work.
"I sit for hours breaking soapnuts one by one with a wooden tool. Sometimes it takes me nearly an hour to break just half a kilo. My hands start hurting, my fingers ache, and by the end of the day I am exhausted," she Lalita Raby, who has been processing soapnuts in Delhi for three years.
Indian engineers have been working on ways to automate that work.
Researchers at Tamil Nadu Agricultural University (TNAU) developed a machine which they say can shell 60kg of soapnuts an hour, using a rotating metal drum.
But such machines have not been widely adopted yet.
Raby worries about what that innovation will mean for her and others who process the fruit.
"If a machine can do in minutes what takes me hours, will there still be work for me?
"But I also believe technology brings new opportunities. If this work changes, I hope I will find another job in a similar unit. I don't want progress to stop," she says.
While the dried soapnut shell can be mixed with water for washing, a more concentrated product can be made by extracting the active ingredient saponin.
Usually that's done using hot water or another solvent.
But Nanda and his staff at Harvest Wild have been working on a innovative way to extract saponin using a blend of enzymes (proteins which speed up chemical reactions).
"These enzymes act on the cell walls of the soapnut fruit and release the active saponins without relying on conventional heat-based extraction," Nanda says.
The process leaves a saponin-rich extracts which is made into laundry detergent, dishwashing liquid and other cleaning products.
They are also working on pesticide derived from soapnut extracts and a product to boost the germination rate of seeds.
Smitha Kamath, the founder of Praanpoorna has also developed an alternative way to procehss soapnuts.
"We don't boil the sopanut, but we ferment it like wine," says Kamath, who's business is based in Bengaluru.
Citrus peel is fermented with unrefined sugar and the resulting culture is used to process the soapnuts.
The extracts are then used in laundry detergents, dishwashing liquid and personal care products like shampoo.
While innovation is underway in the Indian soapnut industry, it might have to move more quickly.
"China has understood the commercial potential of soapnut and has been working towards building an organised industry around it," says Kamath.
"They are investing in cultivation, research, developing better varieties and creating linkages between raw-material producers and manufacturers," he says.
She says the industry needs investment and better organisation.
"If we want to compete with China and increase our exports, we have to move beyond simply collecting and selling soapnuts. We need to build an industry around it."
Technology of Business
- Published13 November
- Published6 November
- Published30 October`,
    bodyJa: `A resurgence for the soap that grows on trees
- Published
For years Malini Seetharamaya did the washing using regular shop-bought cleaning products.
"Slowly, I realised that my hands were reacting badly to them. They would burn like they were on fire after washing clothes or utensils, I would have to apply coconut oil to get some relief. I knew I had to find another way," says Malini, who is based in the southern Indian city of Bengaluru.
For relief she turned to a product familiar to her mother and grandmother - soapnuts.
Soapnuts are the fruit of the Sapindus species of trees and shrubs, which grow in parts of India and Nepal.
The shell of the fruit contains saponins, which foam when mixed with water and have been used for hundreds of years for washing.
Over the last few years it has changed the way Malini cleans.
"Today, I use soapnut for almost everything. I wash my clothes with it, clean my utensils, scrub my bathroom tiles and clean my toilets. I even make my own shampoo using soapnut."
While soapnuts might not be strong enough for the dirtiest jobs, they've become popular with people like Malini who react badly to regular cleaning products.
And Indian entrepreneurs believe there's a bigger market out there.
"We have seen increasing interest in natural cleaning products in Europe, partly influenced by changing regulations around detergent ingredients. In India too, awareness of household chemicals and alternative cleaning products has increased," says Manas Nanda, the founder of Harvest Wild. Based in Bengaluru, it makes cleaning products derived from soapnut extracts.
Others have also noticed a rise in interest in the fruit.
Balwinder Singh Saini, from Faridabad in the north of India, is the founder of Natural Herb, which exports soapnuts.
"The international market is increasingly interested in soapnut as a plant-based source of saponins," he says.
But expanding the production of soapnuts to meet that demand is not straightforward.
"At present, much of India's soapnut supply comes from naturally growing trees in forest areas. There is very little organised commercial cultivation," says Rajesh Panduranga Gunaga, associate professor, at the College of Forestry, Navsari Agricultural University, in Gujarat.
As a result, the industry depends on seasonal collection and a variable supply, he says.
To raise productivity, Gunaga and his team are examining the genetic variation among soapnut trees.
"The objective is to identify superior genetic material that can eventually support commercial production," he says.
"A tree that produces a higher quantity of fruit with a higher concentration of saponin could have much greater commercial value."
But his work will take time.
"One of the challenges with tree crops is the time required before they start producing fruit. Trees raised from seeds take approximately eight to 10 years to reach the fruiting stage," says Gunaga.
In the meantime, there are other routes to raising supply.
Chandrashekhar Biradar is a scientist who has been studying food production and land use for 30 years.
"Soapnut has enormous potential, but for years we have treated it largely as a forest product rather than an economic crop," says Biradar, who is based in Bengaluru.
He is encouraging farmers to grows soapnut trees alongside coffee, black pepper and nutmeg, where it can provide shade and attract honeybees and other pollinators.
"Farmers are already experimenting with plots ranging from five to 12 acres, integrating soapnut with other commercially valuable crops. The approach is designed to diversify farm income while improving the ecological value of agricultural land," says Biradar.
Innovation is also needed in the way soapnuts are harvested and processed.
"One of the biggest challenges with soapnut is preserving it after harvesting. The fruit is seasonal, and its shells absorb moisture very easily. If they are not dried properly and stored in controlled conditions, moisture can affect their quality and encourage deterioration," says Saina.
For wholesalers like Saina, storage in remote and humid areas is a big problem.
The next step in the soapnut journey is separating the valuable shell from the seed inside, is also challenging.
It's a job mostly done by hand - slow and labour intensive work.
"I sit for hours breaking soapnuts one by one with a wooden tool. Sometimes it takes me nearly an hour to break just half a kilo. My hands start hurting, my fingers ache, and by the end of the day I am exhausted," she Lalita Raby, who has been processing soapnuts in Delhi for three years.
Indian engineers have been working on ways to automate that work.
Researchers at Tamil Nadu Agricultural University (TNAU) developed a machine which they say can shell 60kg of soapnuts an hour, using a rotating metal drum.
But such machines have not been widely adopted yet.
Raby worries about what that innovation will mean for her and others who process the fruit.
"If a machine can do in minutes what takes me hours, will there still be work for me?
"But I also believe technology brings new opportunities. If this work changes, I hope I will find another job in a similar unit. I don't want progress to stop," she says.
While the dried soapnut shell can be mixed with water for washing, a more concentrated product can be made by extracting the active ingredient saponin.
Usually that's done using hot water or another solvent.
But Nanda and his staff at Harvest Wild have been working on a innovative way to extract saponin using a blend of enzymes (proteins which speed up chemical reactions).
"These enzymes act on the cell walls of the soapnut fruit and release the active saponins without relying on conventional heat-based extraction," Nanda says.
The process leaves a saponin-rich extracts which is made into laundry detergent, dishwashing liquid and other cleaning products.
They are also working on pesticide derived from soapnut extracts and a product to boost the germination rate of seeds.
Smitha Kamath, the founder of Praanpoorna has also developed an alternative way to procehss soapnuts.
"We don't boil the sopanut, but we ferment it like wine," says Kamath, who's business is based in Bengaluru.
Citrus peel is fermented with unrefined sugar and the resulting culture is used to process the soapnuts.
The extracts are then used in laundry detergents, dishwashing liquid and personal care products like shampoo.
While innovation is underway in the Indian soapnut industry, it might have to move more quickly.
"China has understood the commercial potential of soapnut and has been working towards building an organised industry around it," says Kamath.
"They are investing in cultivation, research, developing better varieties and creating linkages between raw-material producers and manufacturers," he says.
She says the industry needs investment and better organisation.
"If we want to compete with China and increase our exports, we have to move beyond simply collecting and selling soapnuts. We need to build an industry around it."
Technology of Business
- Published13 November
- Published6 November
- Published30 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmx29j2918xro?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-09T00:00:08+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/bc94/live/e2d6b600-e8db-11f1-a094-5fdc692f3e33.jpg",
    readTime: 10,
  },
  {
    id: "executive-linked-to-megaspeed-charged-wi-2d6eb49d",
    title: "Executive linked to Megaspeed charged with conspiring to divert Nvidia chips to China",
    titleJa: "Executive linked to Megaspeed charged with conspiring to divert Nvidia chips to China",
    summaryJa: "Megaspeed is a Singaporean firm at the heart of the ongoing scandal surrounding Nvidia.",
    bodyOriginal: `Executive linked to Megaspeed charged with conspiring to divert Nvidia chips to China
- Published
Nvidia computer chips were illegally sent on to China by an executive working for the Singaporean firm Megaspeed, according to a new legal filing.
The US Department of Justice on Tuesday said a tech executive from China worked to get computer servers containing some of Nvidia's chips into the country in violation of US export restrictions.
Megaspeed is the firm at the heart of the ongoing scandal surrounding Nvidia's chief executive, Jensen Huang, who had an affair with a Megaspeed executive suspected of being a Chinese intelligence asset.
A spokesperson for Nvidia could not be immediately reached for comment.
In an indictment made public on Tuesday, attorneys representing the US said a Chinese national, Shuwei "Sam" Shao, worked alongside two other men to successfully divert Nvidia chips into China.
While Shao was running his own electronics company, he also worked on behalf of Megaspeed to divert "massive quantities" of US technology involving the development of artificial intelligence (AI) to China.
Shao's company, referred to as "Electronic company-1" is affiliated with the Chinese military, US attorneys said. It makes "components used in Chinese radar and missile systems" alongside its contracted work for Megaspeed.
The US technology diverted to China through Shao and Megaspeed included the computer chips manufactured by Nvidia that are broadly required for any company doing AI-related work because of their ability to process huge amounts of data.
The two men who Shao worked with, Yih-Shyan "Wally" Liaw and Ruei-Tsang "Steven" Chang, worked for an American company building computer servers, the US attorneys said.
The attorneys did not name the company, only referring to it as "the US Manufacturer".
However, earlier this year Super Micro Computer Inc. said Liaw was a co-founder of the company, and had been working as a top business development executive while serving on its board of directors. The company also said that Chang was a sales manager based in Taiwan.
'We know our customers'
Megaspeed became an Nvidia customer in 2023 and ended up purchasing billions of dollars worth of Nvidia chips, according to Huang's recent Congressional testimony.
Huang said last week he did not believe Megaspeed had ever diverted Nvidia chips to entities in China.
"We know our customers, and we don't sell to customers who divert, or would divert," he said.
Also in the hearing, Huang so frequently claimed a lack of knowledge around his business and his extramarital affairs that a lawmaker at one point asked him: "Do you have a memory disorder?"
US attorneys made clear they disagreed with that assessment. They referred to Megaspeed as a company "that purports to provide legitimate cloud computing services but also facilitates the diversion of export-controlled SI technology to China".
Agencies within the US government have been directed by President Donald Trump to replace all references to AI with "SI," meaning "super intelligence," his preferred name for the technology.
Shao was a primary part of the work on behalf of Megaspeed to get Nvidia chips into China, helping the company finance its purchase of servers and then coordinating their shipment into China, according to the indictment.
He first met with Liaw and Chang in 2025 at Supermicro's California headquarters.
The men frequently exchanged text messages about how Megaspeed could procure 1,000 or more computer servers that it was unable to purchase directly.`,
    bodyJa: `Executive linked to Megaspeed charged with conspiring to divert Nvidia chips to China
- Published
Nvidia computer chips were illegally sent on to China by an executive working for the Singaporean firm Megaspeed, according to a new legal filing.
The US Department of Justice on Tuesday said a tech executive from China worked to get computer servers containing some of Nvidia's chips into the country in violation of US export restrictions.
Megaspeed is the firm at the heart of the ongoing scandal surrounding Nvidia's chief executive, Jensen Huang, who had an affair with a Megaspeed executive suspected of being a Chinese intelligence asset.
A spokesperson for Nvidia could not be immediately reached for comment.
In an indictment made public on Tuesday, attorneys representing the US said a Chinese national, Shuwei "Sam" Shao, worked alongside two other men to successfully divert Nvidia chips into China.
While Shao was running his own electronics company, he also worked on behalf of Megaspeed to divert "massive quantities" of US technology involving the development of artificial intelligence (AI) to China.
Shao's company, referred to as "Electronic company-1" is affiliated with the Chinese military, US attorneys said. It makes "components used in Chinese radar and missile systems" alongside its contracted work for Megaspeed.
The US technology diverted to China through Shao and Megaspeed included the computer chips manufactured by Nvidia that are broadly required for any company doing AI-related work because of their ability to process huge amounts of data.
The two men who Shao worked with, Yih-Shyan "Wally" Liaw and Ruei-Tsang "Steven" Chang, worked for an American company building computer servers, the US attorneys said.
The attorneys did not name the company, only referring to it as "the US Manufacturer".
However, earlier this year Super Micro Computer Inc. said Liaw was a co-founder of the company, and had been working as a top business development executive while serving on its board of directors. The company also said that Chang was a sales manager based in Taiwan.
'We know our customers'
Megaspeed became an Nvidia customer in 2023 and ended up purchasing billions of dollars worth of Nvidia chips, according to Huang's recent Congressional testimony.
Huang said last week he did not believe Megaspeed had ever diverted Nvidia chips to entities in China.
"We know our customers, and we don't sell to customers who divert, or would divert," he said.
Also in the hearing, Huang so frequently claimed a lack of knowledge around his business and his extramarital affairs that a lawmaker at one point asked him: "Do you have a memory disorder?"
US attorneys made clear they disagreed with that assessment. They referred to Megaspeed as a company "that purports to provide legitimate cloud computing services but also facilitates the diversion of export-controlled SI technology to China".
Agencies within the US government have been directed by President Donald Trump to replace all references to AI with "SI," meaning "super intelligence," his preferred name for the technology.
Shao was a primary part of the work on behalf of Megaspeed to get Nvidia chips into China, helping the company finance its purchase of servers and then coordinating their shipment into China, according to the indictment.
He first met with Liaw and Chang in 2025 at Supermicro's California headquarters.
The men frequently exchanged text messages about how Megaspeed could procure 1,000 or more computer servers that it was unable to purchase directly.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm3wg2131z7yo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-08T17:54:28+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/b394/live/785bc720-f32b-11f1-be71-e7f20e05de79.png",
    readTime: 9,
  },
  {
    id: "world-on-borrowed-time-with-ai-safety-mi-0bbe687c",
    title: "World on borrowed time with AI safety, Microsoft warns",
    titleJa: "World on borrowed time with AI safety, Microsoft warns",
    summaryJa: "Microsoft president Brad Smith says the world should not wait for \"something truly catastrophic\" before acting.",
    bodyOriginal: `World on borrowed time with AI safety, Microsoft warns
- Published
Microsoft is calling for urgent global action to reduce the risks posed by AI, warning the BBC that, unchecked, the tech could cause problems such as a cyber-attack on a city's water supply as soon as 2027.
This year has seen concerns about AI rapidly escalate, with fears it could break the encryption that protects data online, fuel a new wave of damaging cyber-attacks or even end humanity itself.
The leading AI firms have indicated they favour tighter regulation but US President Donald Trump has dismissed the idea.
"I think if we stay on our current course, if we continue to do too little, then we're increasingly living on some borrowed time," Microsoft President Brad Smith told BBC News.
"When we talk to people who work in the labs, they worry that what they're creating for 2027 is even more powerful than what they created for 2026 and it will be even more difficult to control," he told BBC Radio 4's World at One.
"I think the fundamental question for all of us is, are we going to wait for something truly catastrophic to happen, or will we act before there is this kind of accident?"
Other examples of harms AI could enable, Smith said, were "the widescale theft of people's money" from a small bank with poor cyber-security or a city losing connection to the electricity grid.
"There are lots of things that can go wrong," he said.
Microsoft has invested heavily in AI, with its Copilot tool widely used by businesses, including the BBC, but the company still receives considerable revenues from its traditional software services and applications.
Its spending has not matched the likes of Anthropic – the developer of Claude – or ChatGPT-maker OpenAI, whose entire business models depend on AI.
Smith said it was the next stage of development from the most advanced AI labs that he was most concerned about, in particular, what's known as recursive self-improvement, where AI effectively develops itself.
Smith said governments needed to carry out what he called "real evaluation" of the most advanced AI models.
He also called for more controls, including for operators of large data centres so people could be more confident about what their enormous computing power was being used for.
Smith also indicated there might be a case for taking some work off the AI companies, citing the historical example of how nuclear technology was developed by government agencies first before being commercialised.
"AI is the opposite," he said.
"We have not yet identified certain areas and [said]: 'look, we may need to leave these most dangerous steps into the government space and then only allow commercialisation when we know they're safe.'"
There have been numerous attempts in recent years to galvanise international support for meaningful international regulation of AI.
The most recent of these came earlier this month when the King gathered AI leaders at Buckingham Palace and they agreed a set of principles for the safe development of the technology.
Prime Minister Andy Burnham has also stated he wants to use the UK's presidency of the G20 in 2027 to make a fresh push for new rules.
However, all such attempts are hampered by the fact that the world's two AI superpowers, the US and China, have distanced themselves from meaningful regulation – with Trump citing competition with China as the reason not to engage with the process.
"We're leading China on AI... and, frankly, I want to keep it that way because whoever wins AI, wins," he said in September.
AI told the BBC how to build and detonate a bomb
- Published2 hours ago
OpenAI and Anthropic say their discovery prompted US encryption warning
- Published2 days ago
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `World on borrowed time with AI safety, Microsoft warns
- Published
Microsoft is calling for urgent global action to reduce the risks posed by AI, warning the BBC that, unchecked, the tech could cause problems such as a cyber-attack on a city's water supply as soon as 2027.
This year has seen concerns about AI rapidly escalate, with fears it could break the encryption that protects data online, fuel a new wave of damaging cyber-attacks or even end humanity itself.
The leading AI firms have indicated they favour tighter regulation but US President Donald Trump has dismissed the idea.
"I think if we stay on our current course, if we continue to do too little, then we're increasingly living on some borrowed time," Microsoft President Brad Smith told BBC News.
"When we talk to people who work in the labs, they worry that what they're creating for 2027 is even more powerful than what they created for 2026 and it will be even more difficult to control," he told BBC Radio 4's World at One.
"I think the fundamental question for all of us is, are we going to wait for something truly catastrophic to happen, or will we act before there is this kind of accident?"
Other examples of harms AI could enable, Smith said, were "the widescale theft of people's money" from a small bank with poor cyber-security or a city losing connection to the electricity grid.
"There are lots of things that can go wrong," he said.
Microsoft has invested heavily in AI, with its Copilot tool widely used by businesses, including the BBC, but the company still receives considerable revenues from its traditional software services and applications.
Its spending has not matched the likes of Anthropic – the developer of Claude – or ChatGPT-maker OpenAI, whose entire business models depend on AI.
Smith said it was the next stage of development from the most advanced AI labs that he was most concerned about, in particular, what's known as recursive self-improvement, where AI effectively develops itself.
Smith said governments needed to carry out what he called "real evaluation" of the most advanced AI models.
He also called for more controls, including for operators of large data centres so people could be more confident about what their enormous computing power was being used for.
Smith also indicated there might be a case for taking some work off the AI companies, citing the historical example of how nuclear technology was developed by government agencies first before being commercialised.
"AI is the opposite," he said.
"We have not yet identified certain areas and [said]: 'look, we may need to leave these most dangerous steps into the government space and then only allow commercialisation when we know they're safe.'"
There have been numerous attempts in recent years to galvanise international support for meaningful international regulation of AI.
The most recent of these came earlier this month when the King gathered AI leaders at Buckingham Palace and they agreed a set of principles for the safe development of the technology.
Prime Minister Andy Burnham has also stated he wants to use the UK's presidency of the G20 in 2027 to make a fresh push for new rules.
However, all such attempts are hampered by the fact that the world's two AI superpowers, the US and China, have distanced themselves from meaningful regulation – with Trump citing competition with China as the reason not to engage with the process.
"We're leading China on AI... and, frankly, I want to keep it that way because whoever wins AI, wins," he said in September.
AI told the BBC how to build and detonate a bomb
- Published2 hours ago
OpenAI and Anthropic say their discovery prompted US encryption warning
- Published2 days ago
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c5vg2zxnz743o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-08T17:47:05+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/ad6f/live/c5c01b70-f32f-11f1-99b6-a35a62fa4264.jpg",
    readTime: 10,
  },
  {
    id: "chinese-ceo-charged-with-conspiracy-to-d-b84a1dd6",
    title: "Chinese CEO charged with conspiracy to divert Nvidia tech to China",
    titleJa: "Chinese CEO charged with conspiracy to divert Nvidia tech to China",
    summaryJa: "The criminal case in the Southern District of New York is the first known prosecution related to the diversion of Nvidia's GPUs to China.",
    bodyOriginal: `Three defendants, including the head of a company that develops Chinese missile and radar components, were charged with conspiring to divert computer servers using Nvidia's technology to China, the Department of Justice announced Tuesday.
Shuwei "Sam" Shao, the Chinese executive, worked on behalf of Megaspeed, the Singapore-based company at the center of a controversy entangling Nvidia CEO Jensen Huang, according to a newly unveiled indictment.
"Shao financed the procurement of servers with Nvidia GPUs for Megaspeed and its customers and coordinated their onward shipment to China, in violation of U.S. export control law," the DOJ said in a press release announcing the new charges.
The criminal case in the Southern District of New York is the first known prosecution related to the diversion of Nvidia's GPUs to China. Huang's admitted affair with an executive at Megaspeed, which is under federal investigation for potential chip diversion, has spurred Congress to probe whether U.S. national security was compromised.
The DOJ's press release states in matter-of-fact terms that Megaspeed "purports to provide legitimate cloud computing services but also facilitates the diversion of export-controlled technology to China."
Shao, a 52-year-old Chinese national, "used his companies as a front to conceal that server orders he placed were on behalf of Megaspeed and customers in China, including a technology conglomerate with ties to the Chinese military," according to the DOJ.
The other two defendants, Yih-Shyan "Wally" Liaw, Ruei-Tsang "Steven" Chang, were previously charged in the case in March over their alleged participation in a conspiracy to unlawfully divert about $2.5 billion worth of servers containing Nvidia GPUs to China.
The superseding indictment unsealed Tuesday charges Shao, Liaw and Chang with one count each of conspiracy to violate the Export Control Reform Act, conspiracy to smuggle goods from the United States and conspiracy to defraud the United States.
Liaw, a 71-year-old U.S. citizen, is awaiting trial, while Shao and Chang, a 53-year-old citizen of Taiwan, remain fugitives, the DOJ said.
"To protect our national security and critical U.S. technologies, the Department of Justice will investigate and prosecute those who violate our export controls," Attorney General Todd Blanche said in the release.
The indictment alleges the three defendants and others conspired to send "massive quantities" of export-controlled artificial intelligence technology to China, including to a military-linked Chinese tech conglomerate.
This is breaking news. Please refresh for updates.`,
    bodyJa: `Three defendants, including the head of a company that develops Chinese missile and radar components, were charged with conspiring to divert computer servers using Nvidia's technology to China, the Department of Justice announced Tuesday.
Shuwei "Sam" Shao, the Chinese executive, worked on behalf of Megaspeed, the Singapore-based company at the center of a controversy entangling Nvidia CEO Jensen Huang, according to a newly unveiled indictment.
"Shao financed the procurement of servers with Nvidia GPUs for Megaspeed and its customers and coordinated their onward shipment to China, in violation of U.S. export control law," the DOJ said in a press release announcing the new charges.
The criminal case in the Southern District of New York is the first known prosecution related to the diversion of Nvidia's GPUs to China. Huang's admitted affair with an executive at Megaspeed, which is under federal investigation for potential chip diversion, has spurred Congress to probe whether U.S. national security was compromised.
The DOJ's press release states in matter-of-fact terms that Megaspeed "purports to provide legitimate cloud computing services but also facilitates the diversion of export-controlled technology to China."
Shao, a 52-year-old Chinese national, "used his companies as a front to conceal that server orders he placed were on behalf of Megaspeed and customers in China, including a technology conglomerate with ties to the Chinese military," according to the DOJ.
The other two defendants, Yih-Shyan "Wally" Liaw, Ruei-Tsang "Steven" Chang, were previously charged in the case in March over their alleged participation in a conspiracy to unlawfully divert about $2.5 billion worth of servers containing Nvidia GPUs to China.
The superseding indictment unsealed Tuesday charges Shao, Liaw and Chang with one count each of conspiracy to violate the Export Control Reform Act, conspiracy to smuggle goods from the United States and conspiracy to defraud the United States.
Liaw, a 71-year-old U.S. citizen, is awaiting trial, while Shao and Chang, a 53-year-old citizen of Taiwan, remain fugitives, the DOJ said.
"To protect our national security and critical U.S. technologies, the Department of Justice will investigate and prosecute those who violate our export controls," Attorney General Todd Blanche said in the release.
The indictment alleges the three defendants and others conspired to send "massive quantities" of export-controlled artificial intelligence technology to China, including to a military-linked Chinese tech conglomerate.
This is breaking news. Please refresh for updates.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/08/nvidia-china-chips-ceo-doj.html",
    publishedAt: "2026-12-08T17:20:05+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "bessent-says-iran-is-in-a-depression-as-6790b8ce",
    title: "Bessent says 'Iran is in a depression' as U.S. ratchets up economic pressure",
    titleJa: "Bessent says 'Iran is in a depression' as U.S. ratchets up economic pressure",
    summaryJa: "Bessent warned that Iran will face a \"devastating response\" if it chooses to lash out at U.S. forces as its economic pressure rises amid the ongoing war.",
    bodyOriginal: `Iran is in an economic depression and faces mounting hardship as a wartime U.S. campaign to decimate Tehran's finances is poised to ratchet up, Treasury Secretary Scott Bessent said Tuesday.
"The regime's revenues have collapsed," Bessent said at a news conference in Washington marking the 100-day anniversary of that campaign, dubbed "Operation Economic Outcast."
Iran "has no oil on the water" for the first time since it started exporting crude, and its gross domestic product will have sunk by 25% for the year ending next March, Bessent said, citing Treasury Department assessments.
"Iran is in a depression, and this regime has brought it on themselves," he said.
The secretary's remarks touting the sweeping effort to economically isolate Iran came more than nine months into the Trump administration's war against the Islamic Republic, which began Feb. 28 with U.S. and Israeli strikes and continues with intermittent military action as diplomatic efforts appear stalled.
Bessent said it is "difficult to predict" how much longer Iran's economy can survive, but insisted the country's pain is intensifying.
"There's that overused Hemingway phrase: 'How did you go bankrupt? Slowly, then quickly,'" he said. "We observe that they are now in the acceleration phase."
The U.S. blockade of Iranian oil has centered on the Strait of Hormuz, a key a pathway for the world's oil trade whose shutdown by Iran in the early stages of the war sent global energy prices significantly higher.
Oil prices have pulled back from their highs, but the continuing U.S. economic operation against Iran appears to be taking a mounting toll on the country. Iran's currency, the rial, has plummeted in value while oil exports have been strangled. Iranian President Masoud Pezeshkian has acknowledged the economic pain and, on Tuesday, the country reportedly declared a national holiday to conserve fuel.
Bessent said Tuesday that the U.S. will not back off. "The first 100 days of this campaign were an extraordinary demonstration of American economic power, and the next 100 will be a reckoning, a reckoning for those who thought themselves beyond its reach. The Iranian leadership should brace for its intensity."
He noted that Iran remains a threat even in a weakened state, saying, "a rabid, cornered, and badly wounded animal is dangerous." But he warned that Iran will face a "devastating response" if it chooses to lash out at U.S. forces.
Iran has already vowed to retaliate: Its top national security official told CNN last month that Tehran is planning to break the blockade and plans to target U.S. companies' data centers in the Middle East region if the U.S. restarts the war.`,
    bodyJa: `Iran is in an economic depression and faces mounting hardship as a wartime U.S. campaign to decimate Tehran's finances is poised to ratchet up, Treasury Secretary Scott Bessent said Tuesday.
"The regime's revenues have collapsed," Bessent said at a news conference in Washington marking the 100-day anniversary of that campaign, dubbed "Operation Economic Outcast."
Iran "has no oil on the water" for the first time since it started exporting crude, and its gross domestic product will have sunk by 25% for the year ending next March, Bessent said, citing Treasury Department assessments.
"Iran is in a depression, and this regime has brought it on themselves," he said.
The secretary's remarks touting the sweeping effort to economically isolate Iran came more than nine months into the Trump administration's war against the Islamic Republic, which began Feb. 28 with U.S. and Israeli strikes and continues with intermittent military action as diplomatic efforts appear stalled.
Bessent said it is "difficult to predict" how much longer Iran's economy can survive, but insisted the country's pain is intensifying.
"There's that overused Hemingway phrase: 'How did you go bankrupt? Slowly, then quickly,'" he said. "We observe that they are now in the acceleration phase."
The U.S. blockade of Iranian oil has centered on the Strait of Hormuz, a key a pathway for the world's oil trade whose shutdown by Iran in the early stages of the war sent global energy prices significantly higher.
Oil prices have pulled back from their highs, but the continuing U.S. economic operation against Iran appears to be taking a mounting toll on the country. Iran's currency, the rial, has plummeted in value while oil exports have been strangled. Iranian President Masoud Pezeshkian has acknowledged the economic pain and, on Tuesday, the country reportedly declared a national holiday to conserve fuel.
Bessent said Tuesday that the U.S. will not back off. "The first 100 days of this campaign were an extraordinary demonstration of American economic power, and the next 100 will be a reckoning, a reckoning for those who thought themselves beyond its reach. The Iranian leadership should brace for its intensity."
He noted that Iran remains a threat even in a weakened state, saying, "a rabid, cornered, and badly wounded animal is dangerous." But he warned that Iran will face a "devastating response" if it chooses to lash out at U.S. forces.
Iran has already vowed to retaliate: Its top national security official told CNN last month that Tehran is planning to break the blockade and plans to target U.S. companies' data centers in the Middle East region if the U.S. restarts the war.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/08/bessent-iran-depression-economy-war.html",
    publishedAt: "2026-12-08T16:58:06+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 7,
  },
  {
    id: "peterson-why-this-could-be-the-last-bori-8602dc68",
    title: "Peterson: Why this could be the last boring Fed meeting",
    titleJa: "Peterson: Why this could be the last boring Fed meeting",
    summaryJa: "The new chairman wants to reshape how the Fed debates and communicates. He faces a wall of resistance.",
    bodyOriginal: `Tension grips the financial world when the Federal Reserve convenes to set interest rates. Yet the meeting itself is a stunningly tedious affair.
The 19 participants on the Federal Open Market Committee spend much of the two-day session reading lengthy prepared statements into the record, all too aware they will be judged in posterity.
If Chairman Kevin Warsh has his way, that will soon end. December could mark the last boring Fed meeting.
Warsh wants the Fed to consider a raft of policy changes, including to the decades-old practice of releasing the full two-day transcript of the meeting, which is published after a five-year delay.
Warsh is right to push the Fed to reconsider practices that deaden debate at the central bank, and a recent glimpse of how he would do things differently was promising. But on this and other reforms, he needs to demonstrate that he wants more than change for change's sake. Warsh's challenge as he moves from talking about his ideas to putting them into practice is to prove to his skeptics that the changes will result in better monetary policy.
The Fed has a difficult moment to meet. Prices rose by 3.8% in October from the year before, as measured by the personal consumption expenditures index. To get that down, the Fed may need to raise interest rates to slow a flood of artificial intelligence spending, but it must avoid destabilizing a delicate balance in the labor market.
The Fed owes it to the public to have the most frank discussion it can about these issues, but reforms only make sense if they make the Fed better at reading and responding to the economy. Otherwise they will come across as ducking accountability.
For many Fed traditionalists, Warsh's ideas range from ill-advised to heretical. He has few prominent allies in monetary policy circles. President Donald Trump still backs him, despite Warsh's vote to raise interest rates. But he is exposed on both sides. MAGA economists are seething over the Fed's September decision to raise interest rates by a quarter point, while liberals dismiss him as a "sock puppet" for Trump, as Sen. Elizabeth Warren puts it.
The Fed's transparency practices were built up through years of compromises. Former Chairman Alan Greenspan started releasing transcripts in 1994 under pressure from Congress after it came out that, for years, top Fed officials had been quietly holding onto transcripts of FOMC meetings.
Greenspan warned that since Fed officials would be hyperaware that their every word would be scrutinized by posterity, the meetings would become "sterile." The alternative was legislation that could have forced his hand.
Gary Stern was on the FOMC at the time and remembered the change the transcripts produced. It became far more common for Fed officials to read off prepared remarks. That added preparation had some value, he said.
"But the downside, in my opinion, is that it affected the nature of the discussion and the conversation, and not for the better," Stern said.
Warsh advised the Bank of England to end full transcription a dozen years ago, and it agreed. "The tape recorder, however, looms large at the Federal Reserve," Warsh said in a 2023 interview with NYU business professor Simon Bowmaker that will be published in a forthcoming book.
Warsh, in the interview, urged the Fed to release only the text of the second, decision-making day of the meeting.
Reuters previously reported on Bowmaker's interview. He shared a copy of it with me.
Warsh in June said changes to the Fed's minutes and transcripts were on the table for one of the five task forces he established to consider his policy agenda for the Fed. They will report back in the next few weeks.
Warsh has been building toward this moment, and it is likely to produce furious debates about the merits of his proposals.
Those who instinctively resist his plans should take a look at the conference Warsh put together in San Francisco on Nov. 16. The event was convened by the task force focused on what AI will mean for jobs and productivity.
The event featured a bipartisan slate of economists, tech execs and policy mavens engaging in open-ended debate about AI. One of the few points of agreement was that AI will be transformative for the nation – but whether that shift will benefit workers, capital, or central bankers remains closely contested.
This for Warsh is how monetary policy should be made: Get the Fed out of the business of obsessing over whether a surprising figure like Friday's report showing a loss of 6,000 jobs in November means it should avoid raising rates in January, and find new ways to figure out what it might be missing over the multiyear arc in which the central bank can really have an impact.
That vision has its flaws. It draws heavily on Warsh's own time investing in Silicon Valley, which made him phenomenally wealthy and makes him predisposed to defer too much to tech executives. It is light on the details of execution, when the Fed really does have to make near-term calls on interest rates.
The San Francisco meeting didn't get a lot of attention inside the Fed. Warsh invited all the participants of the FOMC, but only one attended, aside from Warsh and the San Francisco Fed president who hosted the event.
Fed officials are busy, and the event was convened on short notice. But it points to a practical obstacle: The chairman can convene a discussion, but he can't force the rest of the committee to take it seriously.
Warsh will need to make the Fed's debate more candid and forward-looking while preserving the confidence that comes from a clear public record. Reform that fails to do both could weaken the institution he wants to modernize.`,
    bodyJa: `Tension grips the financial world when the Federal Reserve convenes to set interest rates. Yet the meeting itself is a stunningly tedious affair.
The 19 participants on the Federal Open Market Committee spend much of the two-day session reading lengthy prepared statements into the record, all too aware they will be judged in posterity.
If Chairman Kevin Warsh has his way, that will soon end. December could mark the last boring Fed meeting.
Warsh wants the Fed to consider a raft of policy changes, including to the decades-old practice of releasing the full two-day transcript of the meeting, which is published after a five-year delay.
Warsh is right to push the Fed to reconsider practices that deaden debate at the central bank, and a recent glimpse of how he would do things differently was promising. But on this and other reforms, he needs to demonstrate that he wants more than change for change's sake. Warsh's challenge as he moves from talking about his ideas to putting them into practice is to prove to his skeptics that the changes will result in better monetary policy.
The Fed has a difficult moment to meet. Prices rose by 3.8% in October from the year before, as measured by the personal consumption expenditures index. To get that down, the Fed may need to raise interest rates to slow a flood of artificial intelligence spending, but it must avoid destabilizing a delicate balance in the labor market.
The Fed owes it to the public to have the most frank discussion it can about these issues, but reforms only make sense if they make the Fed better at reading and responding to the economy. Otherwise they will come across as ducking accountability.
For many Fed traditionalists, Warsh's ideas range from ill-advised to heretical. He has few prominent allies in monetary policy circles. President Donald Trump still backs him, despite Warsh's vote to raise interest rates. But he is exposed on both sides. MAGA economists are seething over the Fed's September decision to raise interest rates by a quarter point, while liberals dismiss him as a "sock puppet" for Trump, as Sen. Elizabeth Warren puts it.
The Fed's transparency practices were built up through years of compromises. Former Chairman Alan Greenspan started releasing transcripts in 1994 under pressure from Congress after it came out that, for years, top Fed officials had been quietly holding onto transcripts of FOMC meetings.
Greenspan warned that since Fed officials would be hyperaware that their every word would be scrutinized by posterity, the meetings would become "sterile." The alternative was legislation that could have forced his hand.
Gary Stern was on the FOMC at the time and remembered the change the transcripts produced. It became far more common for Fed officials to read off prepared remarks. That added preparation had some value, he said.
"But the downside, in my opinion, is that it affected the nature of the discussion and the conversation, and not for the better," Stern said.
Warsh advised the Bank of England to end full transcription a dozen years ago, and it agreed. "The tape recorder, however, looms large at the Federal Reserve," Warsh said in a 2023 interview with NYU business professor Simon Bowmaker that will be published in a forthcoming book.
Warsh, in the interview, urged the Fed to release only the text of the second, decision-making day of the meeting.
Reuters previously reported on Bowmaker's interview. He shared a copy of it with me.
Warsh in June said changes to the Fed's minutes and transcripts were on the table for one of the five task forces he established to consider his policy agenda for the Fed. They will report back in the next few weeks.
Warsh has been building toward this moment, and it is likely to produce furious debates about the merits of his proposals.
Those who instinctively resist his plans should take a look at the conference Warsh put together in San Francisco on Nov. 16. The event was convened by the task force focused on what AI will mean for jobs and productivity.
The event featured a bipartisan slate of economists, tech execs and policy mavens engaging in open-ended debate about AI. One of the few points of agreement was that AI will be transformative for the nation – but whether that shift will benefit workers, capital, or central bankers remains closely contested.
This for Warsh is how monetary policy should be made: Get the Fed out of the business of obsessing over whether a surprising figure like Friday's report showing a loss of 6,000 jobs in November means it should avoid raising rates in January, and find new ways to figure out what it might be missing over the multiyear arc in which the central bank can really have an impact.
That vision has its flaws. It draws heavily on Warsh's own time investing in Silicon Valley, which made him phenomenally wealthy and makes him predisposed to defer too much to tech executives. It is light on the details of execution, when the Fed really does have to make near-term calls on interest rates.
The San Francisco meeting didn't get a lot of attention inside the Fed. Warsh invited all the participants of the FOMC, but only one attended, aside from Warsh and the San Francisco Fed president who hosted the event.
Fed officials are busy, and the event was convened on short notice. But it points to a practical obstacle: The chairman can convene a discussion, but he can't force the rest of the committee to take it seriously.
Warsh will need to make the Fed's debate more candid and forward-looking while preserving the confidence that comes from a clear public record. Reform that fails to do both could weaken the institution he wants to modernize.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/08/kevin-warsh-fed-transcripts-debate.html",
    publishedAt: "2026-12-08T16:05:05+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "call-to-speed-up-botched-insulation-repa-d58c1248",
    title: "Call to speed up botched insulation repairs over fears it could take 10 years",
    titleJa: "Call to speed up botched insulation repairs over fears it could take 10 years",
    summaryJa: "Just 2,227 properties have had repair works completed since the government launched a remediation programme last year.",
    bodyOriginal: `Call to speed up botched insulation repairs over fears it could take 10 years
- Published
Calls have been made to speed up repairs on thousands of homes that were fitted with botched wall insulation through a government scheme, with fears remediation works could take up to a decade to complete.
The government said in November last year it would inspect the external wall insulation on 24,615 homes within 15 months, but a year on, figures show just 11,141 have been audited.
Out of those assessed, 83% were found to have "major faults" and an additional 10% were deem to pose "immediate health and safety risks". Just 2,227 properties have had repair works completed.
The government said it was overhauling "a broken system" it had inherited.
The figures suggest that it could take as long as 10 years for remediation works to be completed.
"This government has failed to fix tens of thousands of homes seriously damaged by this government home insulation fiasco," said Jonathan Bean, of the charity Fuel Poverty Action.
"At the current rate of repair, it could take 10 years for all the homes with major issues or worse to be fixed."
The slow progress has led the chair of the Public Accounts Committee, Sir Geoffrey Clifton-Brown, to raise concerns with the Department for Energy Security and Net Zero (DESNZ), which is in charge of the remediation works.
He called on the government to ''accelerate repairs, ensure installers have the capacity and resources to complete the work, and prioritise homes presenting the greatest health and safety risks".
A spokesperson for DESNZ said the government had "inherited a broken system, so we are overhauling it to ban rogue installers that don't meet scheme standards".
The department said it was continuing "to learn the lessons" from the repairs that have been carried out so far which would allow quicker fixes.
30,000 homes fitted with botched insulation under government schemes, ministers admit
- Published4 September 2025
'Mould, damp and decay': Homes excluded from insulation scandal help
- Published14 February 2025
Our son can't come home for Christmas after insulation mould took over
- Published23 December 2025
The BBC revealed two years ago that botched insulation was leading to damp, mould and dry rot in people's homes as a result of poor quality work, causing health risks to some.
Last year, the government ordered an audit be carried out of tens of thousands of properties insulated under the GBIS and ECO4 schemes. Since 2022, more than 33,000 properties have been fitted with external or internal wall insulation under the two schemes. The ECO4 scheme is set to close at the end of this year.
They both cost billions of pounds and were funded via a so-called green levy on the energy bills of households.
An investigation by the National Audit Office found the insulation failures were as a result of ''weak government oversight'' and an ''overly complex consumer protection system'.
Kasam from Luton had external wall insulation fitted to his home in 2023. A survey found that air vents were blocked when the insulation was fitted and this was a contributing factor in dry rot taking hold beneath the floor.
He told the BBC that the situation was incredibly stressful and that the property now had structural problems.
''I have small children and I'm worried about their health. We cannot use our front door because the floor is so unstable we are worried it could collapse," he added.
He has been warned that treating the fungus alone could cost more than £20,000.
But the government said that "no household should have to pay to put the issues right and TrustMark is working to support those affected to ensure this is the case".
The government's "find and fix" scheme is being carried out by the organisation TrustMark.
TrustMark said it remained "totally committed to ensuring strong consumer protection for all types of home improvements''
It added it was ''continuing to work with government, our Scheme Providers, Registered Businesses and where appropriate, guarantee providers", to get the insulation problems fixed.
''These examples of poor-quality workmanship are completely unacceptable and underline the need for change and reform to the current system, enabling stronger oversight by TrustMark on businesses and strengthening of consumer protection."`,
    bodyJa: `Call to speed up botched insulation repairs over fears it could take 10 years
- Published
Calls have been made to speed up repairs on thousands of homes that were fitted with botched wall insulation through a government scheme, with fears remediation works could take up to a decade to complete.
The government said in November last year it would inspect the external wall insulation on 24,615 homes within 15 months, but a year on, figures show just 11,141 have been audited.
Out of those assessed, 83% were found to have "major faults" and an additional 10% were deem to pose "immediate health and safety risks". Just 2,227 properties have had repair works completed.
The government said it was overhauling "a broken system" it had inherited.
The figures suggest that it could take as long as 10 years for remediation works to be completed.
"This government has failed to fix tens of thousands of homes seriously damaged by this government home insulation fiasco," said Jonathan Bean, of the charity Fuel Poverty Action.
"At the current rate of repair, it could take 10 years for all the homes with major issues or worse to be fixed."
The slow progress has led the chair of the Public Accounts Committee, Sir Geoffrey Clifton-Brown, to raise concerns with the Department for Energy Security and Net Zero (DESNZ), which is in charge of the remediation works.
He called on the government to ''accelerate repairs, ensure installers have the capacity and resources to complete the work, and prioritise homes presenting the greatest health and safety risks".
A spokesperson for DESNZ said the government had "inherited a broken system, so we are overhauling it to ban rogue installers that don't meet scheme standards".
The department said it was continuing "to learn the lessons" from the repairs that have been carried out so far which would allow quicker fixes.
30,000 homes fitted with botched insulation under government schemes, ministers admit
- Published4 September 2025
'Mould, damp and decay': Homes excluded from insulation scandal help
- Published14 February 2025
Our son can't come home for Christmas after insulation mould took over
- Published23 December 2025
The BBC revealed two years ago that botched insulation was leading to damp, mould and dry rot in people's homes as a result of poor quality work, causing health risks to some.
Last year, the government ordered an audit be carried out of tens of thousands of properties insulated under the GBIS and ECO4 schemes. Since 2022, more than 33,000 properties have been fitted with external or internal wall insulation under the two schemes. The ECO4 scheme is set to close at the end of this year.
They both cost billions of pounds and were funded via a so-called green levy on the energy bills of households.
An investigation by the National Audit Office found the insulation failures were as a result of ''weak government oversight'' and an ''overly complex consumer protection system'.
Kasam from Luton had external wall insulation fitted to his home in 2023. A survey found that air vents were blocked when the insulation was fitted and this was a contributing factor in dry rot taking hold beneath the floor.
He told the BBC that the situation was incredibly stressful and that the property now had structural problems.
''I have small children and I'm worried about their health. We cannot use our front door because the floor is so unstable we are worried it could collapse," he added.
He has been warned that treating the fungus alone could cost more than £20,000.
But the government said that "no household should have to pay to put the issues right and TrustMark is working to support those affected to ensure this is the case".
The government's "find and fix" scheme is being carried out by the organisation TrustMark.
TrustMark said it remained "totally committed to ensuring strong consumer protection for all types of home improvements''
It added it was ''continuing to work with government, our Scheme Providers, Registered Businesses and where appropriate, guarantee providers", to get the insulation problems fixed.
''These examples of poor-quality workmanship are completely unacceptable and underline the need for change and reform to the current system, enabling stronger oversight by TrustMark on businesses and strengthening of consumer protection."`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c699ekxd7kpzo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-08T15:47:05+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8c48/live/e26e0880-f2f4-11f1-9563-dd8fe5256796.jpg",
    readTime: 10,
  },
  {
    id: "knock-louder-parcel-delivery-firms-may-d6141361",
    title: "'Knock louder!' - Parcel delivery firms may face stricter rules",
    titleJa: "'Knock louder!' - Parcel delivery firms may face stricter rules",
    summaryJa: "Regulator Ofcom says too many customers are experiencing difficulties with parcel deliveries.",
    bodyOriginal: `'Knock louder!' - Parcel delivery firms may face stricter rules
- Published
Parcel firms need to knock louder on the door or ring the bell as customers continue to endure frustrations with deliveries, regulator Ofcom has found.
Many residents with disabilities are calling on delivery drivers to wait for longer at the doorstep to give them time to answer.
Parcels left in an "inappropriate location" or not delivered on time were other common sources of complaint, a review by the regulator found.
Ofcom said too many customers were still experiencing problems with parcel deliveries, so it was considering more rules to protect people at home.
The regulator said parcel problems "persist", despite it strengthening regulations in 2023 around the way complaints are handled.
While it had seen some progress, "performance on complaints and treatment of disabled customers is still not good enough", Ofcom said.
Those with impacting or limiting conditions were more likely to have experienced any issue with a delivery company in the last six months (76%) than those without (68%), the review found.
Ofcom plans to make a decision on whether additional rules are needed by the end of next year.
UK consumers sent and received 4.6 billion parcels over the past year, up 8.6% on the previous 12 months.
Consumer satisfaction with parcel deliveries had declined slightly since 2025, Ofcom said.
Seven in 10 recent parcel recipients (71%) reported experiencing a delivery issue with any parcel operator in the past six months, an increase of three percentage points since 2025.
"With record numbers of parcels being sent and received across the UK, deliveries are an essential part of everyday life," said Fergal Farragher, policy director at Ofcom.
Most of these parcels – 3.9 billion – were sent within the UK. However, the number of parcels coming into the country from abroad increased by 23.3% last year – following a 19.8% rise in 2024-25 – which is likely to have been caused by an increase in parcels from China.
"While consumers have benefited from competition in the market and we've driven improvements in some areas, too many people still face issues," Mr Farragher said.
The report said people expected their parcel should arrive on the day specified, should be delivered to a secure location, and the item should be undamaged.
About half of customers said they would prefer postal services to be delivered in an environmentally sustainable way, even if it took longer for items to be delivered. However, only a third said they would pay more for this to happen.
Delivery operators told Ofcom the use of automated or AI-enabled chatbots in customer contact was increasing.
However, their impact on consumers' experiences was not yet established, including whether they made it easier to raise concerns, access appropriate support and obtain an effective resolution to delivery problems.
Fix issues 'once and for all'
"The parcel market continually fails consumers," said Tom McInnes, of Citizens Advice, the consumer advocate for the sector.
"Ofcom now has a real opportunity to fix delivery standards once and for all. The regulator must hold all parcel firms to consistent rules on secure deliveries and performance reporting, so parcels stop getting dumped in insecure places."
Ofcom's report follows a BBC News investigation, which found that nearly all reported parcel thefts from doorsteps go unsolved in the UK.
Most investigations into doorstep crimes are closed without a suspect having been identified, and a very small proportion result in an arrest, police figures from the past five years suggest.
Get in touch
Have you been a victim of parcel theft? Get in touch.
Related topics
- Published4 days ago`,
    bodyJa: `'Knock louder!' - Parcel delivery firms may face stricter rules
- Published
Parcel firms need to knock louder on the door or ring the bell as customers continue to endure frustrations with deliveries, regulator Ofcom has found.
Many residents with disabilities are calling on delivery drivers to wait for longer at the doorstep to give them time to answer.
Parcels left in an "inappropriate location" or not delivered on time were other common sources of complaint, a review by the regulator found.
Ofcom said too many customers were still experiencing problems with parcel deliveries, so it was considering more rules to protect people at home.
The regulator said parcel problems "persist", despite it strengthening regulations in 2023 around the way complaints are handled.
While it had seen some progress, "performance on complaints and treatment of disabled customers is still not good enough", Ofcom said.
Those with impacting or limiting conditions were more likely to have experienced any issue with a delivery company in the last six months (76%) than those without (68%), the review found.
Ofcom plans to make a decision on whether additional rules are needed by the end of next year.
UK consumers sent and received 4.6 billion parcels over the past year, up 8.6% on the previous 12 months.
Consumer satisfaction with parcel deliveries had declined slightly since 2025, Ofcom said.
Seven in 10 recent parcel recipients (71%) reported experiencing a delivery issue with any parcel operator in the past six months, an increase of three percentage points since 2025.
"With record numbers of parcels being sent and received across the UK, deliveries are an essential part of everyday life," said Fergal Farragher, policy director at Ofcom.
Most of these parcels – 3.9 billion – were sent within the UK. However, the number of parcels coming into the country from abroad increased by 23.3% last year – following a 19.8% rise in 2024-25 – which is likely to have been caused by an increase in parcels from China.
"While consumers have benefited from competition in the market and we've driven improvements in some areas, too many people still face issues," Mr Farragher said.
The report said people expected their parcel should arrive on the day specified, should be delivered to a secure location, and the item should be undamaged.
About half of customers said they would prefer postal services to be delivered in an environmentally sustainable way, even if it took longer for items to be delivered. However, only a third said they would pay more for this to happen.
Delivery operators told Ofcom the use of automated or AI-enabled chatbots in customer contact was increasing.
However, their impact on consumers' experiences was not yet established, including whether they made it easier to raise concerns, access appropriate support and obtain an effective resolution to delivery problems.
Fix issues 'once and for all'
"The parcel market continually fails consumers," said Tom McInnes, of Citizens Advice, the consumer advocate for the sector.
"Ofcom now has a real opportunity to fix delivery standards once and for all. The regulator must hold all parcel firms to consistent rules on secure deliveries and performance reporting, so parcels stop getting dumped in insecure places."
Ofcom's report follows a BBC News investigation, which found that nearly all reported parcel thefts from doorsteps go unsolved in the UK.
Most investigations into doorstep crimes are closed without a suspect having been identified, and a very small proportion result in an arrest, police figures from the past five years suggest.
Get in touch
Have you been a victim of parcel theft? Get in touch.
Related topics
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwrkgp42n6rpo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-08T13:37:16+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/5daa/live/1c5c9e90-f2f4-11f1-9540-23dedee026a3.jpg",
    readTime: 9,
  },
  {
    id: "india-to-release-bulk-whisky-held-in-tra-15a4b8b3",
    title: "India to release bulk whisky held in trade tariff row",
    titleJa: "India to release bulk whisky held in trade tariff row",
    summaryJa: "The row has centred over whether bulk whisky imports should be taxed at a higher rate than the levy on bottled whisky.",
    bodyOriginal: `India to release bulk whisky held in trade tariff row
- Published
India has asked its customs officials to provisionally release bulk imports of Scotch whisky held up in a tariff row following the UK and India trade agreement.
Following the trade deal which took effect in July, India halved the levy on bottled Scotch to 75%, but it had kept it at the old rate of 150% for bulk consignments.
For now the bulk shipments will be taxed at the lower rate, but drinks giants including Pernod Ricard and Diageo must pay the remaining duty if India prevails in the dispute.
The change comes in a week where UK Chancellor John Healey is due to visit India after talks over the tariff row, which India has said is in both countries' interests to resolve.
The UK government had called the issues with Scotch whisky imports "unacceptable for UK businesses".
India is the world's biggest whisky market, and the UK-India trade deal, was heralded as cutting Scotch tariffs in India in half, helping to open up that vast market for UK producers.
However, a dispute has broken out over whether bulk Scotch should be classified as a spirit, as importers have declared, or as an alcoholic concentrate, which carries the higher tariff.
India has been taxing bulk whisky imports at 150%, which when a local tax is added gives an effective rate of 162.5%.
These bulk shipments are often blended with domestic whisky to supply the local market.
What the India tariffs deal means for Scotch whisky
- Published24 July 2025
UK and India agree trade deal after three years of talks
- Published6 May 2025
Importers had been having to give the Indian authorities hefty bank guarantees or other financial securities to get their consignments released.
Pernod Ricard had accused the Indian government of breaching the trade agreement with the UK, previously arguing in court that New Delhi had been imposing "onerous" financial terms to release its bulk Scotch shipments.
However, one trade expert said the UK authorities had "maybe dropped the ball slightly on this one".
Trade analysts had been "well aware" that the UK "needed to nail down" that bulk consignments neede to be taxed the same as bottled imports to India, David Henig, director of the UK trade policy project at the European Centre for International Political Economy, told the BBC's Today programme.
Despite the dispute, the UK "probably had the better side of this argument, they probably succeeded," Henig said.`,
    bodyJa: `India to release bulk whisky held in trade tariff row
- Published
India has asked its customs officials to provisionally release bulk imports of Scotch whisky held up in a tariff row following the UK and India trade agreement.
Following the trade deal which took effect in July, India halved the levy on bottled Scotch to 75%, but it had kept it at the old rate of 150% for bulk consignments.
For now the bulk shipments will be taxed at the lower rate, but drinks giants including Pernod Ricard and Diageo must pay the remaining duty if India prevails in the dispute.
The change comes in a week where UK Chancellor John Healey is due to visit India after talks over the tariff row, which India has said is in both countries' interests to resolve.
The UK government had called the issues with Scotch whisky imports "unacceptable for UK businesses".
India is the world's biggest whisky market, and the UK-India trade deal, was heralded as cutting Scotch tariffs in India in half, helping to open up that vast market for UK producers.
However, a dispute has broken out over whether bulk Scotch should be classified as a spirit, as importers have declared, or as an alcoholic concentrate, which carries the higher tariff.
India has been taxing bulk whisky imports at 150%, which when a local tax is added gives an effective rate of 162.5%.
These bulk shipments are often blended with domestic whisky to supply the local market.
What the India tariffs deal means for Scotch whisky
- Published24 July 2025
UK and India agree trade deal after three years of talks
- Published6 May 2025
Importers had been having to give the Indian authorities hefty bank guarantees or other financial securities to get their consignments released.
Pernod Ricard had accused the Indian government of breaching the trade agreement with the UK, previously arguing in court that New Delhi had been imposing "onerous" financial terms to release its bulk Scotch shipments.
However, one trade expert said the UK authorities had "maybe dropped the ball slightly on this one".
Trade analysts had been "well aware" that the UK "needed to nail down" that bulk consignments neede to be taxed the same as bottled imports to India, David Henig, director of the UK trade policy project at the European Centre for International Political Economy, told the BBC's Today programme.
Despite the dispute, the UK "probably had the better side of this argument, they probably succeeded," Henig said.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6rrgp5nd1xpo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-08T11:13:22+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/ae0a/live/7726b540-f2f9-11f1-b2f5-7586a7efd2e4.jpg",
    readTime: 6,
  },
  {
    id: "not-good-nvidia-s-top-lawyer-details-fi-cd48751d",
    title: "'Not good' - Nvidia's top lawyer details finding out about Jensen Huang's affair with alleged spy",
    titleJa: "'Not good' - Nvidia's top lawyer details finding out about Jensen Huang's affair with alleged spy",
    summaryJa: "Nvidia's top lawyer Tim Teter made a series of revelations when he was questioned by Congress last week about the Jensen Huang affair.",
    bodyOriginal: `'Not good' - Nvidia's top lawyer details finding out about Jensen Huang's affair with alleged spy
- Published
Nvidia's top lawyer has said he did not know about Jensen Huang's affair with an alleged Chinese spy until the media reported it, and finding out that way was "not good".
Tim Teter was questioned for hours last week by a Congressional committee just one day after his boss, Huang, had done the same.
A transcription of his closed-door testimony was released on Monday, showing that he contradicted or weakened aspects of Huang's testimony, including undermining his explanations and at times vague answers.
Teter detailed the secrecy of Huang's affairs, how he seemed to ignore some internal security measures, and what Nvidia knew about customers suspected of illegally sending AI chips to China.
Teter was unaware of Huang's affair with alleged Chinese spy
Huang said in his own testimony that he did not tell anyone with Nvidia that he had had an intimate relationship with Alice Huang, who was an executive at Megaspeed.
The company, based in Singapore, was buying billions of dollars worth of Nvidia's most advanced computer chips.
It is now suspected of diverting some of those chips to companies inside China, violating US export laws. Alice Huang is also suspected of sharing intelligence with the Chinese government.
In his testimony, Teter said he did not know of Jensen Huang's affair with Alice Huang until roughly the same time the rest of the world learned about it through the media.
In the newly-published transcript, he said: "I was driving to a meeting on the Friday of whenever that article came out, and... I had a communication with Jensen where he acknowledged it.
"And so that's how I found out. If you look at the article, there's no statement from us. It says, 'Nvidia declined to comment.' Well, that's why. And that's how I learned."
Asked how he felt after finding out about the affair, Teter simply said: "Not good."
Huang seemed to ignore Nvidia security protocols for China travel
In one exchange with lawmakers, Teter said Nvidia had a "basic" training program in place to help employees who may travel to China keep the company's work secure.
A key part of that training was about bringing "loaner" devices, like smartphones and laptops, instead of those people used daily, Teter explained.
"When I went to China - the last time was 6 years ago, I think - I brought a, you know, loaner and a different phone and things like that," Teter said.
Huang, however, admitted in his own testimony to bringing his personal devices on his travels to China. He was even backed into an admission that he had left his devices unmonitored in the presence of Alice Huang, the woman suspected of being a spy for China.
The chief executive also claimed he had little to no knowledge of China's interest in US technology, or in the way its government intelligence operations worked.
Teter was asked if Jensen Huang bringing his own devices to China surprised him, replying: "Maybe a little."
He said Nvidia engineers who travel to China "are pretty careful, in my experience, when I hear about it".
"They bring loaners, and they do things like that. I don't know what Jensen was thinking about that."
Nvidia noticed no 'red flags' with Megaspeed
Despite Megaspeed having likely been transferred to a shell company, Teter said Nvidia did not notice anything unusual during a review before onboarding it as a buyer of its most advanced chips.
Lawmakers said Megaspeed was not only transferred to a new company just days before it began working with Nvidia in 2023, but that the company itself showed no revenue.
Teter said Nvidia's process of checking out a new customer was handled by two company departments, the worldwide field operations team and the global trade team.
Those two teams would look into and vet new Nvidia customers, Teter said, but added that he "would not be surprised" if they did not ask to see a company's financial records.
"Whatever it was that was enough to give them comfort, they would do," Teter said.
Teter noted during his testimony that Megaspeed was among the first, if not the first, customer it had in Singapore.
He also recalled things about Megaspeed's business, including its core subsidiary, Speedmatrix, based in Malaysia.
Teter said he decided in October 2025 to put Megaspeed and Speedmatrix on Nvidia's internal do not sell or "block" list. He made that call after Nvidia was not allowed to complete a full inspection of its operations in Malaysia.
Teter told Huang about the decision "right away".
By contrast, Huang said repeatedly in his testimony that he did not know or could not recall basic things about Megaspeed, including when or why Nvidia put it on a block list.
Related topics
- Published4 hours ago
- Published6 days ago`,
    bodyJa: `'Not good' - Nvidia's top lawyer details finding out about Jensen Huang's affair with alleged spy
- Published
Nvidia's top lawyer has said he did not know about Jensen Huang's affair with an alleged Chinese spy until the media reported it, and finding out that way was "not good".
Tim Teter was questioned for hours last week by a Congressional committee just one day after his boss, Huang, had done the same.
A transcription of his closed-door testimony was released on Monday, showing that he contradicted or weakened aspects of Huang's testimony, including undermining his explanations and at times vague answers.
Teter detailed the secrecy of Huang's affairs, how he seemed to ignore some internal security measures, and what Nvidia knew about customers suspected of illegally sending AI chips to China.
Teter was unaware of Huang's affair with alleged Chinese spy
Huang said in his own testimony that he did not tell anyone with Nvidia that he had had an intimate relationship with Alice Huang, who was an executive at Megaspeed.
The company, based in Singapore, was buying billions of dollars worth of Nvidia's most advanced computer chips.
It is now suspected of diverting some of those chips to companies inside China, violating US export laws. Alice Huang is also suspected of sharing intelligence with the Chinese government.
In his testimony, Teter said he did not know of Jensen Huang's affair with Alice Huang until roughly the same time the rest of the world learned about it through the media.
In the newly-published transcript, he said: "I was driving to a meeting on the Friday of whenever that article came out, and... I had a communication with Jensen where he acknowledged it.
"And so that's how I found out. If you look at the article, there's no statement from us. It says, 'Nvidia declined to comment.' Well, that's why. And that's how I learned."
Asked how he felt after finding out about the affair, Teter simply said: "Not good."
Huang seemed to ignore Nvidia security protocols for China travel
In one exchange with lawmakers, Teter said Nvidia had a "basic" training program in place to help employees who may travel to China keep the company's work secure.
A key part of that training was about bringing "loaner" devices, like smartphones and laptops, instead of those people used daily, Teter explained.
"When I went to China - the last time was 6 years ago, I think - I brought a, you know, loaner and a different phone and things like that," Teter said.
Huang, however, admitted in his own testimony to bringing his personal devices on his travels to China. He was even backed into an admission that he had left his devices unmonitored in the presence of Alice Huang, the woman suspected of being a spy for China.
The chief executive also claimed he had little to no knowledge of China's interest in US technology, or in the way its government intelligence operations worked.
Teter was asked if Jensen Huang bringing his own devices to China surprised him, replying: "Maybe a little."
He said Nvidia engineers who travel to China "are pretty careful, in my experience, when I hear about it".
"They bring loaners, and they do things like that. I don't know what Jensen was thinking about that."
Nvidia noticed no 'red flags' with Megaspeed
Despite Megaspeed having likely been transferred to a shell company, Teter said Nvidia did not notice anything unusual during a review before onboarding it as a buyer of its most advanced chips.
Lawmakers said Megaspeed was not only transferred to a new company just days before it began working with Nvidia in 2023, but that the company itself showed no revenue.
Teter said Nvidia's process of checking out a new customer was handled by two company departments, the worldwide field operations team and the global trade team.
Those two teams would look into and vet new Nvidia customers, Teter said, but added that he "would not be surprised" if they did not ask to see a company's financial records.
"Whatever it was that was enough to give them comfort, they would do," Teter said.
Teter noted during his testimony that Megaspeed was among the first, if not the first, customer it had in Singapore.
He also recalled things about Megaspeed's business, including its core subsidiary, Speedmatrix, based in Malaysia.
Teter said he decided in October 2025 to put Megaspeed and Speedmatrix on Nvidia's internal do not sell or "block" list. He made that call after Nvidia was not allowed to complete a full inspection of its operations in Malaysia.
Teter told Huang about the decision "right away".
By contrast, Huang said repeatedly in his testimony that he did not know or could not recall basic things about Megaspeed, including when or why Nvidia put it on a block list.
Related topics
- Published4 hours ago
- Published6 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqpv9xw7dg8zo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-08T01:09:29+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d6fd/live/a36955a0-f29e-11f1-9170-a97d37364e7d.jpg",
    readTime: 10,
  },
  {
    id: "nvidia-lawyer-tim-teter-contradicted-jen-2d25048f",
    title: "Nvidia lawyer Tim Teter contradicted Jensen Huang on Megaspeed sales block: Transcript",
    titleJa: "Nvidia lawyer Tim Teter contradicted Jensen Huang on Megaspeed sales block: Transcript",
    summaryJa: "Two House committees released the transcript of their interview with Nvidia general counsel Tim Teter, who spoke with them Tuesday about CEO Jensen Huang.",
    bodyOriginal: `Nvidia general counsel Tim Teter, in congressional testimony last week, contradicted CEO Jensen Huang's account of when Huang first learned the company blocked sales of its semiconductor chips to Megaspeed in October 2025.
"I didn't know until later, quite a bit later, in fact," Huang told the leaders of two House committees in his Dec. 1 testimony about the block on sales to Singapore-based Megaspeed, according to the transcript of his testimony released Monday.
But Teter, in his own testimony a day later, said he informed Huang "right away" after personally ordering the block on Megaspeed sales in October 2025 after the company denied Nvidia access to facilities in Malaysia for a compliance check.
"He didn't resist it at all," Teter testified.
"I told him that we should do it, and he accepted it," the general counsel said.
The differences between Teter's and Huang's testimony are likely to spur further questions for the CEO when he appears Thursday behind closed doors at the House Intelligence Committee.
Both Teter and Huang testified behind closed doors to the chairs and ranking Democrats on the House Foreign Affairs Committee and the Select Committee on China.
Huang and Teter testified in response to demands from Congress after the CEO resigned in November from the company after admitting to extramarital affairs, only for Nvidia's board to rehire him at the urging of President Donald Trump.
The president's involvement, questions over whether the Trump administration has been lax in enforcing export controls on advanced chips and the reported targeting of Huang by Chinese intelligence have raised concerns by Republican and Democratic lawmakers.
Megaspeed is under investigation for violating U.S. export laws by shipping advanced Nvidia chips to China. A then-top executive at Megaspeed, Alice Huang, had an affair with Jensen Huang, who is not related to her. U.S. intelligence has concluded that Alice Huang was an asset for Chinese intelligence. Huang and Teter were questioned about that relationship in their appearances last week.
"While we appreciated Tim Teter's candor in his answers, his explanations left us with more questions on how Jensen Huang was running his company," Foreign Affairs Chairman Brian Mast, R-Fla., and China committee Chairman John Moolenaar, R-Mich., said in a statement Monday accompanying the transcript release.
"It is clear there are real questions on whether NVIDIA maintained basic export control compliance systems and if Mr. Huang was having NVIDIA take improper actions on behalf of Megaspeed and Alice Huang," the chairmen said.
Jensen Huang told the House panels last week that he couldn't confirm exactly when Nvidia stopped selling chips to Megaspeed or why it put the company on its "no-sell" list, saying, "Nobody asked me."
"Eventually, we put them on a no-sell list," Huang said during the testimony. "I don't remember — I don't recall knowing what the reason was."
"By the time that they put Megaspeed on a no-sell, they were quite a small customer of ours," Huang said. "And nobody knew about my personal relationship with Alice. And so that wouldn't have played a role into whether they informed me or otherwise."
Teter, in his own testimony, pushed back on Huang's claim that the general counsel had "ultimate control" of Nvidia's export control compliance.
Teter called export control compliance a "team and companywide effort." But he acknowledged that the compliance department reported to the legal team, which he oversaw.
Huang had testified to the committees that Megaspeed had not diverted Nvidia chips to the best of his knowledge. Teter shared that assessment at the time Nvidia tried to check Megaspeed's compliance with purchase restrictions, but said the team hadn't physically verified every GPU and couldn't rule out small-scale or later diversion of the chips.
Teter also discussed the fact that Huang had taken his personal computer and phone to China. Teter said that when he visited China, he did not take his personal devices.
"When I went to China — the last time was six years ago, I think -- I brought a, you know, loaner and a different phone and things like that," Teter said. "I don't know what Jensen was thinking."
Teter told the House panel leaders last week that an investigation by the law firm Wachtell Lipton, commissioned by Nvidia's board before Huang resigned, was continuing even after his return as CEO.
Asked if he believed Huang was targeted by Alice Huang, Teter replied, "I don't know, and I hope that's what the Wachtell investigation will find out."
"I would assume that a part of that will be trying to find out whether she was working with any Chinese government agency," Teter said.
Asked how he felt after seeing the initial New York Times article detailing Huang's affair with Alice Huang, Teter said, "Not good."
"I had a communication with Jensen where he acknowledged it," Teter said.
Teter said Nvidia had blocked doing business with any company associated with Alice Huang on the heels of the scandal.
Asked whether, generally speaking, it would be an internal security issue for an employee to have an affair with a Chinese intelligence asset, Teter said, "Well, it's certainly not a good thing. "
"If someone had an affair with a Chinese intelligence asset and they had access to Nvidia information, you'd want that to stop right away," he added.
The newly released transcript shows Nvidia's board, before rehiring Huang, asked Teter whether he would resign if the CEO returned.
Teter told the board he would stay at the company. He also testified that Huang personally apologized to him.
Teter testified he was unaware that the White House reached out to Nvidia to solicit the contribution to Trump's ballroom project.
Huang testified last week that "someone from the White House" had reached out to ask for the donation. Nvidia ultimately donated $25 million to the ballroom, tying with a handful of others as top donors.
On Monday, Sen. Richard Blumenthal, D-Conn., sent Huang a letter seeking more records and information about Nvidia's contribution to the ballroom.
Blumenthal said "the sequence of events" surrounding the donation "bears every hallmark of a pay-to-play scheme."
Blumenthal, the ranking member of the Homeland Security Committee's Permanent Subcommittee on Investigations, said his panel found that Nvidia initially committed $5 million to the project in October 2025.
But a few weeks later, the company "decided to make a second, $20 million payment," Blumenthal wrote.
"Just five weeks after that second payment, the President announced that NVIDIA could sell its advanced H200 chips to China (with the federal government taking a 25 percent cut)," the senator noted.
"The American people deserve to know whether, in exchange for NVIDIA's Ballroom contribution, the Administration offered or traded favorable treatment either for you or for NVIDIA, including on matters vital to America's national security."
Read the transcript here:
— CNBC's Kevin Breuninger and Justin Papp contributed to this article.`,
    bodyJa: `Nvidia general counsel Tim Teter, in congressional testimony last week, contradicted CEO Jensen Huang's account of when Huang first learned the company blocked sales of its semiconductor chips to Megaspeed in October 2025.
"I didn't know until later, quite a bit later, in fact," Huang told the leaders of two House committees in his Dec. 1 testimony about the block on sales to Singapore-based Megaspeed, according to the transcript of his testimony released Monday.
But Teter, in his own testimony a day later, said he informed Huang "right away" after personally ordering the block on Megaspeed sales in October 2025 after the company denied Nvidia access to facilities in Malaysia for a compliance check.
"He didn't resist it at all," Teter testified.
"I told him that we should do it, and he accepted it," the general counsel said.
The differences between Teter's and Huang's testimony are likely to spur further questions for the CEO when he appears Thursday behind closed doors at the House Intelligence Committee.
Both Teter and Huang testified behind closed doors to the chairs and ranking Democrats on the House Foreign Affairs Committee and the Select Committee on China.
Huang and Teter testified in response to demands from Congress after the CEO resigned in November from the company after admitting to extramarital affairs, only for Nvidia's board to rehire him at the urging of President Donald Trump.
The president's involvement, questions over whether the Trump administration has been lax in enforcing export controls on advanced chips and the reported targeting of Huang by Chinese intelligence have raised concerns by Republican and Democratic lawmakers.
Megaspeed is under investigation for violating U.S. export laws by shipping advanced Nvidia chips to China. A then-top executive at Megaspeed, Alice Huang, had an affair with Jensen Huang, who is not related to her. U.S. intelligence has concluded that Alice Huang was an asset for Chinese intelligence. Huang and Teter were questioned about that relationship in their appearances last week.
"While we appreciated Tim Teter's candor in his answers, his explanations left us with more questions on how Jensen Huang was running his company," Foreign Affairs Chairman Brian Mast, R-Fla., and China committee Chairman John Moolenaar, R-Mich., said in a statement Monday accompanying the transcript release.
"It is clear there are real questions on whether NVIDIA maintained basic export control compliance systems and if Mr. Huang was having NVIDIA take improper actions on behalf of Megaspeed and Alice Huang," the chairmen said.
Jensen Huang told the House panels last week that he couldn't confirm exactly when Nvidia stopped selling chips to Megaspeed or why it put the company on its "no-sell" list, saying, "Nobody asked me."
"Eventually, we put them on a no-sell list," Huang said during the testimony. "I don't remember — I don't recall knowing what the reason was."
"By the time that they put Megaspeed on a no-sell, they were quite a small customer of ours," Huang said. "And nobody knew about my personal relationship with Alice. And so that wouldn't have played a role into whether they informed me or otherwise."
Teter, in his own testimony, pushed back on Huang's claim that the general counsel had "ultimate control" of Nvidia's export control compliance.
Teter called export control compliance a "team and companywide effort." But he acknowledged that the compliance department reported to the legal team, which he oversaw.
Huang had testified to the committees that Megaspeed had not diverted Nvidia chips to the best of his knowledge. Teter shared that assessment at the time Nvidia tried to check Megaspeed's compliance with purchase restrictions, but said the team hadn't physically verified every GPU and couldn't rule out small-scale or later diversion of the chips.
Teter also discussed the fact that Huang had taken his personal computer and phone to China. Teter said that when he visited China, he did not take his personal devices.
"When I went to China — the last time was six years ago, I think -- I brought a, you know, loaner and a different phone and things like that," Teter said. "I don't know what Jensen was thinking."
Teter told the House panel leaders last week that an investigation by the law firm Wachtell Lipton, commissioned by Nvidia's board before Huang resigned, was continuing even after his return as CEO.
Asked if he believed Huang was targeted by Alice Huang, Teter replied, "I don't know, and I hope that's what the Wachtell investigation will find out."
"I would assume that a part of that will be trying to find out whether she was working with any Chinese government agency," Teter said.
Asked how he felt after seeing the initial New York Times article detailing Huang's affair with Alice Huang, Teter said, "Not good."
"I had a communication with Jensen where he acknowledged it," Teter said.
Teter said Nvidia had blocked doing business with any company associated with Alice Huang on the heels of the scandal.
Asked whether, generally speaking, it would be an internal security issue for an employee to have an affair with a Chinese intelligence asset, Teter said, "Well, it's certainly not a good thing. "
"If someone had an affair with a Chinese intelligence asset and they had access to Nvidia information, you'd want that to stop right away," he added.
The newly released transcript shows Nvidia's board, before rehiring Huang, asked Teter whether he would resign if the CEO returned.
Teter told the board he would stay at the company. He also testified that Huang personally apologized to him.
Teter testified he was unaware that the White House reached out to Nvidia to solicit the contribution to Trump's ballroom project.
Huang testified last week that "someone from the White House" had reached out to ask for the donation. Nvidia ultimately donated $25 million to the ballroom, tying with a handful of others as top donors.
On Monday, Sen. Richard Blumenthal, D-Conn., sent Huang a letter seeking more records and information about Nvidia's contribution to the ballroom.
Blumenthal said "the sequence of events" surrounding the donation "bears every hallmark of a pay-to-play scheme."
Blumenthal, the ranking member of the Homeland Security Committee's Permanent Subcommittee on Investigations, said his panel found that Nvidia initially committed $5 million to the project in October 2025.
But a few weeks later, the company "decided to make a second, $20 million payment," Blumenthal wrote.
"Just five weeks after that second payment, the President announced that NVIDIA could sell its advanced H200 chips to China (with the federal government taking a 25 percent cut)," the senator noted.
"The American people deserve to know whether, in exchange for NVIDIA's Ballroom contribution, the Administration offered or traded favorable treatment either for you or for NVIDIA, including on matters vital to America's national security."
Read the transcript here:
— CNBC's Kevin Breuninger and Justin Papp contributed to this article.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/nvidia-tim-teter-congress-jensen-huang.html",
    publishedAt: "2026-12-08T00:00:31+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "uk-social-media-ban-for-under-16s-to-sta-f6be94b7",
    title: "UK social media ban for under-16s to start on 26 May",
    titleJa: "UK social media ban for under-16s to start on 26 May",
    summaryJa: "The government estimates around 200 services could meet its criteria for the ban, including YouTube, Facebook, Instagram, Snapchat and TikTok.",
    bodyOriginal: `UK social media ban for under-16s to start on 26 May
- Published
Children below the age of 16 in the UK will be barred from having social media accounts from Wednesday 26 May, the government has confirmed.
But ministers have still not spelled out which platforms must comply with it. Instead they say tech companies must themselves identify whether they fall into scope by the end of April.
The Department for Culture, Media and Sport (DCMS) says it expects YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Discord, Twitch, Pinterest and Threads to be included in the ban.
The government estimates around 200 services in total could meet its criteria and become unavailable to children.
Those criteria include whether platforms have more than one million monthly active users, have features such as infinite scroll, or the functionality to upload and share user-generated content.
If the services remove these features, they will no longer be caught up in the ban.
Gaming platforms, music and podcast streamers, news publishers and e-commerce sites are exempt, meaning services like Roblox, Spotify, BBC News and Vinted will not be included.
Messaging apps such as WhatsApp and Signal are also not in scope.
More details about a further tranche of rules, which is likely to include age gates for messaging on gaming platforms, and the introduction of overnight curfews on social media as a default for 16 and 17-year-olds, will be announced next year.
Many adult social media users are likely to have to verify their ages with individual platforms as well, unless they have already done so.
Tech companies will also have a legal duty to be vigilant of children attempting to get around the ban by using VPNs to disguise their location, the government said.
Prime Minister Andy Burnham said that tech companies "should not be allowed to shape children's lives without taking enough responsibility for their safety".
Plans for the ban were first announced in June, but key details about how it would work were left to be spelled out at a later date, which the government has now attempted to do.
However, some experts say there are still unanswered questions.
"Ultimately, the government needs to be clear about which harms it is trying to prevent," said Lauro Fava, an online safety lawyer from Pinsent Masons.
"Any new restrictions must be proportionate and avoid unnecessarily limiting young people's digital literacy, privacy and freedom of expression."
Dame Rachel de Souza, Children's Commissioner for England, said she welcomed the steps the government was taking, but wanted to see it go further.
"I believe any platform, game or app with these risky features should only be allowed to access under 18s if and when they can show they have mitigated the risks," she said.
Hannah Swirsky, head of policy at the Internet Watch Foundation (IWF), said while it was "clear" the government was "right to take bold and decisive action", stopping under-16s from social media was not enough to "stem the tide of abuse" it was seeing.
"The government should also be looking at strengthening the enforcement of the Online Safety Act to...swiftly introduce additional measures such as on-device nudity blocking for children's devices," she added.
How the ban will work
The ban will be overseen by the UK's online regulator Ofcom.
The penalties for non-compliance for companies providing social media services will be the same as those for the Online Safety Act - fines of up to £18m or 10% of global revenue and the ultimate power to block a site altogether in the UK.
Parents and children will not be penalised or get a criminal record if someone aged under 16 remains on social media.
Ofcom will receive £20m in additional funding next year to enforce the ban effectively.
Dame Melanie Dawes, Ofcom's chief executive, said it would set out "clear, practical guidance" this week designed "to leave social media companies in no doubt as to what's expected of them in introducing highly effective age checks".
"Our message to industry is clear: prepare now, meet the deadline, or face enforcement action from Ofcom," she said.
Andy Burrows, chief executive of the Molly Rose Foundation, said he was concerned the watchdog may not be up to the job.
The suicide prevention charity was set up in memory of 14-year-old Molly Russell, who took her own life in 2017 after viewing harmful content online.
Burrows said: "There are major questions about whether the ban can be enforced effectively, with nothing to address a failing regulator, weak enforcement powers, and platforms that feel they can pay lip service to the rules".
The BBC has approached Google, Meta, X, TikTok, Snap, Reddit, Discord, Pinterest and Twitch about their response to the latest details.
TikTok said it was examining the measures and would comply with what the government and MPs decided.
It will be up to the tech companies to implement "highly effective" age verification techniques.
In October Ofcom set out what it believes to be the four strongest contenders for identifying children aged 16 and 17 . They included face age estimation, banking checks, traditional ID matched with an uploaded picture, and digital ID.
Similar proposals around the world have faced challenges.
In October the European Commission ordered a 12-month pause on draft national social media bans for under 16s.
In Australia, Reddit and a rights group called the Digital Freedom Project have issued a High Court challenge to the government over its ban, which was the first in the world when it was introduced in December last year.
Many tech companies have called for age verification to happen at device level, or at the point at which a smartphone is set up.
Apple carried out age verification across UK users earlier this year with an operating system update. The government has previously said this would not absolve individual social platforms of having the responsibility as well.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published3 hours ago
- Published13 hours ago
- Published29 October`,
    bodyJa: `UK social media ban for under-16s to start on 26 May
- Published
Children below the age of 16 in the UK will be barred from having social media accounts from Wednesday 26 May, the government has confirmed.
But ministers have still not spelled out which platforms must comply with it. Instead they say tech companies must themselves identify whether they fall into scope by the end of April.
The Department for Culture, Media and Sport (DCMS) says it expects YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Discord, Twitch, Pinterest and Threads to be included in the ban.
The government estimates around 200 services in total could meet its criteria and become unavailable to children.
Those criteria include whether platforms have more than one million monthly active users, have features such as infinite scroll, or the functionality to upload and share user-generated content.
If the services remove these features, they will no longer be caught up in the ban.
Gaming platforms, music and podcast streamers, news publishers and e-commerce sites are exempt, meaning services like Roblox, Spotify, BBC News and Vinted will not be included.
Messaging apps such as WhatsApp and Signal are also not in scope.
More details about a further tranche of rules, which is likely to include age gates for messaging on gaming platforms, and the introduction of overnight curfews on social media as a default for 16 and 17-year-olds, will be announced next year.
Many adult social media users are likely to have to verify their ages with individual platforms as well, unless they have already done so.
Tech companies will also have a legal duty to be vigilant of children attempting to get around the ban by using VPNs to disguise their location, the government said.
Prime Minister Andy Burnham said that tech companies "should not be allowed to shape children's lives without taking enough responsibility for their safety".
Plans for the ban were first announced in June, but key details about how it would work were left to be spelled out at a later date, which the government has now attempted to do.
However, some experts say there are still unanswered questions.
"Ultimately, the government needs to be clear about which harms it is trying to prevent," said Lauro Fava, an online safety lawyer from Pinsent Masons.
"Any new restrictions must be proportionate and avoid unnecessarily limiting young people's digital literacy, privacy and freedom of expression."
Dame Rachel de Souza, Children's Commissioner for England, said she welcomed the steps the government was taking, but wanted to see it go further.
"I believe any platform, game or app with these risky features should only be allowed to access under 18s if and when they can show they have mitigated the risks," she said.
Hannah Swirsky, head of policy at the Internet Watch Foundation (IWF), said while it was "clear" the government was "right to take bold and decisive action", stopping under-16s from social media was not enough to "stem the tide of abuse" it was seeing.
"The government should also be looking at strengthening the enforcement of the Online Safety Act to...swiftly introduce additional measures such as on-device nudity blocking for children's devices," she added.
How the ban will work
The ban will be overseen by the UK's online regulator Ofcom.
The penalties for non-compliance for companies providing social media services will be the same as those for the Online Safety Act - fines of up to £18m or 10% of global revenue and the ultimate power to block a site altogether in the UK.
Parents and children will not be penalised or get a criminal record if someone aged under 16 remains on social media.
Ofcom will receive £20m in additional funding next year to enforce the ban effectively.
Dame Melanie Dawes, Ofcom's chief executive, said it would set out "clear, practical guidance" this week designed "to leave social media companies in no doubt as to what's expected of them in introducing highly effective age checks".
"Our message to industry is clear: prepare now, meet the deadline, or face enforcement action from Ofcom," she said.
Andy Burrows, chief executive of the Molly Rose Foundation, said he was concerned the watchdog may not be up to the job.
The suicide prevention charity was set up in memory of 14-year-old Molly Russell, who took her own life in 2017 after viewing harmful content online.
Burrows said: "There are major questions about whether the ban can be enforced effectively, with nothing to address a failing regulator, weak enforcement powers, and platforms that feel they can pay lip service to the rules".
The BBC has approached Google, Meta, X, TikTok, Snap, Reddit, Discord, Pinterest and Twitch about their response to the latest details.
TikTok said it was examining the measures and would comply with what the government and MPs decided.
It will be up to the tech companies to implement "highly effective" age verification techniques.
In October Ofcom set out what it believes to be the four strongest contenders for identifying children aged 16 and 17 . They included face age estimation, banking checks, traditional ID matched with an uploaded picture, and digital ID.
Similar proposals around the world have faced challenges.
In October the European Commission ordered a 12-month pause on draft national social media bans for under 16s.
In Australia, Reddit and a rights group called the Digital Freedom Project have issued a High Court challenge to the government over its ban, which was the first in the world when it was introduced in December last year.
Many tech companies have called for age verification to happen at device level, or at the point at which a smartphone is set up.
Apple carried out age verification across UK users earlier this year with an operating system update. The government has previously said this would not absolve individual social platforms of having the responsibility as well.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published3 hours ago
- Published13 hours ago
- Published29 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6ly59eq830po?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-07T22:30:03+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/e7ad/live/a86bf040-f28e-11f1-99b6-a35a62fa4264.jpg",
    readTime: 10,
  },
  {
    id: "bitcoin-is-bottoming-here-s-how-mike-kho-99ce70ae",
    title: "Bitcoin is bottoming. Here's how Mike Khouw is playing it",
    titleJa: "Bitcoin is bottoming. Here's how Mike Khouw is playing it",
    summaryJa: "In every major cycle since 2011, bitcoin has subjected investors to gut-wrenching, roughly 80% peak-to-trough drawdowns — plunging in 2011, in 2013–2015, in 2017–2018, and in 2021–2022.Each time, the headlines declared the asset dead, retail capitulated, and the eventual recovery minted a new wave of long-term winners.",
    bodyOriginal: `In every major cycle since 2011, bitcoin has subjected investors to gut-wrenching, roughly 80% peak-to-trough drawdowns — plunging in 2011, in 2013–2015, in 2017–2018, and in 2021–2022.
Each time, the headlines declared the asset dead, retail capitulated, and the eventual recovery minted a new wave of long-term winners.
After last year's steep pullback from highs, the market is once again gripped by acute anxiety that AI will crack the cryptocurrency's security. Are we at the exact moment of peak fear? Nobody can ring a bell at the precise bottom. However, looking at the historical symmetry of bitcoin's bear cycles, we are undeniably much closer to the floor than the ceiling.
The trade
That asymmetry creates an ideal setup for a bullish, income-generating options strategy: selling a cash-secured put on the iShares Bitcoin Trust (IBIT).
When panic grips the market, implied volatility spikes as traders scramble for downside protection option premiums spike. Rather than trying to catch a falling knife (draw a line in the sand…pick your aphorism) by getting long the underlying or sitting on the sidelines paralyzed by uncertainty, instead consider selling a cash-secured put that lets you monetize the fear while starting to take some long "delta" (long exposure to the underlying). For example, selling the IBIT February 27 puts trading around $3.50 per share allows you to collect $350 in premium per contract while setting aside the cash required to buy 100 shares at the strike price if assigned.
The trade offers a clean, two-pronged win condition:
- If IBIT stabilizes or rebounds: The put expires worthless on February 27, and you pocket the $3.50 premium outright as pure yield on your cash collateral—generating a high annualized return without ever taking directional spot exposure.
- If Bitcoin takes another leg lower: You are assigned 100 shares of IBIT at the strike price, but the $3.50 premium you collected lowers your effective cost basis by more than $4 below the current price. You acquire a long-term position at a steep discount, backed by four historical cycles of eventual recovery.
arren Buffett famously advised investors to "be fearful when others are greedy, and greedy when others are fearful." Ironically, he hated crypto, but Bitcoin investors would be wise to follow his advice. In options trading, being "greedy" during periods of extreme fear does not require reckless leverage; it means acting as the insurance provider when everyone else is overpaying for disaster protection. He (Warren) did exactly that by selling cash-covered puts on the S&P 500 during the GFC.
We may not know whether today marks the exact bottom or if a few more weeks of turbulence remain. By selling elevated implied volatility on IBIT, you don't need to. You get paid generously to wait—and if the market hands you shares at expiration, you step into the next cycle at a discount.
Disclosures: Tidal owns/holds all the securities mentioned in the article.
All opinions expressed by CNBC Pro contributors are solely their opinions and do not reflect the opinions of CNBC, or its parent company or affiliates, and may have been previously disseminated by them on television, radio, internet or another medium. This content is provided as part of our editorial output for informational purposes only and does not constitute financial, investment, tax or legal advice or a recommendation to buy any security or other financial asset. The content is general in nature and does not reflect any individual's unique personal circumstances. The above content might not be suitable for your particular circumstances. Before making any financial decisions, you should strongly consider seeking advice from your own financial or investment advisor.
THIS CONTENT IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND DOES NOT CONSTITUTE FINANCIAL, INVESTMENT, TAX OR LEGAL ADVICE OR A RECOMMENDATION TO BUY ANY SECURITY OR OTHER FINANCIAL ASSET. THE CONTENT IS GENERAL IN NATURE AND DOES NOT REFLECT ANY INDIVIDUAL'S UNIQUE PERSONAL CIRCUMSTANCES. THE ABOVE CONTENT MIGHT NOT BE SUITABLE FOR YOUR PARTICULAR CIRCUMSTANCES. BEFORE MAKING ANY FINANCIAL DECISIONS, YOU SHOULD STRONGLY CONSIDER SEEKING ADVICE FROM YOUR OWN FINANCIAL OR INVESTMENT ADVISOR.
Click here for the full disclaimer.`,
    bodyJa: `In every major cycle since 2011, bitcoin has subjected investors to gut-wrenching, roughly 80% peak-to-trough drawdowns — plunging in 2011, in 2013–2015, in 2017–2018, and in 2021–2022.
Each time, the headlines declared the asset dead, retail capitulated, and the eventual recovery minted a new wave of long-term winners.
After last year's steep pullback from highs, the market is once again gripped by acute anxiety that AI will crack the cryptocurrency's security. Are we at the exact moment of peak fear? Nobody can ring a bell at the precise bottom. However, looking at the historical symmetry of bitcoin's bear cycles, we are undeniably much closer to the floor than the ceiling.
The trade
That asymmetry creates an ideal setup for a bullish, income-generating options strategy: selling a cash-secured put on the iShares Bitcoin Trust (IBIT).
When panic grips the market, implied volatility spikes as traders scramble for downside protection option premiums spike. Rather than trying to catch a falling knife (draw a line in the sand…pick your aphorism) by getting long the underlying or sitting on the sidelines paralyzed by uncertainty, instead consider selling a cash-secured put that lets you monetize the fear while starting to take some long "delta" (long exposure to the underlying). For example, selling the IBIT February 27 puts trading around $3.50 per share allows you to collect $350 in premium per contract while setting aside the cash required to buy 100 shares at the strike price if assigned.
The trade offers a clean, two-pronged win condition:
- If IBIT stabilizes or rebounds: The put expires worthless on February 27, and you pocket the $3.50 premium outright as pure yield on your cash collateral—generating a high annualized return without ever taking directional spot exposure.
- If Bitcoin takes another leg lower: You are assigned 100 shares of IBIT at the strike price, but the $3.50 premium you collected lowers your effective cost basis by more than $4 below the current price. You acquire a long-term position at a steep discount, backed by four historical cycles of eventual recovery.
arren Buffett famously advised investors to "be fearful when others are greedy, and greedy when others are fearful." Ironically, he hated crypto, but Bitcoin investors would be wise to follow his advice. In options trading, being "greedy" during periods of extreme fear does not require reckless leverage; it means acting as the insurance provider when everyone else is overpaying for disaster protection. He (Warren) did exactly that by selling cash-covered puts on the S&P 500 during the GFC.
We may not know whether today marks the exact bottom or if a few more weeks of turbulence remain. By selling elevated implied volatility on IBIT, you don't need to. You get paid generously to wait—and if the market hands you shares at expiration, you step into the next cycle at a discount.
Disclosures: Tidal owns/holds all the securities mentioned in the article.
All opinions expressed by CNBC Pro contributors are solely their opinions and do not reflect the opinions of CNBC, or its parent company or affiliates, and may have been previously disseminated by them on television, radio, internet or another medium. This content is provided as part of our editorial output for informational purposes only and does not constitute financial, investment, tax or legal advice or a recommendation to buy any security or other financial asset. The content is general in nature and does not reflect any individual's unique personal circumstances. The above content might not be suitable for your particular circumstances. Before making any financial decisions, you should strongly consider seeking advice from your own financial or investment advisor.
THIS CONTENT IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND DOES NOT CONSTITUTE FINANCIAL, INVESTMENT, TAX OR LEGAL ADVICE OR A RECOMMENDATION TO BUY ANY SECURITY OR OTHER FINANCIAL ASSET. THE CONTENT IS GENERAL IN NATURE AND DOES NOT REFLECT ANY INDIVIDUAL'S UNIQUE PERSONAL CIRCUMSTANCES. THE ABOVE CONTENT MIGHT NOT BE SUITABLE FOR YOUR PARTICULAR CIRCUMSTANCES. BEFORE MAKING ANY FINANCIAL DECISIONS, YOU SHOULD STRONGLY CONSIDER SEEKING ADVICE FROM YOUR OWN FINANCIAL OR INVESTMENT ADVISOR.
Click here for the full disclaimer.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/bitcoin-is-bottoming-heres-how-mike-khouw-is-playing-it.html",
    publishedAt: "2026-12-07T22:19:46+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "nvidia-shares-fall-further-as-huang-s-af-a8f6a372",
    title: "Nvidia shares fall further as Huang's affair delays financial filing",
    titleJa: "Nvidia shares fall further as Huang's affair delays financial filing",
    summaryJa: "Nvidia said it found \"material weaknesses\" in its internal controls over financial reporting related to Huang's affair.",
    bodyOriginal: `Nvidia shares fall further as Huang's affair delays financial filing
- Published
Nvidia shares plunged after the chipmaker delayed its quarterly financial filing following the scandal surrounding chief executive Jensen Huang.
Nvidia shares fell Monday by nearly 6% after falling Friday by nearly 8% on expectations that the key filing with the Securities and Exchange Commission would be delayed.
In an SEC notice late on Friday, Nvidia said its quarterly 10-Q report could not be filed due to "material weaknesses" found in its internal controls over financial reporting.
The chipmaker said those weaknesses related to Huang's affair and other policy violations.
Nvidia said it was also re-evaluating "certain shipments of controlled products" in Taiwan for compliance with US regulations and laws.
Huang faced hours of bruising questions from congressional committees last week over his affair with a woman with alleged connections to Chinese intelligence, and what he knew about Nvidia chips being smuggled into China.
During his testimony, he confirmed his affair with Alice Huang, a former executive at Singaporean data centre firm Megaspeed, and an affair with a senior member of Nvidia's team.
Under questioning from the house committees on Tuesday, Huang said "it never crossed my mind" that Alice Huang (to whom he is not related) could be a Chinese spy.
The Nvidia chief executive will return to Capitol Hill on Thursday for a closed-door hearing with the House Intelligence Committee.
In its SEC notice, external, Nvidia said it had uncovered that the firm "did not design and maintain an effective control environment as senior management failed to set an appropriate tone at the top".
It also noted Huang's failure to report his affairs as required by the firm's code of conduct.
"These policies require individuals to self-report and disclose relationships that could give rise to the appearance of, or an actual, conflict of interest," Nvidia said.
The chipmaker said as a result of these issues, Nvidia had failed to design and maintain effective controls, including controls that ensure senior staff members disclose certain relationships "on a timely basis" to allow members of the Disclosure Committee to decide whether that relationship needed to be disclosed elsewhere.
Nvidia is also investigating a former executive vice president, Ajay K Puri, over a relationship with a former sales leader from Super Micro Computer.
The firm said it was re-evaluating its disclosures following Huang's recent testimony.
Nvidia shares have had a bumpy ride over the past five weeks.
The company's value took a hit when the Democrats swept to victory in the midterms in early November, with many candidates promising tougher regulation on AI data centres.
Then came the news of Huang's affairs, rocking the company's share price, which then plunged when it said he would resign.
Huang's surprise return, less than two weeks later, reversed some of the losses seen by shareholders, with the company regaining nearly $1 trillion in market value in one day.
However, that positive reaction did not last long, and Nvidia's share price has reversed most of its gains.
It is now only about $5 above the low of $125.53 at the close of trading on 20 November before Huang returned to the company.
Related topics
- Published2 days ago`,
    bodyJa: `Nvidia shares fall further as Huang's affair delays financial filing
- Published
Nvidia shares plunged after the chipmaker delayed its quarterly financial filing following the scandal surrounding chief executive Jensen Huang.
Nvidia shares fell Monday by nearly 6% after falling Friday by nearly 8% on expectations that the key filing with the Securities and Exchange Commission would be delayed.
In an SEC notice late on Friday, Nvidia said its quarterly 10-Q report could not be filed due to "material weaknesses" found in its internal controls over financial reporting.
The chipmaker said those weaknesses related to Huang's affair and other policy violations.
Nvidia said it was also re-evaluating "certain shipments of controlled products" in Taiwan for compliance with US regulations and laws.
Huang faced hours of bruising questions from congressional committees last week over his affair with a woman with alleged connections to Chinese intelligence, and what he knew about Nvidia chips being smuggled into China.
During his testimony, he confirmed his affair with Alice Huang, a former executive at Singaporean data centre firm Megaspeed, and an affair with a senior member of Nvidia's team.
Under questioning from the house committees on Tuesday, Huang said "it never crossed my mind" that Alice Huang (to whom he is not related) could be a Chinese spy.
The Nvidia chief executive will return to Capitol Hill on Thursday for a closed-door hearing with the House Intelligence Committee.
In its SEC notice, external, Nvidia said it had uncovered that the firm "did not design and maintain an effective control environment as senior management failed to set an appropriate tone at the top".
It also noted Huang's failure to report his affairs as required by the firm's code of conduct.
"These policies require individuals to self-report and disclose relationships that could give rise to the appearance of, or an actual, conflict of interest," Nvidia said.
The chipmaker said as a result of these issues, Nvidia had failed to design and maintain effective controls, including controls that ensure senior staff members disclose certain relationships "on a timely basis" to allow members of the Disclosure Committee to decide whether that relationship needed to be disclosed elsewhere.
Nvidia is also investigating a former executive vice president, Ajay K Puri, over a relationship with a former sales leader from Super Micro Computer.
The firm said it was re-evaluating its disclosures following Huang's recent testimony.
Nvidia shares have had a bumpy ride over the past five weeks.
The company's value took a hit when the Democrats swept to victory in the midterms in early November, with many candidates promising tougher regulation on AI data centres.
Then came the news of Huang's affairs, rocking the company's share price, which then plunged when it said he would resign.
Huang's surprise return, less than two weeks later, reversed some of the losses seen by shareholders, with the company regaining nearly $1 trillion in market value in one day.
However, that positive reaction did not last long, and Nvidia's share price has reversed most of its gains.
It is now only about $5 above the low of $125.53 at the close of trading on 20 November before Huang returned to the company.
Related topics
- Published2 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmvg2ljp9lrdo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-07T21:16:30+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/cc9e/live/fcdb04b0-f255-11f1-a7b6-7f8dac36caa4.jpg",
    readTime: 8,
  },
  {
    id: "the-fed-s-looming-interest-rate-increase-4326f6cf",
    title: "The Fed's looming interest rate increase is the easy part. What comes next will be harder",
    titleJa: "The Fed's looming interest rate increase is the easy part. What comes next will be harder",
    summaryJa: "Raising rates might be the easiest decision the Fed will have to make for a while.",
    bodyOriginal: `Raising interest rates this week might be the easiest decision the Federal Reserve will have to make for a while.
Markets have fully priced a quarter percentage-point rate increase when the rate-setting Federal Open Market Committee concludes its meeting Wednesday. That would boost its benchmark borrowing rate to a range between 4% and 4.25%.
With inflation still well above the central bank's 2% target, markets expect further hikes next year as well. But with the labor market flashing signs of weakening, those may be a harder sell.
"I don't think they need to," said David Kelly, chief global strategist at JPMorgan Asset Management. "They ought to be a little cautious about just how fast they're raising rates here, because this economy just doesn't need it."
In Kelly's view, there are "contradictions throughout the macro economy." They include both low job creation and low unemployment, elevated inflation readings but subdued expectations for the future, and a housing market "in the doldrums" even as much of the rest of the economy powers ahead.
Broadly speaking, the economy has posted powerful growth — a 4.3% annualized gain in gross domestic product in the third quarter and indications of more strength as 2026 comes to a close — while there are still wide disparities in wealth and scant wage gains.
'They are making a mistake'
"The GDP number is a little bit misleading because it's the immaculate expansion," Kelly said. "It's growth without jobs."
Kelly also questioned how much influence the Fed has over an economy increasingly powered by technology investment, with the impact of higher borrowing costs largely concentrated in housing.
"I think the monetary policy changes have some effect on financial markets," he said. "I don't think they've got much effect on the real economy anymore."
That's not much of a setup for tighter monetary policy, but the Fed is expected to hike this week and follow it up with another quarter-point bump in January, according to the CME Group's FedWatch gauge of futures pricing. Traders also are pricing in odds above 70% of one more increase before the end of 2027.
Those expectations come even though the November nonfarm payrolls report released Friday raised fresh questions about the stability of the jobs picture, a fairly sudden concern that seemed alleviated just a month or two ago when the labor market appeared on sound footing. A loss of 6,000 jobs in November coupled with downward revisions totaling 78,000 for September and October brought the three-month average for job gains down to 47,000.
"If the Fed does hike, they are making a mistake," said Torsten Slok, chief economist at Apollo Global Management. "The [Fed's] dual mandate is no longer unambiguously pointing a direction of rate hikes, but is actually pointing in a direction of at least taking a break and getting some more data before we understand whether the momentum, especially on the employment numbers, is about to slow down more seriously."
Conflicting views
The central bank, led by Chairman Kevin Warsh, is charged with stable inflation and full employment.
Though the headline payroll numbers have been weak, the unemployment rate actually edged down to 4% in November as the labor force saw a loss of 178,000 workers. Long-term unemployment hit its highest level in nearly five years. At the same time, a more encompassing unemployment measure fell to its lowest since January 2025 as the total of those holding part-time jobs for economic reasons plunged.
While inflation remains well above the Fed's goal — at 3.8% in October, according to the central bank's preferred gauge — Slok said there are signs that price pressures are easing. Specifically, he pointed to the fading impact of the energy price shock, potential for a slowdown in the data center build-out due to the Democratic landslide in the midterms, and lowered inflation expectations.
Moreover, he noted that the Fed's own research, from the St. Louis district, indicated that some 73% of the current core inflation wave is related to supply issues, something over which monetary policy has limited influence.
"All those things together combined basically point to a picture where next year inflation is going to be lower and growth is going to be lower," Slok said. "That's why monetary policy working with a lag of 12 months, that is not a good idea to raise interest rates today."
To be sure, many market participants, along with most Fed officials, see a strong case for higher rates, with the only question being how aggressive the moves should be.
Bank of America is sticking to its forecast of three hikes ahead, based on what it sees as a tight labor market despite the tame job growth.
"We assess the balance of risks as skewing in the direction of a stronger economy with stickier inflation and a Fed that will ultimately need to deliver more," Mark Cabana, the bank's head of U.S. rates strategy, said last week during a 2027 look-ahead for media members.
Using a rules-based approach incorporating unemployment, inflation and where the Fed believes the neutral rate is, Cabana said the fed funds rate could be closer to 5.2% than its current level around 3.89%.
"The Fed is offsides by no small quantity in our view," he said. "We think the market should be pricing in more risk that the Fed has to do more."`,
    bodyJa: `Raising interest rates this week might be the easiest decision the Federal Reserve will have to make for a while.
Markets have fully priced a quarter percentage-point rate increase when the rate-setting Federal Open Market Committee concludes its meeting Wednesday. That would boost its benchmark borrowing rate to a range between 4% and 4.25%.
With inflation still well above the central bank's 2% target, markets expect further hikes next year as well. But with the labor market flashing signs of weakening, those may be a harder sell.
"I don't think they need to," said David Kelly, chief global strategist at JPMorgan Asset Management. "They ought to be a little cautious about just how fast they're raising rates here, because this economy just doesn't need it."
In Kelly's view, there are "contradictions throughout the macro economy." They include both low job creation and low unemployment, elevated inflation readings but subdued expectations for the future, and a housing market "in the doldrums" even as much of the rest of the economy powers ahead.
Broadly speaking, the economy has posted powerful growth — a 4.3% annualized gain in gross domestic product in the third quarter and indications of more strength as 2026 comes to a close — while there are still wide disparities in wealth and scant wage gains.
'They are making a mistake'
"The GDP number is a little bit misleading because it's the immaculate expansion," Kelly said. "It's growth without jobs."
Kelly also questioned how much influence the Fed has over an economy increasingly powered by technology investment, with the impact of higher borrowing costs largely concentrated in housing.
"I think the monetary policy changes have some effect on financial markets," he said. "I don't think they've got much effect on the real economy anymore."
That's not much of a setup for tighter monetary policy, but the Fed is expected to hike this week and follow it up with another quarter-point bump in January, according to the CME Group's FedWatch gauge of futures pricing. Traders also are pricing in odds above 70% of one more increase before the end of 2027.
Those expectations come even though the November nonfarm payrolls report released Friday raised fresh questions about the stability of the jobs picture, a fairly sudden concern that seemed alleviated just a month or two ago when the labor market appeared on sound footing. A loss of 6,000 jobs in November coupled with downward revisions totaling 78,000 for September and October brought the three-month average for job gains down to 47,000.
"If the Fed does hike, they are making a mistake," said Torsten Slok, chief economist at Apollo Global Management. "The [Fed's] dual mandate is no longer unambiguously pointing a direction of rate hikes, but is actually pointing in a direction of at least taking a break and getting some more data before we understand whether the momentum, especially on the employment numbers, is about to slow down more seriously."
Conflicting views
The central bank, led by Chairman Kevin Warsh, is charged with stable inflation and full employment.
Though the headline payroll numbers have been weak, the unemployment rate actually edged down to 4% in November as the labor force saw a loss of 178,000 workers. Long-term unemployment hit its highest level in nearly five years. At the same time, a more encompassing unemployment measure fell to its lowest since January 2025 as the total of those holding part-time jobs for economic reasons plunged.
While inflation remains well above the Fed's goal — at 3.8% in October, according to the central bank's preferred gauge — Slok said there are signs that price pressures are easing. Specifically, he pointed to the fading impact of the energy price shock, potential for a slowdown in the data center build-out due to the Democratic landslide in the midterms, and lowered inflation expectations.
Moreover, he noted that the Fed's own research, from the St. Louis district, indicated that some 73% of the current core inflation wave is related to supply issues, something over which monetary policy has limited influence.
"All those things together combined basically point to a picture where next year inflation is going to be lower and growth is going to be lower," Slok said. "That's why monetary policy working with a lag of 12 months, that is not a good idea to raise interest rates today."
To be sure, many market participants, along with most Fed officials, see a strong case for higher rates, with the only question being how aggressive the moves should be.
Bank of America is sticking to its forecast of three hikes ahead, based on what it sees as a tight labor market despite the tame job growth.
"We assess the balance of risks as skewing in the direction of a stronger economy with stickier inflation and a Fed that will ultimately need to deliver more," Mark Cabana, the bank's head of U.S. rates strategy, said last week during a 2027 look-ahead for media members.
Using a rules-based approach incorporating unemployment, inflation and where the Fed believes the neutral rate is, Cabana said the fed funds rate could be closer to 5.2% than its current level around 3.89%.
"The Fed is offsides by no small quantity in our view," he said. "We think the market should be pricing in more risk that the Fed has to do more."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/fed-rate-hike-december-2026-outlook.html",
    publishedAt: "2026-12-07T20:42:19+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "bitcoin-volatility-surpasses-ftx-collaps-194113d9",
    title: "Bitcoin volatility surpasses FTX collapse turmoil",
    titleJa: "Bitcoin volatility surpasses FTX collapse turmoil",
    summaryJa: "Bitcoin volatility surpasses FTX collapse; here's where the biggest traders see it going next",
    bodyOriginal: `Bitcoin's back. The volatility, that is.
Thirty-day implied volatility in the world's biggest crypto asset surged to over 140 this weekend, even higher than during the fallout surrounding the collapse of Sam Bankman-Fried's FTX exchange in November 2022, according to the Volmex BVIV Index.
"The surge underscores the extraordinary uncertainty facing bitcoin and the border digital asset market as investors grapple with growing concerns about quantum computing's implications for blockchain security," Cole Kennelly, Founder & CEO of Volmex Labs, said in an email.
The iShares Bitcoin Trust ETF (IBIT) fell 1.5% Monday, stabilizing after a month-to-date decline of 20%. Implied volatility in the ETF touched 1.2 Friday, according to ThinkOrSwim data – higher than any stock in the S&P 500.
Trading around the IBIT fund included four of the top 20 biggest options legs in the entire market, according to SpotGamma data.
Those four big options contracts were all puts - likely two big traders with the same mindset: taking profit on existing shorts, and rolling them lower, i.e., staying short IBIT.
The first trader closed out $44 million of 65,000 33-strikes expiring year-end and let $16 million ride on the same number of 27–strikes with the same expiry. They spent $2.50 for each of the new contracts, meaning IBIT needs to fall another 10% to reach the $24.50 breakeven.
The other trader sold $40 million of 27-strikes expiring Jan. 15 while buying $38 million of the 25-strike for the same expiry. At $1.89 each, the new position needs a 15% drop in IBIT by expiry to pay off.
Options Action
Bitcoin volatility surpasses FTX collapse turmoil
Key Points
- Implied volatility on Bitcoin has surpassed its FTX high.
- iShares Bitcoin Trust ETF put volume included four of the top 20 biggest options legs.
- Many options traders appear to be taking profits.
YICHANG, CHINA - DECEMBER 5, 2026 - The price of Bitcoin plummeted displayed on a smartphone in Yichang City, Hubei Province, China on December 5, 2026. (Photo credit should read CFOTO/Future Publishing via Getty Images)
Cfoto | Future Publishing | Getty Images`,
    bodyJa: `Bitcoin's back. The volatility, that is.
Thirty-day implied volatility in the world's biggest crypto asset surged to over 140 this weekend, even higher than during the fallout surrounding the collapse of Sam Bankman-Fried's FTX exchange in November 2022, according to the Volmex BVIV Index.
"The surge underscores the extraordinary uncertainty facing bitcoin and the border digital asset market as investors grapple with growing concerns about quantum computing's implications for blockchain security," Cole Kennelly, Founder & CEO of Volmex Labs, said in an email.
The iShares Bitcoin Trust ETF (IBIT) fell 1.5% Monday, stabilizing after a month-to-date decline of 20%. Implied volatility in the ETF touched 1.2 Friday, according to ThinkOrSwim data – higher than any stock in the S&P 500.
Trading around the IBIT fund included four of the top 20 biggest options legs in the entire market, according to SpotGamma data.
Those four big options contracts were all puts - likely two big traders with the same mindset: taking profit on existing shorts, and rolling them lower, i.e., staying short IBIT.
The first trader closed out $44 million of 65,000 33-strikes expiring year-end and let $16 million ride on the same number of 27–strikes with the same expiry. They spent $2.50 for each of the new contracts, meaning IBIT needs to fall another 10% to reach the $24.50 breakeven.
The other trader sold $40 million of 27-strikes expiring Jan. 15 while buying $38 million of the 25-strike for the same expiry. At $1.89 each, the new position needs a 15% drop in IBIT by expiry to pay off.
Options Action
Bitcoin volatility surpasses FTX collapse turmoil
Key Points
- Implied volatility on Bitcoin has surpassed its FTX high.
- iShares Bitcoin Trust ETF put volume included four of the top 20 biggest options legs.
- Many options traders appear to be taking profits.
YICHANG, CHINA - DECEMBER 5, 2026 - The price of Bitcoin plummeted displayed on a smartphone in Yichang City, Hubei Province, China on December 5, 2026. (Photo credit should read CFOTO/Future Publishing via Getty Images)
Cfoto | Future Publishing | Getty Images`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/07/bitcoin-volatility-surpasses-ftx-collapse-turmoil.html",
    publishedAt: "2026-12-07T19:53:26+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 5,
  },
  {
    id: "elon-musk-s-tesla-and-spacex-call-off-ta-f48b9aa3",
    title: "Elon Musk's Tesla and SpaceX call off talks over mega-merger",
    titleJa: "Elon Musk's Tesla and SpaceX call off talks over mega-merger",
    summaryJa: "A combination of the two companies would have marked one of the largest mergers in history.",
    bodyOriginal: `Elon Musk's Tesla and SpaceX call off talks over mega-merger
- Published
Tesla and SpaceX, both led by Elon Musk, have ended merger talks after the two firms failed to agree on the terms for a deal.
Musk, who is also the biggest shareholder in both companies, said in October the two firms had set up special committees to explore a tie-up.
But on Monday, the companies announced that they "have been unable to reach agreement on the terms, including among other things, with respect to valuation".
A combination of electric carmaker Tesla and SpaceX would have marked one of the largest mergers in history with each worth more than $1 trillion.
Following the announcement, Tesla's share price dropped by 11.8%. SpaceX's share price opened higher but fell back.
Musk said a few weeks ago that he was not involved in discussions about a merger because he is a "conflicted party".
He said that even commenting on a possible combination was like "tap dancing through a minefield".
Neil Wilson, investor strategist at financial firm Saxo, said that while a deal "makes sense strategically on paper, it could be very complex and agreeing to a price was always going to be a challenge given the existing moonshot valuations".
As well as holding the chief executive title at SpaceX, Musk is also the chair and chief technology officer.
Gil Luria, managing director at US investment firm DA Davidson & Co, said: "The initiative for a combination came from SpaceX, which is controlled by Elon Musk, who no longer has a controlling stake in Tesla.
"That means the Tesla committee responsible for the negotiations was able to reject the combination in order to focus on its existing business."
SpaceX builds space rockets as well as Starlink internet satellites and provides a secured satellite network for governments, including the US, through its Starshield business.
Musk had said that merging the businesses would be beneficial given the work each does around chips, artificial intelligence (AI) and other technology projects.
The deal would combine Tesla's cars, robots and self-driving technology with SpaceX's rockets, data centres, satellites and telecommunications operations.
Dan Ives, partner and senior managing director at Yorkville Ives & Co, said Musk had made it clear he was keen on the merger, "so the question of whether talks return in another form will not go away".
"Musk's attention remains split across SpaceX and Tesla with no structural fix in sight, and the governance debate around both boards will continue."
- Published22 October
- Published21 October`,
    bodyJa: `Elon Musk's Tesla and SpaceX call off talks over mega-merger
- Published
Tesla and SpaceX, both led by Elon Musk, have ended merger talks after the two firms failed to agree on the terms for a deal.
Musk, who is also the biggest shareholder in both companies, said in October the two firms had set up special committees to explore a tie-up.
But on Monday, the companies announced that they "have been unable to reach agreement on the terms, including among other things, with respect to valuation".
A combination of electric carmaker Tesla and SpaceX would have marked one of the largest mergers in history with each worth more than $1 trillion.
Following the announcement, Tesla's share price dropped by 11.8%. SpaceX's share price opened higher but fell back.
Musk said a few weeks ago that he was not involved in discussions about a merger because he is a "conflicted party".
He said that even commenting on a possible combination was like "tap dancing through a minefield".
Neil Wilson, investor strategist at financial firm Saxo, said that while a deal "makes sense strategically on paper, it could be very complex and agreeing to a price was always going to be a challenge given the existing moonshot valuations".
As well as holding the chief executive title at SpaceX, Musk is also the chair and chief technology officer.
Gil Luria, managing director at US investment firm DA Davidson & Co, said: "The initiative for a combination came from SpaceX, which is controlled by Elon Musk, who no longer has a controlling stake in Tesla.
"That means the Tesla committee responsible for the negotiations was able to reject the combination in order to focus on its existing business."
SpaceX builds space rockets as well as Starlink internet satellites and provides a secured satellite network for governments, including the US, through its Starshield business.
Musk had said that merging the businesses would be beneficial given the work each does around chips, artificial intelligence (AI) and other technology projects.
The deal would combine Tesla's cars, robots and self-driving technology with SpaceX's rockets, data centres, satellites and telecommunications operations.
Dan Ives, partner and senior managing director at Yorkville Ives & Co, said Musk had made it clear he was keen on the merger, "so the question of whether talks return in another form will not go away".
"Musk's attention remains split across SpaceX and Tesla with no structural fix in sight, and the governance debate around both boards will continue."
- Published22 October
- Published21 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmq5v9qpz638o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-07T14:50:45+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/0ad9/live/b9373db0-f240-11f1-a094-5fdc692f3e33.jpg",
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

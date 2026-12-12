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
    id: "ryanair-and-jet2-hit-by-data-breach-on-5-1bbc58f4",
    title: "Ryanair and Jet2 hit by data breach on 575,000 passengers",
    titleJa: "Ryanair and Jet2 hit by data breach on 575,000 passengers",
    summaryJa: "Ryanair said the data breach was on about 500,000 passengers while Jet2 said 75,000 customers had their \"limited personal data\" impacted",
    bodyOriginal: `Ryanair and Jet2 hit by data breach on 575,000 passengers
- Published
Ryanair and Jet2 are among the latest companies to have been hit a cyber-security incident where customer data has been compromised.
Low-cost Irish airline Ryanair said on Friday that a data breach at third-party payment service Apexx had affected the personal information of about 500,000 passengers, but no payment information had been accessed, it said.
Jet2 said 75,000 customers had their "limited personal data" impacted, while 23 customers - who have all been contacted - had payment details accessed.
Apexx confirmed to the BBC it had identified a "security incident" that had affected Ryanair and Jet2 customers, but said it was "quickly contained".
UK sales platform Gumtree also reported a "cyber-security incident" on Friday affecting private customer information.
Premier Inn reported on Friday evening it was investigating a security incident involving "unauthorised access" to customers booking information, but no payment info was accessed - adding this was not related to the Apexx breach.
The breaches follow multiple similar problems, including several days of disruption at the Department for Work and Pensions last month, and a string of other events in the UK and worldwide since.
This week alone Woolworths in Australia and Australia Post experienced cyber-attacks affecting millions of customers.
Changi airport in Singapore said the personal data of about 1.7 million passengers had been stolen.
Hungarian low-cost airline Wizz Air has confirmed several customer accounts were affected in a security incident on Thursday.
Food manufacturer Nestle also confirmed on Thursday that hackers had accessed some of its data, including information about staff and customers.
In the UK there have been data breaches at the investment platform Hargreaves Lansdow and, builders merchant Travis Perkins. On Thursday some customers of Tesco's Whoosh service were told a third-party delivery partner had experienced a data breach affecting personal information but not payment details or passwords.
Retail giant Woolworths and Australia Post hit by suspected cyber-attacks
- Published3 days ago
Data of 1.7 million passengers stolen in Singapore Changi airport hack
- Published1 day ago
Builders merchant Travis Perkins hit by cyber-attack
- Published19 hours ago
In a statement to the BBC, Jet2 said the data breach at Apexx "involved limited personal data relating to approximately 75,000 of our customers".
"We can confirm that 23 customers had their payment details accessed, and we have contacted all of them," it added.
On Friday Ryanair said the incident had taken place within the third-party payment platform, Apexx, and it had put a halt to the processing of payments "pending a full resolution".
The compromised data includes names, contact details, and booking reference numbers but no payment details and had not affected Ryanair's IT systems, the airline said.
"We are notifying all affected customers and implementing measures to protect these bookings from unauthorised interference," the company said.
In its statement to the BBC, Apexx said it had "recently identified a security incident affecting part of our systems".
"We acted immediately to commence our incident response procedures and the incident was quickly contained. Our services continue to operate as normal," it said.
Gumtree said "some data was copied" including contact details and account passwords in a protected format, but no financial or payment information.
Gumtree said it advised customers to change their passwords "as a precaution".
Wizz Air, another one of Europe's biggest budget airlines, said an "unauthorised third party had accessed the email addresses" linked to wizzair.com customer accounts.
The airline said it "acted immediately to secure the affected system and stop the unauthorised access".
It has asked customers affected to change their account passwords and to be aware of "any unexpected emails, calls or text messages claiming to be from Wizz Air".
Raised risks
A growing reliance on digital technology means there are more opportunities for hackers to exploit, potentially made worse by failures to maintain security infrastructure. Many observers are also pointing to the rise of artificial intelligence (AI), which can increasingly help to identify weaknesses in organisations' systems.
However, an "ethical hacker" who grabbed headlines on Friday by showing he had gained copies of the passports of members of the UK royal family and other high profile individuals, said he had not needed to use AI to access the private documents.
The flood of recent incidents has illustrated how vulnerable many organisations are.
David Knott, the chief technology officer for the government until last year, told the BBC that even if passwords or payment details are not compromised, breaches can still increase risks for customers.
He said con-artists could use relatively trivial information, such as about your cycle rides, hobbies or family, to construct scams.
"Sadly we now live in a world where that information does matter," he said.
"There has been a really rapid rise in online scams, which impersonate people," he told the BBC's PM programme.
The personal details could be used to build a "very, very convincing" imposter, he said.
"You might get a phone call, which sounds like you, appears to have some personal details about you, that is made to a loved one, relative or a friend, telling them that you're in distress and you desperately need a payment."
"The more data an attacker has about you, the more convincing they can make that kind of attack," he said.
Additional reporting by Greg McKenzie, news correspondent.`,
    bodyJa: `Ryanair and Jet2 hit by data breach on 575,000 passengers
- Published
Ryanair and Jet2 are among the latest companies to have been hit a cyber-security incident where customer data has been compromised.
Low-cost Irish airline Ryanair said on Friday that a data breach at third-party payment service Apexx had affected the personal information of about 500,000 passengers, but no payment information had been accessed, it said.
Jet2 said 75,000 customers had their "limited personal data" impacted, while 23 customers - who have all been contacted - had payment details accessed.
Apexx confirmed to the BBC it had identified a "security incident" that had affected Ryanair and Jet2 customers, but said it was "quickly contained".
UK sales platform Gumtree also reported a "cyber-security incident" on Friday affecting private customer information.
Premier Inn reported on Friday evening it was investigating a security incident involving "unauthorised access" to customers booking information, but no payment info was accessed - adding this was not related to the Apexx breach.
The breaches follow multiple similar problems, including several days of disruption at the Department for Work and Pensions last month, and a string of other events in the UK and worldwide since.
This week alone Woolworths in Australia and Australia Post experienced cyber-attacks affecting millions of customers.
Changi airport in Singapore said the personal data of about 1.7 million passengers had been stolen.
Hungarian low-cost airline Wizz Air has confirmed several customer accounts were affected in a security incident on Thursday.
Food manufacturer Nestle also confirmed on Thursday that hackers had accessed some of its data, including information about staff and customers.
In the UK there have been data breaches at the investment platform Hargreaves Lansdow and, builders merchant Travis Perkins. On Thursday some customers of Tesco's Whoosh service were told a third-party delivery partner had experienced a data breach affecting personal information but not payment details or passwords.
Retail giant Woolworths and Australia Post hit by suspected cyber-attacks
- Published3 days ago
Data of 1.7 million passengers stolen in Singapore Changi airport hack
- Published1 day ago
Builders merchant Travis Perkins hit by cyber-attack
- Published19 hours ago
In a statement to the BBC, Jet2 said the data breach at Apexx "involved limited personal data relating to approximately 75,000 of our customers".
"We can confirm that 23 customers had their payment details accessed, and we have contacted all of them," it added.
On Friday Ryanair said the incident had taken place within the third-party payment platform, Apexx, and it had put a halt to the processing of payments "pending a full resolution".
The compromised data includes names, contact details, and booking reference numbers but no payment details and had not affected Ryanair's IT systems, the airline said.
"We are notifying all affected customers and implementing measures to protect these bookings from unauthorised interference," the company said.
In its statement to the BBC, Apexx said it had "recently identified a security incident affecting part of our systems".
"We acted immediately to commence our incident response procedures and the incident was quickly contained. Our services continue to operate as normal," it said.
Gumtree said "some data was copied" including contact details and account passwords in a protected format, but no financial or payment information.
Gumtree said it advised customers to change their passwords "as a precaution".
Wizz Air, another one of Europe's biggest budget airlines, said an "unauthorised third party had accessed the email addresses" linked to wizzair.com customer accounts.
The airline said it "acted immediately to secure the affected system and stop the unauthorised access".
It has asked customers affected to change their account passwords and to be aware of "any unexpected emails, calls or text messages claiming to be from Wizz Air".
Raised risks
A growing reliance on digital technology means there are more opportunities for hackers to exploit, potentially made worse by failures to maintain security infrastructure. Many observers are also pointing to the rise of artificial intelligence (AI), which can increasingly help to identify weaknesses in organisations' systems.
However, an "ethical hacker" who grabbed headlines on Friday by showing he had gained copies of the passports of members of the UK royal family and other high profile individuals, said he had not needed to use AI to access the private documents.
The flood of recent incidents has illustrated how vulnerable many organisations are.
David Knott, the chief technology officer for the government until last year, told the BBC that even if passwords or payment details are not compromised, breaches can still increase risks for customers.
He said con-artists could use relatively trivial information, such as about your cycle rides, hobbies or family, to construct scams.
"Sadly we now live in a world where that information does matter," he said.
"There has been a really rapid rise in online scams, which impersonate people," he told the BBC's PM programme.
The personal details could be used to build a "very, very convincing" imposter, he said.
"You might get a phone call, which sounds like you, appears to have some personal details about you, that is made to a loved one, relative or a friend, telling them that you're in distress and you desperately need a payment."
"The more data an attacker has about you, the more convincing they can make that kind of attack," he said.
Additional reporting by Greg McKenzie, news correspondent.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwgkl47djn35o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-12T07:37:42+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/3f13/live/83464970-8414-11f1-b3ec-1d7f0502d196.png",
    readTime: 10,
  },
  {
    id: "europe-is-betting-on-homegrown-energy-st-c8e18410",
    title: "Europe is betting on homegrown energy startups to power its AI ambitions",
    titleJa: "Europe is betting on homegrown energy startups to power its AI ambitions",
    summaryJa: "European startups are raising capital for batteries, storage and synthetic fuels as AI power demand and clean-tech supply risks grow.",
    bodyOriginal: `European investors are pouring money into new battery, fuel and storage companies, betting they can reduce the continent's reliance on Asian supply chains — and help meet soaring demand for power from artificial intelligence.
Total equity funding for European startups making energy storage hardware has reached 2.14 billion euros ($2.31 billion), nearly half of it in the last three years, according to Avnet Silica, the European arm of U.S. electronics distributor Avnet.
Asia's grip on clean tech
The push comes as Asia dominates the manufacture of key clean energy technologies. China produces more than 90% of the world's polysilicon — a key raw material for solar panels — as well as wafers and photovoltaic cells.
Every advance in AI is now an energy question and Europe can't afford to leave the answer to someone else.Ian HogarthAI Safety Institute
It also accounts for more than 80% of global lithium-ion battery production capacity, while Japan and South Korea retain strengths in battery technology — South Korea particularly in high-performance battery cells.
That leaves Europe vulnerable. The region faces some of the world's highest energy costs, relies heavily on imports and struggles to use the renewable power it does generate. Because of grid bottlenecks, the U.K. has spent £2 billion ($2.6 billion) so far this year switching off wind farms and firing up gas plants in their place, according to energy supplier Octopus Energy.
Venture capital's energy bet
One investor backing the clean energy tech sector is London-based early-stage venture capital firm Plural, whose partners include Taavet Hinrikus, co-founder of fintech company Wise, and Ian Hogarth, chair of the U.K. government's AI Security Institute.
In November, Plural raised 1 billion euros for a fund backing frontier technology, with energy startups in four areas — storage, batteries, fuels and fusion — earmarked for investment.
"Every advance in AI is now an energy question and Europe can't afford to leave the answer to someone else," Hogarth told CNBC.
Data centers and AI model training need vast amounts of power, he said, and energy is quickly becoming the main limit on how fast the technology can scale. That has turned technologies once seen as 20 years away, such as fusion, geothermal and long-duration storage, into "an urgent commercial need."
"War and AI have taught Europe the same lesson: a continent that buys its energy from elsewhere is exposed," he added.
Among the startups Plural has backed are Molyon, a spinout from England's University of Cambridge developing next-generation lithium-sulfur batteries that it says could double the performance of standard lithium-ion batteries, and London-based Rivan Industries, which is developing synthetic natural gas to replace imported fossil fuels.
Iron-air batteries
Plural has also backed Dutch company Ore Energy, which develops iron-air batteries that can store renewable energy for up to 100 hours without relying on lithium or cobalt. It has signed an agreement with local energy supplier Budget Thuis to build 1 gigawatt-hour of storage, with a first 400-megawatt-hour phase due to be completed in 2028.
Our iron-air batteries can absorb wind that would otherwise be curtailed and release it days later, when the grid has room and demand needs it.Aytac YilmazOre Energy
"Our iron-air batteries can absorb wind that would otherwise be curtailed and release it days later, when the grid has room and demand needs it," Ore Energy co-founder and CEO Aytac Yilmaz told CNBC. "That means less wasted wind, less reliance on gas and downward pressure on bills."
Yilmaz said the technology could eventually help Asian economies such as India, Indonesia and Vietnam move from coal to renewables.
"If we get these critical technologies right, we're not just unlocking sovereignty for the region but creating an important export technology too," Plural's Hogarth said.`,
    bodyJa: `European investors are pouring money into new battery, fuel and storage companies, betting they can reduce the continent's reliance on Asian supply chains — and help meet soaring demand for power from artificial intelligence.
Total equity funding for European startups making energy storage hardware has reached 2.14 billion euros ($2.31 billion), nearly half of it in the last three years, according to Avnet Silica, the European arm of U.S. electronics distributor Avnet.
Asia's grip on clean tech
The push comes as Asia dominates the manufacture of key clean energy technologies. China produces more than 90% of the world's polysilicon — a key raw material for solar panels — as well as wafers and photovoltaic cells.
Every advance in AI is now an energy question and Europe can't afford to leave the answer to someone else.Ian HogarthAI Safety Institute
It also accounts for more than 80% of global lithium-ion battery production capacity, while Japan and South Korea retain strengths in battery technology — South Korea particularly in high-performance battery cells.
That leaves Europe vulnerable. The region faces some of the world's highest energy costs, relies heavily on imports and struggles to use the renewable power it does generate. Because of grid bottlenecks, the U.K. has spent £2 billion ($2.6 billion) so far this year switching off wind farms and firing up gas plants in their place, according to energy supplier Octopus Energy.
Venture capital's energy bet
One investor backing the clean energy tech sector is London-based early-stage venture capital firm Plural, whose partners include Taavet Hinrikus, co-founder of fintech company Wise, and Ian Hogarth, chair of the U.K. government's AI Security Institute.
In November, Plural raised 1 billion euros for a fund backing frontier technology, with energy startups in four areas — storage, batteries, fuels and fusion — earmarked for investment.
"Every advance in AI is now an energy question and Europe can't afford to leave the answer to someone else," Hogarth told CNBC.
Data centers and AI model training need vast amounts of power, he said, and energy is quickly becoming the main limit on how fast the technology can scale. That has turned technologies once seen as 20 years away, such as fusion, geothermal and long-duration storage, into "an urgent commercial need."
"War and AI have taught Europe the same lesson: a continent that buys its energy from elsewhere is exposed," he added.
Among the startups Plural has backed are Molyon, a spinout from England's University of Cambridge developing next-generation lithium-sulfur batteries that it says could double the performance of standard lithium-ion batteries, and London-based Rivan Industries, which is developing synthetic natural gas to replace imported fossil fuels.
Iron-air batteries
Plural has also backed Dutch company Ore Energy, which develops iron-air batteries that can store renewable energy for up to 100 hours without relying on lithium or cobalt. It has signed an agreement with local energy supplier Budget Thuis to build 1 gigawatt-hour of storage, with a first 400-megawatt-hour phase due to be completed in 2028.
Our iron-air batteries can absorb wind that would otherwise be curtailed and release it days later, when the grid has room and demand needs it.Aytac YilmazOre Energy
"Our iron-air batteries can absorb wind that would otherwise be curtailed and release it days later, when the grid has room and demand needs it," Ore Energy co-founder and CEO Aytac Yilmaz told CNBC. "That means less wasted wind, less reliance on gas and downward pressure on bills."
Yilmaz said the technology could eventually help Asian economies such as India, Indonesia and Vietnam move from coal to renewables.
"If we get these critical technologies right, we're not just unlocking sovereignty for the region but creating an important export technology too," Plural's Hogarth said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/12/-europe-energy-startups-ai-power-demand.html",
    publishedAt: "2026-12-12T06:00:01+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "senate-passes-funding-bill-averting-gove-5b5a3e94",
    title: "Senate passes funding bill, averting government shutdown with hours to spare",
    titleJa: "Senate passes funding bill, averting government shutdown with hours to spare",
    summaryJa: "The government funding bill will extend funding at current levels through March 2027.",
    bodyOriginal: `The Senate late Friday passed a government funding bill, sending the legislation to President Donald Trump's desk and averting a shutdown with just a week to go in the 119th Congress.
The 82-14 vote Friday night came after the measure stalled for hours as Sen. Rick Scott, R-Fla., pushed to secure consideration of a bill that would make daylight saving time permanent. Scott eventually withdrew his hold, allowing the bill, which will extend most funding at current levels through March 19, to advance with just a few hours to go before the 11:59 p.m. ET deadline.
Had the measure not cleared the Senate, the government would have shut down at least temporarily.
A spokesperson for Scott said in a statement just after 5 p.m. ET that the senator had spoken to President Donald Trump and Senate Majority Leader John Thune, R-S.D.
"He has agreed to lift his hold on the CR, but told the president and leader that he will not stop fighting and expects a vote on his bill before the end of the year. He will use all the tools available to him to get that done," the spokesperson said.
Scott's move came after the Senate cleared a procedural hurdle earlier Friday on the government funding measure. To take a final vote on the bill before the funding deadline, the Senate needed unanimous agreement to cut short debate, which Scott would not grant for several hours.
Trump weighed in himself in a TruthSocial post Friday afternoon, making the case for Scott's bill but saying the effort shouldn't hold up funding the government.
"[A]s much as I would like to see this Bill follow its overwhelming Congressional approval, we don't want to do anything to stop the Senate from taking its focus off of keeping the Government open," Trump posted.
Scott's push was likely the last major obstacle to the Senate passing the funding bill and sending it to Trump's desk.
Democrats, meanwhile, are calling for an amendment to the funding bill, known as a continuing resolution, that would end funding for offensive military operations in Iran. An effort led by Sen. Tammy Duckworth, D-Ill., to force a vote on the amendment was blocked by Republicans, though the issue didn't derail the funding package.
Senate Minority Leader Chuck Schumer, D-N.Y., said Democrats would take up Duckworth's measure when they take control of Congress come January.
"If Republicans refuse to allow us to take this vote, our new majority will move quickly after Jan. 3 and use every tool at our disposal to stop Trump's blunder in Iran," Schumer said.
Passing the funding measure ended a standoff between House and Senate Republicans over whether to include additional legislative priorities in the package.
The legislation passed on Friday does not include an extension of defense authorization, a farm bill or measures to strengthen export controls, all of which Senate leaders wanted to add on. The export control enhancements have gained particular attention amid congressional scrutiny of Nvidia and its CEO Jensen Huang.
Thune had advocated a "megabill" approach that would have kept funding mostly constant at current levels through March 19 but would have also included a reauthorization of the National Defense Authorization Act and a newly negotiated farm bill. The Senate proposal would have also included full-year appropriations for the legislative branch and military construction and veterans affairs.
But the larger Senate bill failed to clear a procedural hurdle on Wednesday, prompting Thune to pivot to the narrower House version, which advanced later Wednesday. The House bill also includes the two annual appropriations bills, but does not include the NDAA or farm bill.
"The Senate is running out of time for this year, which was the reason we were looking to consider multiple bills together, all of which had support on both sides of the political aisle here in the Senate. But I remain committed to doing as much as we can in the time that we have left," Thune said from the Senate floor on Friday.
Proponents of continuing the defense authorization, for which key authorities expire Dec. 31, and of a new farm bill have argued Congress could continue to work on those additional priorities in the remaining week they are in Washington before the end of the 119th Congress.
"We need to get this CR over the line as soon as possible to prevent a shutdown. But the Senate cannot, and should not, call it a day once that happens," Sen. Patty Murray, D-Wash, the top Democrat on the Senate Appropriations Committee, said on the Senate floor Thursday.
— Karen James Sloan contributed to this report.`,
    bodyJa: `The Senate late Friday passed a government funding bill, sending the legislation to President Donald Trump's desk and averting a shutdown with just a week to go in the 119th Congress.
The 82-14 vote Friday night came after the measure stalled for hours as Sen. Rick Scott, R-Fla., pushed to secure consideration of a bill that would make daylight saving time permanent. Scott eventually withdrew his hold, allowing the bill, which will extend most funding at current levels through March 19, to advance with just a few hours to go before the 11:59 p.m. ET deadline.
Had the measure not cleared the Senate, the government would have shut down at least temporarily.
A spokesperson for Scott said in a statement just after 5 p.m. ET that the senator had spoken to President Donald Trump and Senate Majority Leader John Thune, R-S.D.
"He has agreed to lift his hold on the CR, but told the president and leader that he will not stop fighting and expects a vote on his bill before the end of the year. He will use all the tools available to him to get that done," the spokesperson said.
Scott's move came after the Senate cleared a procedural hurdle earlier Friday on the government funding measure. To take a final vote on the bill before the funding deadline, the Senate needed unanimous agreement to cut short debate, which Scott would not grant for several hours.
Trump weighed in himself in a TruthSocial post Friday afternoon, making the case for Scott's bill but saying the effort shouldn't hold up funding the government.
"[A]s much as I would like to see this Bill follow its overwhelming Congressional approval, we don't want to do anything to stop the Senate from taking its focus off of keeping the Government open," Trump posted.
Scott's push was likely the last major obstacle to the Senate passing the funding bill and sending it to Trump's desk.
Democrats, meanwhile, are calling for an amendment to the funding bill, known as a continuing resolution, that would end funding for offensive military operations in Iran. An effort led by Sen. Tammy Duckworth, D-Ill., to force a vote on the amendment was blocked by Republicans, though the issue didn't derail the funding package.
Senate Minority Leader Chuck Schumer, D-N.Y., said Democrats would take up Duckworth's measure when they take control of Congress come January.
"If Republicans refuse to allow us to take this vote, our new majority will move quickly after Jan. 3 and use every tool at our disposal to stop Trump's blunder in Iran," Schumer said.
Passing the funding measure ended a standoff between House and Senate Republicans over whether to include additional legislative priorities in the package.
The legislation passed on Friday does not include an extension of defense authorization, a farm bill or measures to strengthen export controls, all of which Senate leaders wanted to add on. The export control enhancements have gained particular attention amid congressional scrutiny of Nvidia and its CEO Jensen Huang.
Thune had advocated a "megabill" approach that would have kept funding mostly constant at current levels through March 19 but would have also included a reauthorization of the National Defense Authorization Act and a newly negotiated farm bill. The Senate proposal would have also included full-year appropriations for the legislative branch and military construction and veterans affairs.
But the larger Senate bill failed to clear a procedural hurdle on Wednesday, prompting Thune to pivot to the narrower House version, which advanced later Wednesday. The House bill also includes the two annual appropriations bills, but does not include the NDAA or farm bill.
"The Senate is running out of time for this year, which was the reason we were looking to consider multiple bills together, all of which had support on both sides of the political aisle here in the Senate. But I remain committed to doing as much as we can in the time that we have left," Thune said from the Senate floor on Friday.
Proponents of continuing the defense authorization, for which key authorities expire Dec. 31, and of a new farm bill have argued Congress could continue to work on those additional priorities in the remaining week they are in Washington before the end of the 119th Congress.
"We need to get this CR over the line as soon as possible to prevent a shutdown. But the Senate cannot, and should not, call it a day once that happens," Sen. Patty Murray, D-Wash, the top Democrat on the Senate Appropriations Committee, said on the Senate floor Thursday.
— Karen James Sloan contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/11/government-shutdown-senate.html",
    publishedAt: "2026-12-12T02:05:02+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "trump-s-role-in-huang-return-draws-incre-d16867d9",
    title: "Trump’s role in Huang return draws increased scrutiny as Nvidia crisis deepens",
    titleJa: "Trump’s role in Huang return draws increased scrutiny as Nvidia crisis deepens",
    summaryJa: "Nvidia’s delayed quarterly filing has renewed scrutiny of President Donald Trump’s role in Jensen Huang’s return as CEO.",
    bodyOriginal: `It's been 18 days since President Donald Trump took credit for Jensen Huang's reinstatement as Nvidia's CEO, telling CNBC on Nov. 23, that, "I've been speaking to the board directly and indirectly, and I felt very strongly about it."
That narrative now faces intensifying scrutiny in Washington, D.C., and consternation on Wall Street, with Nvidia's stock trading near its lowest for the year and down 47% from its high in October.
At the end of another bruising week for the chipmaker that included its delayed quarterly report and Huang's closed-door questioning by the House Intelligence Committee, Rep. Maxine Waters, D-Calif., became the latest lawmaker to demand further investigations into the company, its CEO and the White House.
Waters, the leading Democrat on the House Financial Services Committee, sent a letter on Friday to the Securities and Exchange Commission focusing on Trump's role in Huang's reinstatement and whether the company properly disclosed how it happened.
"To brush this matter under the rug without a full investigation will undermine the rule of law and place a select few of the wealthy and the well-connected above it," Waters wrote in the letter, which was viewed by CNBC.
The gains from Huang's triumphant return have evaporated almost entirely as the company's crisis deepens. The stock slid 8% for the week to close at $127.53, just $2 above where it traded before Huang's surprise rehiring was announced.
Trump said, when asked by CNBC's Eamon Javers if he called into the board meeting about Huang's reinstatement, "Basically, I was represented at the board."
'Senior White House staff'
Since that time, there have been differing accounts of what actually took place.
In a closed-door hearing last week, Huang said Vice President JD Vance was involved in the CEO's reinstatement. Huang said Vance reached out to him to say that the administration was supportive of him coming back as CEO and would make assurances to the board that Huang's return "does not pose a national security risk," and that Huang's contact had not been "unlawful."
Nvidia's delayed quarterly filing that came out on Wednesday indicated that "senior White House staff" reached out to the company's board to assure them that there were no national security concerns with Huang's return. There was no mention of Trump or Vance in the filing, which said that assurances were not made to the board directly but "through outside legal counsel."
"The Board of Directors received, through outside legal counsel, assurances from senior White House staff, that the USG had no evidence that Mr. Huang had violated any laws and that the USG would not have any national security concerns if Mr. Huang was reinstated to his prior positions with NVIDIA," the filing said.
Former Securities and Exchange Commission Chair Gary Gensler told CNBC's Javers on Thursday that, "It seems that there's a gap between what the president has been saying and what the company put in this disclosure document."
Nvidia declined to answer questions about the White House's involvement, the company's outside legal counsel or whether assurances were conveyed in writing. A representative for Vance didn't respond to a request for comment. The White House didn't respond to a request for comment.
Vance said last month that he was told Huang was not under investigation by the Department of Justice. But Nvidia said in its 10-Q filing on Wednesday that it was being investigated by the DOJ, including for actions made by Huang. Investigations are also underway at the SEC, Department of Commerce and by various states, the filing said.
Gensler told CNBC that verbal assurances by government officials aren't uncommon. What's more important for investors, he said, is the nature of the assurances. Gensler added that at this point Nvidia would be well advised to make public anything material surrounding those discussions.
'Somewhat conflicting' details
Exactly how Trump intervened will only draw more attention as Democrats take control of the House and Senate in January — especially with issues related to conflicts of interest. Trump's investments in Nvidia and other companies would have gained as much as $38.5 million on the day Huang was reinstated.
Democratic senators, including incoming Majority Leader Chuck Schumer of New York, Elizabeth Warren of Massachusetts and Ruben Gallego of Arizona, previously called for investigations into White House involvement with Huang's return.
Waters wrote in her letter on Friday that Nvidia's quarterly report this week offered "somewhat conflicting" details with the public account of Huang's reinstatement. It alleges that Trump's actions were meant to boost AI stocks.
"The question is whether any Nvidia director, officer, or agent told the President, the Vice President, or any other federal official of the board's decision before the company announced it, whether any recipient agreed to keep it confidential, and whether Nvidia complied" with regulations, Waters wrote.
She asked the SEC to confirm that it has initiated an investigation into Huang's reinstatement and inquired about communication between the president or other senior staffers and the SEC about Nvidia dating back to the beginning of November.
WATCH: The AI revolution continues`,
    bodyJa: `It's been 18 days since President Donald Trump took credit for Jensen Huang's reinstatement as Nvidia's CEO, telling CNBC on Nov. 23, that, "I've been speaking to the board directly and indirectly, and I felt very strongly about it."
That narrative now faces intensifying scrutiny in Washington, D.C., and consternation on Wall Street, with Nvidia's stock trading near its lowest for the year and down 47% from its high in October.
At the end of another bruising week for the chipmaker that included its delayed quarterly report and Huang's closed-door questioning by the House Intelligence Committee, Rep. Maxine Waters, D-Calif., became the latest lawmaker to demand further investigations into the company, its CEO and the White House.
Waters, the leading Democrat on the House Financial Services Committee, sent a letter on Friday to the Securities and Exchange Commission focusing on Trump's role in Huang's reinstatement and whether the company properly disclosed how it happened.
"To brush this matter under the rug without a full investigation will undermine the rule of law and place a select few of the wealthy and the well-connected above it," Waters wrote in the letter, which was viewed by CNBC.
The gains from Huang's triumphant return have evaporated almost entirely as the company's crisis deepens. The stock slid 8% for the week to close at $127.53, just $2 above where it traded before Huang's surprise rehiring was announced.
Trump said, when asked by CNBC's Eamon Javers if he called into the board meeting about Huang's reinstatement, "Basically, I was represented at the board."
'Senior White House staff'
Since that time, there have been differing accounts of what actually took place.
In a closed-door hearing last week, Huang said Vice President JD Vance was involved in the CEO's reinstatement. Huang said Vance reached out to him to say that the administration was supportive of him coming back as CEO and would make assurances to the board that Huang's return "does not pose a national security risk," and that Huang's contact had not been "unlawful."
Nvidia's delayed quarterly filing that came out on Wednesday indicated that "senior White House staff" reached out to the company's board to assure them that there were no national security concerns with Huang's return. There was no mention of Trump or Vance in the filing, which said that assurances were not made to the board directly but "through outside legal counsel."
"The Board of Directors received, through outside legal counsel, assurances from senior White House staff, that the USG had no evidence that Mr. Huang had violated any laws and that the USG would not have any national security concerns if Mr. Huang was reinstated to his prior positions with NVIDIA," the filing said.
Former Securities and Exchange Commission Chair Gary Gensler told CNBC's Javers on Thursday that, "It seems that there's a gap between what the president has been saying and what the company put in this disclosure document."
Nvidia declined to answer questions about the White House's involvement, the company's outside legal counsel or whether assurances were conveyed in writing. A representative for Vance didn't respond to a request for comment. The White House didn't respond to a request for comment.
Vance said last month that he was told Huang was not under investigation by the Department of Justice. But Nvidia said in its 10-Q filing on Wednesday that it was being investigated by the DOJ, including for actions made by Huang. Investigations are also underway at the SEC, Department of Commerce and by various states, the filing said.
Gensler told CNBC that verbal assurances by government officials aren't uncommon. What's more important for investors, he said, is the nature of the assurances. Gensler added that at this point Nvidia would be well advised to make public anything material surrounding those discussions.
'Somewhat conflicting' details
Exactly how Trump intervened will only draw more attention as Democrats take control of the House and Senate in January — especially with issues related to conflicts of interest. Trump's investments in Nvidia and other companies would have gained as much as $38.5 million on the day Huang was reinstated.
Democratic senators, including incoming Majority Leader Chuck Schumer of New York, Elizabeth Warren of Massachusetts and Ruben Gallego of Arizona, previously called for investigations into White House involvement with Huang's return.
Waters wrote in her letter on Friday that Nvidia's quarterly report this week offered "somewhat conflicting" details with the public account of Huang's reinstatement. It alleges that Trump's actions were meant to boost AI stocks.
"The question is whether any Nvidia director, officer, or agent told the President, the Vice President, or any other federal official of the board's decision before the company announced it, whether any recipient agreed to keep it confidential, and whether Nvidia complied" with regulations, Waters wrote.
She asked the SEC to confirm that it has initiated an investigation into Huang's reinstatement and inquired about communication between the president or other senior staffers and the SEC about Nvidia dating back to the beginning of November.
WATCH: The AI revolution continues`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/11/nvidia-10-q-jensen-huang-reinstatement-trump-sec.html",
    publishedAt: "2026-12-11T22:29:18+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "jensen-huang-was-unsure-if-he-had-securi-78f73c87",
    title: "Jensen Huang was unsure if he had security clearance. How is that possible?",
    titleJa: "Jensen Huang was unsure if he had security clearance. How is that possible?",
    summaryJa: "The Nvidia boss's testimony to US lawmakers has raised more questions over his approach to national security issues.",
    bodyOriginal: `Jensen Huang was unsure if he had security clearance. How is that possible?
- Published
Nvidia's Jensen Huang this week admitted and apologised for his "poor judgement about security" during his latest round of questioning before US lawmakers.
Poor judgment may be an understatement.
Huang's extramarital affair with a tech executive, now suspected of working as a spy, has not only thrown his company, Nvidia, into turmoil, it has potentially given China access to computer technology that the US considers crucial to national security.
The billionaire left his cell phone and computer in the presence of his mistress. He kept the relationship secret from everyone, including the US government.
All the while, US attorneys have now claimed, that Nvidia's powerful computer chips were making their way illegally into China.
Huang has repeatedly said he was unsure if and when he had security clearance, and that the government never told him that his mistress was a spy.
That has only raised more questions among both Democratic and Republican lawmakers about the billionaire's influence, power and appreciation for US security.
How could someone deemed so important to the US have known and done so little about protecting information that the government thought vital?
Did Huang have security clearance?
Huang's answers to questions from lawmakers have left security and intelligence experts puzzled.
Security clearances are often granted to executives and employees of companies that do work touching on matters of national security, such as defence contracts, or where access to government sites or programmes is needed.
Huang testimony angers US lawmakers despite vow to overhaul Nvidia's chip sales
- Published22 hours ago
How Nvidia became a money-making machine worth trillions
- Published1 December
The process for getting clearance is thorough. It requires, among other things, filling out a 136-page form.
However, Huang has testified under oath in recent weeks that he did not remember filling it out. He also could not recall when he received a security clearance, if he had had any training around it, or even what level it was.
According to media reports, Huang held a Q-level clearance through the Department of Energy, the equivalent of a Top Secret clearance, the highest level for a civilian.
"It's a conundrum," according to Dan Meyer, a national security partner at Tully Rinckey. Part of Meyer's job is to help executives and other non-government employees through the security clearance process.
"There is almost no way that someone would not know that they had a security clearance."
Meyer said people would also be notified by the government if their clearance was suspended or revoked, so they could contest it.
One of the only ways an executive could be so unaware of their security clearance was if the executive handed off most of the process to their support staff, he said.
A company doing any work with the US government, or where any employee has security clearance, is required by law to conduct yearly security clearance compliance training.
Tim Teter, Nvidia's top lawyer, told lawmakers only that the company had a "basic" security training programme in place, focused on when employees had to travel to China.
It included advice that they use "loaner" computers and phones rather than their personal devices, advice Huang did not follow.
Nvidia did not respond to a request for comment.
The Department of State, which often oversees the security clearance process, as well as the Department of Energy, did not respond by time of publication.
What else is involved in security clearance?
Getting security clearance is an elaborate and intrusive process.
Government agents conduct a "three hop" review to examine a person's known contacts, those contacts' contacts are also examined, and then the contacts of those third-tier contacts.
"That's usually about 150,000 to 250,000 people," Meyer said.
Agents go through the person's finances and drug use, romantic relationships and much, much more.
They tend to look in particular for a person's foreign contacts, flagging, questioning, and investigating as they see fit.
Private affairs and predilections are "absolutely" discovered as a matter of course, Meyer said.
During his testimony before the Senate last week, Huang claimed that at some point, an unnamed lawyer had told him that he did not need to disclose to the government his relationship with his mistress.
"My understanding is that I did not have to disclose Alice in the form. My attorneys gave me that advice," Huang said.
Sam Lichtenstein, a director of analysis at enterprise risk intelligence platform Rane, said that even if Huang had filled out the declaration before his affair with Alice Huang started, he had a duty to report the relationship once it began.
"It seems to me this is a failing on an individual level, it's a failing on the government level, and it's definitely a failing at a corporate level," Lichtenstein said.
Is Huang solely to blame?
While Huang has acknowledged lapses in security, saying Nvidia as a whole needed to "strengthen" its processes around such matters, he has also insisted he was never informed by the government that his mistress of at least two years was suspected of being an intelligence asset.
"I never received a defensive intelligence briefing about her," Huang told senators. He has said repeatedly that he never suspected she was a spy.
The US government and its intelligence apparatus was not obliged to do inform him however, according to Meyer, who spent many years in senior roles at the US Department of Defense.
"Sometimes you tell the person, sometimes you don't, because you may be trying to trace their network," Meyer explained.
This position is broadly laid out in a government document known as SEAD-4, external, a guide for who is "fit" for a security clearance, what they need to do to keep it, and how any information the government finds on them may be used.
In short, it is up to the government what they share with whom.
"To people who say that's unfair, you have to read those clearance guidelines," Meyer said. "Or else you'll set yourself up for misery."`,
    bodyJa: `Jensen Huang was unsure if he had security clearance. How is that possible?
- Published
Nvidia's Jensen Huang this week admitted and apologised for his "poor judgement about security" during his latest round of questioning before US lawmakers.
Poor judgment may be an understatement.
Huang's extramarital affair with a tech executive, now suspected of working as a spy, has not only thrown his company, Nvidia, into turmoil, it has potentially given China access to computer technology that the US considers crucial to national security.
The billionaire left his cell phone and computer in the presence of his mistress. He kept the relationship secret from everyone, including the US government.
All the while, US attorneys have now claimed, that Nvidia's powerful computer chips were making their way illegally into China.
Huang has repeatedly said he was unsure if and when he had security clearance, and that the government never told him that his mistress was a spy.
That has only raised more questions among both Democratic and Republican lawmakers about the billionaire's influence, power and appreciation for US security.
How could someone deemed so important to the US have known and done so little about protecting information that the government thought vital?
Did Huang have security clearance?
Huang's answers to questions from lawmakers have left security and intelligence experts puzzled.
Security clearances are often granted to executives and employees of companies that do work touching on matters of national security, such as defence contracts, or where access to government sites or programmes is needed.
Huang testimony angers US lawmakers despite vow to overhaul Nvidia's chip sales
- Published22 hours ago
How Nvidia became a money-making machine worth trillions
- Published1 December
The process for getting clearance is thorough. It requires, among other things, filling out a 136-page form.
However, Huang has testified under oath in recent weeks that he did not remember filling it out. He also could not recall when he received a security clearance, if he had had any training around it, or even what level it was.
According to media reports, Huang held a Q-level clearance through the Department of Energy, the equivalent of a Top Secret clearance, the highest level for a civilian.
"It's a conundrum," according to Dan Meyer, a national security partner at Tully Rinckey. Part of Meyer's job is to help executives and other non-government employees through the security clearance process.
"There is almost no way that someone would not know that they had a security clearance."
Meyer said people would also be notified by the government if their clearance was suspended or revoked, so they could contest it.
One of the only ways an executive could be so unaware of their security clearance was if the executive handed off most of the process to their support staff, he said.
A company doing any work with the US government, or where any employee has security clearance, is required by law to conduct yearly security clearance compliance training.
Tim Teter, Nvidia's top lawyer, told lawmakers only that the company had a "basic" security training programme in place, focused on when employees had to travel to China.
It included advice that they use "loaner" computers and phones rather than their personal devices, advice Huang did not follow.
Nvidia did not respond to a request for comment.
The Department of State, which often oversees the security clearance process, as well as the Department of Energy, did not respond by time of publication.
What else is involved in security clearance?
Getting security clearance is an elaborate and intrusive process.
Government agents conduct a "three hop" review to examine a person's known contacts, those contacts' contacts are also examined, and then the contacts of those third-tier contacts.
"That's usually about 150,000 to 250,000 people," Meyer said.
Agents go through the person's finances and drug use, romantic relationships and much, much more.
They tend to look in particular for a person's foreign contacts, flagging, questioning, and investigating as they see fit.
Private affairs and predilections are "absolutely" discovered as a matter of course, Meyer said.
During his testimony before the Senate last week, Huang claimed that at some point, an unnamed lawyer had told him that he did not need to disclose to the government his relationship with his mistress.
"My understanding is that I did not have to disclose Alice in the form. My attorneys gave me that advice," Huang said.
Sam Lichtenstein, a director of analysis at enterprise risk intelligence platform Rane, said that even if Huang had filled out the declaration before his affair with Alice Huang started, he had a duty to report the relationship once it began.
"It seems to me this is a failing on an individual level, it's a failing on the government level, and it's definitely a failing at a corporate level," Lichtenstein said.
Is Huang solely to blame?
While Huang has acknowledged lapses in security, saying Nvidia as a whole needed to "strengthen" its processes around such matters, he has also insisted he was never informed by the government that his mistress of at least two years was suspected of being an intelligence asset.
"I never received a defensive intelligence briefing about her," Huang told senators. He has said repeatedly that he never suspected she was a spy.
The US government and its intelligence apparatus was not obliged to do inform him however, according to Meyer, who spent many years in senior roles at the US Department of Defense.
"Sometimes you tell the person, sometimes you don't, because you may be trying to trace their network," Meyer explained.
This position is broadly laid out in a government document known as SEAD-4, external, a guide for who is "fit" for a security clearance, what they need to do to keep it, and how any information the government finds on them may be used.
In short, it is up to the government what they share with whom.
"To people who say that's unfair, you have to read those clearance guidelines," Meyer said. "Or else you'll set yourself up for misery."`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c3qj51gwwv2eo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-11T21:49:15+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/b237/live/5c87dfe0-f4e6-11f1-8195-9b194497d3ab.jpg",
    readTime: 10,
  },
  {
    id: "principal-outage-what-to-know-as-million-515fcf2c",
    title: "Principal outage: What to know as millions of customers can’t access 401(k)s",
    titleJa: "Principal outage: What to know as millions of customers can’t access 401(k)s",
    summaryJa: "Principal Financial Group took systems offline after it found \"suspicious activity\" on Dec. 2. Here's what consumers need to know.",
    bodyOriginal: `As Principal Financial Group, one of the country's largest 401(k) providers, continues to wrestle with a multi-day outage, there are key details for consumers to know.
The Des Moines, Iowa-based company said it first identified "suspicious activity" on Dec. 2 and worked on "containment efforts" by taking certain backend systems offline. It then took its customer-facing systems offline the next day "out of an abundance of caution" and to "protect customer data and accounts," the website said.
On Dec. 11, Downdetector.com, a crowdsourced website tracking real-time outages, showed reports of Principal app, login and website issues. Customers have also voiced complaints on X, Reddit and other social media platforms.
On Friday afternoon, Deanna Strable, chair, president and CEO of Principal Financial Group, released a statement:
A message from our chair, President, and CEO Deanna Strable
I know this past week has been difficult for many of our customers. I want to acknowledge the frustration you have experienced, the uncertainty you have felt, and the impact this has had.
We know how important it is to be able to access your money, your information, and the services you count on. Whether you're managing retirement savings, relying on a payment to cover everyday expenses, or accessing benefits, you depend on us for some of the most important moments in your lives. This is a responsibility I take very seriously.
Protecting your money and personal information is our highest priority. We are working with urgency to restore services, but we will not sacrifice security for speed.
Trusting us with your financial assets is not something we take lightly, and this disruption caused us to fall short of what you expect from us. We will honor our obligations and act consistently with our long-standing reputation of putting customers first.
Let me start by explaining what happened.
Late on December 2, we identified suspicious activity within our technology environment. We acted immediately to protect our customers and our business, including proactively taking our systems offline. We are continuing to investigate with the help of leading cybersecurity experts.
Our teams have been working around the clock to securely restore operations and help customers with their most critical needs.
We have more work to do, and I know many of you are still waiting for access to the services you need. We are making progress.
- Your retirement savings are secure and remain invested.
- Our contact centers are open and available to assist you. Information is available here: Service and support center
- Electronic payments are processing as scheduled for our custody business, and automated electronic payment processing has been restored across our pension and annuity businesses.
- Your insurance coverage is in place. Insurance claims are being processed and paid, including some disability payments that were temporarily interrupted.
Please know that I hear the frustration and concerns many of you have expressed, including the need for even more information and direct support. You will continue to hear from me, and we will share updates on principal.com/service-update as our investigation continues and additional services are restored.
We know trust is earned through actions, not just words. We are focused on restoring services securely, addressing your needs, and earning back your confidence.
Retirement investors on Wednesday filed a proposed class action lawsuit in the U.S. District Court for the Southern District of Iowa, saying they have been financially hurt without access to their 401(k) accounts. The lawsuit alleges Principal's actions have violated the Employee Retirement Income Security Act.
Major companies including American Express and McCormick issued disclosures to their employees this week about disruptions.
Federal law requires providers to notify participants at least 30 days before a blackout period. "Due to the unforeseen nature of the situation, advance notice was not possible," the Principal notice published on Dec. 9 said.
Principal's multi-day outage follows other recent disruptions to online financial services. In November, a technical issue temporarily disrupted JPMorgan Chase's online banking services, and the Retirement Systems of Alabama took its member portal offline after detecting an attempted cyberattack.
When asked about the Principal incident, cybersecurity expert Matthew Wein, founder of Wein Strategy Lab, said, "Defenders are caught in this problematic space."
"Pause updates and risk being breached," he said. "Go forward with updates and open yourself up to potential software supply chain issues or other software problems from multiple quick updates."
As of June 30, Principal served 83 million customers, according to a July press release. Its business includes workplace retirement plans, asset management, employee benefits, insurance products and more.
The company served 42,000 defined contribution retirement plans, covering about 11.3 million eligible participants and $625.3 billion in assets, as of Dec. 31, 2025, according to its annual report filed with the Securities and Exchange Commission.
Whether you're a Principal customer or worried about broader cybersecurity risks, here are some key things to know.
Who is still affected by the Principal outage
Principal has updated its customer updates and support page with the latest details on its systems and accounts.
On Friday afternoon, Principal's statement said retirement savings were "secure and remain invested," and contact centers were "open and available." The company said electronic payments were processing for custody customers, and automatic payments had been restored for pensions and annuities.
Additionally, Principal said: "insurance coverage is in place," with claims being processed and paid, including disability payments that had previously been "temporarily interrupted."
What to check when access returns
Once Principal accounts are accessible online, confirm your balance, recent transactions and contact information, said CNBC Financial Advisor Council member Douglas Boneparth, a certified financial planner and president and founder of Bone Fide Wealth, a wealth management firm based in New York City.
If needed, documents like pay stubs and statements could support your review and any follow-up claims, said Martin Mulyadi, professor of accounting at Shenandoah University in Virginia.
"Your last statement is your receipt," he said. "Keep it, and compare it with your account once access returns."
Going forward, make a digital or print copy of your statements at least once a year, said Carolyn McClanahan, a CFP and founder of Life Planning Partners in Jacksonville, Florida. McClanahan is also a member of the CNBC Financial Advisor Council.
Consumers should also practice basic cyber safety guidelines, such as using multi-factor authentication and a password manager, experts say.
In the future, "I would suggest contacting your advisor or the 401(k) plan administrator immediately if anything seems off," said Peter Dixon, president and chief investment officer at Howland Capital Management in Boston. His firm ranked No. 1 on CNBC's Financial Advisor 100 list for 2026.
Principal's "customer protection guarantee" states that the company will reimburse employer-sponsored retirement account losses from "unauthorized activity occurring through no fault of your own."
But this guarantee doesn't include "fraudulent activity, malware, or breach of security" by the plan sponsor, a financial professional or a third-party administrator, according to the website.
"If an incident fell within that exclusion, supporting documents would not override the exclusion or make the loss covered by Principal's guarantee," Mulyadi said.
"A paper trail is evidence, not insurance," he said.
What to consider before making big 401(k) changes
Some Principal customers have expressed frustration online about the outage, which has left them unable to check their account balances or conduct any transactions such as withdrawals. "I just want out," one Reddit poster, who identified themselves as a Principal account holder, recently wrote.
While it's unusual and scary to have your access curtailed, moving money to another 401(k) provider or retirement account may not be doable — or smart.
If you're currently working, your employer typically controls the ability to change 401(k) providers, according to McClanahan. With some exceptions, you generally have to leave your job before you can roll money from that employer's 401(k) into an IRA.
Withdrawing money from a 401(k) before age 59½ may trigger a 10% early withdrawal penalty from the IRS, in addition to any federal and state taxes on the additional income.
If you stop contributing to your 401(k) plan, you may forgo employer matches, according to Jay Spector, a CFP and co-CEO at EverVest Financial in Scottsdale, Arizona. You'd also miss out on any investment gains those contributions and matching dollars could have earned over time.
"Pulling your money out in a panic just because you couldn't log in for a week would turn a temporary inconvenience into a permanent decision," Spector said.`,
    bodyJa: `As Principal Financial Group, one of the country's largest 401(k) providers, continues to wrestle with a multi-day outage, there are key details for consumers to know.
The Des Moines, Iowa-based company said it first identified "suspicious activity" on Dec. 2 and worked on "containment efforts" by taking certain backend systems offline. It then took its customer-facing systems offline the next day "out of an abundance of caution" and to "protect customer data and accounts," the website said.
On Dec. 11, Downdetector.com, a crowdsourced website tracking real-time outages, showed reports of Principal app, login and website issues. Customers have also voiced complaints on X, Reddit and other social media platforms.
On Friday afternoon, Deanna Strable, chair, president and CEO of Principal Financial Group, released a statement:
A message from our chair, President, and CEO Deanna Strable
I know this past week has been difficult for many of our customers. I want to acknowledge the frustration you have experienced, the uncertainty you have felt, and the impact this has had.
We know how important it is to be able to access your money, your information, and the services you count on. Whether you're managing retirement savings, relying on a payment to cover everyday expenses, or accessing benefits, you depend on us for some of the most important moments in your lives. This is a responsibility I take very seriously.
Protecting your money and personal information is our highest priority. We are working with urgency to restore services, but we will not sacrifice security for speed.
Trusting us with your financial assets is not something we take lightly, and this disruption caused us to fall short of what you expect from us. We will honor our obligations and act consistently with our long-standing reputation of putting customers first.
Let me start by explaining what happened.
Late on December 2, we identified suspicious activity within our technology environment. We acted immediately to protect our customers and our business, including proactively taking our systems offline. We are continuing to investigate with the help of leading cybersecurity experts.
Our teams have been working around the clock to securely restore operations and help customers with their most critical needs.
We have more work to do, and I know many of you are still waiting for access to the services you need. We are making progress.
- Your retirement savings are secure and remain invested.
- Our contact centers are open and available to assist you. Information is available here: Service and support center
- Electronic payments are processing as scheduled for our custody business, and automated electronic payment processing has been restored across our pension and annuity businesses.
- Your insurance coverage is in place. Insurance claims are being processed and paid, including some disability payments that were temporarily interrupted.
Please know that I hear the frustration and concerns many of you have expressed, including the need for even more information and direct support. You will continue to hear from me, and we will share updates on principal.com/service-update as our investigation continues and additional services are restored.
We know trust is earned through actions, not just words. We are focused on restoring services securely, addressing your needs, and earning back your confidence.
Retirement investors on Wednesday filed a proposed class action lawsuit in the U.S. District Court for the Southern District of Iowa, saying they have been financially hurt without access to their 401(k) accounts. The lawsuit alleges Principal's actions have violated the Employee Retirement Income Security Act.
Major companies including American Express and McCormick issued disclosures to their employees this week about disruptions.
Federal law requires providers to notify participants at least 30 days before a blackout period. "Due to the unforeseen nature of the situation, advance notice was not possible," the Principal notice published on Dec. 9 said.
Principal's multi-day outage follows other recent disruptions to online financial services. In November, a technical issue temporarily disrupted JPMorgan Chase's online banking services, and the Retirement Systems of Alabama took its member portal offline after detecting an attempted cyberattack.
When asked about the Principal incident, cybersecurity expert Matthew Wein, founder of Wein Strategy Lab, said, "Defenders are caught in this problematic space."
"Pause updates and risk being breached," he said. "Go forward with updates and open yourself up to potential software supply chain issues or other software problems from multiple quick updates."
As of June 30, Principal served 83 million customers, according to a July press release. Its business includes workplace retirement plans, asset management, employee benefits, insurance products and more.
The company served 42,000 defined contribution retirement plans, covering about 11.3 million eligible participants and $625.3 billion in assets, as of Dec. 31, 2025, according to its annual report filed with the Securities and Exchange Commission.
Whether you're a Principal customer or worried about broader cybersecurity risks, here are some key things to know.
Who is still affected by the Principal outage
Principal has updated its customer updates and support page with the latest details on its systems and accounts.
On Friday afternoon, Principal's statement said retirement savings were "secure and remain invested," and contact centers were "open and available." The company said electronic payments were processing for custody customers, and automatic payments had been restored for pensions and annuities.
Additionally, Principal said: "insurance coverage is in place," with claims being processed and paid, including disability payments that had previously been "temporarily interrupted."
What to check when access returns
Once Principal accounts are accessible online, confirm your balance, recent transactions and contact information, said CNBC Financial Advisor Council member Douglas Boneparth, a certified financial planner and president and founder of Bone Fide Wealth, a wealth management firm based in New York City.
If needed, documents like pay stubs and statements could support your review and any follow-up claims, said Martin Mulyadi, professor of accounting at Shenandoah University in Virginia.
"Your last statement is your receipt," he said. "Keep it, and compare it with your account once access returns."
Going forward, make a digital or print copy of your statements at least once a year, said Carolyn McClanahan, a CFP and founder of Life Planning Partners in Jacksonville, Florida. McClanahan is also a member of the CNBC Financial Advisor Council.
Consumers should also practice basic cyber safety guidelines, such as using multi-factor authentication and a password manager, experts say.
In the future, "I would suggest contacting your advisor or the 401(k) plan administrator immediately if anything seems off," said Peter Dixon, president and chief investment officer at Howland Capital Management in Boston. His firm ranked No. 1 on CNBC's Financial Advisor 100 list for 2026.
Principal's "customer protection guarantee" states that the company will reimburse employer-sponsored retirement account losses from "unauthorized activity occurring through no fault of your own."
But this guarantee doesn't include "fraudulent activity, malware, or breach of security" by the plan sponsor, a financial professional or a third-party administrator, according to the website.
"If an incident fell within that exclusion, supporting documents would not override the exclusion or make the loss covered by Principal's guarantee," Mulyadi said.
"A paper trail is evidence, not insurance," he said.
What to consider before making big 401(k) changes
Some Principal customers have expressed frustration online about the outage, which has left them unable to check their account balances or conduct any transactions such as withdrawals. "I just want out," one Reddit poster, who identified themselves as a Principal account holder, recently wrote.
While it's unusual and scary to have your access curtailed, moving money to another 401(k) provider or retirement account may not be doable — or smart.
If you're currently working, your employer typically controls the ability to change 401(k) providers, according to McClanahan. With some exceptions, you generally have to leave your job before you can roll money from that employer's 401(k) into an IRA.
Withdrawing money from a 401(k) before age 59½ may trigger a 10% early withdrawal penalty from the IRS, in addition to any federal and state taxes on the additional income.
If you stop contributing to your 401(k) plan, you may forgo employer matches, according to Jay Spector, a CFP and co-CEO at EverVest Financial in Scottsdale, Arizona. You'd also miss out on any investment gains those contributions and matching dollars could have earned over time.
"Pulling your money out in a panic just because you couldn't log in for a week would turn a temporary inconvenience into a permanent decision," Spector said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/09/principal-outage-account-access.html",
    publishedAt: "2026-12-11T21:42:31+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "principal-outage-american-express-mccorm-42fc7257",
    title: "Principal outage: American Express, McCormick warn of ongoing disruptions from 401(k) provider",
    titleJa: "Principal outage: American Express, McCormick warn of ongoing disruptions from 401(k) provider",
    summaryJa: "Multiple companies issued notices to their employees after experiencing disruptions from an outage with their 401(k) provider, Principal Financial Group.",
    bodyOriginal: `Major companies including American Express and McCormick issued warnings to their employees this week about disruptions from a multiday outage at Principal Financial Group, one of the country's largest 401(k) providers.
In a Friday message to customers, Principal Chair, President and CEO Deanna Strable said retirement savings remained invested, and the company's contact centers were open. She said Principal had restored automated electronic payment processing for its pension and annuity businesses, and acknowledged that many customers were still waiting to regain access to services.
"Trusting us with your financial assets is not something we take lightly, and this disruption caused us to fall short of what you expect from us," she said in the statement. "We will honor our obligations and act consistently with our long-standing reputation of putting customers first."
American Express said in a Securities and Exchange Commission regulatory filing that its blackout began Dec. 4. The company said it notified participants and beneficiaries about the disruption to their retirement plan accounts. Those employees have not been able to log in to access their information.
McCormick told employees in its SEC filing that its blackout began Dec. 3 and affects participants' ability to change contributions or request hardship withdrawals.
Smaller companies saw disruptions, too. Casey's General Stores, a chain of convenience stores across the country, said in its SEC filing that its disruption with Principal began on Dec. 2, the same day Principal said it recorded the first signs of an outage, though the company's regulatory filing was dated Wednesday.
First Community Bankshares also reported a blackout to its systems, though the company said it began a week later, on Dec. 10. The company said its employees can't access any of their account information.
Fidelity National Financial, which provides real estate insurance and settlement services, also said it experienced disruptions beginning Dec. 3, with users unable to make changes to their plans. Fidelity National Financial is a separate company from the common retirement services provider, Fidelity Investments.
Read Principal's full Dec. 11 statement on the disruptions:
A message from our chair, President, and CEO Deanna Strable
I know this past week has been difficult for many of our customers. I want to acknowledge the frustration you have experienced, the uncertainty you have felt, and the impact this has had.
We know how important it is to be able to access your money, your information, and the services you count on. Whether you're managing retirement savings, relying on a payment to cover everyday expenses, or accessing benefits, you depend on us for some of the most important moments in your lives. This is a responsibility I take very seriously.
Protecting your money and personal information is our highest priority. We are working with urgency to restore services, but we will not sacrifice security for speed.
Trusting us with your financial assets is not something we take lightly, and this disruption caused us to fall short of what you expect from us. We will honor our obligations and act consistently with our long-standing reputation of putting customers first.
Let me start by explaining what happened.
Late on December 2, we identified suspicious activity within our technology environment. We acted immediately to protect our customers and our business, including proactively taking our systems offline. We are continuing to investigate with the help of leading cybersecurity experts.
Our teams have been working around the clock to securely restore operations and help customers with their most critical needs.
We have more work to do, and I know many of you are still waiting for access to the services you need. We are making progress.
- Your retirement savings are secure and remain invested.
- Our contact centers are open and available to assist you. Information is available here: Service and support center
- Electronic payments are processing as scheduled for our custody business, and automated electronic payment processing has been restored across our pension and annuity businesses.
- Your insurance coverage is in place. Insurance claims are being processed and paid, including some disability payments that were temporarily interrupted.
Please know that I hear the frustration and concerns many of you have expressed, including the need for even more information and direct support. You will continue to hear from me, and we will share updates on principal.com/service-update as our investigation continues and additional services are restored.
We know trust is earned through actions, not just words. We are focused on restoring services securely, addressing your needs, and earning back your confidence.
The announcements from major employers and household corporate names come as the Principal outage passes the one-week mark, affecting millions of customers. The growing web of notices shines a brighter light on the ongoing disruptions.
Federal law requires providers to notify participants at least 30 days before a blackout period. "Due to the unforeseen nature of the situation, advance notice was not possible," the Principal notice published on Dec. 9 said.
Retirement investors on Wednesday filed a proposed class action lawsuit in the U.S. District Court for the Southern District of Iowa, saying they have been financially hurt without access to their 401(k) accounts. The lawsuit alleges Principal's actions have violated the Employee Retirement Income Security Act.
Principal said it first identified "suspicious activity" on Dec. 2 and worked on "containment efforts" by taking certain backend systems offline. It then took its customer-facing systems offline the next day "out of an abundance of caution" and to "protect customer data and accounts," the website said.
"Our investigation into the nature and scope of this incident, including what information was involved, remains ongoing," Principal said on its website. "If we determine that personal information was affected, we will contact individuals as appropriate."
As of June 30, Principal served 83 million customers, according to a July press release. Its business includes workplace retirement plans, asset management, employee benefits, insurance products and more. Its large corporate clients include Lowe's, Darden Restaurants and Chipotle Mexican Grill, according to public data.
The company served 42,000 defined contribution retirement plans, covering about 11.3 million eligible participants and $625.3 billion in assets, as of Dec. 31, 2025, according to its annual report filed with the SEC.
— CNBC's Sharon Epperson and Stephanie Dhue contributed reporting`,
    bodyJa: `Major companies including American Express and McCormick issued warnings to their employees this week about disruptions from a multiday outage at Principal Financial Group, one of the country's largest 401(k) providers.
In a Friday message to customers, Principal Chair, President and CEO Deanna Strable said retirement savings remained invested, and the company's contact centers were open. She said Principal had restored automated electronic payment processing for its pension and annuity businesses, and acknowledged that many customers were still waiting to regain access to services.
"Trusting us with your financial assets is not something we take lightly, and this disruption caused us to fall short of what you expect from us," she said in the statement. "We will honor our obligations and act consistently with our long-standing reputation of putting customers first."
American Express said in a Securities and Exchange Commission regulatory filing that its blackout began Dec. 4. The company said it notified participants and beneficiaries about the disruption to their retirement plan accounts. Those employees have not been able to log in to access their information.
McCormick told employees in its SEC filing that its blackout began Dec. 3 and affects participants' ability to change contributions or request hardship withdrawals.
Smaller companies saw disruptions, too. Casey's General Stores, a chain of convenience stores across the country, said in its SEC filing that its disruption with Principal began on Dec. 2, the same day Principal said it recorded the first signs of an outage, though the company's regulatory filing was dated Wednesday.
First Community Bankshares also reported a blackout to its systems, though the company said it began a week later, on Dec. 10. The company said its employees can't access any of their account information.
Fidelity National Financial, which provides real estate insurance and settlement services, also said it experienced disruptions beginning Dec. 3, with users unable to make changes to their plans. Fidelity National Financial is a separate company from the common retirement services provider, Fidelity Investments.
Read Principal's full Dec. 11 statement on the disruptions:
A message from our chair, President, and CEO Deanna Strable
I know this past week has been difficult for many of our customers. I want to acknowledge the frustration you have experienced, the uncertainty you have felt, and the impact this has had.
We know how important it is to be able to access your money, your information, and the services you count on. Whether you're managing retirement savings, relying on a payment to cover everyday expenses, or accessing benefits, you depend on us for some of the most important moments in your lives. This is a responsibility I take very seriously.
Protecting your money and personal information is our highest priority. We are working with urgency to restore services, but we will not sacrifice security for speed.
Trusting us with your financial assets is not something we take lightly, and this disruption caused us to fall short of what you expect from us. We will honor our obligations and act consistently with our long-standing reputation of putting customers first.
Let me start by explaining what happened.
Late on December 2, we identified suspicious activity within our technology environment. We acted immediately to protect our customers and our business, including proactively taking our systems offline. We are continuing to investigate with the help of leading cybersecurity experts.
Our teams have been working around the clock to securely restore operations and help customers with their most critical needs.
We have more work to do, and I know many of you are still waiting for access to the services you need. We are making progress.
- Your retirement savings are secure and remain invested.
- Our contact centers are open and available to assist you. Information is available here: Service and support center
- Electronic payments are processing as scheduled for our custody business, and automated electronic payment processing has been restored across our pension and annuity businesses.
- Your insurance coverage is in place. Insurance claims are being processed and paid, including some disability payments that were temporarily interrupted.
Please know that I hear the frustration and concerns many of you have expressed, including the need for even more information and direct support. You will continue to hear from me, and we will share updates on principal.com/service-update as our investigation continues and additional services are restored.
We know trust is earned through actions, not just words. We are focused on restoring services securely, addressing your needs, and earning back your confidence.
The announcements from major employers and household corporate names come as the Principal outage passes the one-week mark, affecting millions of customers. The growing web of notices shines a brighter light on the ongoing disruptions.
Federal law requires providers to notify participants at least 30 days before a blackout period. "Due to the unforeseen nature of the situation, advance notice was not possible," the Principal notice published on Dec. 9 said.
Retirement investors on Wednesday filed a proposed class action lawsuit in the U.S. District Court for the Southern District of Iowa, saying they have been financially hurt without access to their 401(k) accounts. The lawsuit alleges Principal's actions have violated the Employee Retirement Income Security Act.
Principal said it first identified "suspicious activity" on Dec. 2 and worked on "containment efforts" by taking certain backend systems offline. It then took its customer-facing systems offline the next day "out of an abundance of caution" and to "protect customer data and accounts," the website said.
"Our investigation into the nature and scope of this incident, including what information was involved, remains ongoing," Principal said on its website. "If we determine that personal information was affected, we will contact individuals as appropriate."
As of June 30, Principal served 83 million customers, according to a July press release. Its business includes workplace retirement plans, asset management, employee benefits, insurance products and more. Its large corporate clients include Lowe's, Darden Restaurants and Chipotle Mexican Grill, according to public data.
The company served 42,000 defined contribution retirement plans, covering about 11.3 million eligible participants and $625.3 billion in assets, as of Dec. 31, 2025, according to its annual report filed with the SEC.
— CNBC's Sharon Epperson and Stephanie Dhue contributed reporting`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/11/principal-401k-outage-company-notices.html",
    publishedAt: "2026-12-11T21:41:41+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "trump-says-putin-agreed-to-holiday-cease-233ea6e8",
    title: "Trump says Putin agreed to ‘Holiday Ceasefire’ in war on Ukraine",
    titleJa: "Trump says Putin agreed to ‘Holiday Ceasefire’ in war on Ukraine",
    summaryJa: "President Donald Trump said that in a conversation with Russian leader Vladimir Putin they finalized details of a 3,404-person prisoner exchange with Ukraine.",
    bodyOriginal: `President Donald Trump said Friday that Russian President Vladimir Putin has agreed to a two-part holiday ceasefire in the war on Ukraine in late December and early January.
Trump said that in a conversation with Putin, the Russian leader had agreed to pause hostilities from Dec. 31 through Jan. 2, and again from Jan. 6 through Jan. 8.
"My hope is that the people of Russia and Ukraine will be able to welcome the New Year and celebrate Orthodox Christmas in PEACE," Trump wrote in a Truth Social post.
"We have additionally asked for the 24th, 25th, and 26th, and that is being considered by both sides," Trump said.
The president added that in his talk with Putin, "We also finalized the prisoner exchange agreed to during our negotiations in Abu Dhabi, whereby 3,404 prisoners will be allowed to return home to their families, 1,702 from each country."
Russia and Ukraine had agreed in early November during talks in Abu Dhabi to a large exchange of prisoners of war.
The agreement came in the third round of U.S.-mediated talks in Abu Dhabi about a potential agreement to end the war on Ukraine, which Russia launched in February 2022.
Trump on Friday called the planned prisoner exchange "a wonderful gift for these families who have endured so much terror and grief."
"Our goal is to bring home all prisoners and, most importantly, end this ridiculous, bloodstained War, as soon as possible!" Trump wrote. "I hope we can build on this momentum in the New Year, and usher in a new Era of Peace, Stability, and Prosperity for Russia, Ukraine, Europe, and the entire World."`,
    bodyJa: `President Donald Trump said Friday that Russian President Vladimir Putin has agreed to a two-part holiday ceasefire in the war on Ukraine in late December and early January.
Trump said that in a conversation with Putin, the Russian leader had agreed to pause hostilities from Dec. 31 through Jan. 2, and again from Jan. 6 through Jan. 8.
"My hope is that the people of Russia and Ukraine will be able to welcome the New Year and celebrate Orthodox Christmas in PEACE," Trump wrote in a Truth Social post.
"We have additionally asked for the 24th, 25th, and 26th, and that is being considered by both sides," Trump said.
The president added that in his talk with Putin, "We also finalized the prisoner exchange agreed to during our negotiations in Abu Dhabi, whereby 3,404 prisoners will be allowed to return home to their families, 1,702 from each country."
Russia and Ukraine had agreed in early November during talks in Abu Dhabi to a large exchange of prisoners of war.
The agreement came in the third round of U.S.-mediated talks in Abu Dhabi about a potential agreement to end the war on Ukraine, which Russia launched in February 2022.
Trump on Friday called the planned prisoner exchange "a wonderful gift for these families who have endured so much terror and grief."
"Our goal is to bring home all prisoners and, most importantly, end this ridiculous, bloodstained War, as soon as possible!" Trump wrote. "I hope we can build on this momentum in the New Year, and usher in a new Era of Peace, Stability, and Prosperity for Russia, Ukraine, Europe, and the entire World."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/11/trump-putin-russia-ceasefire-ukraine.html",
    publishedAt: "2026-12-11T18:05:32+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 4,
  },
  {
    id: "nvidia-ceo-jensen-huang-was-focused-on-o-2f7533d1",
    title: "Nvidia CEO 'Jensen Huang was focused on one thing: cash over country,' Rep. Gottheimer says",
    titleJa: "Nvidia CEO 'Jensen Huang was focused on one thing: cash over country,' Rep. Gottheimer says",
    summaryJa: "House Intelligence Committee member Rep. Josh Gottheimer said he was concerned about Nvidia's chips being in compliance with U.S. export controls.",
    bodyOriginal: `Nvidia CEO Jensen Huang appeared to be focused on "cash over country" when it came to the company's advanced chips and their compliance with U.S. export controls, Rep. Josh Gottheimer said Friday, a day after Huang testified to him and other members of the House Intelligence Committee.
Gottheimer, D-N.J., told CNBC's "Squawk Box" that Huang's testimony — his third to a congressional panel in 10 days — "was unsatisfying, to say the least."
"There are a lot of questions I still left with, and a lot of holes that I believe in our chip security policy," Gottheimer said of the embattled CEO's latest testimony, which was given in a classified setting.
Huang for weeks has faced criticism that his affair with Alice Huang, a former executive of Megaspeed, a Singapore-based customer of Nvidia, had led to compromise of U.S. rules barring export of his company's advanced chips to China. Alice Huang, who is not related to Jensen Huang, is a suspected Chinese spy, and her former company is under investigation for shipping Nvidia chips, which power artificial intelligence, to China.
"It struck me that from a perspective of putting country first over cash, I think Jensen Huang was focused on one thing: cash over country," Gottheimer said.
Gottheimer said that at a time "when our national security or economic security are on the line with this AI race ... we can't afford to have any holes in our chip security policy, and we need to make sure that our companies are focused on not just, of course, the bottom line, but also protecting our country and protecting our national security and our competitiveness."
Asked what led him to believe Huang was focused on cash over country, Gottheimer replied, "Broadly speaking, without talking about what happened in the room, I could just say things that we all know about in terms of Nvidia with the gap here, with obviously what appears to be significant chip diversion through Megaspeed from Nvidia to China."
"Obviously, any chips that were able to get through were diverted," Gottheimer said. "Both leaves questions about holes in our in our export control."
The congressman's criticism of Huang echoed that of several of his colleagues on the House Intelligence Committee on Thursday.
Rep. Jim Himes, D-Conn., on Thursday said, "The previous hearings and what we just learned today show us two really important things. Number one: our ability to protect our supply chains, especially in this critical area of chips, is about as leaky as it can get."
Republican members of the panel also piled on.
A spokesman for Huang declined to comment about Gottheimer's interview.`,
    bodyJa: `Nvidia CEO Jensen Huang appeared to be focused on "cash over country" when it came to the company's advanced chips and their compliance with U.S. export controls, Rep. Josh Gottheimer said Friday, a day after Huang testified to him and other members of the House Intelligence Committee.
Gottheimer, D-N.J., told CNBC's "Squawk Box" that Huang's testimony — his third to a congressional panel in 10 days — "was unsatisfying, to say the least."
"There are a lot of questions I still left with, and a lot of holes that I believe in our chip security policy," Gottheimer said of the embattled CEO's latest testimony, which was given in a classified setting.
Huang for weeks has faced criticism that his affair with Alice Huang, a former executive of Megaspeed, a Singapore-based customer of Nvidia, had led to compromise of U.S. rules barring export of his company's advanced chips to China. Alice Huang, who is not related to Jensen Huang, is a suspected Chinese spy, and her former company is under investigation for shipping Nvidia chips, which power artificial intelligence, to China.
"It struck me that from a perspective of putting country first over cash, I think Jensen Huang was focused on one thing: cash over country," Gottheimer said.
Gottheimer said that at a time "when our national security or economic security are on the line with this AI race ... we can't afford to have any holes in our chip security policy, and we need to make sure that our companies are focused on not just, of course, the bottom line, but also protecting our country and protecting our national security and our competitiveness."
Asked what led him to believe Huang was focused on cash over country, Gottheimer replied, "Broadly speaking, without talking about what happened in the room, I could just say things that we all know about in terms of Nvidia with the gap here, with obviously what appears to be significant chip diversion through Megaspeed from Nvidia to China."
"Obviously, any chips that were able to get through were diverted," Gottheimer said. "Both leaves questions about holes in our in our export control."
The congressman's criticism of Huang echoed that of several of his colleagues on the House Intelligence Committee on Thursday.
Rep. Jim Himes, D-Conn., on Thursday said, "The previous hearings and what we just learned today show us two really important things. Number one: our ability to protect our supply chains, especially in this critical area of chips, is about as leaky as it can get."
Republican members of the panel also piled on.
A spokesman for Huang declined to comment about Gottheimer's interview.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/11/nvidia-jensen-huang-house-intelligence-gotteheimer-chips.html",
    publishedAt: "2026-12-11T14:46:51+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "government-stock-trading-ban-tops-voters-c5f666c2",
    title: "Government stock-trading ban tops voters’ priorities as corruption concerns grip U.S.: CNBC survey",
    titleJa: "Government stock-trading ban tops voters’ priorities as corruption concerns grip U.S.: CNBC survey",
    summaryJa: "Forty-eight percent of registered voters believe the most crucial issue for the incoming Congress should be a ban on government officials owning stocks.",
    bodyOriginal: `In an unprecedented sign of the changed political mood in America, the voting public believes the most crucial issue for the incoming Congress should be a ban on government officials owning stocks in private companies, according to the latest CNBC All-America Economic Survey.
For the 1,000 registered voters surveyed nationwide, the issue eclipses other priorities like growing the economy, lowering prices and ending the war in Iran.
The survey, conducted Dec. 4 through Dec. 8 and with a margin of error of plus or minus 3.1%, found that 48% of the public thinks banning stock trades by public officials should be a top priority of the new Democratic Congress. That's followed by growing the economy at 46%, lowering prices at 42% and ending military action in Iran at 41%.
"A ban on politician stock trading is the perfect encapsulation of where the public stands in an economy where people are struggling and an environment where they see elites thriving,'' said Jay Campbell, partner at Hart Associates, the Democratic pollster for the survey. "This isn't the only element of corruption they see in society, but, to most people, it's a clear and egregious one."
With public support growing for a stock ban for government officials, the issue has gained traction in Congress lately. More than 50 newly elected House Democrats signed a letter in November calling on Democratic leadership to adopt a rule that would prevent stock ownership. And Republicans have been trying to push through legislation to ban it in the waning days of the 119th Congress — though time appears to be running out on those efforts.
The widespread public support for the trading ban looks to be tied closely with growing focus by the public on government corruption. The survey found a 43% plurality of registered voters saying the Trump administration is their biggest area of concern when it comes to corruption. That's driven by 77% of Democrats who feel that way, alongside 44% of independents and 10% of Republicans.
The Democratic Party took second spot on the list of top areas of corruption concern. It was the top choice of Republicans. Congress was third among all respondents, the media was fourth and the U.S. justice system ranked fifth, followed by the Republican Party.
"It's easy to ding Congress — they have such low trust and low approval no matter which party is in control," said Micah Roberts, partner at Public Opinion Strategies, the Republican pollster for the survey.
Read the full survey results here.
In the wake of the congressional election where Democrats roundly trounced the Republicans, President Donald Trump's net approval fell to its lowest level yet of any CNBC survey during his two terms. The survey found 39% of the public approving of the overall job Trump is doing as president, compared with 60% disapproving. That compares with a 40% approval in the prior survey and 60% disapproving.
The president's net economic approval rose slightly, with 37% approving and 62% disapproving, up from 34%-65% in the October survey. But on specific issues, the president's net approval hit new lows for his handling of inflation, the Iran war and immigration. Americans disapprove of the president's handling of artificial intelligence — the first time the question has been asked — by a 60% to 31% margin. And the president remains substantially underwater on his signature economic issue of tariffs, with 38% approving and 59% disapproving.
After the biggest congressional wave election in decades, Americans' overall views on the economy have fallen to the lowest level since the U.S. emerged from the pandemic in 2023. Just 18% of registered voters are optimistic about the economy now and for the future, compared with 64% who are pessimistic about both. That represents a 20-point increase in pessimism since the beginning of the president's second term. There was a modest increase in optimism among Democrats, likely linked to the election results. But Republicans and independents remain just about as gloomy as they had been.
The survey found 37% believe the Democratic victory in the election represents "the right kind of change" while 31% say it's the "wrong kind of change." An equal 31% say they don't expect much change at all.
About a third of respondents believe their wages will increase in the next year, about equal to the prior survey. Before the pandemic, the percentage ran at or above 40%, suggesting a persistent downward shift in wage expectations that could underpin some of the persistent economic pessimism. Sixty percent forecast that their wages will stay about the same, with just 7% saying they will decline. And 42% see their home prices increasing in the next year, about on par with the average over the past several years — one of the economic bright spots in the survey.
Recent equity market declines look to have made respondents less confident in the stock market. Just 43% say now is a good time to invest in stocks, the lowest level since April 2025, when stocks sharply fell after Trump imposed sweeping tariffs on U.S. trading partners.`,
    bodyJa: `In an unprecedented sign of the changed political mood in America, the voting public believes the most crucial issue for the incoming Congress should be a ban on government officials owning stocks in private companies, according to the latest CNBC All-America Economic Survey.
For the 1,000 registered voters surveyed nationwide, the issue eclipses other priorities like growing the economy, lowering prices and ending the war in Iran.
The survey, conducted Dec. 4 through Dec. 8 and with a margin of error of plus or minus 3.1%, found that 48% of the public thinks banning stock trades by public officials should be a top priority of the new Democratic Congress. That's followed by growing the economy at 46%, lowering prices at 42% and ending military action in Iran at 41%.
"A ban on politician stock trading is the perfect encapsulation of where the public stands in an economy where people are struggling and an environment where they see elites thriving,'' said Jay Campbell, partner at Hart Associates, the Democratic pollster for the survey. "This isn't the only element of corruption they see in society, but, to most people, it's a clear and egregious one."
With public support growing for a stock ban for government officials, the issue has gained traction in Congress lately. More than 50 newly elected House Democrats signed a letter in November calling on Democratic leadership to adopt a rule that would prevent stock ownership. And Republicans have been trying to push through legislation to ban it in the waning days of the 119th Congress — though time appears to be running out on those efforts.
The widespread public support for the trading ban looks to be tied closely with growing focus by the public on government corruption. The survey found a 43% plurality of registered voters saying the Trump administration is their biggest area of concern when it comes to corruption. That's driven by 77% of Democrats who feel that way, alongside 44% of independents and 10% of Republicans.
The Democratic Party took second spot on the list of top areas of corruption concern. It was the top choice of Republicans. Congress was third among all respondents, the media was fourth and the U.S. justice system ranked fifth, followed by the Republican Party.
"It's easy to ding Congress — they have such low trust and low approval no matter which party is in control," said Micah Roberts, partner at Public Opinion Strategies, the Republican pollster for the survey.
Read the full survey results here.
In the wake of the congressional election where Democrats roundly trounced the Republicans, President Donald Trump's net approval fell to its lowest level yet of any CNBC survey during his two terms. The survey found 39% of the public approving of the overall job Trump is doing as president, compared with 60% disapproving. That compares with a 40% approval in the prior survey and 60% disapproving.
The president's net economic approval rose slightly, with 37% approving and 62% disapproving, up from 34%-65% in the October survey. But on specific issues, the president's net approval hit new lows for his handling of inflation, the Iran war and immigration. Americans disapprove of the president's handling of artificial intelligence — the first time the question has been asked — by a 60% to 31% margin. And the president remains substantially underwater on his signature economic issue of tariffs, with 38% approving and 59% disapproving.
After the biggest congressional wave election in decades, Americans' overall views on the economy have fallen to the lowest level since the U.S. emerged from the pandemic in 2023. Just 18% of registered voters are optimistic about the economy now and for the future, compared with 64% who are pessimistic about both. That represents a 20-point increase in pessimism since the beginning of the president's second term. There was a modest increase in optimism among Democrats, likely linked to the election results. But Republicans and independents remain just about as gloomy as they had been.
The survey found 37% believe the Democratic victory in the election represents "the right kind of change" while 31% say it's the "wrong kind of change." An equal 31% say they don't expect much change at all.
About a third of respondents believe their wages will increase in the next year, about equal to the prior survey. Before the pandemic, the percentage ran at or above 40%, suggesting a persistent downward shift in wage expectations that could underpin some of the persistent economic pessimism. Sixty percent forecast that their wages will stay about the same, with just 7% saying they will decline. And 42% see their home prices increasing in the next year, about on par with the average over the past several years — one of the economic bright spots in the survey.
Recent equity market declines look to have made respondents less confident in the stock market. Just 43% say now is a good time to invest in stocks, the lowest level since April 2025, when stocks sharply fell after Trump imposed sweeping tariffs on U.S. trading partners.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/11/government-stock-trading-ban-cnbc-survey.html",
    publishedAt: "2026-12-11T14:01:23+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "oil-price-falls-to-lowest-since-august-o-cb065d98",
    title: "Oil price falls to lowest since August on US-Iran war peace hopes",
    titleJa: "Oil price falls to lowest since August on US-Iran war peace hopes",
    summaryJa: "Benchmark oil prices fall after events in US and Israel prompt hopes of an easing to hostilities in the Middle East.",
    bodyOriginal: `Oil price falls to lowest since August on US-Iran war peace hopes
- Published
Oil prices have fallen sharply to their lowest levels since August on hopes of a resolution to the Iran war, which has disrupted global energy supplies.
The price of Brent crude sank 6% at one point on Friday to below $85 a barrel following a US congress vote to curb the conflict in the Middle East, and the toppling of Benjamin Netanyahu as Israel's prime minister.
Despite the fall, oil still remains above the level of about $72 it stood at before the war began.
Meanwhile, global stocks fell on Friday, with concerns about returns on AI investments hitting shares in Asia.
The slide in oil prices came after the US House of Representatives backed a resolution on Thursday seeking to stop the US-Israeli war on Iran unless Congress authorises hostilities.
The removal of Netanyahu as Israel's prime minister by former army chief Gadi Eisenkot was also a factor in pushing oil lower.
Analysts said Eisenkot's more restrained style could mean a step back from his predecessor's frequent calls to renew strikes on Iran.
Chris Beauchamp, chief market analyst at IG, said: "The coalition of Trump and Netanyahu that began the war has been neutered by elections in both countries, raising hopes that some kind of lasting deal can be reached."
The International Energy Agency (IEA) has predicted that demand for oil next year will remain "well below" 2025 due to the supply disruptions through the key Strait of Hormuz waterway, which have been caused by the war.
The slump in oil prices hit shares in UK energy giants BP and Shell. They both fell about 4% and helped to pull the UK's FTSE 100 index down 1%.
Stock markets in general were lower with worries over rising interest rates and ongoing uncertainity over the level of AI investment.
Susannah Streeter, chief investment strategist at Wealth Club, said: "The Santa rally has hit the skids, with risk-off sentiment spreading across markets."
As well as lower oil prices hitting energy stocks, she said the latest figures on the UK economy suggested momentum was "fading".
"The prospect of further increases in borrowing costs next year won't have helped, with markets pricing in another quarter-point hike from the Bank of England by February, and the Fed signalling at least two more increases in the US," she said.
Earlier on Friday some Asian markets had seen big falls on continuing AI concerns, with South Korea's tech-heavy Kospi dropping 5.4% while Japan's Nikkei lost 3.8%.
Shares in tech and AI-related stocks have been sliding in recent weeks on concerns over whether some of the firms will be able to make a return on the huge amounts being invested.
There were continuing troubles at chip design giant Nvidia this week, with recently reinstated chief executive Jensen Huang being fiercely criticised by US lawmakers over security questions they felt had been unanswered.
Nvidia-backed Nscale said on Wednesday that it was pausing work at its West Virginia data centre while it sought further funds for the project, exacerbating investor concerns about AI profitability.
In addition, the US interest rate rise on Wednesday sparked concerns there could be more hikes in the pipeline, meaning increased borrowing costs for technology firms that have heavy debt piles.`,
    bodyJa: `Oil price falls to lowest since August on US-Iran war peace hopes
- Published
Oil prices have fallen sharply to their lowest levels since August on hopes of a resolution to the Iran war, which has disrupted global energy supplies.
The price of Brent crude sank 6% at one point on Friday to below $85 a barrel following a US congress vote to curb the conflict in the Middle East, and the toppling of Benjamin Netanyahu as Israel's prime minister.
Despite the fall, oil still remains above the level of about $72 it stood at before the war began.
Meanwhile, global stocks fell on Friday, with concerns about returns on AI investments hitting shares in Asia.
The slide in oil prices came after the US House of Representatives backed a resolution on Thursday seeking to stop the US-Israeli war on Iran unless Congress authorises hostilities.
The removal of Netanyahu as Israel's prime minister by former army chief Gadi Eisenkot was also a factor in pushing oil lower.
Analysts said Eisenkot's more restrained style could mean a step back from his predecessor's frequent calls to renew strikes on Iran.
Chris Beauchamp, chief market analyst at IG, said: "The coalition of Trump and Netanyahu that began the war has been neutered by elections in both countries, raising hopes that some kind of lasting deal can be reached."
The International Energy Agency (IEA) has predicted that demand for oil next year will remain "well below" 2025 due to the supply disruptions through the key Strait of Hormuz waterway, which have been caused by the war.
The slump in oil prices hit shares in UK energy giants BP and Shell. They both fell about 4% and helped to pull the UK's FTSE 100 index down 1%.
Stock markets in general were lower with worries over rising interest rates and ongoing uncertainity over the level of AI investment.
Susannah Streeter, chief investment strategist at Wealth Club, said: "The Santa rally has hit the skids, with risk-off sentiment spreading across markets."
As well as lower oil prices hitting energy stocks, she said the latest figures on the UK economy suggested momentum was "fading".
"The prospect of further increases in borrowing costs next year won't have helped, with markets pricing in another quarter-point hike from the Bank of England by February, and the Fed signalling at least two more increases in the US," she said.
Earlier on Friday some Asian markets had seen big falls on continuing AI concerns, with South Korea's tech-heavy Kospi dropping 5.4% while Japan's Nikkei lost 3.8%.
Shares in tech and AI-related stocks have been sliding in recent weeks on concerns over whether some of the firms will be able to make a return on the huge amounts being invested.
There were continuing troubles at chip design giant Nvidia this week, with recently reinstated chief executive Jensen Huang being fiercely criticised by US lawmakers over security questions they felt had been unanswered.
Nvidia-backed Nscale said on Wednesday that it was pausing work at its West Virginia data centre while it sought further funds for the project, exacerbating investor concerns about AI profitability.
In addition, the US interest rate rise on Wednesday sparked concerns there could be more hikes in the pipeline, meaning increased borrowing costs for technology firms that have heavy debt piles.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c3vg2qy2v857o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-11T13:53:36+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d6da/live/f7404750-f55b-11f1-a3b0-edb0cfb0b68a.jpg",
    readTime: 8,
  },
  {
    id: "drivers-charged-up-to-12p-more-per-litre-b81bb913",
    title: "Drivers charged up to 12p more per litre for petrol in 'blackspots'",
    titleJa: "Drivers charged up to 12p more per litre for petrol in 'blackspots'",
    summaryJa: "The competition regulator said garages charged more in areas where there were fewer retailers competing.",
    bodyOriginal: `Drivers charged up to 12p more per litre for petrol in 'blackspots'
- Published
Drivers are being charged 10 to 12 pence more per litre of petrol in parts of the country with fewer retailers to choose from, the competition regulator has warned.
The Competition and Markets Authority (CMA) found retailers are setting higher prices in some "blackspots" where there are fewer options for drivers, describing it as a "postcode lottery".
The regulator said some drivers could save up to £200 per year by using fuel price comparison tools.
Motoring organisation the AA said the report was a "devastating indictment" of how the industry operated.
Another motoring organisation, the RAC, said the findings were "disappointing", especially given the ongoing squeeze on household budgets.
Gordon Balmer, executive Director of the Petrol Retailers Association, said different retailers face "differing commercial circumstances".
"Many smaller, rural forecourts face higher operating costs and lower sales volumes, whilst providing vital facilities to the communities they serve, including access to fuel, food and local employment," he said.
Balmer added that profit margins should "not be viewed in isolation or mistaken for overall profitability" and that retailers are facing significant pressures themselves, such as higher employment costs, business rates and energy bills.
Chancellor John Healey said he was "really concerned" by the CMA's findings, urging drivers to use the government's Fuel Finder service, which monitors live petrol pump prices at a range of retailers, to save money.
"They can save up to £200 a year and… if people do more to shop around it puts more pressure on those retailers to lower prices - as they should," he said.
The RAC and AA have previously criticised retailers for raising petrol and diesel prices quickly, after the outbreak of conflict in the Middle East pushed up the cost of a barrel of oil, but then not reducing prices quickly enough, after wholesale prices fell.
"When families, businesses, are paying so much to fill up their car, driven by the conflict in this region, the war with Iran, it's really concerning that some retailers - by no means all - are not reducing their prices," Healey said.
Oil price falls to lowest since August on US-Iran war peace hopes
- Published53 minutes ago
'Blackspots'
The blackspots - where petrol stations charge higher prices due to weaker competition locally - are dispersed across the country and appear in most regions, rather than being concentrated in one part of the UK.
Some are in remote areas, but they were also found in relatively populated places such as around the Braintree area in Essex, and Hull.
The CMA said differences in costs do not typically drive most of the price differences it found between petrol stations.
It discovered large differences between the prices retailers are charging. That included price disparities within retailers' own national networks, with significant gaps between their cheaper and more expensive sites.
"They are very deliberately setting prices on a hyper-local level, driven by the the intensity, the level of competition that they're facing, and that might come as a surprise to drivers," CMA chief executive Sarah Cardell told the BBC's Today programme.
That means in areas where there is weak competition, retailers have been able to raise prices to boost their profit margins, the CMA said. It added that even supermarkets set their prices depending on local competition.
Cardell said drivers should turn to price comparison services and "shop around and make sure that you're not suffering from an absence of effective competition".
"The power is in your pocket, really," she added.
Drivers regularly using high-priced petrol stations could, on average, save around £200 on petrol or £145 on diesel a year by switching to a cheaper garage within a 10-minute drive, it found.
Though fuel prices saw a record fall in November, they remain higher than before the outbreak of the Iran war earlier this year, which sent oil and gas prices soaring.
Driving home for Christmas
With many drivers set to travel across the UK to meet family and friends for Christmas, Cardell said "you can save a considerable amount".
"Don't just go to the the first forecourt that you get to. Plan your route. Look at the cheapest station along that journey," she added.
The RAC's Simon Williams added that one "top tip" was not to only fill your car close to where you live.
Get in touch
Have you been affected by fuel price blackspots?
- Published28 September
- Published3 December`,
    bodyJa: `Drivers charged up to 12p more per litre for petrol in 'blackspots'
- Published
Drivers are being charged 10 to 12 pence more per litre of petrol in parts of the country with fewer retailers to choose from, the competition regulator has warned.
The Competition and Markets Authority (CMA) found retailers are setting higher prices in some "blackspots" where there are fewer options for drivers, describing it as a "postcode lottery".
The regulator said some drivers could save up to £200 per year by using fuel price comparison tools.
Motoring organisation the AA said the report was a "devastating indictment" of how the industry operated.
Another motoring organisation, the RAC, said the findings were "disappointing", especially given the ongoing squeeze on household budgets.
Gordon Balmer, executive Director of the Petrol Retailers Association, said different retailers face "differing commercial circumstances".
"Many smaller, rural forecourts face higher operating costs and lower sales volumes, whilst providing vital facilities to the communities they serve, including access to fuel, food and local employment," he said.
Balmer added that profit margins should "not be viewed in isolation or mistaken for overall profitability" and that retailers are facing significant pressures themselves, such as higher employment costs, business rates and energy bills.
Chancellor John Healey said he was "really concerned" by the CMA's findings, urging drivers to use the government's Fuel Finder service, which monitors live petrol pump prices at a range of retailers, to save money.
"They can save up to £200 a year and… if people do more to shop around it puts more pressure on those retailers to lower prices - as they should," he said.
The RAC and AA have previously criticised retailers for raising petrol and diesel prices quickly, after the outbreak of conflict in the Middle East pushed up the cost of a barrel of oil, but then not reducing prices quickly enough, after wholesale prices fell.
"When families, businesses, are paying so much to fill up their car, driven by the conflict in this region, the war with Iran, it's really concerning that some retailers - by no means all - are not reducing their prices," Healey said.
Oil price falls to lowest since August on US-Iran war peace hopes
- Published53 minutes ago
'Blackspots'
The blackspots - where petrol stations charge higher prices due to weaker competition locally - are dispersed across the country and appear in most regions, rather than being concentrated in one part of the UK.
Some are in remote areas, but they were also found in relatively populated places such as around the Braintree area in Essex, and Hull.
The CMA said differences in costs do not typically drive most of the price differences it found between petrol stations.
It discovered large differences between the prices retailers are charging. That included price disparities within retailers' own national networks, with significant gaps between their cheaper and more expensive sites.
"They are very deliberately setting prices on a hyper-local level, driven by the the intensity, the level of competition that they're facing, and that might come as a surprise to drivers," CMA chief executive Sarah Cardell told the BBC's Today programme.
That means in areas where there is weak competition, retailers have been able to raise prices to boost their profit margins, the CMA said. It added that even supermarkets set their prices depending on local competition.
Cardell said drivers should turn to price comparison services and "shop around and make sure that you're not suffering from an absence of effective competition".
"The power is in your pocket, really," she added.
Drivers regularly using high-priced petrol stations could, on average, save around £200 on petrol or £145 on diesel a year by switching to a cheaper garage within a 10-minute drive, it found.
Though fuel prices saw a record fall in November, they remain higher than before the outbreak of the Iran war earlier this year, which sent oil and gas prices soaring.
Driving home for Christmas
With many drivers set to travel across the UK to meet family and friends for Christmas, Cardell said "you can save a considerable amount".
"Don't just go to the the first forecourt that you get to. Plan your route. Look at the cheapest station along that journey," she added.
The RAC's Simon Williams added that one "top tip" was not to only fill your car close to where you live.
Get in touch
Have you been affected by fuel price blackspots?
- Published28 September
- Published3 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cky97rvwd9eyo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-11T13:47:05+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9598/live/bd17bb50-f4f5-11f1-8ada-9d5f32ac7284.jpg",
    readTime: 10,
  },
  {
    id: "bill-gates-says-cyberattacks-will-be-hap-7531dff6",
    title: "Bill Gates says cyberattacks will be ‘happening every week’ as AI proliferates",
    titleJa: "Bill Gates says cyberattacks will be ‘happening every week’ as AI proliferates",
    summaryJa: "The warning from Microsoft's co-founder comes as more leaders in the tech industry propose AI regulation.",
    bodyOriginal: `Bill Gates foresees cyberattacks on a weekly basis in the next year as hackers tap increasingly sophisticated artificial intelligence models, the Microsoft co-founder told Andrew Ross Sorkin on CNBC's "Squawk Box."
In an interview that aired on Friday, Gates said he recently told people in Washington, D.C., that security incidents might lead to businesses losing data or even shutting down. Gates recommended, in a letter to Congress last week, ways for the U.S. government to regulate AI, while also describing ways the technology can help.
"A lot of my conversation was making them aware that this is not doom marketing," Gates said. "This is not exaggerating the power of these products."
The warning comes as tech leaders get more aggressive in their calls for regulating AI, even as the technology drives historic growth in the buildout of infrastructure and the sales of new software and tools.
Brad Smith, Microsoft's president and vice chair, wrote in a blog post this week that AI agents have given individual attackers the capability that only nation-states had two years ago. The number of undisclosed vulnerabilities tripled in the third quarter from a year ago, after Anthropic, Google and OpenAI released cybersecurity models. Hackers now exploit flaws before patches become available, Google said in March.
"In the next year, the amount of cyberattacks will be at a heightened level," Gates said. "There'll be something happening every week."
DoorDash, Nestle and NRG Energy are among the companies to report incidents in December.
Gates also reflected on his relationship with former Berkshire Hathaway CEO Warren Buffett, who died on Dec. 1, at age 96. Gates said he learned as much from the investor as he did from anyone other than his parents. Buffett donated over $47 billion to the nonprofit Gates Foundation, where Gates is chair.
"Because we save lives for a few thousand dollars per life, that's tens of millions of lives that were saved because of his generosity," Gates said. "Now the three kids have the responsibility to give his estate away."
Gates said he and Buffett discussed their health in January. Then the U.S. Justice Department released new documents related to late sex offender Jeffrey Epstein that mentioned Gates and the Gates Foundation, prompting the charity to order an external review. Gates agreed to go before the House Committee on Oversight and Government Reform.
"I said, 'Hey, I'm going to go do this congressional interview,' and he didn't want to be called," Gates told Sorkin. Gates said that about a week after the June interview with the House, he went to Omaha, Nebraska, and talked to Buffett "for over three hours, and it was fantastic."
Gates said he also visited Buffett in October, bringing photos of fun things they had done.
"It's a real shame not to have his unbelievable wisdom," he said. "I've never met anyone close to Warren."
WATCH: Bill Gates departs after closed-door House testimony on Epstein ties`,
    bodyJa: `Bill Gates foresees cyberattacks on a weekly basis in the next year as hackers tap increasingly sophisticated artificial intelligence models, the Microsoft co-founder told Andrew Ross Sorkin on CNBC's "Squawk Box."
In an interview that aired on Friday, Gates said he recently told people in Washington, D.C., that security incidents might lead to businesses losing data or even shutting down. Gates recommended, in a letter to Congress last week, ways for the U.S. government to regulate AI, while also describing ways the technology can help.
"A lot of my conversation was making them aware that this is not doom marketing," Gates said. "This is not exaggerating the power of these products."
The warning comes as tech leaders get more aggressive in their calls for regulating AI, even as the technology drives historic growth in the buildout of infrastructure and the sales of new software and tools.
Brad Smith, Microsoft's president and vice chair, wrote in a blog post this week that AI agents have given individual attackers the capability that only nation-states had two years ago. The number of undisclosed vulnerabilities tripled in the third quarter from a year ago, after Anthropic, Google and OpenAI released cybersecurity models. Hackers now exploit flaws before patches become available, Google said in March.
"In the next year, the amount of cyberattacks will be at a heightened level," Gates said. "There'll be something happening every week."
DoorDash, Nestle and NRG Energy are among the companies to report incidents in December.
Gates also reflected on his relationship with former Berkshire Hathaway CEO Warren Buffett, who died on Dec. 1, at age 96. Gates said he learned as much from the investor as he did from anyone other than his parents. Buffett donated over $47 billion to the nonprofit Gates Foundation, where Gates is chair.
"Because we save lives for a few thousand dollars per life, that's tens of millions of lives that were saved because of his generosity," Gates said. "Now the three kids have the responsibility to give his estate away."
Gates said he and Buffett discussed their health in January. Then the U.S. Justice Department released new documents related to late sex offender Jeffrey Epstein that mentioned Gates and the Gates Foundation, prompting the charity to order an external review. Gates agreed to go before the House Committee on Oversight and Government Reform.
"I said, 'Hey, I'm going to go do this congressional interview,' and he didn't want to be called," Gates told Sorkin. Gates said that about a week after the June interview with the House, he went to Omaha, Nebraska, and talked to Buffett "for over three hours, and it was fantastic."
Gates said he also visited Buffett in October, bringing photos of fun things they had done.
"It's a real shame not to have his unbelievable wisdom," he said. "I've never met anyone close to Warren."
WATCH: Bill Gates departs after closed-door House testimony on Epstein ties`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/11/bill-gates-cyberattacks-warning.html",
    publishedAt: "2026-12-11T13:32:37+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 7,
  },
  {
    id: "uk-economy-stalls-in-october-but-overall-5012e8dd",
    title: "UK economy stalls in October but overall growth robust",
    titleJa: "UK economy stalls in October but overall growth robust",
    summaryJa: "The economy failed to grow in October, which was weaker than analysts had expected.",
    bodyOriginal: `UK economy stalls in October but overall growth robust
- Published
The UK economy grew "robustly" in the three months to October despite stagnating at the end of the period, according to the latest official figures.
The economy saw zero growth in October when a rise in output in the production and construction sectors was offset by a decline in the dominant services sector, the Office for National Statistics said, external.
In the three months to October, which is seen as a less volatile figure, the economy grew by 0.6% compared with the previous three months.
Liz McKeown, ONS director of economic statistics, said the economy had been given a boost by AI, "with computer programming and consultancy among the biggest contributors to overall growth".
"The economy grew robustly in the latest three months, although the pace eased slightly," she added.
October's figure was weaker than expected - with most analysts expecting 0.1% growth - and followed an expansion of 0.2% in September.
Chancellor John Healey said that the figures confirmed "the pressures on the UK economy from continued global uncertainties", and that families and businesses were feeling squeezed too.
However, he added that "despite global economic shocks, Britain's economy has shown real resilience this year".
What's happening to the UK economy and how does it affect you?
- Published5 hours ago
Sanjay Raja, Deutsche Bank's chief UK economist, said the economy "took a breather" in October, but added that the latest figures did not represent "the start of a stalling economy".
He said recent economic surveys suggested the UK economy "goes into the new year with more momentum than many expected".
However, Yael Selfin, chief economist at KPMG, said the lack of growth in October suggests that the economy "is losing momentum" as households' finances come under increasing pressure.
Household spending growth is likely to slow down as inflation rises above 4%, people come off cheaper fixed-rate mortgages, and hiring remains subdued, she said.
Despite the US-Iran war sending fuel and energy prices up, the UK economy has been surprisingly resilient, with the services sector helping to boost the numbers overall.
However, a sharp rise in energy bills in January is expected to push the pace of general price rises higher, which could weigh on growth.
James Smith, chief UK Economist at investment bank ING, said a lot of the UK's solid economic performance was "down to AI".
"Everything that kind of feeds into that AI ecosystem is doing well and that's helped the UK economy this year," he told the BBC's Today programme.
British AI-related services expanded by 2.2% in the three months to October compared with 0.4% growth for the rest of services, according to the ONS.
In October alone, the AI-linked sectors grew by 1.1% while the rest of services shrank slightly.
The Organisation of Economic Co-operation and Development (OECD) last week raised its prediction for UK growth in 2027 to 1.2%, up from its 1.0% forecast in September, in part due to investment in artificial intelligence.
Investors are now betting on the Bank of England increasing interest rates again next week after raising borrowing costs in November.
Rob Wood, chief UK economist at Pantheon Macroeconomics, said the "small miss" in October's growth figure was not enough to stop the Bank raising rates next week.
However, he said the news made the Bank's Monetary Policy Committee "more likely to temper market expectations of further hikes next year".
Wood predicted that growth would slow in the final three months of the year and into the next three months as higher interest rates "bite".
Get in touch
Do you have any views, comments or questions about this story?`,
    bodyJa: `UK economy stalls in October but overall growth robust
- Published
The UK economy grew "robustly" in the three months to October despite stagnating at the end of the period, according to the latest official figures.
The economy saw zero growth in October when a rise in output in the production and construction sectors was offset by a decline in the dominant services sector, the Office for National Statistics said, external.
In the three months to October, which is seen as a less volatile figure, the economy grew by 0.6% compared with the previous three months.
Liz McKeown, ONS director of economic statistics, said the economy had been given a boost by AI, "with computer programming and consultancy among the biggest contributors to overall growth".
"The economy grew robustly in the latest three months, although the pace eased slightly," she added.
October's figure was weaker than expected - with most analysts expecting 0.1% growth - and followed an expansion of 0.2% in September.
Chancellor John Healey said that the figures confirmed "the pressures on the UK economy from continued global uncertainties", and that families and businesses were feeling squeezed too.
However, he added that "despite global economic shocks, Britain's economy has shown real resilience this year".
What's happening to the UK economy and how does it affect you?
- Published5 hours ago
Sanjay Raja, Deutsche Bank's chief UK economist, said the economy "took a breather" in October, but added that the latest figures did not represent "the start of a stalling economy".
He said recent economic surveys suggested the UK economy "goes into the new year with more momentum than many expected".
However, Yael Selfin, chief economist at KPMG, said the lack of growth in October suggests that the economy "is losing momentum" as households' finances come under increasing pressure.
Household spending growth is likely to slow down as inflation rises above 4%, people come off cheaper fixed-rate mortgages, and hiring remains subdued, she said.
Despite the US-Iran war sending fuel and energy prices up, the UK economy has been surprisingly resilient, with the services sector helping to boost the numbers overall.
However, a sharp rise in energy bills in January is expected to push the pace of general price rises higher, which could weigh on growth.
James Smith, chief UK Economist at investment bank ING, said a lot of the UK's solid economic performance was "down to AI".
"Everything that kind of feeds into that AI ecosystem is doing well and that's helped the UK economy this year," he told the BBC's Today programme.
British AI-related services expanded by 2.2% in the three months to October compared with 0.4% growth for the rest of services, according to the ONS.
In October alone, the AI-linked sectors grew by 1.1% while the rest of services shrank slightly.
The Organisation of Economic Co-operation and Development (OECD) last week raised its prediction for UK growth in 2027 to 1.2%, up from its 1.0% forecast in September, in part due to investment in artificial intelligence.
Investors are now betting on the Bank of England increasing interest rates again next week after raising borrowing costs in November.
Rob Wood, chief UK economist at Pantheon Macroeconomics, said the "small miss" in October's growth figure was not enough to stop the Bank raising rates next week.
However, he said the news made the Bank's Monetary Policy Committee "more likely to temper market expectations of further hikes next year".
Wood predicted that growth would slow in the final three months of the year and into the next three months as higher interest rates "bite".
Get in touch
Do you have any views, comments or questions about this story?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c34gnyrvexzpo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-11T10:07:51+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/56f5/live/e70b9530-f554-11f1-a177-cdd300155b36.jpg",
    readTime: 9,
  },
  {
    id: "why-packaging-is-becoming-collectable-2e6159c3",
    title: "Why packaging is becoming collectable",
    titleJa: "Why packaging is becoming collectable",
    summaryJa: "Packaging is becoming more elaborate as shoppers look for something to keep or to show off online.",
    bodyOriginal: `Why packaging is becoming collectable
- Published
Steve Goodman and his team at novelty biscuit tin company Silver Crane won't be getting much of a break around Christmas.
Not only is it their busiest time of year, but they also need to get back to work on the new tin designs for Christmas 2027.
"I lose my mind in terms of where we are sometimes. We typically start looking at Christmas the following year from February onwards - so in February 2026, we'd have started on Christmas 2027," says Goodman.
He's based at the company's Hampshire head office, in the south of England.
Goodman has spent 22 years working at the business founded by his parents, Anne and Julian. He's the sales director, while his brother, Rob, runs operations.
A third brother, Jamie, is based in Hong Kong where the tins are made.
"To develop this product takes a lot of time. As we work really far ahead for the following year, while finishing all the deliveries for this year as well, it's a double whammy," he adds.
By the end of this year, Silver Crane will have shipped over 10 million tins to end up on store shelves all over the world - in stores like M&S, Aldi, Costco and Harrods.
Goodman says the expectations for new designs, which are made in the UK, rise higher each year.
Silver Crane's repertoire is already vast. Think tins fashioned as cars complete with moving wheels, rotating lanterns, tins that light up and even ones that project images around a room, paint by numbers tins that can be decorated at home, tins that house fully working clocks, and tins with two panels that open out for repurposing as Christmas dioramas.
Silver Crane also claims to be the first to have brought out the musical carousel style tin, as well as tins that light up.
"Every year, every retailer is doing something special and something different that has to be better than what's been seen before and provide really great value. If you're going to have a gift proposition, then it better do something better than what people can just buy every day anyway," reasons Goodman.
Alongside cardboard mockups and clay modeling, Silver Crane has also incorporated advanced 3D computer graphics and engineering-grade 3D printing into its design development process.
The decorative packaging market was worth $11.3bn (around £8.5bn) in 2025 and is set to expand to $18.2bn (around £13.8bn) by 2034, according to Prismane Consulting, external.
That's being driven by not just an insatiable appetite for biscuits - although that is a growing market too - but a range of trends like influencer marketing, as the rise of influencer unboxing videos have created a demand for fancier packaging that looks good on camera.
Brands have also been looking for reasons to turn standard products into premium items that they can charge higher prices for.
Meanwhile, packaging that is reusable in the home helps brands meet their sustainability targets, as they can record generating smaller amounts of disposable packaging.
For brands, it's also a marketing tactic that creates a buzz, as McKinsey analysts point out.
"Even if it's just over a short period of time, because if the product runs out and consumers cannot get the tin or special gifting product that they wanted, it creates extra buzz and it only makes it more desirable," says Ann Grimmelt, a senior expert in the company's consumer goods practice.
Fellow McKinsey analyst Daniel Nordigaarden, a paper and packaging industry expert, observes that the trend is also limited by sector.
"There will probably be select use cases in food, beauty, personal care, and home care, but I don't think it would be across the board," says Nordigaarden.
YiaYia and Friends is a premium olive oil brand built pretty much entirely around distinctive packaging that is designed to be used again. Its glass bottles are decorated with oversized cartoon eyes that are meant to be that of the fictional "YiaYia" Greek grandmother character that is the centre of the brand.
It may be no surprise, then, that the business is actually a spin off venture of a Greek design agency, Beetroot, which specialises in innovative packaging imagery and concepts. The agency had pitched a similar idea to a client in 2019 who said it was too bold.
The founders then decided to use the idea themselves as a gift for clients. One of them had an olive grove in Crete, and found a partner there to harvest the fruit and produce olive oil. The clients loved it, and Beetroot realised their quirky gift idea could have commercial value. The bottles come from Crete as well.
YiaYia and Friends' marketing director, Philipp Hieslmair, says the high end design puts the products into the gifting category, and are a strong alternative to items like wine or chocolate.
"It's our competitive edge. We think of it as a living exhibition on your supermarket shelf, and I think people like that because it's always surprising," says Hieslmair. He is based in Vienna, and joined YiaYia and Friends after being a client of Beetroot's.
"If we develop a product, we ask, is it a product that we can package in a way that you could reuse the packaging? Are people willing to pay a premium for it?"
Sylvia Tillman is someone who keeps reusable tins long after the original item she bought has been used.
Her collection of around 20 includes tins from coffee, tea, biscuits, porridge oats, chocolate and even socks. She even has a commemorative tin from the Scottish department store Jenners before it closed in 2020.
Tillman ends up using the tins to store dry foods like seeds and nuts. The individual designs help her remember what's inside.
She says that she's even bought items that have come in a reusable tin because she liked the look of the tin, not because she actually needed the item.
"I bought a tin with a packet of Clipper tea in it. Obviously, the tea on its own was much cheaper. But then if I were to buy a tin on its own somewhere like Lakeland, I would also pay a certain amount," says Tillman, 58, who runs a trauma releasing exercise practice in Ramsgate.
"I don't know how many people buy these tins and then throw them away, but if you reuse them and don't buy storage tins from places like Lakeland or Ikea, I think that is just genius."
Tillman might be a rare exception as a customer who likes to buy items in reusable tins for no special reason, as McKinsey's Grimmelt notes that the opportunity for brands remains largely in gifting and special occasions, rather than year round purchases.
Goodman says that his company's elaborate tins have to justify their expense.
"It's got to have an after use. Whether that's just something that looks really nice in the home, or whether it does something else that might entertain the kids, or be something to talk about."
Related topics
Technology of Business
- Published25 September
- Published1 October
- Published30 September`,
    bodyJa: `Why packaging is becoming collectable
- Published
Steve Goodman and his team at novelty biscuit tin company Silver Crane won't be getting much of a break around Christmas.
Not only is it their busiest time of year, but they also need to get back to work on the new tin designs for Christmas 2027.
"I lose my mind in terms of where we are sometimes. We typically start looking at Christmas the following year from February onwards - so in February 2026, we'd have started on Christmas 2027," says Goodman.
He's based at the company's Hampshire head office, in the south of England.
Goodman has spent 22 years working at the business founded by his parents, Anne and Julian. He's the sales director, while his brother, Rob, runs operations.
A third brother, Jamie, is based in Hong Kong where the tins are made.
"To develop this product takes a lot of time. As we work really far ahead for the following year, while finishing all the deliveries for this year as well, it's a double whammy," he adds.
By the end of this year, Silver Crane will have shipped over 10 million tins to end up on store shelves all over the world - in stores like M&S, Aldi, Costco and Harrods.
Goodman says the expectations for new designs, which are made in the UK, rise higher each year.
Silver Crane's repertoire is already vast. Think tins fashioned as cars complete with moving wheels, rotating lanterns, tins that light up and even ones that project images around a room, paint by numbers tins that can be decorated at home, tins that house fully working clocks, and tins with two panels that open out for repurposing as Christmas dioramas.
Silver Crane also claims to be the first to have brought out the musical carousel style tin, as well as tins that light up.
"Every year, every retailer is doing something special and something different that has to be better than what's been seen before and provide really great value. If you're going to have a gift proposition, then it better do something better than what people can just buy every day anyway," reasons Goodman.
Alongside cardboard mockups and clay modeling, Silver Crane has also incorporated advanced 3D computer graphics and engineering-grade 3D printing into its design development process.
The decorative packaging market was worth $11.3bn (around £8.5bn) in 2025 and is set to expand to $18.2bn (around £13.8bn) by 2034, according to Prismane Consulting, external.
That's being driven by not just an insatiable appetite for biscuits - although that is a growing market too - but a range of trends like influencer marketing, as the rise of influencer unboxing videos have created a demand for fancier packaging that looks good on camera.
Brands have also been looking for reasons to turn standard products into premium items that they can charge higher prices for.
Meanwhile, packaging that is reusable in the home helps brands meet their sustainability targets, as they can record generating smaller amounts of disposable packaging.
For brands, it's also a marketing tactic that creates a buzz, as McKinsey analysts point out.
"Even if it's just over a short period of time, because if the product runs out and consumers cannot get the tin or special gifting product that they wanted, it creates extra buzz and it only makes it more desirable," says Ann Grimmelt, a senior expert in the company's consumer goods practice.
Fellow McKinsey analyst Daniel Nordigaarden, a paper and packaging industry expert, observes that the trend is also limited by sector.
"There will probably be select use cases in food, beauty, personal care, and home care, but I don't think it would be across the board," says Nordigaarden.
YiaYia and Friends is a premium olive oil brand built pretty much entirely around distinctive packaging that is designed to be used again. Its glass bottles are decorated with oversized cartoon eyes that are meant to be that of the fictional "YiaYia" Greek grandmother character that is the centre of the brand.
It may be no surprise, then, that the business is actually a spin off venture of a Greek design agency, Beetroot, which specialises in innovative packaging imagery and concepts. The agency had pitched a similar idea to a client in 2019 who said it was too bold.
The founders then decided to use the idea themselves as a gift for clients. One of them had an olive grove in Crete, and found a partner there to harvest the fruit and produce olive oil. The clients loved it, and Beetroot realised their quirky gift idea could have commercial value. The bottles come from Crete as well.
YiaYia and Friends' marketing director, Philipp Hieslmair, says the high end design puts the products into the gifting category, and are a strong alternative to items like wine or chocolate.
"It's our competitive edge. We think of it as a living exhibition on your supermarket shelf, and I think people like that because it's always surprising," says Hieslmair. He is based in Vienna, and joined YiaYia and Friends after being a client of Beetroot's.
"If we develop a product, we ask, is it a product that we can package in a way that you could reuse the packaging? Are people willing to pay a premium for it?"
Sylvia Tillman is someone who keeps reusable tins long after the original item she bought has been used.
Her collection of around 20 includes tins from coffee, tea, biscuits, porridge oats, chocolate and even socks. She even has a commemorative tin from the Scottish department store Jenners before it closed in 2020.
Tillman ends up using the tins to store dry foods like seeds and nuts. The individual designs help her remember what's inside.
She says that she's even bought items that have come in a reusable tin because she liked the look of the tin, not because she actually needed the item.
"I bought a tin with a packet of Clipper tea in it. Obviously, the tea on its own was much cheaper. But then if I were to buy a tin on its own somewhere like Lakeland, I would also pay a certain amount," says Tillman, 58, who runs a trauma releasing exercise practice in Ramsgate.
"I don't know how many people buy these tins and then throw them away, but if you reuse them and don't buy storage tins from places like Lakeland or Ikea, I think that is just genius."
Tillman might be a rare exception as a customer who likes to buy items in reusable tins for no special reason, as McKinsey's Grimmelt notes that the opportunity for brands remains largely in gifting and special occasions, rather than year round purchases.
Goodman says that his company's elaborate tins have to justify their expense.
"It's got to have an after use. Whether that's just something that looks really nice in the home, or whether it does something else that might entertain the kids, or be something to talk about."
Related topics
Technology of Business
- Published25 September
- Published1 October
- Published30 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cv4g171z0e99o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-11T00:02:31+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a81c/live/84c90310-c234-11f1-bc2e-018d645d8d21.jpg",
    readTime: 10,
  },
  {
    id: "from-christmas-parties-to-leaving-dos-sh-e7087133",
    title: "From Christmas parties to leaving dos: Should you always go to work socials?",
    titleJa: "From Christmas parties to leaving dos: Should you always go to work socials?",
    summaryJa: "Whether it's an informal drink or meal, or an organised work social or Christmas party, spending time with your colleagues outside of work can divide opinion.",
    bodyOriginal: `From Christmas parties to leaving dos: Should you always go to work socials?
- Published
"Drinks after work?" Music to the ears of some, while for others they can't think of anything worse.
Whether it's an informal drink or meal, or an organised work social or Christmas party, spending time with your colleagues outside of work can divide opinion.
Kaya Moran began working as a project manager last year after graduating. She started out through her company's analyst programme where there were several other recent post-grads.
"Everybody was super on board with hanging out, no one really knew each other or what this life was going to look like in corporate America," says the 22-year-old, who lives in New Jersey.
There were social events put on by programme leads which were free to attend, but she and the other analysts often chose to go for after-work drinks together too.
Once she had finished the analyst programme, she started on a different team where she was the youngest member and the only woman.
"It's a different relationship now. I have loved both sets of co-workers but it's easier to socialise when you have the same interests and are of similar age."
'Why do I need to go to a social with you?'
However, Charissa Akinfenwa, 24, who works in social care in London, is not a fan of a work social.
"We spend most of the day together. So it's like, why do I need to go to a social with you?" she says.
While nobody should feel obliged to attend every after-work social, etiquette coach William Hanson says: "If you're a serial-refuser, you may find yourself feeling left out in the office."
He adds that going for coffee with a colleague can arguably "be even more pressurised".
"A busier, more lively environment actually offers you the chance to pop along and show your face for a quick drink, and then make your excuses without disrupting the flow of the evening."
But Charissa says it's possible to bond with colleagues during the working day and has found this to create more meaningful friendships.
'There's so many rules'
When you do go out with workmates, it's not always possible to completely relax, says Kaya.
"You don't want to drink too much, you don't want to leave too early, you don't want to stay too late and you don't want to be too loud.
"There's so many rules and I'm just like, 'oh my goodness!'" she says.
James Thomlinson organises quarterly socials for his company and has moved them out of the pub and into a wider experience or activity instead.
"We've had games socials that were physical or competitive. I'm a big fan of a daytime activity that takes people away from phones, email and alcohol," says James, who's the head of a consultancy.
He says he'd never force a member of staff to come to a social if they didn't want to.
"It's more this is an all-company social, we'd love you there," he says. "The company covers the cost, so money is never a reason not to come. Having daytime activities means people aren't choosing between the team and their family."
Plan which ones to go to
Sarah Cook, director of People Powered HR, says you should never feel pressure to attend a work social.
If you do want to attend but don't want work events to take up a lot of your personal time, her advice is to plan which ones to go to.
"You might decide that once a month or once a quarter you are going to attend something. That is a good way of maintaining your boundaries while still trying to get involved."
If you're worried about socialising at an event, Hanson recommends "sitting or being near colleagues you know and like and then as the evening goes on, you will naturally find yourself talking to new people as groups merge and shift."
He adds: "Use the time as an opportunity to chat to managers and bosses outside of the confines of the office – remember, it's as much about others getting to know you as much as just turning up.
"You may even surprise yourself and enjoy it."
Additional reporting by Yasmin Rufo
Get in touch
Do you enjoy work socials, or avoid them?`,
    bodyJa: `From Christmas parties to leaving dos: Should you always go to work socials?
- Published
"Drinks after work?" Music to the ears of some, while for others they can't think of anything worse.
Whether it's an informal drink or meal, or an organised work social or Christmas party, spending time with your colleagues outside of work can divide opinion.
Kaya Moran began working as a project manager last year after graduating. She started out through her company's analyst programme where there were several other recent post-grads.
"Everybody was super on board with hanging out, no one really knew each other or what this life was going to look like in corporate America," says the 22-year-old, who lives in New Jersey.
There were social events put on by programme leads which were free to attend, but she and the other analysts often chose to go for after-work drinks together too.
Once she had finished the analyst programme, she started on a different team where she was the youngest member and the only woman.
"It's a different relationship now. I have loved both sets of co-workers but it's easier to socialise when you have the same interests and are of similar age."
'Why do I need to go to a social with you?'
However, Charissa Akinfenwa, 24, who works in social care in London, is not a fan of a work social.
"We spend most of the day together. So it's like, why do I need to go to a social with you?" she says.
While nobody should feel obliged to attend every after-work social, etiquette coach William Hanson says: "If you're a serial-refuser, you may find yourself feeling left out in the office."
He adds that going for coffee with a colleague can arguably "be even more pressurised".
"A busier, more lively environment actually offers you the chance to pop along and show your face for a quick drink, and then make your excuses without disrupting the flow of the evening."
But Charissa says it's possible to bond with colleagues during the working day and has found this to create more meaningful friendships.
'There's so many rules'
When you do go out with workmates, it's not always possible to completely relax, says Kaya.
"You don't want to drink too much, you don't want to leave too early, you don't want to stay too late and you don't want to be too loud.
"There's so many rules and I'm just like, 'oh my goodness!'" she says.
James Thomlinson organises quarterly socials for his company and has moved them out of the pub and into a wider experience or activity instead.
"We've had games socials that were physical or competitive. I'm a big fan of a daytime activity that takes people away from phones, email and alcohol," says James, who's the head of a consultancy.
He says he'd never force a member of staff to come to a social if they didn't want to.
"It's more this is an all-company social, we'd love you there," he says. "The company covers the cost, so money is never a reason not to come. Having daytime activities means people aren't choosing between the team and their family."
Plan which ones to go to
Sarah Cook, director of People Powered HR, says you should never feel pressure to attend a work social.
If you do want to attend but don't want work events to take up a lot of your personal time, her advice is to plan which ones to go to.
"You might decide that once a month or once a quarter you are going to attend something. That is a good way of maintaining your boundaries while still trying to get involved."
If you're worried about socialising at an event, Hanson recommends "sitting or being near colleagues you know and like and then as the evening goes on, you will naturally find yourself talking to new people as groups merge and shift."
He adds: "Use the time as an opportunity to chat to managers and bosses outside of the confines of the office – remember, it's as much about others getting to know you as much as just turning up.
"You may even surprise yourself and enjoy it."
Additional reporting by Yasmin Rufo
Get in touch
Do you enjoy work socials, or avoid them?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm62y945g52wo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-11T00:01:36+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/c4e3/live/16008720-f4b4-11f1-adce-d13ac0b54061.jpg",
    readTime: 10,
  },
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

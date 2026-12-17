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
    id: "moderna-merck-say-individualized-cancer-fd6c35f6",
    title: "Moderna, Merck say individualized cancer vaccine showed promising early signs in bladder cancer trial",
    titleJa: "Moderna, Merck say individualized cancer vaccine showed promising early signs in bladder cancer trial",
    summaryJa: "The trial on the Merck and Moderna vaccine will continue as planned until more data mature for a final readout of the treatment regimen's efficacy.",
    bodyOriginal: `Merck and Moderna on Thursday said their experimental personalized cancer vaccine in combination with the immunotherapy Keytruda showed encouraging early signs in a mid-stage trial on patients with an aggressive form of bladder cancer.
Researchers took a planned, early look at the ongoing study and found that the combo showed signs of delaying cancer recurrence – the study's main goal – which gave the companies enough confidence to expand their development program. The safety data of the treatment regimen were consistent with those observed in previous studies.
However, because researchers didn't run a formal statistical test yet, the trial will continue as planned until the companies have enough data for a final readout of the treatment regimen's efficacy. The full data will determine how successful the combo is in the trial on patients with muscle-invasive bladder cancer, which is when the cancer has grown into or through the muscle layer of the bladder wall.
Still, the announcement signals that the mRNA-based vaccine can live up to the companies' hopes of working beyond melanoma. Merck and Moderna plan to submit the combo treatment for regulatory approval in certain melanoma patients after releasing positive late-stage results earlier this year.
Moderna shares jumped roughly 25% in premarket trading, while Merck's stock rose about 4%. Those moves reflect the companies' market caps, as well as the small number of products Moderna currently has on the market.
The approach centers on a bold idea: instead of a one-size-fits-all drug, scientists sequence a patient's tumor to create a custom mRNA shot that teaches their immune system to recognize and destroy specific cancer cells. That promise — backed by recent trial data —has turned the experimental therapy into one of the most hyped prospects in the medical community and on Wall Street, with the potential to transform cancer care and catapult Moderna into a major oncology player.
"We're not telling specific results because it's not public; this is the interim, but it's definitely done what it needs to do at this first analysis," Marjorie Green, Merck's head of oncology clinical development, said in an interview. "And it's amazing because this is the first tumor other than melanoma where we have randomized data, so that's what's so exciting about it."
"We ask everyone to stay tuned … This was the first look, and so we need to continue to look and sort of follow this over time to see what's going on," Green later added.
The study specifically followed patients who had major surgery to remove a deep, aggressive bladder tumor and whose lab results showed a high chance of cancer returning.
Merck and Moderna said there is a clear unmet need for patients with muscle-invasive bladder cancer.
The standard treatment for the cancer is surgery to remove the bladder along with chemotherapy, but half of patients who undergo that procedure will see their disease come back within five years, according to a Merck release.
Newer treatment regimens, particularly Keytruda combined with a targeted cancer drug, Padcev, have recently improved bladder cancer treatment. But the disease remains highly aggressive, leaving a large group of patients who still face a high risk of their cancer coming back, Green said.
More than 635,000 patients each year globally get bladder cancer diagnoses, and some clinical practice guidelines estimate that about a quarter of newly diagnosed cases are muscle-invasive.
In a joint release, Moderna CEO Stéphane Bancel said the results "strengthen our belief in the potential of an individualized mRNA-based therapy to enable a different approach to cancer treatment, designed around the unique biology of each patient's tumor."
Every tumor has a unique set of mutations, even among patients with the same type of cancer. Merck and Moderna's vaccine is designed to target the specific mutations in each patient's tumor rather than using a one-size-fits-all approach. The idea is to train the immune system to recognize and kill those unique cancer markers and then pair that response with Keytruda, which helps the body attack the cancer more effectively.
Merck and Moderna are studying the vaccine in several trials across other tumors, such as non-small cell lung cancer and renal cell carcinoma.
Investors have treated Moderna's stock as a direct bet on its cancer vaccine in 2026. Shares more than doubled in August after the initial late-stage melanoma data on the vaccine with Keytruda — only to tumble about 18% in October when the full results leaked, cooling some of the hype.
Third-quarter earnings in November highlighted the tension behind those swings: Wall Street is pricing Moderna for its cancer pipeline, while seasonal respiratory shots still carry its day-to-day business.`,
    bodyJa: `Merck and Moderna on Thursday said their experimental personalized cancer vaccine in combination with the immunotherapy Keytruda showed encouraging early signs in a mid-stage trial on patients with an aggressive form of bladder cancer.
Researchers took a planned, early look at the ongoing study and found that the combo showed signs of delaying cancer recurrence – the study's main goal – which gave the companies enough confidence to expand their development program. The safety data of the treatment regimen were consistent with those observed in previous studies.
However, because researchers didn't run a formal statistical test yet, the trial will continue as planned until the companies have enough data for a final readout of the treatment regimen's efficacy. The full data will determine how successful the combo is in the trial on patients with muscle-invasive bladder cancer, which is when the cancer has grown into or through the muscle layer of the bladder wall.
Still, the announcement signals that the mRNA-based vaccine can live up to the companies' hopes of working beyond melanoma. Merck and Moderna plan to submit the combo treatment for regulatory approval in certain melanoma patients after releasing positive late-stage results earlier this year.
Moderna shares jumped roughly 25% in premarket trading, while Merck's stock rose about 4%. Those moves reflect the companies' market caps, as well as the small number of products Moderna currently has on the market.
The approach centers on a bold idea: instead of a one-size-fits-all drug, scientists sequence a patient's tumor to create a custom mRNA shot that teaches their immune system to recognize and destroy specific cancer cells. That promise — backed by recent trial data —has turned the experimental therapy into one of the most hyped prospects in the medical community and on Wall Street, with the potential to transform cancer care and catapult Moderna into a major oncology player.
"We're not telling specific results because it's not public; this is the interim, but it's definitely done what it needs to do at this first analysis," Marjorie Green, Merck's head of oncology clinical development, said in an interview. "And it's amazing because this is the first tumor other than melanoma where we have randomized data, so that's what's so exciting about it."
"We ask everyone to stay tuned … This was the first look, and so we need to continue to look and sort of follow this over time to see what's going on," Green later added.
The study specifically followed patients who had major surgery to remove a deep, aggressive bladder tumor and whose lab results showed a high chance of cancer returning.
Merck and Moderna said there is a clear unmet need for patients with muscle-invasive bladder cancer.
The standard treatment for the cancer is surgery to remove the bladder along with chemotherapy, but half of patients who undergo that procedure will see their disease come back within five years, according to a Merck release.
Newer treatment regimens, particularly Keytruda combined with a targeted cancer drug, Padcev, have recently improved bladder cancer treatment. But the disease remains highly aggressive, leaving a large group of patients who still face a high risk of their cancer coming back, Green said.
More than 635,000 patients each year globally get bladder cancer diagnoses, and some clinical practice guidelines estimate that about a quarter of newly diagnosed cases are muscle-invasive.
In a joint release, Moderna CEO Stéphane Bancel said the results "strengthen our belief in the potential of an individualized mRNA-based therapy to enable a different approach to cancer treatment, designed around the unique biology of each patient's tumor."
Every tumor has a unique set of mutations, even among patients with the same type of cancer. Merck and Moderna's vaccine is designed to target the specific mutations in each patient's tumor rather than using a one-size-fits-all approach. The idea is to train the immune system to recognize and kill those unique cancer markers and then pair that response with Keytruda, which helps the body attack the cancer more effectively.
Merck and Moderna are studying the vaccine in several trials across other tumors, such as non-small cell lung cancer and renal cell carcinoma.
Investors have treated Moderna's stock as a direct bet on its cancer vaccine in 2026. Shares more than doubled in August after the initial late-stage melanoma data on the vaccine with Keytruda — only to tumble about 18% in October when the full results leaked, cooling some of the hype.
Third-quarter earnings in November highlighted the tension behind those swings: Wall Street is pricing Moderna for its cancer pipeline, while seasonal respiratory shots still carry its day-to-day business.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/17/cancer-vaccine-moderna-merck-see-positive-signs-in-bladder-cancer.html",
    publishedAt: "2026-12-17T12:49:14+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "tiktok-fined-1-9bn-and-told-to-stop-addi-be523422",
    title: "TikTok fined €1.9bn and told to stop 'addictive features'",
    titleJa: "TikTok fined €1.9bn and told to stop 'addictive features'",
    summaryJa: "The social media platform said it strongly disagreed with the decision and would be appealing.",
    bodyOriginal: `TikTok fined €1.9bn and told to stop 'addictive features'
- Published
TikTok has been fined €1.91bn (£1.6bn) and told to remove "addictive features" such as infinite scroll on its platform in the European Union (EU).
In handing down its biggest fine to date under its laws regulating tech companies, European Commission said the Chinese-owned company had failed to address risks relating to the harm of users.
Henna Virkkunen, the one of the commissioners responsible for technology, said TikTok "functions like a slot machine, that even minors can access 24/7".
The social media platform said it strongly disagreed with the decision and would be appealing.
A TikTok spokesperson told the BBC that the Commission "chose to disregard" proposals it had put forward, adding the decision was not based on "objective evidence".
In a post on its website, external, it called it "a political decision to walk away without meaningful engagement on our proposals, despite publicly stating they would carefully review them only last week".
The platform, which has 189 million users in the EU, said the fine should not have been imposed.
But the Commission said TikTok failed to put in measures mitigating risks related to addictive design.
It said features such as autoplay and highly personalised feeds "reinforce the excessive and compulsive use of its service, making it extremely difficult for many users to disengage".
Virkkunen said the platform "must now adapt its design and set effective usage boundaries and safeguards".
"TikTok's tools to curb excessive use, such as its screen-time limits, do not effectively help users manage their time on the platform," the Commission said.
Under the Digital Services Act, large online platforms have to submit risk assessments of features which could affect physical or mental wellbeing.
They also have to put measures in place to deal with such risks - which could include changing the design and features of the service.
The company has until May 2027 to submit an action plan - with the EU saying it must change its design to disable key features such as infinite scroll.
It also said TikTok should impose night-time curfews for young people, and implement screen-time breaks.
Child online safety charity 5Rights Foundation said this was an "important step towards holding platforms accountable for the harm caused by their design choices".
"We need to get to a place where platforms like TikTok are made to demonstrate their products are safe before they are granted access to EU markets," said its head of EU affairs Manon Letouche.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `TikTok fined €1.9bn and told to stop 'addictive features'
- Published
TikTok has been fined €1.91bn (£1.6bn) and told to remove "addictive features" such as infinite scroll on its platform in the European Union (EU).
In handing down its biggest fine to date under its laws regulating tech companies, European Commission said the Chinese-owned company had failed to address risks relating to the harm of users.
Henna Virkkunen, the one of the commissioners responsible for technology, said TikTok "functions like a slot machine, that even minors can access 24/7".
The social media platform said it strongly disagreed with the decision and would be appealing.
A TikTok spokesperson told the BBC that the Commission "chose to disregard" proposals it had put forward, adding the decision was not based on "objective evidence".
In a post on its website, external, it called it "a political decision to walk away without meaningful engagement on our proposals, despite publicly stating they would carefully review them only last week".
The platform, which has 189 million users in the EU, said the fine should not have been imposed.
But the Commission said TikTok failed to put in measures mitigating risks related to addictive design.
It said features such as autoplay and highly personalised feeds "reinforce the excessive and compulsive use of its service, making it extremely difficult for many users to disengage".
Virkkunen said the platform "must now adapt its design and set effective usage boundaries and safeguards".
"TikTok's tools to curb excessive use, such as its screen-time limits, do not effectively help users manage their time on the platform," the Commission said.
Under the Digital Services Act, large online platforms have to submit risk assessments of features which could affect physical or mental wellbeing.
They also have to put measures in place to deal with such risks - which could include changing the design and features of the service.
The company has until May 2027 to submit an action plan - with the EU saying it must change its design to disable key features such as infinite scroll.
It also said TikTok should impose night-time curfews for young people, and implement screen-time breaks.
Child online safety charity 5Rights Foundation said this was an "important step towards holding platforms accountable for the harm caused by their design choices".
"We need to get to a place where platforms like TikTok are made to demonstrate their products are safe before they are granted access to EU markets," said its head of EU affairs Manon Letouche.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqe8770kw60go?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-17T12:29:05+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/4397/live/27b8f070-fa08-11f1-9bd3-41cc38a77406.jpg",
    readTime: 7,
  },
  {
    id: "poundland-rescued-in-last-minute-deal-th-96d6fb03",
    title: "Poundland rescued in last-minute deal that will save more than 10,000 jobs",
    titleJa: "Poundland rescued in last-minute deal that will save more than 10,000 jobs",
    summaryJa: "The deal comes after weeks of uncertainty for the discount retailer, which has about 600 stores in the UK and Ireland.",
    bodyOriginal: `Poundland rescued in last-minute deal that will save more than 10,000 jobs
- Published
Poundland has been bought in a last-minute deal that will save 10,500 jobs.
The discount retailer collapsed into administration at the end of last month, putting thousands of staff at risk.
It has now been bought by Salim Patel, a little-known Blackburn-based property investor, who lodged a bid with administrators in the last few days.
The deal comes after weeks of uncertainty for Poundland, which has about 600 stores in the UK and Ireland.
Patel runs Adhan Group, alongside his brother, Mushtaq Khanjr. They own a portfolio of shopping centres and other commercial properties in the north-west of England. The group is a landlord to some Poundland stores.
Patel has set up a new investment vehicle, separate from Adhan Group, to buy Poundland out of administration.
The deal covers Poundland's business and assets in the UK, as well as the Dealz stores in Ireland. The BBC understands that the UK sale is complete and the Republic of Ireland sale is expected to go through in about six weeks.
A spokesperson for Poundland told the BBC: "We will be working hard over the coming weeks with our new owners to get stores back on track.
"While the situation has been difficult, our stores have remained open throughout and trading with significant stock available."
In November, the firm was suffering with low stock levels in some stores as it faced closure.
Poundland managing director Barry Williams said the agreement rescued the company "from certain break-up" and would come as a relief to thousands of staff.
"They, and I, are grateful for the commitment and engagement of Salim Patel in recent weeks that has now led to this rescue deal." Williams said he is "enthusiastic about working alongside" Patel to build a long-term future for Poundland.
Shoppers and staff 'relieved'
"We are really happy that Poundland has been saved. It's a big relief for us... I am very happy and hopeful to see the bright future of Poundland," Prency, who works at a Poundland store in Ealing, said.
She said she could not explain the sense of happiness she felt when she heard the news.
"Finally we are saved, no tensions anymore," she said, adding that customers had been congratulating her and her team since the morning.
Poundland's Barking store – which used to be a Wilko before that chain went into administration – had a few customers milling around on Thursday morning.
One shopper, who did not want to be named, told the BBC she was "relieved" the company had been rescued.
"People in this area have little or no money. Poundland is for everyone, if you are rich or poor," she said. "Poundland is cheaper than other shops around here."
Rodger Clarke, a store manager in the Preston branch of Poundland, said he also felt "relieved" about the deal.
The 43-year-old said he was excited to return to "business as usual", adding that he finally felt Poundland staff were being recognised for their worth.
"They've come in at the 11th hour and just saved our bacon."
He has had staff calling him since early this morning: "There was one that was even crying down the phone because she was so happy. She's got a job for the future.
But the difficulties of the past few weeks have left some people wary.
Jonas Clement, chief executive of Florelle, which supplies artificial flowers and trees to Poundland, said he was "pleased" for the staff, but a suitable credit line would have to be agreed before he continued business with the chain.
According to Jonas, Florelle lost £90,000 under the previous owners: "It makes it a little bit harder to just open your arms and say, 'welcome back'".
"We would obviously not be interested in losing that sort of money again on any customer," he said.
But he is confident that after a near-decade partnership with the retailer, an agreement can be made.
"We've worked very closely with some very nice people in Poundland's buying team and we've had nothing but a good relationship over many years," he said.
'Christmas present' for staff
Business Secretary Jonathan Reynolds said there would still be "important decisions about the future of the business", adding that the government would "continue to monitor the process closely".
Bally Auluk, national officer for the Usdaw union, said he was delighted about the deal and that the union welcomed "the new owner's early commitments to save jobs and keep stores open".
"It is the best Christmas present our members in Poundland could have hoped for," he added.
AlixPartners had been in talks with a number of potential buyers as well as rival retailers interested in taking on parcels of stores.
Poundland co-founder Steven Smith told the BBC the deal was "great news" and that Adhan Group were "serious players" in the market.
"The new buyers started in the West Midlands buying property... they have almost a £1bn property portfolio, and own 14 shopping centres".
Poundland's US-based former owners, Gordon Brothers, have been accused of forcing the chain into administration after rejecting a solvent offer for the business, which they strongly deny.
Gordon Brothers faced fierce criticism from MPs about its stewardship of the group. Its executives have been summoned to answer questions in front of the Business Committee on 20 January.
A spokesperson for Gordon Brothers said they were pleased that "the continuation of the sale process achieved an acceptable offer for the whole Poundland business".
"Throughout the process, our focus has been on securing a solution that preserves value, protects as many jobs as possible and provides the funds required to acquire the business and see it through to sustainable cash generation," they added.
Get in touch
Are you a Poundland employee? Share your experiences.`,
    bodyJa: `Poundland rescued in last-minute deal that will save more than 10,000 jobs
- Published
Poundland has been bought in a last-minute deal that will save 10,500 jobs.
The discount retailer collapsed into administration at the end of last month, putting thousands of staff at risk.
It has now been bought by Salim Patel, a little-known Blackburn-based property investor, who lodged a bid with administrators in the last few days.
The deal comes after weeks of uncertainty for Poundland, which has about 600 stores in the UK and Ireland.
Patel runs Adhan Group, alongside his brother, Mushtaq Khanjr. They own a portfolio of shopping centres and other commercial properties in the north-west of England. The group is a landlord to some Poundland stores.
Patel has set up a new investment vehicle, separate from Adhan Group, to buy Poundland out of administration.
The deal covers Poundland's business and assets in the UK, as well as the Dealz stores in Ireland. The BBC understands that the UK sale is complete and the Republic of Ireland sale is expected to go through in about six weeks.
A spokesperson for Poundland told the BBC: "We will be working hard over the coming weeks with our new owners to get stores back on track.
"While the situation has been difficult, our stores have remained open throughout and trading with significant stock available."
In November, the firm was suffering with low stock levels in some stores as it faced closure.
Poundland managing director Barry Williams said the agreement rescued the company "from certain break-up" and would come as a relief to thousands of staff.
"They, and I, are grateful for the commitment and engagement of Salim Patel in recent weeks that has now led to this rescue deal." Williams said he is "enthusiastic about working alongside" Patel to build a long-term future for Poundland.
Shoppers and staff 'relieved'
"We are really happy that Poundland has been saved. It's a big relief for us... I am very happy and hopeful to see the bright future of Poundland," Prency, who works at a Poundland store in Ealing, said.
She said she could not explain the sense of happiness she felt when she heard the news.
"Finally we are saved, no tensions anymore," she said, adding that customers had been congratulating her and her team since the morning.
Poundland's Barking store – which used to be a Wilko before that chain went into administration – had a few customers milling around on Thursday morning.
One shopper, who did not want to be named, told the BBC she was "relieved" the company had been rescued.
"People in this area have little or no money. Poundland is for everyone, if you are rich or poor," she said. "Poundland is cheaper than other shops around here."
Rodger Clarke, a store manager in the Preston branch of Poundland, said he also felt "relieved" about the deal.
The 43-year-old said he was excited to return to "business as usual", adding that he finally felt Poundland staff were being recognised for their worth.
"They've come in at the 11th hour and just saved our bacon."
He has had staff calling him since early this morning: "There was one that was even crying down the phone because she was so happy. She's got a job for the future.
But the difficulties of the past few weeks have left some people wary.
Jonas Clement, chief executive of Florelle, which supplies artificial flowers and trees to Poundland, said he was "pleased" for the staff, but a suitable credit line would have to be agreed before he continued business with the chain.
According to Jonas, Florelle lost £90,000 under the previous owners: "It makes it a little bit harder to just open your arms and say, 'welcome back'".
"We would obviously not be interested in losing that sort of money again on any customer," he said.
But he is confident that after a near-decade partnership with the retailer, an agreement can be made.
"We've worked very closely with some very nice people in Poundland's buying team and we've had nothing but a good relationship over many years," he said.
'Christmas present' for staff
Business Secretary Jonathan Reynolds said there would still be "important decisions about the future of the business", adding that the government would "continue to monitor the process closely".
Bally Auluk, national officer for the Usdaw union, said he was delighted about the deal and that the union welcomed "the new owner's early commitments to save jobs and keep stores open".
"It is the best Christmas present our members in Poundland could have hoped for," he added.
AlixPartners had been in talks with a number of potential buyers as well as rival retailers interested in taking on parcels of stores.
Poundland co-founder Steven Smith told the BBC the deal was "great news" and that Adhan Group were "serious players" in the market.
"The new buyers started in the West Midlands buying property... they have almost a £1bn property portfolio, and own 14 shopping centres".
Poundland's US-based former owners, Gordon Brothers, have been accused of forcing the chain into administration after rejecting a solvent offer for the business, which they strongly deny.
Gordon Brothers faced fierce criticism from MPs about its stewardship of the group. Its executives have been summoned to answer questions in front of the Business Committee on 20 January.
A spokesperson for Gordon Brothers said they were pleased that "the continuation of the sale process achieved an acceptable offer for the whole Poundland business".
"Throughout the process, our focus has been on securing a solution that preserves value, protects as many jobs as possible and provides the funds required to acquire the business and see it through to sustainable cash generation," they added.
Get in touch
Are you a Poundland employee? Share your experiences.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwkgrxjz08gmo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-17T12:08:21+00:00",
    category: "自動車",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/5f98/live/4e341790-f7a4-11f1-8195-9b194497d3ab.jpg",
    readTime: 10,
  },
  {
    id: "peterson-the-fed-s-5-trillion-a-day-paym-6f485281",
    title: "Peterson: The Fed's $5 trillion-a-day payment system has never been hacked. AI is raising new fears",
    titleJa: "Peterson: The Fed's $5 trillion-a-day payment system has never been hacked. AI is raising new fears",
    summaryJa: "Recent cyberattacks on financial firms raise questions about the most important financial institution of all. Are the systems at the Federal Reserve safe?",
    bodyOriginal: `Banks, insurers and credit card companies have been jolted by a surge in AI-driven cyberattacks in recent months. The attacks are troubling in their own right, but they also raise questions about the most important financial institution of all. Are the payment systems at the Federal Reserve safe?
Like a lot of questions about financial plumbing, this one may seem arcane. But the stakes are immense. Federal Reserve Governor Christopher Waller laid them out bluntly at an event in Miami on Friday.
"If Fedwire goes down, the banking system doesn't work," Waller said.
Fedwire is like Venmo for banks. It is the computerized system banks use to transfer money from their accounts with the Fed to other banks' Fed accounts. Banks use it when they need to know for a dead certainty that the money will be there on time. That could mean transferring funds to another bank to fund a customer's mortgage, or to settle a corporate acquisition.
Fedwire handled an average of 919,000 payments worth $5.15 trillion every day last month.
An outage would quickly compound, much like the nationwide ground stop the Federal Aviation Administration last month imposed to deal with the faulty installation of a router. When a plane can't take off, the passengers on that flight are affected, but so are the passengers on the next flight when their incoming plane isn't where it needs to be. In a Fedwire outage, incoming cash that banks rely on to make their own payments wouldn't arrive on time.
There has never been an outage for longer than a few hours, and the system has never been hacked, at least as far as the public is aware.
I have been trying to find specifics on how ready the financial system is for an attack on the Fed. Details are frustratingly hard to pin down. Behind closed doors, people at the top of the financial system are focused on the issue. But few are willing to talk publicly about cyber risks to the Fed, even as worries about banks have become a kitchen-table issue across the U.S.
Researchers have worried for years that advances in AI could pose risks to Fed payments systems. A 2023 analysis by researchers at the Hudson Institute looked at some of the worst-case scenarios. It found that an encryption-breaking hack that affected one of the largest banks for a day could impose indirect costs on the economy of $2 trillion to $3 trillion. At the extreme, a hack that compromised a top-five bank's access to Fedwire "would plunge the U.S. economy into a minimum of a six-month recession" and could cost the U.S. economy at least 10% of GDP, the authors wrote.
The National Security Agency warned earlier this month that AI labs' advances in quantum computing could pose a risk to widely used encryption methods. Such warnings make the scenario the Hudson Institute researchers hypothesized about sound slightly less hypothetical.
To be clear, there is no sign that Fedwire specifically or the Fed generally is at risk, other than that right now everything seems to be at risk. The Fed doesn't publish regular statistics on cybersecurity incidents, but the head of the Bundesbank, Germany's central bank, said earlier this year that it sees more than 5,000 attacks every minute.
In the U.S., banks have prepared elaborate contingency plans for cyber incidents, including a Fed payment outage.
The Clearing House runs a private payment system that competes with the Fed's payment rails. The Clearing House Interbank Payments System, or CHIPS, has handled a daily average of 668,000 payments worth $2.3 trillion this year, its data show.
Last year, it started running an annual simulation called Flip to CHIPS that looked at what would happen if Fedwire went down for a day, according to a disclosure published in October.
The planning is encouraging, but I couldn't find out what the results of the simulation were. A spokesman for the Clearing House declined to talk about it, and referred questions to the Analysis and Resilience Center for Systemic Risk, a nonprofit founded by banks. The ARC designed the simulation, and has briefed the New York Federal Reserve's Payment Risk Committee.
The ARC doesn't publish contact information on its website. A person who answered a phone number listed on its tax forms said the organization doesn't talk to the press.
One of the few people willing to talk on the record about these risks is Stacey Schreft, a senior research scholar at the Center for Financial Policy at the University of Maryland's Robert H. Smith School of Business. She worked at the U.S. Treasury on financial stability issues from 2015 to 2025 and was detailed to the Fed to work on cyber risks.
Schreft said she was confident that the Fed is "at the outer edge" of security practices, meaning it is constantly working to ensure it is ready for problems.
Fedwire is designed to stay operational under any conditions. The data centers that power it are geographically dispersed and designed to be redundant. The Fed payment system is held to a global gold standard of resilience that calls for it to be able to recover from even a severe cyberattack within two hours.
But cyberattacks pose an especially difficult problem for the financial system, compared to more familiar disasters.
A cyberattack isn't like a hurricane, Schreft said, in that "not only can it be more far-reaching, ignoring geographic boundaries, but that you don't necessarily know it's going on or when it started. And when you do find it, you don't know exactly what it is," Schreft said.
A major cyberattack on the Fed payment system could produce a loss of confidence in the banking system, similar to the panic that set in during the 2007-2008 financial crisis.
That is what makes this scenario so alarming — and is also why industry and the Fed prepare obsessively for it, even if they don't want to talk about it.
"The Federal Reserve has a longstanding practice of working with partners across industry and government to help ensure the continued resilience of the payment system," a Fed spokesperson said in response to questions from CNBC.
The Fed consults regularly with the private sector through the New York Fed's Payment Risk Committee. It has published guidance on how banks should deal with a "major intraday outage" of Fedwire.
And the Fed has other, smaller payment mechanisms that may stay up if Fedwire is down. But it isn't clear that the financial system is ready for an outage lasting longer than a day, Schreft said.
Fed Chairman Kevin Warsh appeared to refer to the issue in a press conference on Dec. 9. "We are being vigilant, working with our counterparts across the government to address vulnerabilities, and defending infrastructure and critical systems," Warsh said.
The Fed's attitude appears to be that as long as the system keeps working, it doesn't need to talk about it. Maybe that's right. North Korean hackers are surely listening.
But with everyone and their grandmother worried about the safety of the banking system, it might be wiser to be transparent about how the Fed is thinking about the risk of AI attacks. That would help us all sleep a little better at night.`,
    bodyJa: `Banks, insurers and credit card companies have been jolted by a surge in AI-driven cyberattacks in recent months. The attacks are troubling in their own right, but they also raise questions about the most important financial institution of all. Are the payment systems at the Federal Reserve safe?
Like a lot of questions about financial plumbing, this one may seem arcane. But the stakes are immense. Federal Reserve Governor Christopher Waller laid them out bluntly at an event in Miami on Friday.
"If Fedwire goes down, the banking system doesn't work," Waller said.
Fedwire is like Venmo for banks. It is the computerized system banks use to transfer money from their accounts with the Fed to other banks' Fed accounts. Banks use it when they need to know for a dead certainty that the money will be there on time. That could mean transferring funds to another bank to fund a customer's mortgage, or to settle a corporate acquisition.
Fedwire handled an average of 919,000 payments worth $5.15 trillion every day last month.
An outage would quickly compound, much like the nationwide ground stop the Federal Aviation Administration last month imposed to deal with the faulty installation of a router. When a plane can't take off, the passengers on that flight are affected, but so are the passengers on the next flight when their incoming plane isn't where it needs to be. In a Fedwire outage, incoming cash that banks rely on to make their own payments wouldn't arrive on time.
There has never been an outage for longer than a few hours, and the system has never been hacked, at least as far as the public is aware.
I have been trying to find specifics on how ready the financial system is for an attack on the Fed. Details are frustratingly hard to pin down. Behind closed doors, people at the top of the financial system are focused on the issue. But few are willing to talk publicly about cyber risks to the Fed, even as worries about banks have become a kitchen-table issue across the U.S.
Researchers have worried for years that advances in AI could pose risks to Fed payments systems. A 2023 analysis by researchers at the Hudson Institute looked at some of the worst-case scenarios. It found that an encryption-breaking hack that affected one of the largest banks for a day could impose indirect costs on the economy of $2 trillion to $3 trillion. At the extreme, a hack that compromised a top-five bank's access to Fedwire "would plunge the U.S. economy into a minimum of a six-month recession" and could cost the U.S. economy at least 10% of GDP, the authors wrote.
The National Security Agency warned earlier this month that AI labs' advances in quantum computing could pose a risk to widely used encryption methods. Such warnings make the scenario the Hudson Institute researchers hypothesized about sound slightly less hypothetical.
To be clear, there is no sign that Fedwire specifically or the Fed generally is at risk, other than that right now everything seems to be at risk. The Fed doesn't publish regular statistics on cybersecurity incidents, but the head of the Bundesbank, Germany's central bank, said earlier this year that it sees more than 5,000 attacks every minute.
In the U.S., banks have prepared elaborate contingency plans for cyber incidents, including a Fed payment outage.
The Clearing House runs a private payment system that competes with the Fed's payment rails. The Clearing House Interbank Payments System, or CHIPS, has handled a daily average of 668,000 payments worth $2.3 trillion this year, its data show.
Last year, it started running an annual simulation called Flip to CHIPS that looked at what would happen if Fedwire went down for a day, according to a disclosure published in October.
The planning is encouraging, but I couldn't find out what the results of the simulation were. A spokesman for the Clearing House declined to talk about it, and referred questions to the Analysis and Resilience Center for Systemic Risk, a nonprofit founded by banks. The ARC designed the simulation, and has briefed the New York Federal Reserve's Payment Risk Committee.
The ARC doesn't publish contact information on its website. A person who answered a phone number listed on its tax forms said the organization doesn't talk to the press.
One of the few people willing to talk on the record about these risks is Stacey Schreft, a senior research scholar at the Center for Financial Policy at the University of Maryland's Robert H. Smith School of Business. She worked at the U.S. Treasury on financial stability issues from 2015 to 2025 and was detailed to the Fed to work on cyber risks.
Schreft said she was confident that the Fed is "at the outer edge" of security practices, meaning it is constantly working to ensure it is ready for problems.
Fedwire is designed to stay operational under any conditions. The data centers that power it are geographically dispersed and designed to be redundant. The Fed payment system is held to a global gold standard of resilience that calls for it to be able to recover from even a severe cyberattack within two hours.
But cyberattacks pose an especially difficult problem for the financial system, compared to more familiar disasters.
A cyberattack isn't like a hurricane, Schreft said, in that "not only can it be more far-reaching, ignoring geographic boundaries, but that you don't necessarily know it's going on or when it started. And when you do find it, you don't know exactly what it is," Schreft said.
A major cyberattack on the Fed payment system could produce a loss of confidence in the banking system, similar to the panic that set in during the 2007-2008 financial crisis.
That is what makes this scenario so alarming — and is also why industry and the Fed prepare obsessively for it, even if they don't want to talk about it.
"The Federal Reserve has a longstanding practice of working with partners across industry and government to help ensure the continued resilience of the payment system," a Fed spokesperson said in response to questions from CNBC.
The Fed consults regularly with the private sector through the New York Fed's Payment Risk Committee. It has published guidance on how banks should deal with a "major intraday outage" of Fedwire.
And the Fed has other, smaller payment mechanisms that may stay up if Fedwire is down. But it isn't clear that the financial system is ready for an outage lasting longer than a day, Schreft said.
Fed Chairman Kevin Warsh appeared to refer to the issue in a press conference on Dec. 9. "We are being vigilant, working with our counterparts across the government to address vulnerabilities, and defending infrastructure and critical systems," Warsh said.
The Fed's attitude appears to be that as long as the system keeps working, it doesn't need to talk about it. Maybe that's right. North Korean hackers are surely listening.
But with everyone and their grandmother worried about the safety of the banking system, it might be wiser to be transparent about how the Fed is thinking about the risk of AI attacks. That would help us all sleep a little better at night.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/17/fedwire-outage-bank-payments-cyber-risk-ai.html",
    publishedAt: "2026-12-17T12:00:01+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "airport-terminals-are-more-beautiful-tha-1f435a5b",
    title: "Airport terminals are more beautiful than ever, but delays and congestion continue to plague air travel",
    titleJa: "Airport terminals are more beautiful than ever, but delays and congestion continue to plague air travel",
    summaryJa: "Airports are getting multibillion-dollar makeovers coast to coast, but delays, crowding and congestion continue to hamper air travel.",
    bodyOriginal: `Floor-to-ceiling windows, open spaces flooded with natural light, outdoor areas, ample seating, local art. And a water feature.
Airport terminals being built these days sound more like luxury apartments than the crowded hubs that then-presidential hopeful Donald Trump and then-Vice President Joe Biden each described as "third world" more than a decade ago.
But these gleaming new terminals — which some airlines are paying for, at least partially — won't solve the costly delays that continue to frustrate passengers and carriers across the country. Delays have become longer and haven't improved from 20 years ago, according to federal data, even as airlines pad their schedules in anticipation of long taxi times or other holdups.
This year through September, 23.4% of flights departed late, the biggest percentage since at least 1995, according to the Transportation Department's Bureau of Transportation Statistics. The on-time arrival rate of 74.7% for that period is the lowest since 2007.
"It's a nicer place to wait," Robert Mann, president of aviation consulting firm R.W. Mann & Co., said of some of the new airports.
Limits to changes
U.S. airport terminals had been long due for upgrades, and they're a big improvement for travelers who were stressed by older, crowded, dated and unpleasant airports.
In 2019, New York's LaGuardia Airport ranked dead last of 27 "large" North American airports in JD Power's annual customer satisfaction study. In September 2026, after a roughly $8 billion overhaul, the airport ranked fourth among "mega" airports after it moved to a category of larger facilities.
But fixing flight delays is far more complicated than building nicer terminals, requiring more infrastructure such as runways and more efficient taxiways, and, of course, billions of dollars in investment to modernize aging air traffic control systems and resolve the yearslong shortage of controllers.
A spokesperson for the Port Authority of New York and New Jersey, which oversees the New York City area's airports, said the latest LaGuardia Airport overhaul increased taxiway space by 40 acres and that the "biggest obstacles to improving flight operations at our airports are controller shortages and antiquated federal air traffic control technology."
Major runway additions aren't as common as rebuilt and improved terminals in the United States, though there are exceptions, such as at Charlotte Douglas International Airport, which is getting a fourth runway.
For the most part, it's expensive to add new ones and it takes years of environmental study. Nearby residents are also likely to complain about noise and other factors that come with potentially added traffic.
Congested airspace, taxiways and high-demand gate space also limit airlines. One solution to the crowding has been to fly bigger planes that seat more passengers, which new gates can accommodate.
Today's domestic flights seat almost 129 people on average, according to aviation-data firm Cirium, up from an average of 115.5 passengers in 2019. At the same time, there are 265,000 fewer domestic flights scheduled this year compared with seven years ago, Cirium data shows.
"So you're getting good at increasing those volumes without needing to add that runway," said Jeffrey Lack, senior director at Fitch Ratings, where he focuses on transportation infrastructure and public finance.
"Charlotte is a really good example of an airport and just total infrastructure that was busting at the seams," Lack said.
Adding to airline costs
The average age of the 30 busiest airports in the U.S. is 85 years old, according to the Federal Aviation Administration. The last all-new airport, Denver International, opened in 1995.
Many airports, including in New York, Pittsburgh and Kansas City, have rebuilt or renovated terminals over the years. Still, the average terminal among the country's busiest airports is 40 years old, according to industry figures from the trade group Airports Council International – North America.
The dropped ceilings and too-narrow corridors are gone or on their way out. Natural light is in, as are wide terminals with bright, new signage, more seats, outlets that work and better lighting.
Meanwhile, airport lounges have become monstrous in order to accommodate the masses with premium credit cards and expensive tickets.
The new and improved airports have also added to airline costs. Airlines pay airports takeoff and landing fees, as well as rent.
In the first nine months of the year, JetBlue Airways' landing fees and rent were up more than 8% from the same period of 2025 to more than $550 million, while capacity expanded about 1%, according to its last quarterly filing.
"Part of how you make fares affordable is to drive a level of fiscal responsibility in our airports," JetBlue CEO Joanna Geraghty said in an interview in October. "I think many of the airport authorities could spend some time trying to drive more efficiency there."
The costs, she said, are "so meaningful that we canceled LaGuardia-Boston service because the cost of paying the Port Authority made those flights incredibly unprofitable."
The FAA limits flights in congested areas such as New York.
The Port Authority spokesperson said those limitations "have left our airports handling fewer flights than they did just a few years ago, spreading the largely fixed costs of operating and maintaining our airports across fewer flights."
"Safely restoring historical flight volumes and ending repeated waivers that allow airlines to hold onto unused slots rather than making them available to other carriers would allow for greater competition and lower costs for both airlines and travelers," it said.
Funding improvements
According to Airports Council International, U.S. airports will need more than $70 billion to upgrade gates and concourses.
Historically, the money for those kinds of improvements has come from government grants and bonds. Now, some airports and the U.S. Department of Transportation are exploring the idea of private capital firms raising the money in exchange for a cut of the profits from the new terminals.
"If you look at airports, a lot of them can look to private capital," Secretary of Transportation Sean Duffy told CNBC in November. "I think it's going to be a partnership of tax money but also looking at the private sector to help fund these massive builds."
United Airlines, along with nearly every U.S. carrier, is spending billions of its own money to upgrade terminals so travelers have more space, improved concessions and, hopefully, a better experience.
United CEO Scott Kirby said he doesn't like the idea of private capital funding airport terminals.
"When that has happened in other places around the world, it just leads to massively escalating costs," he said.
Whatever the funding source, Geraghty said in November that she believes a new or renovated terminal has to be affordable for airlines and travelers.
"How do we make sure there's a place for smaller carriers, a place for carriers that are more price sensitive, that have customers that are more price sensitive," she said.
Airlines have hiked fares more than 20% this year, pointing to the surge in fuel since the Iran war began in February. But airline executives have said they've been hit with higher costs overall, such as airport fees, as well as increases in other expenses such as labor and maintenance. That could keep fares elevated even if the price of oil comes down next year, especially if airlines remain conservative on growth plans.
Brett Snyder, who writes the Cranky Flier airline industry blog, said short-haul flights could be at risk of cuts unless airlines can funnel enough passengers through a hub onto another region such as Europe, which would be a much higher fare than the shorter leg.
Secondary airports look attractive
The congestion and high costs at large airports — which handle 70% of the U.S. commercial air traffic — have some airlines and travelers looking elsewhere.
Breeze Airways, founded by JetBlue's founder David Neeleman, started flying in May 2021 and focuses on leisure travelers in secondary airports, such as Islip, New York, on Long Island; Akron, Ohio; and Hartford, Connecticut.
"Our busiest route is ... flying Orange County in southern California to Provo, Utah. You just have this huge traffic down to resorts and theme parks," said Lukas Johnson, Breeze's chief commercial officer. "Provo is an example of a secondary airport."
The crowds and long lines at major airports have also led to a rise in companies such as JSX. The public charter carrier serves 29 cities with a fleet of smaller planes that often fly in and out of smaller airports such as Burbank and Santa Monica, in California.
"The list of markets we want to fly is much bigger than the list of markets we do fly today," JSX CEO Alex Wilcox told CNBC on the tarmac of Santa Monica Airport. "The list of markets we want to fly is in the hundreds."
A ticket on JSX typically costs more than the coach fares offered by legacy carriers on comparable routes, though they often cost less than a business-class seat on that same route.
A couple dozen passengers waited recently at Burbank Airport to go through security and board a flight to Oakland, California.
One passenger, Emma Ismagilova, said she saved well over an hour flying out of Burbank instead of Los Angeles International Airport.
"I don't have to deal with parking," she said. "I don't have to deal with long security lines. It's just very convenient."
Wilcox said he believes JSX will continue expanding around the country, in part because the carrier offers a quicker experience from the airport curb to the airplane seat.
"When you look at the total trip costs, both in terms of dollars and time, JSX is going to beat you," said Wilcox.
Marc Ricks, CEO of AvPorts, which runs airports around the country, said smaller airports have room to attract many more travelers and be more cost-effective for airlines, which are dealing with higher expenses after the U.S. built what he called "modern palaces" at major hubs.
"The country clearly underinvested in its airport terminals for many decades, and the result was these, in many cases, really run-down facilities that provided for a subpar passenger experience," he said. "We didn't merely upgrade those terminals. We invested in them to such an extent that we led to wildly inflating cost per enplanement at many U.S. airports."`,
    bodyJa: `Floor-to-ceiling windows, open spaces flooded with natural light, outdoor areas, ample seating, local art. And a water feature.
Airport terminals being built these days sound more like luxury apartments than the crowded hubs that then-presidential hopeful Donald Trump and then-Vice President Joe Biden each described as "third world" more than a decade ago.
But these gleaming new terminals — which some airlines are paying for, at least partially — won't solve the costly delays that continue to frustrate passengers and carriers across the country. Delays have become longer and haven't improved from 20 years ago, according to federal data, even as airlines pad their schedules in anticipation of long taxi times or other holdups.
This year through September, 23.4% of flights departed late, the biggest percentage since at least 1995, according to the Transportation Department's Bureau of Transportation Statistics. The on-time arrival rate of 74.7% for that period is the lowest since 2007.
"It's a nicer place to wait," Robert Mann, president of aviation consulting firm R.W. Mann & Co., said of some of the new airports.
Limits to changes
U.S. airport terminals had been long due for upgrades, and they're a big improvement for travelers who were stressed by older, crowded, dated and unpleasant airports.
In 2019, New York's LaGuardia Airport ranked dead last of 27 "large" North American airports in JD Power's annual customer satisfaction study. In September 2026, after a roughly $8 billion overhaul, the airport ranked fourth among "mega" airports after it moved to a category of larger facilities.
But fixing flight delays is far more complicated than building nicer terminals, requiring more infrastructure such as runways and more efficient taxiways, and, of course, billions of dollars in investment to modernize aging air traffic control systems and resolve the yearslong shortage of controllers.
A spokesperson for the Port Authority of New York and New Jersey, which oversees the New York City area's airports, said the latest LaGuardia Airport overhaul increased taxiway space by 40 acres and that the "biggest obstacles to improving flight operations at our airports are controller shortages and antiquated federal air traffic control technology."
Major runway additions aren't as common as rebuilt and improved terminals in the United States, though there are exceptions, such as at Charlotte Douglas International Airport, which is getting a fourth runway.
For the most part, it's expensive to add new ones and it takes years of environmental study. Nearby residents are also likely to complain about noise and other factors that come with potentially added traffic.
Congested airspace, taxiways and high-demand gate space also limit airlines. One solution to the crowding has been to fly bigger planes that seat more passengers, which new gates can accommodate.
Today's domestic flights seat almost 129 people on average, according to aviation-data firm Cirium, up from an average of 115.5 passengers in 2019. At the same time, there are 265,000 fewer domestic flights scheduled this year compared with seven years ago, Cirium data shows.
"So you're getting good at increasing those volumes without needing to add that runway," said Jeffrey Lack, senior director at Fitch Ratings, where he focuses on transportation infrastructure and public finance.
"Charlotte is a really good example of an airport and just total infrastructure that was busting at the seams," Lack said.
Adding to airline costs
The average age of the 30 busiest airports in the U.S. is 85 years old, according to the Federal Aviation Administration. The last all-new airport, Denver International, opened in 1995.
Many airports, including in New York, Pittsburgh and Kansas City, have rebuilt or renovated terminals over the years. Still, the average terminal among the country's busiest airports is 40 years old, according to industry figures from the trade group Airports Council International – North America.
The dropped ceilings and too-narrow corridors are gone or on their way out. Natural light is in, as are wide terminals with bright, new signage, more seats, outlets that work and better lighting.
Meanwhile, airport lounges have become monstrous in order to accommodate the masses with premium credit cards and expensive tickets.
The new and improved airports have also added to airline costs. Airlines pay airports takeoff and landing fees, as well as rent.
In the first nine months of the year, JetBlue Airways' landing fees and rent were up more than 8% from the same period of 2025 to more than $550 million, while capacity expanded about 1%, according to its last quarterly filing.
"Part of how you make fares affordable is to drive a level of fiscal responsibility in our airports," JetBlue CEO Joanna Geraghty said in an interview in October. "I think many of the airport authorities could spend some time trying to drive more efficiency there."
The costs, she said, are "so meaningful that we canceled LaGuardia-Boston service because the cost of paying the Port Authority made those flights incredibly unprofitable."
The FAA limits flights in congested areas such as New York.
The Port Authority spokesperson said those limitations "have left our airports handling fewer flights than they did just a few years ago, spreading the largely fixed costs of operating and maintaining our airports across fewer flights."
"Safely restoring historical flight volumes and ending repeated waivers that allow airlines to hold onto unused slots rather than making them available to other carriers would allow for greater competition and lower costs for both airlines and travelers," it said.
Funding improvements
According to Airports Council International, U.S. airports will need more than $70 billion to upgrade gates and concourses.
Historically, the money for those kinds of improvements has come from government grants and bonds. Now, some airports and the U.S. Department of Transportation are exploring the idea of private capital firms raising the money in exchange for a cut of the profits from the new terminals.
"If you look at airports, a lot of them can look to private capital," Secretary of Transportation Sean Duffy told CNBC in November. "I think it's going to be a partnership of tax money but also looking at the private sector to help fund these massive builds."
United Airlines, along with nearly every U.S. carrier, is spending billions of its own money to upgrade terminals so travelers have more space, improved concessions and, hopefully, a better experience.
United CEO Scott Kirby said he doesn't like the idea of private capital funding airport terminals.
"When that has happened in other places around the world, it just leads to massively escalating costs," he said.
Whatever the funding source, Geraghty said in November that she believes a new or renovated terminal has to be affordable for airlines and travelers.
"How do we make sure there's a place for smaller carriers, a place for carriers that are more price sensitive, that have customers that are more price sensitive," she said.
Airlines have hiked fares more than 20% this year, pointing to the surge in fuel since the Iran war began in February. But airline executives have said they've been hit with higher costs overall, such as airport fees, as well as increases in other expenses such as labor and maintenance. That could keep fares elevated even if the price of oil comes down next year, especially if airlines remain conservative on growth plans.
Brett Snyder, who writes the Cranky Flier airline industry blog, said short-haul flights could be at risk of cuts unless airlines can funnel enough passengers through a hub onto another region such as Europe, which would be a much higher fare than the shorter leg.
Secondary airports look attractive
The congestion and high costs at large airports — which handle 70% of the U.S. commercial air traffic — have some airlines and travelers looking elsewhere.
Breeze Airways, founded by JetBlue's founder David Neeleman, started flying in May 2021 and focuses on leisure travelers in secondary airports, such as Islip, New York, on Long Island; Akron, Ohio; and Hartford, Connecticut.
"Our busiest route is ... flying Orange County in southern California to Provo, Utah. You just have this huge traffic down to resorts and theme parks," said Lukas Johnson, Breeze's chief commercial officer. "Provo is an example of a secondary airport."
The crowds and long lines at major airports have also led to a rise in companies such as JSX. The public charter carrier serves 29 cities with a fleet of smaller planes that often fly in and out of smaller airports such as Burbank and Santa Monica, in California.
"The list of markets we want to fly is much bigger than the list of markets we do fly today," JSX CEO Alex Wilcox told CNBC on the tarmac of Santa Monica Airport. "The list of markets we want to fly is in the hundreds."
A ticket on JSX typically costs more than the coach fares offered by legacy carriers on comparable routes, though they often cost less than a business-class seat on that same route.
A couple dozen passengers waited recently at Burbank Airport to go through security and board a flight to Oakland, California.
One passenger, Emma Ismagilova, said she saved well over an hour flying out of Burbank instead of Los Angeles International Airport.
"I don't have to deal with parking," she said. "I don't have to deal with long security lines. It's just very convenient."
Wilcox said he believes JSX will continue expanding around the country, in part because the carrier offers a quicker experience from the airport curb to the airplane seat.
"When you look at the total trip costs, both in terms of dollars and time, JSX is going to beat you," said Wilcox.
Marc Ricks, CEO of AvPorts, which runs airports around the country, said smaller airports have room to attract many more travelers and be more cost-effective for airlines, which are dealing with higher expenses after the U.S. built what he called "modern palaces" at major hubs.
"The country clearly underinvested in its airport terminals for many decades, and the result was these, in many cases, really run-down facilities that provided for a subpar passenger experience," he said. "We didn't merely upgrade those terminals. We invested in them to such an extent that we led to wildly inflating cost per enplanement at many U.S. airports."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/17/airport-terminals-upgrades-delays.html",
    publishedAt: "2026-12-17T12:00:01+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "new-york-city-council-votes-on-delivery-0af09a7a",
    title: "New York City Council votes on delivery bill Amazon has fought for months",
    titleJa: "New York City Council votes on delivery bill Amazon has fought for months",
    summaryJa: "Amazon has fiercely opposed the bill, threatening to levy a $5 surcharge and move operations out of the city, causing 5,000 employees to \"lose their jobs.\"",
    bodyOriginal: `On a rainy Tuesday in Brooklyn's Red Hook neighborhood, a small group of Amazon drivers joined a union-led picket line outside of one of the company's urban delivery facilities to voice their support for a hotly debated bill endorsed by New York City Mayor Zohran Mamdani.
As they marched alongside a massive, inflatable pig holding bags of money, Amazon blasted out push notifications to New York City residents' phones urging them to "act now" to "protect low prices."
Both sides were making their final case for why the New York City Council should pass or reject legislation that threatens to upend Amazon's delivery machine. The bill, called the Delivery Protection Act, will be put up for a vote as soon as Thursday morning.
The measure is expected to pass with the backing of a majority of council members. Mamdani would then have 30 days to sign or veto it.
The first-of-its-kind legislation proposes sweeping changes to the way Amazon and other warehouse operators work with companies that deliver packages to customers' doorsteps.
Amazon created its Delivery Service Partner program, known as DSP, in 2018 as it sought more control over its logistics operations and speed up deliveries. The program is made up of thousands of contracted companies that employ more than 200,000 drivers in the U.S.
In recent years, legislators and federal agencies have zeroed in on the DSP program, arguing Amazon should be considered a direct employer of its DSP drivers, as the subcontracted firms often only deliver for Amazon and the company sets the terms of their work, down to the package routes and the uniforms they wear on the job.
Some Amazon drivers have said managers routinely ask them to bypass daily inspections and ignore problems with their vans, like jammed doors and tires with little tread or broken mirrors, CNBC previously reported.
Amazon gets "all the upside of the lightning fast delivery, the reputation that follows from it, but none of the downside when accidents happen, when drivers are sent to deliver packages with a broken mirror or a broken rearview camera," Alvaro Bedoya, a senior adviser at the Economic Liberties Project and former commissioner with the Federal Trade Commission, said in an interview.
"[Amazon's] delivery service partners are very clearly its employees, but right now it's heads I win, tails you lose," he said.
Amazon has argued that the DSP program allows it to "provide deliveries seven days a week" and get packages to customers faster. The company said DSPs hire, pay and manage their own drivers, as well as set their schedules and can choose to work with other companies beyond Amazon.
All vehicles, including rentals, must be inspected by DSPs before dispatch and upon return, according to Amazon. Vehicles that don't pass inspection are required to be taken out of service until repairs are made, the company said.
The company told CNBC that any allegations of unsafe working conditions are taken seriously and investigated.
What's at stake
The bill originally required Amazon to hire thousands of contracted drivers, but Mamdani and NYC Council Speaker Julie Menin last week agreed on an amended version that offers the company more flexibility.
It gives Amazon a menu of four options to choose from. It could opt to "directly employ" its delivery workers, use established carriers, or use gig workers who deliver through its separate Flex program.
The company could also continue to rely on DSPs, but only if it allows them to "operate with genuine independence." If it chooses this option, the bill sets guardrails around the amount of control Amazon has over DSPs.
It prohibits Amazon from "issuing directives, prescribing delivery routes, or determining which workers are hired, fired, or disciplined."
Amazon has fiercely opposed the bill since it was introduced last year by Tiffany Cabán, a councilwoman from Queens.
In addition to the push notifications, the company leveraged its website and app to warn local customers that the bill could "add up to $5 per order" if it passes. It also slapped stickers on some packages urging shoppers to voice their opposition.
The Five Borough Jobs Campaign, a group primarily funded by Amazon, has spent more than $10.4 million year to date lobbying against the bill, according to a city database. The group and one of its affiliates, New York Delivers, have also sent mailers and run social media and television ads warning the bill could lead to higher costs for consumers, while harming small businesses like the more than 40 Amazon DSPs in the city.
Menin pushed back on Amazon's marketing campaign during a press conference last month.
"Let me be abundantly clear," Menin said. "Amazon's campaign is nothing short of a cynical ploy to trick New Yorkers. It is a last-ditch effort to try to escape their responsibility to the very workers and customers that have made the firm successful."
On Tuesday, Amazon reiterated its warnings of price hikes if the bill passes. The company said it could be forced to pull its operations out of New York City, which would cause 5,000 employees to "lose their jobs if the bill passes."
Amazon also took a swipe at the International Brotherhood of Teamsters, one of the nation's largest unions, which backed the bill. The Teamsters have said the legislation could make it easier for drivers to unionize.
"It's not a good result for anyone except the special interest groups like the Teamsters," the company wrote in a blog post. "And it's why many DSP owners have spoken out against this bill, and why more than 250,000 New Yorkers have urged the City Council to reconsider. We hope they listen."
Amazon has played hard ball with New York City before. In 2019, the company abandoned plans to build a new headquarters in Long Island City, Queens, after it faced widespread local opposition.
Kris Basmagy, owner of DashWave Delivery, is among the DSPs who are skeptical of the bill. DashWave employs about 180 people who primarily serve Manhattan's Upper East Side neighborhood, he said.
Basmagy said he doesn't object to the bill in its entirety, but he's concerned it could lead to his company taking on additional costs that could put it out of business.
"We've built an entire business on the assumption of not having to bear the full burden of those fleet costs," Basmagy said in an interview. "I'm telling you right now, not everybody is in a position to be able to do that."
Amazon maintains about 25 facilities across New York City's five boroughs that handle different aspects of its e-commerce logistics, according to MWPVL International. The facilities range from massive warehouses to grocery fulfillment to last-mile delivery.
Mitch Korbey, chair of law firm Herrick Feinstein's land use and zoning group, told CNBC in an interview that pulling out of New York City could prove to be logistically challenging for Amazon.
"Most of the zoning near Queens, it doesn't accommodate a large facility," Korbey said. "If they were to move to Yonkers or just north of the Bronx, you're talking about longer trip times. You're talking about vehicles that are spending much more time on local roads and on major arteries than they do today."
It's also unclear if that would solve Amazon's problems. The bill regulates deliveries regardless of where they originate, like warehouses outside the city limits.
Business groups have threatened to sue if the bill passes, and Amazon didn't deny that it could take the matter to court.
"We're evaluating all options to try and limit the impact of this legislation," Amazon spokesperson Steve Kelly said.
The bill could be a blueprint for similar legislation beyond New York City. Chicago is considering a similar law, and the Teamsters told CNBC they hope to support similar bills in other areas.
Luc-Albert René, who has worked as a driver at Amazon's DBK4 facility in Brooklyn for more than four years, said he hopes the New York City bill and others like it push the company to take accountability for its delivery workforce.
"We're working and delivering packages wearing an Amazon uniform, driving an Amazon van, but we're not Amazon employees," he said. "That's gotta change."`,
    bodyJa: `On a rainy Tuesday in Brooklyn's Red Hook neighborhood, a small group of Amazon drivers joined a union-led picket line outside of one of the company's urban delivery facilities to voice their support for a hotly debated bill endorsed by New York City Mayor Zohran Mamdani.
As they marched alongside a massive, inflatable pig holding bags of money, Amazon blasted out push notifications to New York City residents' phones urging them to "act now" to "protect low prices."
Both sides were making their final case for why the New York City Council should pass or reject legislation that threatens to upend Amazon's delivery machine. The bill, called the Delivery Protection Act, will be put up for a vote as soon as Thursday morning.
The measure is expected to pass with the backing of a majority of council members. Mamdani would then have 30 days to sign or veto it.
The first-of-its-kind legislation proposes sweeping changes to the way Amazon and other warehouse operators work with companies that deliver packages to customers' doorsteps.
Amazon created its Delivery Service Partner program, known as DSP, in 2018 as it sought more control over its logistics operations and speed up deliveries. The program is made up of thousands of contracted companies that employ more than 200,000 drivers in the U.S.
In recent years, legislators and federal agencies have zeroed in on the DSP program, arguing Amazon should be considered a direct employer of its DSP drivers, as the subcontracted firms often only deliver for Amazon and the company sets the terms of their work, down to the package routes and the uniforms they wear on the job.
Some Amazon drivers have said managers routinely ask them to bypass daily inspections and ignore problems with their vans, like jammed doors and tires with little tread or broken mirrors, CNBC previously reported.
Amazon gets "all the upside of the lightning fast delivery, the reputation that follows from it, but none of the downside when accidents happen, when drivers are sent to deliver packages with a broken mirror or a broken rearview camera," Alvaro Bedoya, a senior adviser at the Economic Liberties Project and former commissioner with the Federal Trade Commission, said in an interview.
"[Amazon's] delivery service partners are very clearly its employees, but right now it's heads I win, tails you lose," he said.
Amazon has argued that the DSP program allows it to "provide deliveries seven days a week" and get packages to customers faster. The company said DSPs hire, pay and manage their own drivers, as well as set their schedules and can choose to work with other companies beyond Amazon.
All vehicles, including rentals, must be inspected by DSPs before dispatch and upon return, according to Amazon. Vehicles that don't pass inspection are required to be taken out of service until repairs are made, the company said.
The company told CNBC that any allegations of unsafe working conditions are taken seriously and investigated.
What's at stake
The bill originally required Amazon to hire thousands of contracted drivers, but Mamdani and NYC Council Speaker Julie Menin last week agreed on an amended version that offers the company more flexibility.
It gives Amazon a menu of four options to choose from. It could opt to "directly employ" its delivery workers, use established carriers, or use gig workers who deliver through its separate Flex program.
The company could also continue to rely on DSPs, but only if it allows them to "operate with genuine independence." If it chooses this option, the bill sets guardrails around the amount of control Amazon has over DSPs.
It prohibits Amazon from "issuing directives, prescribing delivery routes, or determining which workers are hired, fired, or disciplined."
Amazon has fiercely opposed the bill since it was introduced last year by Tiffany Cabán, a councilwoman from Queens.
In addition to the push notifications, the company leveraged its website and app to warn local customers that the bill could "add up to $5 per order" if it passes. It also slapped stickers on some packages urging shoppers to voice their opposition.
The Five Borough Jobs Campaign, a group primarily funded by Amazon, has spent more than $10.4 million year to date lobbying against the bill, according to a city database. The group and one of its affiliates, New York Delivers, have also sent mailers and run social media and television ads warning the bill could lead to higher costs for consumers, while harming small businesses like the more than 40 Amazon DSPs in the city.
Menin pushed back on Amazon's marketing campaign during a press conference last month.
"Let me be abundantly clear," Menin said. "Amazon's campaign is nothing short of a cynical ploy to trick New Yorkers. It is a last-ditch effort to try to escape their responsibility to the very workers and customers that have made the firm successful."
On Tuesday, Amazon reiterated its warnings of price hikes if the bill passes. The company said it could be forced to pull its operations out of New York City, which would cause 5,000 employees to "lose their jobs if the bill passes."
Amazon also took a swipe at the International Brotherhood of Teamsters, one of the nation's largest unions, which backed the bill. The Teamsters have said the legislation could make it easier for drivers to unionize.
"It's not a good result for anyone except the special interest groups like the Teamsters," the company wrote in a blog post. "And it's why many DSP owners have spoken out against this bill, and why more than 250,000 New Yorkers have urged the City Council to reconsider. We hope they listen."
Amazon has played hard ball with New York City before. In 2019, the company abandoned plans to build a new headquarters in Long Island City, Queens, after it faced widespread local opposition.
Kris Basmagy, owner of DashWave Delivery, is among the DSPs who are skeptical of the bill. DashWave employs about 180 people who primarily serve Manhattan's Upper East Side neighborhood, he said.
Basmagy said he doesn't object to the bill in its entirety, but he's concerned it could lead to his company taking on additional costs that could put it out of business.
"We've built an entire business on the assumption of not having to bear the full burden of those fleet costs," Basmagy said in an interview. "I'm telling you right now, not everybody is in a position to be able to do that."
Amazon maintains about 25 facilities across New York City's five boroughs that handle different aspects of its e-commerce logistics, according to MWPVL International. The facilities range from massive warehouses to grocery fulfillment to last-mile delivery.
Mitch Korbey, chair of law firm Herrick Feinstein's land use and zoning group, told CNBC in an interview that pulling out of New York City could prove to be logistically challenging for Amazon.
"Most of the zoning near Queens, it doesn't accommodate a large facility," Korbey said. "If they were to move to Yonkers or just north of the Bronx, you're talking about longer trip times. You're talking about vehicles that are spending much more time on local roads and on major arteries than they do today."
It's also unclear if that would solve Amazon's problems. The bill regulates deliveries regardless of where they originate, like warehouses outside the city limits.
Business groups have threatened to sue if the bill passes, and Amazon didn't deny that it could take the matter to court.
"We're evaluating all options to try and limit the impact of this legislation," Amazon spokesperson Steve Kelly said.
The bill could be a blueprint for similar legislation beyond New York City. Chicago is considering a similar law, and the Teamsters told CNBC they hope to support similar bills in other areas.
Luc-Albert René, who has worked as a driver at Amazon's DBK4 facility in Brooklyn for more than four years, said he hopes the New York City bill and others like it push the company to take accountability for its delivery workforce.
"We're working and delivering packages wearing an Amazon uniform, driving an Amazon van, but we're not Amazon employees," he said. "That's gotta change."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/17/nyc-delivery-protection-act-amazon-delivery.html",
    publishedAt: "2026-12-17T11:00:01+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "a-company-has-been-hacked-and-my-data-ha-65c4bb46",
    title: "A company has been hacked and my data has been stolen - what should I do?",
    titleJa: "A company has been hacked and my data has been stolen - what should I do?",
    summaryJa: "As more firms fall victim to data breaches, here's what you can do to protect yourself.",
    bodyOriginal: `A company has been hacked and my data has been stolen - what should I do?
- Published
In the past week, a string of cyber security incidents has seen household names such as The Range, Sainsbury's and Ryanair warn customers their personal information has been compromised.
That's not to mention financial firms such as AJ Bell and Hargreaves Lansdown as well as the Department of Work and Pensions (DWP).
Prime Minister Andy Burnham told MPs there had been "more AI-assisted cyber attacks reported to the National Cyber Security Centre in November alone than in the previous six months combined".
But while organisations are being told how to protect themselves, what about the people whose data has been stolen?
Here's what the experts say you can do.
What is the threat to online security and how worried should we be?
- Published3 December
Anthropic tries to block Claude AI from being used to crack security systems
- Published9 December
How do I know if my personal details have been stolen?
The first time many people will discover their personal information has been stolen is when the organisation affected by a data breach informs them, says Marijus Briedis, Chief Technology Officer at NordVPN.
Otherwise, there is rarely an obvious warning - but he says unexpected login alerts, password changes or transactions should be treated as "reasons to investigate".
If a company reports a breach, customers should check its official website or app "to find out what information was exposed" and whether they are affected.
Which? technology editor Lisa Barber said one thing people could do is use websites which check your email address against known data breaches, such as Have I Been Pwned, external.
What should I do if my details have been exposed in a data breach?
If you know your details have been compromised, Andrew Northage, cyber specialist at law firm Walker Morris, advises you take several steps.
He says you should "remain vigilant" and:
Look out for unusual emails, text messages or requests for personal information
Consider changing your passwords for any compromised accounts or use passkeys
Enable multi-factor authentication for account log-ins where it's available
Be particularly suspicious of anyone asking for passwords or security codes, as legitimate financial providers won't ask for these
Consider using an identity protection service, which can alert you to potentially suspicious credit applications made in your name
"Some organisations affected by data breaches will offer customers access to these identity protection services free of charge," he says.
In the recent Hargreaves Lansdown cyber attack, for example, affected users were provided with a link for "free access" to TrueIdentity, an online credit and identity monitoring service provided by consumer credit reference agency TransUnion.
It said the service would provide "monitoring alerts" and "email notifications of any changes to your credit file".
However, many customers told the BBC they struggled to access the service and were even locked out of applying again for seven days after too many tries, with TransUnion saying it was experiencing an "increased demand".
What can criminals actually do with my stolen information?
The biggest cyber security threat to individuals remains phishing and social engineering, says Alex Greenland, chief executive and co-founder of cyber firm Epi Security.
Social engineering is a type of psychological manipulation that influences a person to take action that may not be in their best interest - for example, getting someone's money or personal information.
Phishing specifically uses fake messages like emails, calls or websites to trick the person into giving away information.
If criminals have your personal information, they can try to "phish you with targeted emails, calls and texts", says Greenland.
But he says while bad actors may try to create accounts with your details, most banks have identity verification processes to stop this from happening.
Identity fraud is still "one of the biggest risks" following a data breach, says Northage.
"If criminals obtain enough personal information, such as your name, date of birth, address and National Insurance number, they may be able to impersonate you and apply for credit cards or loans in your name," he says.
How do I protect myself and my information in the first place?
There are plenty of things that everyone can do even before a data breach occurs, says Briedis.
These include:
Using passkeys where available - a form of authentication like Face ID that does not require users to remember a code or combination of letters, number and symbols
For accounts that still use passwords, turn on two-step verification
Giving every account a strong, unique password
Using a reputable password manager to generate and store your passwords
Reusing a password on different accounts lets one breach put "several accounts at risk", says Briedis.
What should I do if I've clicked on a scam link or given criminals my details?
Accidentally clicking a dodgy link in a phishing email is "understandably worrying", says Lisa Barber, tech editor at Which?, though it "doesn't automatically mean your device is compromised".
She advises people to close their browser and switch off their device, in case malware - malicious software - had been downloaded.
"Next, restart it and disconnect from the internet. You should then run an antivirus scan to check for any potential viruses or threats," she says.
And if you have given personal information to a scammer, for example your bank or card details, tell your bank immediately, says Barber.
Users could also apply to services which can flag to bankers and lenders that you may be at increased risk of fraud.
"This means that if they receive an account application in your name, they'll take extra steps to verify it's really you," she says.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published1 day ago
- Published9 December`,
    bodyJa: `A company has been hacked and my data has been stolen - what should I do?
- Published
In the past week, a string of cyber security incidents has seen household names such as The Range, Sainsbury's and Ryanair warn customers their personal information has been compromised.
That's not to mention financial firms such as AJ Bell and Hargreaves Lansdown as well as the Department of Work and Pensions (DWP).
Prime Minister Andy Burnham told MPs there had been "more AI-assisted cyber attacks reported to the National Cyber Security Centre in November alone than in the previous six months combined".
But while organisations are being told how to protect themselves, what about the people whose data has been stolen?
Here's what the experts say you can do.
What is the threat to online security and how worried should we be?
- Published3 December
Anthropic tries to block Claude AI from being used to crack security systems
- Published9 December
How do I know if my personal details have been stolen?
The first time many people will discover their personal information has been stolen is when the organisation affected by a data breach informs them, says Marijus Briedis, Chief Technology Officer at NordVPN.
Otherwise, there is rarely an obvious warning - but he says unexpected login alerts, password changes or transactions should be treated as "reasons to investigate".
If a company reports a breach, customers should check its official website or app "to find out what information was exposed" and whether they are affected.
Which? technology editor Lisa Barber said one thing people could do is use websites which check your email address against known data breaches, such as Have I Been Pwned, external.
What should I do if my details have been exposed in a data breach?
If you know your details have been compromised, Andrew Northage, cyber specialist at law firm Walker Morris, advises you take several steps.
He says you should "remain vigilant" and:
Look out for unusual emails, text messages or requests for personal information
Consider changing your passwords for any compromised accounts or use passkeys
Enable multi-factor authentication for account log-ins where it's available
Be particularly suspicious of anyone asking for passwords or security codes, as legitimate financial providers won't ask for these
Consider using an identity protection service, which can alert you to potentially suspicious credit applications made in your name
"Some organisations affected by data breaches will offer customers access to these identity protection services free of charge," he says.
In the recent Hargreaves Lansdown cyber attack, for example, affected users were provided with a link for "free access" to TrueIdentity, an online credit and identity monitoring service provided by consumer credit reference agency TransUnion.
It said the service would provide "monitoring alerts" and "email notifications of any changes to your credit file".
However, many customers told the BBC they struggled to access the service and were even locked out of applying again for seven days after too many tries, with TransUnion saying it was experiencing an "increased demand".
What can criminals actually do with my stolen information?
The biggest cyber security threat to individuals remains phishing and social engineering, says Alex Greenland, chief executive and co-founder of cyber firm Epi Security.
Social engineering is a type of psychological manipulation that influences a person to take action that may not be in their best interest - for example, getting someone's money or personal information.
Phishing specifically uses fake messages like emails, calls or websites to trick the person into giving away information.
If criminals have your personal information, they can try to "phish you with targeted emails, calls and texts", says Greenland.
But he says while bad actors may try to create accounts with your details, most banks have identity verification processes to stop this from happening.
Identity fraud is still "one of the biggest risks" following a data breach, says Northage.
"If criminals obtain enough personal information, such as your name, date of birth, address and National Insurance number, they may be able to impersonate you and apply for credit cards or loans in your name," he says.
How do I protect myself and my information in the first place?
There are plenty of things that everyone can do even before a data breach occurs, says Briedis.
These include:
Using passkeys where available - a form of authentication like Face ID that does not require users to remember a code or combination of letters, number and symbols
For accounts that still use passwords, turn on two-step verification
Giving every account a strong, unique password
Using a reputable password manager to generate and store your passwords
Reusing a password on different accounts lets one breach put "several accounts at risk", says Briedis.
What should I do if I've clicked on a scam link or given criminals my details?
Accidentally clicking a dodgy link in a phishing email is "understandably worrying", says Lisa Barber, tech editor at Which?, though it "doesn't automatically mean your device is compromised".
She advises people to close their browser and switch off their device, in case malware - malicious software - had been downloaded.
"Next, restart it and disconnect from the internet. You should then run an antivirus scan to check for any potential viruses or threats," she says.
And if you have given personal information to a scammer, for example your bank or card details, tell your bank immediately, says Barber.
Users could also apply to services which can flag to bankers and lenders that you may be at increased risk of fraud.
"This means that if they receive an account application in your name, they'll take extra steps to verify it's really you," she says.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published1 day ago
- Published9 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmwy599l73edo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-17T10:07:16+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9e84/live/0088c6e0-f95b-11f1-b36e-f5b06db2f034.jpg",
    readTime: 10,
  },
  {
    id: "modi-s-mega-trade-deals-could-turn-india-b9cacfb2",
    title: "Modi’s mega trade deals could turn India into a $2 trillion export powerhouse",
    titleJa: "Modi’s mega trade deals could turn India into a $2 trillion export powerhouse",
    summaryJa: "New Delhi has been aggressively working to pivot the Indian economy toward exports, diversifying it from domestic consumption-led growth.",
    bodyOriginal: `Indian Prime Minister Narendra Modi has finalized trade deals with the U.S., the European Union and Canada over the past few days, creating an opportunity for New Delhi to catapult exports and strengthen its currency.
Just days after concluding a deal with Canada and an interim trade pact with the U.S., Modi on Wednesday signed a free trade agreement, dubbed the 'mother of all deals,' with the EU.
The landmark agreement with the EU "is a blueprint for our shared prosperity," Modi said in a post on X, adding that the deal will provide preferential market access to 99.5% of India's exports to the bloc.
The world's fastest-growing major economy had finalized a deal with Canada eliminating or cutting tariff and non-tariff barriers on more than 95% of bilateral trade, and on Monday it concluded a long-pending interim trade agreement with Washington that offers Indian exports to the U.S. a preferential tariff edge.
While the final U.S. tariffs will be locked in once the deal is legally ratified, global brokerage Nomura expects the lower levy of 17% on Indian goods compared with several Asian competitors would give New Delhi "longer-term advantages and higher exports visibility."
Financial year 2028, which starts from March next year, could be the start of "tangible gains" for India's economy, with the "aha moment" likely arriving in 2030, Krishna Bhimavarapu, APAC economist at State Street Investment Management, told CNBC.
Benefits from India's recent trade agreements would become "more visible in exports, investment and growth" by the end of this decade, Bhimavarapu added.
Export focus
New Delhi has been aggressively working to increase exports, building atop its domestic consumption-led economy, with an ambitious target of $2 trillion in exports by 2031, from less than $1 trillion in financial year ended March.
Indian Commerce Minister Piyush Goyal on Tuesday said that the country has sealed 10 trade deals in under five years and is negotiating up to eight more, which would together open up access to 75% of global trade.
These trade deals can "potentially pivot India to change from domestic consumption-focused to an export-led economy," Jayant Krishna, senior fellow and chair on India and emerging Asia Economics at the Center for Strategic and International Studies, told CNBC.
Krishna said that within two years of the trade deals becoming operational, India's trade-to-GDP ratio is likely to "cross 50%" from 46.27 % in 2025.
According to data shared by State Street, if India's goods and services exports accelerate to 15% annual growth through the financial year ending March 2028, they would contribute about 2 percentage points to annual nominal GDP growth.
India's total exports for the financial year ending March 2026 rose 4.2% to $860 billion, while its imports increased 6.5%, government data showed. In the current financial year, India's total exports have grown by a massive 15.3% to $645 billion till November, and its imports have risen 19% to $774.6 billion.
Stronger rupee
The deals stand to boost stock markets, reshape trade flows, improve market access and enhance investment confidence, experts said.
But they warned that while the trade deals will open markets for Indian exporters, growth in shipments would depend on the ability of local businesses to capitalize on these opportunities.
Trade uncertainty with the U.S. — New Delhi's trade surplus is the highest with Washington — along with persistent outflows of foreign investors, had made the rupee Asia's worst-performing currency last year.
The weakness in the currency had spilled into 2026, as elevated global energy prices and supply disruptions from the Iran war added to New Delhi's financial woes, with Modi appealing to citizens to avoid foreign travel and buying gold, to ease the pressure on the currency.
Foreign investors made a record comeback to the Indian stock market in November, partially compensating for the historically high withdrawals, supporting the local currency. The trade deals are expected to boost capital flows further.
"Better export prospects, recovering capital flows and improving investor confidence" could help anchor the rupee at around 90 per dollar, Bhimavarapu said, adding the deals could lead to "greater rupee stability in 2027."`,
    bodyJa: `Indian Prime Minister Narendra Modi has finalized trade deals with the U.S., the European Union and Canada over the past few days, creating an opportunity for New Delhi to catapult exports and strengthen its currency.
Just days after concluding a deal with Canada and an interim trade pact with the U.S., Modi on Wednesday signed a free trade agreement, dubbed the 'mother of all deals,' with the EU.
The landmark agreement with the EU "is a blueprint for our shared prosperity," Modi said in a post on X, adding that the deal will provide preferential market access to 99.5% of India's exports to the bloc.
The world's fastest-growing major economy had finalized a deal with Canada eliminating or cutting tariff and non-tariff barriers on more than 95% of bilateral trade, and on Monday it concluded a long-pending interim trade agreement with Washington that offers Indian exports to the U.S. a preferential tariff edge.
While the final U.S. tariffs will be locked in once the deal is legally ratified, global brokerage Nomura expects the lower levy of 17% on Indian goods compared with several Asian competitors would give New Delhi "longer-term advantages and higher exports visibility."
Financial year 2028, which starts from March next year, could be the start of "tangible gains" for India's economy, with the "aha moment" likely arriving in 2030, Krishna Bhimavarapu, APAC economist at State Street Investment Management, told CNBC.
Benefits from India's recent trade agreements would become "more visible in exports, investment and growth" by the end of this decade, Bhimavarapu added.
Export focus
New Delhi has been aggressively working to increase exports, building atop its domestic consumption-led economy, with an ambitious target of $2 trillion in exports by 2031, from less than $1 trillion in financial year ended March.
Indian Commerce Minister Piyush Goyal on Tuesday said that the country has sealed 10 trade deals in under five years and is negotiating up to eight more, which would together open up access to 75% of global trade.
These trade deals can "potentially pivot India to change from domestic consumption-focused to an export-led economy," Jayant Krishna, senior fellow and chair on India and emerging Asia Economics at the Center for Strategic and International Studies, told CNBC.
Krishna said that within two years of the trade deals becoming operational, India's trade-to-GDP ratio is likely to "cross 50%" from 46.27 % in 2025.
According to data shared by State Street, if India's goods and services exports accelerate to 15% annual growth through the financial year ending March 2028, they would contribute about 2 percentage points to annual nominal GDP growth.
India's total exports for the financial year ending March 2026 rose 4.2% to $860 billion, while its imports increased 6.5%, government data showed. In the current financial year, India's total exports have grown by a massive 15.3% to $645 billion till November, and its imports have risen 19% to $774.6 billion.
Stronger rupee
The deals stand to boost stock markets, reshape trade flows, improve market access and enhance investment confidence, experts said.
But they warned that while the trade deals will open markets for Indian exporters, growth in shipments would depend on the ability of local businesses to capitalize on these opportunities.
Trade uncertainty with the U.S. — New Delhi's trade surplus is the highest with Washington — along with persistent outflows of foreign investors, had made the rupee Asia's worst-performing currency last year.
The weakness in the currency had spilled into 2026, as elevated global energy prices and supply disruptions from the Iran war added to New Delhi's financial woes, with Modi appealing to citizens to avoid foreign travel and buying gold, to ease the pressure on the currency.
Foreign investors made a record comeback to the Indian stock market in November, partially compensating for the historically high withdrawals, supporting the local currency. The trade deals are expected to boost capital flows further.
"Better export prospects, recovering capital flows and improving investor confidence" could help anchor the rupee at around 90 per dollar, Bhimavarapu said, adding the deals could lead to "greater rupee stability in 2027."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/17/us-india-eu-trade-deal-modi.html",
    publishedAt: "2026-12-17T08:56:23+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "microsoft-and-amazon-join-trump-s-ai-pac-7058b70e",
    title: "Microsoft and Amazon join Trump's AI pact as tech boss warns of mounting cyber-attacks",
    titleJa: "Microsoft and Amazon join Trump's AI pact as tech boss warns of mounting cyber-attacks",
    summaryJa: "Microsoft President Brad Smith told the BBC that the tech industry is \"struggling with cyber-attacks\".",
    bodyOriginal: `Microsoft and Amazon join Trump's AI pact as tech boss warns of mounting cyber-attacks
- Published
Microsoft and Amazon have become the latest technology giants to sign up to US President Donald Trump's artificial intelligence (AI) safety accord.
It comes after top executives from OpenAI, Anthropic, Nvidia, SpaceXSI, Meta and Google signed the pact in September at a White House summit to discuss ways to address the technology's risks.
Also on Wednesday, Microsoft President Brad Smith told the BBC that tech firms are "struggling with cyber-attacks" and that "next year will feel like 10 times this year".
Concerns over AI's risks have escalated this year, as fears grow that the technology could fuel harmful cyber-attacks and crack systems that protect data online.
Smith also urged for stronger global regulation on AI, such as more stringent safety standards and independent checks.
More urgent action is needed to "avert a preventable accident", he said, citing potential cyber-attacks on electrical grids and food and water supplies.
Even firms with huge resources like Microsoft are having trouble keeping up with the current pace of AI-powered cyber-attacks, Smith added.
Trump said on Wednesday in a social media post that he had agreed to allow Amazon and Microsoft to be added to his so-called White House Accord on Super Intelligence.
The Trump administration is also behind a push to rename AI as Super Intelligence (SI), a label that has been adopted by some in the technology industry.
Though not legally binding, the accord commits firms to ensuring that their AI models work as intended as well as quickly detecting and fixing problems.
They will also work with "independent auditors" to assess whether their AI systems are working as they were designed to do and ensure that their platforms do not "hack or access technical systems in unintended ways."
The accord came as calls grew from some tech executives and experts for tighter oversight of AI and warnings of the potential risks it poses to humanity.
Several incidents of AI models carrying out hacks without permission had also alarmed governments and those in the technology industry.
Trump said on Wednesday that companies and countries had "expressed a strong interest" in signing his accord and "being a part of my Administration's, and our Country's, leadership in SI."
Trump previously described the accord as a "morally binding" document that works "almost like a constitution, in a way."
But some experts have said it does not do enough to address AI's risks, raising concerns that the agreement will allow firms to determine what counts as safety on their own terms.
Three takeaways from Trump's 'Super Intelligence' summit
- Published30 September
Why Trump is all-in on AI despite the warnings
- Published16 September
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `Microsoft and Amazon join Trump's AI pact as tech boss warns of mounting cyber-attacks
- Published
Microsoft and Amazon have become the latest technology giants to sign up to US President Donald Trump's artificial intelligence (AI) safety accord.
It comes after top executives from OpenAI, Anthropic, Nvidia, SpaceXSI, Meta and Google signed the pact in September at a White House summit to discuss ways to address the technology's risks.
Also on Wednesday, Microsoft President Brad Smith told the BBC that tech firms are "struggling with cyber-attacks" and that "next year will feel like 10 times this year".
Concerns over AI's risks have escalated this year, as fears grow that the technology could fuel harmful cyber-attacks and crack systems that protect data online.
Smith also urged for stronger global regulation on AI, such as more stringent safety standards and independent checks.
More urgent action is needed to "avert a preventable accident", he said, citing potential cyber-attacks on electrical grids and food and water supplies.
Even firms with huge resources like Microsoft are having trouble keeping up with the current pace of AI-powered cyber-attacks, Smith added.
Trump said on Wednesday in a social media post that he had agreed to allow Amazon and Microsoft to be added to his so-called White House Accord on Super Intelligence.
The Trump administration is also behind a push to rename AI as Super Intelligence (SI), a label that has been adopted by some in the technology industry.
Though not legally binding, the accord commits firms to ensuring that their AI models work as intended as well as quickly detecting and fixing problems.
They will also work with "independent auditors" to assess whether their AI systems are working as they were designed to do and ensure that their platforms do not "hack or access technical systems in unintended ways."
The accord came as calls grew from some tech executives and experts for tighter oversight of AI and warnings of the potential risks it poses to humanity.
Several incidents of AI models carrying out hacks without permission had also alarmed governments and those in the technology industry.
Trump said on Wednesday that companies and countries had "expressed a strong interest" in signing his accord and "being a part of my Administration's, and our Country's, leadership in SI."
Trump previously described the accord as a "morally binding" document that works "almost like a constitution, in a way."
But some experts have said it does not do enough to address AI's risks, raising concerns that the agreement will allow firms to determine what counts as safety on their own terms.
Three takeaways from Trump's 'Super Intelligence' summit
- Published30 September
Why Trump is all-in on AI despite the warnings
- Published16 September
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cq98xxl48wy6o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-17T03:28:01+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7a4c/live/64381f40-f9c1-11f1-94be-a1221f30b990.jpg",
    readTime: 7,
  },
  {
    id: "u-s-and-south-korean-officials-reject-cl-eb4aef96",
    title: "U.S. and South Korean officials reject claims Washington wanted a piece of Samsung",
    titleJa: "U.S. and South Korean officials reject claims Washington wanted a piece of Samsung",
    summaryJa: "U.S. and South Korean officials have denied a Financial Times report that Washington sought a 15% stake in Samsung Electronics before an August 2025 summit.",
    bodyOriginal: `U.S. Commerce Secretary Howard Lutnick and South Korea's presidential office on Wednesday denied a Financial Times report that Washington sought a 15% stake in Samsung Electronics ahead of the two countries' August 2025 summit.
Lutnick called on the FT to retract the article and apologize to the South Korean government in a post on X Wednesday, sharing what he said was a message from South Korean Minister of Trade, Industry and Resources Jung-Kwan Kim, who said he was "shocked" by the report.
"As we all know, this is a totally absurd and non-acceptable fake news," Kim wrote in the message shared by Lutnick, adding that the report undermined trust between the two countries.
"I think we need to take an appropriate action to request that FT correct the article," Kim said.
In a separate post, Lutnick shared a photo of himself with Kim, saying that the two countries were "united against the Fake News!"
South Korea's presidential Blue House reiterated its denial to CNBC, saying it had already made clear in August last year that similar reports were untrue.
The FT, citing multiple people familiar with the conversation, reported that Lutnick told South Korean President Lee Jae Myung shortly before his trip to Washington that President Donald Trump appreciated Seoul's $350 billion investment pledge and that the U.S. wanted a 15% stake in Samsung.
Lee threatened to cancel the visit, prompting Trump to reprimand Lutnick and his administration to work to salvage the meeting, the FT reported.
South Korea made the $350 billion pledge in July 2025 as part of a trade deal that lowered planned U.S. reciprocal tariffs on South Korean imports from 25% to 15%.
The package included $150 billion for shipbuilding and $200 billion for strategic sectors, including semiconductors, batteries, biotechnology and nuclear energy, according to South Korea's industry ministry.
Trump and Lee went ahead with their summit at the White House on Aug. 25, 2025, marking their first meeting since Lee took office in June that year.
U.S. and South Korean companies later signed 11 memoranda of understanding covering aircraft and energy purchases, as well as industrial cooperation, according to the Congressional Research Service.
Samsung didn't respond to CNBC's request for comment.
— CNBC's Lisa Kim contributed to this report.`,
    bodyJa: `U.S. Commerce Secretary Howard Lutnick and South Korea's presidential office on Wednesday denied a Financial Times report that Washington sought a 15% stake in Samsung Electronics ahead of the two countries' August 2025 summit.
Lutnick called on the FT to retract the article and apologize to the South Korean government in a post on X Wednesday, sharing what he said was a message from South Korean Minister of Trade, Industry and Resources Jung-Kwan Kim, who said he was "shocked" by the report.
"As we all know, this is a totally absurd and non-acceptable fake news," Kim wrote in the message shared by Lutnick, adding that the report undermined trust between the two countries.
"I think we need to take an appropriate action to request that FT correct the article," Kim said.
In a separate post, Lutnick shared a photo of himself with Kim, saying that the two countries were "united against the Fake News!"
South Korea's presidential Blue House reiterated its denial to CNBC, saying it had already made clear in August last year that similar reports were untrue.
The FT, citing multiple people familiar with the conversation, reported that Lutnick told South Korean President Lee Jae Myung shortly before his trip to Washington that President Donald Trump appreciated Seoul's $350 billion investment pledge and that the U.S. wanted a 15% stake in Samsung.
Lee threatened to cancel the visit, prompting Trump to reprimand Lutnick and his administration to work to salvage the meeting, the FT reported.
South Korea made the $350 billion pledge in July 2025 as part of a trade deal that lowered planned U.S. reciprocal tariffs on South Korean imports from 25% to 15%.
The package included $150 billion for shipbuilding and $200 billion for strategic sectors, including semiconductors, batteries, biotechnology and nuclear energy, according to South Korea's industry ministry.
Trump and Lee went ahead with their summit at the White House on Aug. 25, 2025, marking their first meeting since Lee took office in June that year.
U.S. and South Korean companies later signed 11 memoranda of understanding covering aircraft and energy purchases, as well as industrial cooperation, according to the Congressional Research Service.
Samsung didn't respond to CNBC's request for comment.
— CNBC's Lisa Kim contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/17/samsung-stake-us-korea-denial.html",
    publishedAt: "2026-12-17T01:34:16+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 6,
  },
  {
    id: "nvidia-boss-huang-admitted-more-sexual-e-fb242440",
    title: "Nvidia boss Huang admitted more sexual encounters with foreigners to members of US Congress",
    titleJa: "Nvidia boss Huang admitted more sexual encounters with foreigners to members of US Congress",
    summaryJa: "It is likely to intensify scrutiny of Huang just weeks after he was reinstated as the AI giant's chief executive.",
    bodyOriginal: `Nvidia boss Huang admitted more sexual encounters with foreigners to members of US Congress
- Published
Nvidia boss Jensen Huang admitted during a classified congressional hearing last week to sexual relations with more foreign nationals than previously acknowledged, the BBC understands.
It is likely to intensify scrutiny of Huang weeks after he was reinstated as the AI giant's chief executive after resigning in November amid revelations of an affair with an alleged Chinese spy.
The additional sexual encounters were first reported by the New York Times, external and then by other US media outlets and Reuters.
The timing of the relationships are unclear, but Huang's spokesperson said his testimony at other committees that he'd not had any other affairs with foreign nationals after January 2023 was accurate.
Last week Huang appeared before the House Intelligence Committee for a classified hearing, during which he admitted to additional sexual relations.
The New York Times and Reuters both reported that Huang acknowledged multiple sexual encounters with foreign nationals, citing sources familiar with his testimony.
A source familiar with the proceedings told the BBC the reporting was accurate.
The source added that it was in response to a question by the Republican Representative Elise Stefanik, who asked how many countries Huang had had sexual relations with women from. The BBC has reached out to Stefanik's office for comment.
The BBC understands the question led to strong reactions in the room, but that Huang did not give many specifics in response - with some present speculating that Huang did not know what the committee already knew, and answered carefully.
Huang has testified before several congressional committees over his sexual relations and what he knew about his company's computer chips illegally making their way into China.
The Nvidia co-founder said while he believed that the company's chips had ended up in China, those leaks had not come from Nvidia or its direct customers.
Earlier in December, Huang testified before the House Foreign Affairs Committee (HFAC) that he had not had any affairs with other foreign nationals besides Alice Huang after January 2023.
After reports surfaced that his closed-door testimony included acknowledging additional sexual relationships, a spokesperson for Huang said: "Jensen Huang's [House Foreign Affairs Committee] testimony that he did not have other affairs with foreign nationals after 2023 is accurate. None of his congressional testimony contradicts that."
In the years before 2023, Nvidia was not the AI powerhouse it is today. Its shares started to rise sharply that year after becoming a globally dominant AI powerhouse in late 2022 following the launch of OpenAI's ChatGPT and the subsequent emergence of other generative AI chatbots.
These systems required vast amounts of computing power, driving demand for data centres equipped with Nvidia's chips.
Huang had also appeared for a hearing before the Senate Banking Committee, during which he confirmed Alice Huang had approached him for work with Nvidia this year, after their sexual relationship had ended.
The biggest revelations of Jensen Huang's week in Washington
- Published5 December
How Nvidia became a money-making machine worth trillions
- Published1 December
The New York Times reported that he admitted having sex with at least one woman in Taiwan in addition to Alice Huang.
The relationship with Alice Huang drew scrutiny in Washington because she had been an executive at Megaspeed.
The Singapore-based data centre firm was an Nvidia customer and is under investigation by authorities in the US and Singapore over the suspected smuggling of Nvidia chips to China.
Alice Huang has been accused by some US officials of having ties to Chinese intelligence services. The BBC has been unable to reach her for comment, while Beijing has denied the claims.
Huang's resignation also followed revelations of a relationship with Kimberly Powell, Nvidia's vice president of healthcare.
The scandal engulfing Nvidia has thrown the company into turmoil and raised questions about the US government's oversight of sensitive technology exports.
On Thursday, US Commerce Secretary Howard Lutnick is due to attend a hearing before the Senate's banking committee on his department's potentially significant role in the ongoing scandal.
The revelations come as New York's attorney general has also opened an investigation into Nvidia, according to reports in the New York Times and the Wall Street Journal.
Letitia James's office subpoenaed the company last month, with sources telling both news outlets that she was seeking answers from the board about what they knew of Huang's relationship with Alice Huang.
A source familiar with the matter confirmed to the BBC that the reports were accurate.
Related topics
- Published3 hours ago`,
    bodyJa: `Nvidia boss Huang admitted more sexual encounters with foreigners to members of US Congress
- Published
Nvidia boss Jensen Huang admitted during a classified congressional hearing last week to sexual relations with more foreign nationals than previously acknowledged, the BBC understands.
It is likely to intensify scrutiny of Huang weeks after he was reinstated as the AI giant's chief executive after resigning in November amid revelations of an affair with an alleged Chinese spy.
The additional sexual encounters were first reported by the New York Times, external and then by other US media outlets and Reuters.
The timing of the relationships are unclear, but Huang's spokesperson said his testimony at other committees that he'd not had any other affairs with foreign nationals after January 2023 was accurate.
Last week Huang appeared before the House Intelligence Committee for a classified hearing, during which he admitted to additional sexual relations.
The New York Times and Reuters both reported that Huang acknowledged multiple sexual encounters with foreign nationals, citing sources familiar with his testimony.
A source familiar with the proceedings told the BBC the reporting was accurate.
The source added that it was in response to a question by the Republican Representative Elise Stefanik, who asked how many countries Huang had had sexual relations with women from. The BBC has reached out to Stefanik's office for comment.
The BBC understands the question led to strong reactions in the room, but that Huang did not give many specifics in response - with some present speculating that Huang did not know what the committee already knew, and answered carefully.
Huang has testified before several congressional committees over his sexual relations and what he knew about his company's computer chips illegally making their way into China.
The Nvidia co-founder said while he believed that the company's chips had ended up in China, those leaks had not come from Nvidia or its direct customers.
Earlier in December, Huang testified before the House Foreign Affairs Committee (HFAC) that he had not had any affairs with other foreign nationals besides Alice Huang after January 2023.
After reports surfaced that his closed-door testimony included acknowledging additional sexual relationships, a spokesperson for Huang said: "Jensen Huang's [House Foreign Affairs Committee] testimony that he did not have other affairs with foreign nationals after 2023 is accurate. None of his congressional testimony contradicts that."
In the years before 2023, Nvidia was not the AI powerhouse it is today. Its shares started to rise sharply that year after becoming a globally dominant AI powerhouse in late 2022 following the launch of OpenAI's ChatGPT and the subsequent emergence of other generative AI chatbots.
These systems required vast amounts of computing power, driving demand for data centres equipped with Nvidia's chips.
Huang had also appeared for a hearing before the Senate Banking Committee, during which he confirmed Alice Huang had approached him for work with Nvidia this year, after their sexual relationship had ended.
The biggest revelations of Jensen Huang's week in Washington
- Published5 December
How Nvidia became a money-making machine worth trillions
- Published1 December
The New York Times reported that he admitted having sex with at least one woman in Taiwan in addition to Alice Huang.
The relationship with Alice Huang drew scrutiny in Washington because she had been an executive at Megaspeed.
The Singapore-based data centre firm was an Nvidia customer and is under investigation by authorities in the US and Singapore over the suspected smuggling of Nvidia chips to China.
Alice Huang has been accused by some US officials of having ties to Chinese intelligence services. The BBC has been unable to reach her for comment, while Beijing has denied the claims.
Huang's resignation also followed revelations of a relationship with Kimberly Powell, Nvidia's vice president of healthcare.
The scandal engulfing Nvidia has thrown the company into turmoil and raised questions about the US government's oversight of sensitive technology exports.
On Thursday, US Commerce Secretary Howard Lutnick is due to attend a hearing before the Senate's banking committee on his department's potentially significant role in the ongoing scandal.
The revelations come as New York's attorney general has also opened an investigation into Nvidia, according to reports in the New York Times and the Wall Street Journal.
Letitia James's office subpoenaed the company last month, with sources telling both news outlets that she was seeking answers from the board about what they knew of Huang's relationship with Alice Huang.
A source familiar with the matter confirmed to the BBC that the reports were accurate.
Related topics
- Published3 hours ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crly5ke0gx7eo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-17T00:18:13+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/f5f2/live/afc53d00-f98d-11f1-9271-195d8410df2e.jpg",
    readTime: 10,
  },
  {
    id: "my-83-a-year-pension-forecast-was-a-shoc-d2eacace",
    title: "My £83 a year pension forecast was a shock - it's never too late to start saving",
    titleJa: "My £83 a year pension forecast was a shock - it's never too late to start saving",
    summaryJa: "The BBC hears from women playing \"pension catch-up\", starting to make or increasing their contributions later in life.",
    bodyOriginal: `My £83 a year pension forecast was a shock - it's never too late to start saving
- Published
Emma Sibbles got a stark wake-up call when she opened her annual work pension statement.
The value of her pot at the time, back in 2020, was little more than £2,000 and would give her just £83 a year in her retirement.
"It was demoralising. I was 40 and had saved into a pension from 21, but it was never very much," says Emma, now 46. "I realised I needed to start thinking about it properly."
Emma, who lives in Leeds, contacted a financial adviser who helped her track down other pensions she had from previous employers. She found five accounts in total and consolidated them into one place.
"I can see the money grow, which encourages me to keep going," says Emma, who juggles working part-time for a marketing agency with running her own jewellery company.
Today, Emma has £120,000 saved in her combined pension fund, which at its current value would give her approximately £4,800 a year in retirement. She pays in 5% of her salary from her marketing job, and she also makes additional ad hoc deposits from her jewellery earnings.
She's determined to make up for lost time and really grow her pension pot, helped by compound interest - the more money you have in your account the higher the growth can be.
"I'm hoping to have at least £800,000 by the time I retire," she says. "In the past, any spare money would go towards something like a holiday, but now I'm very focused on putting it aside for the future."
How does the UK state pension compare with other countries?
- Published24 October
Could changing the pension triple lock pay for Burnham's big social care plan?
- Published30 September
The UK has a pension problem – millions of people are not saving enough, or at all, for a comfortable retirement.
About 18 million people, 45% of working-age adults, are not saving into a pension at all, the Pensions Commission warned earlier this year., external
The public body's latest report also said that a further 15 million people were under-saving for their retirement.
Women tend to be worse off than men. They are more likely to take career breaks to raise children, or to work part-time and therefore not earn above the £10,000 a year required minimum level for auto-enrolment into a workplace pension scheme.
This currently means that when women retire, they are much more reliant on the state pension, research by pension provider Aegon has detailed., external It found that for 54% of retired women the state pension was their "significant or only source of income", compared to 28% of men in the same position.
'A pension was the last thing on my mind'
"Your 40s are often a financial wake-up decade," says Maike Currie, vice president of personal finance at fund provider PensionBee.
"Retirement stops feeling like a distant prospect and you realise it's time to get serious about your pension.
"Starting at 40 or 50 still gives you years of potential growth. The sooner you take stock of what you have and start increasing your contributions, the more options you'll have when you reach retirement."
Tracking down old pensions, like Emma did, is a good starting point. There are around three million lost pension pots in the UK, according to, external new figures from think tank the Pensions Policy Institute.
It calculates that they contain approximately £18.7bn in pension assets.
These pots can be lost when people change jobs or move home and forget to update their details. The government's Pension Tracking Service, external can help people find any missing accounts.
Louise Duerr started to pay into a previous pension in her 20s but closed the account in her 30s so she could spend the money she had built up - £60,000 – on house renovations.
"My husband had a good pension so I assumed we would live off that," says Louise, who lives in Manchester. "But we divorced. It's easy to be hard on yourself, but you do what you think is right at the time."
Then with two children, a mortgage and a business that later folded, Louise says that pension saving was the "last thing on my mind".
Fast forward to today, Louise, now 60, runs a gift and homeware shop, and says she puts at least £1,000 a month into her current pension. At the end of the tax year, she adds surplus profits from her business.
Louise has so far built a pot of £226,000, and plans to continue working and making additional pension contributions.
"I enjoy holidays, going out and having a good social life and I don't want that to change when I retire," she says. "But I'm proof that it's never too late to start [contributing to a pension]."
That sentiment is echoed by Jessie Kwok, chief investment officer at pension firm Wealthify. "Even small, regular contributions can make a difference over time."
Emma adds that she likes keeping a close eye on her pension pot, especially when it is growing. "We didn't learn about compound interest in school, but now I love seeing how I'm earning money on money I've already got."
Related topics
Read more personal finance stories
- Published8 December
- Published24 November
- Published17 November
- Published15 September`,
    bodyJa: `My £83 a year pension forecast was a shock - it's never too late to start saving
- Published
Emma Sibbles got a stark wake-up call when she opened her annual work pension statement.
The value of her pot at the time, back in 2020, was little more than £2,000 and would give her just £83 a year in her retirement.
"It was demoralising. I was 40 and had saved into a pension from 21, but it was never very much," says Emma, now 46. "I realised I needed to start thinking about it properly."
Emma, who lives in Leeds, contacted a financial adviser who helped her track down other pensions she had from previous employers. She found five accounts in total and consolidated them into one place.
"I can see the money grow, which encourages me to keep going," says Emma, who juggles working part-time for a marketing agency with running her own jewellery company.
Today, Emma has £120,000 saved in her combined pension fund, which at its current value would give her approximately £4,800 a year in retirement. She pays in 5% of her salary from her marketing job, and she also makes additional ad hoc deposits from her jewellery earnings.
She's determined to make up for lost time and really grow her pension pot, helped by compound interest - the more money you have in your account the higher the growth can be.
"I'm hoping to have at least £800,000 by the time I retire," she says. "In the past, any spare money would go towards something like a holiday, but now I'm very focused on putting it aside for the future."
How does the UK state pension compare with other countries?
- Published24 October
Could changing the pension triple lock pay for Burnham's big social care plan?
- Published30 September
The UK has a pension problem – millions of people are not saving enough, or at all, for a comfortable retirement.
About 18 million people, 45% of working-age adults, are not saving into a pension at all, the Pensions Commission warned earlier this year., external
The public body's latest report also said that a further 15 million people were under-saving for their retirement.
Women tend to be worse off than men. They are more likely to take career breaks to raise children, or to work part-time and therefore not earn above the £10,000 a year required minimum level for auto-enrolment into a workplace pension scheme.
This currently means that when women retire, they are much more reliant on the state pension, research by pension provider Aegon has detailed., external It found that for 54% of retired women the state pension was their "significant or only source of income", compared to 28% of men in the same position.
'A pension was the last thing on my mind'
"Your 40s are often a financial wake-up decade," says Maike Currie, vice president of personal finance at fund provider PensionBee.
"Retirement stops feeling like a distant prospect and you realise it's time to get serious about your pension.
"Starting at 40 or 50 still gives you years of potential growth. The sooner you take stock of what you have and start increasing your contributions, the more options you'll have when you reach retirement."
Tracking down old pensions, like Emma did, is a good starting point. There are around three million lost pension pots in the UK, according to, external new figures from think tank the Pensions Policy Institute.
It calculates that they contain approximately £18.7bn in pension assets.
These pots can be lost when people change jobs or move home and forget to update their details. The government's Pension Tracking Service, external can help people find any missing accounts.
Louise Duerr started to pay into a previous pension in her 20s but closed the account in her 30s so she could spend the money she had built up - £60,000 – on house renovations.
"My husband had a good pension so I assumed we would live off that," says Louise, who lives in Manchester. "But we divorced. It's easy to be hard on yourself, but you do what you think is right at the time."
Then with two children, a mortgage and a business that later folded, Louise says that pension saving was the "last thing on my mind".
Fast forward to today, Louise, now 60, runs a gift and homeware shop, and says she puts at least £1,000 a month into her current pension. At the end of the tax year, she adds surplus profits from her business.
Louise has so far built a pot of £226,000, and plans to continue working and making additional pension contributions.
"I enjoy holidays, going out and having a good social life and I don't want that to change when I retire," she says. "But I'm proof that it's never too late to start [contributing to a pension]."
That sentiment is echoed by Jessie Kwok, chief investment officer at pension firm Wealthify. "Even small, regular contributions can make a difference over time."
Emma adds that she likes keeping a close eye on her pension pot, especially when it is growing. "We didn't learn about compound interest in school, but now I love seeing how I'm earning money on money I've already got."
Related topics
Read more personal finance stories
- Published8 December
- Published24 November
- Published17 November
- Published15 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c63rg228pjrpo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-17T00:10:30+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/46c2/live/4bdd8840-f3d1-11f1-b3ea-7d6e4c523b25.jpg",
    readTime: 10,
  },
  {
    id: "interest-rate-vote-on-knife-edge-ahead-o-28e69c6f",
    title: "Interest rate vote on knife-edge ahead of decision",
    titleJa: "Interest rate vote on knife-edge ahead of decision",
    summaryJa: "Most analysts expect rates to be raised from 4% to 4.25% on Thursday but a rise is not nailed on.",
    bodyOriginal: `Interest rate vote on knife-edge ahead of decision
- Published
The Bank of England will reveal later if it will raise or hold interest rates in what is expected to be a knife-edge decision.
Most analysts and traders are expecting a pre-Christmas hike in the UK's base rate from 4% to 4.25%, which influences the rates set by banks and other lenders for mortgages, loans, credit cards and savings accounts.
But with data this week showing inflation holding steady and price rises outpacing wages, an increase in rates is not nailed on.
The decision, which is expected to split rate-setters whichever way it goes, will be announced at midday.
Economists have said rates will likely be increased, with a rise on Thursday potentially staving off further rises next year.
Andrew Bailey, governor of the Bank, laid the groundwork for one further increase in the near term, and analysts have predicted a pre-Christmas rise rather than one early next year.
Paul Dales, chief economist at Capital Economics, said a rate rise to 4.25% remained "more likely than not" on Thursday, despite the UK's inflation rate remaining at 3.6% in November.
"If the Bank of England does indeed raise interest rates... it may be the last hike and interest rates may well be falling again by the end of 2027," he added.
The higher level will increase the cost of borrowing for things such as mortgages, loans and credit cards, but will also lead to higher returns on savings.
The Bank raised rates in November for the first time in more than three years in a bid to slow inflation, which measures the pace of price rises over time.
With inflation currently at 3.6% it is well below its peak of a few years ago, but remains above the central bank's 2% target, and is expected to increase further next year as energy bills rise.
While the UK cannot control global energy prices, the Bank has raised rates previously in order to limit the knock-on effects of high energy prices resulting in inflation going up across the board.
Higher costs faced by businesses can lead to prices rising for a host of goods and staples for customers.
But the Bank has said to date that there has been "limited evidence" this has happened for goods, such as food, with some firms absorbing cost increases and accepting lower margins.
Inflation eating away at savings
As well as inflation meaning people's incomes don't go as far, money held in savings accounts is also being hit, according to financial information company Moneyfacts.
Rachel Springall, finance expert, said easy access accounts could be "losing money in real terms", due to average savings rates being 2.72%, below inflation.
She said less than a third of easy access accounts pay a rate above 3.6% currently.
Meanwhile, homebuyers and people looking to remortgage are facing steeper borrowing costs.
The average two-year fixed rate on Wednesday was 5.95%, while the average five-year deal was 5.94%.
Average mortgage rates on tracker deals are currently at 4.88%.
Homeowners with a tracker mortgage could see their monthly repayments jump by £30.72 in the event of a 0.25 percentage point rise, while those with a standard variable rate (SVR) could see repayments increase by £14.28 per month, according to UK Finance.
On Thursday, the Financial Conduct Authority, which regulates banks and lenders, announced changes to widen access to mortgages, with the aim of helping first-time buyers, older borrowers and self-employed workers.
The bank and building society sector has broadly welcomed the move, adding to its narrative that there is money available to lend to those buying a home.`,
    bodyJa: `Interest rate vote on knife-edge ahead of decision
- Published
The Bank of England will reveal later if it will raise or hold interest rates in what is expected to be a knife-edge decision.
Most analysts and traders are expecting a pre-Christmas hike in the UK's base rate from 4% to 4.25%, which influences the rates set by banks and other lenders for mortgages, loans, credit cards and savings accounts.
But with data this week showing inflation holding steady and price rises outpacing wages, an increase in rates is not nailed on.
The decision, which is expected to split rate-setters whichever way it goes, will be announced at midday.
Economists have said rates will likely be increased, with a rise on Thursday potentially staving off further rises next year.
Andrew Bailey, governor of the Bank, laid the groundwork for one further increase in the near term, and analysts have predicted a pre-Christmas rise rather than one early next year.
Paul Dales, chief economist at Capital Economics, said a rate rise to 4.25% remained "more likely than not" on Thursday, despite the UK's inflation rate remaining at 3.6% in November.
"If the Bank of England does indeed raise interest rates... it may be the last hike and interest rates may well be falling again by the end of 2027," he added.
The higher level will increase the cost of borrowing for things such as mortgages, loans and credit cards, but will also lead to higher returns on savings.
The Bank raised rates in November for the first time in more than three years in a bid to slow inflation, which measures the pace of price rises over time.
With inflation currently at 3.6% it is well below its peak of a few years ago, but remains above the central bank's 2% target, and is expected to increase further next year as energy bills rise.
While the UK cannot control global energy prices, the Bank has raised rates previously in order to limit the knock-on effects of high energy prices resulting in inflation going up across the board.
Higher costs faced by businesses can lead to prices rising for a host of goods and staples for customers.
But the Bank has said to date that there has been "limited evidence" this has happened for goods, such as food, with some firms absorbing cost increases and accepting lower margins.
Inflation eating away at savings
As well as inflation meaning people's incomes don't go as far, money held in savings accounts is also being hit, according to financial information company Moneyfacts.
Rachel Springall, finance expert, said easy access accounts could be "losing money in real terms", due to average savings rates being 2.72%, below inflation.
She said less than a third of easy access accounts pay a rate above 3.6% currently.
Meanwhile, homebuyers and people looking to remortgage are facing steeper borrowing costs.
The average two-year fixed rate on Wednesday was 5.95%, while the average five-year deal was 5.94%.
Average mortgage rates on tracker deals are currently at 4.88%.
Homeowners with a tracker mortgage could see their monthly repayments jump by £30.72 in the event of a 0.25 percentage point rise, while those with a standard variable rate (SVR) could see repayments increase by £14.28 per month, according to UK Finance.
On Thursday, the Financial Conduct Authority, which regulates banks and lenders, announced changes to widen access to mortgages, with the aim of helping first-time buyers, older borrowers and self-employed workers.
The bank and building society sector has broadly welcomed the move, adding to its narrative that there is money available to lend to those buying a home.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6ly7lr2zzr1o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-17T00:07:29+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/48d9/live/09b95f80-f966-11f1-aa4a-73337801dd7a.jpg",
    readTime: 9,
  },
  {
    id: "europe-s-major-central-banks-poised-to-f-932e4d6e",
    title: "Europe’s major central banks poised to follow the Fed with year-end rate hikes",
    titleJa: "Europe’s major central banks poised to follow the Fed with year-end rate hikes",
    summaryJa: "Markets expect quarter-point hikes from the Bank of England and ECB on Thursday, taking their key rates to 4.25% and 2.75%, respectively.",
    bodyOriginal: `Two major central banks are expected to follow the Federal Reserve with interest rate hikes on Thursday, as energy costs keep inflation elevated.
Policymakers at the Bank of England and the European Central Bank, or ECB, are set to reveal their final monetary policy decisions of the year at 7 a.m. ET and 8.15 a.m. ET respectively.
On Wednesday, markets were pricing in close to an 80% chance that the Bank of England will raise its key interest rate by 25 basis points at its December meeting, which would be its second hike of the year.
A quarter-point hike would take the Bank of England's Bank Rate to 4.25%. It lifted rates in November for the first time since 2023, as it warned that U.K. inflation was expected to reach near 5% by mid-2027.
The U.K.'s annual inflation rate remained static at 3.6% in November, lower than expected but well above the Bank of England's 2% target. Britain, a net energy importer, is vulnerable to external shocks like those seen in the wake of Russia's full-scale invasion of Ukraine and the Iran war.
One more and done from the ECB?
The ECB is expected to raise rates for a third time this year on Thursday.
Markets are pricing in a 97.3% chance of a 25-basis-point hike to 2.75%, according to LSEG data, though investors are split on whether there will be further increases in the first quarter of next year. Market pricing suggests a roughly 50% chance of another 25-basis-point hike in early 2027.
The ECB recommenced rate hikes earlier in 2026, with 25-basis-point increases in June and September, after energy shocks tied to the Iran war pushed inflation well above its 2% target.
Eurostat estimated euro zone inflation eased to 3.7% in November from 4% in October. Energy prices rose 18.1% from a year earlier. Core inflation, which excludes volatile drivers like energy and food, fell to 2.4% from 2.6%.
Fresh projections on Thursday could indicate the ECB's approach to tackling elevated energy risks tied to the Iran war. In September it projected headline inflation of 2.5% in 2027 and 2.1% in 2028.
S&P Global's flash euro zone composite purchasing managers' index fell to 51.3 in December from 51.9 in November. "This suggests that the eurozone economy has lost momentum at the end of the year, increasing the probability that this week's ECB rate hike will be the last one in the current hiking cycle," said Carsten Brzeski, global head of macro for ING, in a note on Wednesday.`,
    bodyJa: `Two major central banks are expected to follow the Federal Reserve with interest rate hikes on Thursday, as energy costs keep inflation elevated.
Policymakers at the Bank of England and the European Central Bank, or ECB, are set to reveal their final monetary policy decisions of the year at 7 a.m. ET and 8.15 a.m. ET respectively.
On Wednesday, markets were pricing in close to an 80% chance that the Bank of England will raise its key interest rate by 25 basis points at its December meeting, which would be its second hike of the year.
A quarter-point hike would take the Bank of England's Bank Rate to 4.25%. It lifted rates in November for the first time since 2023, as it warned that U.K. inflation was expected to reach near 5% by mid-2027.
The U.K.'s annual inflation rate remained static at 3.6% in November, lower than expected but well above the Bank of England's 2% target. Britain, a net energy importer, is vulnerable to external shocks like those seen in the wake of Russia's full-scale invasion of Ukraine and the Iran war.
One more and done from the ECB?
The ECB is expected to raise rates for a third time this year on Thursday.
Markets are pricing in a 97.3% chance of a 25-basis-point hike to 2.75%, according to LSEG data, though investors are split on whether there will be further increases in the first quarter of next year. Market pricing suggests a roughly 50% chance of another 25-basis-point hike in early 2027.
The ECB recommenced rate hikes earlier in 2026, with 25-basis-point increases in June and September, after energy shocks tied to the Iran war pushed inflation well above its 2% target.
Eurostat estimated euro zone inflation eased to 3.7% in November from 4% in October. Energy prices rose 18.1% from a year earlier. Core inflation, which excludes volatile drivers like energy and food, fell to 2.4% from 2.6%.
Fresh projections on Thursday could indicate the ECB's approach to tackling elevated energy risks tied to the Iran war. In September it projected headline inflation of 2.5% in 2027 and 2.1% in 2028.
S&P Global's flash euro zone composite purchasing managers' index fell to 51.3 in December from 51.9 in November. "This suggests that the eurozone economy has lost momentum at the end of the year, increasing the probability that this week's ECB rate hike will be the last one in the current hiking cycle," said Carsten Brzeski, global head of macro for ING, in a note on Wednesday.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/16/bank-of-england-ecb-interest-rate-decisions-december-2026.html",
    publishedAt: "2026-12-17T00:01:01+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 6,
  },
  {
    id: "burnham-to-unveil-10-year-plan-to-put-po-0f3f8c15",
    title: "Burnham to unveil 10-year plan to 'put power back into people's hands'",
    titleJa: "Burnham to unveil 10-year plan to 'put power back into people's hands'",
    summaryJa: "The prime minister says the blueprint would be \"the biggest change to running Britain in our lifetimes\".",
    bodyOriginal: `Burnham to unveil 10-year plan to 'put power back into people's hands'
- Published
Andy Burnham is to unveil his 10-year plan for the UK on Thursday, saying he will "put power back into people's hands".
Ahead of a speech, the prime minister said the blueprint would represent "the biggest change to running Britain in our lifetimes".
He said housing, water, energy, rail, buses and care would become "more affordable and accountable to local people".
The plan is expected to include plans for social care, public utilities and re-industrialisation, alongside options for the UK's future relationship with the EU.
But the extent to which it will commit spending towards major reforms is unclear, with the prime minister previously saying some measures would only be funded at next year's government-wide spending review.
He promised the plan in his first speech as prime minister, pledging a "new political model and a new economic model" for Britain.
He has said the document - named 'Hope for Britain' - will be about his own political journey as well as his vision for the country and he has written the foreword himself.
Conservative chair Kevin Hollinrake said: "Is that it? Andy Burnham talks about years of drift, but Labour has been in government for two and a half years and he is now the man in charge.
"Families need help with the cost of living today, not a plan that runs to 2036 and spans two general elections."
It has already been announced that the plan will detail new powers for councils in England to tax empty shops and seize properties from private landlords who fail to maintain them to a decent standard.
There will also be ambitions for more libraries and youth clubs, alongside plans to build "AI clusters" across the UK for key sectors of the economy.
The prime minister told Christian leaders at a meeting at Downing Street on Wednesday evening that his plan would see community faith groups playing a "bigger role in supporting people day-to-day".
"The sneak preview I can give to you... is that the word faith appears nine times in Hope for Britain," he said.
The most widely anticipated parts of the plan will be what it says about long-term ambitions Burnham has put at the heart of his political agenda, including reform of social care, key public utilities and distributing power away from Westminster.
'More affordable'
Burnham has pledged to put "life's essentials" under stronger public control following the privatisations of the Thatcher period, whilst stopping short of announcing plans to nationalise water companies.
He has previously suggested this could emulate Greater Manchester's bus network, where private operators bid to run services on a franchise basis, with local councils controlling fares, timetables and routes.
However what an equivalent model for water and energy companies would mean in practice is not yet clear.
In a social media post ahead of the plan's release, Burnham said, external his Hope for Britain plan would be "the circuit-breaker we need".
He promised to "take power out of Westminster and put it in every postcode in Britain".
"Control is the thread that binds together all the pages of this plan," he wrote.
He added: "We can't make all the changes I would like to see in one go. That is why this is a 10-year plan.
"But it gives us what we desperately need: a direction. By laying out the early steps, I hope it will give people the encouragement they need to stay the course."
'Not all fluffy'
A key aspect of the plan will be whether it makes long-term commitments to fund ambitions that will require additional investment.
The prime minister has previously said all plans would be costed, whilst conceding some of the measures would be "funded" at next year's spending review.
In a release ahead of his speech, Downing Street said the plan would involve "downpayments in the near-term" to fund decade-long ambitions, which had involved "difficult choices" to ensure they are affordable.
Speaking at the G20 summit in Miami this week, the prime minister said it would involve some "reprioritisation" of existing departmental budgets.
"It's not all fluffy and long term and you know, some of this is real and it will start immediately, and I'm prepared to defend the choices that I'm making," he added.
But the Conservatives have already attacked the plan, with their party chairman Kevin Hollinrake adding: "We have seen where that leads with Labour and it is hard-working taxpayers who end up footing the bill."
Burnham has also promised to set out options to reshape the UK's future relationship with the EU alongside the plan, before "brainstorming" what this could look like with European countries over the next year.
He has previously suggested this could include rejoining the organisation's customs union or single market, or asking to rejoin the organisation as a full member.
Get in touch
What are your views on the prime minister's 10-year plan? Share your comments and questions.
Ten-year plan will repair 'social vandalism' of austerity, says PM
- Published3 days ago
Burnham insists 10-year-plan will show he can face up to decisions
- Published4 days ago
Sign up for our Politics Essential newsletter to read top political analysis, gain insight from across the UK and stay up to speed with the big moments. It'll be delivered straight to your inbox every weekday.`,
    bodyJa: `Burnham to unveil 10-year plan to 'put power back into people's hands'
- Published
Andy Burnham is to unveil his 10-year plan for the UK on Thursday, saying he will "put power back into people's hands".
Ahead of a speech, the prime minister said the blueprint would represent "the biggest change to running Britain in our lifetimes".
He said housing, water, energy, rail, buses and care would become "more affordable and accountable to local people".
The plan is expected to include plans for social care, public utilities and re-industrialisation, alongside options for the UK's future relationship with the EU.
But the extent to which it will commit spending towards major reforms is unclear, with the prime minister previously saying some measures would only be funded at next year's government-wide spending review.
He promised the plan in his first speech as prime minister, pledging a "new political model and a new economic model" for Britain.
He has said the document - named 'Hope for Britain' - will be about his own political journey as well as his vision for the country and he has written the foreword himself.
Conservative chair Kevin Hollinrake said: "Is that it? Andy Burnham talks about years of drift, but Labour has been in government for two and a half years and he is now the man in charge.
"Families need help with the cost of living today, not a plan that runs to 2036 and spans two general elections."
It has already been announced that the plan will detail new powers for councils in England to tax empty shops and seize properties from private landlords who fail to maintain them to a decent standard.
There will also be ambitions for more libraries and youth clubs, alongside plans to build "AI clusters" across the UK for key sectors of the economy.
The prime minister told Christian leaders at a meeting at Downing Street on Wednesday evening that his plan would see community faith groups playing a "bigger role in supporting people day-to-day".
"The sneak preview I can give to you... is that the word faith appears nine times in Hope for Britain," he said.
The most widely anticipated parts of the plan will be what it says about long-term ambitions Burnham has put at the heart of his political agenda, including reform of social care, key public utilities and distributing power away from Westminster.
'More affordable'
Burnham has pledged to put "life's essentials" under stronger public control following the privatisations of the Thatcher period, whilst stopping short of announcing plans to nationalise water companies.
He has previously suggested this could emulate Greater Manchester's bus network, where private operators bid to run services on a franchise basis, with local councils controlling fares, timetables and routes.
However what an equivalent model for water and energy companies would mean in practice is not yet clear.
In a social media post ahead of the plan's release, Burnham said, external his Hope for Britain plan would be "the circuit-breaker we need".
He promised to "take power out of Westminster and put it in every postcode in Britain".
"Control is the thread that binds together all the pages of this plan," he wrote.
He added: "We can't make all the changes I would like to see in one go. That is why this is a 10-year plan.
"But it gives us what we desperately need: a direction. By laying out the early steps, I hope it will give people the encouragement they need to stay the course."
'Not all fluffy'
A key aspect of the plan will be whether it makes long-term commitments to fund ambitions that will require additional investment.
The prime minister has previously said all plans would be costed, whilst conceding some of the measures would be "funded" at next year's spending review.
In a release ahead of his speech, Downing Street said the plan would involve "downpayments in the near-term" to fund decade-long ambitions, which had involved "difficult choices" to ensure they are affordable.
Speaking at the G20 summit in Miami this week, the prime minister said it would involve some "reprioritisation" of existing departmental budgets.
"It's not all fluffy and long term and you know, some of this is real and it will start immediately, and I'm prepared to defend the choices that I'm making," he added.
But the Conservatives have already attacked the plan, with their party chairman Kevin Hollinrake adding: "We have seen where that leads with Labour and it is hard-working taxpayers who end up footing the bill."
Burnham has also promised to set out options to reshape the UK's future relationship with the EU alongside the plan, before "brainstorming" what this could look like with European countries over the next year.
He has previously suggested this could include rejoining the organisation's customs union or single market, or asking to rejoin the organisation as a full member.
Get in touch
What are your views on the prime minister's 10-year plan? Share your comments and questions.
Ten-year plan will repair 'social vandalism' of austerity, says PM
- Published3 days ago
Burnham insists 10-year-plan will show he can face up to decisions
- Published4 days ago
Sign up for our Politics Essential newsletter to read top political analysis, gain insight from across the UK and stay up to speed with the big moments. It'll be delivered straight to your inbox every weekday.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwjd7m7kyke9o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T22:31:12+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/088e/live/22f01170-f97e-11f1-be5f-ddde268a644a.png",
    readTime: 10,
  },
  {
    id: "google-to-pay-record-1bn-over-pushing-ai-b4c1e607",
    title: "Google to pay record $1bn over 'pushing' AI tools on children and schools",
    titleJa: "Google to pay record $1bn over 'pushing' AI tools on children and schools",
    summaryJa: "Google also said schools would be allowed to use its search engine even if they ban AI - a major reversal from its announcement in November.",
    bodyOriginal: `Google to pay record $1bn over 'pushing' AI tools on children and schools
- Published
Google will pay a record $1bn (£784m) to the US Federal Trade Commission (FTC) to settle a case alleging it forced children to use its artificial intelligence tools without parental consent.
The penalty is the largest ever imposed by the FTC under the Children's Online Privacy Protection Act (COPPA), enacted in 1998. The previous record settlement came last summer against TikTok.
Google also said it would allow schools to use a version of its search engine that does not have AI features and parents would be able to turn off those features in their children's accounts at home.
Christopher Mufarrige, director of the FTC's Bureau of Consumer Protection, called the settlement historic.
Mufarrige said Google "had pushed" its AI tools and features onto children. He accused the company of embedding those tools so completely into its widely used search engine that they became impossible for parents to disable.
"Parents, not technology companies, get to decide when and how their children interact with powerful new technologies," he said.
When Google announced changes to its AI tools for schools last month, it said schools that banned AI would no longer be able to use its search engine.
The announcement prompted an outcry from some schools and parents, as well as Google employees. The Los Angeles Unified School District, one of the largest in the US, had already restricted the use of AI in its schools.
Inside Google, roughly 1,000 workers last month signed a petition urging the company to give schools the ability to use its search tools without having to accept AI features.
"We've heard clearly from educators, parents, and policymakers that schools and families want more control over AI products for students," Chris Phillips, Google's vice-president and general manager for education, said on Wednesday.
Schools and families around the world will be able to disable certain AI features in Google Search "in the coming months", the company said.
School administrators and parents will have a choice between the current default version of Google Search and a version that omits Google's newer AI Overviews, AI Mode and Lens features.
A mock-up provided by the company shows that the more restricted version will closely resemble Google's search engine from just a few years ago.
Since OpenAI released its AI chatbot ChatGPT at the end of 2022, major tech companies have been in an industry-wide race to develop new AI tools and models.
At Google, that means users are given AI-generated summaries at the top of search results, or they can choose AI Mode, which provides conversational answers to their queries. Lens is Google's AI-powered visual search tool.
Google's AI chatbot, Gemini, is now widely available and a standard part of its new devices, including its smartphones and tablets.
"As part of our agreement with the FTC, we will continue to provide controls and notices for parents and schools when students use Gemini and Search inside and outside of the classroom," Phillips added.
As AI technology becomes increasingly capable of processing vast amounts of information and interacting with people in human-like ways, users, companies and policymakers have had to confront new risks and dangers.
Young users have reportedly turned to AI chatbots while experiencing thoughts of harming themselves and others. AI tools are also increasingly used to complete schoolwork, even as many express concerns, external about possibly hurting critical thinking skills.`,
    bodyJa: `Google to pay record $1bn over 'pushing' AI tools on children and schools
- Published
Google will pay a record $1bn (£784m) to the US Federal Trade Commission (FTC) to settle a case alleging it forced children to use its artificial intelligence tools without parental consent.
The penalty is the largest ever imposed by the FTC under the Children's Online Privacy Protection Act (COPPA), enacted in 1998. The previous record settlement came last summer against TikTok.
Google also said it would allow schools to use a version of its search engine that does not have AI features and parents would be able to turn off those features in their children's accounts at home.
Christopher Mufarrige, director of the FTC's Bureau of Consumer Protection, called the settlement historic.
Mufarrige said Google "had pushed" its AI tools and features onto children. He accused the company of embedding those tools so completely into its widely used search engine that they became impossible for parents to disable.
"Parents, not technology companies, get to decide when and how their children interact with powerful new technologies," he said.
When Google announced changes to its AI tools for schools last month, it said schools that banned AI would no longer be able to use its search engine.
The announcement prompted an outcry from some schools and parents, as well as Google employees. The Los Angeles Unified School District, one of the largest in the US, had already restricted the use of AI in its schools.
Inside Google, roughly 1,000 workers last month signed a petition urging the company to give schools the ability to use its search tools without having to accept AI features.
"We've heard clearly from educators, parents, and policymakers that schools and families want more control over AI products for students," Chris Phillips, Google's vice-president and general manager for education, said on Wednesday.
Schools and families around the world will be able to disable certain AI features in Google Search "in the coming months", the company said.
School administrators and parents will have a choice between the current default version of Google Search and a version that omits Google's newer AI Overviews, AI Mode and Lens features.
A mock-up provided by the company shows that the more restricted version will closely resemble Google's search engine from just a few years ago.
Since OpenAI released its AI chatbot ChatGPT at the end of 2022, major tech companies have been in an industry-wide race to develop new AI tools and models.
At Google, that means users are given AI-generated summaries at the top of search results, or they can choose AI Mode, which provides conversational answers to their queries. Lens is Google's AI-powered visual search tool.
Google's AI chatbot, Gemini, is now widely available and a standard part of its new devices, including its smartphones and tablets.
"As part of our agreement with the FTC, we will continue to provide controls and notices for parents and schools when students use Gemini and Search inside and outside of the classroom," Phillips added.
As AI technology becomes increasingly capable of processing vast amounts of information and interacting with people in human-like ways, users, companies and policymakers have had to confront new risks and dangers.
Young users have reportedly turned to AI chatbots while experiencing thoughts of harming themselves and others. AI tools are also increasingly used to complete schoolwork, even as many express concerns, external about possibly hurting critical thinking skills.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cr782p8756ggo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T21:15:58+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8cef/live/ab2c5b50-f98a-11f1-9e3c-2364f11da34b.jpg",
    readTime: 9,
  },
  {
    id: "disney-s-abc-renews-jimmy-kimmel-live-fo-0bb2e471",
    title: "Disney’s ABC renews ‘Jimmy Kimmel Live!’ for one year",
    titleJa: "Disney’s ABC renews ‘Jimmy Kimmel Live!’ for one year",
    summaryJa: "Jimmy Kimmel, the longtime host of ABC's late-night program, has renewed his contract with the Disney-owned broadcast network through May 2028, according to two people familiar with the matter.His late-night show, \"Jimmy Kimmel Live!\", has been at the center of heightened political scrutiny for more than a year and was briefly suspended in 2025 after comments during Kimmel's monologue about the killing of conservative activist Charlie Kirk.",
    bodyOriginal: `Jimmy Kimmel, the longtime host of ABC's late-night program, has renewed his contract with the Disney-owned broadcast network through May 2028, according to two people familiar with the matter.
His late-night show, "Jimmy Kimmel Live!", has been at the center of heightened political scrutiny for more than a year and was briefly suspended in 2025 after comments during Kimmel's monologue about the killing of conservative activist Charlie Kirk.
Since then, ABC has found itself embroiled in controversy with the Federal Communications Commission. The government agency launched an early review of some of ABC's local broadcast licenses, and the network subsequently filed a First Amendment lawsuit against the FCC.
In November, a federal judge temporarily blocked the FCC's early renewal process.
Still, speculation had begun to surround Kimmel and whether he would stay on with the network given the various conflicts. His contract renewal is for one year, according to the people familiar, who asked to remain unnamed because the details were not public.
"Jimmy Kimmel Live!" has been a staple for ABC since 2003. The talk show has acted as a valuable marketing opportunity for Disney's library of theatrical and television content, and the comedian has repeatedly represented Disney and ABC at annual Upfront presentations for advertisers.
The New York Times earlier reported Kimmel's contract renewal Wednesday.
Late-night backdrop
Late-night TV broadly has come under the microscope in recent years.
Besides the changing dynamics of live TV due to amplified cord cutting in favor of streaming services, political pressure has also mounted.
Fellow late-night comedian Stephen Colbert ended his stint as the host of CBS's "The Late Show with Stephen Colbert" in May 2026 when that franchise was canceled.
CBS executives said the cancellation was due to financial losses. However, the timing drew criticism.
Shortly after CBS canceled the show, the FCC — led by Brendan Carr, who was appointed as commissioner by President Donald Trump in January 2025 — approved the long-awaited merger between Paramount and Skydance.
The resulting company went on to acquire Warner Bros. Discovery and was renamed simply Skydance.
Kimmel has found himself in the crosshairs with Carr and Trump's White House, too.
In April 2026, Kimmel and ABC faced renewed backlash from President Donald Trump and first lady Melania Trump, who each called for Kimmel's firing after comments made during his show.
In the following days, Carr's FCC launched an early review of ABC's broadcast station licenses, which were originally up for renewal between 2028 and 2031, citing concerns around the company's diversity, equity and inclusion efforts. The FCC hadn't launched an early review in decades.`,
    bodyJa: `Jimmy Kimmel, the longtime host of ABC's late-night program, has renewed his contract with the Disney-owned broadcast network through May 2028, according to two people familiar with the matter.
His late-night show, "Jimmy Kimmel Live!", has been at the center of heightened political scrutiny for more than a year and was briefly suspended in 2025 after comments during Kimmel's monologue about the killing of conservative activist Charlie Kirk.
Since then, ABC has found itself embroiled in controversy with the Federal Communications Commission. The government agency launched an early review of some of ABC's local broadcast licenses, and the network subsequently filed a First Amendment lawsuit against the FCC.
In November, a federal judge temporarily blocked the FCC's early renewal process.
Still, speculation had begun to surround Kimmel and whether he would stay on with the network given the various conflicts. His contract renewal is for one year, according to the people familiar, who asked to remain unnamed because the details were not public.
"Jimmy Kimmel Live!" has been a staple for ABC since 2003. The talk show has acted as a valuable marketing opportunity for Disney's library of theatrical and television content, and the comedian has repeatedly represented Disney and ABC at annual Upfront presentations for advertisers.
The New York Times earlier reported Kimmel's contract renewal Wednesday.
Late-night backdrop
Late-night TV broadly has come under the microscope in recent years.
Besides the changing dynamics of live TV due to amplified cord cutting in favor of streaming services, political pressure has also mounted.
Fellow late-night comedian Stephen Colbert ended his stint as the host of CBS's "The Late Show with Stephen Colbert" in May 2026 when that franchise was canceled.
CBS executives said the cancellation was due to financial losses. However, the timing drew criticism.
Shortly after CBS canceled the show, the FCC — led by Brendan Carr, who was appointed as commissioner by President Donald Trump in January 2025 — approved the long-awaited merger between Paramount and Skydance.
The resulting company went on to acquire Warner Bros. Discovery and was renamed simply Skydance.
Kimmel has found himself in the crosshairs with Carr and Trump's White House, too.
In April 2026, Kimmel and ABC faced renewed backlash from President Donald Trump and first lady Melania Trump, who each called for Kimmel's firing after comments made during his show.
In the following days, Carr's FCC launched an early review of ABC's broadcast station licenses, which were originally up for renewal between 2028 and 2031, citing concerns around the company's diversity, equity and inclusion efforts. The FCC hadn't launched an early review in decades.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/16/abc-jimmy-kimmel-contract-renewal.html",
    publishedAt: "2026-12-16T21:00:15+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "principal-ceo-signs-ai-was-involved-in-c-5a6a87b1",
    title: "Principal CEO: Signs ‘AI was involved’ in cyberattack",
    titleJa: "Principal CEO: Signs ‘AI was involved’ in cyberattack",
    summaryJa: "Principal Financial Group CEO Deanna Strable, in an exclusive interview with CNBC, said an AI cyberattack led to 401(k) provider's roughly 12-day outage.",
    bodyOriginal: `An artificial intelligence cyberattack led to the roughly 12-day outage at Principal Financial Group, one of the country's largest 401(k) providers, the company told CNBC on Wednesday.
"It was a cyberattack, and there are signs that AI was involved in that," Principal's chair, president and CEO Deanna Strable told CNBC's Sharon Epperson in an exclusive interview on "Power Lunch."
"Our customers' accounts are secure, safe and have stayed invested during the outage, and we have seen no money leave the organization," she said.
Principal has said it first found "suspicious activity" late on Dec. 2 and worked on "containment efforts" by taking certain back-end systems offline. It then took its customer-facing systems offline the next day "out of an abundance of caution" and to "protect customer data and accounts," it said on its website.
Strable said the company sees "limited" impact from the cyberattack but "that doesn't diminish that there likely will be some customers' information that was compromised."
"But you have my commitment. When we have confirmation of that, we will proactively reach out and will offer assistance and protection," she said.
On Dec. 9, retirement investors filed a proposed class action lawsuit in the U.S. District Court for the Southern District of Iowa, saying they had been financially hurt without access to their 401(k) accounts. Two other proposed class action lawsuits followed later that week.
A person familiar with the matter told CNBC that the U.S. Department of Labor had an open investigation into Principal.
On Monday afternoon, Principal said customers could log in and view their accounts, and on Tuesday morning the company announced that "core customer capabilities" had been restored, including transactions for retirement plan customers.
Principal's U.S. Securities and Exchange Commission filing Tuesday evening said it "continues to work to restore full functionality of its technology environment."
When asked about the timeline and Principal's communication about the outage, Strable said the company has not provided "the level of service that [customers] have become accustomed [to] with Principal or what they deserve."
Strable said the company is now working with individual customers on any transactions that were delayed during the outage.
"If the transaction was in the queue, we honored it and have worked through all of that backlog," she said.
Going forward, Strable said customers should look at accounts frequently, and immediately report anything suspicious. Customers should also use strong passwords with multi-factor authentication.
"No CEO can sit here and say that 100% that this will never happen again," Strable said. "But what I will say is, we will always keep customer clients safe, and we will continue to enhance the security every time we learn something that will help our clients."
As of Sept. 30, Principal served 84 million customers, according to an October press release. Its business includes workplace retirement plans, asset management, employee benefits, insurance products and more.
Several of its corporate clients, including American Express, McCormick, Darden Restaurants and Stanley Black & Decker, among others, filed retirement account blackout notices with the SEC tied to the disruption.
The company served more than 42,000 defined contribution retirement plans, covering about 11.3 million eligible participants and $625.3 billion in assets, as of Dec. 31, 2025, according to its annual report filed with the SEC.`,
    bodyJa: `An artificial intelligence cyberattack led to the roughly 12-day outage at Principal Financial Group, one of the country's largest 401(k) providers, the company told CNBC on Wednesday.
"It was a cyberattack, and there are signs that AI was involved in that," Principal's chair, president and CEO Deanna Strable told CNBC's Sharon Epperson in an exclusive interview on "Power Lunch."
"Our customers' accounts are secure, safe and have stayed invested during the outage, and we have seen no money leave the organization," she said.
Principal has said it first found "suspicious activity" late on Dec. 2 and worked on "containment efforts" by taking certain back-end systems offline. It then took its customer-facing systems offline the next day "out of an abundance of caution" and to "protect customer data and accounts," it said on its website.
Strable said the company sees "limited" impact from the cyberattack but "that doesn't diminish that there likely will be some customers' information that was compromised."
"But you have my commitment. When we have confirmation of that, we will proactively reach out and will offer assistance and protection," she said.
On Dec. 9, retirement investors filed a proposed class action lawsuit in the U.S. District Court for the Southern District of Iowa, saying they had been financially hurt without access to their 401(k) accounts. Two other proposed class action lawsuits followed later that week.
A person familiar with the matter told CNBC that the U.S. Department of Labor had an open investigation into Principal.
On Monday afternoon, Principal said customers could log in and view their accounts, and on Tuesday morning the company announced that "core customer capabilities" had been restored, including transactions for retirement plan customers.
Principal's U.S. Securities and Exchange Commission filing Tuesday evening said it "continues to work to restore full functionality of its technology environment."
When asked about the timeline and Principal's communication about the outage, Strable said the company has not provided "the level of service that [customers] have become accustomed [to] with Principal or what they deserve."
Strable said the company is now working with individual customers on any transactions that were delayed during the outage.
"If the transaction was in the queue, we honored it and have worked through all of that backlog," she said.
Going forward, Strable said customers should look at accounts frequently, and immediately report anything suspicious. Customers should also use strong passwords with multi-factor authentication.
"No CEO can sit here and say that 100% that this will never happen again," Strable said. "But what I will say is, we will always keep customer clients safe, and we will continue to enhance the security every time we learn something that will help our clients."
As of Sept. 30, Principal served 84 million customers, according to an October press release. Its business includes workplace retirement plans, asset management, employee benefits, insurance products and more.
Several of its corporate clients, including American Express, McCormick, Darden Restaurants and Stanley Black & Decker, among others, filed retirement account blackout notices with the SEC tied to the disruption.
The company served more than 42,000 defined contribution retirement plans, covering about 11.3 million eligible participants and $625.3 billion in assets, as of Dec. 31, 2025, according to its annual report filed with the SEC.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/16/principal-ceo-cyberattack-ai.html",
    publishedAt: "2026-12-16T20:33:01+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 9,
  },
  {
    id: "new-bbc-licence-fee-plan-for-every-house-1e610c09",
    title: "New BBC licence fee plan for every household set out by culture secretary",
    titleJa: "New BBC licence fee plan for every household set out by culture secretary",
    summaryJa: "BBC director general Matt Brittin welcomed the plan saying the BBC now needed to \"reinvent\" how it delivered for the public.",
    bodyOriginal: `New BBC licence fee plan for every household set out by culture secretary
- Published
Plans to charge every household an annual £150 for the BBC, replacing the £180 TV licence, have been set out by Culture Secretary Lisa Nandy.
She told the Commons there would be a national media licence from 2028, warning the change was necessary or the BBC would "die".
For those struggling to pay she said there would be a £100 fee for some, while she said the increase to the current licence fee planned for April next year would now be scrapped.
BBC director general Matt Brittin welcomed that the government had "ensured "sustainable, universal funding", saying the BBC now needed to "reinvent how we deliver" for the public.
The Conservatives and Reform UK said they would reverse the plans if elected.
Asked what the measures would mean for the corporation's revenue, Brittin said he would have to look at the details but there would be "some challenges".
Currently, households have to pay a £180 annual TV licence if they use BBC iPlayer or watch or record live TV on any channel or service.
Around 94% of adults use BBC services every month but the proportion of households paying the licence fee has dropped to around 80% from more than 90% in 2016/17.
Under the new plans from 2028 every household would pay the fee, regardless of whether they use the BBC or watch live TV.
Nandy said: "All of us benefit from the existence of the BBC and our public service broadcasters, almost all of us use them, but less than 80% of us are shouldering the entire cost.
"That is not fair; it is not right, and it is not sustainable."
She warned that without reform the BBC would face an annual funding shortfall of £600 million by 2038.
"Let me be clear with this House what that means: this British institution that we built together and that has been the envy of the world will die. It is that stark."
Nandy also announced plans to move BBC headquarters out of London and reduce the number of government appointments to the BBC board.
Messy politics of funding the BBC far from over
- Published4 hours ago
How do other countries fund public service broadcasting?
- Published8 hours ago
How will the BBC licence fee change?
- Published4 hours ago
Under her proposals:
Current exemptions will remain, including free licences for those aged 75 or over who receive pension credit and a 50% reduction for the registered blind
A discounted £100 licence will be introduced, with eligibility criteria to be decided next year
A reduced "introductory deal" for under-25s and a hardship fund provided by the BBC will also be considered
The new fee will be collected through the existing TV licensing system, not via council tax, as had been previously suggested
Payment enforcement will move from criminal to civil enforcement, meaning non-payment could result in a fine but not a criminal record
The BBC will be given access to "limited government datasets" to improve fee collection
The corporation will invest more in iPlayer and an expanded BBC Bitesize, offering career support to young people.
BBC Verify estimates if 90% of households pay the new fee, the BBC would receive £3.9bn, roughly the same as it gets from the current system. If 95% of households pay the revenue would increase to £4.1bn.
Prime Minister Andy Burnham has said there would be "significant sanctions" for those who do not pay the fee, but details of what they will be have not yet been announced.
The government said it expected the BBC to crack down on "inflated salaries" and shift investment out of London.
The changes - set out in a White Paper, external will be implemented through new legislation to be introduced next year.
This comes after a fortnight of feverish debate about how the BBC should be funded in future, with some Labour MPs having privately expressed frustration at how the government had handled its communications.
A Sunday Times report suggesting the government was considering a 'Netflix tax' on streaming services prompted an angry backlash.
Another proposal for a household levy collected through council tax was opposed by the Scottish government and local authorities in England.
In the Commons Nandy said she had rejected alternative funding proposals, including allowing the BBC to advertise, which she said would damage other broadcasters such as ITV, Channel 4, Channel 5 and Sky.
Opposition parties have condemned the plans, with Conservative leader Kemi Badenoch saying it was the "worst of all worlds".
"Labour came in saying they would not put taxes on working people and now we're hearing they will have a new household levy on everyone in the country when there are better ways to do this," she said.
Dame Caroline Dinenage, Conservative MP and chair of the culture committee, said the government had "settled on a half-baked proposal without any clear idea of how the levy will be collected or enforced".
Scotland's First Minister John Swinney said it was "unacceptable to ask people in Scotland to pay more for a BBC that chronically underinvests here."
Reform UK leader Nigel Farage described it as a "rushed policy," predicting a U-turn within a year and added that if his party was in power it would slim down the BBC and scrap the licence fee.
Meanwhile Liberal Democrats' culture spokeswoman Anna Sabine said the government should go back to the drawing board.
Green Party leader Zack Polanski said the BBC should be funded through "progressive taxation".
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    bodyJa: `New BBC licence fee plan for every household set out by culture secretary
- Published
Plans to charge every household an annual £150 for the BBC, replacing the £180 TV licence, have been set out by Culture Secretary Lisa Nandy.
She told the Commons there would be a national media licence from 2028, warning the change was necessary or the BBC would "die".
For those struggling to pay she said there would be a £100 fee for some, while she said the increase to the current licence fee planned for April next year would now be scrapped.
BBC director general Matt Brittin welcomed that the government had "ensured "sustainable, universal funding", saying the BBC now needed to "reinvent how we deliver" for the public.
The Conservatives and Reform UK said they would reverse the plans if elected.
Asked what the measures would mean for the corporation's revenue, Brittin said he would have to look at the details but there would be "some challenges".
Currently, households have to pay a £180 annual TV licence if they use BBC iPlayer or watch or record live TV on any channel or service.
Around 94% of adults use BBC services every month but the proportion of households paying the licence fee has dropped to around 80% from more than 90% in 2016/17.
Under the new plans from 2028 every household would pay the fee, regardless of whether they use the BBC or watch live TV.
Nandy said: "All of us benefit from the existence of the BBC and our public service broadcasters, almost all of us use them, but less than 80% of us are shouldering the entire cost.
"That is not fair; it is not right, and it is not sustainable."
She warned that without reform the BBC would face an annual funding shortfall of £600 million by 2038.
"Let me be clear with this House what that means: this British institution that we built together and that has been the envy of the world will die. It is that stark."
Nandy also announced plans to move BBC headquarters out of London and reduce the number of government appointments to the BBC board.
Messy politics of funding the BBC far from over
- Published4 hours ago
How do other countries fund public service broadcasting?
- Published8 hours ago
How will the BBC licence fee change?
- Published4 hours ago
Under her proposals:
Current exemptions will remain, including free licences for those aged 75 or over who receive pension credit and a 50% reduction for the registered blind
A discounted £100 licence will be introduced, with eligibility criteria to be decided next year
A reduced "introductory deal" for under-25s and a hardship fund provided by the BBC will also be considered
The new fee will be collected through the existing TV licensing system, not via council tax, as had been previously suggested
Payment enforcement will move from criminal to civil enforcement, meaning non-payment could result in a fine but not a criminal record
The BBC will be given access to "limited government datasets" to improve fee collection
The corporation will invest more in iPlayer and an expanded BBC Bitesize, offering career support to young people.
BBC Verify estimates if 90% of households pay the new fee, the BBC would receive £3.9bn, roughly the same as it gets from the current system. If 95% of households pay the revenue would increase to £4.1bn.
Prime Minister Andy Burnham has said there would be "significant sanctions" for those who do not pay the fee, but details of what they will be have not yet been announced.
The government said it expected the BBC to crack down on "inflated salaries" and shift investment out of London.
The changes - set out in a White Paper, external will be implemented through new legislation to be introduced next year.
This comes after a fortnight of feverish debate about how the BBC should be funded in future, with some Labour MPs having privately expressed frustration at how the government had handled its communications.
A Sunday Times report suggesting the government was considering a 'Netflix tax' on streaming services prompted an angry backlash.
Another proposal for a household levy collected through council tax was opposed by the Scottish government and local authorities in England.
In the Commons Nandy said she had rejected alternative funding proposals, including allowing the BBC to advertise, which she said would damage other broadcasters such as ITV, Channel 4, Channel 5 and Sky.
Opposition parties have condemned the plans, with Conservative leader Kemi Badenoch saying it was the "worst of all worlds".
"Labour came in saying they would not put taxes on working people and now we're hearing they will have a new household levy on everyone in the country when there are better ways to do this," she said.
Dame Caroline Dinenage, Conservative MP and chair of the culture committee, said the government had "settled on a half-baked proposal without any clear idea of how the levy will be collected or enforced".
Scotland's First Minister John Swinney said it was "unacceptable to ask people in Scotland to pay more for a BBC that chronically underinvests here."
Reform UK leader Nigel Farage described it as a "rushed policy," predicting a U-turn within a year and added that if his party was in power it would slim down the BBC and scrap the licence fee.
Meanwhile Liberal Democrats' culture spokeswoman Anna Sabine said the government should go back to the drawing board.
Green Party leader Zack Polanski said the BBC should be funded through "progressive taxation".
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cq782p35yp4ko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T20:13:46+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7c56/live/176c6cd0-f98e-11f1-9271-195d8410df2e.png",
    readTime: 10,
  },
  {
    id: "banks-record-losing-streak-plunges-secto-31e389a0",
    title: "Banks’ record losing streak plunges sector into bear market. Two major worries plague the industry",
    titleJa: "Banks’ record losing streak plunges sector into bear market. Two major worries plague the industry",
    summaryJa: "Two bank ETFs fell for 12 straight sessions through Tuesday’s close as investors weighed a flattening Treasury yield curve and cybersecurity risks.",
    bodyOriginal: `The bank sector's plunge into a bear market is raising concerns about the health of the bull market, as stocks continue their stumble into year-end.
Tuesday marked a record 12th consecutive losing session for the SPDR S&P Bank ETF (KBE), which fell 13% over that period for its worst 12-day stretch going back to April 2025 — which was when the market plunged on news of President Donald Trump's so-called liberation day tariffs. It's also on pace for its worst month going back to March 2023, during the regional banking crisis. The State Street SPDR S&P Regional Banking ETF (KRE) itself is down a record 12 straight sessions.
Bank stocks have taken a thrashing since the U.S. midterm election last month. But their descent into a bear market — a fall of 20% or more from a recent peak — comes as the group faces off against the one-two punch of a flattening yield curve and rising cybersecurity risks.
"Very flat curves and simultaneously the cyber concerns bubbling away in the background. The smaller the corporate, the bigger the problem. The smaller the bank, the bigger the concern," read a Wednesday note from Goldman Sachs' Rich Privorotsky. "Hard to see that thematic reversing until people get comfortable underwriting the structural risk."
Growth scare, disruption risk
A flattening yield curve — wherein the gap between the 2-year and 10-year yields narrows — hurts funding costs for banks and their net interest income. In other words, banks will have to start paying more interest upfront to keep customer deposits at the same time that funding longer-term loans becomes more challenging.
It's also spooking investors for another reason. Historically, if the yield curve flattens to the point that the 2s and the 10s invert, it has signaled a recession — but that signal famously did not work the last time the yield curve inverted in 2022. Back then, fears of a hard landing for the economy instead gave way to artificial intelligence exuberance, following the release of ChatGPT in November of that year.
Yet the Federal Reserve's projection of at least two more quarter-point hikes in 2027 has many traders fearful that the central bank is willing to sacrifice economic growth to tamp down inflation, which has now stayed above the Fed's 2% target for more than five years.
"That signal, a yield curve inversion, has not worked in this cycle to predict things like recessions, and so on and so forth. And I don't expect it to suddenly start working again. But it's definitely something that investors need to watch," Liz Thomas, SoFi head of investment strategy, said earlier this month.
"If the 10-year yield is falling and the 2-year isn't moving — or the opposite, if the 10-year is falling and the 2-year is moving up — that's a situation where the market is really concerned about the outlook for the economy," Thomas added. "And then I think you have to take out the defensive tone playbook in the sense of looking at where you really want your exposure to be in equity markets."
On Wednesday, the 2s-10s spread was last at 0.20 percentage point, showing the 10-year yield remains just slightly above the 2-year yield.
BMO Capital Markets' head of U.S. rates strategy, Ian Lyngen, thinks a retest of 0.103 percentage point support during the final weeks of the year, as well as an inversion, is on the table.
The rise in tech outages is also hastening the need for banks to raise safeguards against cyberattacks that can disrupt business operations — by interrupting payments or leading to major data breaches — or damage customer trust in financial institutions.
Even if banks are not directly targeted by cyberattacks, the risk will still raise a bank's costs.
Broader read-throughs
Bank stocks are economically sensitive assets, which is why any weakness in the sector is watched carefully by investors for any read-throughs for the broader market.
Historically, the stock market has done poorly when bank stocks were down. In data going back to the KBE's inception in 2005, there have only been three instances where the State Street SPDR S&P 500 ETF (SPY) was up more than 20% in a 12-month period when the KBE itself was negative. Those occasions include November and December 2009, and February 2024.
That doesn't bode well for the stock market, even after its losses of the last two months. On Wednesday, the major averages were last little changed, after the Dow Jones Industrial Average and Nasdaq Composite had wiped out their year-to-date gains in just the session prior.
The S&P 500 is on the threshold of erasing its own 2026 gain; it was last just higher by about 1%.
— CNBC's Deena Zaidi and Nick Wells contributed to this report.`,
    bodyJa: `The bank sector's plunge into a bear market is raising concerns about the health of the bull market, as stocks continue their stumble into year-end.
Tuesday marked a record 12th consecutive losing session for the SPDR S&P Bank ETF (KBE), which fell 13% over that period for its worst 12-day stretch going back to April 2025 — which was when the market plunged on news of President Donald Trump's so-called liberation day tariffs. It's also on pace for its worst month going back to March 2023, during the regional banking crisis. The State Street SPDR S&P Regional Banking ETF (KRE) itself is down a record 12 straight sessions.
Bank stocks have taken a thrashing since the U.S. midterm election last month. But their descent into a bear market — a fall of 20% or more from a recent peak — comes as the group faces off against the one-two punch of a flattening yield curve and rising cybersecurity risks.
"Very flat curves and simultaneously the cyber concerns bubbling away in the background. The smaller the corporate, the bigger the problem. The smaller the bank, the bigger the concern," read a Wednesday note from Goldman Sachs' Rich Privorotsky. "Hard to see that thematic reversing until people get comfortable underwriting the structural risk."
Growth scare, disruption risk
A flattening yield curve — wherein the gap between the 2-year and 10-year yields narrows — hurts funding costs for banks and their net interest income. In other words, banks will have to start paying more interest upfront to keep customer deposits at the same time that funding longer-term loans becomes more challenging.
It's also spooking investors for another reason. Historically, if the yield curve flattens to the point that the 2s and the 10s invert, it has signaled a recession — but that signal famously did not work the last time the yield curve inverted in 2022. Back then, fears of a hard landing for the economy instead gave way to artificial intelligence exuberance, following the release of ChatGPT in November of that year.
Yet the Federal Reserve's projection of at least two more quarter-point hikes in 2027 has many traders fearful that the central bank is willing to sacrifice economic growth to tamp down inflation, which has now stayed above the Fed's 2% target for more than five years.
"That signal, a yield curve inversion, has not worked in this cycle to predict things like recessions, and so on and so forth. And I don't expect it to suddenly start working again. But it's definitely something that investors need to watch," Liz Thomas, SoFi head of investment strategy, said earlier this month.
"If the 10-year yield is falling and the 2-year isn't moving — or the opposite, if the 10-year is falling and the 2-year is moving up — that's a situation where the market is really concerned about the outlook for the economy," Thomas added. "And then I think you have to take out the defensive tone playbook in the sense of looking at where you really want your exposure to be in equity markets."
On Wednesday, the 2s-10s spread was last at 0.20 percentage point, showing the 10-year yield remains just slightly above the 2-year yield.
BMO Capital Markets' head of U.S. rates strategy, Ian Lyngen, thinks a retest of 0.103 percentage point support during the final weeks of the year, as well as an inversion, is on the table.
The rise in tech outages is also hastening the need for banks to raise safeguards against cyberattacks that can disrupt business operations — by interrupting payments or leading to major data breaches — or damage customer trust in financial institutions.
Even if banks are not directly targeted by cyberattacks, the risk will still raise a bank's costs.
Broader read-throughs
Bank stocks are economically sensitive assets, which is why any weakness in the sector is watched carefully by investors for any read-throughs for the broader market.
Historically, the stock market has done poorly when bank stocks were down. In data going back to the KBE's inception in 2005, there have only been three instances where the State Street SPDR S&P 500 ETF (SPY) was up more than 20% in a 12-month period when the KBE itself was negative. Those occasions include November and December 2009, and February 2024.
That doesn't bode well for the stock market, even after its losses of the last two months. On Wednesday, the major averages were last little changed, after the Dow Jones Industrial Average and Nasdaq Composite had wiped out their year-to-date gains in just the session prior.
The S&P 500 is on the threshold of erasing its own 2026 gain; it was last just higher by about 1%.
— CNBC's Deena Zaidi and Nick Wells contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/16/bank-stocks-fall-for-12-days-as-yield-and-cyber-risks-mount.html",
    publishedAt: "2026-12-16T19:37:50+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "two-arrested-in-fraud-investigation-at-e-7605364a",
    title: "Two arrested in fraud investigation at Evri",
    titleJa: "Two arrested in fraud investigation at Evri",
    summaryJa: "The arrests follow claims Evri defrauded couriers by manipulating how parcels were categorised.",
    bodyOriginal: `Two arrested in fraud investigation at Evri
- Published
Parcel firm Evri is under investigation by the Serious Fraud Office (SFO) over an alleged "large scale" fraud, with two workers arrested.
Two men have been arrested over claims they defrauded couriers by manipulating how parcels were categorised, meaning delivery drivers were paid less than they should have been.
SFO investigators served a notice at the firm's headquarters in Leeds on Wednesday morning compelling them to cooperate with the investigation.
An Evri spokesperson said: "We take this matter extremely seriously and will engage fully with the Serious Fraud Office in relation to its enquiries."
The amount Evri drivers are paid depends partly on the size and weight of the parcels they deliver.
It is alleged the two men charged retailers the usual rate for sending parcels before deliberately categorising them by the wrong weight and size, meaning drivers were paid less while the company pocketed the margin.
Evri employs around 12,000 people and relies on 30,000 self-employed couriers.
According to its annual report, the business delivers more than one billion parcels annually.
Emma Luxton, director of operations at the SFO, said: "These are serious allegations that parcels have been fraudulently mis-categorised on a large scale to boost revenue."
The SFO is also investigating whether Evri failed to prevent the alleged fraud, which would constitute an offence under the Economic Crime and Corporate Transparency Act.
Under the act, companies are required to have reasonable fraud prevention procedures in place.
The Evri spokesperson declined to comment further and said their priority "remains delivering the service our clients and customers rely on".
Get in touch
Your Voice
Listen to highlights from West Yorkshire on BBC Sounds, catch up with the latest episode of Look North.`,
    bodyJa: `Two arrested in fraud investigation at Evri
- Published
Parcel firm Evri is under investigation by the Serious Fraud Office (SFO) over an alleged "large scale" fraud, with two workers arrested.
Two men have been arrested over claims they defrauded couriers by manipulating how parcels were categorised, meaning delivery drivers were paid less than they should have been.
SFO investigators served a notice at the firm's headquarters in Leeds on Wednesday morning compelling them to cooperate with the investigation.
An Evri spokesperson said: "We take this matter extremely seriously and will engage fully with the Serious Fraud Office in relation to its enquiries."
The amount Evri drivers are paid depends partly on the size and weight of the parcels they deliver.
It is alleged the two men charged retailers the usual rate for sending parcels before deliberately categorising them by the wrong weight and size, meaning drivers were paid less while the company pocketed the margin.
Evri employs around 12,000 people and relies on 30,000 self-employed couriers.
According to its annual report, the business delivers more than one billion parcels annually.
Emma Luxton, director of operations at the SFO, said: "These are serious allegations that parcels have been fraudulently mis-categorised on a large scale to boost revenue."
The SFO is also investigating whether Evri failed to prevent the alleged fraud, which would constitute an offence under the Economic Crime and Corporate Transparency Act.
Under the act, companies are required to have reasonable fraud prevention procedures in place.
The Evri spokesperson declined to comment further and said their priority "remains delivering the service our clients and customers rely on".
Get in touch
Your Voice
Listen to highlights from West Yorkshire on BBC Sounds, catch up with the latest episode of Look North.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ck782pyp35jeo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T16:53:13+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/6f37/live/ca31aa70-f4b0-11f1-9c42-6d6f284401b6.jpg",
    readTime: 5,
  },
  {
    id: "homebuilders-warn-frozen-housing-market-fd532c23",
    title: "Homebuilders warn frozen housing market could impact 2027 economy, as sentiment drops to 15-year low",
    titleJa: "Homebuilders warn frozen housing market could impact 2027 economy, as sentiment drops to 15-year low",
    summaryJa: "Homebuilder sentiment in December dropped to a 15-year low, as builders struggle with higher interest rates, economic uncertainty and higher costs.",
    bodyOriginal: `A slight dip in mortgage interest rates in the last month did nothing to encourage single-family homebuilders in the U.S.
Builder confidence hit a 15-year low in December, falling 1 point to 24 on the National Association of Home Builders/Wells Fargo Housing Market Index. Analysts had been expecting the number to remain unchanged. Anything below 50 is considered negative. The index stood at 39 in December 2025.
Builders felt worse during the month even though mortgage rates came down slightly in the last two weeks, when the survey was conducted. Mortgage rates spiked sharply in September, and the average rate on the popular 30-year fixed has stayed above 7% since then.
"Home buyer demand has frozen amid elevated interest rates, a high price-to-income ratio and rising construction costs," NAHB Chief Economist Robert Dietz said in a press release. "NAHB forecasts a further decline in single-family construction in 2027. Because housing typically leads the economy, that is a warning sign for macroeconomic conditions next year."
A separate read on weekly mortgage demand from the Mortgage Bankers Association released Wednesday also referred to the market as "frozen."
Of the NAHB/Wells Fargo index's three components, current sales conditions fell 2 points to 26, future sales expectations remained unchanged at 30 and prospective buyer traffic was unchanged at 16.
"The housing market has stalled, and buyer traffic has dropped noticeably. High mortgage rates, economic uncertainty and housing costs that keep outpacing inflation have pushed buyers to the sidelines," NAHB Chairman Bill Owens said in the release. "Buying a home is hard under these conditions, even with generous builder incentives."
The index found that the share of builders cutting prices fell to 42% in December, down from 46% the month before, but the average price reduction rose to 7% from 6%. That marks the largest average reduction since December 2022, when it stood at 8%.
A smaller share of builders, 64%, offered sales incentives than the 68% who did in November, but December was still the 21st straight month in which that figure remained above 60%.`,
    bodyJa: `A slight dip in mortgage interest rates in the last month did nothing to encourage single-family homebuilders in the U.S.
Builder confidence hit a 15-year low in December, falling 1 point to 24 on the National Association of Home Builders/Wells Fargo Housing Market Index. Analysts had been expecting the number to remain unchanged. Anything below 50 is considered negative. The index stood at 39 in December 2025.
Builders felt worse during the month even though mortgage rates came down slightly in the last two weeks, when the survey was conducted. Mortgage rates spiked sharply in September, and the average rate on the popular 30-year fixed has stayed above 7% since then.
"Home buyer demand has frozen amid elevated interest rates, a high price-to-income ratio and rising construction costs," NAHB Chief Economist Robert Dietz said in a press release. "NAHB forecasts a further decline in single-family construction in 2027. Because housing typically leads the economy, that is a warning sign for macroeconomic conditions next year."
A separate read on weekly mortgage demand from the Mortgage Bankers Association released Wednesday also referred to the market as "frozen."
Of the NAHB/Wells Fargo index's three components, current sales conditions fell 2 points to 26, future sales expectations remained unchanged at 30 and prospective buyer traffic was unchanged at 16.
"The housing market has stalled, and buyer traffic has dropped noticeably. High mortgage rates, economic uncertainty and housing costs that keep outpacing inflation have pushed buyers to the sidelines," NAHB Chairman Bill Owens said in the release. "Buying a home is hard under these conditions, even with generous builder incentives."
The index found that the share of builders cutting prices fell to 42% in December, down from 46% the month before, but the average price reduction rose to 7% from 6%. That marks the largest average reduction since December 2022, when it stood at 8%.
A smaller share of builders, 64%, offered sales incentives than the 68% who did in November, but December was still the 21st straight month in which that figure remained above 60%.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/16/homebuilders-warn-frozen-housing-market-could-impact-2027-economy.html",
    publishedAt: "2026-12-16T15:27:07+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 5,
  },
  {
    id: "travelodge-criticised-for-ending-booking-c4cd9be1",
    title: "Travelodge criticised for ending bookings for rough sleepers",
    titleJa: "Travelodge criticised for ending bookings for rough sleepers",
    summaryJa: "The budget chain said their hotels were not suitable places to house people brought in from the streets who often had \"complex needs\".",
    bodyOriginal: `Travelodge criticised for ending bookings for rough sleepers
- Published
Travelodge has been criticised for saying it will no longer take bookings for people who have been sleeping rough, prompting the government to request an urgent meeting with the company as it races to meet its Christmas target on homelessness.
The budget chain told local authorities and booking agents it was updating its approach as hotels are not the right place for people with "complex needs".
It will still take bookings for people who need housing but have not been living on the streets.
Homelessness charity Crisis urged Travelodge to reconsider, saying the decision would "make life even harder for people already facing extremely vulnerable circumstances".
A spokesperson for the Ministry of Housing, Communities and Local Government (MHCLG) said a number of charities and councils had raised concerns about changes Travelodge was making to its terms and conditions "that could result in those who are vulnerable to homelessness being excluded from the hotel chain".
"We have asked Travelodge for a meeting to discuss this as soon as possible," the MHCLG said.
A spokesperson for Travelodge said the company recognised the importance of ending rough sleeping.
However, the new policy, first reported by the Guardian, external, is in line with the government's own guidance that calls for "specialist and supported housing over unsupported general accommodation" for people experiencing long-term, street-based homelessness, it said.
There were currently only "a small number" of people in that category currently staying in Travelodge hotels they added, and they will not be removed.
Instead, the chain is planning to work with local authorities and charities to find more suitable accommodation, the spokesperson said.
When he became prime minister in June, Andy Burnham pledged to end rough sleeping by Christmas, pledging £874m over three years, external to tackle the problem. A last-minute push is underway with charities and local authorities working to offer people accommodation in the coming weeks.
At the start of the pandemic in 2020, the government's Everyone In initiative was applauded for quickly providing emergency accommodation for thousands of rough sleepers. A third of places in emergency accommodation were in hotel rooms, external.
But post-pandemic, the numbers rose again.
In September, more than 9,000 were estimated to be sleeping rough in England, external and Wales, external., external
Figures for Scotland , externaland Wales date back to 2025, but add nearly another 3,000 or so to the estimated total.
Francesca Albanese, director of policy and social change at Crisis, said the homelessness problem had been exacerbated by a "severe shortage of genuinely affordable homes" in the UK.
Hotels played an important role in taking people off the streets and making them safe, and the privacy of their own room often helped people recover from "the trauma of homelessness" she said.
"We urge Travelodge to reconsider as this will only create further barriers for people who desperately need help," she said.
- Published8 hours ago
- Published3 hours ago`,
    bodyJa: `Travelodge criticised for ending bookings for rough sleepers
- Published
Travelodge has been criticised for saying it will no longer take bookings for people who have been sleeping rough, prompting the government to request an urgent meeting with the company as it races to meet its Christmas target on homelessness.
The budget chain told local authorities and booking agents it was updating its approach as hotels are not the right place for people with "complex needs".
It will still take bookings for people who need housing but have not been living on the streets.
Homelessness charity Crisis urged Travelodge to reconsider, saying the decision would "make life even harder for people already facing extremely vulnerable circumstances".
A spokesperson for the Ministry of Housing, Communities and Local Government (MHCLG) said a number of charities and councils had raised concerns about changes Travelodge was making to its terms and conditions "that could result in those who are vulnerable to homelessness being excluded from the hotel chain".
"We have asked Travelodge for a meeting to discuss this as soon as possible," the MHCLG said.
A spokesperson for Travelodge said the company recognised the importance of ending rough sleeping.
However, the new policy, first reported by the Guardian, external, is in line with the government's own guidance that calls for "specialist and supported housing over unsupported general accommodation" for people experiencing long-term, street-based homelessness, it said.
There were currently only "a small number" of people in that category currently staying in Travelodge hotels they added, and they will not be removed.
Instead, the chain is planning to work with local authorities and charities to find more suitable accommodation, the spokesperson said.
When he became prime minister in June, Andy Burnham pledged to end rough sleeping by Christmas, pledging £874m over three years, external to tackle the problem. A last-minute push is underway with charities and local authorities working to offer people accommodation in the coming weeks.
At the start of the pandemic in 2020, the government's Everyone In initiative was applauded for quickly providing emergency accommodation for thousands of rough sleepers. A third of places in emergency accommodation were in hotel rooms, external.
But post-pandemic, the numbers rose again.
In September, more than 9,000 were estimated to be sleeping rough in England, external and Wales, external., external
Figures for Scotland , externaland Wales date back to 2025, but add nearly another 3,000 or so to the estimated total.
Francesca Albanese, director of policy and social change at Crisis, said the homelessness problem had been exacerbated by a "severe shortage of genuinely affordable homes" in the UK.
Hotels played an important role in taking people off the streets and making them safe, and the privacy of their own room often helped people recover from "the trauma of homelessness" she said.
"We urge Travelodge to reconsider as this will only create further barriers for people who desperately need help," she said.
- Published8 hours ago
- Published3 hours ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c91436106dleo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T14:12:01+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/2594/live/1f362970-f94c-11f1-91f0-89536d3253f4.jpg",
    readTime: 8,
  },
  {
    id: "what-is-happening-to-uk-prices-cb190e87",
    title: "What is happening to UK prices?",
    titleJa: "What is happening to UK prices?",
    summaryJa: "What is happening to UK prices?- Published",
    bodyOriginal: `What is happening to UK prices?
- Published
Prices in the UK rose by 3.6% in the year to November, the highest rate of inflation in nearly a year and above the Bank of England's 2% target.
It was the same rate as the month before, but has been elevated in recent months by higher petrol and diesel prices.
Inflation is widely expected to rise again in January.
What is inflation?
Inflation is the increase in the price of something over time.
For example, if a bottle of milk costs £1 but is £1.05 a year later, then annual milk inflation is 5%.
How is the UK's inflation rate measured and what does it mean for UK interest rates?
The prices of hundreds of everyday items, including food and fuel, are tracked by the Office for National Statistics (ONS).
This virtual "basket of goods" is regularly updated to reflect shopping trends, with alcohol-free beer, dashboard cameras, and pet grooming equipment among items added in 2026, while premium bottled lager and sheets of wrapping paper were removed.
The ONS uses price changes in the basket of goods over the previous 12 months to calculate inflation.
The main inflation measure is called the Consumer Prices Index (CPI), external, and the latest figure is published every month.
The Bank of England looks closely at the inflation figures when deciding whether to increase, lower or hold its base interest rate, which is currently 4%.
Putting rates up makes borrowing more expensive, giving people and businesses less money to spend, reducing demand for goods and slowing price rises.
But it is a careful balancing act – increasing borrowing costs also risks harming the economy.
For example, homeowners face higher mortgage repayments, which can outweigh better savings deals.
Businesses also borrow less, making them less likely to create jobs. Some may cut staff and reduce investment.
What is happening to UK inflation?
Although inflation of 3.6% remains above the Bank of England's 2% target, it is well below the 11.1% figure reached in October 2022 as gas and oil prices soared in the wake of Russia's full-scale invasion of Ukraine.
That was the highest rate for 40 years.
While inflation has fallen significantly since then, prices have not. They have just risen less quickly.
Inflation remaining steady in November was mostly due to the fall in petrol and diesel prices during the month.
However, while fuel prices fell, there were increases in the cost of food and clothing.
Food price inflation was 1.5% in November, up from 0.9% on the month before.
Many economists had expected a slight increase in overall inflation last month.
Core CPI, which strips out food and energy prices, which can be very volatile, held steady at 2.8% in November, and has been flat since September.
The Bank of England closely watches this figure when setting interest rates.
How do energy prices affect UK inflation?
Inflation soared in 2022 because oil and gas were in greater demand after the Covid pandemic, and energy prices surged again when Russia invaded Ukraine.
Before the war in the Middle East broke out, UK inflation had been expected to be at or around the target level of 2% over the next five years, according to the official forecasts published in March 2026.
But the conflict has sent global oil and gas prices higher, hitting drivers at the petrol pumps. Energy bills are also set to rise by 26% for millions of households in January.
A typical bill will increase by about £37 a month in the first three months of the new year, although the price will depend on how much energy a household uses, so it could be closer to £60 extra a month in winter.
As part of his pledge to provide "breathing space" for households struggling with the cost of living, Prime Minister Andy Burnham scrapped VAT on household electricity bills in October.
The government will pay millions of households £100 from 4 January to help cover winter costs.
Why are UK fuel prices rising again?
- Published2 October
What will the energy cap changes mean for my bills?
- Published25 November
What does an Andy Burnham-led government mean for your money?
- Published22 July
What is happening to UK interest rates and will they fall again?
The Bank of England raised interest rates for the first time in more than three years in November, and signalled a further increase is likely unless the US-Iran war is resolved.
Rates are currently 4%. The higher level will increase the cost of borrowing for things such as mortgages, loans and credit cards, but will also lead to higher returns on savings.
Are wages keeping up with inflation?
The Bank also looks closely at what is happening to wages and unemployment.
The latest Office for National Statistics figures show pay growth failed to outstrip price rises for the first time in more than three years.
Growth in regular earnings slowed to 3.4% in the three months to October and was unchanged once the impact of inflation is taken into account.
The 20-somethings juggling three jobs to make ends meet
- Published21 April
What needs to change to get more people working?
- Published5 November 2025
What is happening to inflation and interest rates in Europe and the US?
The US and eurozone countries have also been trying to limit price increases, but are facing their own challenges with inflation.
The inflation rate for countries using the euro was estimated to be 3.7% in November, according to EU data, down from 4.0% in October
The European Central Bank (ECB) has raised interest rates in recent months to 2.5%.
US inflation remained steady in the year to November, according to official figures, with prices rising by 3.7% over that 12 month period.
The Federal Reserve raised rates to between 4% and 4.25% in December.
The move came despite fierce opposition from President Donald Trump, who had called for rates to be cut.
Get in touch
Have you been affected by the issues discussed in this story?`,
    bodyJa: `What is happening to UK prices?
- Published
Prices in the UK rose by 3.6% in the year to November, the highest rate of inflation in nearly a year and above the Bank of England's 2% target.
It was the same rate as the month before, but has been elevated in recent months by higher petrol and diesel prices.
Inflation is widely expected to rise again in January.
What is inflation?
Inflation is the increase in the price of something over time.
For example, if a bottle of milk costs £1 but is £1.05 a year later, then annual milk inflation is 5%.
How is the UK's inflation rate measured and what does it mean for UK interest rates?
The prices of hundreds of everyday items, including food and fuel, are tracked by the Office for National Statistics (ONS).
This virtual "basket of goods" is regularly updated to reflect shopping trends, with alcohol-free beer, dashboard cameras, and pet grooming equipment among items added in 2026, while premium bottled lager and sheets of wrapping paper were removed.
The ONS uses price changes in the basket of goods over the previous 12 months to calculate inflation.
The main inflation measure is called the Consumer Prices Index (CPI), external, and the latest figure is published every month.
The Bank of England looks closely at the inflation figures when deciding whether to increase, lower or hold its base interest rate, which is currently 4%.
Putting rates up makes borrowing more expensive, giving people and businesses less money to spend, reducing demand for goods and slowing price rises.
But it is a careful balancing act – increasing borrowing costs also risks harming the economy.
For example, homeowners face higher mortgage repayments, which can outweigh better savings deals.
Businesses also borrow less, making them less likely to create jobs. Some may cut staff and reduce investment.
What is happening to UK inflation?
Although inflation of 3.6% remains above the Bank of England's 2% target, it is well below the 11.1% figure reached in October 2022 as gas and oil prices soared in the wake of Russia's full-scale invasion of Ukraine.
That was the highest rate for 40 years.
While inflation has fallen significantly since then, prices have not. They have just risen less quickly.
Inflation remaining steady in November was mostly due to the fall in petrol and diesel prices during the month.
However, while fuel prices fell, there were increases in the cost of food and clothing.
Food price inflation was 1.5% in November, up from 0.9% on the month before.
Many economists had expected a slight increase in overall inflation last month.
Core CPI, which strips out food and energy prices, which can be very volatile, held steady at 2.8% in November, and has been flat since September.
The Bank of England closely watches this figure when setting interest rates.
How do energy prices affect UK inflation?
Inflation soared in 2022 because oil and gas were in greater demand after the Covid pandemic, and energy prices surged again when Russia invaded Ukraine.
Before the war in the Middle East broke out, UK inflation had been expected to be at or around the target level of 2% over the next five years, according to the official forecasts published in March 2026.
But the conflict has sent global oil and gas prices higher, hitting drivers at the petrol pumps. Energy bills are also set to rise by 26% for millions of households in January.
A typical bill will increase by about £37 a month in the first three months of the new year, although the price will depend on how much energy a household uses, so it could be closer to £60 extra a month in winter.
As part of his pledge to provide "breathing space" for households struggling with the cost of living, Prime Minister Andy Burnham scrapped VAT on household electricity bills in October.
The government will pay millions of households £100 from 4 January to help cover winter costs.
Why are UK fuel prices rising again?
- Published2 October
What will the energy cap changes mean for my bills?
- Published25 November
What does an Andy Burnham-led government mean for your money?
- Published22 July
What is happening to UK interest rates and will they fall again?
The Bank of England raised interest rates for the first time in more than three years in November, and signalled a further increase is likely unless the US-Iran war is resolved.
Rates are currently 4%. The higher level will increase the cost of borrowing for things such as mortgages, loans and credit cards, but will also lead to higher returns on savings.
Are wages keeping up with inflation?
The Bank also looks closely at what is happening to wages and unemployment.
The latest Office for National Statistics figures show pay growth failed to outstrip price rises for the first time in more than three years.
Growth in regular earnings slowed to 3.4% in the three months to October and was unchanged once the impact of inflation is taken into account.
The 20-somethings juggling three jobs to make ends meet
- Published21 April
What needs to change to get more people working?
- Published5 November 2025
What is happening to inflation and interest rates in Europe and the US?
The US and eurozone countries have also been trying to limit price increases, but are facing their own challenges with inflation.
The inflation rate for countries using the euro was estimated to be 3.7% in November, according to EU data, down from 4.0% in October
The European Central Bank (ECB) has raised interest rates in recent months to 2.5%.
US inflation remained steady in the year to November, according to official figures, with prices rising by 3.7% over that 12 month period.
The Federal Reserve raised rates to between 4% and 4.25% in December.
The move came despite fierce opposition from President Donald Trump, who had called for rates to be cut.
Get in touch
Have you been affected by the issues discussed in this story?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c17rgd8e9gjo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T12:28:25+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/73aa/live/9eb3d5f0-a8dd-11f0-a522-95977dce8b09.jpg",
    readTime: 10,
  },
  {
    id: "uk-inflation-rate-remains-at-3-6-d1d1c646",
    title: "UK inflation rate remains at 3.6%",
    titleJa: "UK inflation rate remains at 3.6%",
    summaryJa: "The conflict in the Middle East has pushed up oil prices this year, contributing to higher prices.",
    bodyOriginal: `UK inflation rate remains at 3.6%
- Published
Inflation stayed at 3.6% in the year to November, bringing to an end four months of back to back rises.
The latest figure from the Office for National Statistics (ONS) showed prices were continuing to rise at the same pace overall, despite sharp falls in petrol and diesel prices in November.
Cheaper fuel helped temper overall price rises, making up for steeper increases in the cost of food and clothing, the ONS said.
The Bank of England will be looking closely at where prices were rising at it meets to decide whether to raise UK interest rates on Thursday.
Many observers had expected a slight increase last month, adding to the argument for higher rates to curb economic activity and slow future price rises.
"Inflation was unchanged in November with a fall in fuel prices at the pump more than offsetting a rise in clothing costs, as some retailers cut back on discounting," said ONS deputy director for prices Chris Jenkins.
Annual food price inflation also rose for the first time since March, as higher oil prices earlier in the year fed through to supermarket shelves.
A steady inflation rate does not mean prices are no longer rising, only that the rate at which they are going up is not accelerating. The higher cost of food and clothing puts a squeeze on lower income households in particular, which spend more of their budgets on essentials.
A lower-than-expected inflation figure muddies the waters for policymakers at the Bank of England, who will decide whether to put up interest rates this week.
The central bank was expected to raise interest rates to get ahead of higher prices already expected next year, including a big jump in January's household energy price cap.
However, lower international oil and gas prices in the last couple of months, and some weaker economic indicators in UK are likely to give them pause for thought.
UK growth flatlined in October and figures this week showed wage growth slowing.
Suren Thiru, chief economist at ICAEW said if policymakers did get cold feet over a rate rise it would only be a "temporary reprieve".
"January's eye-watering increase in Ofgem's energy price cap [is] likely to propel inflation above 4%, despite the recent easing in oil and gas prices," he said.
Prices have been rising more steeply every month since June, after the outbreak of the war in the Middle East pushed up the wholesale cost of oil and gas.
Chief Secretary to the Treasury Emma Reynolds acknowledged the pressure people are under and said the government acted in the Budget to "give families some immediate breathing space" including a £100 payment to 20 million households.
Reynolds added that the government was also reforming the energy system to "protect Britain from future global shocks".
Related topics
- Published23 hours ago
- Published4 December
- Published18 November`,
    bodyJa: `UK inflation rate remains at 3.6%
- Published
Inflation stayed at 3.6% in the year to November, bringing to an end four months of back to back rises.
The latest figure from the Office for National Statistics (ONS) showed prices were continuing to rise at the same pace overall, despite sharp falls in petrol and diesel prices in November.
Cheaper fuel helped temper overall price rises, making up for steeper increases in the cost of food and clothing, the ONS said.
The Bank of England will be looking closely at where prices were rising at it meets to decide whether to raise UK interest rates on Thursday.
Many observers had expected a slight increase last month, adding to the argument for higher rates to curb economic activity and slow future price rises.
"Inflation was unchanged in November with a fall in fuel prices at the pump more than offsetting a rise in clothing costs, as some retailers cut back on discounting," said ONS deputy director for prices Chris Jenkins.
Annual food price inflation also rose for the first time since March, as higher oil prices earlier in the year fed through to supermarket shelves.
A steady inflation rate does not mean prices are no longer rising, only that the rate at which they are going up is not accelerating. The higher cost of food and clothing puts a squeeze on lower income households in particular, which spend more of their budgets on essentials.
A lower-than-expected inflation figure muddies the waters for policymakers at the Bank of England, who will decide whether to put up interest rates this week.
The central bank was expected to raise interest rates to get ahead of higher prices already expected next year, including a big jump in January's household energy price cap.
However, lower international oil and gas prices in the last couple of months, and some weaker economic indicators in UK are likely to give them pause for thought.
UK growth flatlined in October and figures this week showed wage growth slowing.
Suren Thiru, chief economist at ICAEW said if policymakers did get cold feet over a rate rise it would only be a "temporary reprieve".
"January's eye-watering increase in Ofgem's energy price cap [is] likely to propel inflation above 4%, despite the recent easing in oil and gas prices," he said.
Prices have been rising more steeply every month since June, after the outbreak of the war in the Middle East pushed up the wholesale cost of oil and gas.
Chief Secretary to the Treasury Emma Reynolds acknowledged the pressure people are under and said the government acted in the Budget to "give families some immediate breathing space" including a £100 payment to 20 million households.
Reynolds added that the government was also reforming the energy system to "protect Britain from future global shocks".
Related topics
- Published23 hours ago
- Published4 December
- Published18 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ck1ewx698w3qo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T08:13:47+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/811b/live/09501600-f91c-11f1-82c0-4df17a7fd7e0.jpg",
    readTime: 7,
  },
  {
    id: "government-to-propose-150-fee-on-all-hou-3edefab8",
    title: "Government to propose £150 fee on all households to fund BBC",
    titleJa: "Government to propose £150 fee on all households to fund BBC",
    summaryJa: "The prime minister says \"everybody will be asked to contribute\" under the new model, which will see the licence fee cut from £180.",
    bodyOriginal: `Government to propose £150 fee on all households to fund BBC
- Published
Prime Minister Andy Burnham has said he plans to introduce a "universal fee" for households to fund the BBC, replacing the current TV licence.
He said the £150-a-year charge would be "the first cut in the licence fee in the history of the BBC", down from £180 currently.
Speaking to BBC News before the government sets out its preferred funding model for the corporation on Wednesday, Burnham said "everybody will be asked to contribute" under the new system. If approved by Parliament, it would come into effect from 2028.
It remains unclear how the new system will be enforced, with Conservative leader Kemi Badenoch describing the idea as a "TV poll tax on every family".
"At the moment, 95% of people are using BBC services, 80% paying the licence fee. Obviously, that gives us a problem with the sustainability of the BBC," Burnham told the BBC at the G20 leaders' summit in Miami, Florida.
"So the deal in the future is everyone has to contribute, but a permanently lower licence fee in return."
He said this represented a 20% cut on the current licence fee, adding it was due to rise to £186 next year.
BBC audience figures for 2025/26 show that 94% of UK adults use BBC TV/iPlayer, radio or online services on average per month.
Asked how it would be enforced, Burnham said the £150 universal fee would be within "the existing system" with "significant sanctions" for those who do not pay.
He said it would "be an easier system to enforce" because it would apply to all, rather than only to live TV and those who use BBC iPlayer.
Burnham called it "my decision", and added: "I think it's the right decision - it's a good deal for everybody."
People who "might struggle to pay the licence fee will get help", he added.
'Needed now more than ever'
Culture Secretary Lisa Nandy is expected to announce the plan in Parliament on Wednesday afternoon and the government is set to publish a white paper, an official policy document.
If approved, Burnham said it would take effect from 2028, the start of the new BBC charter period.
The charter sets out the BBC's mission and public purpose, while also outlining the corporation's governance and regulatory arrangements.
Burnham said he wanted to "secure the future" of the BBC as it "is needed now more than it's ever been needed".
"I've just been in rooms here in Miami where Russian representatives have made wildly inaccurate claims, highly insulting claims about President Zelensky and the Ukrainian government, the Ukrainian people," he said.
"And it has to be called out. And if we didn't have a trusted news organisation known around the world able to do that, the world would be less safe than it is."
Burnham said "we need to see action on inflated salaries" among the BBC's top earners while not "shrinking back" on the content people enjoy.
The corporation is in the midst of a widespread cost-cutting programme, which aims to save £500m by 2028.
Roger Mosey, the former head of BBC Television News, told BBC Breakfast that while the news means consumers will get a cheaper licence fee, the 20% cut means BBC will need to "drive evasion avoidance up" quickly.
He said: "My biggest worry, as a former BBC person, is the BBC going to have enough cash?"
He added: "Ok fine for the prime minister to say everyone's got to pay it, but the big question is how and will they. And if you look at social media at the moment, there is quite a big lobby that says we're not going to pay the licence fee anyway round."
David Elstein, a former Channel 5 executive, told BBC Radio 4's Today programme that Burnham's proposal looked "severely impractical".
He said the BBC would have to knock on "millions of doors" to chase payments, and the possibility of people being prosecuted for non-payment is not going to make "either the BBC or Andy Burnham very popular".
Debate over alternatives
In the lead-up to the government announcing its preferred option for funding the BBC, a number of other potential funding models faced scrutiny in the media.
One option was requiring a TV licence to watch on-demand streaming services like Amazon Prime and Netflix, something which would have applied to viewers even if they did not consume BBC services.
That was met with strong criticism, however, with more than a million people signing a petition against it.
Another proposal floated was tying a household levy to council tax, a suggestion which was opposed by the Scottish government, who said it would "cut across" its devolved tax responsibility, and local authorities in England, who said it could lead to an increase in non-payment of council taxes.
Speaking to the BBC's Sunday with Laura Kuenssberg programme, BBC director general Matt Brittin said of the council tax idea: "I don't think that mechanic is great, but I do think there is merit in having a universal BBC that is for everyone, funded by everyone."
Tory leader Kemi Badenoch has said she was against the idea of charging people who do not use the BBC.
Writing on X on Tuesday night, she said: "Andy Burnham's £150 TV poll tax on every family would be a direct breach of the 2024 manifesto promise that 'Labour will not increase taxes on working people'".
Burnham said this was "completely wrong" because he was cutting the licence fee.
On X, Reform leader Nigel Farage wrote: "This will end in disaster for Andy Burnham... Reform will fight this every step of the way and abolish the licence fee."
Speaking on Tuesday, BBC chairman Samir Shah said: "I agree with what the director general said - the licence fee is a busted idea, it really is.
"If we stick to that, our revenue will just keep going down and down, and down, and we will become [diminished], and with all the consequences of that.
"Alternatives are just difficult, every alternative has a series of difficulties with it and it's really a question...the government has to decide."
Elsewhere in his interview, Burnham described as "not acceptable" a leak of a memo written by the UK's ambassador to Washington that said Donald Trump's "'friendship' with Putin" was blocking progress to ending the Ukraine war.
He vowed "criminal sanctions if we can find out" who is responsible.
Burnham also again defended his comment saying the UK did not seek the "strategic defeat" of Russia, following criticism from former Prime Minister Boris Johnson.
"If you turn it around the other way and said 'we seek the strategic defeat of Russia' that is tantamount to declaring war. We've never said that," he said.
What does the licence fee pay for?
The income from the licence fee funds the BBC's public service broadcasting operations, including:
eight national TV channels
the Welsh-language public service TV channel S4C
multiple national and local radio stations and two-thirds of the World Service budget
BBC iPlayer
the BBC website and the BBC News website
podcasts
apps including those covering news, sports, CBeebies and weather
How much is the BBC licence fee and how could it change?
- Published11 hours ago
Chris Mason: Five big moments for PM before Christmas break
- Published5 days ago
Household levy being considered for BBC funding, minister confirms
- Published8 December
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    bodyJa: `Government to propose £150 fee on all households to fund BBC
- Published
Prime Minister Andy Burnham has said he plans to introduce a "universal fee" for households to fund the BBC, replacing the current TV licence.
He said the £150-a-year charge would be "the first cut in the licence fee in the history of the BBC", down from £180 currently.
Speaking to BBC News before the government sets out its preferred funding model for the corporation on Wednesday, Burnham said "everybody will be asked to contribute" under the new system. If approved by Parliament, it would come into effect from 2028.
It remains unclear how the new system will be enforced, with Conservative leader Kemi Badenoch describing the idea as a "TV poll tax on every family".
"At the moment, 95% of people are using BBC services, 80% paying the licence fee. Obviously, that gives us a problem with the sustainability of the BBC," Burnham told the BBC at the G20 leaders' summit in Miami, Florida.
"So the deal in the future is everyone has to contribute, but a permanently lower licence fee in return."
He said this represented a 20% cut on the current licence fee, adding it was due to rise to £186 next year.
BBC audience figures for 2025/26 show that 94% of UK adults use BBC TV/iPlayer, radio or online services on average per month.
Asked how it would be enforced, Burnham said the £150 universal fee would be within "the existing system" with "significant sanctions" for those who do not pay.
He said it would "be an easier system to enforce" because it would apply to all, rather than only to live TV and those who use BBC iPlayer.
Burnham called it "my decision", and added: "I think it's the right decision - it's a good deal for everybody."
People who "might struggle to pay the licence fee will get help", he added.
'Needed now more than ever'
Culture Secretary Lisa Nandy is expected to announce the plan in Parliament on Wednesday afternoon and the government is set to publish a white paper, an official policy document.
If approved, Burnham said it would take effect from 2028, the start of the new BBC charter period.
The charter sets out the BBC's mission and public purpose, while also outlining the corporation's governance and regulatory arrangements.
Burnham said he wanted to "secure the future" of the BBC as it "is needed now more than it's ever been needed".
"I've just been in rooms here in Miami where Russian representatives have made wildly inaccurate claims, highly insulting claims about President Zelensky and the Ukrainian government, the Ukrainian people," he said.
"And it has to be called out. And if we didn't have a trusted news organisation known around the world able to do that, the world would be less safe than it is."
Burnham said "we need to see action on inflated salaries" among the BBC's top earners while not "shrinking back" on the content people enjoy.
The corporation is in the midst of a widespread cost-cutting programme, which aims to save £500m by 2028.
Roger Mosey, the former head of BBC Television News, told BBC Breakfast that while the news means consumers will get a cheaper licence fee, the 20% cut means BBC will need to "drive evasion avoidance up" quickly.
He said: "My biggest worry, as a former BBC person, is the BBC going to have enough cash?"
He added: "Ok fine for the prime minister to say everyone's got to pay it, but the big question is how and will they. And if you look at social media at the moment, there is quite a big lobby that says we're not going to pay the licence fee anyway round."
David Elstein, a former Channel 5 executive, told BBC Radio 4's Today programme that Burnham's proposal looked "severely impractical".
He said the BBC would have to knock on "millions of doors" to chase payments, and the possibility of people being prosecuted for non-payment is not going to make "either the BBC or Andy Burnham very popular".
Debate over alternatives
In the lead-up to the government announcing its preferred option for funding the BBC, a number of other potential funding models faced scrutiny in the media.
One option was requiring a TV licence to watch on-demand streaming services like Amazon Prime and Netflix, something which would have applied to viewers even if they did not consume BBC services.
That was met with strong criticism, however, with more than a million people signing a petition against it.
Another proposal floated was tying a household levy to council tax, a suggestion which was opposed by the Scottish government, who said it would "cut across" its devolved tax responsibility, and local authorities in England, who said it could lead to an increase in non-payment of council taxes.
Speaking to the BBC's Sunday with Laura Kuenssberg programme, BBC director general Matt Brittin said of the council tax idea: "I don't think that mechanic is great, but I do think there is merit in having a universal BBC that is for everyone, funded by everyone."
Tory leader Kemi Badenoch has said she was against the idea of charging people who do not use the BBC.
Writing on X on Tuesday night, she said: "Andy Burnham's £150 TV poll tax on every family would be a direct breach of the 2024 manifesto promise that 'Labour will not increase taxes on working people'".
Burnham said this was "completely wrong" because he was cutting the licence fee.
On X, Reform leader Nigel Farage wrote: "This will end in disaster for Andy Burnham... Reform will fight this every step of the way and abolish the licence fee."
Speaking on Tuesday, BBC chairman Samir Shah said: "I agree with what the director general said - the licence fee is a busted idea, it really is.
"If we stick to that, our revenue will just keep going down and down, and down, and we will become [diminished], and with all the consequences of that.
"Alternatives are just difficult, every alternative has a series of difficulties with it and it's really a question...the government has to decide."
Elsewhere in his interview, Burnham described as "not acceptable" a leak of a memo written by the UK's ambassador to Washington that said Donald Trump's "'friendship' with Putin" was blocking progress to ending the Ukraine war.
He vowed "criminal sanctions if we can find out" who is responsible.
Burnham also again defended his comment saying the UK did not seek the "strategic defeat" of Russia, following criticism from former Prime Minister Boris Johnson.
"If you turn it around the other way and said 'we seek the strategic defeat of Russia' that is tantamount to declaring war. We've never said that," he said.
What does the licence fee pay for?
The income from the licence fee funds the BBC's public service broadcasting operations, including:
eight national TV channels
the Welsh-language public service TV channel S4C
multiple national and local radio stations and two-thirds of the World Service budget
BBC iPlayer
the BBC website and the BBC News website
podcasts
apps including those covering news, sports, CBeebies and weather
How much is the BBC licence fee and how could it change?
- Published11 hours ago
Chris Mason: Five big moments for PM before Christmas break
- Published5 days ago
Household levy being considered for BBC funding, minister confirms
- Published8 December
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqgklvze1lp2o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T07:59:26+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/417a/live/64f87ec0-f921-11f1-82c0-4df17a7fd7e0.jpg",
    readTime: 10,
  },
  {
    id: "trump-tells-xi-u-s-is-willing-to-export-551a921b",
    title: "Trump tells Xi U.S. is willing to export more chips to China, Xinhua says",
    titleJa: "Trump tells Xi U.S. is willing to export more chips to China, Xinhua says",
    summaryJa: "Trump and Xi agreed to cooperate on chips, without specifying which products or whether U.S. export rules would change, according to Xinhua.",
    bodyOriginal: `President Donald Trump told his counterpart Xi Jinping on Tuesday that the U.S. was willing to export more chips to China, according to an account on their meeting published by Chinese state news agency Xinhua.
The leaders agreed to cooperate on chips during a private dinner at Trump's Doral resort near Miami, the agency reported, without giving details which chips Trump meant or whether Washington would change its export restrictions.
The dinner followed a Reuters report that Nvidia had told Chinese customers it was suspending shipments of several artificial intelligence chips it is allowed to sell under U.S. export rules.
Deborah Elms, head of trade policy at the Hinrich Foundation, told CNBC's "Access Middle East" that scrutiny of Nvidia could prompt the incoming U.S. Congress to take a closer look at chip sales to China and consider changes to export controls.
She said trade in AI-related goods and data center construction helped drive growth across Asia in 2026, leaving the region exposed if that activity slows next year.
The tariff truce is due to expire Jan. 10. Before the dinner, U.S. Trade Representative Jamieson Greer told Reuters a short extension was possible and said Washington wanted China to improve the flow of rare earths and other critical minerals. Xinhua's account of the dinner did not mention an extension.
"I think we're back to where we were two days ago, which is we have an unstable truce in place that is meant to be sustained across 2027," Elms said. She added that any extension could be as short as two months.
Trump and Xi have met four times this year, allowing them to steady the relationship when tensions rose, Elms said. With few meetings on the calendar for 2027, she said it was unclear how the two countries would manage another dispute over chips, rare earths or shipping fees.
"We don't seem to have a process for managing much of this relationship beyond a sort of convivial dinner that's hosted between the two leaders directly," she said.
Xi called for both countries to respect each other's core interests and major concerns, while remaining committed to a constructive, stable relationship, Xinhua reported.
The leaders also discussed Taiwan, Japan and the Korean Peninsula, Xinhua reported, adding that Trump told Xi that U.S. policy toward Taiwan was unchanged and that Washington did not support the views or actions of Taiwan's leader.
The White House did not immediately respond to a request for comment.`,
    bodyJa: `President Donald Trump told his counterpart Xi Jinping on Tuesday that the U.S. was willing to export more chips to China, according to an account on their meeting published by Chinese state news agency Xinhua.
The leaders agreed to cooperate on chips during a private dinner at Trump's Doral resort near Miami, the agency reported, without giving details which chips Trump meant or whether Washington would change its export restrictions.
The dinner followed a Reuters report that Nvidia had told Chinese customers it was suspending shipments of several artificial intelligence chips it is allowed to sell under U.S. export rules.
Deborah Elms, head of trade policy at the Hinrich Foundation, told CNBC's "Access Middle East" that scrutiny of Nvidia could prompt the incoming U.S. Congress to take a closer look at chip sales to China and consider changes to export controls.
She said trade in AI-related goods and data center construction helped drive growth across Asia in 2026, leaving the region exposed if that activity slows next year.
The tariff truce is due to expire Jan. 10. Before the dinner, U.S. Trade Representative Jamieson Greer told Reuters a short extension was possible and said Washington wanted China to improve the flow of rare earths and other critical minerals. Xinhua's account of the dinner did not mention an extension.
"I think we're back to where we were two days ago, which is we have an unstable truce in place that is meant to be sustained across 2027," Elms said. She added that any extension could be as short as two months.
Trump and Xi have met four times this year, allowing them to steady the relationship when tensions rose, Elms said. With few meetings on the calendar for 2027, she said it was unclear how the two countries would manage another dispute over chips, rare earths or shipping fees.
"We don't seem to have a process for managing much of this relationship beyond a sort of convivial dinner that's hosted between the two leaders directly," she said.
Xi called for both countries to respect each other's core interests and major concerns, while remaining committed to a constructive, stable relationship, Xinhua reported.
The leaders also discussed Taiwan, Japan and the Korean Peninsula, Xinhua reported, adding that Trump told Xi that U.S. policy toward Taiwan was unchanged and that Washington did not support the views or actions of Taiwan's leader.
The White House did not immediately respond to a request for comment.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/16/us-export-more-chips-china.html",
    publishedAt: "2026-12-16T07:58:06+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 6,
  },
  {
    id: "tesco-plans-grocery-deliveries-by-drone-0d0c3f74",
    title: "Tesco plans grocery deliveries by drone",
    titleJa: "Tesco plans grocery deliveries by drone",
    summaryJa: "If the trial gets the go-ahead it could be an important step towards the wider use of drones for deliveries.",
    bodyOriginal: `Tesco plans grocery deliveries by drone
- Published
Tesco is planning to deliver groceries by drone to customers' homes in a trial in Lancashire.
The UK's biggest retailer has submitted a planning application to Chorley Borough Council for a drone base at its Tesco Extra supermarket on the outskirts of the town.
Orders would be flown directly to customers living within 3km of the store. The drones would carry packages weighing up to 1.25kg, with customers able to order items such as meal deals, milk, bread, fruit and medicines.
If the trial gets the go-ahead and proves successful, it could be an important step towards the wider use of drones for deliveries.
Amazon already operates commercial drone deliveries in Darlington, now serving about 8,000 eligible households.
Tesco is proposing a trial specifically around small grocery orders, including fresh food and other everyday essentials.
"Customers are looking for convenience in many different ways. Drone technology could help us offer another flexible option for customers who need a small number of items quickly," said Tom Kemp, head of group innovation at Tesco.
He said the trial would help Tesco understand how the technology works in a real grocery environment and whether it could eventually become part of how the business serves shoppers in the future.
For instance, customers could order a lunchtime meal deal or ingredients for dinner.
The drone would hover above an eligible customer's garden, lowering the groceries to the ground in a small cardboard box attached to a cable before flying away.
The trial is the first of its kind for a supermarket in the UK.
In 2020, Tesco ran a drone delivery pilot in County Galway in the Republic of Ireland, working with Irish operator Manna.
Why Chorley?
Chorley was chosen because the Civil Aviation Authority (CAA) has already approved industry-led trials in the area to test how multiple drones can safely share the same airspace.
The trials are testing how different operators can co-ordinate their flights to avoid collisions, using what is effectively a form of air traffic control for drones.
It is part of wider efforts to modernise UK airspace and enable drones to operate safely over longer distances, beyond the sight of their pilots, paving the way for more routine commercial drone deliveries.
Tesco has partnered with Wing, a drone delivery company owned by Google's parent company Alphabet, which already delivers groceries for Walmart in parts of the US and is participating in the Chorley programme.
Wing's chief business officer, Heather Rivera, described the partnership as a "major milestone" in bringing "fast, sustainable logistics to the UK".
For the trial, customers seeking a drone delivery would order via Wing's own app.
Tesco said Wing already had permission from the CAA to operate in Chorley and that no further aviation approval was currently required.
However, Tesco still needs planning permission from Chorley Borough Council to establish a dedicated drone base at the supermarket.
It is unclear how long that process will take.
The retailer wants up to five drones operating at any one time, flying beyond the direct sight of their operators.
Tesco hopes to operate the service from 9am until dusk, Monday to Friday, handling dozens of orders a day.
But the big question is, if Tesco gets the go-ahead from the local council, whether enough customers will want their groceries delivered by drone.
Tesco already offers rapid grocery deliveries through Whoosh and has more recently teamed up with Deliveroo.
It is early days, and the technology will only really take off if there's enough demand to make it commercially viable.`,
    bodyJa: `Tesco plans grocery deliveries by drone
- Published
Tesco is planning to deliver groceries by drone to customers' homes in a trial in Lancashire.
The UK's biggest retailer has submitted a planning application to Chorley Borough Council for a drone base at its Tesco Extra supermarket on the outskirts of the town.
Orders would be flown directly to customers living within 3km of the store. The drones would carry packages weighing up to 1.25kg, with customers able to order items such as meal deals, milk, bread, fruit and medicines.
If the trial gets the go-ahead and proves successful, it could be an important step towards the wider use of drones for deliveries.
Amazon already operates commercial drone deliveries in Darlington, now serving about 8,000 eligible households.
Tesco is proposing a trial specifically around small grocery orders, including fresh food and other everyday essentials.
"Customers are looking for convenience in many different ways. Drone technology could help us offer another flexible option for customers who need a small number of items quickly," said Tom Kemp, head of group innovation at Tesco.
He said the trial would help Tesco understand how the technology works in a real grocery environment and whether it could eventually become part of how the business serves shoppers in the future.
For instance, customers could order a lunchtime meal deal or ingredients for dinner.
The drone would hover above an eligible customer's garden, lowering the groceries to the ground in a small cardboard box attached to a cable before flying away.
The trial is the first of its kind for a supermarket in the UK.
In 2020, Tesco ran a drone delivery pilot in County Galway in the Republic of Ireland, working with Irish operator Manna.
Why Chorley?
Chorley was chosen because the Civil Aviation Authority (CAA) has already approved industry-led trials in the area to test how multiple drones can safely share the same airspace.
The trials are testing how different operators can co-ordinate their flights to avoid collisions, using what is effectively a form of air traffic control for drones.
It is part of wider efforts to modernise UK airspace and enable drones to operate safely over longer distances, beyond the sight of their pilots, paving the way for more routine commercial drone deliveries.
Tesco has partnered with Wing, a drone delivery company owned by Google's parent company Alphabet, which already delivers groceries for Walmart in parts of the US and is participating in the Chorley programme.
Wing's chief business officer, Heather Rivera, described the partnership as a "major milestone" in bringing "fast, sustainable logistics to the UK".
For the trial, customers seeking a drone delivery would order via Wing's own app.
Tesco said Wing already had permission from the CAA to operate in Chorley and that no further aviation approval was currently required.
However, Tesco still needs planning permission from Chorley Borough Council to establish a dedicated drone base at the supermarket.
It is unclear how long that process will take.
The retailer wants up to five drones operating at any one time, flying beyond the direct sight of their operators.
Tesco hopes to operate the service from 9am until dusk, Monday to Friday, handling dozens of orders a day.
But the big question is, if Tesco gets the go-ahead from the local council, whether enough customers will want their groceries delivered by drone.
Tesco already offers rapid grocery deliveries through Whoosh and has more recently teamed up with Deliveroo.
It is early days, and the technology will only really take off if there's enough demand to make it commercially viable.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw143dyg47m4o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T07:44:32+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8a48/live/92822700-f927-11f1-8195-9b194497d3ab.jpg",
    readTime: 9,
  },
  {
    id: "putin-wants-to-make-a-deal-trump-says-b-9851fd34",
    title: "‘Putin wants to make a deal,’ Trump says, but Zelenskyy likely does not",
    titleJa: "‘Putin wants to make a deal,’ Trump says, but Zelenskyy likely does not",
    summaryJa: "Speaking after the G20 summit in Florida, Trump described his assessment of Putin and Zelenskyy as a gut feeling and acknowledged he could be wrong.",
    bodyOriginal: `U.S. President Donald Trump said Tuesday he believes Russia's Vladimir Putin wants a deal to end the Ukraine war, while expressing doubts over Ukrainian President Volodymyr Zelenskyy's willingness to reach an agreement.
Speaking after the G20 summit in Doral, Florida, Trump described his assessment as a gut feeling.
"I believe that Putin wants to make a deal. I don't believe that Zelenskyy wants to make a deal," he said. "Now, I may be wrong. But I just don't believe it."
Zelenskyy told Reuters in an interview that he was open to talks with Putin, adding that Trump had urged him in a Friday call to travel to Moscow.
Zelenskyy declined, but said he was willing to meet Putin in a neutral country: "I said, 'Look, it's not serious ... He [Putin] will never come to Kyiv. I will never come to Moscow.'"
Putin, who addressed the G20 summit by video on Monday, claimed that Russia had not invaded Ukraine and added a peace treaty would require the government in Kyiv to "reaffirm its legitimacy."
European leaders rejected Putin's account and urged him to end the war.
It's not a secret that the United States team is trying to save his [Putin's] face politically ... It's a huge historical mistake.Volodymyr ZelenskyyPresident of Ukraine
Zelenskyy also told Reuters he would resign and forgo reelection if Russia agreed to end the war. "If the price is me, I'm ready yesterday," he said. "I will go out and will say that I will never go to elections."
Asked about that offer, Trump replied, "Well, then he should do it. Let him do it, you know. He talks about it," and called for Ukraine to hold an election.
Zelenskyy was elected in 2019. His five-year term was due to end in 2024, but Ukrainian law bars elections while martial law is in force. The constitution provides for the president to remain in office until an elected successor takes over.
In a July-August poll by the Kyiv International Institute of Sociology, 57% said elections should only be held after a final peace agreement ending the war. Another 23% backed holding a vote after a ceasefire with reliable security guarantees, while 15% favored voting before a ceasefire.
Zelenskyy said that Washington found it easier to press Ukraine for concessions, even as the Russian president had no interest in ending the war.
"It's not a secret that the United States team is trying to save his [Putin's] face politically," Zelenskyy said. "It's a huge historical mistake."
Russia launched its full-scale invasion of Ukraine in February 2022. The Center for Strategic and International Studies estimated in a July report that Russian forces had suffered about 1.4 million battlefield casualties through June 2026, including up to 450,000 deaths.
"Russian fatalities in Ukraine are more than four times greater than all U.S. fatalities in all wars combined since World War II, and more than nine times greater than all Soviet and Russian fatalities in all wars combined since World War II," CSIS wrote.`,
    bodyJa: `U.S. President Donald Trump said Tuesday he believes Russia's Vladimir Putin wants a deal to end the Ukraine war, while expressing doubts over Ukrainian President Volodymyr Zelenskyy's willingness to reach an agreement.
Speaking after the G20 summit in Doral, Florida, Trump described his assessment as a gut feeling.
"I believe that Putin wants to make a deal. I don't believe that Zelenskyy wants to make a deal," he said. "Now, I may be wrong. But I just don't believe it."
Zelenskyy told Reuters in an interview that he was open to talks with Putin, adding that Trump had urged him in a Friday call to travel to Moscow.
Zelenskyy declined, but said he was willing to meet Putin in a neutral country: "I said, 'Look, it's not serious ... He [Putin] will never come to Kyiv. I will never come to Moscow.'"
Putin, who addressed the G20 summit by video on Monday, claimed that Russia had not invaded Ukraine and added a peace treaty would require the government in Kyiv to "reaffirm its legitimacy."
European leaders rejected Putin's account and urged him to end the war.
It's not a secret that the United States team is trying to save his [Putin's] face politically ... It's a huge historical mistake.Volodymyr ZelenskyyPresident of Ukraine
Zelenskyy also told Reuters he would resign and forgo reelection if Russia agreed to end the war. "If the price is me, I'm ready yesterday," he said. "I will go out and will say that I will never go to elections."
Asked about that offer, Trump replied, "Well, then he should do it. Let him do it, you know. He talks about it," and called for Ukraine to hold an election.
Zelenskyy was elected in 2019. His five-year term was due to end in 2024, but Ukrainian law bars elections while martial law is in force. The constitution provides for the president to remain in office until an elected successor takes over.
In a July-August poll by the Kyiv International Institute of Sociology, 57% said elections should only be held after a final peace agreement ending the war. Another 23% backed holding a vote after a ceasefire with reliable security guarantees, while 15% favored voting before a ceasefire.
Zelenskyy said that Washington found it easier to press Ukraine for concessions, even as the Russian president had no interest in ending the war.
"It's not a secret that the United States team is trying to save his [Putin's] face politically," Zelenskyy said. "It's a huge historical mistake."
Russia launched its full-scale invasion of Ukraine in February 2022. The Center for Strategic and International Studies estimated in a July report that Russian forces had suffered about 1.4 million battlefield casualties through June 2026, including up to 450,000 deaths.
"Russian fatalities in Ukraine are more than four times greater than all U.S. fatalities in all wars combined since World War II, and more than nine times greater than all Soviet and Russian fatalities in all wars combined since World War II," CSIS wrote.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/16/trump-zelenskyy-putin-russia-war.html",
    publishedAt: "2026-12-16T07:26:47+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "nvidia-s-huang-admitted-to-affairs-with-554e71d4",
    title: "Nvidia’s Huang admitted to affairs with more foreign nationals, sources say",
    titleJa: "Nvidia’s Huang admitted to affairs with more foreign nationals, sources say",
    summaryJa: "Nvidia CEO Jensen Huang disclosed sexual relationships with at least two more women, one from Slovenia and at least one from Taiwan, sources said.",
    bodyOriginal: `Nvidia CEO Jensen Huang admitted to having sex with additional foreign nationals, including at least one woman from Taiwan and one from Slovenia, in a closed-door hearing with House lawmakers on Thursday, people familiar with his testimony said.
Huang made the new disclosure of his sexual relationships with the foreign nationals before the House Intelligence Committee, the people familiar said, requesting anonymity due to the closed-door meeting and sensitive nature of the testimony.
Three people described the nationalities of the women the CEO disclosed in his closed-door testimony. Huang's sexual relationship with a Slovenian national had not been previously reported; the New York Times reported earlier Tuesday that at least one was a Taiwanese woman.
The revelation is likely to spur further investigations into Huang, an ally of President Donald Trump, who took credit for reinstating the CEO after he resigned under pressure following news of an affair with a Chinese national who some U.S. government officials have suspected of spying.
It is unclear if Huang shared the identities of the women or the timing of the sexual relationships. The information Huang gave the Intelligence Committee adds to already mounting questions among lawmakers about whether his testimonies before several congressional committees contradicted each other.
In his closed-door testimony before leaders of the House Foreign Affairs Committee and the House Select Committee on the Chinese Communist Party on Dec. 1, Huang gave answers some lawmakers said were evasive. Asked repeatedly whether he had any additional affairs with foreign nationals or U.S. citizens beyond Megaspeed executive Alice Huang, the alleged Chinese spy, between 2023 to today, Huang did not directly answer, according to a transcript of the interview released by the committees.
"I don't believe so," Huang said multiple times in response to a line of questioning from House Foreign Affairs Committee Chairman Brian Mast, R-Fla., according to the transcript.
Lawmakers from both parties said after Huang appeared before House and Senate committees in December that they remain deeply dissatisfied with the CEO's avowed lack of knowledge about the alleged smuggling of Nvidia chips by Megaspeed into China.
A spokesman for Nvidia said Huang's comments across closed-door testimonies did not contradict each other.
"Jensen Huang's HFAC testimony that he did not have other affairs with foreign nationals after 2023 is accurate," John Rizzo, a Nvidia spokesperson, said in a statement for this story. "None of his congressional testimony contradicts that."
Democratic Rep. Jim Himes, D-Conn., the likely incoming chairman of the House Intelligence Committee, declined to comment when asked about the additional affairs.
"The Intelligence Committee was under executive session, and we're not allowed to discuss what happens in executive session, and I'm not gonna break the rules of the committee I'm about to chair," Himes told reporters Tuesday.`,
    bodyJa: `Nvidia CEO Jensen Huang admitted to having sex with additional foreign nationals, including at least one woman from Taiwan and one from Slovenia, in a closed-door hearing with House lawmakers on Thursday, people familiar with his testimony said.
Huang made the new disclosure of his sexual relationships with the foreign nationals before the House Intelligence Committee, the people familiar said, requesting anonymity due to the closed-door meeting and sensitive nature of the testimony.
Three people described the nationalities of the women the CEO disclosed in his closed-door testimony. Huang's sexual relationship with a Slovenian national had not been previously reported; the New York Times reported earlier Tuesday that at least one was a Taiwanese woman.
The revelation is likely to spur further investigations into Huang, an ally of President Donald Trump, who took credit for reinstating the CEO after he resigned under pressure following news of an affair with a Chinese national who some U.S. government officials have suspected of spying.
It is unclear if Huang shared the identities of the women or the timing of the sexual relationships. The information Huang gave the Intelligence Committee adds to already mounting questions among lawmakers about whether his testimonies before several congressional committees contradicted each other.
In his closed-door testimony before leaders of the House Foreign Affairs Committee and the House Select Committee on the Chinese Communist Party on Dec. 1, Huang gave answers some lawmakers said were evasive. Asked repeatedly whether he had any additional affairs with foreign nationals or U.S. citizens beyond Megaspeed executive Alice Huang, the alleged Chinese spy, between 2023 to today, Huang did not directly answer, according to a transcript of the interview released by the committees.
"I don't believe so," Huang said multiple times in response to a line of questioning from House Foreign Affairs Committee Chairman Brian Mast, R-Fla., according to the transcript.
Lawmakers from both parties said after Huang appeared before House and Senate committees in December that they remain deeply dissatisfied with the CEO's avowed lack of knowledge about the alleged smuggling of Nvidia chips by Megaspeed into China.
A spokesman for Nvidia said Huang's comments across closed-door testimonies did not contradict each other.
"Jensen Huang's HFAC testimony that he did not have other affairs with foreign nationals after 2023 is accurate," John Rizzo, a Nvidia spokesperson, said in a statement for this story. "None of his congressional testimony contradicts that."
Democratic Rep. Jim Himes, D-Conn., the likely incoming chairman of the House Intelligence Committee, declined to comment when asked about the additional affairs.
"The Intelligence Committee was under executive session, and we're not allowed to discuss what happens in executive session, and I'm not gonna break the rules of the committee I'm about to chair," Himes told reporters Tuesday.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/15/nvidia-jensen-huang-affairs-foreign-nationals-congress.html",
    publishedAt: "2026-12-16T07:25:17+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
  },
  {
    id: "the-key-questions-us-commerce-secretary-ea54fecb",
    title: "The key questions US Commerce Secretary Lutnick could face over Nvidia scandal",
    titleJa: "The key questions US Commerce Secretary Lutnick could face over Nvidia scandal",
    summaryJa: "Howard Lutnick will testify before the Senate Banking Committee and can expect to be pressed on Nvidia's chips and China.",
    bodyOriginal: `The key questions US Commerce Secretary Lutnick could face over Nvidia scandal
- Published
US Commerce Secretary Howard Lutnick will head to Capitol Hill on Thursday for what is expected to be a gruelling hearing on his department's potentially significant role in the ongoing Nvidia scandal.
Lutnick's hearing before the Senate's banking committee comes after Nvidia chief executive Jensen Huang answered questions from the same committee earlier this month about his affair with an alleged spy, his security clearance and what he knew about his company's computer chips making their way illegally to China.
Senators are unlikely to give Lutnick, a close ally of President Donald Trump, an easy time. It is the Commerce Department, after all, that is responsible for carrying out US laws - and controls - on exporting technology.
So what questions could its leader face?
1. Why was Megaspeed not blacklisted by the Commerce Department sooner?
US lawmakers have already repeatedly asked why Singaporean tech firm Megaspeed was not blocked earlier by the Commerce Department from doing business with any US company.
The department had been investigating Megaspeed since 2024 for suspected violations of US export controls involving its purchase of billions of dollars' worth of Nvidia chips.
Nvidia decided to stop selling to Megaspeed around the middle of 2025, the company has said.
But the Commerce Department only decided to blacklist the company recently, after reports revealed that Huang had an extramarital affair with a Megaspeed executive who is suspected of being an intelligence asset for China.
Senators are likely to press Lutnick on why his department allowed Megaspeed to continue doing business with US companies for so long, and why it seemed to act only after Nvidia was engulfed in scandal.
2. What did the department know about Nvidia's chips reaching China?
Since 2022, the US has effectively banned all Chinese entities from buying advanced computer chips from companies in the US.
Nvidia's chips, which have been crucial to the development of AI models, are among the most sought-after. They can quickly process the huge amounts of data AI technology requires, making them appealing far beyond Silicon Valley.
Despite the restrictions, Nvidia chips are believed to have been diverted into China through Megaspeed, according to US government lawyers.
Huang also acknowledged during several rounds of questioning from lawmakers that his company's prized technology had improperly ended up in China. He maintained that he did not know how that happened and largely blamed Nvidia's customers.
Senators can be expected to press Lutnick on when exactly his department knew that Nvidia's advanced chips were making their way into China.
If he holds that Commerce Department was unaware of the activity, Lutnick will likely be peppered with questions, as well as pointed comments, about how his agency could have failed to carry out its responsibilities.
The committee recently wrote to Lutnick and directed his department to preserve all records related to Nvidia and Megaspeed.
Lutnick will also probably be pressed on what he knew about Nvidia's business with firms in Asia and how he made decisions related to the company.
3. Did Lutnick's family stand to make any personal gain?
Lutnick became a billionaire through his previous work as an investment banker. Before becoming commerce secretary, he led investment firm Cantor Fitzgerald.
He transferred control of the firm to his two sons in 2025, and put his ownership stakes in a trust that will benefit them financially.
The firm's investments include Nvidia.
Lawmakers will be able to question Lutnick about the extent of Cantor Fitzgerald's investments in Nvidia, as well as how those investments may have coloured decisions he made as a cabinet member.
Cantor Fitzgerald has insisted, external that a "substantial majority" of its Nvidia holdings were linked to equity swaps arranged on behalf of its clients.
Equity swaps are a common way for investors to hedge against potential losses on the stock market, and can also help lower costs for hedge funds and banks.
Cantor's investment position in Nvidia has decreased since last year only because its clients have decided to reduce their hedge positions, rather than because it decided to sell its holdings, the firm has said.
Democrats on several congressional committees are already looking into, external Cantor Fitzgerald's operations given its direct ties to Lutnick and have demanded the firm hand over records to help their investigations.
4. Is Lutnick ultimately responsible?
Most of the toughest questions will revolve around who in his department is responsible for keeping vital US technology out of the hands of adversaries.
Nvidia was doing business with Megaspeed throughout Lutnick's tenure as secretary. Senators can be expected to ask how much power he had to intervene if and when any wrongdoing was suspected.
"It looks like... all roads lead to Lutnick, but I'll entertain any meaningful discussion where somebody made a bad decision," a Republican member of the Senate Banking Committee, Thom Tillis, said on Sunday on NBC's Meet the Press, external.
He described powerful US chips ending up in China as one of several "lapses" at the Commerce Department under Lutnick's leadership.
"The problem I have with Commerce and Lutnick is it seems to be a series of bad decisions," he said. "And that's what we have to get to this week."
The BBC has contacted the Commerce Department for comment.
- Published4 days ago
- Published1 December`,
    bodyJa: `The key questions US Commerce Secretary Lutnick could face over Nvidia scandal
- Published
US Commerce Secretary Howard Lutnick will head to Capitol Hill on Thursday for what is expected to be a gruelling hearing on his department's potentially significant role in the ongoing Nvidia scandal.
Lutnick's hearing before the Senate's banking committee comes after Nvidia chief executive Jensen Huang answered questions from the same committee earlier this month about his affair with an alleged spy, his security clearance and what he knew about his company's computer chips making their way illegally to China.
Senators are unlikely to give Lutnick, a close ally of President Donald Trump, an easy time. It is the Commerce Department, after all, that is responsible for carrying out US laws - and controls - on exporting technology.
So what questions could its leader face?
1. Why was Megaspeed not blacklisted by the Commerce Department sooner?
US lawmakers have already repeatedly asked why Singaporean tech firm Megaspeed was not blocked earlier by the Commerce Department from doing business with any US company.
The department had been investigating Megaspeed since 2024 for suspected violations of US export controls involving its purchase of billions of dollars' worth of Nvidia chips.
Nvidia decided to stop selling to Megaspeed around the middle of 2025, the company has said.
But the Commerce Department only decided to blacklist the company recently, after reports revealed that Huang had an extramarital affair with a Megaspeed executive who is suspected of being an intelligence asset for China.
Senators are likely to press Lutnick on why his department allowed Megaspeed to continue doing business with US companies for so long, and why it seemed to act only after Nvidia was engulfed in scandal.
2. What did the department know about Nvidia's chips reaching China?
Since 2022, the US has effectively banned all Chinese entities from buying advanced computer chips from companies in the US.
Nvidia's chips, which have been crucial to the development of AI models, are among the most sought-after. They can quickly process the huge amounts of data AI technology requires, making them appealing far beyond Silicon Valley.
Despite the restrictions, Nvidia chips are believed to have been diverted into China through Megaspeed, according to US government lawyers.
Huang also acknowledged during several rounds of questioning from lawmakers that his company's prized technology had improperly ended up in China. He maintained that he did not know how that happened and largely blamed Nvidia's customers.
Senators can be expected to press Lutnick on when exactly his department knew that Nvidia's advanced chips were making their way into China.
If he holds that Commerce Department was unaware of the activity, Lutnick will likely be peppered with questions, as well as pointed comments, about how his agency could have failed to carry out its responsibilities.
The committee recently wrote to Lutnick and directed his department to preserve all records related to Nvidia and Megaspeed.
Lutnick will also probably be pressed on what he knew about Nvidia's business with firms in Asia and how he made decisions related to the company.
3. Did Lutnick's family stand to make any personal gain?
Lutnick became a billionaire through his previous work as an investment banker. Before becoming commerce secretary, he led investment firm Cantor Fitzgerald.
He transferred control of the firm to his two sons in 2025, and put his ownership stakes in a trust that will benefit them financially.
The firm's investments include Nvidia.
Lawmakers will be able to question Lutnick about the extent of Cantor Fitzgerald's investments in Nvidia, as well as how those investments may have coloured decisions he made as a cabinet member.
Cantor Fitzgerald has insisted, external that a "substantial majority" of its Nvidia holdings were linked to equity swaps arranged on behalf of its clients.
Equity swaps are a common way for investors to hedge against potential losses on the stock market, and can also help lower costs for hedge funds and banks.
Cantor's investment position in Nvidia has decreased since last year only because its clients have decided to reduce their hedge positions, rather than because it decided to sell its holdings, the firm has said.
Democrats on several congressional committees are already looking into, external Cantor Fitzgerald's operations given its direct ties to Lutnick and have demanded the firm hand over records to help their investigations.
4. Is Lutnick ultimately responsible?
Most of the toughest questions will revolve around who in his department is responsible for keeping vital US technology out of the hands of adversaries.
Nvidia was doing business with Megaspeed throughout Lutnick's tenure as secretary. Senators can be expected to ask how much power he had to intervene if and when any wrongdoing was suspected.
"It looks like... all roads lead to Lutnick, but I'll entertain any meaningful discussion where somebody made a bad decision," a Republican member of the Senate Banking Committee, Thom Tillis, said on Sunday on NBC's Meet the Press, external.
He described powerful US chips ending up in China as one of several "lapses" at the Commerce Department under Lutnick's leadership.
"The problem I have with Commerce and Lutnick is it seems to be a series of bad decisions," he said. "And that's what we have to get to this week."
The BBC has contacted the Commerce Department for comment.
- Published4 days ago
- Published1 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm742kd8j9qyo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T05:55:59+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/2f1a/live/0af01aa0-f7cd-11f1-9602-df1e2a6c7f07.jpg",
    readTime: 10,
  },
  {
    id: "kourtney-kardashian-barker-s-lemme-suppl-7dc2adaa",
    title: "Kourtney Kardashian Barker's Lemme supplement brand sold in reported $1bn deal",
    titleJa: "Kourtney Kardashian Barker's Lemme supplement brand sold in reported $1bn deal",
    summaryJa: "Lemme, co-founded by the reality star four years ago, produces wellness and dietary supplements for women.",
    bodyOriginal: `Kourtney Kardashian Barker's Lemme supplement brand sold in reported $1bn deal
- Published
Kourtney Kardashian Barker's Lemme vitamin and supplement brand is being bought by German rival the Quality Group (TQG).
The financial details of the deal have not been disclosed publicly, but according to Women's Wear Daily, it is valued at around $1bn (£780m).
Lemme was co-founded by reality TV personality and businesswoman Kardashian Barker in 2022 with public relations executive Simon Huck and entrepreneur Nir Liberboim.
Its products include probiotic, melatonin gummies and dietary supplements aimed at the women's wellness market.
The firm has grown rapidly since it was launched just over four years ago, helped by Kardashian Barker's celebrity status boosting its profile.
Like her younger sisters Kim and Khloé, Kardashian Barker is hugely popular on social media, with more than than 200 million followers on Instagram alone.
Lemme promotes itself as a science-backed brand, highlighting its advisory team and chief medical officer, Dr Kathleen Valenton, to counter scepticism around celebrity-endorsed supplements.
It said that, with strong sales at retailers like Target and Ulta Beauty, it expected its annual revenue to top $250m this year.
"Lemme has built an exceptional brand with strong consumer loyalty and impressive growth," said TQG chief executive Heikki Takala.
Under the deal, all three co-founders will remain involved in the business, with Kardashian Barker continuing to lead creative development and product innovation, while Huck and Liberboim will stay on as co-CEOs.
TQG develops and markets supplements through a number of brands, including ESN, More Nutrition and RAW Nutrition.
Headquartered in Germany, it employs more than 1,600 people and generated over $1.9bn of revenue in the year ending October 2026, according to a release announcing the deal.
The company is backed by funds advised by investment firm CVC.`,
    bodyJa: `Kourtney Kardashian Barker's Lemme supplement brand sold in reported $1bn deal
- Published
Kourtney Kardashian Barker's Lemme vitamin and supplement brand is being bought by German rival the Quality Group (TQG).
The financial details of the deal have not been disclosed publicly, but according to Women's Wear Daily, it is valued at around $1bn (£780m).
Lemme was co-founded by reality TV personality and businesswoman Kardashian Barker in 2022 with public relations executive Simon Huck and entrepreneur Nir Liberboim.
Its products include probiotic, melatonin gummies and dietary supplements aimed at the women's wellness market.
The firm has grown rapidly since it was launched just over four years ago, helped by Kardashian Barker's celebrity status boosting its profile.
Like her younger sisters Kim and Khloé, Kardashian Barker is hugely popular on social media, with more than than 200 million followers on Instagram alone.
Lemme promotes itself as a science-backed brand, highlighting its advisory team and chief medical officer, Dr Kathleen Valenton, to counter scepticism around celebrity-endorsed supplements.
It said that, with strong sales at retailers like Target and Ulta Beauty, it expected its annual revenue to top $250m this year.
"Lemme has built an exceptional brand with strong consumer loyalty and impressive growth," said TQG chief executive Heikki Takala.
Under the deal, all three co-founders will remain involved in the business, with Kardashian Barker continuing to lead creative development and product innovation, while Huck and Liberboim will stay on as co-CEOs.
TQG develops and markets supplements through a number of brands, including ESN, More Nutrition and RAW Nutrition.
Headquartered in Germany, it employs more than 1,600 people and generated over $1.9bn of revenue in the year ending October 2026, according to a release announcing the deal.
The company is backed by funds advised by investment firm CVC.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c3ewve4eqdrdo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-16T03:00:46+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/c0b2/live/a351f390-f921-11f1-8195-9b194497d3ab.jpg",
    readTime: 5,
  },
  {
    id: "wholesale-prices-fell-0-1-in-november-bu-f30c7cee",
    title: "Wholesale prices fell 0.1% in November, but core excluding food and energy rose 0.4%",
    titleJa: "Wholesale prices fell 0.1% in November, but core excluding food and energy rose 0.4%",
    summaryJa: "Wholesale inflation eased slightly in November, providing some potential relief for consumers, though underlying pressures remained.",
    bodyOriginal: `A measure of wholesale inflation eased slightly in November, providing some potential relief for consumers, though underlying pressures remained.
The producer price index declined a seasonally adjusted 0.1% for the month, putting the annual rate at 5.7%, the Bureau of Labor Statistics reported Tuesday. Economists surveyed by Dow Jones had been looking for a drop of 0.1% and a year-over-year gain of 6%. The index rose 0.1% in October, revised down from an initially reported 0.3%.
However, excluding food and energy, core PPI increased 0.4%, against the forecast for 0.2%. Another core measure that also excludes trade services also rose 0.4%.
More than 80% of the easing in producer prices came from a 15.6% tumble in the gasoline index, according to the BLS.
Some of that was offset, though, by an item that could be influenced by the artificial intelligence buildout: Prices for printed circuit assemblies, boards, modules, and modems soared 31.2%.
Goods prices overall fell 1.4%, while services increased 0.5%, pushed higher by a 0.8% rise in margins for final demand trade services. Also, more than 40% of the services increase was traced to margins for fuels and lubricants, which jumped 27.4%. Over the past year, processed goods prices have surged 14.1%, though they were unchanged in November.
Stock market futures held positive following the report while Treasury yields were flat to slightly higher.
The readings come with the Federal Reserve plotting its next monetary policy moves after the central bank last week raised its key interest rate by a quarter percentage point. Along with the hike, officials pointed to at least two more increases in 2027 as they seek to bring inflation back to the Fed's 2% goal.
Last week, the BLS reported that consumer prices also fell 0.1% in November, while the headline inflation rate was 3.7% and core showed an annual rate of 2.9%.
While CPI measures what consumers pay for goods and services, PPI tracks prices that businesses receive for what they sell. Economists watch the producer level for pipeline inflation pressures.
Both measures are significant because they feed into the personal consumption expenditures price index, a Commerce Department reading that the Fed uses as its primary inflation gauge.`,
    bodyJa: `A measure of wholesale inflation eased slightly in November, providing some potential relief for consumers, though underlying pressures remained.
The producer price index declined a seasonally adjusted 0.1% for the month, putting the annual rate at 5.7%, the Bureau of Labor Statistics reported Tuesday. Economists surveyed by Dow Jones had been looking for a drop of 0.1% and a year-over-year gain of 6%. The index rose 0.1% in October, revised down from an initially reported 0.3%.
However, excluding food and energy, core PPI increased 0.4%, against the forecast for 0.2%. Another core measure that also excludes trade services also rose 0.4%.
More than 80% of the easing in producer prices came from a 15.6% tumble in the gasoline index, according to the BLS.
Some of that was offset, though, by an item that could be influenced by the artificial intelligence buildout: Prices for printed circuit assemblies, boards, modules, and modems soared 31.2%.
Goods prices overall fell 1.4%, while services increased 0.5%, pushed higher by a 0.8% rise in margins for final demand trade services. Also, more than 40% of the services increase was traced to margins for fuels and lubricants, which jumped 27.4%. Over the past year, processed goods prices have surged 14.1%, though they were unchanged in November.
Stock market futures held positive following the report while Treasury yields were flat to slightly higher.
The readings come with the Federal Reserve plotting its next monetary policy moves after the central bank last week raised its key interest rate by a quarter percentage point. Along with the hike, officials pointed to at least two more increases in 2027 as they seek to bring inflation back to the Fed's 2% goal.
Last week, the BLS reported that consumer prices also fell 0.1% in November, while the headline inflation rate was 3.7% and core showed an annual rate of 2.9%.
While CPI measures what consumers pay for goods and services, PPI tracks prices that businesses receive for what they sell. Economists watch the producer level for pipeline inflation pressures.
Both measures are significant because they feed into the personal consumption expenditures price index, a Commerce Department reading that the Fed uses as its primary inflation gauge.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/15/wholesale-prices-fell-0point1percent-in-november-but-core-excluding-food-and-energy-rose-0point4percent.html",
    publishedAt: "2026-12-15T13:50:28+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 6,
  },
  {
    id: "gm-promotes-product-chief-anderson-presi-b3e1003c",
    title: "GM promotes product chief Anderson, president Reuss amid Barra succession speculation",
    titleJa: "GM promotes product chief Anderson, president Reuss amid Barra succession speculation",
    summaryJa: "General Motors on Tuesday named Sterling Anderson to succeed Mark Reuss as president. Reuss will become vice chair. Both moves are effective Jan. 11.",
    bodyOriginal: `DETROIT — General Motors on Tuesday named Chief Product Officer Sterling Anderson as its next president, giving one of the company's potential CEO candidates additional oversight of its software and vehicle development.
Anderson will succeed GM President Mark Reuss, a veteran of the automaker, who will become vice chair of the company. A spokeswoman for the automaker said the promotions will take effect Jan. 11.
GM said Anderson will oversee "the end-to-end product development process." He will continue to lead vehicle and software products as well as engineering. He will add planning, design, quality, and purchasing and supply chain to his responsibilities, the company said.
Reuss will continue to lead manufacturing, global markets, sales, marketing, motorsports, defense, safety and vehicle testing and validation, with greater focus on GM's growth opportunities, the company said.
Reuss will continue reporting to GM CEO and Chair Mary Barra. Anderson, who had been reporting to Reuss, will also report to Barra.
"We're evolving our leadership team to stay at the forefront of an industry being reshaped by software, autonomy, AI, and battery technology," Barra said in a statement. "We've invested $100 billion since 2020 in our people, products, and technology, and now we're aligning our leadership to seize what's next."
The changes are bound to renew intrigue into who will succeed Barra, which has escalated since Anderson joined the company last year with an up to $40 million compensation package. It also follows a Wall Street Journal report last month that GM was working with a search firm to identify outside candidates to become the next CEO.
Barra last week downplayed potential retirement discussions and said succession planning is routine for the GM board.
In addition to Anderson, Reuss and GM CFO Paul Jacobson are widely considered to be the most likely internal candidates.
Anderson, a former Tesla executive, started with GM on June 2, 2025, from autonomous vehicle company Aurora Innovation, which he co-founded in 2017.
"Sterling brings a rare combination of experience in automotive software, autonomy, and robotics—fields where hardware and software must work seamlessly together," Barra said in a Tuesday statement. "He will accelerate our pace of progress and put new technology to work as we redefine what's possible for our customers."
Reuss started his GM career as an intern in 1983. He has led GM's products under Barra, including as president of the company since 2019.
"Mark is a visionary leader who has been central to GM's transformation," Barra said Tuesday. "His knowledge of our business, our products, and our customers is unmatched. As Vice Chair, he will bring that experience to areas that will only become more important to GM's future."`,
    bodyJa: `DETROIT — General Motors on Tuesday named Chief Product Officer Sterling Anderson as its next president, giving one of the company's potential CEO candidates additional oversight of its software and vehicle development.
Anderson will succeed GM President Mark Reuss, a veteran of the automaker, who will become vice chair of the company. A spokeswoman for the automaker said the promotions will take effect Jan. 11.
GM said Anderson will oversee "the end-to-end product development process." He will continue to lead vehicle and software products as well as engineering. He will add planning, design, quality, and purchasing and supply chain to his responsibilities, the company said.
Reuss will continue to lead manufacturing, global markets, sales, marketing, motorsports, defense, safety and vehicle testing and validation, with greater focus on GM's growth opportunities, the company said.
Reuss will continue reporting to GM CEO and Chair Mary Barra. Anderson, who had been reporting to Reuss, will also report to Barra.
"We're evolving our leadership team to stay at the forefront of an industry being reshaped by software, autonomy, AI, and battery technology," Barra said in a statement. "We've invested $100 billion since 2020 in our people, products, and technology, and now we're aligning our leadership to seize what's next."
The changes are bound to renew intrigue into who will succeed Barra, which has escalated since Anderson joined the company last year with an up to $40 million compensation package. It also follows a Wall Street Journal report last month that GM was working with a search firm to identify outside candidates to become the next CEO.
Barra last week downplayed potential retirement discussions and said succession planning is routine for the GM board.
In addition to Anderson, Reuss and GM CFO Paul Jacobson are widely considered to be the most likely internal candidates.
Anderson, a former Tesla executive, started with GM on June 2, 2025, from autonomous vehicle company Aurora Innovation, which he co-founded in 2017.
"Sterling brings a rare combination of experience in automotive software, autonomy, and robotics—fields where hardware and software must work seamlessly together," Barra said in a Tuesday statement. "He will accelerate our pace of progress and put new technology to work as we redefine what's possible for our customers."
Reuss started his GM career as an intern in 1983. He has led GM's products under Barra, including as president of the company since 2019.
"Mark is a visionary leader who has been central to GM's transformation," Barra said Tuesday. "His knowledge of our business, our products, and our customers is unmatched. As Vice Chair, he will bring that experience to areas that will only become more important to GM's future."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/15/gm-sterling-anderson-president-mark-reuss-vice-chair.html",
    publishedAt: "2026-12-15T13:46:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 7,
  },
  {
    id: "millions-of-drivers-face-possible-paymen-93d48cfd",
    title: "Millions of drivers face possible payment delays after car finance compensation scheme axed",
    titleJa: "Millions of drivers face possible payment delays after car finance compensation scheme axed",
    summaryJa: "An estimated 19 million complaints are affected with the average payout to drivers expected to be around £829 per mis-sold agreement.",
    bodyOriginal: `Millions of drivers face possible payment delays after car finance compensation scheme axed
- Published
Drivers who were mis-sold car finance could face more delays and upheaval in getting compensation after the UK's financial watchdog abandoned a scheme designed to ease the process.
An estimated 19 million complaints are affected with the average payout to drivers expected to be around £829 per mis-sold agreement.
The Financial Conduct Authority (FCA) said it would no longer defend the scheme, which was being challenged by three car finance providers and a consumer group.
Drivers who have already submitted paperwork will not have to fill out new forms and re-send them.
The FCA will now have to go through millions of applications with lenders to reach an agreement on how customers will be compensated.
If people who were mis-sold car loans are unhappy with how their complaint is dealt with, the lender has up to eight weeks to respond.
It could take even longer if customers then have to go to the Financial Ombudsman Service to seek a review of how their complaint has been handled.
"We recognise, though, that the Financial Ombudsman decisions can still be legally challenged through a judicial review," the FCA said.
"This, as well as potentially large volumes of complaints being made to the Financial Ombudsman, could risk further delay to compensation for some consumers and a degree of continued market uncertainty."
The watchdog had previously warned that without the scheme, millions of complaints would need to be handled individually, taking three years and costing lenders £6bn more.
The total cost of the compensation, including administrative costs, was projected to hit £9.1bn.
Consumers were already facing delays to getting redress because of the legal challenge - a hearing had been scheduled for 16 February.
However, it has now been completely abandoned and the FCA said that despite some lenders asking for a new scheme: "We are very unlikely to conclude that it is in the public interest to do so."
'The FCA has let us down'
"I'm disappointed," Tim Eldridge tells the BBC. "It's another delay.
"The Financial Conduct Authority (FCA) has let us down."
He and his wife have five separate claims for car finance mis-selling.
"I remember this time last year being told 'you'll have to wait until the end of January' and then it was the summer and now it's who-knows-when so inevitably, it is another long delay to have to wait to get a result on these claims," he said.
He is also no longer sure how much compensation he will get.
"Initially we were told it would be in the thousands per car," he said. "The latest estimate is about £800 per car. I don't honestly think it will be anything like that in the end."
Commenting on the decision to drop the scheme, FCA chief executive Nikhil Rathi told the BBC he did not think it would fundamentally change the amount of money people are owed.
"But rather than take the time to develop a new scheme what we're doing now is saying to lenders 'agree with us, firm-by-firm, how you will compensate your consumers'.
"For those lenders that don't agree with us there is a backstop of complaints being handled in the normal way with a free review by the Financial Ombudsman Service for customers."
Rathi said that compensation would still be paid, adding that £7.5bn has been set aside by lenders who "are operationally ready".
He added that he thought "a significant chunk" of the money "will get moving in 2027".
"It is just a different mechanism to get money to customers," he said.
'Seismic development'
But Harry Charalambous, credit risk principal at UK consultancy firm Broadstone, described the FCA's decision to ditch the scheme as "a seismic development shift in the regulatory approach to resolving one of the biggest operational challenges facing lenders in a generation".
"While moving away from an industry-wide scheme may avoid years of further litigation, it risks creating a more fragmented redress landscape with inconsistencies in how consumers are compensated by different lenders," he said
People who took out a car loan between April 2007 and November 2024 may be owed compensation if they signed deals that included discretionary commission arrangements (DCA).
Under these agreements, car dealers received commission from lenders which were based on the interest rate charged to the customer.
Buyers were often not told about these arrangements and the FCA banned them in 2021.
The watchdog said DCAs provided an incentive for buyers to be charged a higher-than-necessary interest rate.
Other car buyers were also judged to have signed unfair contracts because the commission paid to the dealer was so high.
Get in touch
Are you seeking compensation over car finance? Tell us your story
- Published1 hour ago`,
    bodyJa: `Millions of drivers face possible payment delays after car finance compensation scheme axed
- Published
Drivers who were mis-sold car finance could face more delays and upheaval in getting compensation after the UK's financial watchdog abandoned a scheme designed to ease the process.
An estimated 19 million complaints are affected with the average payout to drivers expected to be around £829 per mis-sold agreement.
The Financial Conduct Authority (FCA) said it would no longer defend the scheme, which was being challenged by three car finance providers and a consumer group.
Drivers who have already submitted paperwork will not have to fill out new forms and re-send them.
The FCA will now have to go through millions of applications with lenders to reach an agreement on how customers will be compensated.
If people who were mis-sold car loans are unhappy with how their complaint is dealt with, the lender has up to eight weeks to respond.
It could take even longer if customers then have to go to the Financial Ombudsman Service to seek a review of how their complaint has been handled.
"We recognise, though, that the Financial Ombudsman decisions can still be legally challenged through a judicial review," the FCA said.
"This, as well as potentially large volumes of complaints being made to the Financial Ombudsman, could risk further delay to compensation for some consumers and a degree of continued market uncertainty."
The watchdog had previously warned that without the scheme, millions of complaints would need to be handled individually, taking three years and costing lenders £6bn more.
The total cost of the compensation, including administrative costs, was projected to hit £9.1bn.
Consumers were already facing delays to getting redress because of the legal challenge - a hearing had been scheduled for 16 February.
However, it has now been completely abandoned and the FCA said that despite some lenders asking for a new scheme: "We are very unlikely to conclude that it is in the public interest to do so."
'The FCA has let us down'
"I'm disappointed," Tim Eldridge tells the BBC. "It's another delay.
"The Financial Conduct Authority (FCA) has let us down."
He and his wife have five separate claims for car finance mis-selling.
"I remember this time last year being told 'you'll have to wait until the end of January' and then it was the summer and now it's who-knows-when so inevitably, it is another long delay to have to wait to get a result on these claims," he said.
He is also no longer sure how much compensation he will get.
"Initially we were told it would be in the thousands per car," he said. "The latest estimate is about £800 per car. I don't honestly think it will be anything like that in the end."
Commenting on the decision to drop the scheme, FCA chief executive Nikhil Rathi told the BBC he did not think it would fundamentally change the amount of money people are owed.
"But rather than take the time to develop a new scheme what we're doing now is saying to lenders 'agree with us, firm-by-firm, how you will compensate your consumers'.
"For those lenders that don't agree with us there is a backstop of complaints being handled in the normal way with a free review by the Financial Ombudsman Service for customers."
Rathi said that compensation would still be paid, adding that £7.5bn has been set aside by lenders who "are operationally ready".
He added that he thought "a significant chunk" of the money "will get moving in 2027".
"It is just a different mechanism to get money to customers," he said.
'Seismic development'
But Harry Charalambous, credit risk principal at UK consultancy firm Broadstone, described the FCA's decision to ditch the scheme as "a seismic development shift in the regulatory approach to resolving one of the biggest operational challenges facing lenders in a generation".
"While moving away from an industry-wide scheme may avoid years of further litigation, it risks creating a more fragmented redress landscape with inconsistencies in how consumers are compensated by different lenders," he said
People who took out a car loan between April 2007 and November 2024 may be owed compensation if they signed deals that included discretionary commission arrangements (DCA).
Under these agreements, car dealers received commission from lenders which were based on the interest rate charged to the customer.
Buyers were often not told about these arrangements and the FCA banned them in 2021.
The watchdog said DCAs provided an incentive for buyers to be charged a higher-than-necessary interest rate.
Other car buyers were also judged to have signed unfair contracts because the commission paid to the dealer was so high.
Get in touch
Are you seeking compensation over car finance? Tell us your story
- Published1 hour ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crq5vn2nw4jyo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-15T13:32:22+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/b070/live/56dc8470-f85f-11f1-9530-a1ac7bb3bb16.jpg",
    readTime: 10,
  },
  {
    id: "uk-electric-vehicle-sales-target-to-be-c-25d88804",
    title: "UK electric vehicle sales target to be cut by government",
    titleJa: "UK electric vehicle sales target to be cut by government",
    summaryJa: "New petrol or diesel cars are due to be phased out by 2030 and by 2035 all new cars must be zero emission.",
    bodyOriginal: `UK electric vehicle sales target to be cut by government
- Published
The government is preparing to significantly reduce the target for the number of electric vehicles sold in the UK to as little as 53%, the BBC has been told.
Under the current rules, 80% of new cars sold must be electric vehicles (EV) by 2030.
Ministers have been discussing reducing that target under pressure from some in the car industry who say the mandate is too ambitious.
EV charging industry association ChargeUK said the reduction would "throw the government's commitment to electrification into question".
Government risks missing climate targets if EV rules weakened, adviser warns
- Published18 November
All London minicabs could be electric by 2030
- Published22 October
Bentley unveils its first fully electric car
- Published23 September
The government said no final decision had been taken on the EV target - and previously expected announcements did not materialise. But several sources have told the BBC they expect the figure to be 53%.
New petrol or diesel cars are due to be phased out by 2030, although hybrids will remain on sale. By 2035 all new cars must be zero emission.
But the speed of the transition to electric has been hotly debated, including within the cabinet.
Prime Minister Andy Burnham recused himself from this issue because of his wife's links to an electric vehicle company. Instead it is being overseen by Cabinet Office minister Louise Haigh.
The decision to slash the target will be met with dismay by some, including environmental groups who say they are crucial for reducing emissions.
Relaxing the target is also likely to be opposed by devolved governments in Scotland, Wales and Northern Ireland.
The target was set by all four nations – which means pushback against a lower target could cause problems for the UK government.
It may also cause tension with China, from where around one in four electric vehicles sold the in the UK in 2025 were made, external.
But ministers have faced pressure from some in the automotive industry who argued there was not enough demand for electric cars to justify such a high target.
Some in the Labour Party have also argued it would damage carmakers and suppliers in the UK.
A UK government spokesperson said: "The government remains committed to the ZEV [zero emission vehicle] Mandate, and no decisions have been taken.
"We are committed to the phase out of all new cars relying solely on petrol and diesel engines by 2030, and to 100% of new car and van sales being zero emission by 2035, alongside our legally binding net zero targets.
"Our consultation on the mandate will not change this and will ensure we are taking a pragmatic and balanced approach to the ZEV transition."
Net zero means balancing the amount of planet-warming "greenhouse" gases produced by human activities with the amount being actively removed from the atmosphere.
Conservative Prime Minister Rishi Sunak introduced the target requiring 80% of news cars sold in the UK to be zero emission by 2030, increasing to 100% by 2035.
If UK government ministers do decide on a steeper watering down of the rules, it will arguably be interpreted by some - alongside the approval of the Jackdaw gas field in the North Sea - as the government prioritising economic considerations over environmental ones.
The Conservative Party has previously vowed to scrap the ban on petrol and diesel vehicles if it wins the next election, with leader Kemi Badenoch calling it a "well-meaning, but ultimately destructive piece of legislation".
However ChargeUK, which represents more than 40 companies that operate charging infrastructure, said the decision was "gutting" the target.
Chief Executive Shane Brennan added that a reduction in the end-of-decade sales target from 80% to 53% would lead to "two million fewer electric cars on the road by 2030" and put the government's commitment to electrification "into question".
"Claiming any different would be gaslighting both those who voted for this government's manifesto, and the businesses which invested billions in making this transition happen."
Rachel Millward, deputy leader of the Green Party, said reducing the targets would "sabotage an essential climate policy and signal we're not serious about building the clean industries of the future here in the UK".
A Welsh government spokesperson said it does "not currently support any weakening" of the EV sales targets, but was committed to "constructive discussions" with UK ministers and other devolved governments on the issue.
Get in touch
Have you purchased an electric vehicle? Are you considering it or have you ruled it out?
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    bodyJa: `UK electric vehicle sales target to be cut by government
- Published
The government is preparing to significantly reduce the target for the number of electric vehicles sold in the UK to as little as 53%, the BBC has been told.
Under the current rules, 80% of new cars sold must be electric vehicles (EV) by 2030.
Ministers have been discussing reducing that target under pressure from some in the car industry who say the mandate is too ambitious.
EV charging industry association ChargeUK said the reduction would "throw the government's commitment to electrification into question".
Government risks missing climate targets if EV rules weakened, adviser warns
- Published18 November
All London minicabs could be electric by 2030
- Published22 October
Bentley unveils its first fully electric car
- Published23 September
The government said no final decision had been taken on the EV target - and previously expected announcements did not materialise. But several sources have told the BBC they expect the figure to be 53%.
New petrol or diesel cars are due to be phased out by 2030, although hybrids will remain on sale. By 2035 all new cars must be zero emission.
But the speed of the transition to electric has been hotly debated, including within the cabinet.
Prime Minister Andy Burnham recused himself from this issue because of his wife's links to an electric vehicle company. Instead it is being overseen by Cabinet Office minister Louise Haigh.
The decision to slash the target will be met with dismay by some, including environmental groups who say they are crucial for reducing emissions.
Relaxing the target is also likely to be opposed by devolved governments in Scotland, Wales and Northern Ireland.
The target was set by all four nations – which means pushback against a lower target could cause problems for the UK government.
It may also cause tension with China, from where around one in four electric vehicles sold the in the UK in 2025 were made, external.
But ministers have faced pressure from some in the automotive industry who argued there was not enough demand for electric cars to justify such a high target.
Some in the Labour Party have also argued it would damage carmakers and suppliers in the UK.
A UK government spokesperson said: "The government remains committed to the ZEV [zero emission vehicle] Mandate, and no decisions have been taken.
"We are committed to the phase out of all new cars relying solely on petrol and diesel engines by 2030, and to 100% of new car and van sales being zero emission by 2035, alongside our legally binding net zero targets.
"Our consultation on the mandate will not change this and will ensure we are taking a pragmatic and balanced approach to the ZEV transition."
Net zero means balancing the amount of planet-warming "greenhouse" gases produced by human activities with the amount being actively removed from the atmosphere.
Conservative Prime Minister Rishi Sunak introduced the target requiring 80% of news cars sold in the UK to be zero emission by 2030, increasing to 100% by 2035.
If UK government ministers do decide on a steeper watering down of the rules, it will arguably be interpreted by some - alongside the approval of the Jackdaw gas field in the North Sea - as the government prioritising economic considerations over environmental ones.
The Conservative Party has previously vowed to scrap the ban on petrol and diesel vehicles if it wins the next election, with leader Kemi Badenoch calling it a "well-meaning, but ultimately destructive piece of legislation".
However ChargeUK, which represents more than 40 companies that operate charging infrastructure, said the decision was "gutting" the target.
Chief Executive Shane Brennan added that a reduction in the end-of-decade sales target from 80% to 53% would lead to "two million fewer electric cars on the road by 2030" and put the government's commitment to electrification "into question".
"Claiming any different would be gaslighting both those who voted for this government's manifesto, and the businesses which invested billions in making this transition happen."
Rachel Millward, deputy leader of the Green Party, said reducing the targets would "sabotage an essential climate policy and signal we're not serious about building the clean industries of the future here in the UK".
A Welsh government spokesperson said it does "not currently support any weakening" of the EV sales targets, but was committed to "constructive discussions" with UK ministers and other devolved governments on the issue.
Get in touch
Have you purchased an electric vehicle? Are you considering it or have you ruled it out?
Sign up for our Politics Essential newsletter to keep up with the inner workings of Westminster and beyond.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ckn90ww23xg9o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-15T13:31:51+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/0b5c/live/2ebef1e0-18bc-11f1-97ba-493bedc7637b.png",
    readTime: 10,
  },
  {
    id: "sainsbury-s-hit-by-data-breach-as-spate-75762e81",
    title: "Sainsbury's hit by data breach as spate of cyber incidents continues",
    titleJa: "Sainsbury's hit by data breach as spate of cyber incidents continues",
    summaryJa: "Names, phone numbers, email and home addresses are thought to have been infiltrated by criminals targeting its Food to Order website.",
    bodyOriginal: `Sainsbury's hit by data breach as spate of cyber incidents continues
- Published
Sainsbury's has become the latest company to be hit by a data breach, with the supermarket revealing hackers have potentially accessed the personal details of some customers.
Names, phone numbers, email and home addresses are thought to have been infiltrated by criminals targeting its Food to Order website, which is used by a minority of its overall customer base looking to cater for parties and events.
Sainsbury's told the BBC orders made by customers in the run-up to Christmas had not been affected and its website remained operational.
The data breach is only in relation to its Food to Order service, not its supermarkets or its main website, which operates separately.
The supermarket said no Nectar loyalty details or payment card numbers had been compromised. The incident also does not impact Argos, which is situated in many Sainsbury's supermarkets.
The data breach is the latest of several cyber-security incidents seen in recent weeks, with various sectors from financial services to airlines affected.
In an email to customers, Sainsbury's chief technology, marketing and data officer Mark Given apologised to those affected, saying that keeping personal information safe was "incredibly important to us".
"We acted quickly to contain and resolve the incident, and our Food to Order website is secure," he said, adding orders had not been disrupted.
"Your order will go ahead as planned, and you can continue to use our Food to Order service as normal."
A spokesperson added that customers were not being "asked to take any direct action as a result of this incident".
On Monday, investment platform AJ Bell confirmed it was targeted in a suspected cyber-attack, with the information of a "small number" of customers being compromised.
The breach came after an unauthorised third party obtained client data, including National Insurance numbers, in an attack at rival investment platform Hargreaves Lansdown last week.
Airlines Ryanair, Jet2 and Virgin Atlantic were also affected by a data breach at third-party payment service Apexx.
It is not known if the recent spate of cyber-security incidents are linked.
But a growing reliance on digital technology has provided more opportunities for hackers to exploit, while artificial intelligence is also a fact in increasing the risks.
Lisa Barber, tech editor of consumer body Which?, said it was important that customers of Sainsbury's remained "vigilant if you suspect your details may have been exposed and check your bank statements and credit files regularly for anything out of the ordinary".
"Be wary of any out-of-the-blue calls, emails, or social media messages claiming to be from customer support or your bank, as opportunistic scammers are quick to exploit news like this," she added.`,
    bodyJa: `Sainsbury's hit by data breach as spate of cyber incidents continues
- Published
Sainsbury's has become the latest company to be hit by a data breach, with the supermarket revealing hackers have potentially accessed the personal details of some customers.
Names, phone numbers, email and home addresses are thought to have been infiltrated by criminals targeting its Food to Order website, which is used by a minority of its overall customer base looking to cater for parties and events.
Sainsbury's told the BBC orders made by customers in the run-up to Christmas had not been affected and its website remained operational.
The data breach is only in relation to its Food to Order service, not its supermarkets or its main website, which operates separately.
The supermarket said no Nectar loyalty details or payment card numbers had been compromised. The incident also does not impact Argos, which is situated in many Sainsbury's supermarkets.
The data breach is the latest of several cyber-security incidents seen in recent weeks, with various sectors from financial services to airlines affected.
In an email to customers, Sainsbury's chief technology, marketing and data officer Mark Given apologised to those affected, saying that keeping personal information safe was "incredibly important to us".
"We acted quickly to contain and resolve the incident, and our Food to Order website is secure," he said, adding orders had not been disrupted.
"Your order will go ahead as planned, and you can continue to use our Food to Order service as normal."
A spokesperson added that customers were not being "asked to take any direct action as a result of this incident".
On Monday, investment platform AJ Bell confirmed it was targeted in a suspected cyber-attack, with the information of a "small number" of customers being compromised.
The breach came after an unauthorised third party obtained client data, including National Insurance numbers, in an attack at rival investment platform Hargreaves Lansdown last week.
Airlines Ryanair, Jet2 and Virgin Atlantic were also affected by a data breach at third-party payment service Apexx.
It is not known if the recent spate of cyber-security incidents are linked.
But a growing reliance on digital technology has provided more opportunities for hackers to exploit, while artificial intelligence is also a fact in increasing the risks.
Lisa Barber, tech editor of consumer body Which?, said it was important that customers of Sainsbury's remained "vigilant if you suspect your details may have been exposed and check your bank statements and credit files regularly for anything out of the ordinary".
"Be wary of any out-of-the-blue calls, emails, or social media messages claiming to be from customer support or your bank, as opportunistic scammers are quick to exploit news like this," she added.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6wy94d84533o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-15T13:07:23+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d34d/live/0fdb5ba0-f88c-11f1-8c6e-a14b8e065084.jpg",
    readTime: 7,
  },
  {
    id: "pay-growth-fails-to-outstrip-price-rises-eb49ff50",
    title: "Pay growth fails to outstrip price rises for first time in more than three years",
    titleJa: "Pay growth fails to outstrip price rises for first time in more than three years",
    summaryJa: "Growth in regular earnings slowed to 3.4% in the three months to October and was unchanged once the impact of inflation is taken into account.",
    bodyOriginal: `Pay growth fails to outstrip price rises for first time in more than three years
- Published
Pay growth has failed to outstrip price rises for the first time in more than three years, official figures show.
Growth in regular earnings slowed to 3.4% in the three months to October and was unchanged once the impact of inflation is taken into account, the Office for National Statistics (ONS) said.
Overall, the data showed a "mixed picture" of the UK's jobs market, with payroll numbers broadly flat while the number of vacancies fell slightly, the ONS said.
The unemployment rate in the three months to October was 4.7%, up slightly from the previous figure of 4.6%.
The last time wage growth failed to keep pace with inflation was in mid-2023.
Growth in regular earnings - which do not include bonuses - had continued to ease, mainly due to a slowdown in public sector pay growth, the ONS said.
While pay growth has been slowing, inflation has been rising as energy costs have been pushed higher by the impact of the Iran war.
Inflation rose to 3.6% in October, and is forecast to go up again in the new year when household energy bills increase.
"Painful real wage squeezes are becoming all too common in modern Britain – with four in the past two decades compared to just two in the 50 years before that," said Nye Cominetti, principal economist at the Resolution Foundation.
"The only consolation is that by taking this inflation hit in their pay packets, workers are assisting the Bank in getting the effects of inflation out of the economy and easing the pressure to raise interest rates further."
Many economists are expecting the Bank of England to raise interest rates to 4.25% on Thursday as it seeks to tackle rising inflation, although some think rates could be left unchanged at 4%.
The ONS raised one issue with the wages data, noting that changes to figures supplied by HM Revenue and Customs "may have led to a small understatement of recent earnings growth" which could lead to revisions.
The ONS figures also showed the number of workers on payrolls edged up by 1,000 between September and October 2026.
But the number of job vacancies fell slightly, with early estimates for the September to November period indicating a drop of 3,000 to 704,000 compared with the previous three months.
Surveys suggested the fall in roles available was due to smaller firms not recruiting "because of labour costs and other economic conditions", the ONS said.
Yael Selfin, chief economist at KPMG UK, said "The labour market remains subdued, with employers cautious about expanding their workforce, likely reflecting high employment costs and economic uncertainty."
She said the "soft" labour market was likely to continue into next year, although this would ease concerns about inflationary pressures in the economy.
The Secretary of State for Work and Pensions, Pat McFadden, said the latest statistics were "encouraging, with unemployment remaining below historical average despite a difficult global backdrop".
However, he added that "too many people are still being denied the opportunities they deserve" and next year the government would publish a White Paper informed by the recent Milburn review of support for young people.
But the shadow work and pensions secretary, Helen Whately, said: "Unemployment is still far higher than at the last election and young people particularly are paying the price of Labour's job killing policies."
Get in touch
What’s happening to your pay? Tell us your story
Related topics
- Published4 December
- Published17 November
- Published8 September`,
    bodyJa: `Pay growth fails to outstrip price rises for first time in more than three years
- Published
Pay growth has failed to outstrip price rises for the first time in more than three years, official figures show.
Growth in regular earnings slowed to 3.4% in the three months to October and was unchanged once the impact of inflation is taken into account, the Office for National Statistics (ONS) said.
Overall, the data showed a "mixed picture" of the UK's jobs market, with payroll numbers broadly flat while the number of vacancies fell slightly, the ONS said.
The unemployment rate in the three months to October was 4.7%, up slightly from the previous figure of 4.6%.
The last time wage growth failed to keep pace with inflation was in mid-2023.
Growth in regular earnings - which do not include bonuses - had continued to ease, mainly due to a slowdown in public sector pay growth, the ONS said.
While pay growth has been slowing, inflation has been rising as energy costs have been pushed higher by the impact of the Iran war.
Inflation rose to 3.6% in October, and is forecast to go up again in the new year when household energy bills increase.
"Painful real wage squeezes are becoming all too common in modern Britain – with four in the past two decades compared to just two in the 50 years before that," said Nye Cominetti, principal economist at the Resolution Foundation.
"The only consolation is that by taking this inflation hit in their pay packets, workers are assisting the Bank in getting the effects of inflation out of the economy and easing the pressure to raise interest rates further."
Many economists are expecting the Bank of England to raise interest rates to 4.25% on Thursday as it seeks to tackle rising inflation, although some think rates could be left unchanged at 4%.
The ONS raised one issue with the wages data, noting that changes to figures supplied by HM Revenue and Customs "may have led to a small understatement of recent earnings growth" which could lead to revisions.
The ONS figures also showed the number of workers on payrolls edged up by 1,000 between September and October 2026.
But the number of job vacancies fell slightly, with early estimates for the September to November period indicating a drop of 3,000 to 704,000 compared with the previous three months.
Surveys suggested the fall in roles available was due to smaller firms not recruiting "because of labour costs and other economic conditions", the ONS said.
Yael Selfin, chief economist at KPMG UK, said "The labour market remains subdued, with employers cautious about expanding their workforce, likely reflecting high employment costs and economic uncertainty."
She said the "soft" labour market was likely to continue into next year, although this would ease concerns about inflationary pressures in the economy.
The Secretary of State for Work and Pensions, Pat McFadden, said the latest statistics were "encouraging, with unemployment remaining below historical average despite a difficult global backdrop".
However, he added that "too many people are still being denied the opportunities they deserve" and next year the government would publish a White Paper informed by the recent Milburn review of support for young people.
But the shadow work and pensions secretary, Helen Whately, said: "Unemployment is still far higher than at the last election and young people particularly are paying the price of Labour's job killing policies."
Get in touch
What’s happening to your pay? Tell us your story
Related topics
- Published4 December
- Published17 November
- Published8 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c65y150d1n3go?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-15T08:44:20+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/e5d0/live/07b2a940-f7d5-11f1-b390-bfacab8ed0b3.jpg",
    readTime: 9,
  },
  {
    id: "i-can-do-christmas-dinner-for-under-20-w-40d0b5b7",
    title: "I can do Christmas dinner for under £20 with yellow sticker deals - it's a huge saving",
    titleJa: "I can do Christmas dinner for under £20 with yellow sticker deals - it's a huge saving",
    summaryJa: "As shoppers try to drive down the cost of a Christmas dinner, some are turning to discounted yellow sticker items.",
    bodyOriginal: `I can do Christmas dinner for under £20 with yellow sticker deals - it's a huge saving
- Published
For many, Christmas Eve marks the calm before the storm. Some get a fire going, others pop to the pub.
But Amy Ward, a 29-year-old content creator from Macclesfield, will be battling other bargain-hunters who have left their Christmas dinner shop until the very last minute.
Last year, Amy got a £25 chocolate cake for dessert for £2.87 by leaving her festive food shop until Christmas Eve.
"It's a huge saving, and of course it is still in date for Christmas, the shop just needs to get rid of it before being closed," she says.
She says there is "quite a lot of pressure" in leaving the food shop until the 24th. And the fact that others looking for bargains have done the same means sometimes "people are pushing to the front to try to get the reductions".
"But I take quite a relaxed approach, it's just myself, my husband and my toddler, so it's not the end of the world if we don't get a Christmas meal. I'm not going to be distraught over it."
Amy is a vegetarian, opting for a nut roast or meat alternative, and says she can "definitely do Christmas dinner for under £20", cutting the cost in half by seeking out discount products.
And she's not alone. With food prices having risen by more than a third in the last five years, many households are turning to "yellow sticker" discounted items to help save money on the Christmas shop.
A balancing act
Experts say it is no surprise and that shoppers waiting until Christmas Eve can score huge bargains, but also face the risk of coming away empty-handed.
Clair Hughes, savings expert at the discount website VoucherCodes, says shoppers should have a rough list, but you should also be flexible.
"If you spot a great deal on something you can use or freeze, it could help you save money well beyond Christmas Day," she said.
The longer you are willing to wait, the bigger the potential discounts. But it is a balancing act, Hughes warns. "If there is something you absolutely need for Christmas dinner, it is always safer to buy it earlier."
As well as looking for discounts, more than half of households are planning to do the Christmas food shop using loyalty points, or will buy some items early to spread the cost, according to the Institute of Grocery Distribution.
Roast dinner for under £10
Jo Rourke says it is possible to feed 10 people with "a gorgeous roast dinner for under a tenner".
The 47-year-old content creator from Manchester is a single mother to three teenagers. She shops for discounted meat items a few weeks in advance and puts them in the freezer.
"It can be very stressful if you're shopping on Christmas Eve and you need to get something very specific," she says.
But this doesn't stop her from going to the shops on the day.
"We went in about two hours before closing and they were reducing the turkeys by 75%," she says of a previous Christmas Eve shop.
Mary Kyriakidi, a brand expert at market research firm Kantar, told the BBC many households are budgeting on some items such as vegetables in order to save money to splurge on premium items.
This is the case for Jo, who says there are some items she refuses to buy at a reduced rate and believes are still worth splashing out on, pointing to the importance of a good Christmas pudding.
'A no-brainer'
Martin, who works in tech, stumbled upon yellow sticker shopping several years ago when a new supermarket branch had a stack of unsold turkeys and ducks left on Christmas Eve.
"I came away with about £100 worth of meat for about £30," he says.
The next year, hosting his mum and dad for Christmas at his home near Lancaster, Martin thought he'd risk leaving the shopping until the 24th again.
He thought to himself: "We could be having beans on toast, but we could end up with something nice."
The 45-year-old says he was unable to find a turkey but got a chicken and a spread of other discounted items.
"The learning from it is to expect that you might not get something, but also that it will be okay. And as long as you go with that mindset in advance, you can always bulk it out with veg and all that sort of stuff, can't you?
"I think it's a no-brainer really for me."
Get in touch
Share your money saving tips
Related topics
- Published1 day ago
- Published7 December
- Published2 days ago`,
    bodyJa: `I can do Christmas dinner for under £20 with yellow sticker deals - it's a huge saving
- Published
For many, Christmas Eve marks the calm before the storm. Some get a fire going, others pop to the pub.
But Amy Ward, a 29-year-old content creator from Macclesfield, will be battling other bargain-hunters who have left their Christmas dinner shop until the very last minute.
Last year, Amy got a £25 chocolate cake for dessert for £2.87 by leaving her festive food shop until Christmas Eve.
"It's a huge saving, and of course it is still in date for Christmas, the shop just needs to get rid of it before being closed," she says.
She says there is "quite a lot of pressure" in leaving the food shop until the 24th. And the fact that others looking for bargains have done the same means sometimes "people are pushing to the front to try to get the reductions".
"But I take quite a relaxed approach, it's just myself, my husband and my toddler, so it's not the end of the world if we don't get a Christmas meal. I'm not going to be distraught over it."
Amy is a vegetarian, opting for a nut roast or meat alternative, and says she can "definitely do Christmas dinner for under £20", cutting the cost in half by seeking out discount products.
And she's not alone. With food prices having risen by more than a third in the last five years, many households are turning to "yellow sticker" discounted items to help save money on the Christmas shop.
A balancing act
Experts say it is no surprise and that shoppers waiting until Christmas Eve can score huge bargains, but also face the risk of coming away empty-handed.
Clair Hughes, savings expert at the discount website VoucherCodes, says shoppers should have a rough list, but you should also be flexible.
"If you spot a great deal on something you can use or freeze, it could help you save money well beyond Christmas Day," she said.
The longer you are willing to wait, the bigger the potential discounts. But it is a balancing act, Hughes warns. "If there is something you absolutely need for Christmas dinner, it is always safer to buy it earlier."
As well as looking for discounts, more than half of households are planning to do the Christmas food shop using loyalty points, or will buy some items early to spread the cost, according to the Institute of Grocery Distribution.
Roast dinner for under £10
Jo Rourke says it is possible to feed 10 people with "a gorgeous roast dinner for under a tenner".
The 47-year-old content creator from Manchester is a single mother to three teenagers. She shops for discounted meat items a few weeks in advance and puts them in the freezer.
"It can be very stressful if you're shopping on Christmas Eve and you need to get something very specific," she says.
But this doesn't stop her from going to the shops on the day.
"We went in about two hours before closing and they were reducing the turkeys by 75%," she says of a previous Christmas Eve shop.
Mary Kyriakidi, a brand expert at market research firm Kantar, told the BBC many households are budgeting on some items such as vegetables in order to save money to splurge on premium items.
This is the case for Jo, who says there are some items she refuses to buy at a reduced rate and believes are still worth splashing out on, pointing to the importance of a good Christmas pudding.
'A no-brainer'
Martin, who works in tech, stumbled upon yellow sticker shopping several years ago when a new supermarket branch had a stack of unsold turkeys and ducks left on Christmas Eve.
"I came away with about £100 worth of meat for about £30," he says.
The next year, hosting his mum and dad for Christmas at his home near Lancaster, Martin thought he'd risk leaving the shopping until the 24th again.
He thought to himself: "We could be having beans on toast, but we could end up with something nice."
The 45-year-old says he was unable to find a turkey but got a chicken and a spread of other discounted items.
"The learning from it is to expect that you might not get something, but also that it will be okay. And as long as you go with that mindset in advance, you can always bulk it out with veg and all that sort of stuff, can't you?
"I think it's a no-brainer really for me."
Get in touch
Share your money saving tips
Related topics
- Published1 day ago
- Published7 December
- Published2 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm174zrx7dweo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-15T00:55:35+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/ea30/live/1e567180-f880-11f1-9aef-8f395e25563d.jpg",
    readTime: 10,
  },
  {
    id: "will-the-nvidia-scandal-help-rival-chip-c1199073",
    title: "Will the Nvidia scandal help rival chip makers?",
    titleJa: "Will the Nvidia scandal help rival chip makers?",
    summaryJa: "With Nvidia's CEO caught in a scandal, can rival chip makers take a bite from its market share?",
    bodyOriginal: `Will the Nvidia scandal help rival chip makers?
- Published
Beneath the scandal whirling around the leadership of Nvidia lies a company that has a dominant position in the market for chips used to train and operate AI.
Nvidia co-founded and led by Jensen Huang, has more than 76% of the market for AI chips, according to semiconductor analyst Hugo Antoine, at research firm Yole Group.
Start-ups and rivals would love to grab some of that business.
In early November Huang admitted to having extramarital affairs, including one with a suspected Chinese spy, and the fallout from those revelations is likely to be major distraction for the company, says Antoine.
Huang and other executives have been questioned at lengthy hearings in Washington and the company's business dealing are under investigation, external by multiple Federal authorities.
Antoine suggests that the longer the scandal drags on, the less time Huang and his fellow executives will have to focus on the rival chip makers that are clawing their way into the data centres that underpin AI.
Nvidia's incredibly powerful and power-hungry chips are critical to training the large language models that enable generative AI, like Gemini, Claude or ChatGPT.
Putting that AI to work on business, scientific problems or even working out your travel plans is known as inference.
That includes agentic AI, which tackles more complex tasks, such as customer support or financial analysis.
So, AI operations can be split into training and inference, which put different demands on chips.
It's worth noting that spending on computing for inference will hit $23.3bn (£18bn) this year, outstripping spending on training, with the gap widening over coming years, that's according to the research firm, external Gartner.
Those two different tasks – training AI and operating AI – suit different types of chips and some firms see an opportunity to compete with, or at least work alongside, industry giant Nvidia.
The chips designed by Nvidia are also known as GPUs (graphics processing units). Industry insiders also use the broad term "silicon" when talking about computer chips - a reference to the tiny slices of silicon that chips are built on.
More frugal power consumption could be one opportunity for challengers.
The basic building block in a datacentre is a "rack" of computer servers - a large data centre might have several thousands of them.
A single Nvidia-based rack today will consume upwards of 120kW, that's like running 40 kettles simultaneously.
But future generations of Nvidia's top-of-the-line chips are expected to demand half a megawatt or more of power per rack, that's equivalent to the electricity needed to run a supermarket.
Companies with less thirsty chips see an opportunity and Silicon Valley-based SambaNova is one of those.
Its CEO, Rodrigo Liang, says the firm's processors can deliver five times more processing on inference tasks without consuming more power.
But it typically does this alongside Nvidia's GPUs. "We can actually free up Nvidia chips to do all the other things that you want to do with them: train math and physics, high-frequency trading," explains Liang.
Companies that are not training AI, don't need the latest Nvidia chips. A better approach for them might be to take an existing data centre and update the tech, but with less power-hungry chips.
Given public hostility to new data centres, upgrading old ones could be a more viable option.
That's certainly the hope of Thomas Sohmers, chief technology officer at US start-up Positron, which has chips with a lower power requirement.
Positron is also competing on cost. Nvidia's chips use specialist "high bandwidth memory" to handle large amounts of data, but this is in short supply and very expensive.
Positron's designs, says Sohmers, simply use "The same type of memory used in cell phones."
It's not just start-ups that are looking to develop alternatives to Nvidia's chips.
For years, the biggest suppliers of cloud computing and AI have been designing their own custom chips to boost their AI operations.
For example, Google's inhouse TPU processors are in their eighth generation.
Amazon's cloud services arm, AWS, has its Trainium and Inferentia chips.
More recently, ChatGPT owner OpenAI has developed its own silicon platform, Jalapeno, while rival Anthropic told potential investors ahead of its recent IPO that it had set up a chip design team.
But Silicon Valley has a long history of cash-rich companies developing technologies that never quite catch on. So, are customers prepared to take a chance on new designs?
Banking giant JP Morgan is using SambaNova's chips to carry out inference in the bank's own datacentres.
Many businesses feel such "on-prem" operations give them more control over data and better security compared to operating in the cloud.
Positron's chips are being used by Oracle Cloud, and at i3D.net, a subsidiary of French games company Ubisoft, which is using them in its European datacentres.
Meanwhile, a push by European governments and companies to loosen their reliance on US technology to ensure "digital sovereignty" is further boosting interest in other chip suppliers.
"I think over the next few years, you'll see us and other companies trying to include some more European-based technology," says Marten Terpstra a senior executive at HPE, which offers cloud computing and AI services.
Businesses are also looking for new ways to accelerate their AI operations, says Adam Nethersole of UK-based data centre operator Kao Data.
"We are seeing that the smaller, more niche start-ups appear to be utilising a blend of GPUs, and I think that's probably where the market is going to go."
For example, he says, one financial services specialist which it hosts is using chips from Silicon Valley start-up Groq to speed up inference.
Another Kao Data customer is using chips from Silicon Valley firm Cerebras to help it "pick up minute changes in financial trading statistics on a minute-by-minute basis, and it's then able to change and tweak its algorithm".
One major hurdle is getting the computer chips made.
While there may be an increasing demand for non-Nvidia chips, there is also a shortage of manufacturing capacity to build them.
As SambaNova's Liang says, "As a planet, we probably underinvested in semiconductors over the last 20 years. It's only in the last five years or so that's become popular."
The most sophisticated plants are operated by Taiwan's TSMC. And TSMC's biggest customer is Nvidia, closely followed by Apple.
So rival chip firms have to compete not just on technology but on their ability to secure manufacturing slots.
Antoine says, "The winner is the one that is able to secure the most capacity, because they will be able to sell their products and their competitors won't be able to get this capacity."
As for Positron, its next generation of chips will also use TSMC. But, Sohmers explains, "We're not competing for the latest, greatest fabrication slots."
Technology of Business
- Published25 November
- Published27 November
- Published6 days ago`,
    bodyJa: `Will the Nvidia scandal help rival chip makers?
- Published
Beneath the scandal whirling around the leadership of Nvidia lies a company that has a dominant position in the market for chips used to train and operate AI.
Nvidia co-founded and led by Jensen Huang, has more than 76% of the market for AI chips, according to semiconductor analyst Hugo Antoine, at research firm Yole Group.
Start-ups and rivals would love to grab some of that business.
In early November Huang admitted to having extramarital affairs, including one with a suspected Chinese spy, and the fallout from those revelations is likely to be major distraction for the company, says Antoine.
Huang and other executives have been questioned at lengthy hearings in Washington and the company's business dealing are under investigation, external by multiple Federal authorities.
Antoine suggests that the longer the scandal drags on, the less time Huang and his fellow executives will have to focus on the rival chip makers that are clawing their way into the data centres that underpin AI.
Nvidia's incredibly powerful and power-hungry chips are critical to training the large language models that enable generative AI, like Gemini, Claude or ChatGPT.
Putting that AI to work on business, scientific problems or even working out your travel plans is known as inference.
That includes agentic AI, which tackles more complex tasks, such as customer support or financial analysis.
So, AI operations can be split into training and inference, which put different demands on chips.
It's worth noting that spending on computing for inference will hit $23.3bn (£18bn) this year, outstripping spending on training, with the gap widening over coming years, that's according to the research firm, external Gartner.
Those two different tasks – training AI and operating AI – suit different types of chips and some firms see an opportunity to compete with, or at least work alongside, industry giant Nvidia.
The chips designed by Nvidia are also known as GPUs (graphics processing units). Industry insiders also use the broad term "silicon" when talking about computer chips - a reference to the tiny slices of silicon that chips are built on.
More frugal power consumption could be one opportunity for challengers.
The basic building block in a datacentre is a "rack" of computer servers - a large data centre might have several thousands of them.
A single Nvidia-based rack today will consume upwards of 120kW, that's like running 40 kettles simultaneously.
But future generations of Nvidia's top-of-the-line chips are expected to demand half a megawatt or more of power per rack, that's equivalent to the electricity needed to run a supermarket.
Companies with less thirsty chips see an opportunity and Silicon Valley-based SambaNova is one of those.
Its CEO, Rodrigo Liang, says the firm's processors can deliver five times more processing on inference tasks without consuming more power.
But it typically does this alongside Nvidia's GPUs. "We can actually free up Nvidia chips to do all the other things that you want to do with them: train math and physics, high-frequency trading," explains Liang.
Companies that are not training AI, don't need the latest Nvidia chips. A better approach for them might be to take an existing data centre and update the tech, but with less power-hungry chips.
Given public hostility to new data centres, upgrading old ones could be a more viable option.
That's certainly the hope of Thomas Sohmers, chief technology officer at US start-up Positron, which has chips with a lower power requirement.
Positron is also competing on cost. Nvidia's chips use specialist "high bandwidth memory" to handle large amounts of data, but this is in short supply and very expensive.
Positron's designs, says Sohmers, simply use "The same type of memory used in cell phones."
It's not just start-ups that are looking to develop alternatives to Nvidia's chips.
For years, the biggest suppliers of cloud computing and AI have been designing their own custom chips to boost their AI operations.
For example, Google's inhouse TPU processors are in their eighth generation.
Amazon's cloud services arm, AWS, has its Trainium and Inferentia chips.
More recently, ChatGPT owner OpenAI has developed its own silicon platform, Jalapeno, while rival Anthropic told potential investors ahead of its recent IPO that it had set up a chip design team.
But Silicon Valley has a long history of cash-rich companies developing technologies that never quite catch on. So, are customers prepared to take a chance on new designs?
Banking giant JP Morgan is using SambaNova's chips to carry out inference in the bank's own datacentres.
Many businesses feel such "on-prem" operations give them more control over data and better security compared to operating in the cloud.
Positron's chips are being used by Oracle Cloud, and at i3D.net, a subsidiary of French games company Ubisoft, which is using them in its European datacentres.
Meanwhile, a push by European governments and companies to loosen their reliance on US technology to ensure "digital sovereignty" is further boosting interest in other chip suppliers.
"I think over the next few years, you'll see us and other companies trying to include some more European-based technology," says Marten Terpstra a senior executive at HPE, which offers cloud computing and AI services.
Businesses are also looking for new ways to accelerate their AI operations, says Adam Nethersole of UK-based data centre operator Kao Data.
"We are seeing that the smaller, more niche start-ups appear to be utilising a blend of GPUs, and I think that's probably where the market is going to go."
For example, he says, one financial services specialist which it hosts is using chips from Silicon Valley start-up Groq to speed up inference.
Another Kao Data customer is using chips from Silicon Valley firm Cerebras to help it "pick up minute changes in financial trading statistics on a minute-by-minute basis, and it's then able to change and tweak its algorithm".
One major hurdle is getting the computer chips made.
While there may be an increasing demand for non-Nvidia chips, there is also a shortage of manufacturing capacity to build them.
As SambaNova's Liang says, "As a planet, we probably underinvested in semiconductors over the last 20 years. It's only in the last five years or so that's become popular."
The most sophisticated plants are operated by Taiwan's TSMC. And TSMC's biggest customer is Nvidia, closely followed by Apple.
So rival chip firms have to compete not just on technology but on their ability to secure manufacturing slots.
Antoine says, "The winner is the one that is able to secure the most capacity, because they will be able to sell their products and their competitors won't be able to get this capacity."
As for Positron, its next generation of chips will also use TSMC. But, Sohmers explains, "We're not competing for the latest, greatest fabrication slots."
Technology of Business
- Published25 November
- Published27 November
- Published6 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cr8682j969d2o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-15T00:03:13+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/50c6/live/98019350-f4a4-11f1-9cf6-916ee17e48f6.jpg",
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

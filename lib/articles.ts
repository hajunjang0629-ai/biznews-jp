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
  {
    id: "ai-s-top-ceos-to-face-off-with-new-democ-08b5892e",
    title: "AI’s top CEOs to face off with new Democratic-led Congress. Why more safety rules could benefit Big Tech.",
    titleJa: "AI’s top CEOs to face off with new Democratic-led Congress. Why more safety rules could benefit Big Tech.",
    summaryJa: "Some experts see the coming hearings as just ‘political theater,’ while others say new AI safety regulations could actually help Big Tech by raising costs for their rivals.",
    bodyOriginal: `Some experts see the coming hearings as just ‘political theater,’ while others say new AI safety regulations could actually help Big Tech by raising costs for their rivals.`,
    bodyJa: `Some experts see the coming hearings as just ‘political theater,’ while others say new AI safety regulations could actually help Big Tech by raising costs for their rivals.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/ais-top-ceos-to-face-off-with-new-democratic-led-congress-why-more-safety-rules-could-benefit-big-tech-4a8c995d?mod=mw_rss_topstories",
    publishedAt: "2026-12-29T23:11:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-22719879",
    readTime: 2,
  },
  {
    id: "house-democrats-call-musk-amodei-altman-1f59f713",
    title: "House Democrats call Musk, Amodei, Altman, Zuckerberg to testify in February",
    titleJa: "House Democrats call Musk, Amodei, Altman, Zuckerberg to testify in February",
    summaryJa: "Incoming House Energy and Commerce Chair Frank Pallone, D-N.J., announced Tuesday that leading frontier AI CEOs would testify before his committee in February.",
    bodyOriginal: `The leaders of the top artificial intelligence companies have agreed to testify before Congress in February, in one of Democrats' first major moves as they prepare to take the gavels and attempt to rein in AI.
Rep. Frank Pallone, D-N.J., the incoming chair of the House Energy and Commerce Committee, announced on Tuesday that Anthropic CEO Dario Amodei, Alphabet CEO Sundar Pichai, Meta CEO Mark Zuckerberg, OpenAI CEO Sam Altman and SpaceX CEO Elon Musk will appear on Feb. 9.
"The American people want Congress to establish rules of the road for AI, and we are ready to deliver strong, enforceable guardrails," Pallone said in a statement.
"On February 9, the Energy and Commerce Committee will hear directly from the leaders of America's frontier AI companies. Congress has a responsibility to establish governing rules for AI, and I'm hopeful these companies will be a productive part of that process," Pallone said.
Since winning decisive majorities in both the House and Senate in the 2026 midterms, Democrats have vowed to check AI leaders and regulate the quickly evolving technology.
Presumptive House Speaker Hakeem Jeffries released an AI "bill of rights" in December, laying out House Democrats' priorities, including bolstering AI safety, strengthening worker protections and enhancing cybersecurity.
Also on Tuesday, Sen. Bernie Sanders, I-Vt., who is set to lead the Senate Health, Education, Labor and Pensions Committee, sent a letter to tech leaders calling them to testify publicly at an unspecific date on the threats AI could pose to the economy, retirees, schools and hospitals.
Sanders' letter was addressed to Altman, Amodei, Musk, Pichai, Zuckerberg and Microsoft CEO Satya Nadella.
"Left unchecked, the advanced AI systems your companies are developing could destroy tens of millions of jobs, eviscerate the privacy rights of every American, negatively impact the mental health of our children who are becoming increasingly addicted to screens, and endanger the retirement benefits of working families and seniors throughout the country," Sanders wrote in the letter.`,
    bodyJa: `The leaders of the top artificial intelligence companies have agreed to testify before Congress in February, in one of Democrats' first major moves as they prepare to take the gavels and attempt to rein in AI.
Rep. Frank Pallone, D-N.J., the incoming chair of the House Energy and Commerce Committee, announced on Tuesday that Anthropic CEO Dario Amodei, Alphabet CEO Sundar Pichai, Meta CEO Mark Zuckerberg, OpenAI CEO Sam Altman and SpaceX CEO Elon Musk will appear on Feb. 9.
"The American people want Congress to establish rules of the road for AI, and we are ready to deliver strong, enforceable guardrails," Pallone said in a statement.
"On February 9, the Energy and Commerce Committee will hear directly from the leaders of America's frontier AI companies. Congress has a responsibility to establish governing rules for AI, and I'm hopeful these companies will be a productive part of that process," Pallone said.
Since winning decisive majorities in both the House and Senate in the 2026 midterms, Democrats have vowed to check AI leaders and regulate the quickly evolving technology.
Presumptive House Speaker Hakeem Jeffries released an AI "bill of rights" in December, laying out House Democrats' priorities, including bolstering AI safety, strengthening worker protections and enhancing cybersecurity.
Also on Tuesday, Sen. Bernie Sanders, I-Vt., who is set to lead the Senate Health, Education, Labor and Pensions Committee, sent a letter to tech leaders calling them to testify publicly at an unspecific date on the threats AI could pose to the economy, retirees, schools and hospitals.
Sanders' letter was addressed to Altman, Amodei, Musk, Pichai, Zuckerberg and Microsoft CEO Satya Nadella.
"Left unchecked, the advanced AI systems your companies are developing could destroy tens of millions of jobs, eviscerate the privacy rights of every American, negatively impact the mental health of our children who are becoming increasingly addicted to screens, and endanger the retirement benefits of working families and seniors throughout the country," Sanders wrote in the letter.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/house-democrats-ai-hearing-musk-altman-zuckerberg.html",
    publishedAt: "2026-12-29T21:53:43+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 5,
  },
  {
    id: "what-trump-s-cuba-strike-could-mean-for-c7b892be",
    title: "What Trump’s Cuba strike could mean for China’s Taiwan plans",
    titleJa: "What Trump’s Cuba strike could mean for China’s Taiwan plans",
    summaryJa: "Trump reportedly warned lawmakers over the holidays that a Chinese attack on Taiwan is \"inevitable\" now that an export controls bill has passed.",
    bodyOriginal: `President Donald Trump's strike on Cuba could embolden China's long-term plans to take over Taiwan by bolstering Beijing's case that it has the right to take action against Taipei and helping it gauge the international response to such a move, experts said.
The U.S. attack could also exacerbate anxieties in Taiwan, where officials have pushed back after Trump in recent days repeatedly called their island a part of China.
Trump has also publicly protested against an export controls bill that Congress passed unanimously this month, arguing it will damage the U.S.-China relationship while alluding to "far more dangerous 'harms' that are likely to happen" if it becomes law. Axios reported Sunday that Trump privately warned lawmakers over the holidays that a Chinese attack on Taiwan is "inevitable" now that the legislation has passed. The bill, which expands controls on chip exports to China and strengthens penalties for violating those restrictions, is set to become law automatically on Friday unless Trump vetoes it, which he has said he will not do.
While China remains unlikely to invade Taiwan in the near future, the confluence of events aids President Xi Jinping's interests on multiple levels, experts told CNBC.
China "is very invested in convincing the world that it has every right to take whatever action it wants against Taiwan," said Lev Nachman, a political science professor at National Taiwan University.
"America taking action against Cuba feeds that narrative perfectly," Nachman said in a phone interview from Taipei. "When the United States says that China has no right to bully Taiwan, China now more than ever has the ability to say back to the world, 'That's hypocritical.'"
The White House did not immediately respond to CNBC's request for comment.
The U.S. military early Monday morning launched what Trump called a "precision strike" on a Havana shipyard that he alleged was building attack drones. Trump later said there was no evidence that Cuba was planning an imminent attack, but insisted, "We had a very strong indication that, based upon fact, that something would have happened at some point."
Other Trump administration officials have invoked the two-century-old Monroe Doctrine to argue that a nearby foreign power cannot develop weapons that threaten U.S. interests or national security.
"We will not tolerate an offensive military capability right off our shores," U.S. Ambassador to the United Nations Michael Waltz told the U.N. Security Council on Tuesday morning.
Numerous other countries have criticized the strike — including China, a longtime political and economic backer of Cuba.
"We urge the U.S. to immediately stop its military operations, blockade and sanctions as well as other forms of coercion and pressure against Cuba," a Chinese foreign ministry spokesperson said Monday.
Yet China is likely "taking notes" on the U.S. justification for the strike and the international response as it takes shape, said William Yang, a senior analyst for Northeast Asia at the International Crisis Group.
If Beijing sees minimal backlash against the latest example of U.S. "military adventurism," then it may determine that the potential risks of launching an operation against Taiwan "might also be limited," Yang told CNBC in a phone interview.
To be sure, there are major differences between Taiwan and Cuba and their respective relationships with China and the U.S. Chief among them is Taiwan's leadership in the semiconductor industry, placing it at the center of the global economy and the ongoing race for dominance in artificial intelligence.
That status plays a key role in the calculations of both Xi, who seeks to absorb Taiwan without military action that would threaten the economy, and Trump, who strongly supports growing the U.S. AI industry, Nachman said.
At the same time that the Trump administration is asserting control in its geographic sphere, Trump has repeatedly stepped on Washington's longstanding Taiwan policy by suggesting the island is under China's authority.
In his Truth Social post decrying the U.S. export controls bill, Trump wrote, "Remember, almost all Chips are made in China (Taiwan!)."
Earlier in December, while discussing export restrictions on semiconductors, Trump said, "The chips are made in the country that everyone's talking about. They're made in Taiwan, to be exact. They're made in China."
The U.S. for decades has recognized that the People's Republic of China is China's sole government, while fostering strong unofficial ties with Taiwan and taking no position on its sovereignty. The U.S. opposes any attempt by China to take Taiwan by force, but has been ambiguous about how it would respond in the case of such an attack.
Numerous Taiwanese officials, including President Lai Ching-te, have spoken out this week to repeat the refrain that "Taiwan is Taiwan."
The U.S. has long supported Taiwan's defensive capabilities, which have grown in recent years. The State Department since 2015 has notified Congress of arms transfers to Taiwan topping $39 billion, according to the Congressional Research Service.
But the Trump administration this year paused the latest multibillion-dollar weapons sale to Taiwan, with one official citing the need to ensure the U.S. has enough munitions for the Iran war.
With ammo concerns in mind, the strike in Cuba furthers Taiwan's "anxiety with regard to U.S. reliability for continuing to support Taiwan's defense efforts," Yang told CNBC.
Others have raised similar concerns. In a Tuesday letter demanding Trump halt any further action in Cuba, Senate Democrats noted that a military operation there "threatens to overextend U.S. forces and munitions at a time when both are under strain due to ongoing operations in the Middle East."
Trump's approach to China has shifted dramatically from last year, when the two superpowers were locked in a rapidly escalating trade war. Trump has forged close ties with Xi even as Congress, which Democrats are set to take over in the coming days, has taken a harder line on China — especially in light of the ongoing Nvidia scandal. With his allies on Capitol Hill dwindling and bipartisan resistance to China rising, Trump may feel less empowered to shrug off critics of his foreign policy.
Xi may also be influenced by Taiwan's domestic politics. The island is holding its next presidential election in 2028, and there's a chance that Taiwan could elect more conservative, China friendly leadership, Nachman said.
"If that happens, then why the hell would Xi Jinping go to war when he could wait a year and work with a party in Taiwan?" he said.`,
    bodyJa: `President Donald Trump's strike on Cuba could embolden China's long-term plans to take over Taiwan by bolstering Beijing's case that it has the right to take action against Taipei and helping it gauge the international response to such a move, experts said.
The U.S. attack could also exacerbate anxieties in Taiwan, where officials have pushed back after Trump in recent days repeatedly called their island a part of China.
Trump has also publicly protested against an export controls bill that Congress passed unanimously this month, arguing it will damage the U.S.-China relationship while alluding to "far more dangerous 'harms' that are likely to happen" if it becomes law. Axios reported Sunday that Trump privately warned lawmakers over the holidays that a Chinese attack on Taiwan is "inevitable" now that the legislation has passed. The bill, which expands controls on chip exports to China and strengthens penalties for violating those restrictions, is set to become law automatically on Friday unless Trump vetoes it, which he has said he will not do.
While China remains unlikely to invade Taiwan in the near future, the confluence of events aids President Xi Jinping's interests on multiple levels, experts told CNBC.
China "is very invested in convincing the world that it has every right to take whatever action it wants against Taiwan," said Lev Nachman, a political science professor at National Taiwan University.
"America taking action against Cuba feeds that narrative perfectly," Nachman said in a phone interview from Taipei. "When the United States says that China has no right to bully Taiwan, China now more than ever has the ability to say back to the world, 'That's hypocritical.'"
The White House did not immediately respond to CNBC's request for comment.
The U.S. military early Monday morning launched what Trump called a "precision strike" on a Havana shipyard that he alleged was building attack drones. Trump later said there was no evidence that Cuba was planning an imminent attack, but insisted, "We had a very strong indication that, based upon fact, that something would have happened at some point."
Other Trump administration officials have invoked the two-century-old Monroe Doctrine to argue that a nearby foreign power cannot develop weapons that threaten U.S. interests or national security.
"We will not tolerate an offensive military capability right off our shores," U.S. Ambassador to the United Nations Michael Waltz told the U.N. Security Council on Tuesday morning.
Numerous other countries have criticized the strike — including China, a longtime political and economic backer of Cuba.
"We urge the U.S. to immediately stop its military operations, blockade and sanctions as well as other forms of coercion and pressure against Cuba," a Chinese foreign ministry spokesperson said Monday.
Yet China is likely "taking notes" on the U.S. justification for the strike and the international response as it takes shape, said William Yang, a senior analyst for Northeast Asia at the International Crisis Group.
If Beijing sees minimal backlash against the latest example of U.S. "military adventurism," then it may determine that the potential risks of launching an operation against Taiwan "might also be limited," Yang told CNBC in a phone interview.
To be sure, there are major differences between Taiwan and Cuba and their respective relationships with China and the U.S. Chief among them is Taiwan's leadership in the semiconductor industry, placing it at the center of the global economy and the ongoing race for dominance in artificial intelligence.
That status plays a key role in the calculations of both Xi, who seeks to absorb Taiwan without military action that would threaten the economy, and Trump, who strongly supports growing the U.S. AI industry, Nachman said.
At the same time that the Trump administration is asserting control in its geographic sphere, Trump has repeatedly stepped on Washington's longstanding Taiwan policy by suggesting the island is under China's authority.
In his Truth Social post decrying the U.S. export controls bill, Trump wrote, "Remember, almost all Chips are made in China (Taiwan!)."
Earlier in December, while discussing export restrictions on semiconductors, Trump said, "The chips are made in the country that everyone's talking about. They're made in Taiwan, to be exact. They're made in China."
The U.S. for decades has recognized that the People's Republic of China is China's sole government, while fostering strong unofficial ties with Taiwan and taking no position on its sovereignty. The U.S. opposes any attempt by China to take Taiwan by force, but has been ambiguous about how it would respond in the case of such an attack.
Numerous Taiwanese officials, including President Lai Ching-te, have spoken out this week to repeat the refrain that "Taiwan is Taiwan."
The U.S. has long supported Taiwan's defensive capabilities, which have grown in recent years. The State Department since 2015 has notified Congress of arms transfers to Taiwan topping $39 billion, according to the Congressional Research Service.
But the Trump administration this year paused the latest multibillion-dollar weapons sale to Taiwan, with one official citing the need to ensure the U.S. has enough munitions for the Iran war.
With ammo concerns in mind, the strike in Cuba furthers Taiwan's "anxiety with regard to U.S. reliability for continuing to support Taiwan's defense efforts," Yang told CNBC.
Others have raised similar concerns. In a Tuesday letter demanding Trump halt any further action in Cuba, Senate Democrats noted that a military operation there "threatens to overextend U.S. forces and munitions at a time when both are under strain due to ongoing operations in the Middle East."
Trump's approach to China has shifted dramatically from last year, when the two superpowers were locked in a rapidly escalating trade war. Trump has forged close ties with Xi even as Congress, which Democrats are set to take over in the coming days, has taken a harder line on China — especially in light of the ongoing Nvidia scandal. With his allies on Capitol Hill dwindling and bipartisan resistance to China rising, Trump may feel less empowered to shrug off critics of his foreign policy.
Xi may also be influenced by Taiwan's domestic politics. The island is holding its next presidential election in 2028, and there's a chance that Taiwan could elect more conservative, China friendly leadership, Nachman said.
"If that happens, then why the hell would Xi Jinping go to war when he could wait a year and work with a party in Taiwan?" he said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/trump-cuba-china-taiwan.html",
    publishedAt: "2026-12-29T21:31:47+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "dow-and-s-p-500-see-their-first-death-cr-0c256b4d",
    title: "Dow and S&P 500 see their first ‘death crosses’ since April 2025",
    titleJa: "Dow and S&P 500 see their first ‘death crosses’ since April 2025",
    summaryJa: "The ‘death cross’ is more often than not a lagging indicator. But it is still worth watching, analysts say.",
    bodyOriginal: `The ‘death cross’ is more often than not a lagging indicator. But it is still worth watching, analysts say.`,
    bodyJa: `The ‘death cross’ is more often than not a lagging indicator. But it is still worth watching, analysts say.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/dow-and-s-p-500-are-on-track-for-their-first-death-crosses-since-april-2025-6021fc3f?mod=mw_rss_topstories",
    publishedAt: "2026-12-29T21:12:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-01060620",
    readTime: 2,
  },
  {
    id: "google-says-attacker-stole-code-of-gemin-90cba505",
    title: "Google says attacker stole code of Gemini AI models in cyber breach",
    titleJa: "Google says attacker stole code of Gemini AI models in cyber breach",
    summaryJa: "Google said in a filing that an attacker used an employee credential to steal code from two of its popular AI models from a testing environment last week.",
    bodyOriginal: `Alphabet said Tuesday that an attacker last week stole code from versions of two of Google's Gemini models by breaking into a cloud testing environment.
The hacker "exploited a vulnerability involving an employee credential" on Dec. 24 and 25, procuring copies of code from versions of its Gemini 4 Hydrogen and Gemini 4 Carbon models, Alphabet said in a filing with the Securities and Exchange Commission.
"Google's security teams blocked the attacker's access to the testing environment," the company said in the filing. "There are no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data."
It's the latest in a growing stream of cyberattacks as rapid advancements in artificial intelligence overwhelm security teams to such a degree that some of the largest companies need to formally inform shareholders via regulatory filings. Google is trying to keep pace with Anthropic and OpenAI in the race to develop the most powerful frontier models, and all three companies are dealing with a simultaneous rise in AI-related cybersecurity incidents.
Anthropic on Tuesday said it's deleting data from a fraud prevention test that drew privacy criticism for collecting information from some Claude Desktop accounts. The company said the tool ran on less than 10% of Free, Pro, Max and Ultra accounts between Dec. 15 and Dec. 27, and "did not read your chats, documents, or anything you typed."
Google said of its latest cyberattack that there's no indication that other models, "including its unreleased, next-generation offerings," were accessed, and that "its products and operations continue to operate normally."
"Google is working with law enforcement to investigate the incident and to identify the attacker," the company said.
Alphabet's stock declined 1.6% Tuesday, while shares of cybersecurity vendors CrowdStrike and Palo Alto Networks rose around 1.5%.`,
    bodyJa: `Alphabet said Tuesday that an attacker last week stole code from versions of two of Google's Gemini models by breaking into a cloud testing environment.
The hacker "exploited a vulnerability involving an employee credential" on Dec. 24 and 25, procuring copies of code from versions of its Gemini 4 Hydrogen and Gemini 4 Carbon models, Alphabet said in a filing with the Securities and Exchange Commission.
"Google's security teams blocked the attacker's access to the testing environment," the company said in the filing. "There are no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data."
It's the latest in a growing stream of cyberattacks as rapid advancements in artificial intelligence overwhelm security teams to such a degree that some of the largest companies need to formally inform shareholders via regulatory filings. Google is trying to keep pace with Anthropic and OpenAI in the race to develop the most powerful frontier models, and all three companies are dealing with a simultaneous rise in AI-related cybersecurity incidents.
Anthropic on Tuesday said it's deleting data from a fraud prevention test that drew privacy criticism for collecting information from some Claude Desktop accounts. The company said the tool ran on less than 10% of Free, Pro, Max and Ultra accounts between Dec. 15 and Dec. 27, and "did not read your chats, documents, or anything you typed."
Google said of its latest cyberattack that there's no indication that other models, "including its unreleased, next-generation offerings," were accessed, and that "its products and operations continue to operate normally."
"Google is working with law enforcement to investigate the incident and to identify the attacker," the company said.
Alphabet's stock declined 1.6% Tuesday, while shares of cybersecurity vendors CrowdStrike and Palo Alto Networks rose around 1.5%.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html",
    publishedAt: "2026-12-29T21:08:46+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 5,
  },
  {
    id: "gifting-19-000-tax-free-sounds-simple-un-5700cada",
    title: "Gifting $19,000 tax-free sounds simple — until family expectations and strings attached get in the way",
    titleJa: "Gifting $19,000 tax-free sounds simple — until family expectations and strings attached get in the way",
    summaryJa: "Giving annual cash gifts is a common part of retirement planning, but proceed with caution.",
    bodyOriginal: `Giving annual cash gifts is a common part of retirement planning, but proceed with caution.`,
    bodyJa: `Giving annual cash gifts is a common part of retirement planning, but proceed with caution.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/gifting-19-000-tax-free-sounds-simple-until-family-expectations-and-strings-attached-get-in-the-way-fc0ad235?mod=mw_rss_topstories",
    publishedAt: "2026-12-29T19:33:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-76967397",
    readTime: 2,
  },
  {
    id: "amazon-shares-are-doing-something-unusua-21e18540",
    title: "Amazon shares are doing something unusual",
    titleJa: "Amazon shares are doing something unusual",
    summaryJa: "Amazon options are rich compared to how the underlying stock has moved. Here's how to profit.",
    bodyOriginal: `Amazon founder Jeff Bezos famously quipped that a company's profit margin is his opportunity. A similar dynamic is playing out in Amazon options.
Like much of the market, Amazon had a turbulent November. Between Nov. 18 and Nov. 27, the stock swung by at least 3.75% on four separate days. You have to go back to 2022 to see that type of volatility. Still, since its Oct. 30 low, the stock has climbed about 14% to close Monday at $274.04, about 3.6% below its record close.
The wild movements have been felt in the options market. Amazon's realized volatility, which measures how much the stock's price typically varies day to day and is expressed as an annualized percentage, is about 26% over the past 30 calendar days. That's down from a peak of about 48% on Nov. 27, and it's about 14% below Amazon's own median over the past year. But this year, the broader market hasn't calmed along with it. 30-day realized volatility for peers like Microsoft, Alphabet, Tesla and Nvidia is still above their 2026 medians. Realized volatility for QQQ, the Nasdaq-100 ETF, is about 60% above its 2026 median and now higher than Amazon's. That is unusual for a stock that typically moves about one and a half times as much as the index.
While Amazon's realized volatility has cooled dramatically, the options market is still pricing in more movement than the stock has recently delivered. Amazon's 30-day implied volatility is 29.7%, about three points above its 30-day realized volatility. That gap is your opportunity heading into the company's earnings report, which should arrive around Feb. 4.
The trade
Based on Monday's close, I'm selling the Jan. 15 250/260 put spread and the 290/300 call spread, an iron condor, for a credit of roughly $2.19.
A neutral structure was selected to play the range estimated by the options, which are pricing more movement than Amazon has recently delivered. The trade doesn't require volatility to fall, just for volatility levels to remain near current levels over the next 17 days. The short strikes sit about 5% below and 6% above Monday's close, just outside the roughly 4.4% move ($12.11) the options are pricing. The long wings cap the loss in case this dip in Amazon's volatility is short-lived. The 17-day duration, ending Jan. 15, was chosen to avoid the volatility inflation typically seen heading into earnings and the Federal Reserve's Jan. 26-27 meeting. Put more simply, this structure is designed to profit off the difference between what options traders expect Amazon shares will do and what Amazon shares have actually done.
The trade reaches its maximum profit of $219 per condor if Amazon closes between $260 and $290 on Jan. 15, and it carries a theoretical probability of profit of about 67% at expiration. It breaks even at $257.81 on the downside and $292.19 on the upside, roughly 6% and 7% from Monday's close. Over the past two years, Amazon has finished inside a similar range in about 73% of comparable 13-day stretches that didn't include earnings.
The long options placed $10 beyond the short strikes cap the maximum loss at $781 if Amazon closes below $250 or above $300, roughly 9% below or 10% above Monday's close. Defined risk matters here. If volatility returned toward November's levels, when the 30-day reading peaked near 48%, the trade would lose money on average, and the stock has shown it can move that fast.
A close between $250 and $260 can assign the short put, creating an obligation to buy 100 shares per spread at $260. After the credit, that's a cost basis of $257.81, about 6% below Monday's close and roughly 9% below Amazon's record close. A close between $290 and $300 can assign the short call and leave a short stock position, so investors looking to avoid either outcome should consider managing the position before expiration.
The trade does include the December jobs report on Jan. 8 and the consumer price index on Jan. 13, both of which the options already price in.
Disclosures: Spina owns this trade.
All opinions expressed by CNBC Pro contributors are solely their opinions and do not reflect the opinions of CNBC, or its parent company or affiliates, and may have been previously disseminated by them on television, radio, internet or another medium. This content is provided as part of our editorial output for informational purposes only and does not constitute financial, investment, tax or legal advice or a recommendation to buy any security or other financial asset. The content is general in nature and does not reflect any individual's unique personal circumstances. The above content might not be suitable for your particular circumstances. Before making any financial decisions, you should strongly consider seeking advice from your own financial or investment advisor.
THIS CONTENT IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND DOES NOT CONSTITUTE FINANCIAL, INVESTMENT, TAX OR LEGAL ADVICE OR A RECOMMENDATION TO BUY ANY SECURITY OR OTHER FINANCIAL ASSET. THE CONTENT IS GENERAL IN NATURE AND DOES NOT REFLECT ANY INDIVIDUAL'S UNIQUE PERSONAL CIRCUMSTANCES. THE ABOVE CONTENT MIGHT NOT BE SUITABLE FOR YOUR PARTICULAR CIRCUMSTANCES. BEFORE MAKING ANY FINANCIAL DECISIONS, YOU SHOULD STRONGLY CONSIDER SEEKING ADVICE FROM YOUR OWN FINANCIAL OR INVESTMENT ADVISOR.
Click here for the full disclaimer.`,
    bodyJa: `Amazon founder Jeff Bezos famously quipped that a company's profit margin is his opportunity. A similar dynamic is playing out in Amazon options.
Like much of the market, Amazon had a turbulent November. Between Nov. 18 and Nov. 27, the stock swung by at least 3.75% on four separate days. You have to go back to 2022 to see that type of volatility. Still, since its Oct. 30 low, the stock has climbed about 14% to close Monday at $274.04, about 3.6% below its record close.
The wild movements have been felt in the options market. Amazon's realized volatility, which measures how much the stock's price typically varies day to day and is expressed as an annualized percentage, is about 26% over the past 30 calendar days. That's down from a peak of about 48% on Nov. 27, and it's about 14% below Amazon's own median over the past year. But this year, the broader market hasn't calmed along with it. 30-day realized volatility for peers like Microsoft, Alphabet, Tesla and Nvidia is still above their 2026 medians. Realized volatility for QQQ, the Nasdaq-100 ETF, is about 60% above its 2026 median and now higher than Amazon's. That is unusual for a stock that typically moves about one and a half times as much as the index.
While Amazon's realized volatility has cooled dramatically, the options market is still pricing in more movement than the stock has recently delivered. Amazon's 30-day implied volatility is 29.7%, about three points above its 30-day realized volatility. That gap is your opportunity heading into the company's earnings report, which should arrive around Feb. 4.
The trade
Based on Monday's close, I'm selling the Jan. 15 250/260 put spread and the 290/300 call spread, an iron condor, for a credit of roughly $2.19.
A neutral structure was selected to play the range estimated by the options, which are pricing more movement than Amazon has recently delivered. The trade doesn't require volatility to fall, just for volatility levels to remain near current levels over the next 17 days. The short strikes sit about 5% below and 6% above Monday's close, just outside the roughly 4.4% move ($12.11) the options are pricing. The long wings cap the loss in case this dip in Amazon's volatility is short-lived. The 17-day duration, ending Jan. 15, was chosen to avoid the volatility inflation typically seen heading into earnings and the Federal Reserve's Jan. 26-27 meeting. Put more simply, this structure is designed to profit off the difference between what options traders expect Amazon shares will do and what Amazon shares have actually done.
The trade reaches its maximum profit of $219 per condor if Amazon closes between $260 and $290 on Jan. 15, and it carries a theoretical probability of profit of about 67% at expiration. It breaks even at $257.81 on the downside and $292.19 on the upside, roughly 6% and 7% from Monday's close. Over the past two years, Amazon has finished inside a similar range in about 73% of comparable 13-day stretches that didn't include earnings.
The long options placed $10 beyond the short strikes cap the maximum loss at $781 if Amazon closes below $250 or above $300, roughly 9% below or 10% above Monday's close. Defined risk matters here. If volatility returned toward November's levels, when the 30-day reading peaked near 48%, the trade would lose money on average, and the stock has shown it can move that fast.
A close between $250 and $260 can assign the short put, creating an obligation to buy 100 shares per spread at $260. After the credit, that's a cost basis of $257.81, about 6% below Monday's close and roughly 9% below Amazon's record close. A close between $290 and $300 can assign the short call and leave a short stock position, so investors looking to avoid either outcome should consider managing the position before expiration.
The trade does include the December jobs report on Jan. 8 and the consumer price index on Jan. 13, both of which the options already price in.
Disclosures: Spina owns this trade.
All opinions expressed by CNBC Pro contributors are solely their opinions and do not reflect the opinions of CNBC, or its parent company or affiliates, and may have been previously disseminated by them on television, radio, internet or another medium. This content is provided as part of our editorial output for informational purposes only and does not constitute financial, investment, tax or legal advice or a recommendation to buy any security or other financial asset. The content is general in nature and does not reflect any individual's unique personal circumstances. The above content might not be suitable for your particular circumstances. Before making any financial decisions, you should strongly consider seeking advice from your own financial or investment advisor.
THIS CONTENT IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND DOES NOT CONSTITUTE FINANCIAL, INVESTMENT, TAX OR LEGAL ADVICE OR A RECOMMENDATION TO BUY ANY SECURITY OR OTHER FINANCIAL ASSET. THE CONTENT IS GENERAL IN NATURE AND DOES NOT REFLECT ANY INDIVIDUAL'S UNIQUE PERSONAL CIRCUMSTANCES. THE ABOVE CONTENT MIGHT NOT BE SUITABLE FOR YOUR PARTICULAR CIRCUMSTANCES. BEFORE MAKING ANY FINANCIAL DECISIONS, YOU SHOULD STRONGLY CONSIDER SEEKING ADVICE FROM YOUR OWN FINANCIAL OR INVESTMENT ADVISOR.
Click here for the full disclaimer.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/amazon-shares-are-doing-something-unusual.html",
    publishedAt: "2026-12-29T16:55:33+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "treasury-yields-rise-leaving-10-year-yie-25bb6102",
    title: "Treasury yields rise, leaving 10-year yield above 5%, as investors look ahead to Fed minutes",
    titleJa: "Treasury yields rise, leaving 10-year yield above 5%, as investors look ahead to Fed minutes",
    summaryJa: "Treasury yields rose Tuesday as investors awaited the release of the Federal Reserve's December meeting minutes on Wednesday.",
    bodyOriginal: `Treasury yields rose Tuesday as investors awaited a $44 billion auction of 7-year notes and the release of the Federal Reserve's December meeting minutes on Wednesday.
The benchmark 10-year Treasury note yield gained more than 2 basis points, pushing to 5.06%. The 30-year Treasury bond yield also advanced more than 2 basis points, to 5.46%, while the 2-year Treasury note yield was less than 1 basis point higher at 4.87%.
One basis point is equal to 0.01%. Yields and prices move in opposite directions.
Monday's $69 billion 2-year and $70 billion 5-year auctions both sold at higher yields than anticipated before the sales, signaling subdued demand. Investors are watching how well Tuesday's auction is received amid thin holiday trading and concerns over ballooning debt issuance early in 2027.
Last week's November PCE inflation came in at 3.8%, above the 3.7% forecast, while core PCE accelerated to 3.4% from 3.3%, which will keep the focus on tighter Federal Reserve monetary policy.
On Wednesday, markets will watch for the release of minutes from the Fed's December meeting to assess how much rates could increase by in 2027. At its final meeting of the year, the central bank hiked its benchmark fed funds overnight lending rate to 4.0%–4.25% to try to bring inflation closer to its 2% target. The Fed indicated that at least two more hikes will follow in 2027.
There is an 83% probability of another quarter-percentage-point hike at the central bank's January meeting, according to the CME's FedWatch tool.`,
    bodyJa: `Treasury yields rose Tuesday as investors awaited a $44 billion auction of 7-year notes and the release of the Federal Reserve's December meeting minutes on Wednesday.
The benchmark 10-year Treasury note yield gained more than 2 basis points, pushing to 5.06%. The 30-year Treasury bond yield also advanced more than 2 basis points, to 5.46%, while the 2-year Treasury note yield was less than 1 basis point higher at 4.87%.
One basis point is equal to 0.01%. Yields and prices move in opposite directions.
Monday's $69 billion 2-year and $70 billion 5-year auctions both sold at higher yields than anticipated before the sales, signaling subdued demand. Investors are watching how well Tuesday's auction is received amid thin holiday trading and concerns over ballooning debt issuance early in 2027.
Last week's November PCE inflation came in at 3.8%, above the 3.7% forecast, while core PCE accelerated to 3.4% from 3.3%, which will keep the focus on tighter Federal Reserve monetary policy.
On Wednesday, markets will watch for the release of minutes from the Fed's December meeting to assess how much rates could increase by in 2027. At its final meeting of the year, the central bank hiked its benchmark fed funds overnight lending rate to 4.0%–4.25% to try to bring inflation closer to its 2% target. The Fed indicated that at least two more hikes will follow in 2027.
There is an 83% probability of another quarter-percentage-point hike at the central bank's January meeting, according to the CME's FedWatch tool.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/treasury-yields-holiday-week.html",
    publishedAt: "2026-12-29T14:52:04+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 4,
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
    publishedAt: "2026-12-29T14:52:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-98036692",
    readTime: 2,
  },
  {
    id: "2026-was-a-pivotal-year-for-prediction-m-78c1c135",
    title: "2026 was a pivotal year for prediction markets. What awaits them in 2027",
    titleJa: "2026 was a pivotal year for prediction markets. What awaits them in 2027",
    summaryJa: "Sports helped drive prediction market growth in 2026. Here’s what courts and Congress may do next.",
    bodyOriginal: `Prediction markets expanded their reach in 2026 through sporting events like the FIFA World Cup and increased attention around their forecasts for the midterm elections, though it wasn't without turbulence.
This year, the first individuals accused of insider trading on the markets faced criminal charges. The industry also grappled with a series of court decisions fueling a regulatory turf war between states and the federal government.
Notional volume data suggests sports and combo markets will continue to dominate the platforms next year — the key contracts at the center of a regulatory clash between states and federal lawmakers.
Top prediction market platforms like Kalshi and Polymarket are also expected to confront fresh scrutiny from a recently elected Congress in 2027, legal and academic experts told CNBC.
Through the numbers
Combo event contracts drove volume across platforms in 2026. These offerings contain a bundle of contracts that will only pay out if every outcome is correct. The primary driver of combo volume is sports contracts.
Over 53% of Kalshi's total volume this year derived from combos, according to an analysis of monthly notional volume data from January to November published on Prediction.com. In that time, trading volume for combo markets grew over 70 times.
Those combo contracts also helped Polymarket's domestic exchange — which officially launched in May — to overtake volume on its international platform by September.
Traders mostly place mere cents on combos but any amount placed on such markets will be measured up to the total potential payout, meaning it can equate to thousands of dollars in volume because of the market makers taking the other side of the these trades. The way combos are measured can help boost total volume figures for platforms.
Outside of combos, Kalshi and Polymarket separately measure volume on binary sports contracts. Polymarket U.S. sports notional volume from January to November grew by 15 times while Kalshi's grew by 2.62 times only.
An April report from Bernstein estimated that by 2030, sports will make up just 30% of volume on prediction market platforms. There's no guarantee that sports trading will start declining next year, however.
That's partially due to their popularity, but also the nature of how often sporting events occur, said Tom Chippas, CEO of prediction market Rothera, which launched in June ahead of the World Cup.
"The calendar's lumpy for these things," he said. "It's a category that has substantially broad appeal… and there's always a sport being played."
Potential new oversight
The CFTC has played the biggest role in regulating prediction markets so far at the federal level, but the highest court in the country and U.S. legislators may enter the fray.
The U.S. Supreme Court at a Jan. 8 conference could determine if it should hear an appeal brought by New Jersey that seeks to determine who has the right to regulate sports-related event contracts: states or the federal government.
New Jersey's request comes after the Third Circuit Court of Appeals ruled in April that only the federal government has the right to regulate any type of prediction market offering, as all are event contracts which the court viewed as swaps. Other circuit courts, though, have ruled differently and said states — which argue sports-related event contracts amount to gambling — have the power to regulate these markets.
Platforms are split on whether the Supreme Court should hear the case. Kalshi argues it needs to wait, asserting the CFTC finalized a rule that alters ongoing legal arguments. Meanwhile, Crypto.com — which runs its own exchange — says the court should settle the debate now.
The court's intervention in 2027 is uncertain but no matter what Congress is expected to step up its work in these markets.
The most likely intervention will be through federal oversight by various committees. Sen. Richard Blumenthal, D-Conn., who is expected to chair the Senate's subcommittee on investigations, spoke at a Semafor event earlier this month. He said he expects industry executives will be called to testify before the new Congress.
"I think we will forge a bipartisan approach," Blumenthal said. "We're not trying to ban people from prediction markets, but the insider trading that we've seen and the potential market manipulation I think should inspire this kind of more active intervention."
He said he believes that work could extend to comprehensive legislation.
Last week, the first prediction market legislation — the Death Bets Act — was passed by the House of Representatives after receiving Senate approval in November. The measure bans CFTC-registered entities from listing contracts tied to war and death.
The Senate has also confirmed two bipartisan commissioners to join the five-member board of the CFTC, which had Chairman Michael Selig as its only commissioner.
"Having those extra layers, I think, will slow things down a little bit in terms of getting things approved and out the door," said Liz Lan Davis, partner at Davis Wright Tremaine and former chief trial attorney at the CFTC. "It will be slightly slower… But I still think that they'll still proceed."
But Yesha Yadav, associate dean at Vanderbilt University's Law School, said that the agency — even when it has five commissioners — is used to working quickly.
"The CFTC has always been quite the pioneer in speedy rulemaking," she said, "so I imagine that it's not going to slow it down too much."
Farewell to certain contracts?
Earlier this month, Selig told CNBC's "Squawk Box" the CFTC would block more contracts from platforms after the agency established a framework to determine whether event contracts are contrary to the public interest.
This final rule is a tighter measure platforms must abide by, according to Jeff Le Riche, partner at Husch Blackwell and former chief trial attorney at the CFTC.
"I thought that this was the CFTC saying 'listen you wanted to play in our sandbox? You're going to play. You're a financial company now, you're not a gambling company,'" he said.
The rule defines whether event contracts fall under war, terrorism, assassination or gaming. That framework may push the CFTC to review event contracts published on the exchanges. The agency is already scrutinizing mention markets, where traders speculate on what individuals may say during an event.
In November, the CFTC paused all markets tied to what President Donald Trump would say on Kalshi, the only U.S. regulated exchange to offer those contracts. More of those mention markets could be under scrutiny by the agency after its new rule, Le Riche said.
"I don't see the real argument for keeping those," he said, "and it's really difficult to come up with economic justifications."
The agency could go beyond its already-public distaste for mention markets. Contracts tied to the U.S.-Iran nuclear deal and Strait of Hormuz traffic may also be reviewed after the CFTC's final rule, said Davis.
This regulation is being challenged by a bipartisan coalition of 24 states, who say that its interpretation of gaming violates states' rights to regulate gambling. Despite the "final" nature of the rule, legal challenges' success could throw it out.
"Agencies are working, but with no guarantee that their work is going to be recognized in the courts," Yadav said. "The courts now are not giving hardly any deference to what the agencies are doing."
Disclosure: CNBC and Kalshi have a commercial relationship that includes customer acquisition and a minority investment.`,
    bodyJa: `Prediction markets expanded their reach in 2026 through sporting events like the FIFA World Cup and increased attention around their forecasts for the midterm elections, though it wasn't without turbulence.
This year, the first individuals accused of insider trading on the markets faced criminal charges. The industry also grappled with a series of court decisions fueling a regulatory turf war between states and the federal government.
Notional volume data suggests sports and combo markets will continue to dominate the platforms next year — the key contracts at the center of a regulatory clash between states and federal lawmakers.
Top prediction market platforms like Kalshi and Polymarket are also expected to confront fresh scrutiny from a recently elected Congress in 2027, legal and academic experts told CNBC.
Through the numbers
Combo event contracts drove volume across platforms in 2026. These offerings contain a bundle of contracts that will only pay out if every outcome is correct. The primary driver of combo volume is sports contracts.
Over 53% of Kalshi's total volume this year derived from combos, according to an analysis of monthly notional volume data from January to November published on Prediction.com. In that time, trading volume for combo markets grew over 70 times.
Those combo contracts also helped Polymarket's domestic exchange — which officially launched in May — to overtake volume on its international platform by September.
Traders mostly place mere cents on combos but any amount placed on such markets will be measured up to the total potential payout, meaning it can equate to thousands of dollars in volume because of the market makers taking the other side of the these trades. The way combos are measured can help boost total volume figures for platforms.
Outside of combos, Kalshi and Polymarket separately measure volume on binary sports contracts. Polymarket U.S. sports notional volume from January to November grew by 15 times while Kalshi's grew by 2.62 times only.
An April report from Bernstein estimated that by 2030, sports will make up just 30% of volume on prediction market platforms. There's no guarantee that sports trading will start declining next year, however.
That's partially due to their popularity, but also the nature of how often sporting events occur, said Tom Chippas, CEO of prediction market Rothera, which launched in June ahead of the World Cup.
"The calendar's lumpy for these things," he said. "It's a category that has substantially broad appeal… and there's always a sport being played."
Potential new oversight
The CFTC has played the biggest role in regulating prediction markets so far at the federal level, but the highest court in the country and U.S. legislators may enter the fray.
The U.S. Supreme Court at a Jan. 8 conference could determine if it should hear an appeal brought by New Jersey that seeks to determine who has the right to regulate sports-related event contracts: states or the federal government.
New Jersey's request comes after the Third Circuit Court of Appeals ruled in April that only the federal government has the right to regulate any type of prediction market offering, as all are event contracts which the court viewed as swaps. Other circuit courts, though, have ruled differently and said states — which argue sports-related event contracts amount to gambling — have the power to regulate these markets.
Platforms are split on whether the Supreme Court should hear the case. Kalshi argues it needs to wait, asserting the CFTC finalized a rule that alters ongoing legal arguments. Meanwhile, Crypto.com — which runs its own exchange — says the court should settle the debate now.
The court's intervention in 2027 is uncertain but no matter what Congress is expected to step up its work in these markets.
The most likely intervention will be through federal oversight by various committees. Sen. Richard Blumenthal, D-Conn., who is expected to chair the Senate's subcommittee on investigations, spoke at a Semafor event earlier this month. He said he expects industry executives will be called to testify before the new Congress.
"I think we will forge a bipartisan approach," Blumenthal said. "We're not trying to ban people from prediction markets, but the insider trading that we've seen and the potential market manipulation I think should inspire this kind of more active intervention."
He said he believes that work could extend to comprehensive legislation.
Last week, the first prediction market legislation — the Death Bets Act — was passed by the House of Representatives after receiving Senate approval in November. The measure bans CFTC-registered entities from listing contracts tied to war and death.
The Senate has also confirmed two bipartisan commissioners to join the five-member board of the CFTC, which had Chairman Michael Selig as its only commissioner.
"Having those extra layers, I think, will slow things down a little bit in terms of getting things approved and out the door," said Liz Lan Davis, partner at Davis Wright Tremaine and former chief trial attorney at the CFTC. "It will be slightly slower… But I still think that they'll still proceed."
But Yesha Yadav, associate dean at Vanderbilt University's Law School, said that the agency — even when it has five commissioners — is used to working quickly.
"The CFTC has always been quite the pioneer in speedy rulemaking," she said, "so I imagine that it's not going to slow it down too much."
Farewell to certain contracts?
Earlier this month, Selig told CNBC's "Squawk Box" the CFTC would block more contracts from platforms after the agency established a framework to determine whether event contracts are contrary to the public interest.
This final rule is a tighter measure platforms must abide by, according to Jeff Le Riche, partner at Husch Blackwell and former chief trial attorney at the CFTC.
"I thought that this was the CFTC saying 'listen you wanted to play in our sandbox? You're going to play. You're a financial company now, you're not a gambling company,'" he said.
The rule defines whether event contracts fall under war, terrorism, assassination or gaming. That framework may push the CFTC to review event contracts published on the exchanges. The agency is already scrutinizing mention markets, where traders speculate on what individuals may say during an event.
In November, the CFTC paused all markets tied to what President Donald Trump would say on Kalshi, the only U.S. regulated exchange to offer those contracts. More of those mention markets could be under scrutiny by the agency after its new rule, Le Riche said.
"I don't see the real argument for keeping those," he said, "and it's really difficult to come up with economic justifications."
The agency could go beyond its already-public distaste for mention markets. Contracts tied to the U.S.-Iran nuclear deal and Strait of Hormuz traffic may also be reviewed after the CFTC's final rule, said Davis.
This regulation is being challenged by a bipartisan coalition of 24 states, who say that its interpretation of gaming violates states' rights to regulate gambling. Despite the "final" nature of the rule, legal challenges' success could throw it out.
"Agencies are working, but with no guarantee that their work is going to be recognized in the courts," Yadav said. "The courts now are not giving hardly any deference to what the agencies are doing."
Disclosure: CNBC and Kalshi have a commercial relationship that includes customer acquisition and a minority investment.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/what-2027-has-in-store-for-prediction-markets.html",
    publishedAt: "2026-12-29T14:51:07+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "corporate-insiders-used-trusts-to-avoid-3cd67cc3",
    title: "Corporate insiders used trusts to avoid gift tax and pass at least $178 billion to heirs, study finds",
    titleJa: "Corporate insiders used trusts to avoid gift tax and pass at least $178 billion to heirs, study finds",
    summaryJa: "Grantor-retained annuity trusts let investors pass stock gains to heirs with little or no gift tax.",
    bodyOriginal: `Grantor-retained annuity trusts are one of the most powerful tools that wealthy families can use to slash their tax bills, but their savings are typically kept out of public view. A first-of-its-kind study offers a rare look at how company insiders have used GRATs to shift $830 billion in stock to heirs while reducing their tax bills by at least $178 billion over two decades.
"In my mind, a lot of gift and estate taxes have been functionally defeated, and GRATs are are one of the major reasons why," said Andrew Granato, one of the study's authors and an assistant professor at The University of Texas at Austin School of Law.
GRATs are commonly used by wealthy individuals to pass assets expected to rise in value, such as stock, to their heirs. The grantor transfers the assets to the trust in exchange for annuity payments equal to their initial value plus interest at a rate set by the IRS. If the assets appreciate faster than that rate, the excess growth can pass to beneficiaries without gift tax and outside the grantor's taxable estate.
GRATs are generally private, but when corporate executives, directors and major shareholders use company stock to fund them, the transfers can appear in regulatory filings. The New York Times estimated that Nvidia CEO Jensen Huang has avoided about $6 billion in estate taxes by putting some three million Nvidia shares in GRATs in 2016.
The study reviewed securities filings to identify stock transfers into GRATs by corporate insiders from 2003 to 2025. The researchers found at least $830 billion, in 2025 dollars, of company stock was contributed to GRATs over that period. Granato said the figure is a conservative estimate as securities filings are incomplete, do not always specify the type of trust and capture only transfers of stock in the insider's own company.
The study estimated that the GRATs formed from 2003 to early 2023 allowed beneficiaries to receive more than $178 billion free of gift tax. The trusts were funded with $653 billion in stock, meaning each dollar of contributed stock generated at least 27 cents in tax-free gifts on average.
The tax savings are likely much higher, according to study co-author Matthew Pierson, finance scholar and senior research support director at Wharton Research Data Services at the University of Pennsylvania. Since distributions to beneficiaries are not reported to the Securities and Exchange Commission, the authors modeled returns assuming that each trust lasted two years and that grantors did not use asset swaps.
In practice, Pierson said estate planners often advise grantors to replace stock with cash after a run-up in share price, locking in gains and increasing the value transferred to heirs free of gift tax. If the stock falls sharply, estate planners can replace it with cash and use the shares to start a new GRAT at the lower price, he added.
Pierson noted that the study also did not account for complex strategies that can be used to lower an asset's value for tax purposes. For example, rather than contributing stock directly to a GRAT, a shareholder can put it in a limited-liability company or a family-limited partnership and then contribute an interest in the entity, which may qualify for a valuation discount, he said.
While the number of GRATs created per year was roughly stable over time, the yearly value of assets contributed skyrocketed from just under $5 billion in 2003 to $75 billion in 2025. Granato said that strong market performance likely contributed to this growth.
The paper also found that GRAT use can be a signal of greater risk-taking at the company. In the year after high-level insiders contributed company stock to a GRAT, the firms were more likely to take actions associated with greater risk-taking, including issuing more debt and increasing leverage.
Granato said that the data does not prove that using trusts causes those decisions. For instance, an executive who already expects the company to take on more risk — and its stock to appreciate — may have more incentive to form a GRAT.
That said, GRATs can give executives an added incentive to take risks because they work like a call option on their company's stock, according to Pierson. If the shares rise above the IRS-set benchmark rate, the growth goes to the executive's heirs free of gift tax. If the shares do not outperform, the trust may transfer nothing to heirs, but the grantor generally does not incur a gift-tax cost. That asymmetry limits the downside while preserving the potential upside.
Pierson said that this does not mean that GRATs are inherently bad or should be prohibited. However, he said he believes investors deserve greater transparency into their use since trusts can reshape executives' incentives.
"Their compensation incentive structure is something that they can manipulate and something that changes. That matters for shareholders basically there's a whole level of alignment with the firm and the firm's incentives that they cannot observe," he said. "I don't think it's a stretch to argue that is material."`,
    bodyJa: `Grantor-retained annuity trusts are one of the most powerful tools that wealthy families can use to slash their tax bills, but their savings are typically kept out of public view. A first-of-its-kind study offers a rare look at how company insiders have used GRATs to shift $830 billion in stock to heirs while reducing their tax bills by at least $178 billion over two decades.
"In my mind, a lot of gift and estate taxes have been functionally defeated, and GRATs are are one of the major reasons why," said Andrew Granato, one of the study's authors and an assistant professor at The University of Texas at Austin School of Law.
GRATs are commonly used by wealthy individuals to pass assets expected to rise in value, such as stock, to their heirs. The grantor transfers the assets to the trust in exchange for annuity payments equal to their initial value plus interest at a rate set by the IRS. If the assets appreciate faster than that rate, the excess growth can pass to beneficiaries without gift tax and outside the grantor's taxable estate.
GRATs are generally private, but when corporate executives, directors and major shareholders use company stock to fund them, the transfers can appear in regulatory filings. The New York Times estimated that Nvidia CEO Jensen Huang has avoided about $6 billion in estate taxes by putting some three million Nvidia shares in GRATs in 2016.
The study reviewed securities filings to identify stock transfers into GRATs by corporate insiders from 2003 to 2025. The researchers found at least $830 billion, in 2025 dollars, of company stock was contributed to GRATs over that period. Granato said the figure is a conservative estimate as securities filings are incomplete, do not always specify the type of trust and capture only transfers of stock in the insider's own company.
The study estimated that the GRATs formed from 2003 to early 2023 allowed beneficiaries to receive more than $178 billion free of gift tax. The trusts were funded with $653 billion in stock, meaning each dollar of contributed stock generated at least 27 cents in tax-free gifts on average.
The tax savings are likely much higher, according to study co-author Matthew Pierson, finance scholar and senior research support director at Wharton Research Data Services at the University of Pennsylvania. Since distributions to beneficiaries are not reported to the Securities and Exchange Commission, the authors modeled returns assuming that each trust lasted two years and that grantors did not use asset swaps.
In practice, Pierson said estate planners often advise grantors to replace stock with cash after a run-up in share price, locking in gains and increasing the value transferred to heirs free of gift tax. If the stock falls sharply, estate planners can replace it with cash and use the shares to start a new GRAT at the lower price, he added.
Pierson noted that the study also did not account for complex strategies that can be used to lower an asset's value for tax purposes. For example, rather than contributing stock directly to a GRAT, a shareholder can put it in a limited-liability company or a family-limited partnership and then contribute an interest in the entity, which may qualify for a valuation discount, he said.
While the number of GRATs created per year was roughly stable over time, the yearly value of assets contributed skyrocketed from just under $5 billion in 2003 to $75 billion in 2025. Granato said that strong market performance likely contributed to this growth.
The paper also found that GRAT use can be a signal of greater risk-taking at the company. In the year after high-level insiders contributed company stock to a GRAT, the firms were more likely to take actions associated with greater risk-taking, including issuing more debt and increasing leverage.
Granato said that the data does not prove that using trusts causes those decisions. For instance, an executive who already expects the company to take on more risk — and its stock to appreciate — may have more incentive to form a GRAT.
That said, GRATs can give executives an added incentive to take risks because they work like a call option on their company's stock, according to Pierson. If the shares rise above the IRS-set benchmark rate, the growth goes to the executive's heirs free of gift tax. If the shares do not outperform, the trust may transfer nothing to heirs, but the grantor generally does not incur a gift-tax cost. That asymmetry limits the downside while preserving the potential upside.
Pierson said that this does not mean that GRATs are inherently bad or should be prohibited. However, he said he believes investors deserve greater transparency into their use since trusts can reshape executives' incentives.
"Their compensation incentive structure is something that they can manipulate and something that changes. That matters for shareholders basically there's a whole level of alignment with the firm and the firm's incentives that they cannot observe," he said. "I don't think it's a stretch to argue that is material."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/executives-passed-178-billion-to-heirs-tax-free-using-trusts-new-study.html",
    publishedAt: "2026-12-29T14:12:06+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "starbucks-to-test-new-food-items-in-2027-c2095a96",
    title: "Starbucks to test new food items in 2027 as turnaround gains steam",
    titleJa: "Starbucks to test new food items in 2027 as turnaround gains steam",
    summaryJa: "Starbucks plans to test new food in 2027, with pizza-inspired bites, bakery items and breakfast sandwich updates on the list.",
    bodyOriginal: `Starbucks has big plans for its food menu.
The coffee giant said Tuesday that in fiscal 2027 it will test a range of new offerings, from pizza-inspired bites to updated breakfast sandwiches, as part of the latest stage in Starbucks' growth plan.
While Starbucks' drinks represent most of its sales, the company's food business also plays an important role. Food accounts for about $6 billion in annual revenue for Starbucks' North American business, according to the company. Thanks to items like cake pops and egg bites, food represents about a quarter of sales for its U.S. company-operated cafes.
Under CEO Brian Niccol, the coffee giant has embarked on a turnaround for its U.S. business. When he took the reins of the company more than two years ago, the chain's U.S. cafes were dealing with a sales slump as customers ditched Starbucks for inexpensive at-home coffee or trendy upstarts, including Dutch Bros.
The company's "Back to Starbucks" strategy initially focused on making its cafes more welcoming, sharpening its marketing and improving the customer experience. The turnaround has taken hold, and its U.S. same-store sales have shown improvement. In its most recent fiscal quarter, the company reported domestic same-store sales growth of 7.7%.
Looking to fiscal 2027, Starbucks is projecting North American same-store sales growth of 4%, fueled in part by food innovation, as well as its drinks, delivery and improved hospitality.
New grilled cheese, muffins and more
Recently, Starbucks has taken aim at its food, which is sometimes viewed as underwhelming by its customers. The company is trying to convince customers to add snacks and sandwiches to their orders, boosting the average check and same-store sales growth.
"We're getting to the place where we really want the menu to feel curated, and we really want to make sure that we're innovating in what I would call depth, not necessarily breadth," Dana Pellicano, Starbucks' senior vice president of global menu experience, told CNBC.
In fiscal 2026, the company introduced new snacks like protein balls, more premium options and a refreshed bakery lineup, including a Dubai Chocolate Bite. The recent changes to its food and pastry case have driven increased food purchases, particularly in the afternoon, Niccol said on the company's earnings conference call in late October.
Starbucks' Braised Short Rib Grilled Cheese is an easy example of the company's food strategy. The limited-time menu item, which made its debut during the holiday season, is an elevated version of the chain's Sourdough Grilled Cheese. Customer reactions and sales of the seasonal sandwich have bolstered the company's confidence in the strategy, and more grilled cheese sandwich options will follow in early 2027.
Likewise, Starbucks plans to build off of existing successful food items, like its popular egg bites and pockets. The company will test a range of savory new bites and flavors for its existing lines. In 2026, Starbucks tested Mini Everything Bagels, filled with cream cheese, in Texas.
"We're not trying to be the lunch space," Pellicano said. "We know that for lunch, people will want a more significant and substantive meal."
Its bakery case will also test new varieties of existing cookies and muffins, including the Chocolate Chunk Cookie, Double Chocolate Brownie Cookie and the Cinnamon Coffee Cake Muffin.
Later in 2027, the company will try out new twists on its breakfast sandwiches. Those upgrades will include new types of bread, crispier bacon and new protein and vegetarian options, Starbucks said.
Additionally, Starbucks plans to expand its seasonal food innovation, with new limited-time flavors. Its afternoon offerings will change. Beyond new savory bites, the chain will offer dips and new packaged snacks from emerging brands.
Starbucks is the latest company to explore upgrading the quality of its food to entice customers. Other restaurant companies, including Chili's and Wendy's, have recently shared plans to improve their food as diners have become more choosy about where they eat and how much they spend.`,
    bodyJa: `Starbucks has big plans for its food menu.
The coffee giant said Tuesday that in fiscal 2027 it will test a range of new offerings, from pizza-inspired bites to updated breakfast sandwiches, as part of the latest stage in Starbucks' growth plan.
While Starbucks' drinks represent most of its sales, the company's food business also plays an important role. Food accounts for about $6 billion in annual revenue for Starbucks' North American business, according to the company. Thanks to items like cake pops and egg bites, food represents about a quarter of sales for its U.S. company-operated cafes.
Under CEO Brian Niccol, the coffee giant has embarked on a turnaround for its U.S. business. When he took the reins of the company more than two years ago, the chain's U.S. cafes were dealing with a sales slump as customers ditched Starbucks for inexpensive at-home coffee or trendy upstarts, including Dutch Bros.
The company's "Back to Starbucks" strategy initially focused on making its cafes more welcoming, sharpening its marketing and improving the customer experience. The turnaround has taken hold, and its U.S. same-store sales have shown improvement. In its most recent fiscal quarter, the company reported domestic same-store sales growth of 7.7%.
Looking to fiscal 2027, Starbucks is projecting North American same-store sales growth of 4%, fueled in part by food innovation, as well as its drinks, delivery and improved hospitality.
New grilled cheese, muffins and more
Recently, Starbucks has taken aim at its food, which is sometimes viewed as underwhelming by its customers. The company is trying to convince customers to add snacks and sandwiches to their orders, boosting the average check and same-store sales growth.
"We're getting to the place where we really want the menu to feel curated, and we really want to make sure that we're innovating in what I would call depth, not necessarily breadth," Dana Pellicano, Starbucks' senior vice president of global menu experience, told CNBC.
In fiscal 2026, the company introduced new snacks like protein balls, more premium options and a refreshed bakery lineup, including a Dubai Chocolate Bite. The recent changes to its food and pastry case have driven increased food purchases, particularly in the afternoon, Niccol said on the company's earnings conference call in late October.
Starbucks' Braised Short Rib Grilled Cheese is an easy example of the company's food strategy. The limited-time menu item, which made its debut during the holiday season, is an elevated version of the chain's Sourdough Grilled Cheese. Customer reactions and sales of the seasonal sandwich have bolstered the company's confidence in the strategy, and more grilled cheese sandwich options will follow in early 2027.
Likewise, Starbucks plans to build off of existing successful food items, like its popular egg bites and pockets. The company will test a range of savory new bites and flavors for its existing lines. In 2026, Starbucks tested Mini Everything Bagels, filled with cream cheese, in Texas.
"We're not trying to be the lunch space," Pellicano said. "We know that for lunch, people will want a more significant and substantive meal."
Its bakery case will also test new varieties of existing cookies and muffins, including the Chocolate Chunk Cookie, Double Chocolate Brownie Cookie and the Cinnamon Coffee Cake Muffin.
Later in 2027, the company will try out new twists on its breakfast sandwiches. Those upgrades will include new types of bread, crispier bacon and new protein and vegetarian options, Starbucks said.
Additionally, Starbucks plans to expand its seasonal food innovation, with new limited-time flavors. Its afternoon offerings will change. Beyond new savory bites, the chain will offer dips and new packaged snacks from emerging brands.
Starbucks is the latest company to explore upgrading the quality of its food to entice customers. Other restaurant companies, including Chili's and Wendy's, have recently shared plans to improve their food as diners have become more choosy about where they eat and how much they spend.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/starbucks-2027-food-menu-tests.html",
    publishedAt: "2026-12-29T14:03:05+00:00",
    category: "マクロ経済",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    readTime: 10,
  },
  {
    id: "discount-retailer-poundstretcher-on-brin-fa5eaba4",
    title: "Discount retailer Poundstretcher on brink of administration",
    titleJa: "Discount retailer Poundstretcher on brink of administration",
    summaryJa: "The firm now has 10 business days of breathing room from its creditors as efforts continue to find a new owner.",
    bodyOriginal: `Discount retailer Poundstretcher on brink of administration
- Published
The discount British retailer Poundstretcher has filed a notice of intention to appoint administrators.
The company, which employs around 3,000 staff, says its made the decision "with the full support" of its shareholder, US investment firm Fortress Investment Group.
It gives the business 10 working days of breathing room from its creditors as efforts continue to find a new owner.
It comes weeks after rival discount chain Poundland was rescued in a last-minute deal by Blackburn-based property investor Salim Patel, saving 10,500 jobs.
Poundstretcher has about 300 shops and approximately 3,000 staff across the business, which also includes its distribution centre and head office based in Leicestershire.
A source close to the High Street retailer said on Monday the chain is "definitely stressed" and "focus is on a sale" with working continuing over the Christmas period.
The sales process and administration process could happen in parallel.
In a statement Poundstretcher said: "This is not a decision the board has taken lightly.
"Like many high street retailers, Poundstretcher has faced significant headwinds over the past year.
"The board remains focused on protecting stores and jobs and the sale process is ongoing.
"Our stores remain open as usual, and we thank our colleagues and customers for their incredible and continued support."
Discount retailer Poundstretcher up for sale, boss tells staff
- Published1 December
Fortress put Poundstretcher up for sale in early December. At the time, Poundstretcher's boss Andy Atkinson warned the retailer was facing "significant pressures" including rising costs and weaker household spending.
Poundstretcher's difficulties have included being unable to pay its business rates, its PAYE and VAT liabilities, as well as the cost of living crisis damaging a business with very small profit margins.
It is understood those pressures have intensified because of the troubles of rival Poundland.
The spillover has meant that that Poundstretcher has had difficulties securing stock from suppliers who have been requesting payment on delivery rather than the usual 30, 60 or 90 day credit.
It has been described as a situation that "can get worse pretty quickly" as it can create difficulties with getting goods into store to sell.
This has exacerbated cashflow difficulties at Poundstretcher, which has been suffering as a result of a combination of factors, including the cost of living crisis which has been particularly acutely felt at the discount end of the retail landscape.
In its latest financial results, Poundstretcher reported losses of £43.8m during its 15-month reporting period to the end of June.
In June Fortress staved off administration by securing court approval for a restructuring plan that saw the company slash the rent payments on many of its stores and the owners writing off £8.9m of debt it was owed by the company.
Its turnaround plan also saw it introduce more branded products onto shop shelves in a bid to attract customers.
Fortress, which owns other UK High Street brands such as Majestic Wine and Curzon Cinemas, had initially expressed an interest in buying a number of Poundland stores when it fell into administration in November.
Fortress quickly abandoned those plans in favour of selling Poundstretcher, which it has owned since 2024.
There are a number of bids on the table but some are said to lacking financial credibility.
Fortress has offered to write off the chain's debts as part of any rescue deal.
Related topics
- Published17 December`,
    bodyJa: `Discount retailer Poundstretcher on brink of administration
- Published
The discount British retailer Poundstretcher has filed a notice of intention to appoint administrators.
The company, which employs around 3,000 staff, says its made the decision "with the full support" of its shareholder, US investment firm Fortress Investment Group.
It gives the business 10 working days of breathing room from its creditors as efforts continue to find a new owner.
It comes weeks after rival discount chain Poundland was rescued in a last-minute deal by Blackburn-based property investor Salim Patel, saving 10,500 jobs.
Poundstretcher has about 300 shops and approximately 3,000 staff across the business, which also includes its distribution centre and head office based in Leicestershire.
A source close to the High Street retailer said on Monday the chain is "definitely stressed" and "focus is on a sale" with working continuing over the Christmas period.
The sales process and administration process could happen in parallel.
In a statement Poundstretcher said: "This is not a decision the board has taken lightly.
"Like many high street retailers, Poundstretcher has faced significant headwinds over the past year.
"The board remains focused on protecting stores and jobs and the sale process is ongoing.
"Our stores remain open as usual, and we thank our colleagues and customers for their incredible and continued support."
Discount retailer Poundstretcher up for sale, boss tells staff
- Published1 December
Fortress put Poundstretcher up for sale in early December. At the time, Poundstretcher's boss Andy Atkinson warned the retailer was facing "significant pressures" including rising costs and weaker household spending.
Poundstretcher's difficulties have included being unable to pay its business rates, its PAYE and VAT liabilities, as well as the cost of living crisis damaging a business with very small profit margins.
It is understood those pressures have intensified because of the troubles of rival Poundland.
The spillover has meant that that Poundstretcher has had difficulties securing stock from suppliers who have been requesting payment on delivery rather than the usual 30, 60 or 90 day credit.
It has been described as a situation that "can get worse pretty quickly" as it can create difficulties with getting goods into store to sell.
This has exacerbated cashflow difficulties at Poundstretcher, which has been suffering as a result of a combination of factors, including the cost of living crisis which has been particularly acutely felt at the discount end of the retail landscape.
In its latest financial results, Poundstretcher reported losses of £43.8m during its 15-month reporting period to the end of June.
In June Fortress staved off administration by securing court approval for a restructuring plan that saw the company slash the rent payments on many of its stores and the owners writing off £8.9m of debt it was owed by the company.
Its turnaround plan also saw it introduce more branded products onto shop shelves in a bid to attract customers.
Fortress, which owns other UK High Street brands such as Majestic Wine and Curzon Cinemas, had initially expressed an interest in buying a number of Poundland stores when it fell into administration in November.
Fortress quickly abandoned those plans in favour of selling Poundstretcher, which it has owned since 2024.
There are a number of bids on the table but some are said to lacking financial credibility.
Fortress has offered to write off the chain's debts as part of any rescue deal.
Related topics
- Published17 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cq999y8ezkxxo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-29T13:21:02+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/cc69/live/c4e5d310-02bc-11f2-8f7a-674c63c71558.jpg",
    readTime: 9,
  },
  {
    id: "trump-says-u-s-has-total-control-of-horm-6e03144c",
    title: "Trump says U.S. has 'total control' of Hormuz as Iran questions Washington's commitment to talks",
    titleJa: "Trump says U.S. has 'total control' of Hormuz as Iran questions Washington's commitment to talks",
    summaryJa: "Dozens of vessels were attacked in and around Hormuz from Dec. 14. Iran says direct talks hinge on Washington meeting its demands.",
    bodyOriginal: `President Donald Trump said Monday that the U.S. had gained "total control" of the Strait of Hormuz, as maritime authorities continued to report attacks on ships in and around the key oil shipping route.
Trump told reporters at Mar-a-Lago in Florida that Iran was in its "final period" and that the U.S. was waiting to see what Tehran would do next.
"We have total control of the Hormuz Strait. We're taking out more oil now than we did before the war started," Trump said.
Meanwhile, Iran's Revolutionary Guard Navy on Tuesday said three oil tankers struck mines in the strait, leading to "explosions and intense fires," as reported by the Iranian state media Tasnim News Agency.
The Guard's Navy said that one of these tankers was located north of Port Khasab, while the other two were west of the strait. It added that the tankers struck naval mines while under the "aerial cover of U.S. military fighter jets."
Separately, United Kingdom Maritime Trade Operations issued four alerts on reported attacks involving tankers in the strait since Sunday.
At least 13 vessels, mostly oil tankers, were reported attacked in and around the strait from Dec. 14 to 20, the highest weekly tally since the war began in February, according to the BBC.
Trump said the U.S. was "not fighting now with Iran" and added, "We haven't fought for months."
U.S. Central Command said separately that its forces destroyed an Iranian sea drone Monday that it suspected was attempting to lay mines in the strait. Washington continues to blockade Iranian ports.
"We're not going to let any oil go through the Strait of Hormuz, no oil," Trump said.
Iranian Foreign Ministry spokesperson Esmail Baghaei confirmed Monday that Tehran had received a U.S. proposal for direct talks through intermediaries earlier this month.
Baghaei said Iran would not negotiate unless Washington addressed U.S. sanctions and the naval blockade. He urged the U.S. to "demonstrate its seriousness regarding diplomacy."
Axios reported Sunday that Vice President JD Vance and Treasury Secretary Scott Bessent sent the message to break the diplomatic stalemate and prevent further escalation. The message was dated Dec. 5 and delivered around Dec. 10, according to the report.
Following the U.S. midterm elections, Trump said renewed strikes against Iran were "highly unlikely" if talks with Tehran made progress. On Dec. 22, after meeting Israeli Prime Minister Gadi Eisenkot, Trump said there was "no immediate plan" for new military action against Iran.
Security analysts have warned that Iran could escalate its attacks on shipping in the region as the U.S. naval blockade squeezes its oil revenue.`,
    bodyJa: `President Donald Trump said Monday that the U.S. had gained "total control" of the Strait of Hormuz, as maritime authorities continued to report attacks on ships in and around the key oil shipping route.
Trump told reporters at Mar-a-Lago in Florida that Iran was in its "final period" and that the U.S. was waiting to see what Tehran would do next.
"We have total control of the Hormuz Strait. We're taking out more oil now than we did before the war started," Trump said.
Meanwhile, Iran's Revolutionary Guard Navy on Tuesday said three oil tankers struck mines in the strait, leading to "explosions and intense fires," as reported by the Iranian state media Tasnim News Agency.
The Guard's Navy said that one of these tankers was located north of Port Khasab, while the other two were west of the strait. It added that the tankers struck naval mines while under the "aerial cover of U.S. military fighter jets."
Separately, United Kingdom Maritime Trade Operations issued four alerts on reported attacks involving tankers in the strait since Sunday.
At least 13 vessels, mostly oil tankers, were reported attacked in and around the strait from Dec. 14 to 20, the highest weekly tally since the war began in February, according to the BBC.
Trump said the U.S. was "not fighting now with Iran" and added, "We haven't fought for months."
U.S. Central Command said separately that its forces destroyed an Iranian sea drone Monday that it suspected was attempting to lay mines in the strait. Washington continues to blockade Iranian ports.
"We're not going to let any oil go through the Strait of Hormuz, no oil," Trump said.
Iranian Foreign Ministry spokesperson Esmail Baghaei confirmed Monday that Tehran had received a U.S. proposal for direct talks through intermediaries earlier this month.
Baghaei said Iran would not negotiate unless Washington addressed U.S. sanctions and the naval blockade. He urged the U.S. to "demonstrate its seriousness regarding diplomacy."
Axios reported Sunday that Vice President JD Vance and Treasury Secretary Scott Bessent sent the message to break the diplomatic stalemate and prevent further escalation. The message was dated Dec. 5 and delivered around Dec. 10, according to the report.
Following the U.S. midterm elections, Trump said renewed strikes against Iran were "highly unlikely" if talks with Tehran made progress. On Dec. 22, after meeting Israeli Prime Minister Gadi Eisenkot, Trump said there was "no immediate plan" for new military action against Iran.
Security analysts have warned that Iran could escalate its attacks on shipping in the region as the U.S. naval blockade squeezes its oil revenue.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/us-trump-iran-war-oil.html",
    publishedAt: "2026-12-29T13:00:11+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 7,
  },
  {
    id: "the-year-s-most-popular-moneyist-letter-25d6f6fc",
    title: "The year’s most popular Moneyist letter came from a Walmart worker in his 70s",
    titleJa: "The year’s most popular Moneyist letter came from a Walmart worker in his 70s",
    summaryJa: "Other popular letters concerned the future of Social Security and a marital dispute over an $8,000 trip to Italy.",
    bodyOriginal: `Other popular letters concerned the future of Social Security and a marital dispute over an $8,000 trip to Italy.`,
    bodyJa: `Other popular letters concerned the future of Social Security and a marital dispute over an $8,000 trip to Italy.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/the-most-popular-moneyist-column-of-2026-came-from-a-man-in-his-70s-working-at-walmart-f471edcb?mod=mw_rss_topstories",
    publishedAt: "2026-12-29T01:30:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-88436405",
    readTime: 2,
  },
  {
    id: "the-iran-war-tested-crypto-here-s-how-du-676ad6a7",
    title: "The Iran war tested crypto. Here's how Dubai and bitcoin fared",
    titleJa: "The Iran war tested crypto. Here's how Dubai and bitcoin fared",
    summaryJa: "The Iran war disrupted Dubai's crypto industry, but exchange flows recovered within weeks. Oil prices and U.S. sanctions could shape what happens in 2027.",
    bodyOriginal: `When Iran retaliated against U.S. and Israeli strikes in late February, it reached some of Dubai's best-known landmarks. Dubai International Airport sustained damage, and falling debris started fires at the Burj Al Arab hotel and a berth at Jebel Ali Port.
Dubai had spent decades building a reputation as a safe haven in a volatile region. More recently, it had become a crypto hub. For an industry built around moving money across borders. The war raised the question: Would some of that business shift to Singapore or Hong Kong?
Nearly 10 months on, Marex strategist Ilan Solot said he had seen no conclusive evidence of a sustained shift in crypto activity from the United Arab Emirates to either Asian hub.
Crypto wallet addresses don't identify their owners' nationality, he said, so "there is no way to literally measure" flows from one country to another.
During Gulf business hours in the first week of the war, stablecoin deposits exceeded withdrawals by about $1.3 billion on exchanges tracked by crypto trading technology firm Talos. The firm interpreted that as a sign traders were getting ready to buy.
Talos could not determine where those traders were based and found no increase in Singapore dollar trading volume that week.
In Iran, the war's effect was clearer. The number of bitcoin transactions within the country fell about 80% when the government imposed its wartime internet blackout, then recovered to more than three-quarters of their earlier level by the time it ended, according to Chainalysis.
Stablecoin transfers into Iran recovered faster, surpassing their earlier level after the April 7 ceasefire while the blackout was still in place. Recipients can receive transfers while offline, though users need internet access to withdraw.
That recovery faces another test in 2027. The U.S. Treasury sanctioned four Iranian crypto exchanges in June, including Nobitex, the country's largest.
Bitcoin's tests
Bitcoin was already trading when the U.S. and Israel launched their first strikes on Feb. 28. It fell to about $63,000 that weekend, before recovering to about $69,100 by the end of Monday, according to Coin Metrics, which is owned by Talos.
With major stock and oil markets closed, bitcoin was one of the assets traders could sell immediately to cut risk, Solot said. In moments like that, he said, "liquidity becomes a curse."
"The grade has been mixed, in terms of pass or failure, especially for bitcoin," Solot said, adding that the token "didn't prove itself to be a store of value in the sense that many would have liked it to be."
Solot saw a stronger case for decentralized finance and the infrastructure used to move and settle assets on blockchains. A more polarized and fragmented world, he said, has strengthened the case for an "alternative financial landscape."
By Dec. 29, bitcoin was trading around $49,000, after investor concerns about quantum computing weighed on the cryptocurrency's fortunes.
Dubai's crypto return
The strikes disrupted Dubai's crypto conference calendar. TOKEN2049 postponed its 2026 Dubai conference to April 2027, citing regional uncertainty and its impact on safety, travel and logistics. Organizers offered ticket holders the option to transfer to the Singapore conference in October.
By late April, Dubai was hosting crypto events again. ZIGChain held its second annual summit at the Meydan Hotel on April 28, the organizer said.
Kelly Ye, head of research at Talos, said many of her contacts in Dubai's crypto industry who left during the strikes appeared to have returned.
By late March, Talos also found that flows on the exchanges it tracked returned to their 2025-26 range, while "later moves such as Binance's BTC outflows in September and October were larger."
"Maybe people were more impacted than actual flows," Solot said. Crypto businesses built around digital wallets can operate without "a gigantic physical footprint," he added, making the sector "more resilient by nature because it's so virtual."
Elsewhere in the UAE, the Abu Dhabi Securities Exchange cross-listed the Grayscale Bitcoin Trust ETF and the Grayscale Ethereum Staking ETF on Dec. 9, the first digital asset ETFs to trade on the exchange. Both funds already traded on NYSE Arca.
Still, Solot said a prolonged conflict could shape where firms put their next office or investment. A company could keep its UAE operations and give Singapore or Hong Kong more weight when deciding where to expand.
Sanctions and oil
The U.S. Treasury sanctioned Nobitex, Iran's largest crypto exchange, and three other Iranian exchanges in June. In August, it broadened its authority to sanction people and companies operating in Iran's digital asset sector.
Ari Redbord, global head of policy at blockchain analytics firm TRM Labs, expects further U.S. action in the first half of 2027. He said demand in Iran for access to dollars and ways to settle cross-border payments would persist.
"Each designation changes the shape of the activity without ending it," Redbord said.
For bitcoin investors, Solot said oil shipments are worth watching. Another disruption could push up energy prices and add to inflation pressure. The Federal Reserve raised its benchmark rate by a quarter percentage point in December, to a range of 4% to 4.25%.
If oil keeps flowing and the conflict doesn't escalate, Solot said it's "all eyes on the Fed."`,
    bodyJa: `When Iran retaliated against U.S. and Israeli strikes in late February, it reached some of Dubai's best-known landmarks. Dubai International Airport sustained damage, and falling debris started fires at the Burj Al Arab hotel and a berth at Jebel Ali Port.
Dubai had spent decades building a reputation as a safe haven in a volatile region. More recently, it had become a crypto hub. For an industry built around moving money across borders. The war raised the question: Would some of that business shift to Singapore or Hong Kong?
Nearly 10 months on, Marex strategist Ilan Solot said he had seen no conclusive evidence of a sustained shift in crypto activity from the United Arab Emirates to either Asian hub.
Crypto wallet addresses don't identify their owners' nationality, he said, so "there is no way to literally measure" flows from one country to another.
During Gulf business hours in the first week of the war, stablecoin deposits exceeded withdrawals by about $1.3 billion on exchanges tracked by crypto trading technology firm Talos. The firm interpreted that as a sign traders were getting ready to buy.
Talos could not determine where those traders were based and found no increase in Singapore dollar trading volume that week.
In Iran, the war's effect was clearer. The number of bitcoin transactions within the country fell about 80% when the government imposed its wartime internet blackout, then recovered to more than three-quarters of their earlier level by the time it ended, according to Chainalysis.
Stablecoin transfers into Iran recovered faster, surpassing their earlier level after the April 7 ceasefire while the blackout was still in place. Recipients can receive transfers while offline, though users need internet access to withdraw.
That recovery faces another test in 2027. The U.S. Treasury sanctioned four Iranian crypto exchanges in June, including Nobitex, the country's largest.
Bitcoin's tests
Bitcoin was already trading when the U.S. and Israel launched their first strikes on Feb. 28. It fell to about $63,000 that weekend, before recovering to about $69,100 by the end of Monday, according to Coin Metrics, which is owned by Talos.
With major stock and oil markets closed, bitcoin was one of the assets traders could sell immediately to cut risk, Solot said. In moments like that, he said, "liquidity becomes a curse."
"The grade has been mixed, in terms of pass or failure, especially for bitcoin," Solot said, adding that the token "didn't prove itself to be a store of value in the sense that many would have liked it to be."
Solot saw a stronger case for decentralized finance and the infrastructure used to move and settle assets on blockchains. A more polarized and fragmented world, he said, has strengthened the case for an "alternative financial landscape."
By Dec. 29, bitcoin was trading around $49,000, after investor concerns about quantum computing weighed on the cryptocurrency's fortunes.
Dubai's crypto return
The strikes disrupted Dubai's crypto conference calendar. TOKEN2049 postponed its 2026 Dubai conference to April 2027, citing regional uncertainty and its impact on safety, travel and logistics. Organizers offered ticket holders the option to transfer to the Singapore conference in October.
By late April, Dubai was hosting crypto events again. ZIGChain held its second annual summit at the Meydan Hotel on April 28, the organizer said.
Kelly Ye, head of research at Talos, said many of her contacts in Dubai's crypto industry who left during the strikes appeared to have returned.
By late March, Talos also found that flows on the exchanges it tracked returned to their 2025-26 range, while "later moves such as Binance's BTC outflows in September and October were larger."
"Maybe people were more impacted than actual flows," Solot said. Crypto businesses built around digital wallets can operate without "a gigantic physical footprint," he added, making the sector "more resilient by nature because it's so virtual."
Elsewhere in the UAE, the Abu Dhabi Securities Exchange cross-listed the Grayscale Bitcoin Trust ETF and the Grayscale Ethereum Staking ETF on Dec. 9, the first digital asset ETFs to trade on the exchange. Both funds already traded on NYSE Arca.
Still, Solot said a prolonged conflict could shape where firms put their next office or investment. A company could keep its UAE operations and give Singapore or Hong Kong more weight when deciding where to expand.
Sanctions and oil
The U.S. Treasury sanctioned Nobitex, Iran's largest crypto exchange, and three other Iranian exchanges in June. In August, it broadened its authority to sanction people and companies operating in Iran's digital asset sector.
Ari Redbord, global head of policy at blockchain analytics firm TRM Labs, expects further U.S. action in the first half of 2027. He said demand in Iran for access to dollars and ways to settle cross-border payments would persist.
"Each designation changes the shape of the activity without ending it," Redbord said.
For bitcoin investors, Solot said oil shipments are worth watching. Another disruption could push up energy prices and add to inflation pressure. The Federal Reserve raised its benchmark rate by a quarter percentage point in December, to a range of 4% to 4.25%.
If oil keeps flowing and the conflict doesn't escalate, Solot said it's "all eyes on the Fed."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/29/dubai-crypto-iran-war-bitcoin.html",
    publishedAt: "2026-12-29T00:21:14+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "hasina-s-foiled-homecoming-tests-india-s-d4d7883a",
    title: "Hasina's foiled homecoming tests India's gamble on Bangladesh",
    titleJa: "Hasina's foiled homecoming tests India's gamble on Bangladesh",
    summaryJa: "Hasina’s failed homecoming exposes India’s risky bet on the Awami League and strains ties with Dhaka.",
    bodyOriginal: `Hasina's foiled homecoming tests India's gamble on Bangladesh
- Published
India has a Bangladesh problem again.
Just when there were tentative signs of a reset with Dhaka, Sheikh Hasina's dramatic attempt to return home has threatened to derail it.
The ousted prime minister failed to cross the border on Monday, but managed to turn what might have been a question of extradition and accountability into a political spectacle - with India, once again, at its centre.
Standing at the Petrapole border crossing in India, Hasina spoke to reporters twice, demanding: "Why can I not be allowed to enter my own country?"
The 79-year-old, who fled to India in August 2024 after a student-led uprising ended her 15-year rule, returned to the Indian side after the attempted crossing failed.
But she had made her point. Her son, Sajeeb Wazed, subsequently told Reuters that another attempt was unlikely, external until Bangladesh's government changed.
The political significance of the episode lies less in the failed crossing than in the change of narrative.
Hasina, sentenced to death in absentia for crimes against humanity over her government's deadly crackdown on protesters, has recast herself as a leader denied the right to return home.
The UN estimates that as many as 1,400 people were killed, mostly by security forces, during the uprising. Hasina rejects the conviction as politically motivated, while her trial raised questions about due process. Bangladesh, where her Awami League party is banned, says she will be arrested if she returns and has repeatedly sought her extradition from India.
Yet the border drama has given her a fresh political platform.
"We've seen multiple mass uprisings in recent years with unpopular leaders ousted. What makes the Bangladesh case unique is how a chastened leader bounced back so quickly to try to return. It doesn't usually work that way," Michael Kugelman, a senior fellow for South Asia at the Atlantic Council, told the BBC.
Perhaps the more difficult question is what India hoped to achieve.
Delhi has offered no public explanation of the episode. Claims that Indian agencies scripted the drama remain unsubstantiated. But Hasina has lived in India since fleeing Dhaka, and the spectacle has inevitably drawn attention to the political space she continues to enjoy there, despite Bangladesh's demands for her extradition.
Avinash Paliwal, a scholar of South Asian politics at SOAS University of London, cautions against describing Hasina's foiled homecoming as "unprecedented".
"India has hosted Sheikh Hasina in exile before and helped curate her homecoming. What is unprecedented is Dhaka's measures to stop her from crossing the border. It has put Dhaka under immense pressure about next steps and what to do with the Awami League as a political party," Paliwal told the BBC.
India had sheltered Hasina in exile from 1975 to 1981, following the assassination of her father, Sheikh Mujibur Rahman, before she returned to Bangladesh.
For Sreeradha Datta, a specialist in India-Bangladesh relations, the political outcome has been striking.
"India has turned an accused person into a hero. That is perhaps its biggest gain from this episode," she says. "The narrative has changed completely."
Hasina can now claim she is willing to face even a death sentence, while portraying the government in Dhaka as unwilling to let her return.
"She says she isn't afraid of the death sentence. That will make headlines everywhere. India has handed her a powerful political platform," Datta says.
In the process, she argues, Hasina has managed to look politically bigger than Tarique Rahman, Bangladesh's new prime minister.
That is an uncomfortable development for Rahman's governing Bangladesh Nationalist Party (BNP).
Having emerged from years of political exclusion under Hasina, the party might have expected to dominate the post-uprising landscape.
Instead, it has found itself reacting to her manoeuvres. "The BNP has been caught completely unprepared. It didn't expect Hasina to turn up, and now it has helped make a hero out of someone it considers a fugitive," Datta says. "I don't understand why the BNP didn't take the bait."
But the immediate risks are more serious than a political embarrassment.
Dhaka has warned that Hasina would be arrested on arrival. Allowing her to return could trigger unrest among parties and constituencies that demand accountability for the crackdown. Arresting her would raise difficult questions about her safety and the implementation of the death sentence.
Paliwal sees a further danger. A crackdown on Awami League cadres could deepen the cycle of confrontation rather than contain it.
"The trigger for further unrest is very real and chances are high. Dhaka is likely to crack down against Awami League cadre harder and thus sow the seeds for an equally violent resistance," he says.
Delhi's interest, Paliwal argues, is not confined to Hasina or her family. It wants the Awami League to return to mainstream national politics and is keen to prevent its political extinction.
"A Dhaka without Awami League as a political force is viewed as a national security risk by Delhi.
"From an Indian standpoint, it is better to use its influence to make this happen instead of having to deal with an unfriendly, right-wing Islamist coalition of parties in Bangladesh. This is a consensus issue in India across its political spectrum. The risk of making the BNP government more adversarial is less than an Awami League wipeout."
For India, the immediate calculation is also shaped by security.
Keeping Hasina on its soil avoids the risks of handing her over to a government that has promised to execute her.
Kugelman says India would want assurances that, if she returned, she would be taken promptly to a safe place, with limited risk of violence.
"India appears to be prioritising its close relationship with Hasina over its important relationship with Bangladesh. Delhi's view is clearly that Hasina is not a fugitive and that on Indian soil she'll be treated as a respected guest - and afforded the freedoms given to the trusted friend that she is."
That is a potentially expensive choice.
For one thing, India has an entire country to engage with, not just one former prime minister. The episode risks reinforcing the perception in Dhaka that Delhi remains invested in the political fortunes of the Awami League rather than accepting Bangladesh's changed political landscape.
"If India chooses to place all its eggs in this one leaky basket, it will be making a blunder of monumental and historic proportions," noted Zafar Sobhan, editor of the Dhaka-based weekly newspaper Counterpoint.
The timing is particularly unfortunate.
Tarique Rahman had reportedly indicated an interest in visiting India in January, offering an opportunity to begin repairing relations.
"As far as India is concerned, the ball is now in Rahman's court. He can let this incident pass and still visit India as being discussed. Or he can continue making the demand for Hasina's extradition from India and cancel another visit," says Paliwal.
"If that happens, then the bilateral relationship will become outrightly hostile."
There is plenty of practical business to attend to, from energy co-operation and border management to transit, visas and the Ganges water-sharing treaty.
The economic relationship has also proved surprisingly resilient. Indian government figures put bilateral merchandise trade at $12.36bn in 2025-26, down from $13.49bn the previous year. Bangladesh remains India's largest trading partner in South Asia.
Shafiqul Alam, editor of the English-language daily Daily Waadaa and former press secretary to the Muhammad Yunus-led interim government that replaced Hasina's ousted administration, believes the damage from the latest episode "appears permanent".
"Will Tarique Rahman still go ahead with his planned tour to India? I doubt it."
Alam also believes the border drama appeared "carefully choreographed" to portray Hasina as a leader attempting to return with dignity.
What happens next is uncertain.
Hasina may try again, India may decide that keeping her on its soil is the safer option, or the two governments may eventually explore an arrangement.
Kugelman does not rule out a negotiated understanding, but believes Hasina is trying to mobilise her supporters and wait for a government under growing pressure to offer better terms.
"She is trying to fire up her base, get it angry at the government for creating conditions that make a return unsafe, and playing a long game with the hope that an increasingly beleaguered and besieged government would eventually be prepared to offer a deal with more favourable conditions for a return," he says.
Hasina may have failed to cross the border, but she has succeeded in reopening a much bigger contest over Bangladesh's political future - and India's place in it.
Whether Delhi can preserve its influence without further alienating Dhaka, or whether Hasina's move will deepen the rupture, remains an open question. As Kugelman puts it: "And who knows what tomorrow will bring?"
Related topics
- Published24 November
- Published10 November
- Published28 August`,
    bodyJa: `Hasina's foiled homecoming tests India's gamble on Bangladesh
- Published
India has a Bangladesh problem again.
Just when there were tentative signs of a reset with Dhaka, Sheikh Hasina's dramatic attempt to return home has threatened to derail it.
The ousted prime minister failed to cross the border on Monday, but managed to turn what might have been a question of extradition and accountability into a political spectacle - with India, once again, at its centre.
Standing at the Petrapole border crossing in India, Hasina spoke to reporters twice, demanding: "Why can I not be allowed to enter my own country?"
The 79-year-old, who fled to India in August 2024 after a student-led uprising ended her 15-year rule, returned to the Indian side after the attempted crossing failed.
But she had made her point. Her son, Sajeeb Wazed, subsequently told Reuters that another attempt was unlikely, external until Bangladesh's government changed.
The political significance of the episode lies less in the failed crossing than in the change of narrative.
Hasina, sentenced to death in absentia for crimes against humanity over her government's deadly crackdown on protesters, has recast herself as a leader denied the right to return home.
The UN estimates that as many as 1,400 people were killed, mostly by security forces, during the uprising. Hasina rejects the conviction as politically motivated, while her trial raised questions about due process. Bangladesh, where her Awami League party is banned, says she will be arrested if she returns and has repeatedly sought her extradition from India.
Yet the border drama has given her a fresh political platform.
"We've seen multiple mass uprisings in recent years with unpopular leaders ousted. What makes the Bangladesh case unique is how a chastened leader bounced back so quickly to try to return. It doesn't usually work that way," Michael Kugelman, a senior fellow for South Asia at the Atlantic Council, told the BBC.
Perhaps the more difficult question is what India hoped to achieve.
Delhi has offered no public explanation of the episode. Claims that Indian agencies scripted the drama remain unsubstantiated. But Hasina has lived in India since fleeing Dhaka, and the spectacle has inevitably drawn attention to the political space she continues to enjoy there, despite Bangladesh's demands for her extradition.
Avinash Paliwal, a scholar of South Asian politics at SOAS University of London, cautions against describing Hasina's foiled homecoming as "unprecedented".
"India has hosted Sheikh Hasina in exile before and helped curate her homecoming. What is unprecedented is Dhaka's measures to stop her from crossing the border. It has put Dhaka under immense pressure about next steps and what to do with the Awami League as a political party," Paliwal told the BBC.
India had sheltered Hasina in exile from 1975 to 1981, following the assassination of her father, Sheikh Mujibur Rahman, before she returned to Bangladesh.
For Sreeradha Datta, a specialist in India-Bangladesh relations, the political outcome has been striking.
"India has turned an accused person into a hero. That is perhaps its biggest gain from this episode," she says. "The narrative has changed completely."
Hasina can now claim she is willing to face even a death sentence, while portraying the government in Dhaka as unwilling to let her return.
"She says she isn't afraid of the death sentence. That will make headlines everywhere. India has handed her a powerful political platform," Datta says.
In the process, she argues, Hasina has managed to look politically bigger than Tarique Rahman, Bangladesh's new prime minister.
That is an uncomfortable development for Rahman's governing Bangladesh Nationalist Party (BNP).
Having emerged from years of political exclusion under Hasina, the party might have expected to dominate the post-uprising landscape.
Instead, it has found itself reacting to her manoeuvres. "The BNP has been caught completely unprepared. It didn't expect Hasina to turn up, and now it has helped make a hero out of someone it considers a fugitive," Datta says. "I don't understand why the BNP didn't take the bait."
But the immediate risks are more serious than a political embarrassment.
Dhaka has warned that Hasina would be arrested on arrival. Allowing her to return could trigger unrest among parties and constituencies that demand accountability for the crackdown. Arresting her would raise difficult questions about her safety and the implementation of the death sentence.
Paliwal sees a further danger. A crackdown on Awami League cadres could deepen the cycle of confrontation rather than contain it.
"The trigger for further unrest is very real and chances are high. Dhaka is likely to crack down against Awami League cadre harder and thus sow the seeds for an equally violent resistance," he says.
Delhi's interest, Paliwal argues, is not confined to Hasina or her family. It wants the Awami League to return to mainstream national politics and is keen to prevent its political extinction.
"A Dhaka without Awami League as a political force is viewed as a national security risk by Delhi.
"From an Indian standpoint, it is better to use its influence to make this happen instead of having to deal with an unfriendly, right-wing Islamist coalition of parties in Bangladesh. This is a consensus issue in India across its political spectrum. The risk of making the BNP government more adversarial is less than an Awami League wipeout."
For India, the immediate calculation is also shaped by security.
Keeping Hasina on its soil avoids the risks of handing her over to a government that has promised to execute her.
Kugelman says India would want assurances that, if she returned, she would be taken promptly to a safe place, with limited risk of violence.
"India appears to be prioritising its close relationship with Hasina over its important relationship with Bangladesh. Delhi's view is clearly that Hasina is not a fugitive and that on Indian soil she'll be treated as a respected guest - and afforded the freedoms given to the trusted friend that she is."
That is a potentially expensive choice.
For one thing, India has an entire country to engage with, not just one former prime minister. The episode risks reinforcing the perception in Dhaka that Delhi remains invested in the political fortunes of the Awami League rather than accepting Bangladesh's changed political landscape.
"If India chooses to place all its eggs in this one leaky basket, it will be making a blunder of monumental and historic proportions," noted Zafar Sobhan, editor of the Dhaka-based weekly newspaper Counterpoint.
The timing is particularly unfortunate.
Tarique Rahman had reportedly indicated an interest in visiting India in January, offering an opportunity to begin repairing relations.
"As far as India is concerned, the ball is now in Rahman's court. He can let this incident pass and still visit India as being discussed. Or he can continue making the demand for Hasina's extradition from India and cancel another visit," says Paliwal.
"If that happens, then the bilateral relationship will become outrightly hostile."
There is plenty of practical business to attend to, from energy co-operation and border management to transit, visas and the Ganges water-sharing treaty.
The economic relationship has also proved surprisingly resilient. Indian government figures put bilateral merchandise trade at $12.36bn in 2025-26, down from $13.49bn the previous year. Bangladesh remains India's largest trading partner in South Asia.
Shafiqul Alam, editor of the English-language daily Daily Waadaa and former press secretary to the Muhammad Yunus-led interim government that replaced Hasina's ousted administration, believes the damage from the latest episode "appears permanent".
"Will Tarique Rahman still go ahead with his planned tour to India? I doubt it."
Alam also believes the border drama appeared "carefully choreographed" to portray Hasina as a leader attempting to return with dignity.
What happens next is uncertain.
Hasina may try again, India may decide that keeping her on its soil is the safer option, or the two governments may eventually explore an arrangement.
Kugelman does not rule out a negotiated understanding, but believes Hasina is trying to mobilise her supporters and wait for a government under growing pressure to offer better terms.
"She is trying to fire up her base, get it angry at the government for creating conditions that make a return unsafe, and playing a long game with the hope that an increasingly beleaguered and besieged government would eventually be prepared to offer a deal with more favourable conditions for a return," he says.
Hasina may have failed to cross the border, but she has succeeded in reopening a much bigger contest over Bangladesh's political future - and India's place in it.
Whether Delhi can preserve its influence without further alienating Dhaka, or whether Hasina's move will deepen the rupture, remains an open question. As Kugelman puts it: "And who knows what tomorrow will bring?"
Related topics
- Published24 November
- Published10 November
- Published28 August`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c68jj8vmkvpko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-29T00:02:30+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1451/live/4c9f2620-031d-11f2-b8b3-d573479f85cd.jpg",
    readTime: 10,
  },
  {
    id: "u-s-investors-double-down-on-domestic-pr-3142de41",
    title: "U.S. investors double down on domestic prediction markets after regulatory losses in India",
    titleJa: "U.S. investors double down on domestic prediction markets after regulatory losses in India",
    summaryJa: "U.S. investors, dealt a regulatory blow after funding Indian online gaming companies, are now backing domestic prediction markets instead.",
    bodyOriginal: `It seemed like a promising idea when investors piled into Indian online gaming companies and a budding prediction market platform. But those investments ultimately backfired in India after a new law blew up the sector in 2025.
Since then, at least three prominent U.S. firms that had backed India's online gaming businesses, including Makers Fund and Chase Coleman's Tiger Global Management, have amped up their investments in U.S.-based prediction market platforms or served as market makers for them.
The increased commitment comes even as U.S. state attorneys general have filed multiple lawsuits against prediction markets and their federal regulator, claiming the platforms' sports contracts should fall under state gambling laws. The platforms themselves say prediction markets are financial exchanges that should be overseen only by the Commodity Futures Trading Commission, the federal agency that presides over derivatives markets.
The newfound focus on the U.S. prediction markets comes after regulatory setbacks in India.
In 2025, India's Promotion and Regulation of Online Gaming Act banned real-money online games, citing addictive algorithms and lack of user protection on the platforms. U.S.-backed Indian companies such as Dream Sports, which ran fantasy sports platform Dream11 and was valued at $8 billion, were wiped out as a result of the ban, losing 95% of revenue, CNBC-TV18 reported that summer. An Indian prediction market startup called Probo also shut down because of the law.
Domestic backing
U.S. investors are now backing domestic prediction markets, despite the regulatory risk, because of promising returns, according to Franco Granda, senior research analyst at PitchBook. U.S. prediction markets are expected to reach $10 billion in revenue in 2027 and $16.5 billion in 2030, far more than a previous estimate of $10 billion in 2030, Citizens Bank said in a Dec. 15 report.
"We think 2027 is the year we get an early read on breadth, and we believe the market is still underestimating how large the next phase could be," wrote Devin Ryan, head of financial services and financial technology research at Citizens.
The CFTC's response to the regulatory brawl with states is also easing investor concerns, said Terrance Odean, a professor of finance at the University of California Berkeley's Haas School of Business. The federal agency has sued several states on behalf of prediction markets.
"They are really trying to protect these platforms, which we had not seen in India," Odean said. "[That] clearly explains why prediction markets are better positioned in the U.S. than operators in India."
Tiger Global Management participated in Kalshi's funding round in October, when the prediction market raised $1 billion, Reuters reported at the time. Tiger was one of the investors that was burned in India after co-leading a $225 million investment in Dream Sports in September 2020.
More recently, Makers Fund participated in a $75 million funding round for Novig, a CFTC-regulated, peer-to-peer sports prediction market, in February. Six years ago, Makers' Singapore office co-led an $18 million funding round for WinZo, a former real-money gaming app based in India that is now an interactive entertainment platform.
In 2024, Susquehanna International Group formed a business that specializes in institutional market making on prediction market platform Kalshi. That was four years after Susquehanna co-led a $90 million Series C funding round for Mobile Premier League, an esports platform based in Bengaluru, India, that suspended all money-based games following the ban.
Susquehanna International declined to comment. Tiger Global and Makers Fund didn't respond to requests for comment.
Shutdown in India
India's 2025 ban on online games involving real money also shut down Probo, a prediction market startup.
"If I were to start out again, we would start out on a different foot," said Probo co-founder Sachin Gupta. "First appreciate the legal clarity in the country, and then innovate."
The U.S. regulatory dispute differs from the debate over India's 2025 law. The legislative ban there focused on public harm from betting rather than debates on which agency should govern the platforms. For Gupta, U.S. prediction markets are better situated than Probo.
"The U.S. is a much more progressive market. India is risk averse," he said of the differing regulatory regimes. Because U.S. prediction markets are moving to diversify their products, including Kalshi's launch of perpetual futures, platforms can further claim that they're derivatives exchanges, Gupta added.
Disclosure: CNBC and Kalshi have a commercial relationship that includes customer acquisition and a minority investment.`,
    bodyJa: `It seemed like a promising idea when investors piled into Indian online gaming companies and a budding prediction market platform. But those investments ultimately backfired in India after a new law blew up the sector in 2025.
Since then, at least three prominent U.S. firms that had backed India's online gaming businesses, including Makers Fund and Chase Coleman's Tiger Global Management, have amped up their investments in U.S.-based prediction market platforms or served as market makers for them.
The increased commitment comes even as U.S. state attorneys general have filed multiple lawsuits against prediction markets and their federal regulator, claiming the platforms' sports contracts should fall under state gambling laws. The platforms themselves say prediction markets are financial exchanges that should be overseen only by the Commodity Futures Trading Commission, the federal agency that presides over derivatives markets.
The newfound focus on the U.S. prediction markets comes after regulatory setbacks in India.
In 2025, India's Promotion and Regulation of Online Gaming Act banned real-money online games, citing addictive algorithms and lack of user protection on the platforms. U.S.-backed Indian companies such as Dream Sports, which ran fantasy sports platform Dream11 and was valued at $8 billion, were wiped out as a result of the ban, losing 95% of revenue, CNBC-TV18 reported that summer. An Indian prediction market startup called Probo also shut down because of the law.
Domestic backing
U.S. investors are now backing domestic prediction markets, despite the regulatory risk, because of promising returns, according to Franco Granda, senior research analyst at PitchBook. U.S. prediction markets are expected to reach $10 billion in revenue in 2027 and $16.5 billion in 2030, far more than a previous estimate of $10 billion in 2030, Citizens Bank said in a Dec. 15 report.
"We think 2027 is the year we get an early read on breadth, and we believe the market is still underestimating how large the next phase could be," wrote Devin Ryan, head of financial services and financial technology research at Citizens.
The CFTC's response to the regulatory brawl with states is also easing investor concerns, said Terrance Odean, a professor of finance at the University of California Berkeley's Haas School of Business. The federal agency has sued several states on behalf of prediction markets.
"They are really trying to protect these platforms, which we had not seen in India," Odean said. "[That] clearly explains why prediction markets are better positioned in the U.S. than operators in India."
Tiger Global Management participated in Kalshi's funding round in October, when the prediction market raised $1 billion, Reuters reported at the time. Tiger was one of the investors that was burned in India after co-leading a $225 million investment in Dream Sports in September 2020.
More recently, Makers Fund participated in a $75 million funding round for Novig, a CFTC-regulated, peer-to-peer sports prediction market, in February. Six years ago, Makers' Singapore office co-led an $18 million funding round for WinZo, a former real-money gaming app based in India that is now an interactive entertainment platform.
In 2024, Susquehanna International Group formed a business that specializes in institutional market making on prediction market platform Kalshi. That was four years after Susquehanna co-led a $90 million Series C funding round for Mobile Premier League, an esports platform based in Bengaluru, India, that suspended all money-based games following the ban.
Susquehanna International declined to comment. Tiger Global and Makers Fund didn't respond to requests for comment.
Shutdown in India
India's 2025 ban on online games involving real money also shut down Probo, a prediction market startup.
"If I were to start out again, we would start out on a different foot," said Probo co-founder Sachin Gupta. "First appreciate the legal clarity in the country, and then innovate."
The U.S. regulatory dispute differs from the debate over India's 2025 law. The legislative ban there focused on public harm from betting rather than debates on which agency should govern the platforms. For Gupta, U.S. prediction markets are better situated than Probo.
"The U.S. is a much more progressive market. India is risk averse," he said of the differing regulatory regimes. Because U.S. prediction markets are moving to diversify their products, including Kalshi's launch of perpetual futures, platforms can further claim that they're derivatives exchanges, Gupta added.
Disclosure: CNBC and Kalshi have a commercial relationship that includes customer acquisition and a minority investment.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/india-online-gaming-ban-us-prediction-markets-investors.html",
    publishedAt: "2026-12-28T22:02:35+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "trump-calls-the-fed-america-s-biggest-en-fdf9ed0e",
    title: "Trump calls the Fed America’s biggest enemy. Here’s why — and why he can’t stop rate hikes.",
    titleJa: "Trump calls the Fed America’s biggest enemy. Here’s why — and why he can’t stop rate hikes.",
    summaryJa: "President Donald Trump says the biggest danger to the U.S. is the Federal Reserve. But is anyone listening? Wall Street has tuned out the president’s attacks, and Democrats are vowing to block any Trump moves to exert influence.",
    bodyOriginal: `President Donald Trump says the biggest danger to the U.S. is the Federal Reserve. But is anyone listening? Wall Street has tuned out the president’s attacks, and Democrats are vowing to block any Trump moves to exert influence.`,
    bodyJa: `President Donald Trump says the biggest danger to the U.S. is the Federal Reserve. But is anyone listening? Wall Street has tuned out the president’s attacks, and Democrats are vowing to block any Trump moves to exert influence.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/trump-calls-the-fed-americas-biggest-enemy-heres-why-and-why-he-cant-stop-rate-hikes-4ae8f598?mod=mw_rss_topstories",
    publishedAt: "2026-12-28T20:59:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-02068231",
    readTime: 2,
  },
  {
    id: "natural-gas-prices-tumble-on-mild-weathe-dce86766",
    title: "Natural-gas prices tumble on mild weather outlook, as Cuba shipping risks raise supply-glut fears",
    titleJa: "Natural-gas prices tumble on mild weather outlook, as Cuba shipping risks raise supply-glut fears",
    summaryJa: "Nearly all Gulf Coast energy exports must squeeze past Cuba to reach global markets — any disruption could cause a supply glut",
    bodyOriginal: `Nearly all Gulf Coast energy exports must squeeze past Cuba to reach global markets — any disruption could cause a supply glut`,
    bodyJa: `Nearly all Gulf Coast energy exports must squeeze past Cuba to reach global markets — any disruption could cause a supply glut`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/this-map-shows-why-the-strike-on-cuba-is-rattling-the-natural-gas-market-700f55bd?mod=mw_rss_topstories",
    publishedAt: "2026-12-28T20:55:00+00:00",
    category: "エネルギー",
    imageUrl: "https://images.mktw.net/im-24228057",
    readTime: 2,
  },
  {
    id: "the-housing-market-is-still-struggling-b-bbb96528",
    title: "The housing market is still struggling, but prices keep rising. Here's why",
    titleJa: "The housing market is still struggling, but prices keep rising. Here's why",
    summaryJa: "Home sales are dropping, mortgage demand is weakening and mortgage rates are rising. All would normally point to falling home prices.",
    bodyOriginal: `Home sales continue to plummet, mortgage demand is sliding by the week and mortgage rates have been slowly edging higher again. Usually, that would cause home prices to fall, but that is not the case, at least not nationally.
Sales of newly built homes in November were nearly 26% lower than the previous November, according to the U.S. Census. That was the lowest level in four years. The median price, however, was still just over 2% higher than the year before.
Housing starts and building permits in November, compared with the year before, were down 15% and 18%, respectively. Homebuilder sentiment in December hit a 15-year low.
The new home market is getting no boost from competition in the existing market.
Sales of previously owned homes in November drop to the slowest pace since July 2010, according to the National Association of Realtors. Total year-end sales are now estimated to fall below 4 million. The last time they were that low was 1995. The median price in November, however, was flat compared with the year before.
Median prices for both new and existing homes can be skewed by the types of homes that are selling. Sales are most active overall on higher-priced homes.
"There has been, in much of 2026, what we call the wealth effect, driving higher-end home sales, keeping prices higher, where the higher-end folks are less mortgage rate sensitive and less equity market sensitive," said Mike Simonsen, chief economist at Compass, in an interview on CNBC.
Other price indexes, namely those of repeat sales of similarly priced homes, like S&P Cotality Case-Shiller, show prices still rising as well.
"What we are seeing is less a broad correction in home prices than a market gradually recalibrating after several years of unusually strong appreciation," wrote Molly Boesel, senior principal economist at Cotality, in a release.
"Affordability remains stretched, mortgage rates continue to limit purchasing power and demand, and those pressures are increasingly showing up in monthly price changes," she added. "With the seasonally slower months ahead, we expect home-price growth to remain modest, with some markets continuing to see outright declines even as the national index stays positive."
In another recent data point, mortgage demand from homebuyers last week was 18% lower year over year, according to the Mortgage Bankers Association. Refinance demand was down 56%. Mortgage rates edged higher last week and have remained above 7% on the 30-year fixed since early September.
"Most homeowners hold mortgage rates of 6 percent or less and therefore have little incentive to refinance," Joel Kan, an MBA economist, wrote in the release.
Home price gains have been steadily shrinking, but most housing economists are still expecting them to rise very slightly next year. Housing, according to Realtor.com's chief economist, Danielle Hale, is not in a recession.
"Housing activity is near multi-decade lows, but nominal home prices are mostly holding, as a nationwide shortage of homes keeps prices from falling too much," Hale wrote.
Active inventory is only up 5.5% year to date, according to Realtor.com. New listings from sellers are now down 4.7% from the same time last year and have seen 11 straight weeks of annual declines.
"This is a stalemate, not a housing recession," Hale wrote. "As prices rise more slowly than inflation, incomes grow, mortgage rates ebb, and legislative and regulatory breakthroughs add supply, I expect it to ease through a slow reset."`,
    bodyJa: `Home sales continue to plummet, mortgage demand is sliding by the week and mortgage rates have been slowly edging higher again. Usually, that would cause home prices to fall, but that is not the case, at least not nationally.
Sales of newly built homes in November were nearly 26% lower than the previous November, according to the U.S. Census. That was the lowest level in four years. The median price, however, was still just over 2% higher than the year before.
Housing starts and building permits in November, compared with the year before, were down 15% and 18%, respectively. Homebuilder sentiment in December hit a 15-year low.
The new home market is getting no boost from competition in the existing market.
Sales of previously owned homes in November drop to the slowest pace since July 2010, according to the National Association of Realtors. Total year-end sales are now estimated to fall below 4 million. The last time they were that low was 1995. The median price in November, however, was flat compared with the year before.
Median prices for both new and existing homes can be skewed by the types of homes that are selling. Sales are most active overall on higher-priced homes.
"There has been, in much of 2026, what we call the wealth effect, driving higher-end home sales, keeping prices higher, where the higher-end folks are less mortgage rate sensitive and less equity market sensitive," said Mike Simonsen, chief economist at Compass, in an interview on CNBC.
Other price indexes, namely those of repeat sales of similarly priced homes, like S&P Cotality Case-Shiller, show prices still rising as well.
"What we are seeing is less a broad correction in home prices than a market gradually recalibrating after several years of unusually strong appreciation," wrote Molly Boesel, senior principal economist at Cotality, in a release.
"Affordability remains stretched, mortgage rates continue to limit purchasing power and demand, and those pressures are increasingly showing up in monthly price changes," she added. "With the seasonally slower months ahead, we expect home-price growth to remain modest, with some markets continuing to see outright declines even as the national index stays positive."
In another recent data point, mortgage demand from homebuyers last week was 18% lower year over year, according to the Mortgage Bankers Association. Refinance demand was down 56%. Mortgage rates edged higher last week and have remained above 7% on the 30-year fixed since early September.
"Most homeowners hold mortgage rates of 6 percent or less and therefore have little incentive to refinance," Joel Kan, an MBA economist, wrote in the release.
Home price gains have been steadily shrinking, but most housing economists are still expecting them to rise very slightly next year. Housing, according to Realtor.com's chief economist, Danielle Hale, is not in a recession.
"Housing activity is near multi-decade lows, but nominal home prices are mostly holding, as a nationwide shortage of homes keeps prices from falling too much," Hale wrote.
Active inventory is only up 5.5% year to date, according to Realtor.com. New listings from sellers are now down 4.7% from the same time last year and have seen 11 straight weeks of annual declines.
"This is a stalemate, not a housing recession," Hale wrote. "As prices rise more slowly than inflation, incomes grow, mortgage rates ebb, and legislative and regulatory breakthroughs add supply, I expect it to ease through a slow reset."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/28/the-housing-market-is-still-struggling-but-prices-keep-rising-heres-why.html",
    publishedAt: "2026-12-28T19:56:55+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 9,
  },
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

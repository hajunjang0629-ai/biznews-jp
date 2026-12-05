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
  {
    id: "state-pension-and-child-maintenance-site-f789f93e",
    title: "State pension and child maintenance sites back online after cyber-attack",
    titleJa: "State pension and child maintenance sites back online after cyber-attack",
    summaryJa: "Millions were affected by services being pulled offline, with officials slowly restoring systems.",
    bodyOriginal: `State pension and child maintenance sites back online after cyber-attack
- Published
Online platforms for the state pension and child maintenance are back online after a cyber-attack on the Department for Work and Pensions (DWP) forced it to take some systems offline.
It comes a week after millions were affected by the hack, and two days after the DWP said it had restored online access to the universal credit portal.
The cyber-attack continues to be investigated by the National Cyber Security Centre and Government Cyber Co-ordination Centre, which are restoring services gradually when it is deemed safe to do so.
It is the latest in a series of suspected cyber-attacks on government institutions.
These have become more common with the expansion of artificial intelligence (AI) able to exploit weaknesses in IT systems.
Prime Minister Andy Burnham said the DWP cyber-attack had likely been carried out with the aid of AI tools.
A DWP spokesperson said on Friday that people could now also apply for pension credit online, but asked the public to be patient while restoration work continued.
"Not all services will return online at once and customers may find their access is intermittent at first," they added.
"Regular benefit and pension payments continue to be paid as normal. If customers need to speak to our staff, jobcentres and telephone lines are open usual hours."
The DWP previously said it will not sanction claimants who cannot attend appointments or update their circumstances online while the systems were offline.
But with the universal credit portal back up and running, it said sanctions will now apply if claimants fail to comply with their work-related requirements, "unless there is a good reason".
The department has not provided an estimated timeline for when normal service will fully resume.
The DWP confirmed last weekend that it had been subject to a cyber-attack, after saying its system had been hit by a "cyber incident".
Work and Pensions Secretary Pat McFadden said hackers had attempted to gain unauthorised access to its systems, prompting the shutdown.
The department stressed it had seen no indication that reported delays to regular payments were linked to the attack.
More than 1,000 extra staff were deployed to handle phone enquiries while systems remain offline.
The DWP has said there was no evidence people's personal data had been lost, but urged people to be vigilant about scammers seeking to exploit the disruption.
Earlier this week, the Canadian government also warned that some public-facing webpages may be taken offline after hackers used AI to access hundreds of thousands of documents on an export control system.
Hackers have also recently launched successful attacks on Ukraine's air raid alert app and FBI databases in the US.
- Published2 days ago
- Published4 days ago`,
    bodyJa: `State pension and child maintenance sites back online after cyber-attack
- Published
Online platforms for the state pension and child maintenance are back online after a cyber-attack on the Department for Work and Pensions (DWP) forced it to take some systems offline.
It comes a week after millions were affected by the hack, and two days after the DWP said it had restored online access to the universal credit portal.
The cyber-attack continues to be investigated by the National Cyber Security Centre and Government Cyber Co-ordination Centre, which are restoring services gradually when it is deemed safe to do so.
It is the latest in a series of suspected cyber-attacks on government institutions.
These have become more common with the expansion of artificial intelligence (AI) able to exploit weaknesses in IT systems.
Prime Minister Andy Burnham said the DWP cyber-attack had likely been carried out with the aid of AI tools.
A DWP spokesperson said on Friday that people could now also apply for pension credit online, but asked the public to be patient while restoration work continued.
"Not all services will return online at once and customers may find their access is intermittent at first," they added.
"Regular benefit and pension payments continue to be paid as normal. If customers need to speak to our staff, jobcentres and telephone lines are open usual hours."
The DWP previously said it will not sanction claimants who cannot attend appointments or update their circumstances online while the systems were offline.
But with the universal credit portal back up and running, it said sanctions will now apply if claimants fail to comply with their work-related requirements, "unless there is a good reason".
The department has not provided an estimated timeline for when normal service will fully resume.
The DWP confirmed last weekend that it had been subject to a cyber-attack, after saying its system had been hit by a "cyber incident".
Work and Pensions Secretary Pat McFadden said hackers had attempted to gain unauthorised access to its systems, prompting the shutdown.
The department stressed it had seen no indication that reported delays to regular payments were linked to the attack.
More than 1,000 extra staff were deployed to handle phone enquiries while systems remain offline.
The DWP has said there was no evidence people's personal data had been lost, but urged people to be vigilant about scammers seeking to exploit the disruption.
Earlier this week, the Canadian government also warned that some public-facing webpages may be taken offline after hackers used AI to access hundreds of thousands of documents on an export control system.
Hackers have also recently launched successful attacks on Ukraine's air raid alert app and FBI databases in the US.
- Published2 days ago
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c64gnrgdxex7o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T19:29:18+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/45e9/live/19bca950-f015-11f1-99a1-253766e7ad8b.jpg",
    readTime: 7,
  },
  {
    id: "bitcoin-faces-a-race-against-time-to-pre-9749f85f",
    title: "Bitcoin faces a race against time to prepare for quantum threat",
    titleJa: "Bitcoin faces a race against time to prepare for quantum threat",
    summaryJa: "The challenge for Bitcoin is not just cracking the quantum problem, but getting its decentralized community to agree on a solution and put it into action.",
    bodyOriginal: `The crypto sector sold off dramatically on Thursday after the National Security Agency warned that businesses should speed up a transition to post-quantum cryptography, sending bitcoin to a two-year low and pressuring on publicly-traded crypto treasury firms whose shares are trading at a discount to their bitcoin holdings.
The fear among investors is that a sufficiently powerful quantum computer could one day break the cryptographic protections underpinning the Bitcoin network. Industry officials and analysts respond by saying that while bitcoin isn't at imminent risk, the threat is serious enough to warrant fast-tracking efforts that have been underway for years to make crypto infrastructure resistant to quantum computing.
"There is no public evidence that Bitcoin's cryptography has been compromised, while available estimates suggest the gap between present quantum capabilities and those needed to attack Bitcoin remains substantial," TD Cowen analyst Lance Vitanza said in a note Thursday. "At the same time, we think the unusually forceful language from U.S. security agencies and the coordinated response from major technology companies make it inappropriate to dismiss the announcement as simply another bitcoin scare."
Migrating the network to quantum-resistant security is likely to become a central focus in coming months, but Bitcoin's ability to adapt before the threat materializes is an open question – the challenge being not just finding a solution, but getting the community to agree and implement one. Bitcoin is by design decentralized, meaning it has no central authority to oversee development or force participants to adopt changes.
"Bitcoin's governance has been seen as decentralized, slow and uncoordinated across its history," Bernstein analyst Gautam Chhugani said in a note Thursday. "Some would argue, this has been a feature and not a bug as Bitcoin prioritizes immutability given its proposition as a 'store of value' based on energy, scarcity and sacrosanct monetary policy. Thus, any attempts to change Bitcoin's core design have been met with resistance from its core developers and researchers."
Bitcoin's last major upgrade, in 2021, took three years to complete.
Ethereum upgrades
Ethereum, by contrast, benefits from a more coordinated development process supported by dedicated research teams and a more clearly defined migration roadmap. The network has completed three major network upgrades in less than two years, most recently in December 2025. A faster upgrade cadence doesn't necessarily guarantee a faster post quantum transition, however.
Importantly, the industry does not have to wait for Bitcoin to upgrade before making progress. Wallet providers, exchanges and custodians can begin migrating their own infrastructure to post-quantum security now – a push underscored by Coinbase CEO Brian Armstrong, who declared a company-wide "Code Red" to accelerate the effort.
"To be clear, there is no immediate threat and Coinbase and cryptocurrency are safe," Brian Armstrong wrote in a staff memo and shared on X. "It's also possible that additional discoveries will be made in the future that shorten the timeline even further. Therefore I've decided to call a Code Red to accelerate our work delivering post-quantum protections."
The quantum threat is likely to remain a significant overhang on bitcoin's price, making a meaningful recovery unlikely until a credible quantum-resistant solution is in place.
On Friday, Bitcoin fell below $50,000 for the first time in two years.
Financial pressures
All this uncertainty is compounding the financial pressures facing corporate holders of bitcoin. The same premium that once fueled the bitcoin treasury boom has given way to discounts that threaten to unwind it, undermining companies' ability to raise capital to buy more bitcoin – and potentially forcing them to sell existing holdings to support their share prices.
For example, Japan's Metaplanet, the world's second-largest bitcoin treasury firm, revised its capital allocation policy Friday to allow it to sell up to 15% of its bitcoin holdings, or roughly 6,600 BTC. The company cited market volatility and the need for greater financial flexibility, and abandoned its near term accumulation targets.
Investors are increasingly focused on the pace at which the network can implement the necessary upgrades, with its ability to adapt emerging as a key concern, according to Bernstein's Chhugani.
"At this stage, bitcoin's price has become a prediction market on whether the researchers will implement the post-quantum upgrade before quantum computers become a reality," Smith said. "Given the history and quality of cryptographic talent within the community, and some of the recent specific post-quantum proposals, we remain optimistic we would see more urgency than usually expected of bitcoin developers."`,
    bodyJa: `The crypto sector sold off dramatically on Thursday after the National Security Agency warned that businesses should speed up a transition to post-quantum cryptography, sending bitcoin to a two-year low and pressuring on publicly-traded crypto treasury firms whose shares are trading at a discount to their bitcoin holdings.
The fear among investors is that a sufficiently powerful quantum computer could one day break the cryptographic protections underpinning the Bitcoin network. Industry officials and analysts respond by saying that while bitcoin isn't at imminent risk, the threat is serious enough to warrant fast-tracking efforts that have been underway for years to make crypto infrastructure resistant to quantum computing.
"There is no public evidence that Bitcoin's cryptography has been compromised, while available estimates suggest the gap between present quantum capabilities and those needed to attack Bitcoin remains substantial," TD Cowen analyst Lance Vitanza said in a note Thursday. "At the same time, we think the unusually forceful language from U.S. security agencies and the coordinated response from major technology companies make it inappropriate to dismiss the announcement as simply another bitcoin scare."
Migrating the network to quantum-resistant security is likely to become a central focus in coming months, but Bitcoin's ability to adapt before the threat materializes is an open question – the challenge being not just finding a solution, but getting the community to agree and implement one. Bitcoin is by design decentralized, meaning it has no central authority to oversee development or force participants to adopt changes.
"Bitcoin's governance has been seen as decentralized, slow and uncoordinated across its history," Bernstein analyst Gautam Chhugani said in a note Thursday. "Some would argue, this has been a feature and not a bug as Bitcoin prioritizes immutability given its proposition as a 'store of value' based on energy, scarcity and sacrosanct monetary policy. Thus, any attempts to change Bitcoin's core design have been met with resistance from its core developers and researchers."
Bitcoin's last major upgrade, in 2021, took three years to complete.
Ethereum upgrades
Ethereum, by contrast, benefits from a more coordinated development process supported by dedicated research teams and a more clearly defined migration roadmap. The network has completed three major network upgrades in less than two years, most recently in December 2025. A faster upgrade cadence doesn't necessarily guarantee a faster post quantum transition, however.
Importantly, the industry does not have to wait for Bitcoin to upgrade before making progress. Wallet providers, exchanges and custodians can begin migrating their own infrastructure to post-quantum security now – a push underscored by Coinbase CEO Brian Armstrong, who declared a company-wide "Code Red" to accelerate the effort.
"To be clear, there is no immediate threat and Coinbase and cryptocurrency are safe," Brian Armstrong wrote in a staff memo and shared on X. "It's also possible that additional discoveries will be made in the future that shorten the timeline even further. Therefore I've decided to call a Code Red to accelerate our work delivering post-quantum protections."
The quantum threat is likely to remain a significant overhang on bitcoin's price, making a meaningful recovery unlikely until a credible quantum-resistant solution is in place.
On Friday, Bitcoin fell below $50,000 for the first time in two years.
Financial pressures
All this uncertainty is compounding the financial pressures facing corporate holders of bitcoin. The same premium that once fueled the bitcoin treasury boom has given way to discounts that threaten to unwind it, undermining companies' ability to raise capital to buy more bitcoin – and potentially forcing them to sell existing holdings to support their share prices.
For example, Japan's Metaplanet, the world's second-largest bitcoin treasury firm, revised its capital allocation policy Friday to allow it to sell up to 15% of its bitcoin holdings, or roughly 6,600 BTC. The company cited market volatility and the need for greater financial flexibility, and abandoned its near term accumulation targets.
Investors are increasingly focused on the pace at which the network can implement the necessary upgrades, with its ability to adapt emerging as a key concern, according to Bernstein's Chhugani.
"At this stage, bitcoin's price has become a prediction market on whether the researchers will implement the post-quantum upgrade before quantum computers become a reality," Smith said. "Given the history and quality of cryptographic talent within the community, and some of the recent specific post-quantum proposals, we remain optimistic we would see more urgency than usually expected of bitcoin developers."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/04/bitcoin-faces-a-race-against-time-to-prepare-for-quantum-threat.html",
    publishedAt: "2026-12-04T18:42:58+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "nvidia-shares-tumble-and-us-markets-slid-642f8154",
    title: "Nvidia shares tumble and US markets slide on ongoing AI concerns",
    titleJa: "Nvidia shares tumble and US markets slide on ongoing AI concerns",
    summaryJa: "Several key issues in the tech and AI were weighing on investors, driving down key AI shares and broader US markets.",
    bodyOriginal: `Nvidia shares tumble and US markets slide on ongoing AI concerns
- Published
Nvidia shares have tumbled and the broader US market lost ground as fears intensify around the sustainability of the artificial intelligence (AI) boom.
The tech-heavy Nasdaq Composite Index was down 2.4% and the S&P 500 was down 1.4% by afternoon trading. Nvidia, which was nearly 9% down at one point in morning trading, was down nearly 8% in the afternoon.
Several key issues in the tech and AI sector weighed on investors' minds, including a report in the Wall Street Journal, not confirmed by the BBC, that OpenAI had missed an internal revenue target.
Nvidia's fall comes after the company's chief executive Jensen Huang faced a bruising grilling by a senate committee on Capitol Hill on Thursday.
Nvidia's shares have also been hit by reports from online news site Semafor, also unconfirmed by the BBC, that the chip giant could be delaying the filing of its 10-Q quarterly financial report with the Securities and Exchange Commission, which was due on Friday.
Other chipmakers also experienced large falls on Friday, with AMD down more than 8% and Intel down more than 5% in afternoon trading.
A category of data centre companies, known as neocloud firms, saw heavy falls as well. Coreweave was down nearly 12%, while Nebius was down about 11%.
These companies run large warehouses containing expensive computers, which they lease to major AI developers like Anthropic, OpenAI and Meta.
Kit Rees, investment strategist at Quilter, said there had been plenty of nerves around the tech sector following the Democrats' midterms win last month. In current circumstances, it didn't take much to knock the sector, which then impacted broader US markets, she said.
"The future of AI depends on whether these companies can generate returns from the amounts they're investing in its development," she said.
"If the sales aren't coming through as projected, investors will get understandably nervous about whether this will lead to a pullback in investment.
"There's a lot still at stake when it comes to AI and today's moves show that investors are still very much on edge," she said.
Kathleen Brooks, research director at XTB, said the reports that OpenAI was not reaching revenue targets was a key issue for investors and highlighted the tension between AI's potential and the current negative cashflow.
"Of course, AI won't pay off next quarter, or the quarter after that. It will take years, the same way Rome wasn't built in a day. Investors are waking up to the fact that AI is a long-term investment, and isn't a get-rich-quick scheme," she said.
The biggest revelations of Jensen Huang's week in Washington
- Published21 hours ago
Trump defends Jensen Huang day after Nvidia CEO's grilling in Congress
- Published2 hours ago
Cryptocurrencies have also taken a hit, with Bitcoin at a two-year low, after some of the world's biggest tech firms urged organisations to update their encryption systems "as soon as possible" because of concerns about the potential impact of AI.
Brooks said investor sentiment was being weighed down in part by the fall in crypto, but also by weaker-than-expected employment figures in the US.
There was a surprise 6,000 fall in US jobs in November, which analysts say will not make the Federal Reserve change its expected rate rise next week.
"A combination of rate hike fears and AI concerns is causing a rotation into defensive sectors, and consumer staples is the leading performer on US stock markets today. Walmart is higher by nearly two percent as investors look beyond tech," she said.
Earlier, some Asia stock markets closed lower. The Nikkei 225 in Japan ended trading down 2.7%, while South Korea's Kospi index fell 5%.
But the FTSE 100 - which has far fewer tech stocks and so is less exposed to the sector's volatility - rose, passing the 11,000 point mark for the first time.
AJ Bell said AI concerns had slowed down momentum in the tech sector, and as investors look elsewhere "the UK [was] getting a share of the action".
Its investment director Russ Mould called the FTSE 100 "an oasis of calm amid all the chaos".
He said the warnings this week from OpenAI, Anthropic and Cloudflare to upgrade encryption quickly had "unsettled markets", compounded by the reports of OpenAI's missed target.
"This is exactly the fear the market currently has about the technology – namely that the enormous levels of spending are not in line with the returns it can currently generate," he said.
Related topics
- Published7 hours ago
- Published1 day ago
- Published1 day ago
- Published14 September`,
    bodyJa: `Nvidia shares tumble and US markets slide on ongoing AI concerns
- Published
Nvidia shares have tumbled and the broader US market lost ground as fears intensify around the sustainability of the artificial intelligence (AI) boom.
The tech-heavy Nasdaq Composite Index was down 2.4% and the S&P 500 was down 1.4% by afternoon trading. Nvidia, which was nearly 9% down at one point in morning trading, was down nearly 8% in the afternoon.
Several key issues in the tech and AI sector weighed on investors' minds, including a report in the Wall Street Journal, not confirmed by the BBC, that OpenAI had missed an internal revenue target.
Nvidia's fall comes after the company's chief executive Jensen Huang faced a bruising grilling by a senate committee on Capitol Hill on Thursday.
Nvidia's shares have also been hit by reports from online news site Semafor, also unconfirmed by the BBC, that the chip giant could be delaying the filing of its 10-Q quarterly financial report with the Securities and Exchange Commission, which was due on Friday.
Other chipmakers also experienced large falls on Friday, with AMD down more than 8% and Intel down more than 5% in afternoon trading.
A category of data centre companies, known as neocloud firms, saw heavy falls as well. Coreweave was down nearly 12%, while Nebius was down about 11%.
These companies run large warehouses containing expensive computers, which they lease to major AI developers like Anthropic, OpenAI and Meta.
Kit Rees, investment strategist at Quilter, said there had been plenty of nerves around the tech sector following the Democrats' midterms win last month. In current circumstances, it didn't take much to knock the sector, which then impacted broader US markets, she said.
"The future of AI depends on whether these companies can generate returns from the amounts they're investing in its development," she said.
"If the sales aren't coming through as projected, investors will get understandably nervous about whether this will lead to a pullback in investment.
"There's a lot still at stake when it comes to AI and today's moves show that investors are still very much on edge," she said.
Kathleen Brooks, research director at XTB, said the reports that OpenAI was not reaching revenue targets was a key issue for investors and highlighted the tension between AI's potential and the current negative cashflow.
"Of course, AI won't pay off next quarter, or the quarter after that. It will take years, the same way Rome wasn't built in a day. Investors are waking up to the fact that AI is a long-term investment, and isn't a get-rich-quick scheme," she said.
The biggest revelations of Jensen Huang's week in Washington
- Published21 hours ago
Trump defends Jensen Huang day after Nvidia CEO's grilling in Congress
- Published2 hours ago
Cryptocurrencies have also taken a hit, with Bitcoin at a two-year low, after some of the world's biggest tech firms urged organisations to update their encryption systems "as soon as possible" because of concerns about the potential impact of AI.
Brooks said investor sentiment was being weighed down in part by the fall in crypto, but also by weaker-than-expected employment figures in the US.
There was a surprise 6,000 fall in US jobs in November, which analysts say will not make the Federal Reserve change its expected rate rise next week.
"A combination of rate hike fears and AI concerns is causing a rotation into defensive sectors, and consumer staples is the leading performer on US stock markets today. Walmart is higher by nearly two percent as investors look beyond tech," she said.
Earlier, some Asia stock markets closed lower. The Nikkei 225 in Japan ended trading down 2.7%, while South Korea's Kospi index fell 5%.
But the FTSE 100 - which has far fewer tech stocks and so is less exposed to the sector's volatility - rose, passing the 11,000 point mark for the first time.
AJ Bell said AI concerns had slowed down momentum in the tech sector, and as investors look elsewhere "the UK [was] getting a share of the action".
Its investment director Russ Mould called the FTSE 100 "an oasis of calm amid all the chaos".
He said the warnings this week from OpenAI, Anthropic and Cloudflare to upgrade encryption quickly had "unsettled markets", compounded by the reports of OpenAI's missed target.
"This is exactly the fear the market currently has about the technology – namely that the enormous levels of spending are not in line with the returns it can currently generate," he said.
Related topics
- Published7 hours ago
- Published1 day ago
- Published1 day ago
- Published14 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqgm340l8x41o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T18:33:59+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/cdaa/live/282eaa60-effc-11f1-9413-21c989950c18.jpg",
    readTime: 10,
  },
  {
    id: "how-cryptography-guards-what-matters-mos-2292f7a8",
    title: "How cryptography guards what matters most: Visualization",
    titleJa: "How cryptography guards what matters most: Visualization",
    summaryJa: "An explainer on cryptography and quantum security, amid the growing security concerns posed by advancing artificial intelligence models.",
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
    sourceUrl: "https://www.cnbc.com/2026/12/04/cryptography-explainer.html",
    publishedAt: "2026-12-04T17:38:35+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 3,
  },
  {
    id: "surprise-6-000-fall-in-us-jobs-in-novemb-ad5fff23",
    title: "Surprise 6,000 fall in US jobs in November ahead of Fed rate decision",
    titleJa: "Surprise 6,000 fall in US jobs in November ahead of Fed rate decision",
    summaryJa: "Surprise 6,000 fall in US jobs in November ahead of Fed rate decision- Published",
    bodyOriginal: `Surprise 6,000 fall in US jobs in November ahead of Fed rate decision
- Published
The US unexpectedly shed 6,000 jobs in November while the unemployment rate fell to 4%, according to new data.
Economists polled by Bloomberg and Reuters had expected the economy to add 90,000 jobs last month.
Experts said the data painted a complicated picture of the US economy ahead of next week's Federal Reserve meeting.
The Fed is widely expected to raise interest rates, after holding steady last month despite high inflation.
In November overall, jobs were added in health care and manufacturing, while jobs were lost in transportation and warehousing and retail trade.
While the fall in the unemployment rate - from 4.1% in October - was welcomed, experts said the downward revision of the number of jobs added over September and October was a concern.
The US economy added 78,000 fewer jobs over those two months than previously reported, according to the Bureau of Labor Statistics.
Kit Rees, investment strategist at Quilter, said that indicated "all might not be as well with the US labour market as was previously thought, in spite of the unemployment rate paradoxically ticking down to 4%".
She believes the Federal Reserve is still likely to raise interest rates at its final meeting for the year, but Friday's data "clouds what is already a complicated picture and will give some members pause for thought".
The Fed will be watching the jobs market for any signs of weakness "incredibly closely" from here.
"For now, hiring is on hold, but so are layoffs, and the Fed will likely be comfortable with that situation going into next week," Rees said.
Michael Field, chief equity strategist at Morningstar, said while a loss of jobs was not unprecedented, it does show that broader economic uncertainty was influencing business confidence.
"Today's mixed readings might give the Federal Reserve pause. The US economy is still motoring along, but it's not infallible, and any interest rate hikes will have to be done carefully," he said.
Over the past 12 months, average hourly earnings increased by 3%.
With inflation at 3.7%, it means hourly earnings are not keeping pace with price rises - another factor that will make the Fed "less gung ho" about plans to raise interest rates, according to James Bentley, director at Financial Markets Online.
Related topics
- Published29 October`,
    bodyJa: `Surprise 6,000 fall in US jobs in November ahead of Fed rate decision
- Published
The US unexpectedly shed 6,000 jobs in November while the unemployment rate fell to 4%, according to new data.
Economists polled by Bloomberg and Reuters had expected the economy to add 90,000 jobs last month.
Experts said the data painted a complicated picture of the US economy ahead of next week's Federal Reserve meeting.
The Fed is widely expected to raise interest rates, after holding steady last month despite high inflation.
In November overall, jobs were added in health care and manufacturing, while jobs were lost in transportation and warehousing and retail trade.
While the fall in the unemployment rate - from 4.1% in October - was welcomed, experts said the downward revision of the number of jobs added over September and October was a concern.
The US economy added 78,000 fewer jobs over those two months than previously reported, according to the Bureau of Labor Statistics.
Kit Rees, investment strategist at Quilter, said that indicated "all might not be as well with the US labour market as was previously thought, in spite of the unemployment rate paradoxically ticking down to 4%".
She believes the Federal Reserve is still likely to raise interest rates at its final meeting for the year, but Friday's data "clouds what is already a complicated picture and will give some members pause for thought".
The Fed will be watching the jobs market for any signs of weakness "incredibly closely" from here.
"For now, hiring is on hold, but so are layoffs, and the Fed will likely be comfortable with that situation going into next week," Rees said.
Michael Field, chief equity strategist at Morningstar, said while a loss of jobs was not unprecedented, it does show that broader economic uncertainty was influencing business confidence.
"Today's mixed readings might give the Federal Reserve pause. The US economy is still motoring along, but it's not infallible, and any interest rate hikes will have to be done carefully," he said.
Over the past 12 months, average hourly earnings increased by 3%.
With inflation at 3.7%, it means hourly earnings are not keeping pace with price rises - another factor that will make the Fed "less gung ho" about plans to raise interest rates, according to James Bentley, director at Financial Markets Online.
Related topics
- Published29 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c5y4jgzp8n3mo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T14:59:42+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/6acd/live/cdb15520-efeb-11f1-94e8-f5fc2bd6120d.jpg",
    readTime: 6,
  },
  {
    id: "wall-street-to-launch-all-night-share-tr-cc1a003f",
    title: "Wall Street to launch all-night share trading",
    titleJa: "Wall Street to launch all-night share trading",
    summaryJa: "Round the clock trading will kick off this Sunday for five US stock exchanges, including the tech-heavy Nasdaq.",
    bodyOriginal: `Wall Street to launch all-night share trading
- Published
Round the clock trading will kick off this Sunday for five US stock exchanges, including the AI-heavy Nasdaq.
It will give investors the chance to buy shares in some of the world's biggest companies 23 hours a day, five days a week.
NYSE president Lynn Martin told the BBC the increased hours would meet international demand, increase liquidity - money flowing in and out of the market - and minimise volatility overall.
The changes will begin at 21:00 ET this Sunday (0200 GMT), running up until Friday 20:00 ET with a one-hour break every evening for maintenance.
But the core US trading session with its official opening at 09:30 ET and its closing at 16:00 ET will remain.
The opening ceremonies with the ringing of the bell will also not change.
Alongside the Nasdaq, the Intercontinental Exchange's NYSE Arca, Cboe EDGX, MEMX and 24X will also adopt the new extended hours.
"Global investor behaviour is changing," said Chuck Mack, Nasdaq's senior vice president of North American markets.
"Investors increasingly expect access to US markets that align with their own time zones and information cycles."
The extended sessions are intended to make it easier for overseas investors to trade US equities during their own working day without having to wait for US markets to open.
But for traders with access to investment platforms like Robinhood and Charles Schwab, the changes will not make a big difference.
Both platforms already allow customers to trade some US equities at any time five days a week.
But there can be risks to trading after regular hours, including thinner liquidity due to fewer buyers and sellers, meaning it is harder to work out how much a share is really worth.
The extended hours also mean there is "less natural pause" to think about investment decisions, according to Susannah Streeter, a chief investment strategist at Wealth Club.
"It could lead to people making those snap decisions that they could end up regretting," she said.
The US stock market has experienced volatility in recent weeks after investor reaction to news events caused dips and surges in AI-related shares.
Russ Mould, director at investment platform AJ Bell said it was important to manage risks when investing and suggested that longer trading might not be conducive to that aim.
"Successful investing... is all about being able to sleep well at night," he said, adding: "it is hard to see how this move helps in that respect."
Mould drew comparisons between current market trends and the 1999 dot-com bubble when there was a build-up of speculative investment in internet-based companies followed by a collapse in values.
"The last extension to US trading hours came on Nasdaq in 1999 when rolling 23- or 24-hour trading was also explored," he said, pointing to the "deleterious consequences" when that bubble burst.
Related topics
- Published20 November
- Published8 October`,
    bodyJa: `Wall Street to launch all-night share trading
- Published
Round the clock trading will kick off this Sunday for five US stock exchanges, including the AI-heavy Nasdaq.
It will give investors the chance to buy shares in some of the world's biggest companies 23 hours a day, five days a week.
NYSE president Lynn Martin told the BBC the increased hours would meet international demand, increase liquidity - money flowing in and out of the market - and minimise volatility overall.
The changes will begin at 21:00 ET this Sunday (0200 GMT), running up until Friday 20:00 ET with a one-hour break every evening for maintenance.
But the core US trading session with its official opening at 09:30 ET and its closing at 16:00 ET will remain.
The opening ceremonies with the ringing of the bell will also not change.
Alongside the Nasdaq, the Intercontinental Exchange's NYSE Arca, Cboe EDGX, MEMX and 24X will also adopt the new extended hours.
"Global investor behaviour is changing," said Chuck Mack, Nasdaq's senior vice president of North American markets.
"Investors increasingly expect access to US markets that align with their own time zones and information cycles."
The extended sessions are intended to make it easier for overseas investors to trade US equities during their own working day without having to wait for US markets to open.
But for traders with access to investment platforms like Robinhood and Charles Schwab, the changes will not make a big difference.
Both platforms already allow customers to trade some US equities at any time five days a week.
But there can be risks to trading after regular hours, including thinner liquidity due to fewer buyers and sellers, meaning it is harder to work out how much a share is really worth.
The extended hours also mean there is "less natural pause" to think about investment decisions, according to Susannah Streeter, a chief investment strategist at Wealth Club.
"It could lead to people making those snap decisions that they could end up regretting," she said.
The US stock market has experienced volatility in recent weeks after investor reaction to news events caused dips and surges in AI-related shares.
Russ Mould, director at investment platform AJ Bell said it was important to manage risks when investing and suggested that longer trading might not be conducive to that aim.
"Successful investing... is all about being able to sleep well at night," he said, adding: "it is hard to see how this move helps in that respect."
Mould drew comparisons between current market trends and the 1999 dot-com bubble when there was a build-up of speculative investment in internet-based companies followed by a collapse in values.
"The last extension to US trading hours came on Nasdaq in 1999 when rolling 23- or 24-hour trading was also explored," he said, pointing to the "deleterious consequences" when that bubble burst.
Related topics
- Published20 November
- Published8 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c94gnlype6g8o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T13:26:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8123/live/5ebcbde0-efdb-11f1-a14b-41252eb5a417.jpg",
    readTime: 7,
  },
  {
    id: "oecd-upgrades-uk-growth-outlook-but-says-0f1b5385",
    title: "OECD upgrades UK growth outlook but  says inflation risks remain",
    titleJa: "OECD upgrades UK growth outlook but  says inflation risks remain",
    summaryJa: "The research organisation says higher energy costs and weather volatility could undermine growth next year.",
    bodyOriginal: `OECD upgrades UK growth outlook but says inflation risks remain
- Published
The UK economy will perform better than had been expected both this year and next year, according to the latest outlook from the Organisation of Economic Co-operation and Development (OECD).
The research organisation, which compares economic performance of the world's most advanced countries, raised its prediction for UK growth in 2027 to 1.2%, up from its 1.0% forecast in September.
That would still mark a slowdown compared to 2026, however, and UK inflation is expected to be amongst the highest in the G7.
Risks for the global economy "remain significant", the OECD said, with the main dangers likely to be energy prices and the sustainability of the AI boom.
The OECD said "shock after shock" had added to public debt in many countries at a time when borrowing costs were increasing, and that governments should ensure support measures, such as help with energy bills, were well-targeted and included a defined end date or "sunset clause".
Government support and the shift to alternative energy supplies had cushioned the impact of the Middle East conflict on the global economy this year, with AI investment helping to boost growth, particularly in the US. But buffers were "now wearing thin", it said.
"The next shock could be harder to absorb, so governments must prepare now by keeping inflation contained, by rebuilding fiscal buffers, by strengthening energy security, by keeping markets open and competitive," said OECD general secretary Mathias Cormann.
The organisation highlighted cyber risks linked to AI and the "complex circular financing arrangements" among the largest AI firms, which tie their fortunes closely together, as further potential sources of instability.
Technology stocks have been volatile in recent weeks. The tech-heavy Nasdaq is currently around 10% lower than its peak in early October, following concerns over the level and sustainability of AI investment.
However, the UK's FTSE 100 index - which lacks tech stocks but has more traditional companies such as banks and miners - hit a new high on Friday, touching the 11,000 mark for the first time.
Climbing prices
The OECD says global growth is expected to be 3.2% this year and 3.3% next year, a 0.3 percentage point increase in both forecasts compared to September.
The US will see slower growth next year, but still lead the pack, while Canada's economy is expected to be stronger in 2027.
In the UK it said the balance of risks was "tilted to the downside", with inflation expected to climb to around 4.5% in early 2027 before gradually easing back towards the Bank of England's 2% target by the end of 2028.
The main risks to prices would be from energy price volatility and severe weather events affecting food production.
UK prices would rise at a rate of 3.9% next year, the OECD report said.
Among G7 countries, only Italy, with inflation of 4.2%, was projected to have higher inflation in 2027, while Germany (3.4%) is also above most peers. The US, Canada and France are clustered around the mid 2% range, while Japan is expected to have by far the lowest inflation at 1.5%.
Improving skills so people can use new technologies would help wider AI adoption which would improve productivity growth, it added.
In September, the OECD said it expected UK growth this year to be just 1.1%, so the new 1.6% prediction is a marked upgrade.
Next year growth is expected to reach 1.2%, while in 2028 it could inch up to 1.3%, the OECD said, helped by global investment in AI.
The OECD outlook aligns with predictions from the Bank of England but is stronger than the current forecast from the Office for Budget Responsibility, which expects growth of 1.2% in 2026 and 1% in 2027.
The organisation also expects the Bank of England to raise interest rates to 4.25% next year before beginning a gradual easing cycle, falling to 4.0% by the end of next year and then to 3.75% during the second half of 2028.
It expects UK growth to recover to 1.3% in 2028 as inflation eases and rates fall.
Interest rates rose in early November for the first time in more than three years and the Bank of England has signalled a further increase is likely unless the US-Iran war is resolved.
The OECD warned that interest rates should remain restrictive until policymakers are confident inflation is moving sustainably back towards target.
Despite the expected slowdown next year, the UK's growth outlook remains stronger than that of several major European economies, with the OECD continuing to expect the country to avoid recession.
Chancellor John Healey said the UK's economy had "shown standout resilience in the face of global economic shocks this year, beating the growth forecasts again".
"But we know people and businesses are still feeling the cost pressures from conflict overseas. That's why we're providing breathing space now on energy bills and everyday essentials, whilst doubling down on backing the fast-growth firms of the future," he said.
Related topics
- Published12 November
- Published5 November
- Published23 September`,
    bodyJa: `OECD upgrades UK growth outlook but says inflation risks remain
- Published
The UK economy will perform better than had been expected both this year and next year, according to the latest outlook from the Organisation of Economic Co-operation and Development (OECD).
The research organisation, which compares economic performance of the world's most advanced countries, raised its prediction for UK growth in 2027 to 1.2%, up from its 1.0% forecast in September.
That would still mark a slowdown compared to 2026, however, and UK inflation is expected to be amongst the highest in the G7.
Risks for the global economy "remain significant", the OECD said, with the main dangers likely to be energy prices and the sustainability of the AI boom.
The OECD said "shock after shock" had added to public debt in many countries at a time when borrowing costs were increasing, and that governments should ensure support measures, such as help with energy bills, were well-targeted and included a defined end date or "sunset clause".
Government support and the shift to alternative energy supplies had cushioned the impact of the Middle East conflict on the global economy this year, with AI investment helping to boost growth, particularly in the US. But buffers were "now wearing thin", it said.
"The next shock could be harder to absorb, so governments must prepare now by keeping inflation contained, by rebuilding fiscal buffers, by strengthening energy security, by keeping markets open and competitive," said OECD general secretary Mathias Cormann.
The organisation highlighted cyber risks linked to AI and the "complex circular financing arrangements" among the largest AI firms, which tie their fortunes closely together, as further potential sources of instability.
Technology stocks have been volatile in recent weeks. The tech-heavy Nasdaq is currently around 10% lower than its peak in early October, following concerns over the level and sustainability of AI investment.
However, the UK's FTSE 100 index - which lacks tech stocks but has more traditional companies such as banks and miners - hit a new high on Friday, touching the 11,000 mark for the first time.
Climbing prices
The OECD says global growth is expected to be 3.2% this year and 3.3% next year, a 0.3 percentage point increase in both forecasts compared to September.
The US will see slower growth next year, but still lead the pack, while Canada's economy is expected to be stronger in 2027.
In the UK it said the balance of risks was "tilted to the downside", with inflation expected to climb to around 4.5% in early 2027 before gradually easing back towards the Bank of England's 2% target by the end of 2028.
The main risks to prices would be from energy price volatility and severe weather events affecting food production.
UK prices would rise at a rate of 3.9% next year, the OECD report said.
Among G7 countries, only Italy, with inflation of 4.2%, was projected to have higher inflation in 2027, while Germany (3.4%) is also above most peers. The US, Canada and France are clustered around the mid 2% range, while Japan is expected to have by far the lowest inflation at 1.5%.
Improving skills so people can use new technologies would help wider AI adoption which would improve productivity growth, it added.
In September, the OECD said it expected UK growth this year to be just 1.1%, so the new 1.6% prediction is a marked upgrade.
Next year growth is expected to reach 1.2%, while in 2028 it could inch up to 1.3%, the OECD said, helped by global investment in AI.
The OECD outlook aligns with predictions from the Bank of England but is stronger than the current forecast from the Office for Budget Responsibility, which expects growth of 1.2% in 2026 and 1% in 2027.
The organisation also expects the Bank of England to raise interest rates to 4.25% next year before beginning a gradual easing cycle, falling to 4.0% by the end of next year and then to 3.75% during the second half of 2028.
It expects UK growth to recover to 1.3% in 2028 as inflation eases and rates fall.
Interest rates rose in early November for the first time in more than three years and the Bank of England has signalled a further increase is likely unless the US-Iran war is resolved.
The OECD warned that interest rates should remain restrictive until policymakers are confident inflation is moving sustainably back towards target.
Despite the expected slowdown next year, the UK's growth outlook remains stronger than that of several major European economies, with the OECD continuing to expect the country to avoid recession.
Chancellor John Healey said the UK's economy had "shown standout resilience in the face of global economic shocks this year, beating the growth forecasts again".
"But we know people and businesses are still feeling the cost pressures from conflict overseas. That's why we're providing breathing space now on energy bills and everyday essentials, whilst doubling down on backing the fast-growth firms of the future," he said.
Related topics
- Published12 November
- Published5 November
- Published23 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ckj05n9p4v3mo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T12:17:21+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a075/live/5b080e90-efc0-11f1-a716-1bf9cf1a0445.jpg",
    readTime: 10,
  },
  {
    id: "jensen-huang-says-ai-chips-were-smuggled-c0b74b34",
    title: "Jensen Huang says AI chips were smuggled into China in bruising Senate hearing",
    titleJa: "Jensen Huang says AI chips were smuggled into China in bruising Senate hearing",
    summaryJa: "The Nvidia boss faced an intense grilling from US lawmakers over AI chip smuggling,  his affair with an alleged Chinese spy and national security concerns.",
    bodyOriginal: `Jensen Huang says AI chips were smuggled into China in bruising Senate hearing
- Published
Nvidia boss Jensen Huang has told US senators he believes the firm's AI chips were smuggled into China, during a fierce three-hour grilling on Capitol Hill.
In his first public questioning since he admitted having an affair with a woman suspected of being a Chinese spy, the tech billionaire was accused by lawmakers of lying, corruption and endangering national security.
Huang told the hearing that "regretfully, I do believe that computers are being smuggled with our chips in it", but argued such activity did not stem directly from the company, but from customers.
Held just over a week after Nvidia's board reinstated Huang as its CEO at the urging of President Donald Trump, the hearing at times appeared deeply emotional and damaging for the Nvidia boss.
The biggest revelations of Jensen Huang's week in Washington
- Published8 hours ago
In an interview during the hearing, Trump told the New York Times that he still supported Huang, but he could "very easily change my mind" in the coming days.
Senators asked repeatedly about Alice Huang, with whom he had an extramarital affair and who US officials have accused of having links to Chinese intelligence.
Huang had stepped down from his job as CEO when his affairs came to light, but was reinstated to the top job just 11 days after leaving.
Acknowledging the affair, the tech billionaire told lawmakers he had had a sexual relationship with her, but denied sharing sensitive information or having any knowledge that she was a Chinese spy.
Asked if he believed Megaspeed, the company linked to Alice Huang, had transferred chips to companies in China, Huang replied: "Based on our investigation, we found no evidence that the claims were true."
US authorities have been investigating Megaspeed, the biggest buyer of Nvidia chips in South East Asia, since 2024 over suspicions it had helped to ship Nvidia's advanced chips to China.
He said Nvidia employees had carried out site visits in Malaysia, where Megaspeed had data centre operations, and had found no evidence of chips being diverted.
However Huang added that during a site visit in 2025 "we got the impression they did not want us to look at some of the boxes, for whatever reason".
"So when [Nvidia's lawyer] Tim Teter learned about that, he put them on the no-ship list," he added.
One of the lawmakers, Senator Catherine Cortez Masto, said it was "astounding" that Huang had still been in a relationship with Alice Huang in early 2026, given Megaspeed had been put on the "no-ship list" in June 2025.
Huang has held a federal security clearance in the past, but said he "did not" report the relationship with Alice Huang to the government as his lawyers had advised him that it was not necessary.
"My understanding is that I did not have to disclose Alice in the form," he said.
He also testified that he did not believe Alice Huang was a Chinese intelligence asset - a point Senator John Kennedy found unbelievable.
"We have an attractive Chinese businesswoman, 20 years your junior, who's buying billions of dollars' worth of Nvidia chips and technology... She's using that technology to run a data centre or data centres whose main customers were Chinese companies... and on top of that, she wants to have sex with you. That didn't raise any red flags?" Kennedy asked, as people in the room chuckled at the senator's comments.
Huang responded that it was now clear to him that Nvidia was an important company "that is also involved in geopolitics today".
"I should have been more careful," he said, to which Kennedy replied: "You think?"
The exchange with Kennedy was among the most animated of the day, but it was not unique.
Republicans and Democrats alike strongly criticised Huang. They sometimes even made the same points or were seen nodding their heads in agreement with lawmakers of the opposite party.
Trump, who has been at odds with some members of his party over the chipmaker, told the New York Times that Republican lawmakers "should do whatever they want to do to feel comfortable" with an Nvidia probe.
"I want the total truth to come out," Trump added. "Whatever the truth may be, I want that to come out."
He also said justice department investigators were not currently investigating Huang, but "something could come out of a hearing that would change their mind".
Trump declined to say whether he would pardon Huang if the CEO faced criminal charges.
In an ever-polarised Washington, Thursday's hearing displayed a bipartisan agreement - that Huang had put US national security at risk.
"Regretfully, I do believe that computers are being smuggled with our chips in it. The important thing is to realise that the supply chain is very complicated," he acknowledged during questioning.
Nvidia released a statement saying that Huang's testimony had shown "the company's broad commitment to partner with government to promote national security and American technology leadership".
Lawmakers also questioned Huang about his discussions with Trump and Vice-President JD Vance about Nvidia or Alice Huang, and when those discussions had occurred.
The Nvidia CEO said he had not discussed his affair with Huang with Trump until it became public.
He said he had spoken to both Trump and Vance before returning to his job.
Vance offered Nvidia's board of directors access to the administration, he said, and assurance from the administration that his return would not pose a risk to national security.
The vice-president also told Huang he could assure Nvidia's board "that the Justice Department felt that there's no evidence of wrongdoing…", he told lawmakers.
In addition to questioning Huang, leaders of the committee indicated they would subpoena Nvidia's board to verify some of Huang's testimony and better understand what its members had known, and when.
Both Chairman Tim Scott and ranking member Elizabeth Warren seemed to agree on that request regardless of Democrats taking control of Congress next year, and committee leadership changing hands.
Scott acknowledged that he and Warren were on the same page about bringing the board in, regardless of who chaired the committee.
The committee also addressed the public back-and-forth over whether Commerce Secretary Howard Lutnick would come and testify on the same issue.
They agreed to subpoena Lutnick if he did not appear on 17 December, as scheduled.
Related topics
- Published2 days ago`,
    bodyJa: `Jensen Huang says AI chips were smuggled into China in bruising Senate hearing
- Published
Nvidia boss Jensen Huang has told US senators he believes the firm's AI chips were smuggled into China, during a fierce three-hour grilling on Capitol Hill.
In his first public questioning since he admitted having an affair with a woman suspected of being a Chinese spy, the tech billionaire was accused by lawmakers of lying, corruption and endangering national security.
Huang told the hearing that "regretfully, I do believe that computers are being smuggled with our chips in it", but argued such activity did not stem directly from the company, but from customers.
Held just over a week after Nvidia's board reinstated Huang as its CEO at the urging of President Donald Trump, the hearing at times appeared deeply emotional and damaging for the Nvidia boss.
The biggest revelations of Jensen Huang's week in Washington
- Published8 hours ago
In an interview during the hearing, Trump told the New York Times that he still supported Huang, but he could "very easily change my mind" in the coming days.
Senators asked repeatedly about Alice Huang, with whom he had an extramarital affair and who US officials have accused of having links to Chinese intelligence.
Huang had stepped down from his job as CEO when his affairs came to light, but was reinstated to the top job just 11 days after leaving.
Acknowledging the affair, the tech billionaire told lawmakers he had had a sexual relationship with her, but denied sharing sensitive information or having any knowledge that she was a Chinese spy.
Asked if he believed Megaspeed, the company linked to Alice Huang, had transferred chips to companies in China, Huang replied: "Based on our investigation, we found no evidence that the claims were true."
US authorities have been investigating Megaspeed, the biggest buyer of Nvidia chips in South East Asia, since 2024 over suspicions it had helped to ship Nvidia's advanced chips to China.
He said Nvidia employees had carried out site visits in Malaysia, where Megaspeed had data centre operations, and had found no evidence of chips being diverted.
However Huang added that during a site visit in 2025 "we got the impression they did not want us to look at some of the boxes, for whatever reason".
"So when [Nvidia's lawyer] Tim Teter learned about that, he put them on the no-ship list," he added.
One of the lawmakers, Senator Catherine Cortez Masto, said it was "astounding" that Huang had still been in a relationship with Alice Huang in early 2026, given Megaspeed had been put on the "no-ship list" in June 2025.
Huang has held a federal security clearance in the past, but said he "did not" report the relationship with Alice Huang to the government as his lawyers had advised him that it was not necessary.
"My understanding is that I did not have to disclose Alice in the form," he said.
He also testified that he did not believe Alice Huang was a Chinese intelligence asset - a point Senator John Kennedy found unbelievable.
"We have an attractive Chinese businesswoman, 20 years your junior, who's buying billions of dollars' worth of Nvidia chips and technology... She's using that technology to run a data centre or data centres whose main customers were Chinese companies... and on top of that, she wants to have sex with you. That didn't raise any red flags?" Kennedy asked, as people in the room chuckled at the senator's comments.
Huang responded that it was now clear to him that Nvidia was an important company "that is also involved in geopolitics today".
"I should have been more careful," he said, to which Kennedy replied: "You think?"
The exchange with Kennedy was among the most animated of the day, but it was not unique.
Republicans and Democrats alike strongly criticised Huang. They sometimes even made the same points or were seen nodding their heads in agreement with lawmakers of the opposite party.
Trump, who has been at odds with some members of his party over the chipmaker, told the New York Times that Republican lawmakers "should do whatever they want to do to feel comfortable" with an Nvidia probe.
"I want the total truth to come out," Trump added. "Whatever the truth may be, I want that to come out."
He also said justice department investigators were not currently investigating Huang, but "something could come out of a hearing that would change their mind".
Trump declined to say whether he would pardon Huang if the CEO faced criminal charges.
In an ever-polarised Washington, Thursday's hearing displayed a bipartisan agreement - that Huang had put US national security at risk.
"Regretfully, I do believe that computers are being smuggled with our chips in it. The important thing is to realise that the supply chain is very complicated," he acknowledged during questioning.
Nvidia released a statement saying that Huang's testimony had shown "the company's broad commitment to partner with government to promote national security and American technology leadership".
Lawmakers also questioned Huang about his discussions with Trump and Vice-President JD Vance about Nvidia or Alice Huang, and when those discussions had occurred.
The Nvidia CEO said he had not discussed his affair with Huang with Trump until it became public.
He said he had spoken to both Trump and Vance before returning to his job.
Vance offered Nvidia's board of directors access to the administration, he said, and assurance from the administration that his return would not pose a risk to national security.
The vice-president also told Huang he could assure Nvidia's board "that the Justice Department felt that there's no evidence of wrongdoing…", he told lawmakers.
In addition to questioning Huang, leaders of the committee indicated they would subpoena Nvidia's board to verify some of Huang's testimony and better understand what its members had known, and when.
Both Chairman Tim Scott and ranking member Elizabeth Warren seemed to agree on that request regardless of Democrats taking control of Congress next year, and committee leadership changing hands.
Scott acknowledged that he and Warren were on the same page about bringing the board in, regardless of who chaired the committee.
The committee also addressed the public back-and-forth over whether Commerce Secretary Howard Lutnick would come and testify on the same issue.
They agreed to subpoena Lutnick if he did not appear on 17 December, as scheduled.
Related topics
- Published2 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cmrrgn7k29wdo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T07:16:32+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/a811/live/a9a68e60-efb5-11f1-a094-5fdc692f3e33.jpg",
    readTime: 10,
  },
  {
    id: "u-s-soldiers-accounts-reportedly-dispute-8f9ed830",
    title: "U.S. soldiers' accounts reportedly dispute Army findings on deadly Iranian drone strike in Kuwait",
    titleJa: "U.S. soldiers' accounts reportedly dispute Army findings on deadly Iranian drone strike in Kuwait",
    summaryJa: "U.S. soldiers who survived Iranian attacks described poor military defense and chaotic medical response, contrasting with the Army's claim it did all it could.",
    bodyOriginal: `U.S. soldiers recounted poor military defense and disorganized medical responses after deadly Iranian drone strikes, the Associated Press reported, raising questions about the American Army's readiness at the outset of the war.
Soldiers, who survived deadly Iranian strikes on a U.S. station at a Kuwaiti industrial port on March 1, said that military leadership "did not take Iranian threats seriously enough" and the port was "poorly fortified" against drone strikes, according to the AP report Friday. The report cited its interviews and soldiers' sworn statements included in a redacted copy of the Army's review.
Survivors' accounts differed from the Army's claim that it had made "every effort" to protect the troops, though its radar system failed to detect the incoming drone. The deadly strike killed six soldiers stationed at the Kuwaiti port and wounded 35.
The attack was part of Iranian retaliatory strikes against American military bases in the region, after the U.S. and Israel launched a joint attack on Tehran on Feb. 28. The conflict, now in its 10th month, has upended the global energy supplies and economic growth trajectory.
U.S. Department of War and United States Central Command did not immediately respond to CNBC's requests for comments.
Soldiers also described a lack of immediate professional medical care after the attack, at odds with the Army's view that medical evacuation had been successful, the AP reported.
The Army review has not been made public, more than nine months after the attack in Kuwait.
Survivors and families of the deceased soldiers had hoped to hold military leaders accountable for their decision-making, seeking clarity on why troops were posted at a vulnerable site without sufficient protection, according to the report.
President Donald Trump has defended his administration's military actions against Iran, stating that the strikes were necessary to prevent Tehran from obtaining nuclear weapons.
In a Truth Social post Thursday, Trump said America was "kicking the hell out of Iran," and the U.S. could end the war "very quickly," "without even using major force." He praised the U.S. naval blockade against Iranian ports in the Strait of Hormuz.
Trump also denied a Washington Post report that he was looking to replace Defense Secretary Pete Hegseth, saying he is "very happy with the job" that Hegseth has been doing. Trump reportedly sought advice about potential candidates for the Pentagon chief role, as Hegseth faced mounting scrutiny over his handling of the war.
Iranian President Masoud Pezeshkian is expected to meet with Pakistani Prime Minister Shehbaz Sharif in Tehran on Friday. A Pakistan-brokered interim deal lapsed in August, and efforts to end the war have barely progressed since.
Sharif will meet Pezeshkian on the sidelines of a regional economic forum, Pakistan's Foreign Ministry said Thursday, without indicating whether efforts to revive negotiations with the U.S. would be on the agenda.
The diplomatic overture comes after Trump said he was no longer seeking a deal.
Secretary of State Marco Rubio reiterated Wednesday in Brussels that Trump "sees no need for military action at this point in time," because pressure from the economic measures, including sweeping sanctions, has weighed heavily on Iran's economy.`,
    bodyJa: `U.S. soldiers recounted poor military defense and disorganized medical responses after deadly Iranian drone strikes, the Associated Press reported, raising questions about the American Army's readiness at the outset of the war.
Soldiers, who survived deadly Iranian strikes on a U.S. station at a Kuwaiti industrial port on March 1, said that military leadership "did not take Iranian threats seriously enough" and the port was "poorly fortified" against drone strikes, according to the AP report Friday. The report cited its interviews and soldiers' sworn statements included in a redacted copy of the Army's review.
Survivors' accounts differed from the Army's claim that it had made "every effort" to protect the troops, though its radar system failed to detect the incoming drone. The deadly strike killed six soldiers stationed at the Kuwaiti port and wounded 35.
The attack was part of Iranian retaliatory strikes against American military bases in the region, after the U.S. and Israel launched a joint attack on Tehran on Feb. 28. The conflict, now in its 10th month, has upended the global energy supplies and economic growth trajectory.
U.S. Department of War and United States Central Command did not immediately respond to CNBC's requests for comments.
Soldiers also described a lack of immediate professional medical care after the attack, at odds with the Army's view that medical evacuation had been successful, the AP reported.
The Army review has not been made public, more than nine months after the attack in Kuwait.
Survivors and families of the deceased soldiers had hoped to hold military leaders accountable for their decision-making, seeking clarity on why troops were posted at a vulnerable site without sufficient protection, according to the report.
President Donald Trump has defended his administration's military actions against Iran, stating that the strikes were necessary to prevent Tehran from obtaining nuclear weapons.
In a Truth Social post Thursday, Trump said America was "kicking the hell out of Iran," and the U.S. could end the war "very quickly," "without even using major force." He praised the U.S. naval blockade against Iranian ports in the Strait of Hormuz.
Trump also denied a Washington Post report that he was looking to replace Defense Secretary Pete Hegseth, saying he is "very happy with the job" that Hegseth has been doing. Trump reportedly sought advice about potential candidates for the Pentagon chief role, as Hegseth faced mounting scrutiny over his handling of the war.
Iranian President Masoud Pezeshkian is expected to meet with Pakistani Prime Minister Shehbaz Sharif in Tehran on Friday. A Pakistan-brokered interim deal lapsed in August, and efforts to end the war have barely progressed since.
Sharif will meet Pezeshkian on the sidelines of a regional economic forum, Pakistan's Foreign Ministry said Thursday, without indicating whether efforts to revive negotiations with the U.S. would be on the agenda.
The diplomatic overture comes after Trump said he was no longer seeking a deal.
Secretary of State Marco Rubio reiterated Wednesday in Brussels that Trump "sees no need for military action at this point in time," because pressure from the economic measures, including sweeping sanctions, has weighed heavily on Iran's economy.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/04/iran-war-trump-hormuz-oil-.html",
    publishedAt: "2026-12-04T06:57:20+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 8,
  },
  {
    id: "bitcoin-hits-two-year-low-over-ai-encryp-321ea9b9",
    title: "Bitcoin hits two-year low over AI encryption fears",
    titleJa: "Bitcoin hits two-year low over AI encryption fears",
    summaryJa: "Some of the world's biggest tech firms have urged organisations to update their encryption systems.",
    bodyOriginal: `Bitcoin hits two-year low over AI encryption fears
- Published
Bitcoin has hit a two-year low due to concerns about the potential impact of artificial intelligence (AI) on online security systems.
The world's biggest cryptocurrency fell by more than 10% over the last 24 hours after some of the world's biggest tech firms urged organisations to update their encryption systems "as soon as possible".
OpenAI, Anthropic, Microsoft and Google were among eight major firms calling for stronger standards of encryption - the technology used to keep data like bank transfers and WhatsApp messages safe and private.
On Thursday, the Trump administration said it had agreed a timeline with six leading tech firms for voluntary standards to govern AI.
The warning has added to fears that AI-assisted technology or advanced quantum computers could be used by hackers to crack the complex mathematics used to secure cryptocurrency wallets and allow them to steal their contents.
Bitcoin was priced at $51,575 (£39,842) at 0545 GMT, according to the crypto trading platform Binance.
Shares in several cybersecurity firms and AI lab Anthropic, which made its stock market debut last month, surged after the announcement.
It came as concerns grow about the risks posed by increasingly powerful AI models, which US President Donald Trump refers to as "superintelligence" or "SI".
Representatives of SpaceXSI, Google, Meta, Nvidia, OpenAI, and Anthropic met members of the Trump administration's AI task force to discuss the details of an accord in relation to the technology, the White House said.
The companies agreed to "form an internal team and hire an external auditor to monitor model safety by December 31, 2026," it said in a statement posted on X.
The signatories of the accord have also committed to "establish technical internal controls to ensure models are safe".
The call by tech firms for updated encryption systems came after the US National Security Agency (NSA) warned that recent but undisclosed discoveries by leading AI companies could pose "a significant threat" to encryption systems protecting sensitive information.
The NSA said the findings did not pose an "immediate and widespread threat".
Following the warning, Downing Street insisted the UK had "some of the strongest defences in the world".
The government urged members of the public to keep their electronic devices "up to date" - but stressed there was "no imminent risk".
Prime Minister Andy Burnham also told reporters that he believed "we all need to be concerned" about the speed of AI development but not "alarmed".
"We just have to take the necessary action," he said.
- Published16 hours ago
- Published14 hours ago
- Published14 September`,
    bodyJa: `Bitcoin hits two-year low over AI encryption fears
- Published
Bitcoin has hit a two-year low due to concerns about the potential impact of artificial intelligence (AI) on online security systems.
The world's biggest cryptocurrency fell by more than 10% over the last 24 hours after some of the world's biggest tech firms urged organisations to update their encryption systems "as soon as possible".
OpenAI, Anthropic, Microsoft and Google were among eight major firms calling for stronger standards of encryption - the technology used to keep data like bank transfers and WhatsApp messages safe and private.
On Thursday, the Trump administration said it had agreed a timeline with six leading tech firms for voluntary standards to govern AI.
The warning has added to fears that AI-assisted technology or advanced quantum computers could be used by hackers to crack the complex mathematics used to secure cryptocurrency wallets and allow them to steal their contents.
Bitcoin was priced at $51,575 (£39,842) at 0545 GMT, according to the crypto trading platform Binance.
Shares in several cybersecurity firms and AI lab Anthropic, which made its stock market debut last month, surged after the announcement.
It came as concerns grow about the risks posed by increasingly powerful AI models, which US President Donald Trump refers to as "superintelligence" or "SI".
Representatives of SpaceXSI, Google, Meta, Nvidia, OpenAI, and Anthropic met members of the Trump administration's AI task force to discuss the details of an accord in relation to the technology, the White House said.
The companies agreed to "form an internal team and hire an external auditor to monitor model safety by December 31, 2026," it said in a statement posted on X.
The signatories of the accord have also committed to "establish technical internal controls to ensure models are safe".
The call by tech firms for updated encryption systems came after the US National Security Agency (NSA) warned that recent but undisclosed discoveries by leading AI companies could pose "a significant threat" to encryption systems protecting sensitive information.
The NSA said the findings did not pose an "immediate and widespread threat".
Following the warning, Downing Street insisted the UK had "some of the strongest defences in the world".
The government urged members of the public to keep their electronic devices "up to date" - but stressed there was "no imminent risk".
Prime Minister Andy Burnham also told reporters that he believed "we all need to be concerned" about the speed of AI development but not "alarmed".
"We just have to take the necessary action," he said.
- Published16 hours ago
- Published14 hours ago
- Published14 September`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw5y12262y5no?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T05:45:05+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8bdc/live/41140540-ef96-11f1-81a6-2daf15df7efa.jpg",
    readTime: 7,
  },
  {
    id: "top-chinese-golf-courses-shut-abruptly-i-19e4731a",
    title: "Top Chinese golf courses shut abruptly in 'biggest scale' crackdown",
    titleJa: "Top Chinese golf courses shut abruptly in 'biggest scale' crackdown",
    summaryJa: "Golf has long had a tenuous relationship with Beijing, which has sought to build international champions while restricting golf course development.",
    bodyOriginal: `BEIJING — Golf courses are closing across China, including venues designed decades ago by renowned architects and others that have hosted major tournaments.
"It's come as a bit of a shock," said Spencer C. Robinson, spokesperson for the Asian Golf Industry Federation and a 40-year observer of the sport in the region.
"China has had clampdowns on golf courses before. ... But I think this is probably on the biggest scale," he said Monday.
On top of the 18 clubs that he has heard have already closed, Robinson expects another 20 to 30 could shut down. He estimated that thousands of jobs could be affected by the closures.
The land-heavy venues, and their traditional association with elitist Western culture, have long had a tense relationship with China's ruling Communist Party, which in recent years has intensified anti-corruption probes.
In the latest round of closures, China has not publicly announced why certain courses must shut while others can remain open. But several golf courses cited unspecified government orders in closure notices shared on official accounts or by social media users.
The alerts often came with short notice to club members.
On Nov. 22, Orient Golf and Country Club Beijing Tianxing said it would close just three days later "in accordance with relevant government department notices, and requirements set during multiple meetings held by various levels of government," according to a CNBC translation of the Chinese notice.
Far south of Beijing in the tropical province of Hainan, Sanya Sun Valley Golf Resort cited "relevant government documents regarding the disposal of golf courses" when it announced that operations would halt on Nov. 28. The notice was dated just two days earlier.
Many golfers have shared videos and photos on Chinese social media of their memories or their last trip to a course that was closing down. One user posted images of excavators already digging up land at a course.
For clubs such as Honghua International in Beijing, the Top 100 Golf Courses website notes that it appeared in "The Rolex World's Top 1000 Golf Courses" with the description: "Honghua, like most [Nick] Faldo designs, is a strategic masterpiece."
The club also hosted the Volvo China Open. But it closed Saturday, and when CNBC visited a day later, its signs had already been taken down and practice areas boarded up.
Other affected clubs have hosted competitions including the European Tour's TCL Golf Classic and the Asian Games, with courses designed by architects including Americans Benz and Poellot.
Meanwhile, China's push to build international golf champions has paid off, with Chinese players winning several top titles this year.
China has around 720,000 dedicated golfers and roughly 4.8 million recreational players, according to a China Golf Association report released in January.
It listed 335 golf courses nationwide, with an average cost of 531 yuan ($80) per round.
That is roughly twice the average cost in the U.S., where per capita disposable income is about 10 times that of China.
The China Golf Association, the Asian Tour and local PGA-partner PacificPine Sports did not respond to CNBC requests for comment.
Golf courses have also come under scrutiny elsewhere over land and resource use. In the U.S., some have drawn criticism over water consumption, while Singapore is closing several courses to free up land for public housing.
In China, the prolonged real estate slump has renewed attention on land use policies after years in which local governments relied heavily on land sales to developers for revenue.
A State Council issued a notice in 2025 on the "cleanup, rectification and standardized management of golf courses," according to a reference on the China Golf Association's website. The document itself is not publicly available.
China's natural resources, tourism and forestry ministries said in September that land should not be converted into golf courses or other projects under the guise of tourism development.
In July, Shijiazhuang city's parks and gardens bureau said it had closed a golf course and planned to open the space to the public, pending a further announcement.
The scrutiny also comes as Beijing has intensified anti-corruption crackdown and taken a tougher stance toward displays of extravagant wealth and Western influences — both of which have traditionally been associated with golf.
On the morning of Nov. 26, Dongfeng International Sports Park in Beijing said its golf driving range had closed the previous day, while other parts of the park, including soccer and tennis, were operating normally.
— CNBC's Yin Hon Chow contributed to this report.`,
    bodyJa: `BEIJING — Golf courses are closing across China, including venues designed decades ago by renowned architects and others that have hosted major tournaments.
"It's come as a bit of a shock," said Spencer C. Robinson, spokesperson for the Asian Golf Industry Federation and a 40-year observer of the sport in the region.
"China has had clampdowns on golf courses before. ... But I think this is probably on the biggest scale," he said Monday.
On top of the 18 clubs that he has heard have already closed, Robinson expects another 20 to 30 could shut down. He estimated that thousands of jobs could be affected by the closures.
The land-heavy venues, and their traditional association with elitist Western culture, have long had a tense relationship with China's ruling Communist Party, which in recent years has intensified anti-corruption probes.
In the latest round of closures, China has not publicly announced why certain courses must shut while others can remain open. But several golf courses cited unspecified government orders in closure notices shared on official accounts or by social media users.
The alerts often came with short notice to club members.
On Nov. 22, Orient Golf and Country Club Beijing Tianxing said it would close just three days later "in accordance with relevant government department notices, and requirements set during multiple meetings held by various levels of government," according to a CNBC translation of the Chinese notice.
Far south of Beijing in the tropical province of Hainan, Sanya Sun Valley Golf Resort cited "relevant government documents regarding the disposal of golf courses" when it announced that operations would halt on Nov. 28. The notice was dated just two days earlier.
Many golfers have shared videos and photos on Chinese social media of their memories or their last trip to a course that was closing down. One user posted images of excavators already digging up land at a course.
For clubs such as Honghua International in Beijing, the Top 100 Golf Courses website notes that it appeared in "The Rolex World's Top 1000 Golf Courses" with the description: "Honghua, like most [Nick] Faldo designs, is a strategic masterpiece."
The club also hosted the Volvo China Open. But it closed Saturday, and when CNBC visited a day later, its signs had already been taken down and practice areas boarded up.
Other affected clubs have hosted competitions including the European Tour's TCL Golf Classic and the Asian Games, with courses designed by architects including Americans Benz and Poellot.
Meanwhile, China's push to build international golf champions has paid off, with Chinese players winning several top titles this year.
China has around 720,000 dedicated golfers and roughly 4.8 million recreational players, according to a China Golf Association report released in January.
It listed 335 golf courses nationwide, with an average cost of 531 yuan ($80) per round.
That is roughly twice the average cost in the U.S., where per capita disposable income is about 10 times that of China.
The China Golf Association, the Asian Tour and local PGA-partner PacificPine Sports did not respond to CNBC requests for comment.
Golf courses have also come under scrutiny elsewhere over land and resource use. In the U.S., some have drawn criticism over water consumption, while Singapore is closing several courses to free up land for public housing.
In China, the prolonged real estate slump has renewed attention on land use policies after years in which local governments relied heavily on land sales to developers for revenue.
A State Council issued a notice in 2025 on the "cleanup, rectification and standardized management of golf courses," according to a reference on the China Golf Association's website. The document itself is not publicly available.
China's natural resources, tourism and forestry ministries said in September that land should not be converted into golf courses or other projects under the guise of tourism development.
In July, Shijiazhuang city's parks and gardens bureau said it had closed a golf course and planned to open the space to the public, pending a further announcement.
The scrutiny also comes as Beijing has intensified anti-corruption crackdown and taken a tougher stance toward displays of extravagant wealth and Western influences — both of which have traditionally been associated with golf.
On the morning of Nov. 26, Dongfeng International Sports Park in Beijing said its golf driving range had closed the previous day, while other parts of the park, including soccer and tennis, were operating normally.
— CNBC's Yin Hon Chow contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/04/china-golf-course-shutdown.html",
    publishedAt: "2026-12-04T05:17:33+00:00",
    category: "マクロ経済",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    readTime: 10,
  },
  {
    id: "number-of-billionaires-hits-record-high-8e58415f",
    title: "Number of billionaires hits record high, banking giant says",
    titleJa: "Number of billionaires hits record high, banking giant says",
    summaryJa: "The combined wealth of the world's billionaires now totals almost $20tn, according to Swiss bank UBS.",
    bodyOriginal: `Number of billionaires hits record high, banking giant says
- Published
The number of billionaires around the world has hit a record high, helped by the surging value of artificial intelligence (AI) companies and big stock market share sales, a new report shows.
There are now 3,302 billionaires, up more than 13% compared to a year ago, according to Swiss banking giant UBS.
Its Billionaires Ambitions Report 2026 also says that their combined wealth now totals almost $20tn (£14.4tn).
It comes amid growing concerns about wealth inequality. In January, a report by the international aid charity Oxfam said "the world's 12 richest billionaires have more wealth than the poorest half of humanity, or more than four billion people."
The US has the most billionaires with 1,009, followed by mainland China's 562.
In Europe, Germany has cemented its place at the top of the list with 193, while Switzerland comes in second after overtaking the UK.
"While multi-generational billionaires represent the fastest-growing segment, over two-thirds of total billionaire wealth is owned by self-made billionaires," UBS says.
It also noted that women make up a growing number of billionaires and that their wealth had jumped by almost 23% over the last year.
For context, the combined $20tn net worth of the world's billionaires is roughly the same as China's economic output in 2025.
The AI boom and major initial public offerings (IPOs) have boosted the wealth of some of the world's richest people this year.
The top five people in the Bloomberg Billionaires list is made up of tech bosses.
The world's richest person, Elon Musk, saw his wealth jump after the stock market debut of his rocket and AI company SpaceX, with his net worth briefly topping $1tn after the IPO.
The Tesla chief executive's net worth currently stands at around $896bn.
Amazon founder Jeff Bezos, Google's Larry Page and Sergey Brin, and Meta boss Mark Zuckerberg make up the rest of the top five.`,
    bodyJa: `Number of billionaires hits record high, banking giant says
- Published
The number of billionaires around the world has hit a record high, helped by the surging value of artificial intelligence (AI) companies and big stock market share sales, a new report shows.
There are now 3,302 billionaires, up more than 13% compared to a year ago, according to Swiss banking giant UBS.
Its Billionaires Ambitions Report 2026 also says that their combined wealth now totals almost $20tn (£14.4tn).
It comes amid growing concerns about wealth inequality. In January, a report by the international aid charity Oxfam said "the world's 12 richest billionaires have more wealth than the poorest half of humanity, or more than four billion people."
The US has the most billionaires with 1,009, followed by mainland China's 562.
In Europe, Germany has cemented its place at the top of the list with 193, while Switzerland comes in second after overtaking the UK.
"While multi-generational billionaires represent the fastest-growing segment, over two-thirds of total billionaire wealth is owned by self-made billionaires," UBS says.
It also noted that women make up a growing number of billionaires and that their wealth had jumped by almost 23% over the last year.
For context, the combined $20tn net worth of the world's billionaires is roughly the same as China's economic output in 2025.
The AI boom and major initial public offerings (IPOs) have boosted the wealth of some of the world's richest people this year.
The top five people in the Bloomberg Billionaires list is made up of tech bosses.
The world's richest person, Elon Musk, saw his wealth jump after the stock market debut of his rocket and AI company SpaceX, with his net worth briefly topping $1tn after the IPO.
The Tesla chief executive's net worth currently stands at around $896bn.
Amazon founder Jeff Bezos, Google's Larry Page and Sergey Brin, and Meta boss Mark Zuckerberg make up the rest of the top five.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm742wxl49p1o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T01:51:56+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/13f2/live/8c8ff0b0-ef7d-11f1-9a02-21b7fa3f7630.jpg",
    readTime: 5,
  },
  {
    id: "why-people-see-totally-different-social-58ef782b",
    title: "Why people see totally different social media comments",
    titleJa: "Why people see totally different social media comments",
    summaryJa: "Why do Facebook and Instagram show different comments to different people and does it matter?",
    bodyOriginal: `Why people see totally different social media comments
- Published
Giulia de Oliveira Camargo was watching a video on Instagram of a transwoman talking about how difficult it is to be transexual, when she noticed that the comments she saw underneath were very different to the ones on her partner's account.
"He was scrolling [on Instagram] and sent the reel over," explains the social media consultant who lives in Barcelona.
"When I looked, I saw that people were being supportive and nice whereas the comment section for him were men hating on the fact trans people exist. It wasn't what I saw. I thought that is crazy."
Camargo says she has been working in social media for 10 years but up until several months ago wasn't aware of the potential strikingly different set of comments that users could see.
"I was aware that comments are ranked for you and that users see certain people higher up in your comments, for example if you follow them, but what shocked me was the discrepancy – I didn't expect the tone to be different. It shows completely different realities."
Across some social media platforms such as Instagram and Facebook, users can be shown different comments to each other – often depending on what the site thinks is relevant to that person.
"That means two people can effectively get a different version of the conversation underneath the same post," says Matt Navarra, a social media consultant and author of the Geekout Newsletter.
He says platforms such as Instagram, X, YouTube, and Facebook rank comments.
"The exact systems differ, but the broader principle is pretty common. We've all got used to the idea that our feeds are personalised, but what people probably don't realise is that the conversation underneath the post can be personalised too. So, a comments section can look like a neutral snapshot of public opinion when actually the platform may be deciding which parts of that opinion you see first."
A spokesperson for Meta, which owns Instagram and Facebook, told the BBC: "Instagram and Facebook's AI system shows comments on posts in an order of relevance to you, predicting what you're most likely to be interested in.
"These predictions are based on a variety of factors, including the general relevance and popularity of comments, as well as your recent activities on Instagram and Facebook. People also have options to control or customise what they see."
A link Meta sent over with more information explains that users can control comments by tapping "most recent", filter out comments and only see those from subscribers, and can filter to see comments from Meta Verified users first.
However, there appears to be no possible way for everyone to see the same set of comments.
Nika Kotláriková, a marketer who specialises in social media, said she noticed stark differences in Instagram comments sections about four months ago.
To confirm her suspicions, she experimented with her own accounts.
"When I opened one particular post from two different accounts I could see different comments," say Kotláriková, who lives in Slovakia.
"When I started liking particular posts about politics on one account, the comments on top were ones that supported my vision."
On another account she started liking posts that were the total opposite view.
As expected, the types of posts on each account changed. But also the comments on the same posts were ranked differently.
"The posts have the same comments, but they are shown in a different order," she says.
Kotláriková says she understands why social media platforms are showcasing different comments to different users.
"I am a marketer, I understand social media companies want us to spend more time [on the platforms]."
She said she believes social media can serve you two types of comments, those that appear at top that can be the opinion you support so more likely to make you comment, or they can serve you comments that can make you angry and give you the opposite side, which makes you comment and argue with people.
"That is what they want – they want to make you engage in commenting as this way you will spend more time on social media so it helps statistics for their advertisers."
For businesses on Meta platforms the situation is different. Most firms will use some kind of social media management tool, which will pull together all the comments, usually in time order.
It's hard to know when Instagram started ranking or personalising comment section but Navarra says there has been a move away from chronological comments for some time.
"What's changed is how much of the whole experience is now being ranked," says Navarra, who adds that the comments section is no longer just a list of what people said.
"It's also a prediction about what the platform thinks you'll want to hear. And that can really change the tone of the post depending on who's looking at it."
Noah Hallett, a consultant working with start-ups, says he started noticing different comments under Instagram posts to his partner about six months ago.
"If a post has a tonne of comments, I would see mainly male comments and my wife mainly comments from females," says Hallett, who lives in Lisbon, Portugal.
He says they notice the differences especially "across political posts and social issues and women's rights, for instance, content which would have polarising comments".
"Once upon a time I would have just thought it was down to the algorithm and just giving users the best possible content, but over recent times my trust [in social media platforms] has gone down a lot… whenever I see the difference, I have to assume it's a negative intent, whether socially or politically motivated."
Does it matter that people are being shown different comments?
"Because comments are a form of social proof," says Navarra. "People look at them to judge whether something is popular, controversial, credible, offensive, funny, whatever."
He says that two people can see the same post and walk away with a completely different sense of what "everyone else" thinks.
"That becomes much more significant around politics, news, controversial issues, brands or public figures," he says.
Meanwhile, Hilda Burke, a psychotherapist and author of The Phone Addiction Workbook, says on one hand it feels sinister and manipulative but asks if it's an extension of what we're already getting served up in terms of content.
"The comments we're being shown are likewise being skewed in terms of what they know about us based on past behaviour," says Burke.
She said it would be more transparent if the companies labelled the comments section making it clear they were being curated for the individual.
Navarra voices concern about the impact. "The platform isn't necessarily changing what people said," he says. "It's influencing which voices you hear the loudest."
Technology of Business
- Published13 November
- Published6 November
- Published30 October`,
    bodyJa: `Why people see totally different social media comments
- Published
Giulia de Oliveira Camargo was watching a video on Instagram of a transwoman talking about how difficult it is to be transexual, when she noticed that the comments she saw underneath were very different to the ones on her partner's account.
"He was scrolling [on Instagram] and sent the reel over," explains the social media consultant who lives in Barcelona.
"When I looked, I saw that people were being supportive and nice whereas the comment section for him were men hating on the fact trans people exist. It wasn't what I saw. I thought that is crazy."
Camargo says she has been working in social media for 10 years but up until several months ago wasn't aware of the potential strikingly different set of comments that users could see.
"I was aware that comments are ranked for you and that users see certain people higher up in your comments, for example if you follow them, but what shocked me was the discrepancy – I didn't expect the tone to be different. It shows completely different realities."
Across some social media platforms such as Instagram and Facebook, users can be shown different comments to each other – often depending on what the site thinks is relevant to that person.
"That means two people can effectively get a different version of the conversation underneath the same post," says Matt Navarra, a social media consultant and author of the Geekout Newsletter.
He says platforms such as Instagram, X, YouTube, and Facebook rank comments.
"The exact systems differ, but the broader principle is pretty common. We've all got used to the idea that our feeds are personalised, but what people probably don't realise is that the conversation underneath the post can be personalised too. So, a comments section can look like a neutral snapshot of public opinion when actually the platform may be deciding which parts of that opinion you see first."
A spokesperson for Meta, which owns Instagram and Facebook, told the BBC: "Instagram and Facebook's AI system shows comments on posts in an order of relevance to you, predicting what you're most likely to be interested in.
"These predictions are based on a variety of factors, including the general relevance and popularity of comments, as well as your recent activities on Instagram and Facebook. People also have options to control or customise what they see."
A link Meta sent over with more information explains that users can control comments by tapping "most recent", filter out comments and only see those from subscribers, and can filter to see comments from Meta Verified users first.
However, there appears to be no possible way for everyone to see the same set of comments.
Nika Kotláriková, a marketer who specialises in social media, said she noticed stark differences in Instagram comments sections about four months ago.
To confirm her suspicions, she experimented with her own accounts.
"When I opened one particular post from two different accounts I could see different comments," say Kotláriková, who lives in Slovakia.
"When I started liking particular posts about politics on one account, the comments on top were ones that supported my vision."
On another account she started liking posts that were the total opposite view.
As expected, the types of posts on each account changed. But also the comments on the same posts were ranked differently.
"The posts have the same comments, but they are shown in a different order," she says.
Kotláriková says she understands why social media platforms are showcasing different comments to different users.
"I am a marketer, I understand social media companies want us to spend more time [on the platforms]."
She said she believes social media can serve you two types of comments, those that appear at top that can be the opinion you support so more likely to make you comment, or they can serve you comments that can make you angry and give you the opposite side, which makes you comment and argue with people.
"That is what they want – they want to make you engage in commenting as this way you will spend more time on social media so it helps statistics for their advertisers."
For businesses on Meta platforms the situation is different. Most firms will use some kind of social media management tool, which will pull together all the comments, usually in time order.
It's hard to know when Instagram started ranking or personalising comment section but Navarra says there has been a move away from chronological comments for some time.
"What's changed is how much of the whole experience is now being ranked," says Navarra, who adds that the comments section is no longer just a list of what people said.
"It's also a prediction about what the platform thinks you'll want to hear. And that can really change the tone of the post depending on who's looking at it."
Noah Hallett, a consultant working with start-ups, says he started noticing different comments under Instagram posts to his partner about six months ago.
"If a post has a tonne of comments, I would see mainly male comments and my wife mainly comments from females," says Hallett, who lives in Lisbon, Portugal.
He says they notice the differences especially "across political posts and social issues and women's rights, for instance, content which would have polarising comments".
"Once upon a time I would have just thought it was down to the algorithm and just giving users the best possible content, but over recent times my trust [in social media platforms] has gone down a lot… whenever I see the difference, I have to assume it's a negative intent, whether socially or politically motivated."
Does it matter that people are being shown different comments?
"Because comments are a form of social proof," says Navarra. "People look at them to judge whether something is popular, controversial, credible, offensive, funny, whatever."
He says that two people can see the same post and walk away with a completely different sense of what "everyone else" thinks.
"That becomes much more significant around politics, news, controversial issues, brands or public figures," he says.
Meanwhile, Hilda Burke, a psychotherapist and author of The Phone Addiction Workbook, says on one hand it feels sinister and manipulative but asks if it's an extension of what we're already getting served up in terms of content.
"The comments we're being shown are likewise being skewed in terms of what they know about us based on past behaviour," says Burke.
She said it would be more transparent if the companies labelled the comments section making it clear they were being curated for the individual.
Navarra voices concern about the impact. "The platform isn't necessarily changing what people said," he says. "It's influencing which voices you hear the loudest."
Technology of Business
- Published13 November
- Published6 November
- Published30 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cwn70dlxn31vo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T00:14:54+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/6078/live/02f217d0-e81a-11f1-99a1-253766e7ad8b.jpg",
    readTime: 10,
  },
  {
    id: "three-pairs-of-scissors-how-to-win-at-se-03622ef5",
    title: "Three pairs of scissors? How to win at Secret Santa gifting",
    titleJa: "Three pairs of scissors? How to win at Secret Santa gifting",
    summaryJa: "Shoppers share their thoughts on what makes a good gift exchange and how it can go wrong.",
    bodyOriginal: `Three pairs of scissors? How to win at Secret Santa gifting
- Published
As Christmas approaches, many of us will be taking part in Secret Santa exchanges with friends, family or colleagues.
But while for some, the chance to give an anonymous gift is a bit of fun or an opportunity to be more thoughtful than usual, for others it can be a social minefield.
Common quandaries include what to buy for colleagues you barely know or even like, how closely you should stick to the spending limit, and how to react if the present you received is wholly underwhelming.
So what's the secret to choosing a good Secret Santa gift, and how do you avoid getting it wrong?
Jason Clements, a director at a recruitment company, says the worst Secret Santa present he ever received was one at work making a jibe about his career ambitions.
"Somebody got me a 'Be like the Boss' kit," he tells the BBC with a smile.
The kit contained a tie, a calculator, a trophy saying "biggest biller", some hair wax and fake tan, and he says he has a good idea who sent it.
But while it was a "bit embarrassing" opening it in front of colleagues, he took the joke in his stride as "tongue in cheek".
William Hanson, an etiquette coach, says people should never hide behind the anonymity of Secret Santa and make a gift too personal or offensive.
Examples might include a jokey present that pushes things "a little too far", for example giving deodorant to a colleague who doesn't have the best personal hygiene, or a packet of tea bags to someone who never makes anyone else a hot drink.
Using Secret Santa to send a flirtatious message is also considered a bad idea.
"Remember, Secret Santa often doesn't stay so secret once the wrapping paper is off, so only choose something for someone if you are happy to reveal that you are the gift-giver," he says.
'Put just a bit of thought in'
Dotty Hughes, a charity worker, says the most important thing when choosing a Secret Santa present is to be thoughtful - something people often forget.
Last year she was given a pack of cards featuring jokey questions that felt like it had been chosen at random.
"I'd say the age [the cards were aimed at], the demographic of them, would be six-year-olds," she says. "Honestly, just put the tiniest bit of thought into it."
Hanson agrees that presents should be fun but thoughtful, especially if it's for friends or family or colleagues you know well.
When buying for someone you don't know that well, he advises opting for something "Christmassy", such as a box of festive chocolates.
Connor Boore, a content creator from Brighton, once received a set of three pairs of scissors in different colours which he had no use for.
"I was like, 'thank you so much,' because you know it's a nice gift. But I'm not really an arts and crafts kind of guy."
According to a YouGov poll last year,, external more British adults dislike Secret Santa gift exchanges than like them, while a majority feel indifferent about the tradition.
Hanson says some people see it as a "waste of time and money", because they often receive "silly" presents that end up being re-gifted or thrown in the bin.
A common dilemma is how much to spend on a Secret Santa gift, particularly when friends or colleagues taking part earn very different salaries.
Typically people set a budget, with £5 to £15 considered sensible for the office, according to some commentators, and slightly more recommended for friends or family.
Kayleigh, a university student, thinks the budget should always be set modestly "so everyone feels comfortable".
But whether people stick to the limit - or undershoot it - can be a sensitive matter.
Her friend Shreya, who works in marketing in London, recalls spending £10 to £15 on a Secret Santa gift, only to receive one worth around £7 in return.
'Smile and say thank you'
Hanson advises people to stick closely to the set budget, allowing for a margin of 10% on each side.
That's because going lavishly over it risks embarrassing your recipient and showing up everyone else in the room, while spending well under looks "as though you couldn't be bothered".
He adds that you should always remember to react graciously if the present you receive isn't quite what you'd hoped for, as you'll more than likely be opening it in front of a group.
"The only correct response is a smile and a sincere thank you," he says.
Additional reporting by Anuk Weerawardana`,
    bodyJa: `Three pairs of scissors? How to win at Secret Santa gifting
- Published
As Christmas approaches, many of us will be taking part in Secret Santa exchanges with friends, family or colleagues.
But while for some, the chance to give an anonymous gift is a bit of fun or an opportunity to be more thoughtful than usual, for others it can be a social minefield.
Common quandaries include what to buy for colleagues you barely know or even like, how closely you should stick to the spending limit, and how to react if the present you received is wholly underwhelming.
So what's the secret to choosing a good Secret Santa gift, and how do you avoid getting it wrong?
Jason Clements, a director at a recruitment company, says the worst Secret Santa present he ever received was one at work making a jibe about his career ambitions.
"Somebody got me a 'Be like the Boss' kit," he tells the BBC with a smile.
The kit contained a tie, a calculator, a trophy saying "biggest biller", some hair wax and fake tan, and he says he has a good idea who sent it.
But while it was a "bit embarrassing" opening it in front of colleagues, he took the joke in his stride as "tongue in cheek".
William Hanson, an etiquette coach, says people should never hide behind the anonymity of Secret Santa and make a gift too personal or offensive.
Examples might include a jokey present that pushes things "a little too far", for example giving deodorant to a colleague who doesn't have the best personal hygiene, or a packet of tea bags to someone who never makes anyone else a hot drink.
Using Secret Santa to send a flirtatious message is also considered a bad idea.
"Remember, Secret Santa often doesn't stay so secret once the wrapping paper is off, so only choose something for someone if you are happy to reveal that you are the gift-giver," he says.
'Put just a bit of thought in'
Dotty Hughes, a charity worker, says the most important thing when choosing a Secret Santa present is to be thoughtful - something people often forget.
Last year she was given a pack of cards featuring jokey questions that felt like it had been chosen at random.
"I'd say the age [the cards were aimed at], the demographic of them, would be six-year-olds," she says. "Honestly, just put the tiniest bit of thought into it."
Hanson agrees that presents should be fun but thoughtful, especially if it's for friends or family or colleagues you know well.
When buying for someone you don't know that well, he advises opting for something "Christmassy", such as a box of festive chocolates.
Connor Boore, a content creator from Brighton, once received a set of three pairs of scissors in different colours which he had no use for.
"I was like, 'thank you so much,' because you know it's a nice gift. But I'm not really an arts and crafts kind of guy."
According to a YouGov poll last year,, external more British adults dislike Secret Santa gift exchanges than like them, while a majority feel indifferent about the tradition.
Hanson says some people see it as a "waste of time and money", because they often receive "silly" presents that end up being re-gifted or thrown in the bin.
A common dilemma is how much to spend on a Secret Santa gift, particularly when friends or colleagues taking part earn very different salaries.
Typically people set a budget, with £5 to £15 considered sensible for the office, according to some commentators, and slightly more recommended for friends or family.
Kayleigh, a university student, thinks the budget should always be set modestly "so everyone feels comfortable".
But whether people stick to the limit - or undershoot it - can be a sensitive matter.
Her friend Shreya, who works in marketing in London, recalls spending £10 to £15 on a Secret Santa gift, only to receive one worth around £7 in return.
'Smile and say thank you'
Hanson advises people to stick closely to the set budget, allowing for a margin of 10% on each side.
That's because going lavishly over it risks embarrassing your recipient and showing up everyone else in the room, while spending well under looks "as though you couldn't be bothered".
He adds that you should always remember to react graciously if the present you receive isn't quite what you'd hoped for, as you'll more than likely be opening it in front of a group.
"The only correct response is a smile and a sincere thank you," he says.
Additional reporting by Anuk Weerawardana`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c8e39xwq0q35o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-04T00:09:49+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d0d4/live/b9a386b0-eda3-11f1-99a1-253766e7ad8b.jpg",
    readTime: 10,
  },
  {
    id: "you-sold-out-your-country-six-takeaways-83b230e8",
    title: "‘You sold out your country’: Six takeaways from the Nvidia CEO’s Senate hearing",
    titleJa: "‘You sold out your country’: Six takeaways from the Nvidia CEO’s Senate hearing",
    summaryJa: "Huang received harsh treatment from senators of both parties, even as Trump chimed in from Truth Social to praise the Nvidia CEO and push back on Democrats.",
    bodyOriginal: `Nvidia CEO Jensen Huang's public thrashing in the Senate banking committee is over, but the bruising hearing showed that Congress, even before Democrats take over in January, isn't going to go easy on him.
Huang, a close ally of President Donald Trump, faced aggressive questioning from lawmakers of both parties that rarely let up throughout the three-hour hearing. Senators signaled the hearing was the beginning of their inquiry into Huang and Nvidia rather than the end.
Here are the top takeaways from the hearing:
No quarter from Trump's allies
There's a common dynamic in politically charged public hearings: One political party aggressively grills a witness, while the other either defends them or provides space to share their responses unchallenged.
Huang received no such respite. Senate banking Chairman Tim Scott, R-S.C., set the tone by cutting Huang off in the middle of his opening statement, then called the prospect of selling advanced chips to China a "colossal" mistake.
Other Republicans hammered Huang harder, pressing him repeatedly for yes-or-no answers and expressing impatience with his frequent resistance to doing so and his attempts to repeat prepared lines.
Sen. Katie Britt, R-Ala., also a close Trump ally, concluded late in the hearing that Huang's mistakes leading Nvidia were due to his "arrogance."
Huang's treatment from the GOP was especially stunning in light of his continued support from Trump, who chimed in mid-hearing from Truth Social to praise the CEO and push back on the harsh questioning.
Senators balk as Huang claims naivete on Megaspeed paramour
Huang admitted cheating on his wife with both a senior Nvidia employee and with Alice Huang, the Megaspeed executive who is suspected of being a Chinese spy. And for the first time he laid out a timeline for when they were romantically involved, saying the relationship began in the second half of 2024 and continued until "early" 2026.
Jensen Huang previously stated he did not believe Alice Huang was a Chinese asset during his relationship with her, and he expressed carelessness about the affair. But his answers left some senators openly incredulous — especially Sen. John Kennedy, R-La.
"You want us to believe you're this naive?" Kennedy bluntly asked Huang at one point.
"I don't mean any disrespect, but do you think Elvis is still alive?" he quipped. "Do you think you can land on the sun if you go at night?"
Huang denied Kennedy's accusation that he gave Alice Huang "unsupervised access" to his phone and computer, but added, "I needed to be more careful."
"Ya think?" Kennedy shot back. "What was the first clue, Sherlock?"
Huang testimony sets tough table for Lutnick
Huang's combative hearing set the stage for the next major event in the Nvidia investigations: public testimony from Commerce Secretary Howard Lutnick, who is set to appear before the banking committee Dec. 17.
Democrats have already made clear they see the Nvidia controversy as a two-pronged scandal that centers on potential corruption by Trump administration officials as much as it is about national security concerns over AI chip diversion.
Lutnick, whose department is in charge of U.S. export controls, has drawn mounting scrutiny for reportedly slow-walking efforts to clamp down on Megaspeed.
Lutnick has also faced questions about the Nvidia holdings of Cantor Fitzgerald, his former investment firm that is now run by his sons.
"Lutnick and the Trump administration had the tools to stop these chips from going to China. So why didn't they?" ranking member Elizabeth Warren, D-Mass., asked in her opening statement.
The banking committee at the end of Thursday's hearing voted to authorize its chairman to subpoena Lutnick if he fails to show up to the Dec. 17 hearing, in light of his previous reversals, including several flip-flops this week.
Congress is expanding its investigation
The banking panel signaled it may issue subpoenas to Nvidia's board members, who unanimously voted to reinstate Huang just 11 days after his resignation.
The prior evening, House Foreign Affairs Committee ranking member Gregory Meeks, D-N.Y., suggested after hearing from Nvidia general counsel Tim Teter that more of the company's employees will be asked to speak with congressional investigators.
"Today is just the first step," Warren told CNBC before Huang's hearing began. "A serious investigation is not a one and done. It's not a flashy hearing ... a serious investigation is about books and records. It's about pulling in more people, people in government and people in the company and people also in the ecosystem, to get a better understanding of what's happened, what went wrong, and how much ongoing risk there is."
Huang promises to be a 'better CEO'
Huang said he's learned "painful lessons," but insisted they will make him a "better CEO going forward."
Nvidia's employees seem convinced. In sharp contrast with Thursday's pummeling, Huang got a standing ovation when he returned to his company's headquarters as CEO, and he was warmly received at Nvidia's developer conference in Washington on Wednesday.
Huang told senators that Nvidia has taken steps in the wake of the scandals, including the creation of a new chief compliance officer role that will extend "well beyond" oversight of export controls.
That person, as well as Nvidia's chief security officer, will report directly to Huang, who already has dozens of direct reports. Huang's personal oversight over those officers has spurred questions from lawmakers.
Huang added that Nvidia, for the first time, will have a "global intelligence national security team" comprising veterans of the U.S. intelligence community, who will "share information with the U.S. government."
"If we build our company like every other company, we would achieve the same thing as every other company," Huang said. "We have to have representation from different expertise across the technology spectrum in order to create what we create."
'Very complicated' supply chain makes it hard to track smuggling
Huang acknowledged one instance of Nvidia's AI chips being found in China, and he said more broadly that he believes "computers are being smuggled with our chips in it."
Huang blamed a "very complicated" supply chain for the "leakages."
"The complexity, sir, is that Nvidia sells chips, and even though we comply fully with export control, we sell it to computer companies. They and we require that they fully comply with export control. But then they sell those computers to data centers," he told Sen. Mike Crapo, R-Idaho.
"Some of them are just data centers, and some of them are cloud service providers. That supply chain is fairly large and complex, and the reason for that is because the world's computer industry is a few trillion dollars large," Huang said.
— CNBC's Ashley Capoot and Isabel O'Brien contributed to this report.`,
    bodyJa: `Nvidia CEO Jensen Huang's public thrashing in the Senate banking committee is over, but the bruising hearing showed that Congress, even before Democrats take over in January, isn't going to go easy on him.
Huang, a close ally of President Donald Trump, faced aggressive questioning from lawmakers of both parties that rarely let up throughout the three-hour hearing. Senators signaled the hearing was the beginning of their inquiry into Huang and Nvidia rather than the end.
Here are the top takeaways from the hearing:
No quarter from Trump's allies
There's a common dynamic in politically charged public hearings: One political party aggressively grills a witness, while the other either defends them or provides space to share their responses unchallenged.
Huang received no such respite. Senate banking Chairman Tim Scott, R-S.C., set the tone by cutting Huang off in the middle of his opening statement, then called the prospect of selling advanced chips to China a "colossal" mistake.
Other Republicans hammered Huang harder, pressing him repeatedly for yes-or-no answers and expressing impatience with his frequent resistance to doing so and his attempts to repeat prepared lines.
Sen. Katie Britt, R-Ala., also a close Trump ally, concluded late in the hearing that Huang's mistakes leading Nvidia were due to his "arrogance."
Huang's treatment from the GOP was especially stunning in light of his continued support from Trump, who chimed in mid-hearing from Truth Social to praise the CEO and push back on the harsh questioning.
Senators balk as Huang claims naivete on Megaspeed paramour
Huang admitted cheating on his wife with both a senior Nvidia employee and with Alice Huang, the Megaspeed executive who is suspected of being a Chinese spy. And for the first time he laid out a timeline for when they were romantically involved, saying the relationship began in the second half of 2024 and continued until "early" 2026.
Jensen Huang previously stated he did not believe Alice Huang was a Chinese asset during his relationship with her, and he expressed carelessness about the affair. But his answers left some senators openly incredulous — especially Sen. John Kennedy, R-La.
"You want us to believe you're this naive?" Kennedy bluntly asked Huang at one point.
"I don't mean any disrespect, but do you think Elvis is still alive?" he quipped. "Do you think you can land on the sun if you go at night?"
Huang denied Kennedy's accusation that he gave Alice Huang "unsupervised access" to his phone and computer, but added, "I needed to be more careful."
"Ya think?" Kennedy shot back. "What was the first clue, Sherlock?"
Huang testimony sets tough table for Lutnick
Huang's combative hearing set the stage for the next major event in the Nvidia investigations: public testimony from Commerce Secretary Howard Lutnick, who is set to appear before the banking committee Dec. 17.
Democrats have already made clear they see the Nvidia controversy as a two-pronged scandal that centers on potential corruption by Trump administration officials as much as it is about national security concerns over AI chip diversion.
Lutnick, whose department is in charge of U.S. export controls, has drawn mounting scrutiny for reportedly slow-walking efforts to clamp down on Megaspeed.
Lutnick has also faced questions about the Nvidia holdings of Cantor Fitzgerald, his former investment firm that is now run by his sons.
"Lutnick and the Trump administration had the tools to stop these chips from going to China. So why didn't they?" ranking member Elizabeth Warren, D-Mass., asked in her opening statement.
The banking committee at the end of Thursday's hearing voted to authorize its chairman to subpoena Lutnick if he fails to show up to the Dec. 17 hearing, in light of his previous reversals, including several flip-flops this week.
Congress is expanding its investigation
The banking panel signaled it may issue subpoenas to Nvidia's board members, who unanimously voted to reinstate Huang just 11 days after his resignation.
The prior evening, House Foreign Affairs Committee ranking member Gregory Meeks, D-N.Y., suggested after hearing from Nvidia general counsel Tim Teter that more of the company's employees will be asked to speak with congressional investigators.
"Today is just the first step," Warren told CNBC before Huang's hearing began. "A serious investigation is not a one and done. It's not a flashy hearing ... a serious investigation is about books and records. It's about pulling in more people, people in government and people in the company and people also in the ecosystem, to get a better understanding of what's happened, what went wrong, and how much ongoing risk there is."
Huang promises to be a 'better CEO'
Huang said he's learned "painful lessons," but insisted they will make him a "better CEO going forward."
Nvidia's employees seem convinced. In sharp contrast with Thursday's pummeling, Huang got a standing ovation when he returned to his company's headquarters as CEO, and he was warmly received at Nvidia's developer conference in Washington on Wednesday.
Huang told senators that Nvidia has taken steps in the wake of the scandals, including the creation of a new chief compliance officer role that will extend "well beyond" oversight of export controls.
That person, as well as Nvidia's chief security officer, will report directly to Huang, who already has dozens of direct reports. Huang's personal oversight over those officers has spurred questions from lawmakers.
Huang added that Nvidia, for the first time, will have a "global intelligence national security team" comprising veterans of the U.S. intelligence community, who will "share information with the U.S. government."
"If we build our company like every other company, we would achieve the same thing as every other company," Huang said. "We have to have representation from different expertise across the technology spectrum in order to create what we create."
'Very complicated' supply chain makes it hard to track smuggling
Huang acknowledged one instance of Nvidia's AI chips being found in China, and he said more broadly that he believes "computers are being smuggled with our chips in it."
Huang blamed a "very complicated" supply chain for the "leakages."
"The complexity, sir, is that Nvidia sells chips, and even though we comply fully with export control, we sell it to computer companies. They and we require that they fully comply with export control. But then they sell those computers to data centers," he told Sen. Mike Crapo, R-Idaho.
"Some of them are just data centers, and some of them are cloud service providers. That supply chain is fairly large and complex, and the reason for that is because the world's computer industry is a few trillion dollars large," Huang said.
— CNBC's Ashley Capoot and Isabel O'Brien contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/03/jensen-huang-senate-testimony-takeaways.html",
    publishedAt: "2026-12-03T22:08:09+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "iran-threatens-to-retaliate-regionwide-i-da0a2772",
    title: "Iran threatens to retaliate regionwide if its energy sites are hit",
    titleJa: "Iran threatens to retaliate regionwide if its energy sites are hit",
    summaryJa: "Iran threatened to destroy energy infrastructure across the Middle East if Tehran's own facilities were targeted, as clashes in the region escalated.",
    bodyOriginal: `Iran's military leader has renewed threats to destroy energy infrastructure across the Middle East, if Tehran's own facilities are targeted, as fighting with U.S. forces in the region sharply escalated.
"If the country's energy infrastructure is targeted, all the infrastructure in the region will be destroyed," Iran's armed forces chief Ali Abdollahi said Wednesday, according to semi-official Tasnim News Agency.
Abdollahi said that Iran would not spare any regional energy infrastructure, including oil terminals, if its power plants or facilities were hit.
"There will be no need to close the Strait of Hormuz, because nothing will be left for them to transport through it," Abdollahi said, according to another report from state agency Islamic Republic News Agency.
An escalation in recent weeks has seen the Iran-backed Houthi militia launch missile and drone attacks at airports and oil and gas facilities in Saudi Arabia.
The hardened rhetoric comes as the conflict between Iranian and U.S. forces over the Hormuz Straight has escalated to its highest intensity since the summer, according to the New York Times. The U.S. forces have suffered more damage than the Pentagon has made public, according to the report, citing U.S. officials with direct knowledge of the clashes.
Attacks from Iranian forces have targeted at least 15 commercial vessels on their way through the Strait of Hormuz during the second half of November, the report said, with the U.S. forces intercepting around a dozen Iranian drones over the strait on average every day.
Earlier Thursday, Saudi Civil Defense said shrapnel from an intercepted missile launched by the Houthi group dropped on an office tower, injuring four people.
The International Maritime Organization has counted 150 incidents since the war began in late February through Dec. 2, with 26 seafarer fatalities. The Trump administration has imposed a naval blockade, aimed at preventing vessels from entering and leaving Iranian ports, and economic sanctions to cut off financial support to the Iranian leadership.
Washington and Tehran are locked in a stalemate as diplomatic efforts to reach a peace deal appear to have stalled. U.S. President Donald Trump said Tuesday that he was no longer looking to make a deal with Tehran to end the war.
The prolonged conflict has disrupted commercial shipping through the Strait of Hormuz, a critical maritime chokepoint that carried one-fifth of the world's energy supplies prior to the conflict.
Oil prices were trading lower Thursday, with Brent crude futures for February down 0.33% at $95.02 a barrel and the U.S. WTI futures for January slipping 0.25% to $86.78 a barrel.
ING analysts said the continuous hostilities in the region support a higher risk premium, though "significantly higher prices" are unlikely as oil continues flowing from the Persian Gulf. The bank sees a sizeable energy surplus emerging next year.`,
    bodyJa: `Iran's military leader has renewed threats to destroy energy infrastructure across the Middle East, if Tehran's own facilities are targeted, as fighting with U.S. forces in the region sharply escalated.
"If the country's energy infrastructure is targeted, all the infrastructure in the region will be destroyed," Iran's armed forces chief Ali Abdollahi said Wednesday, according to semi-official Tasnim News Agency.
Abdollahi said that Iran would not spare any regional energy infrastructure, including oil terminals, if its power plants or facilities were hit.
"There will be no need to close the Strait of Hormuz, because nothing will be left for them to transport through it," Abdollahi said, according to another report from state agency Islamic Republic News Agency.
An escalation in recent weeks has seen the Iran-backed Houthi militia launch missile and drone attacks at airports and oil and gas facilities in Saudi Arabia.
The hardened rhetoric comes as the conflict between Iranian and U.S. forces over the Hormuz Straight has escalated to its highest intensity since the summer, according to the New York Times. The U.S. forces have suffered more damage than the Pentagon has made public, according to the report, citing U.S. officials with direct knowledge of the clashes.
Attacks from Iranian forces have targeted at least 15 commercial vessels on their way through the Strait of Hormuz during the second half of November, the report said, with the U.S. forces intercepting around a dozen Iranian drones over the strait on average every day.
Earlier Thursday, Saudi Civil Defense said shrapnel from an intercepted missile launched by the Houthi group dropped on an office tower, injuring four people.
The International Maritime Organization has counted 150 incidents since the war began in late February through Dec. 2, with 26 seafarer fatalities. The Trump administration has imposed a naval blockade, aimed at preventing vessels from entering and leaving Iranian ports, and economic sanctions to cut off financial support to the Iranian leadership.
Washington and Tehran are locked in a stalemate as diplomatic efforts to reach a peace deal appear to have stalled. U.S. President Donald Trump said Tuesday that he was no longer looking to make a deal with Tehran to end the war.
The prolonged conflict has disrupted commercial shipping through the Strait of Hormuz, a critical maritime chokepoint that carried one-fifth of the world's energy supplies prior to the conflict.
Oil prices were trading lower Thursday, with Brent crude futures for February down 0.33% at $95.02 a barrel and the U.S. WTI futures for January slipping 0.25% to $86.78 a barrel.
ING analysts said the continuous hostilities in the region support a higher risk premium, though "significantly higher prices" are unlikely as oil continues flowing from the Persian Gulf. The bank sees a sizeable energy surplus emerging next year.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/03/iran-war-trump-hormuz-oil-.html",
    publishedAt: "2026-12-03T05:43:28+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 7,
  },
  {
    id: "us-lawmakers-say-top-nvidia-lawyer-contr-75a48f4e",
    title: "US lawmakers say top Nvidia lawyer contradicted Huang as tech boss set for public hearing",
    titleJa: "US lawmakers say top Nvidia lawyer contradicted Huang as tech boss set for public hearing",
    summaryJa: "The Nvidia boss is set to be questioned again by US lawmakers on Thursday - this time at a livestreamed public hearing.",
    bodyOriginal: `US lawmakers say top Nvidia lawyer contradicted Huang as tech boss set for public hearing
- Published
Nvidia's top lawyer contradicted his company's boss Jensen Huang during closed-door Congressional questioning on Wednesday, lawmakers have said.
Speaking after questioning both company General Counsel Tim Teter and Huang, who sat for a nearly 12-hour interview on Tuesday, the head of the House Foreign Affairs Committee said there were "absolutely" contradictions in their testimonies.
"It's very clear the answer of 'I don't know' or 'I don't recall' should not have been the answer for the CEO of the company," Republican Brian Mast said.
Mast said Teter faced "almost all of the same questions" as Huang. "He again knew all of the answers in a very forthright way," Mast said.
Lawmakers have said they remain concerned that Huang avoided questions about his affair with a woman suspected of being a spy for China in his private testimony.
All eyes will now be on his first public appearance on Thursday before a Senate panel since news of his affair broke, a hearing that will be closely watched and heavily scrutinised.
Here is what we can expect Huang to say in public on Thursday, as well as the questions about the scandal that remain unanswered.
What Huang will tell lawmakers on Thursday
Huang's testimony on Thursday could have far-reaching ramifications, both for him personally and for Nvidia.
The hearing, unlike the 12-hour interview he gave on Tuesday, will be public and livestreamed, allowing both Democrats and Republicans to question him about his two alleged extramarital affairs - including with alleged Chinese spy Alice Huang (no relation). China has denied any espionage claims.
He is expected to face tough questions about whether and how his company's advanced computer chips ended up in the hands of the US's geopolitical rival China.
Questions are also likely to focus on the Trump administration's role in his reinstatement as CEO of Nvidia just days after he resigned.
On Wednesday evening, the Senate Banking Committee released a three-page opening statement that Huang planned to offer before the panel.
In it, Huang states that Nvidia invests significantly in trade compliance, and has a team focused on export controls to prevent bad actors from obtaining its technology.
Huang is also expected to note the company's new roles of Chief Compliance Officer and Vice-President of Global Intelligence, as well as the establishment of a new National Security and Export Control Oversight Committee.
In his remarks, Huang is also expected to say he did not believe the Singapore-based data centre company MegaSpeed was diverting chips to China.
Alice Huang had been an executive at MegaSpeed at the time of their alleged affair.
Huang will also say that Nvidia had not sold restricted chips to any customer it believed was diverting or would divert chips to China.
Was Nvidia aware that Megaspeed was possibly diverting chips to China?
While Huang on Tuesday denied knowing much, if anything, about Nvidia's business with Megaspeed, he seemed to open the door for more questioning on when and how Nvidia's chips allegedly made their way into the hands of Chinese companies.
At issue are Nvidia's Blackwell computer chips, among its newest and most powerful which, despite being banned from sale to China, have reportedly been found in use by Chinese companies.
US authorities have been investigating Megaspeed, the biggest buyer of Nvidia chips in South East Asia, since 2014 over suspicions it had helped to ship Nvidia's advanced chips to China.
Huang has insisted that Teter was responsible for Nvidia's relationship with Megaspeed. Huang also denied any knowledge of Nvidia chips being diverted through Megaspeed.
Lawmakers described Teter as being forthright in his responses during his closed-door hearing on Wednesday.
The top Democrat on the Foreign Affairs Committee, Gregory Meeks, told reporters that Teter had recounted a conversation with Jensen Huang about Alice Huang asking for a government relations job at Nvidia in China.
Meeks added that Teter had told the committee he urged Jensen Huang not to do it.
Huang walked back denial around AI chips being diverted to China
On Tuesday, Huang did not deny in his private testimony that some powerful computer chips manufactured by US companies had been diverted to China, according to Republican and Democratic lawmakers present for his questioning.
"Mr Huang stated that he was aware that chips were diverted to China," Meeks said.
"He had consistently previously said there were no diversions."
In a joint statement from the House Foreign Affairs Committee, Huang was described as having "finally" admitted "chip diversion exists".
Since 2022, the US has banned the most advanced computer chips from being sent to China due to fears they could aid Beijing's military and technological capabilities. More recently, the chips have become crucial to the ongoing development of AI.
Earlier this year, the Trump administration revised the rule to allow for certain chips, including Nvidia's H200, to be sold to China.
The Department of Justice has subpoenaed Nvidia regarding potential chip smuggling, although the criminal probe is treating the company only as a witness, not a suspect.
Huang received help and advice from the White House
Huang admitted on Tuesday that Vice-President JD Vance personally called members of Nvidia's board of directors to support his reinstatement as chief executive, according to Democrat Ro Khanna.
Khanna said such a move by a vice-president was "unprecedented" and that Vance now had "a lot to answer for".
President Donald Trump had previously taken credit for pushing Nvidia's directors to reinstate Huang, after the board had said it had no plans to do so.
The involvement of Vance, who has deep ties to Silicon Valley as a former investor in tech startups, was not known.
The White House also advised Huang on his Tuesday testimony, the executive said, according to Meeks.
Huang added during his testimony that he had "regularly" deleted text messages between himself and the president, Meeks said.
Another thing Huang admitted was that an unnamed member of Trump's White House asked him for what became a $25m (£19m) donation to Trump's construction of a new White House ballroom.
That donation occurred around the same time that the Trump administration was reviewing export controls on computer chips.
Within months of the donation, a ban was lifted on the sale of Nvidia's H200 computer chips to China.
The BBC has contacted the White House for comment.
Alleged spy for China had 'unmonitored access' to Huang's devices
In addition to Huang admitting he had a romantic and sexual relationship with Alice Huang, he also said that his personal computer devices had at least once been left "unmonitored" in her presence.
Those devices included his computer and a smartphone, the executive said, which "held sensitive non-public Nvidia business information", according to lawmakers.
Huang also admitted to being in communication with Alice Huang from late 2023 until a few months ago.
But he denied knowing certain things about her, including that she was married or who her husband was.
When did Huang know he had been involved with a suspected asset for China?
It remains unclear when exactly Huang was informed or otherwise became aware that Alice Huang was a suspected intelligence asset for China.
Lawmakers said that Huang claimed many times that he "could not recall" things he was asked, including details of his government security clearance that would have required him to disclose any extramarital affairs.
The chief executive did say that his affair with Alice Huang was kept a secret from Nvidia's board.
According to Khanna, Huang "has a lot to still answer regarding Alice Huang... and the flow of what was going on between Singapore and China".
How much did Nvidia's business benefit from China?
Another likely focus of future questioning is how much money Nvidia may have made from any of its computer chips that ended up being used by Chinese firms.
Huang said he did not know how many chips his company had sold to Megaspeed or how much revenue such sales may have generated.
But on Wednesday, Senators Ron Wyden and Elizabeth Warren sent a letter to him, demanding that Nvidia explain why it last year made a significant change to how it reported revenue.
The company went from reporting revenue based on the regions where it billed customers, to where a customer was officially headquartered. The change is suspected of obfuscating where Nvidia chips ended up.
The letter, confirmed to the BBC by a Senate source, gives Huang until 14 December to respond.`,
    bodyJa: `US lawmakers say top Nvidia lawyer contradicted Huang as tech boss set for public hearing
- Published
Nvidia's top lawyer contradicted his company's boss Jensen Huang during closed-door Congressional questioning on Wednesday, lawmakers have said.
Speaking after questioning both company General Counsel Tim Teter and Huang, who sat for a nearly 12-hour interview on Tuesday, the head of the House Foreign Affairs Committee said there were "absolutely" contradictions in their testimonies.
"It's very clear the answer of 'I don't know' or 'I don't recall' should not have been the answer for the CEO of the company," Republican Brian Mast said.
Mast said Teter faced "almost all of the same questions" as Huang. "He again knew all of the answers in a very forthright way," Mast said.
Lawmakers have said they remain concerned that Huang avoided questions about his affair with a woman suspected of being a spy for China in his private testimony.
All eyes will now be on his first public appearance on Thursday before a Senate panel since news of his affair broke, a hearing that will be closely watched and heavily scrutinised.
Here is what we can expect Huang to say in public on Thursday, as well as the questions about the scandal that remain unanswered.
What Huang will tell lawmakers on Thursday
Huang's testimony on Thursday could have far-reaching ramifications, both for him personally and for Nvidia.
The hearing, unlike the 12-hour interview he gave on Tuesday, will be public and livestreamed, allowing both Democrats and Republicans to question him about his two alleged extramarital affairs - including with alleged Chinese spy Alice Huang (no relation). China has denied any espionage claims.
He is expected to face tough questions about whether and how his company's advanced computer chips ended up in the hands of the US's geopolitical rival China.
Questions are also likely to focus on the Trump administration's role in his reinstatement as CEO of Nvidia just days after he resigned.
On Wednesday evening, the Senate Banking Committee released a three-page opening statement that Huang planned to offer before the panel.
In it, Huang states that Nvidia invests significantly in trade compliance, and has a team focused on export controls to prevent bad actors from obtaining its technology.
Huang is also expected to note the company's new roles of Chief Compliance Officer and Vice-President of Global Intelligence, as well as the establishment of a new National Security and Export Control Oversight Committee.
In his remarks, Huang is also expected to say he did not believe the Singapore-based data centre company MegaSpeed was diverting chips to China.
Alice Huang had been an executive at MegaSpeed at the time of their alleged affair.
Huang will also say that Nvidia had not sold restricted chips to any customer it believed was diverting or would divert chips to China.
Was Nvidia aware that Megaspeed was possibly diverting chips to China?
While Huang on Tuesday denied knowing much, if anything, about Nvidia's business with Megaspeed, he seemed to open the door for more questioning on when and how Nvidia's chips allegedly made their way into the hands of Chinese companies.
At issue are Nvidia's Blackwell computer chips, among its newest and most powerful which, despite being banned from sale to China, have reportedly been found in use by Chinese companies.
US authorities have been investigating Megaspeed, the biggest buyer of Nvidia chips in South East Asia, since 2014 over suspicions it had helped to ship Nvidia's advanced chips to China.
Huang has insisted that Teter was responsible for Nvidia's relationship with Megaspeed. Huang also denied any knowledge of Nvidia chips being diverted through Megaspeed.
Lawmakers described Teter as being forthright in his responses during his closed-door hearing on Wednesday.
The top Democrat on the Foreign Affairs Committee, Gregory Meeks, told reporters that Teter had recounted a conversation with Jensen Huang about Alice Huang asking for a government relations job at Nvidia in China.
Meeks added that Teter had told the committee he urged Jensen Huang not to do it.
Huang walked back denial around AI chips being diverted to China
On Tuesday, Huang did not deny in his private testimony that some powerful computer chips manufactured by US companies had been diverted to China, according to Republican and Democratic lawmakers present for his questioning.
"Mr Huang stated that he was aware that chips were diverted to China," Meeks said.
"He had consistently previously said there were no diversions."
In a joint statement from the House Foreign Affairs Committee, Huang was described as having "finally" admitted "chip diversion exists".
Since 2022, the US has banned the most advanced computer chips from being sent to China due to fears they could aid Beijing's military and technological capabilities. More recently, the chips have become crucial to the ongoing development of AI.
Earlier this year, the Trump administration revised the rule to allow for certain chips, including Nvidia's H200, to be sold to China.
The Department of Justice has subpoenaed Nvidia regarding potential chip smuggling, although the criminal probe is treating the company only as a witness, not a suspect.
Huang received help and advice from the White House
Huang admitted on Tuesday that Vice-President JD Vance personally called members of Nvidia's board of directors to support his reinstatement as chief executive, according to Democrat Ro Khanna.
Khanna said such a move by a vice-president was "unprecedented" and that Vance now had "a lot to answer for".
President Donald Trump had previously taken credit for pushing Nvidia's directors to reinstate Huang, after the board had said it had no plans to do so.
The involvement of Vance, who has deep ties to Silicon Valley as a former investor in tech startups, was not known.
The White House also advised Huang on his Tuesday testimony, the executive said, according to Meeks.
Huang added during his testimony that he had "regularly" deleted text messages between himself and the president, Meeks said.
Another thing Huang admitted was that an unnamed member of Trump's White House asked him for what became a $25m (£19m) donation to Trump's construction of a new White House ballroom.
That donation occurred around the same time that the Trump administration was reviewing export controls on computer chips.
Within months of the donation, a ban was lifted on the sale of Nvidia's H200 computer chips to China.
The BBC has contacted the White House for comment.
Alleged spy for China had 'unmonitored access' to Huang's devices
In addition to Huang admitting he had a romantic and sexual relationship with Alice Huang, he also said that his personal computer devices had at least once been left "unmonitored" in her presence.
Those devices included his computer and a smartphone, the executive said, which "held sensitive non-public Nvidia business information", according to lawmakers.
Huang also admitted to being in communication with Alice Huang from late 2023 until a few months ago.
But he denied knowing certain things about her, including that she was married or who her husband was.
When did Huang know he had been involved with a suspected asset for China?
It remains unclear when exactly Huang was informed or otherwise became aware that Alice Huang was a suspected intelligence asset for China.
Lawmakers said that Huang claimed many times that he "could not recall" things he was asked, including details of his government security clearance that would have required him to disclose any extramarital affairs.
The chief executive did say that his affair with Alice Huang was kept a secret from Nvidia's board.
According to Khanna, Huang "has a lot to still answer regarding Alice Huang... and the flow of what was going on between Singapore and China".
How much did Nvidia's business benefit from China?
Another likely focus of future questioning is how much money Nvidia may have made from any of its computer chips that ended up being used by Chinese firms.
Huang said he did not know how many chips his company had sold to Megaspeed or how much revenue such sales may have generated.
But on Wednesday, Senators Ron Wyden and Elizabeth Warren sent a letter to him, demanding that Nvidia explain why it last year made a significant change to how it reported revenue.
The company went from reporting revenue based on the regions where it billed customers, to where a customer was officially headquartered. The change is suspected of obfuscating where Nvidia chips ended up.
The letter, confirmed to the BBC by a Senate source, gives Huang until 14 December to respond.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw1l0r63np6qo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-03T05:14:35+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1aa1/live/afee4db0-eea9-11f1-82d5-51079f518ba6.jpg",
    readTime: 10,
  },
  {
    id: "i-did-not-believe-megaspeed-was-diverti-1f0c6c13",
    title: "'I did not believe Megaspeed was diverting chips to China,' Jensen Huang says ahead of public hearing",
    titleJa: "'I did not believe Megaspeed was diverting chips to China,' Jensen Huang says ahead of public hearing",
    summaryJa: "Jensen Huang disputed lawmakers' claims about chip diversion by Megaspeed and denied sharing sensitive information with Alice Huang.",
    bodyOriginal: `In written testimony to the U.S. Senate Banking Committee, ahead of his public hearing Thursday, Jensen Huang said he "did not believe Megaspeed was diverting chips to China."
The pushback comes as lawmakers claim that the Nvidia CEO acknowledged Tuesday in a closed-door meeting that some of the company's chips had been rerouted to China.
"Let me be clear: It is my belief that NVIDIA has not sold restricted chips to any customer it believed was diverting or would divert chips to China," Huang said in his latest statement dated Dec. 3.
The statement echoed prepared remarks made in his closed-door meeting with the House Foreign Affairs Committee Tuesday, in which Huang said that Nvidia had "complied with all applicable export control and national security laws" and had not sold restricted chips to "any customer it believed was diverting or would divert chips to China."
Huang has been under scrutiny for more than a month and lawmakers have raised concerns about possible diversion of restricted Nvidia chips to China.
In his statement ahead of the Tuesday interview, Huang had said that, to the best of his knowledge, Megaspeed had not diverted chips to China.
Huang in a statement Thursday said he had seen media reports raising additional questions about possible diversion involving Megaspeed, a Singapore-based cloud computing firm and Nvidia customer.
He said he wanted to "get to the bottom of this," adding that Nvidia would continue to investigate and cooperate with any government inquiries involving Megaspeed.
House Foreign Affairs Chairman Rep. Brian Mast, R-Fla. alleged in an interview with CNN "that he [Huang] adjusted his opening statement again."
"Anything about Chinese smuggling or Chinese chip diversion, he used to say, was Chinese propaganda," Mast said. Huang is now acknowledging that chip diversion to China occurred, while stopping short of saying Nvidia itself was involved, he alleged.
Rep. Gregory Meeks, D-N.Y., the ranking member of the House Foreign Affairs Committee, said Tuesday that Huang "admitted under oath that he now agrees that some NVIDIA chips had been diverted to China, which was not the case when he made prior statements denying diversion."
Huang also reiterated Thursday that he did not believe Megaspeed executive Alice Huang was a Chinese intelligence asset or spy and said he never provided sensitive or confidential information to her.
The statement came after Nvidia general counsel Tim Teter testified Wednesday that Alice Huang had asked Jensen Huang for a job at Nvidia, according to Meeks.
The reinstated CEO in his prepared statement Thursday reiterated his comments on Tuesday about his upbringing in the U.S. while emphasizing that Nvidia was an American company.
He also said that "America must win the global AI competition" to protect the country's national security and economic prosperity.
"Whatever the policy outcome, the U.S. government sets policy, and NVIDIA's responsibility is to comply fully. America's national security comes first," Huang said.`,
    bodyJa: `In written testimony to the U.S. Senate Banking Committee, ahead of his public hearing Thursday, Jensen Huang said he "did not believe Megaspeed was diverting chips to China."
The pushback comes as lawmakers claim that the Nvidia CEO acknowledged Tuesday in a closed-door meeting that some of the company's chips had been rerouted to China.
"Let me be clear: It is my belief that NVIDIA has not sold restricted chips to any customer it believed was diverting or would divert chips to China," Huang said in his latest statement dated Dec. 3.
The statement echoed prepared remarks made in his closed-door meeting with the House Foreign Affairs Committee Tuesday, in which Huang said that Nvidia had "complied with all applicable export control and national security laws" and had not sold restricted chips to "any customer it believed was diverting or would divert chips to China."
Huang has been under scrutiny for more than a month and lawmakers have raised concerns about possible diversion of restricted Nvidia chips to China.
In his statement ahead of the Tuesday interview, Huang had said that, to the best of his knowledge, Megaspeed had not diverted chips to China.
Huang in a statement Thursday said he had seen media reports raising additional questions about possible diversion involving Megaspeed, a Singapore-based cloud computing firm and Nvidia customer.
He said he wanted to "get to the bottom of this," adding that Nvidia would continue to investigate and cooperate with any government inquiries involving Megaspeed.
House Foreign Affairs Chairman Rep. Brian Mast, R-Fla. alleged in an interview with CNN "that he [Huang] adjusted his opening statement again."
"Anything about Chinese smuggling or Chinese chip diversion, he used to say, was Chinese propaganda," Mast said. Huang is now acknowledging that chip diversion to China occurred, while stopping short of saying Nvidia itself was involved, he alleged.
Rep. Gregory Meeks, D-N.Y., the ranking member of the House Foreign Affairs Committee, said Tuesday that Huang "admitted under oath that he now agrees that some NVIDIA chips had been diverted to China, which was not the case when he made prior statements denying diversion."
Huang also reiterated Thursday that he did not believe Megaspeed executive Alice Huang was a Chinese intelligence asset or spy and said he never provided sensitive or confidential information to her.
The statement came after Nvidia general counsel Tim Teter testified Wednesday that Alice Huang had asked Jensen Huang for a job at Nvidia, according to Meeks.
The reinstated CEO in his prepared statement Thursday reiterated his comments on Tuesday about his upbringing in the U.S. while emphasizing that Nvidia was an American company.
He also said that "America must win the global AI competition" to protect the country's national security and economic prosperity.
"Whatever the policy outcome, the U.S. government sets policy, and NVIDIA's responsibility is to comply fully. America's national security comes first," Huang said.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/03/jensen-huang-nvidia-congress-testimony.html",
    publishedAt: "2026-12-03T03:51:36+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
  },
  {
    id: "huang-s-nvidia-comeback-sends-troubling-abe99226",
    title: "Huang's Nvidia comeback sends troubling message to women, tech leaders say",
    titleJa: "Huang's Nvidia comeback sends troubling message to women, tech leaders say",
    summaryJa: "The tech boss returned to lead Nvidia again on 23 November, after being forced to resign last month.",
    bodyOriginal: `Huang's Nvidia comeback sends troubling message to women, tech leaders say
- Published
When Jensen Huang returned to Nvidia headquarters just 11 days after resigning in disgrace, he was met with applause and chanting. Martha Lane Fox watched in disbelief.
"I did not expect a comeback," she said. "I was really flabbergasted."
For the tech entrepreneur who founded Lastminute.com, Huang's reinstatement raised questions that went beyond the company's share price.
Would a woman have been heralded back in the same way? And what does his return tell employees about whose behaviour is tolerated at the top?
Women working in tech speaking to BBC Tech Life argue the decision risks reinforcing double standards, undermining trust and discouraging women from entering an industry which already struggles to include them.
Nvidia announced Huang's reinstatement following his departure amid reporting about extramarital affairs. One of whom was accused by the US of being a Chinese spy.
He has acknowledged infidelity, while media organisations have reported other alleged relationships with Nvidia employees.
The company says its board unanimously backed his return after discussions about his candour and ability to lead.
"I'm not making a moral judgment about having an affair," said Lane Fox.
"That's not the point - the point is that this is the man controlling the company."
Ann Francke, chief executive of the Chartered Management Institute, says commercial success is only part of what the job demands.
"I'm not saying he's not a talented business person, but the role of a CEO is broader than just business genius," she said.
"He is a role model - he sets an example."
When I asked her whether she thought the same behaviour would have been tolerated if Huang were a woman, Francke replied: "Absolutely not. No way."
"I firmly believe that women are held to a higher standard than their male counterparts," she said.
Amy Edmondson, professor of leadership and management at Harvard Business School, is more cautious about predicting the outcome of a hypothetical case.
"It's impossible to say for sure what would happen if the genders were reversed," she said.
"But the research on double standards is pretty strong."
She said research suggested women leaders faced harsher judgement and had fewer opportunities to recover from mistakes.
'Deeply, deeply dishonest'
Lane Fox sees a stark difference in the treatment of men and women.
"It is deeply, deeply dishonest that we have one set of standards for one gender and another for another," she said.
For Edmondson, the board's decision also raises a question about whether employees can trust standards apply equally through the company.
Her assessment of the decision was blunt.
"The board decided not to hold Huang to the same rules as everyone else," she said.
Nvidia's board said it believed bringing Huang back was in the best interests of shareholders, employees, partners and customers.
But Edmondson argued it was dangerous to set a precedent of exceptions being made for powerful people.
"And I think the strongest message it sends to people is that they better be quiet about what they see and do, because it's just not safe to speak the truth," she said.
She said employees who lose trust may become less willing to share bad news, challenge decisions or tell their manager something was going wrong.
Freada Kapor Klein, an investor and co-chair of the Kapor Center, which aims to diversify the tech workforce through activism and investments, said "women need to believe the rules apply to everyone starting at the top".
"There can be no gap, no daylight between what is stated or what's written in the employee handbook and the observable day to day practices in the company," she said.
Research by the Kapor Center previously found unfair treatment was a major factor driving people out of the tech sector - suggesting perceptions of unequal standards can carry significant costs for employers.
For Francke, the issue draws on personal experience. She recalled being the first and only woman at the table as she reached senior executive roles and was treated differently from male counterparts.
"This is not anti-man," she said. "This is just anti-terrible behaviour."
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published1 day ago
- Published12 November`,
    bodyJa: `Huang's Nvidia comeback sends troubling message to women, tech leaders say
- Published
When Jensen Huang returned to Nvidia headquarters just 11 days after resigning in disgrace, he was met with applause and chanting. Martha Lane Fox watched in disbelief.
"I did not expect a comeback," she said. "I was really flabbergasted."
For the tech entrepreneur who founded Lastminute.com, Huang's reinstatement raised questions that went beyond the company's share price.
Would a woman have been heralded back in the same way? And what does his return tell employees about whose behaviour is tolerated at the top?
Women working in tech speaking to BBC Tech Life argue the decision risks reinforcing double standards, undermining trust and discouraging women from entering an industry which already struggles to include them.
Nvidia announced Huang's reinstatement following his departure amid reporting about extramarital affairs. One of whom was accused by the US of being a Chinese spy.
He has acknowledged infidelity, while media organisations have reported other alleged relationships with Nvidia employees.
The company says its board unanimously backed his return after discussions about his candour and ability to lead.
"I'm not making a moral judgment about having an affair," said Lane Fox.
"That's not the point - the point is that this is the man controlling the company."
Ann Francke, chief executive of the Chartered Management Institute, says commercial success is only part of what the job demands.
"I'm not saying he's not a talented business person, but the role of a CEO is broader than just business genius," she said.
"He is a role model - he sets an example."
When I asked her whether she thought the same behaviour would have been tolerated if Huang were a woman, Francke replied: "Absolutely not. No way."
"I firmly believe that women are held to a higher standard than their male counterparts," she said.
Amy Edmondson, professor of leadership and management at Harvard Business School, is more cautious about predicting the outcome of a hypothetical case.
"It's impossible to say for sure what would happen if the genders were reversed," she said.
"But the research on double standards is pretty strong."
She said research suggested women leaders faced harsher judgement and had fewer opportunities to recover from mistakes.
'Deeply, deeply dishonest'
Lane Fox sees a stark difference in the treatment of men and women.
"It is deeply, deeply dishonest that we have one set of standards for one gender and another for another," she said.
For Edmondson, the board's decision also raises a question about whether employees can trust standards apply equally through the company.
Her assessment of the decision was blunt.
"The board decided not to hold Huang to the same rules as everyone else," she said.
Nvidia's board said it believed bringing Huang back was in the best interests of shareholders, employees, partners and customers.
But Edmondson argued it was dangerous to set a precedent of exceptions being made for powerful people.
"And I think the strongest message it sends to people is that they better be quiet about what they see and do, because it's just not safe to speak the truth," she said.
She said employees who lose trust may become less willing to share bad news, challenge decisions or tell their manager something was going wrong.
Freada Kapor Klein, an investor and co-chair of the Kapor Center, which aims to diversify the tech workforce through activism and investments, said "women need to believe the rules apply to everyone starting at the top".
"There can be no gap, no daylight between what is stated or what's written in the employee handbook and the observable day to day practices in the company," she said.
Research by the Kapor Center previously found unfair treatment was a major factor driving people out of the tech sector - suggesting perceptions of unequal standards can carry significant costs for employers.
For Francke, the issue draws on personal experience. She recalled being the first and only woman at the table as she reached senior executive roles and was treated differently from male counterparts.
"This is not anti-man," she said. "This is just anti-terrible behaviour."
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.
Related topics
- Published1 day ago
- Published12 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cr62pdz2d67eo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-03T00:31:07+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/067d/live/69e8bf00-ee3e-11f1-83a2-e1dbe21ba024.jpg",
    readTime: 10,
  },
  {
    id: "it-used-to-be-against-my-morals-the-you-863673e4",
    title: "'It used to be against my morals': The young defence entrepreneurs",
    titleJa: "'It used to be against my morals': The young defence entrepreneurs",
    summaryJa: "The war in Ukraine has sparked a global growth in young people forming defence sector start-ups.",
    bodyOriginal: `'It used to be against my morals': The young defence entrepreneurs
- Published
Recent UK graduates Theo, Ben and Ethan hadn't met before this summer. They now run a defence technology firm that is aiming to provide battlefield intelligence for Ukraine's armed forces.
They are part of a growing cohort of young, tech-focused entrepreneurs who have entered the defence sector.
Like many tech partnerships, the three men met at a hackathon – an event where tech inventors come together and aim to build something new.
They are now working on a company and product called Steggo, which gathers intelligence from radio chatter in order to build a picture of movements and possible next moves on the battlefield.
"I knew that I wanted to start a company - that's why I started competing in all the hackathons," says Theo Bailey, who has a masters in entrepreneurship from University College London.
He explains that in the past he would not have considered going into the defence sector on ethical grounds. But the conflict in Ukraine helped to change his opinion.
"Defence was the furthest possible thing from what I wanted to do previously," adds Theo. "I mean, I would have felt before that was probably against my morals, being involved in war and defence.
"But I think that now that I'm in it, it gives you an opportunity to be involved in world affairs. And to understand them, and to try and influence them in a way that you wouldn't get if you were just making a dating app."
The three men joined together at the European Defence Tech Hackathon – London, which was held over three days in June. It focused on finding solutions for Ukrainian soldiers.
"We stayed over [in London for the event], we slept on the sofas," says Ethan Rozee, who graduated from Nottingham this year with an aerospace degree.
While Theo and Ben Bajpai had been introduced for the first time two weeks before at a different hackathon, European Defence Tech Hackathon was the first time they had met Ethan. The three decided to work together after spotting each other's profiles online.
They won the first prize with an idea that has since developed into Steggo.
As part of their subsequent research, the trio ventured to Ukraine to meet with Ukrainian troops. "They told us 'cool, when we can have it?'," says Theo.
The three men say that what had made entering the defence sector easier for them is that their product may save lives rather than taking them.
"We're in the space of intelligence, not active threats. We aren't threatening anyone," says Ethan. "We feel very comfortable in explaining what we're doing because we think we're doing the right thing."
Steggo has now secured £210,000 in early-stage investment, as it continues to develop its system for commercial sale.
It gathers information from radio communications that can be represented as maps, reports or alerts depending on what is needed. The name comes from Stegosaurus, an armoured dinosaur with a defensive posture.
Ben, who has an economics degree from Durham University, explains that it can listen to multiple radio channels at the same time.
The three men also hope to sell the product to police forces. "We are delivering commanders this live operational picture of what's going on faster and with less information lost," says Theo.
Their venture arrives as countries around the world are continuing to increase their defence budgets. Leading the pack in western Europe in terms of the amount spent is Germany. It is on track to hit €125bn ($136bn; £104bn) this year, up from €99bn in 2025, according to Nato estimates. , external
It is followed by the UK on £81bn in 2026, an increase from £75.5bn last year, also according to Nato figures. Leading the way is the US, which spent $976bn in 2025 and $1tn in 2026.
The increased spending has set off a frenzy of defence technology start-ups, which raised a record $49.1bn in global venture capital funding during 2025, nearly doubling the $27.2bn raised in 2024, says data, external compiled by research group PitchBook.
Another young entrepreneur who was at the hackathon in London was German Justus Rischke. He has set up Soron Systems, a Dresden-based company whose software allows drones to navigate through battlefields where GPS has been jammed.
Before he founded his own business, he was working for a medical technology start-up. Explaining the switch to the defence sector, Justus says: "We need to have some solutions for a future which maybe we don't want."
Eugenie Wirz of Bifrost Defence, a Danish investor in small firms, says younger entrepreneurs offer speed and an ability to question why things are being done the way they are.
"What matters is trusting them with real responsibility from the start – not years of waiting before their work counts," she says. "The sooner young builders see their work having an impact, the more of them will keep building in this sector."
It comes as young adults are also being offered more opportunities to join the largest defence companies. Back in September the UK government announced an agreement, external with companies such as defence giant BAE Systems, shipbuilder Babcock, missile-maker MBDA and engine firm Rolls-Royce for work experience and jobs for 40,000 young people across the UK every year by 2030, rising to 50,000 by 2035.
The UK government described it as "the biggest ever agreement between government and business to expand routes into work, apprenticeships and training for young people in defence".
But earlier this year, John Howie, who was a senior executive at Babcock, warned UK MPs that efforts to recruit young people may be hampered by an ideological perception that defence is "bad and unethical", especially in areas away from towns and cities with big defence employers.
He told the Scottish Affairs Committee: "There is no doubt that defence has a perception problem. Some of that starts in schools. I think sometimes, ideologically, we teach people that defence is bad and unethical, so trying to recruit people into defence, away from those employment centres, brings with it its own challenges."
Paul Oxley, skills director general at UK defence trade body ADS, says the sector has a lot to offer, especially for those wanting well-paid jobs outside London. "The defence sector offers huge, life-changing career potential for young people everywhere, across a vast and exciting range of skill sets."
The UK's defence sector is currently home to 11,400 apprentices, a figure that has at least doubled in the past five years, according to an ADS survey.
Back at Steggo, Ben says that the fact and exciting pace of defence hackathons, and their focus on real-world results, has brought plenty of new people into the sector.
"This summer in London, the energy was like something else… people are actually making stuff here," he says. "So, yeah. I'm optimistic."
Read more global business stories
- Published7 days ago
- Published23 November`,
    bodyJa: `'It used to be against my morals': The young defence entrepreneurs
- Published
Recent UK graduates Theo, Ben and Ethan hadn't met before this summer. They now run a defence technology firm that is aiming to provide battlefield intelligence for Ukraine's armed forces.
They are part of a growing cohort of young, tech-focused entrepreneurs who have entered the defence sector.
Like many tech partnerships, the three men met at a hackathon – an event where tech inventors come together and aim to build something new.
They are now working on a company and product called Steggo, which gathers intelligence from radio chatter in order to build a picture of movements and possible next moves on the battlefield.
"I knew that I wanted to start a company - that's why I started competing in all the hackathons," says Theo Bailey, who has a masters in entrepreneurship from University College London.
He explains that in the past he would not have considered going into the defence sector on ethical grounds. But the conflict in Ukraine helped to change his opinion.
"Defence was the furthest possible thing from what I wanted to do previously," adds Theo. "I mean, I would have felt before that was probably against my morals, being involved in war and defence.
"But I think that now that I'm in it, it gives you an opportunity to be involved in world affairs. And to understand them, and to try and influence them in a way that you wouldn't get if you were just making a dating app."
The three men joined together at the European Defence Tech Hackathon – London, which was held over three days in June. It focused on finding solutions for Ukrainian soldiers.
"We stayed over [in London for the event], we slept on the sofas," says Ethan Rozee, who graduated from Nottingham this year with an aerospace degree.
While Theo and Ben Bajpai had been introduced for the first time two weeks before at a different hackathon, European Defence Tech Hackathon was the first time they had met Ethan. The three decided to work together after spotting each other's profiles online.
They won the first prize with an idea that has since developed into Steggo.
As part of their subsequent research, the trio ventured to Ukraine to meet with Ukrainian troops. "They told us 'cool, when we can have it?'," says Theo.
The three men say that what had made entering the defence sector easier for them is that their product may save lives rather than taking them.
"We're in the space of intelligence, not active threats. We aren't threatening anyone," says Ethan. "We feel very comfortable in explaining what we're doing because we think we're doing the right thing."
Steggo has now secured £210,000 in early-stage investment, as it continues to develop its system for commercial sale.
It gathers information from radio communications that can be represented as maps, reports or alerts depending on what is needed. The name comes from Stegosaurus, an armoured dinosaur with a defensive posture.
Ben, who has an economics degree from Durham University, explains that it can listen to multiple radio channels at the same time.
The three men also hope to sell the product to police forces. "We are delivering commanders this live operational picture of what's going on faster and with less information lost," says Theo.
Their venture arrives as countries around the world are continuing to increase their defence budgets. Leading the pack in western Europe in terms of the amount spent is Germany. It is on track to hit €125bn ($136bn; £104bn) this year, up from €99bn in 2025, according to Nato estimates. , external
It is followed by the UK on £81bn in 2026, an increase from £75.5bn last year, also according to Nato figures. Leading the way is the US, which spent $976bn in 2025 and $1tn in 2026.
The increased spending has set off a frenzy of defence technology start-ups, which raised a record $49.1bn in global venture capital funding during 2025, nearly doubling the $27.2bn raised in 2024, says data, external compiled by research group PitchBook.
Another young entrepreneur who was at the hackathon in London was German Justus Rischke. He has set up Soron Systems, a Dresden-based company whose software allows drones to navigate through battlefields where GPS has been jammed.
Before he founded his own business, he was working for a medical technology start-up. Explaining the switch to the defence sector, Justus says: "We need to have some solutions for a future which maybe we don't want."
Eugenie Wirz of Bifrost Defence, a Danish investor in small firms, says younger entrepreneurs offer speed and an ability to question why things are being done the way they are.
"What matters is trusting them with real responsibility from the start – not years of waiting before their work counts," she says. "The sooner young builders see their work having an impact, the more of them will keep building in this sector."
It comes as young adults are also being offered more opportunities to join the largest defence companies. Back in September the UK government announced an agreement, external with companies such as defence giant BAE Systems, shipbuilder Babcock, missile-maker MBDA and engine firm Rolls-Royce for work experience and jobs for 40,000 young people across the UK every year by 2030, rising to 50,000 by 2035.
The UK government described it as "the biggest ever agreement between government and business to expand routes into work, apprenticeships and training for young people in defence".
But earlier this year, John Howie, who was a senior executive at Babcock, warned UK MPs that efforts to recruit young people may be hampered by an ideological perception that defence is "bad and unethical", especially in areas away from towns and cities with big defence employers.
He told the Scottish Affairs Committee: "There is no doubt that defence has a perception problem. Some of that starts in schools. I think sometimes, ideologically, we teach people that defence is bad and unethical, so trying to recruit people into defence, away from those employment centres, brings with it its own challenges."
Paul Oxley, skills director general at UK defence trade body ADS, says the sector has a lot to offer, especially for those wanting well-paid jobs outside London. "The defence sector offers huge, life-changing career potential for young people everywhere, across a vast and exciting range of skill sets."
The UK's defence sector is currently home to 11,400 apprentices, a figure that has at least doubled in the past five years, according to an ADS survey.
Back at Steggo, Ben says that the fact and exciting pace of defence hackathons, and their focus on real-world results, has brought plenty of new people into the sector.
"This summer in London, the energy was like something else… people are actually making stuff here," he says. "So, yeah. I'm optimistic."
Read more global business stories
- Published7 days ago
- Published23 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6wy070x0j8do?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-03T00:08:05+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/11ef/live/46ae1df0-ed62-11f1-99b6-a35a62fa4264.jpg",
    readTime: 10,
  },
  {
    id: "made-in-chelsea-s-jamie-laing-it-took-me-81089024",
    title: "Made in Chelsea's Jamie Laing: It took me a long time to gain credibility",
    titleJa: "Made in Chelsea's Jamie Laing: It took me a long time to gain credibility",
    summaryJa: "The Candy Kittens founder on the cost of taking shortcuts, and building a personal brand.",
    bodyOriginal: `Made in Chelsea's Jamie Laing: It took me a long time to gain credibility
- Published
Fresh out of university, Jamie Laing faced what he calls his sliding doors moment.
He'd been offered a wealth management job, and saw a future of putting on a suit every day and commuting on the Tube.
But there was a more exciting, less predictable alternative - appearing on Made in Chelsea, a reality TV show capturing the often turbulent love lives of west London's young, rich elites.
He opted for the screen over the suits - against his parents' wishes - planning to use the exposure to promote his childhood dream of launching a sweets business.
The show catapulted Laing into the public eye. But he says he struggled to get taken seriously in the entertainment and business worlds as he tried to get Candy Kittens off the ground.
"You should never take a shortcut. Because when you take a shortcut, at some point you're gonna have to pay it back," he tells the BBC's Big Boss Interview podcast.
"And I did Made in Chelsea, it was an amazing time. I loved it more than anything, it was incredible, but it was a shortcut into this incredible industry, and it has taken me a long time to gain some sort of credibility in the space."
'You don't have longevity'
Laing left the reality TV show in 2021, and today is best known as a social media personality, podcaster, Radio1 host, entrepreneur and entertainer.
If he was to explain what he does to someone he hasn't seen for a while at a party, he'd call it "building brands in an entertaining way".
Candy Kittens Limited brought in £26m in revenue last year, up 78% from 2024. But its accounts for 2025 show it made a pre-tax loss, experiencing one-off costs as it prepared to acquire the UK snack company Graze.
Candy Kittens sweets are now stocked in an array of major UK supermarkets, but Laing recalls how retailers - and his own family - didn't think the idea would stick when he launched the business in 2012 with co-founder Ed Williams.
The reaction from potential stockists was: "You're that boy from Made in Chelsea. You don't have longevity, so your product doesn't have longevity."
Laing says: "Suddenly I realised, 'Wow, I've gained some sort of notoriety, some sort of profile.'
"But if comedians gain fame, they sell more tickets. Movie stars sell tickets to movies. Musicians sell tickets to their concerts.
"When you're a reality star, you're just famous for being famous."
Laing says he did try to separate his identity from the business for a period, acknowledging the make-ups and break-ups of reality TV were "not a great look for a brand maybe". But he went back on this after he felt the brand lost a "bit of the magic".
Big Boss Interview: Candy Kittens' Jamie Laing
The former Made In Chelsea star speaks to the BBC about the cost of taking shortcuts, and building a personal brand.
Laing says he went into business with the aim of building up a company to sell to a consumer giant such as Unilever.
But instead his company acquired Graze from the conglomerate in the last year, seeing an opportunity to refresh and rebuild the brand.
'People need a story'
Laing, who went to boarding school and comes from an affluent background - his great-great-grandfather helped build McVitie's - doesn't shy away from acknowledging his privilege.
He says he wouldn't necessarily pass the business he's created on to his baby son Ziggy in the future, because he doesn't think "you should just hand your kids anything".
"I think they need to work hard to gain resilience and understand life and understand what it's like to work," he continues.
He believes businesses need to make changes so they help people without connections or access to funds.
He would encourage other entrepreneurs to lean into building a personal brand online - "people need to cling on to some sort of story" - while steering clear of comparing yourself to others.
He recommends people seek out a mentor – this could be someone in your life with entrepreneurial spirit, but he says people shouldn't be embarrassed to forge connections through cold DMs on LinkedIn.
Laing also says most founders would benefit from therapy, because the best entrepreneurs are "quite delusional" and need to become more self-aware.
Of all the things he's done, Laing says building Candy Kittens was the hardest.
And he can't see himself parting ways with it just yet.
"I enjoy too much waking up in the morning and going to the office and working with incredible people."
Related topics
- Published2 December 2025`,
    bodyJa: `Made in Chelsea's Jamie Laing: It took me a long time to gain credibility
- Published
Fresh out of university, Jamie Laing faced what he calls his sliding doors moment.
He'd been offered a wealth management job, and saw a future of putting on a suit every day and commuting on the Tube.
But there was a more exciting, less predictable alternative - appearing on Made in Chelsea, a reality TV show capturing the often turbulent love lives of west London's young, rich elites.
He opted for the screen over the suits - against his parents' wishes - planning to use the exposure to promote his childhood dream of launching a sweets business.
The show catapulted Laing into the public eye. But he says he struggled to get taken seriously in the entertainment and business worlds as he tried to get Candy Kittens off the ground.
"You should never take a shortcut. Because when you take a shortcut, at some point you're gonna have to pay it back," he tells the BBC's Big Boss Interview podcast.
"And I did Made in Chelsea, it was an amazing time. I loved it more than anything, it was incredible, but it was a shortcut into this incredible industry, and it has taken me a long time to gain some sort of credibility in the space."
'You don't have longevity'
Laing left the reality TV show in 2021, and today is best known as a social media personality, podcaster, Radio1 host, entrepreneur and entertainer.
If he was to explain what he does to someone he hasn't seen for a while at a party, he'd call it "building brands in an entertaining way".
Candy Kittens Limited brought in £26m in revenue last year, up 78% from 2024. But its accounts for 2025 show it made a pre-tax loss, experiencing one-off costs as it prepared to acquire the UK snack company Graze.
Candy Kittens sweets are now stocked in an array of major UK supermarkets, but Laing recalls how retailers - and his own family - didn't think the idea would stick when he launched the business in 2012 with co-founder Ed Williams.
The reaction from potential stockists was: "You're that boy from Made in Chelsea. You don't have longevity, so your product doesn't have longevity."
Laing says: "Suddenly I realised, 'Wow, I've gained some sort of notoriety, some sort of profile.'
"But if comedians gain fame, they sell more tickets. Movie stars sell tickets to movies. Musicians sell tickets to their concerts.
"When you're a reality star, you're just famous for being famous."
Laing says he did try to separate his identity from the business for a period, acknowledging the make-ups and break-ups of reality TV were "not a great look for a brand maybe". But he went back on this after he felt the brand lost a "bit of the magic".
Big Boss Interview: Candy Kittens' Jamie Laing
The former Made In Chelsea star speaks to the BBC about the cost of taking shortcuts, and building a personal brand.
Laing says he went into business with the aim of building up a company to sell to a consumer giant such as Unilever.
But instead his company acquired Graze from the conglomerate in the last year, seeing an opportunity to refresh and rebuild the brand.
'People need a story'
Laing, who went to boarding school and comes from an affluent background - his great-great-grandfather helped build McVitie's - doesn't shy away from acknowledging his privilege.
He says he wouldn't necessarily pass the business he's created on to his baby son Ziggy in the future, because he doesn't think "you should just hand your kids anything".
"I think they need to work hard to gain resilience and understand life and understand what it's like to work," he continues.
He believes businesses need to make changes so they help people without connections or access to funds.
He would encourage other entrepreneurs to lean into building a personal brand online - "people need to cling on to some sort of story" - while steering clear of comparing yourself to others.
He recommends people seek out a mentor – this could be someone in your life with entrepreneurial spirit, but he says people shouldn't be embarrassed to forge connections through cold DMs on LinkedIn.
Laing also says most founders would benefit from therapy, because the best entrepreneurs are "quite delusional" and need to become more self-aware.
Of all the things he's done, Laing says building Candy Kittens was the hardest.
And he can't see himself parting ways with it just yet.
"I enjoy too much waking up in the morning and going to the office and working with incredible people."
Related topics
- Published2 December 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crlyex48927go?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-03T00:01:33+00:00",
    category: "マクロ経済",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/49cb/live/2d3ac9f0-ee83-11f1-a647-5d854ff6b6ff.jpg",
    readTime: 10,
  },
  {
    id: "petrol-prices-fall-16p-in-november-in-bi-76d4cacd",
    title: "Petrol prices fall 16p in November in biggest monthly drop on record",
    titleJa: "Petrol prices fall 16p in November in biggest monthly drop on record",
    summaryJa: "Despite the reduction, petrol and diesel prices remain much more expensive than before the US-Israel conflict with Iran.",
    bodyOriginal: `Petrol prices fall 16p in November in biggest monthly drop on record
- Published
Petrol prices saw their biggest monthly fall in more than two decades in November, according to analysis by the RAC.
The average price per litre dropped by 16p over the month - welcome news for some drivers in the run-up to Christmas.
It is the largest monthly decrease since the RAC's records began in 2000, although the figures are not adjusted for inflation.
Despite the reduction, petrol and diesel remain much more expensive than they were before the US-Israel conflict with Iran which broke out earlier this year, sending prices spiralling.
Unleaded averaged at 171.89p per litre at the start of November but by the end of the month it had fallen to 155.69p.
The 16p drop beat the next largest fall of slightly less than 13p in August 2022.
Diesel fell by around 10p, from an average of 198.61p to 188.60p.
By comparison, petrol and diesel cost 132.83p and 142.38p respectively on 28 February - when US-Israeli strikes on Iran began, leading to global oil prices soaring.
Despite this month's savings, the ongoing hostilities are costing diesel drivers £25.42 more a tank while petrol drivers are still paying £12.57 more, the RAC said.
The prices motorists are charged has been fluctuating since the coronavirus pandemic, when the price of both fuels was hovering around the £1 mark.
Since then, there have been two big spikes towards £2, in the summer of 2022, and in October this year.
Simon Williams, head of policy at the RAC, said the 16p reduction in the price of petrol was "the biggest we've seen at the RAC going back to 2000, and possibly of all time".
"But it's also worth remembering that petrol went up by 20p a litre in the month of March, and diesel by 40p a litre," he added.
He said he would expect retailers to continue cutting prices over the coming weeks.
"We estimate that petrol will get back below £1.50, and diesel to be at around £1.80 fairly soon," he said.
"The best advice, as there are some regional differences, is to shop around, to use apps, and use the government data to help. You can save quite a lot of money by going to the cheapest forecourt near you," he advised.
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.`,
    bodyJa: `Petrol prices fall 16p in November in biggest monthly drop on record
- Published
Petrol prices saw their biggest monthly fall in more than two decades in November, according to analysis by the RAC.
The average price per litre dropped by 16p over the month - welcome news for some drivers in the run-up to Christmas.
It is the largest monthly decrease since the RAC's records began in 2000, although the figures are not adjusted for inflation.
Despite the reduction, petrol and diesel remain much more expensive than they were before the US-Israel conflict with Iran which broke out earlier this year, sending prices spiralling.
Unleaded averaged at 171.89p per litre at the start of November but by the end of the month it had fallen to 155.69p.
The 16p drop beat the next largest fall of slightly less than 13p in August 2022.
Diesel fell by around 10p, from an average of 198.61p to 188.60p.
By comparison, petrol and diesel cost 132.83p and 142.38p respectively on 28 February - when US-Israeli strikes on Iran began, leading to global oil prices soaring.
Despite this month's savings, the ongoing hostilities are costing diesel drivers £25.42 more a tank while petrol drivers are still paying £12.57 more, the RAC said.
The prices motorists are charged has been fluctuating since the coronavirus pandemic, when the price of both fuels was hovering around the £1 mark.
Since then, there have been two big spikes towards £2, in the summer of 2022, and in October this year.
Simon Williams, head of policy at the RAC, said the 16p reduction in the price of petrol was "the biggest we've seen at the RAC going back to 2000, and possibly of all time".
"But it's also worth remembering that petrol went up by 20p a litre in the month of March, and diesel by 40p a litre," he added.
He said he would expect retailers to continue cutting prices over the coming weeks.
"We estimate that petrol will get back below £1.50, and diesel to be at around £1.80 fairly soon," he said.
"The best advice, as there are some regional differences, is to shop around, to use apps, and use the government data to help. You can save quite a lot of money by going to the cheapest forecourt near you," he advised.
Get our flagship newsletter with all the headlines you need to start the day. Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c6jrejp0x2pyo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-03T00:01:15+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/4597/live/facb5ae0-eead-11f1-b6e0-4d13b04cbf05.jpg",
    readTime: 6,
  },
  {
    id: "decision-on-rosebank-oil-field-likely-to-4f055e18",
    title: "Decision on Rosebank oil field likely to be pushed into next year",
    titleJa: "Decision on Rosebank oil field likely to be pushed into next year",
    summaryJa: "The debate over whether to approve the oil field is proving to be highly divisive among Labour MPs.",
    bodyOriginal: `Decision on Rosebank oil field likely to be pushed into next year
- Published
A decision on the controversial Rosebank oil field is likely to be pushed into next year, MPs believe.
The BBC has spoken to politicians from both sides of the debate who believe Energy Secretary Miatta Fahnbulleh will wait until 2027 to officially decide whether to approve the project.
Rosebank is proving to be highly divisive among Labour MPs. Dozens have signed a letter saying they do not want it to go ahead – but many others want it to be approved arguing it would give the UK an economic boost.
It had been widely assumed a decision would be taken before the end of the year.
But insiders have now told the BBC that Fahnbulleh has suggested privately the decision will not be taken before Christmas.
Other sources have been told the decision is not imminent – while some union sources have also said they believe it will be next year.
A spokesperson for the Department for Energy Security and Net Zero said: "Any decision on Rosebank will be made through the quasi-judicial process, taking into account all relevant evidence, including environmental assessments and public representations received as part of the regulatory process."
The department did not deny the claim a decision would not come before 2027.
Out at Sea: Inside the Platform
Inside Jackdaw: an exclusive look at offshore life on the UK’s most contested gas platform.
Nearly 100 Labour MPs including ministerial aides oppose Rosebank oil field
- Published6 days ago
Miliband says he won't resign if government approves Rosebank oil field
- Published16 November
Political battle intensifies within Labour over Rosebank oil field
- Published26 October
Rosebank, which is about 80 miles (128km) north-west of Shetland, is Britain's largest untapped oil field and would also produce some gas.
The BBC reported last month that ministerial aides could quit if the scheme is given the green light. Some 92 Labour MPs signed a letter to the prime minister, saying the project should not go ahead, citing the environmental impact.
But there are also many Labour MPs, including in Scotland, who argue it must be approved to give a jobs boost to the North Sea and a wider boost to the economy.
One MP suggested that Labour "would never be forgiven" in Scotland if Rosebank was not approved.
Chancellor John Healey is among those understood to want Rosebank to be approved.
Pushing a final decision into the new year would be a sign of how difficult reconciling those different and strongly-held views is proving.
The prime minister said he wanted a more "pragmatic" approach to the North Sea, which was interpreted as him being more open to approving Rosebank and Jackdaw.
The government approved the Jackdaw gas field in October and gas started flowing from the site in November.
But Rosebank is seen as more controversial, because of its impact on the climate and the fact that oil is traded internationally.
The energy secretary has been seen in the past as someone who was opposed to approving the field. She said last month that it would not bring down bills.
But she has repeatedly said that this is a "quasi-judicial" decision, weighing the evidence, rather than a political one.
Conservative shadow energy secretary Andrew Bowie said Fahnbulleh was "unwilling or unable to take the tough decisions necessary to ensure the energy security of this country".
"Thousands of jobs and billions of pounds in investment hang in the balance and the government, as with so many other major issues across government, seems to have kicked this further into the long grass," he said.
"The indecision, inaction and procrastination in the process has gone on long enough. It's time to make a decision."
On Wednesday, Conservatives will try to force a vote in Parliament on drilling in the Rosebank field and allowing new drilling in other parts of the North Sea.
MPs are due to debate the Energy Independence Bill - which would ban any new exploration for oil and gas in the North Sea - but Conservatives will table an amendment to halt the proposed legislation.
Zack Polanksi, the leader of the Green Party of England and Wales accused the government of "dithering", adding: "Every year that the Labour government refuse to stand up to the fossil giants is another year of wildfires and floods.
"Rosebank will do nothing to lower our bills - but it will lock us into a hotter and more dangerous climate. We need to say no to oil and gas and invest in renewables."
A spokesperson for Adura, the company behind Rosebank, said: "We hope a timely decision on Rosebank will allow us to deliver the full economic, employment and energy security benefits of this project for the UK."
Rosebank is the government's first big decision which significantly divides the Parliamentary Labour Party.
Any delay suggests equivocation in coming to a final decision.
Some advocates of approving Rosebank hope that were Fahnbulleh to come to that conclusion too, she could frame her argument in a way that articulated a reluctance to do so but framed the case as a necessary part of a long-term transition to cleaner energy.
This, those advocates hope, could help limit the scale of public angst from those who are nervous about opening the field.
On the other hand, some ponder where an insistence from Fahnbulleh that Rosebank should not go ahead would leave the government, given the widespread assumption that the prime minister leans towards saying yes and the chancellor very much wants it to go ahead.
Sign up for our Politics Essential newsletter to read top political analysis, gain insight from across the UK and stay up to speed with the big moments. It'll be delivered straight to your inbox every weekday.`,
    bodyJa: `Decision on Rosebank oil field likely to be pushed into next year
- Published
A decision on the controversial Rosebank oil field is likely to be pushed into next year, MPs believe.
The BBC has spoken to politicians from both sides of the debate who believe Energy Secretary Miatta Fahnbulleh will wait until 2027 to officially decide whether to approve the project.
Rosebank is proving to be highly divisive among Labour MPs. Dozens have signed a letter saying they do not want it to go ahead – but many others want it to be approved arguing it would give the UK an economic boost.
It had been widely assumed a decision would be taken before the end of the year.
But insiders have now told the BBC that Fahnbulleh has suggested privately the decision will not be taken before Christmas.
Other sources have been told the decision is not imminent – while some union sources have also said they believe it will be next year.
A spokesperson for the Department for Energy Security and Net Zero said: "Any decision on Rosebank will be made through the quasi-judicial process, taking into account all relevant evidence, including environmental assessments and public representations received as part of the regulatory process."
The department did not deny the claim a decision would not come before 2027.
Out at Sea: Inside the Platform
Inside Jackdaw: an exclusive look at offshore life on the UK’s most contested gas platform.
Nearly 100 Labour MPs including ministerial aides oppose Rosebank oil field
- Published6 days ago
Miliband says he won't resign if government approves Rosebank oil field
- Published16 November
Political battle intensifies within Labour over Rosebank oil field
- Published26 October
Rosebank, which is about 80 miles (128km) north-west of Shetland, is Britain's largest untapped oil field and would also produce some gas.
The BBC reported last month that ministerial aides could quit if the scheme is given the green light. Some 92 Labour MPs signed a letter to the prime minister, saying the project should not go ahead, citing the environmental impact.
But there are also many Labour MPs, including in Scotland, who argue it must be approved to give a jobs boost to the North Sea and a wider boost to the economy.
One MP suggested that Labour "would never be forgiven" in Scotland if Rosebank was not approved.
Chancellor John Healey is among those understood to want Rosebank to be approved.
Pushing a final decision into the new year would be a sign of how difficult reconciling those different and strongly-held views is proving.
The prime minister said he wanted a more "pragmatic" approach to the North Sea, which was interpreted as him being more open to approving Rosebank and Jackdaw.
The government approved the Jackdaw gas field in October and gas started flowing from the site in November.
But Rosebank is seen as more controversial, because of its impact on the climate and the fact that oil is traded internationally.
The energy secretary has been seen in the past as someone who was opposed to approving the field. She said last month that it would not bring down bills.
But she has repeatedly said that this is a "quasi-judicial" decision, weighing the evidence, rather than a political one.
Conservative shadow energy secretary Andrew Bowie said Fahnbulleh was "unwilling or unable to take the tough decisions necessary to ensure the energy security of this country".
"Thousands of jobs and billions of pounds in investment hang in the balance and the government, as with so many other major issues across government, seems to have kicked this further into the long grass," he said.
"The indecision, inaction and procrastination in the process has gone on long enough. It's time to make a decision."
On Wednesday, Conservatives will try to force a vote in Parliament on drilling in the Rosebank field and allowing new drilling in other parts of the North Sea.
MPs are due to debate the Energy Independence Bill - which would ban any new exploration for oil and gas in the North Sea - but Conservatives will table an amendment to halt the proposed legislation.
Zack Polanksi, the leader of the Green Party of England and Wales accused the government of "dithering", adding: "Every year that the Labour government refuse to stand up to the fossil giants is another year of wildfires and floods.
"Rosebank will do nothing to lower our bills - but it will lock us into a hotter and more dangerous climate. We need to say no to oil and gas and invest in renewables."
A spokesperson for Adura, the company behind Rosebank, said: "We hope a timely decision on Rosebank will allow us to deliver the full economic, employment and energy security benefits of this project for the UK."
Rosebank is the government's first big decision which significantly divides the Parliamentary Labour Party.
Any delay suggests equivocation in coming to a final decision.
Some advocates of approving Rosebank hope that were Fahnbulleh to come to that conclusion too, she could frame her argument in a way that articulated a reluctance to do so but framed the case as a necessary part of a long-term transition to cleaner energy.
This, those advocates hope, could help limit the scale of public angst from those who are nervous about opening the field.
On the other hand, some ponder where an insistence from Fahnbulleh that Rosebank should not go ahead would leave the government, given the widespread assumption that the prime minister leans towards saying yes and the chancellor very much wants it to go ahead.
Sign up for our Politics Essential newsletter to read top political analysis, gain insight from across the UK and stay up to speed with the big moments. It'll be delivered straight to your inbox every weekday.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ck7823xn27q9o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-02T22:37:03+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/60a5/live/584f1ed0-cfb0-11f1-9012-0172b9f73a72.jpg",
    readTime: 10,
  },
  {
    id: "warren-buffett-the-billionaire-sage-of-i-7f2ed0b9",
    title: "Warren Buffett, the billionaire sage of investing, dies at age 96",
    titleJa: "Warren Buffett, the billionaire sage of investing, dies at age 96",
    summaryJa: "An affable tycoon and philanthropist, Warren Buffett became one of the world's richest and most respected investors.",
    bodyOriginal: `Warren Buffett, the lovable tycoon and philanthropist who became one of the world's richest and most respected investors, died Tuesday at age 96. His death was announced by Berkshire Hathaway.
The former chairman and CEO of Berkshire Hathaway amassed a personal fortune worth about $160 billion. He and his late Berkshire partner, Charlie Munger, invested in everything from airlines to American Express, from banks to batteries, from cars to Coca-Cola, not to mention insurance companies, media companies, railroads, real estate and technology.
Buffett stepped down as CEO at the end of 2025 and was succeeded by Greg Abel, who was Berkshire's vice chairman of noninsurance operations. In September of this year, he stepped down as chairman as well, moving into the chairman emeritus role and remaining on the board. His son Howard Buffett replaced him as chairman.
"History will record Warren as the greatest investor of all time. Those who knew him, in person or through his letters, will remember something rarer: a man who never stopped learning and teaching," said Abel in a statement.
"This country gave Warren his opportunities, and he spent a lifetime teaching others to pursue theirs and giving back on a scale few will ever match. He was, in every sense, a great American. All of us at Berkshire will miss him," added Abel.
Buffett generated a nearly 20% compounded annual return in six decades leading Berkshire, almost double the S&P 500. In August 2024, Berkshire became the first nontechnology company to top a $1 trillion market capitalization. It closed Tuesday worth $1.2 trillion.
"Today, our family lost a father, grandfather, and great-grandfather whose guidance, humor, and steady presence shaped our lives in ways that extend far beyond his public accomplishments," said his son Howard, in a statement. "After our family and his friends, my father loved nothing more than Berkshire, and he cared deeply about its ability to continue to thrive after he was gone."
Buffett's genius at investing, along with his jovial wisdom, helped earn him such nicknames as the Oracle, Wizard or Sage of Omaha, Nebraska. His annual Berkshire shareholders meetings typically drew tens of thousands of people to his hometown and were often referred to as the "Woodstock of Capitalism."
"His greatest gift to society may well be his ability to explain simple investment principles in a homespun manner that investors can easily understand," Vanguard Group's late founder, Jack Bogle, wrote in an essay published in the 2018 book "The Warren Buffett Shareholder."
After Buffett pledged in 2006 to give away 99% of his fortune to charity, he donated more than $60 billion. In July 2026, he said he planned to accelerate his philanthropy, aiming to distribute all of his Berkshire wealth by 2034 to four family-linked foundations. This past Thanksgiving, he more than quadrupled his annual donations to $5.5 billion.
Early life
Warren Edward Buffett was born in Omaha on Aug. 30, 1930, the second of three children of Leila and Howard Buffett. His paternal grandparents had a grocery business. His father was in the investment business and served on the Omaha school board before being elected to Congress in 1942 as a Republican.
At age 11, Buffett made his first stock purchase — three shares of Cities Service preferred at $38 per share. After the stock plunged and then rose to $40, he quickly sold his holdings, only to see it surge later. That taught him a big lesson — it's not a good idea to try to guess when to buy a stock and when to unload it.
As a teenager, Buffett delivered newspapers in Washington — half a million over four years, by his own count — earning enough to invest in a Nebraska farm.
At 17, Buffett enrolled at the University of Pennsylvania's Wharton School and, after transferring, he graduated two years later from the University of Nebraska, Lincoln, with a bachelor's in business administration. He went on to Columbia University, where he earned a master's in economics after being mentored by value-investing guru Benjamin Graham, whose books included "The Intelligent Investor." Buffett considered Graham his greatest teacher aside from his parents.
"'The Intelligent Investor' changed my life," Buffett told Berkshire shareholders in 2013. "Graham's book gave me a philosophy, a bedrock philosophy on investing that made sense. I mean he taught me how to think about a stock. He taught me how to think about the stock market. And he taught me that the market was there not to instruct me, but to serve me. ... He taught me to think about stocks as pieces of businesses rather than ticker symbols or things you could chart."
A future partner
Like Buffett, Munger worked at Buffett's grandfather's grocery store in Omaha as a youth. But the two future partners didn't meet until years later, in 1959, when an investor client of the then-29-year-old Buffett introduced them. Munger, who was 35 at the time, was a California-based lawyer who had returned to his native Omaha to close his late father's legal practice. The two hit it off and stayed in contact despite living half a continent away from each other.
"We think so much alike that it's spooky," Buffett recalled in a 1977 interview with the Omaha World-Herald a year before Munger became Berkshire vice chairman. "He's as smart and as high-grade a guy as I've ever run into."
"We have never had an argument in 62 years. Not that we agree on everything, but we've never gotten mad at each other," Buffett said at the May 2021 Berkshire shareholder meeting, held in Los Angeles.
When Munger died in November 2023, Buffett said the conglomerate "could not have been built to its present status without Charlie's inspiration, wisdom and participation."
Berkshire Hathaway was a troubled 123-year-old textile manufacturing company in New Bedford, Massachusetts, when Buffett began investing in it in 1962.
"Buying the stock ... was like picking up a discarded cigar butt that had one puff remaining in it," he wrote in a 2015 letter to commemorate his golden anniversary as Berkshire chief. "Though the stub might be ugly and soggy, the puff would be free. Once that momentary pleasure was enjoyed, however, no more could be expected."
Two years later, then-CEO Seabury Stanton tried to buy back Buffett's minority stake for $11.50 a share. But in the official tender, Stanton offered 12½ cents a share less, and Buffett said no.
"I bristled at Stanton's behavior and didn't tender," Buffett wrote in the 2015 letter. "That was a monumentally stupid decision."
As the textile business was failing, Buffett used Berkshire as a holding company for the many businesses and stocks he would purchase over the following decades.
Buffett and Munger worked together informally for many years. Munger helped modify Buffett's investment strategy, tweaking Graham's philosophy of buying very underpriced securities and selling them when their prices rose.
Munger guided Buffett toward buying excellent companies at a fair price and holding on to them. They both cite the 1972 purchase of See's Candies as a turning point.
Munger persuaded Buffett to sign off on Berkshire's purchase of See's Candies for $25 million, even though the California candy maker had annual pretax earnings of only about $4 million. It has since produced well over $2 billion in income for Berkshire.
"He weaned me away from the idea of buying very so-so companies at very cheap prices, knowing that there was some small profit in it, and looking for some really wonderful businesses that we could buy in fair prices," Buffett told CNBC in May 2016.
Or as Munger put it at the 1998 Berkshire shareholder meeting: "It's not that much fun to buy a business where you really hope this sucker liquidates before it goes broke."
'Buy and hold'
Buffett became a staunch advocate of the buy-and-hold strategy.
"I never know what markets are going to do," he told CNBC in early 2016. "They're going to go up. But in terms of what's going to happen in a day or a week or a month or a year even, I never felt that I knew it then and I never felt it was important. I will say that in 10 or 20 or 30 years, I think stocks will be a lot higher than they are now."
Buffett also applied the strategy to his residences. He lived in the same modest Omaha home he purchased in 1958 for $31,500.
"I'm happy there," he told the BBC in "The World's Greatest Moneymaker." "I'd move if I thought I'd be happier someplace else."
He also loved a beach house he purchased in Laguna Beach, California, in 1971 for $150,000. Forty-six years later, in 2017, he put it on the market for $11 million. He sold it a year later for $7.47 million, according to The Orange County Register.
In his characteristic down-to-earth fashion, he still drove himself to his Berkshire office every day in his Cadillac, even in his 80s. In a 2018 interview on CNBC, Buffett said he was still using a flip phone, despite annual Christmas urgings from former Apple CEO Tim Cook to switch to an iPhone. In early 2020, he said he finally gave in and got an iPhone 11.
One investment that had a rough ride was Kraft Heinz. After a slide in the stock in August 2019, Berkshire had lost more than $5 billion that year on its investment.
In another disappointment, Berkshire sold its remaining 31 newspapers, including the Omaha World Herald, to Lee Enterprises in early 2020 for $140 million in cash. Eight years earlier, in a 2012 letter to editors and publishers of newspapers Berkshire was acquiring at the time, Buffett said he "loved newspapers all of my life — and always will," and professed that he read five a day. "Call me an addict," he said. But in 2019, with the precipitous decline in advertising, he called the newspaper industry "toast."
The billionaire supported Democrats Barack Obama and Hillary Clinton in their White House runs. During the latter's failed 2016 campaign, Buffett even released his own tax returns in an unsuccessful attempt to get Donald Trump to disclose his IRS filings.
The returns showed Buffett paid federal income taxes of $1.85 million in 2015 on adjusted gross income of $11.56 million and total deductions of $5.48 million. His charitable contributions totaled $2.86 billion, nearly all of which were not taken as deductions.
"I have paid federal income tax every year since 1944, when I was 13. (Though, being a slow starter, I owed only $7 in tax that year.)," Buffett's statement said, using his down-home middle-American humor.
Buffett put his money where his mouth was. Three months after Trump's election, he had invested so many billions in stocks in that post-election period that he lost count. "I quit when I got to $20 billion," he told CNBC.
But during the Covid-19 pandemic, Buffett announced that Berkshire was not making any major investments, given the uncertainty.
"We have not done anything because we haven't seen anything that attractive," Buffett told the online-only audience of shareholders at the annual meeting on May 2, 2020, where he was joined by Abel but not by his usual sidekick, Munger.
Buffett opened the meeting with a firm message: "Nothing can stop America when you get right down to it."
The philanthropist
In 2010, Buffett, Microsoft co-founder Bill Gates and his then-wife, Melinda Gates, founded The Giving Pledge to encourage wealthy people to donate half their net worth to charity.
"Some material things make my life more enjoyable; many, however, would not," Buffett said on the organization's website. "I like having an expensive private plane, but owning a half-dozen homes would be a burden. Too often, a vast collection of possessions ends up possessing its owner."
"The reaction of my family and me to our extraordinary good fortune is not guilt, but rather gratitude," he said. "Were we to use more than 1% of my claim checks on ourselves, neither our happiness nor our well-being would be enhanced. In contrast, that remaining 99% can have a huge effect on the health and welfare of others."
The Gates Foundation, established by Bill and Melinda Gates, was the largest recipient of Buffett's Berkshire donations, receiving more than $47 billion worth of the company's stock. In 2026, Buffett excluded the foundation from his annual gift. Buffett denied that the revelation of Bill Gates' connection with the late convicted sex offender Jeffrey Epstein was the reason, though he called the association "distasteful."
One of Buffett's tools for raising money for charity was auctioning a chance to dine with him over lunch. He did it for the 21st and final time in 2022, raising money for the Glide Foundation, which helps homeless people in San Francisco.
That final lunch garnered a record $19 million bid from an anonymous bidder. The previous record was set in 2019 by a crypto investor, Justin Sun, who paid $4.57 million for the lunch in hopes of changing Buffett's aversion to bitcoin. It didn't change his mind, Buffett told CNBC in 2020.
Another philanthropic tool was his ukulele. Encouraging the audience at the 2012 Forbes 400 Summit on Philanthropy to remember the needy, he played a ukulele-guitar duo with Jon Bon Jovi. They sang Bette Midler's "The Glory of Love," whose opening line is "You've got to give a little."
Family life
Buffett started playing the ukulele as a college student to impress a girlfriend. Instead, he impressed an Omaha mandolin player named Bill Thompson and married Thompson's daughter, Susan, in 1952.
Although their fathers knew each other, Susie and Warren didn't meet until college. She was introduced to him by her roommate at Northwestern University, Buffett's sister Roberta.
They married in 1952 and had three children, Susan, Howard and Peter. Buffett and his wife separated in 1977, but they remained on amicable terms.
During their separation, Buffett remained at the Omaha house while his wife lived in San Francisco pursuing a cabaret singing career. She was on the Berkshire board and was president of the Buffett Foundation.
"There's no finer human being than who he is," Susie Buffett said in an interview shortly before her death in 2004 at age 72 from a stroke.
In fact, she introduced him to Astrid Menks, who worked in a cafe where Susie performed. Menks moved in with Buffett in 1978 with his wife's approval. The three sent out Christmas cards signed "Warren, Susie and Astrid," according to The Guardian.
Menks and Buffett married on Aug. 30, 2006, his 76th birthday. She was 60 at the time.
"Astrid and my mother were very close — really loved each other," daughter Susan Buffett told The New York Times in a story about the wedding.
Astrid shared Buffett's frugality. She shopped at thrift stores for clothing, and their wedding reception was at a Bonefish Grill, the casual-dining seafood chain.
In 2015, Buffett announced that upon his death, his son Howard would become the unpaid nonexecutive chairman of Berkshire's board, but ended up giving him the chairman role earlier this year.
"On my death, Berkshire's ownership picture will change but not in a disruptive way," he wrote. "None of my stocks will have to be sold to take care of the cash bequests I have made or for taxes. Other assets of mine will take care of these requirements."
With typical Buffett good humor, he discussed the Berkshire succession in his 2007 chairman's letter. "I've reluctantly discarded the notion of my continuing to manage the portfolio after my death — abandoning my hope to give new meaning to the term 'thinking outside the box.'"
Buffett is survived by Astrid and his three children.
— John Melloy, Yun Li and Michele Luhn contributed to this report.`,
    bodyJa: `Warren Buffett, the lovable tycoon and philanthropist who became one of the world's richest and most respected investors, died Tuesday at age 96. His death was announced by Berkshire Hathaway.
The former chairman and CEO of Berkshire Hathaway amassed a personal fortune worth about $160 billion. He and his late Berkshire partner, Charlie Munger, invested in everything from airlines to American Express, from banks to batteries, from cars to Coca-Cola, not to mention insurance companies, media companies, railroads, real estate and technology.
Buffett stepped down as CEO at the end of 2025 and was succeeded by Greg Abel, who was Berkshire's vice chairman of noninsurance operations. In September of this year, he stepped down as chairman as well, moving into the chairman emeritus role and remaining on the board. His son Howard Buffett replaced him as chairman.
"History will record Warren as the greatest investor of all time. Those who knew him, in person or through his letters, will remember something rarer: a man who never stopped learning and teaching," said Abel in a statement.
"This country gave Warren his opportunities, and he spent a lifetime teaching others to pursue theirs and giving back on a scale few will ever match. He was, in every sense, a great American. All of us at Berkshire will miss him," added Abel.
Buffett generated a nearly 20% compounded annual return in six decades leading Berkshire, almost double the S&P 500. In August 2024, Berkshire became the first nontechnology company to top a $1 trillion market capitalization. It closed Tuesday worth $1.2 trillion.
"Today, our family lost a father, grandfather, and great-grandfather whose guidance, humor, and steady presence shaped our lives in ways that extend far beyond his public accomplishments," said his son Howard, in a statement. "After our family and his friends, my father loved nothing more than Berkshire, and he cared deeply about its ability to continue to thrive after he was gone."
Buffett's genius at investing, along with his jovial wisdom, helped earn him such nicknames as the Oracle, Wizard or Sage of Omaha, Nebraska. His annual Berkshire shareholders meetings typically drew tens of thousands of people to his hometown and were often referred to as the "Woodstock of Capitalism."
"His greatest gift to society may well be his ability to explain simple investment principles in a homespun manner that investors can easily understand," Vanguard Group's late founder, Jack Bogle, wrote in an essay published in the 2018 book "The Warren Buffett Shareholder."
After Buffett pledged in 2006 to give away 99% of his fortune to charity, he donated more than $60 billion. In July 2026, he said he planned to accelerate his philanthropy, aiming to distribute all of his Berkshire wealth by 2034 to four family-linked foundations. This past Thanksgiving, he more than quadrupled his annual donations to $5.5 billion.
Early life
Warren Edward Buffett was born in Omaha on Aug. 30, 1930, the second of three children of Leila and Howard Buffett. His paternal grandparents had a grocery business. His father was in the investment business and served on the Omaha school board before being elected to Congress in 1942 as a Republican.
At age 11, Buffett made his first stock purchase — three shares of Cities Service preferred at $38 per share. After the stock plunged and then rose to $40, he quickly sold his holdings, only to see it surge later. That taught him a big lesson — it's not a good idea to try to guess when to buy a stock and when to unload it.
As a teenager, Buffett delivered newspapers in Washington — half a million over four years, by his own count — earning enough to invest in a Nebraska farm.
At 17, Buffett enrolled at the University of Pennsylvania's Wharton School and, after transferring, he graduated two years later from the University of Nebraska, Lincoln, with a bachelor's in business administration. He went on to Columbia University, where he earned a master's in economics after being mentored by value-investing guru Benjamin Graham, whose books included "The Intelligent Investor." Buffett considered Graham his greatest teacher aside from his parents.
"'The Intelligent Investor' changed my life," Buffett told Berkshire shareholders in 2013. "Graham's book gave me a philosophy, a bedrock philosophy on investing that made sense. I mean he taught me how to think about a stock. He taught me how to think about the stock market. And he taught me that the market was there not to instruct me, but to serve me. ... He taught me to think about stocks as pieces of businesses rather than ticker symbols or things you could chart."
A future partner
Like Buffett, Munger worked at Buffett's grandfather's grocery store in Omaha as a youth. But the two future partners didn't meet until years later, in 1959, when an investor client of the then-29-year-old Buffett introduced them. Munger, who was 35 at the time, was a California-based lawyer who had returned to his native Omaha to close his late father's legal practice. The two hit it off and stayed in contact despite living half a continent away from each other.
"We think so much alike that it's spooky," Buffett recalled in a 1977 interview with the Omaha World-Herald a year before Munger became Berkshire vice chairman. "He's as smart and as high-grade a guy as I've ever run into."
"We have never had an argument in 62 years. Not that we agree on everything, but we've never gotten mad at each other," Buffett said at the May 2021 Berkshire shareholder meeting, held in Los Angeles.
When Munger died in November 2023, Buffett said the conglomerate "could not have been built to its present status without Charlie's inspiration, wisdom and participation."
Berkshire Hathaway was a troubled 123-year-old textile manufacturing company in New Bedford, Massachusetts, when Buffett began investing in it in 1962.
"Buying the stock ... was like picking up a discarded cigar butt that had one puff remaining in it," he wrote in a 2015 letter to commemorate his golden anniversary as Berkshire chief. "Though the stub might be ugly and soggy, the puff would be free. Once that momentary pleasure was enjoyed, however, no more could be expected."
Two years later, then-CEO Seabury Stanton tried to buy back Buffett's minority stake for $11.50 a share. But in the official tender, Stanton offered 12½ cents a share less, and Buffett said no.
"I bristled at Stanton's behavior and didn't tender," Buffett wrote in the 2015 letter. "That was a monumentally stupid decision."
As the textile business was failing, Buffett used Berkshire as a holding company for the many businesses and stocks he would purchase over the following decades.
Buffett and Munger worked together informally for many years. Munger helped modify Buffett's investment strategy, tweaking Graham's philosophy of buying very underpriced securities and selling them when their prices rose.
Munger guided Buffett toward buying excellent companies at a fair price and holding on to them. They both cite the 1972 purchase of See's Candies as a turning point.
Munger persuaded Buffett to sign off on Berkshire's purchase of See's Candies for $25 million, even though the California candy maker had annual pretax earnings of only about $4 million. It has since produced well over $2 billion in income for Berkshire.
"He weaned me away from the idea of buying very so-so companies at very cheap prices, knowing that there was some small profit in it, and looking for some really wonderful businesses that we could buy in fair prices," Buffett told CNBC in May 2016.
Or as Munger put it at the 1998 Berkshire shareholder meeting: "It's not that much fun to buy a business where you really hope this sucker liquidates before it goes broke."
'Buy and hold'
Buffett became a staunch advocate of the buy-and-hold strategy.
"I never know what markets are going to do," he told CNBC in early 2016. "They're going to go up. But in terms of what's going to happen in a day or a week or a month or a year even, I never felt that I knew it then and I never felt it was important. I will say that in 10 or 20 or 30 years, I think stocks will be a lot higher than they are now."
Buffett also applied the strategy to his residences. He lived in the same modest Omaha home he purchased in 1958 for $31,500.
"I'm happy there," he told the BBC in "The World's Greatest Moneymaker." "I'd move if I thought I'd be happier someplace else."
He also loved a beach house he purchased in Laguna Beach, California, in 1971 for $150,000. Forty-six years later, in 2017, he put it on the market for $11 million. He sold it a year later for $7.47 million, according to The Orange County Register.
In his characteristic down-to-earth fashion, he still drove himself to his Berkshire office every day in his Cadillac, even in his 80s. In a 2018 interview on CNBC, Buffett said he was still using a flip phone, despite annual Christmas urgings from former Apple CEO Tim Cook to switch to an iPhone. In early 2020, he said he finally gave in and got an iPhone 11.
One investment that had a rough ride was Kraft Heinz. After a slide in the stock in August 2019, Berkshire had lost more than $5 billion that year on its investment.
In another disappointment, Berkshire sold its remaining 31 newspapers, including the Omaha World Herald, to Lee Enterprises in early 2020 for $140 million in cash. Eight years earlier, in a 2012 letter to editors and publishers of newspapers Berkshire was acquiring at the time, Buffett said he "loved newspapers all of my life — and always will," and professed that he read five a day. "Call me an addict," he said. But in 2019, with the precipitous decline in advertising, he called the newspaper industry "toast."
The billionaire supported Democrats Barack Obama and Hillary Clinton in their White House runs. During the latter's failed 2016 campaign, Buffett even released his own tax returns in an unsuccessful attempt to get Donald Trump to disclose his IRS filings.
The returns showed Buffett paid federal income taxes of $1.85 million in 2015 on adjusted gross income of $11.56 million and total deductions of $5.48 million. His charitable contributions totaled $2.86 billion, nearly all of which were not taken as deductions.
"I have paid federal income tax every year since 1944, when I was 13. (Though, being a slow starter, I owed only $7 in tax that year.)," Buffett's statement said, using his down-home middle-American humor.
Buffett put his money where his mouth was. Three months after Trump's election, he had invested so many billions in stocks in that post-election period that he lost count. "I quit when I got to $20 billion," he told CNBC.
But during the Covid-19 pandemic, Buffett announced that Berkshire was not making any major investments, given the uncertainty.
"We have not done anything because we haven't seen anything that attractive," Buffett told the online-only audience of shareholders at the annual meeting on May 2, 2020, where he was joined by Abel but not by his usual sidekick, Munger.
Buffett opened the meeting with a firm message: "Nothing can stop America when you get right down to it."
The philanthropist
In 2010, Buffett, Microsoft co-founder Bill Gates and his then-wife, Melinda Gates, founded The Giving Pledge to encourage wealthy people to donate half their net worth to charity.
"Some material things make my life more enjoyable; many, however, would not," Buffett said on the organization's website. "I like having an expensive private plane, but owning a half-dozen homes would be a burden. Too often, a vast collection of possessions ends up possessing its owner."
"The reaction of my family and me to our extraordinary good fortune is not guilt, but rather gratitude," he said. "Were we to use more than 1% of my claim checks on ourselves, neither our happiness nor our well-being would be enhanced. In contrast, that remaining 99% can have a huge effect on the health and welfare of others."
The Gates Foundation, established by Bill and Melinda Gates, was the largest recipient of Buffett's Berkshire donations, receiving more than $47 billion worth of the company's stock. In 2026, Buffett excluded the foundation from his annual gift. Buffett denied that the revelation of Bill Gates' connection with the late convicted sex offender Jeffrey Epstein was the reason, though he called the association "distasteful."
One of Buffett's tools for raising money for charity was auctioning a chance to dine with him over lunch. He did it for the 21st and final time in 2022, raising money for the Glide Foundation, which helps homeless people in San Francisco.
That final lunch garnered a record $19 million bid from an anonymous bidder. The previous record was set in 2019 by a crypto investor, Justin Sun, who paid $4.57 million for the lunch in hopes of changing Buffett's aversion to bitcoin. It didn't change his mind, Buffett told CNBC in 2020.
Another philanthropic tool was his ukulele. Encouraging the audience at the 2012 Forbes 400 Summit on Philanthropy to remember the needy, he played a ukulele-guitar duo with Jon Bon Jovi. They sang Bette Midler's "The Glory of Love," whose opening line is "You've got to give a little."
Family life
Buffett started playing the ukulele as a college student to impress a girlfriend. Instead, he impressed an Omaha mandolin player named Bill Thompson and married Thompson's daughter, Susan, in 1952.
Although their fathers knew each other, Susie and Warren didn't meet until college. She was introduced to him by her roommate at Northwestern University, Buffett's sister Roberta.
They married in 1952 and had three children, Susan, Howard and Peter. Buffett and his wife separated in 1977, but they remained on amicable terms.
During their separation, Buffett remained at the Omaha house while his wife lived in San Francisco pursuing a cabaret singing career. She was on the Berkshire board and was president of the Buffett Foundation.
"There's no finer human being than who he is," Susie Buffett said in an interview shortly before her death in 2004 at age 72 from a stroke.
In fact, she introduced him to Astrid Menks, who worked in a cafe where Susie performed. Menks moved in with Buffett in 1978 with his wife's approval. The three sent out Christmas cards signed "Warren, Susie and Astrid," according to The Guardian.
Menks and Buffett married on Aug. 30, 2006, his 76th birthday. She was 60 at the time.
"Astrid and my mother were very close — really loved each other," daughter Susan Buffett told The New York Times in a story about the wedding.
Astrid shared Buffett's frugality. She shopped at thrift stores for clothing, and their wedding reception was at a Bonefish Grill, the casual-dining seafood chain.
In 2015, Buffett announced that upon his death, his son Howard would become the unpaid nonexecutive chairman of Berkshire's board, but ended up giving him the chairman role earlier this year.
"On my death, Berkshire's ownership picture will change but not in a disruptive way," he wrote. "None of my stocks will have to be sold to take care of the cash bequests I have made or for taxes. Other assets of mine will take care of these requirements."
With typical Buffett good humor, he discussed the Berkshire succession in his 2007 chairman's letter. "I've reluctantly discarded the notion of my continuing to manage the portfolio after my death — abandoning my hope to give new meaning to the term 'thinking outside the box.'"
Buffett is survived by Astrid and his three children.
— John Melloy, Yun Li and Michele Luhn contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/01/warren-buffett-dies-at-age-96.html",
    publishedAt: "2026-12-02T01:10:27+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "could-hackers-take-control-of-your-car-b17a34ac",
    title: "Could hackers take control of your car?",
    titleJa: "Could hackers take control of your car?",
    summaryJa: "Automotive security experts warn that cars are increasingly likely to be attacked by hackers.",
    bodyOriginal: `Could hackers take control of your car?
- Published
Modern cars have more than 100 million lines of code, with computers managing all sorts of features, from anti-lock braking to air conditioning.
"IT is leaking into automotive," says Tamás Pentz, head of threat intelligence at PCA Cyber Security.
That level of tech leaves cars increasingly open to hacking, particularly with the help of AI.
In a survey of automotive software developers, external this year, 83% said they thought it was somewhat, or very likely, that modern vehicles will be a major target for cyberattacks within three years.
"You have a chain of devices, technologies and software and all have to be secure in order to not have an entry point [for attackers]," says Pentz.
Vulnerabilities have been discovered.
Eric McDonald discovered that he could install, external his own software on his Honda Civic's infotainment system by plugging in a USB key. He called the vulnerability "EvilValet" because anyone with temporary access to the vehicle (such as a valet) could compromise it.
In 2023, security researcher Ian Tabor's car was stolen, external after thieves managed to control its electronics by accessing wires behind the headlight.
The IT infrastructure of Russian car alarm company Delta was attacked in January, with some car owners reporting that they could not unlock their cars or start their engines with the mobile app.
PCA conducts security testing on vehicles. Sometimes they're commissioned by carmakers or by car owners with a need for higher security.
Other times, PCA does its own studies, one of which led to the discovery of the PerfektBlue vulnerability, external. This was a weakness in Bluetooth software used by several leading automotive manufacturers, which has now been fixed.
An attacker could run their own software on the in-vehicle infotainment (IVI) device, but they needed to pair their phone with the car first, which may have required interaction from someone inside. "It's a one-click attack, but there are ways to trick the user to perform this click," says Gianfranco Vinucci, chief operating officer at PCA.
Hacking a car's entertainment systems might sound benign, but there could be serious consequences.
"I think the most scary one is spying on people," says Pentz. "If you have something in your car that's constantly listening, knows your driving routes, how many occupants are in the vehicle: those are all sensitive information. You can actually reroute the car on the GPS, which [enables] a lot of malicious scenarios."
In a separate study, PCA demonstrated that sometimes it's possible to use the IVI to gain access to critical car elements such as steering.
"It depends on how separated and secure the entertainment unit is from the rest of the car systems," says Pentz. "It cannot be completely separate because you have a lot of functions like parking assist that has to use the screen and have the ability to control the car."
There are many ways that data passes in and out of the vehicle, which could be used to mount an attack. In addition to Bluetooth and USB sockets, they include EV charging points, over-the-air (OTA) software updates, and the car vendor's cloud services.
"Currently, most of [the vulnerabilities] are just demonstrated research," Pentz says. "Criminals are not really using attacks to do this. Sometimes they don't have the means technologically, but sometimes they don't have the motivation because there is no return for wreaking havoc."
"It's ultimately the [car manufacturer's] responsibility to make sure that their product is secure," says Vinucci. "But to verify every line of the code of each supplier is practically impossible."
Mike Hawes, chief executive at the Society of Motor Manufacturers and Traders, says: "No sector can guarantee immunity from crime, but manufacturers are working hard to stay ahead of increasingly sophisticated cyber threats, using AI and advanced technologies to identify vulnerabilities earlier, improve monitoring, and respond faster to emerging risks."
He adds that manufacturers work with the National Cyber Security Centre and comply with international regulation to prevent and address cyber risks throughout a vehicle's lifecycle.
Dave Kelly is chief commercial officer at Cubic³, which manages connectivity for vehicle manufacturers. He says that while there is more risk associated with connecting anything, connected cars are easier to fix.
"Historically, a vehicle rolled off the production line and it was never touched again by an auto manufacturer," he says. "If there's a flaw on a vehicle for the life of that vehicle, it becomes a real problem. We've seen few fleet-wide attacks, and what we have seen in those scenarios is that they've been patched by OTA [updates]. You don't have to wait for a recall."
"The one thing keeping [automotive security professionals] awake at night is the advancements in AI," he says.
"For some sophisticated attacks, you have to know car repair, IT infrastructure and cloud security as well," says Pentz. "Now the attackers have a much easier way to gather this information. [AI has] lowered the cost of the reconnaissance and planning part [of an attack] dramatically, especially reverse engineering software."
Martin Thompson is a senior technical specialist at ZF, which supplies advanced components for vehicles, including steering, brakes and safety systems. The company also conducts security testing for automotive manufacturers.
"It's not an exact science," he says. "There are so many things that can go wrong that it's difficult to say we guarantee that nothing [that can be hacked] gets out there."
Theft is one reason people might hack vehicles, but Thompson says there's uncertainty about what else could motivate an attack. He points to the surprising recent attack on supermarket fridges and freezers, for which the motive remains unknown.
"Somebody just having a go [at cars] for fun is one possibility and the other is somebody ransomwaring a set of cars. I can see a nation state motivation to just cause aggro."
When devices are fitted to cars after the cars leave the factory ("aftermarket devices"), it can increase the cybersecurity risk.
Researchers at UC San Diego discovered a security flaw, external in a device called KARR, which automotive dealers had installed in an estimated 2.2 million vehicles so they could use a smartphone for remote locking, unlocking, and immobilisation of vehicles on their forecourt. Customers were offered a subscription app to do the same.
Second-hand car owners might not even know that their car had the device fitted, though.
The vulnerability enabled unauthorised users to control the doors, immobiliser, lights and horn over Bluetooth.
"You don't need to physically access anything from within the vehicle," says Jerry Yu. "There's no such thing as a pairing button."
Yu was one of the researchers on the team, along with Sumanth Rao, Yibo Wei and others.
The researchers found that vehicles with a subscription were vulnerable to the attack with the engine off, but vehicles without the subscription could only be remotely controlled when the engine is on, or shortly after it has been turned off.
The team was able to unlock and immobilise Rao's car. "The fact that I was not paying for the service, but was still vulnerable to this was shocking," says Rao. "If you're in Bluetooth range, you can basically unlock the car within 30 or 40 seconds."
KARR's maker Acrisure has released a software update to address the vulnerability.
The UC San Diego team looked at several similar devices for anti-theft and remote connectivity. One of them was vulnerable, including the ignition, but Wei says the top consumer-facing products have good security design.
"We haven't seen a massive number of incidents," says Kelly. "I think the industry is very vigilant. As a car owner, I would be more conscious of aftermarket devices. The other thing I would say is accept your patching and updates as soon as possible on the vehicle."
Thompson recommends a physical steering lock to prevent theft: "It's something I've got in the boot of my car."
Acrisure and Honda were approached for comment.
Technology of Business
- Published18 November
- Published6 November
- Published28 October`,
    bodyJa: `Could hackers take control of your car?
- Published
Modern cars have more than 100 million lines of code, with computers managing all sorts of features, from anti-lock braking to air conditioning.
"IT is leaking into automotive," says Tamás Pentz, head of threat intelligence at PCA Cyber Security.
That level of tech leaves cars increasingly open to hacking, particularly with the help of AI.
In a survey of automotive software developers, external this year, 83% said they thought it was somewhat, or very likely, that modern vehicles will be a major target for cyberattacks within three years.
"You have a chain of devices, technologies and software and all have to be secure in order to not have an entry point [for attackers]," says Pentz.
Vulnerabilities have been discovered.
Eric McDonald discovered that he could install, external his own software on his Honda Civic's infotainment system by plugging in a USB key. He called the vulnerability "EvilValet" because anyone with temporary access to the vehicle (such as a valet) could compromise it.
In 2023, security researcher Ian Tabor's car was stolen, external after thieves managed to control its electronics by accessing wires behind the headlight.
The IT infrastructure of Russian car alarm company Delta was attacked in January, with some car owners reporting that they could not unlock their cars or start their engines with the mobile app.
PCA conducts security testing on vehicles. Sometimes they're commissioned by carmakers or by car owners with a need for higher security.
Other times, PCA does its own studies, one of which led to the discovery of the PerfektBlue vulnerability, external. This was a weakness in Bluetooth software used by several leading automotive manufacturers, which has now been fixed.
An attacker could run their own software on the in-vehicle infotainment (IVI) device, but they needed to pair their phone with the car first, which may have required interaction from someone inside. "It's a one-click attack, but there are ways to trick the user to perform this click," says Gianfranco Vinucci, chief operating officer at PCA.
Hacking a car's entertainment systems might sound benign, but there could be serious consequences.
"I think the most scary one is spying on people," says Pentz. "If you have something in your car that's constantly listening, knows your driving routes, how many occupants are in the vehicle: those are all sensitive information. You can actually reroute the car on the GPS, which [enables] a lot of malicious scenarios."
In a separate study, PCA demonstrated that sometimes it's possible to use the IVI to gain access to critical car elements such as steering.
"It depends on how separated and secure the entertainment unit is from the rest of the car systems," says Pentz. "It cannot be completely separate because you have a lot of functions like parking assist that has to use the screen and have the ability to control the car."
There are many ways that data passes in and out of the vehicle, which could be used to mount an attack. In addition to Bluetooth and USB sockets, they include EV charging points, over-the-air (OTA) software updates, and the car vendor's cloud services.
"Currently, most of [the vulnerabilities] are just demonstrated research," Pentz says. "Criminals are not really using attacks to do this. Sometimes they don't have the means technologically, but sometimes they don't have the motivation because there is no return for wreaking havoc."
"It's ultimately the [car manufacturer's] responsibility to make sure that their product is secure," says Vinucci. "But to verify every line of the code of each supplier is practically impossible."
Mike Hawes, chief executive at the Society of Motor Manufacturers and Traders, says: "No sector can guarantee immunity from crime, but manufacturers are working hard to stay ahead of increasingly sophisticated cyber threats, using AI and advanced technologies to identify vulnerabilities earlier, improve monitoring, and respond faster to emerging risks."
He adds that manufacturers work with the National Cyber Security Centre and comply with international regulation to prevent and address cyber risks throughout a vehicle's lifecycle.
Dave Kelly is chief commercial officer at Cubic³, which manages connectivity for vehicle manufacturers. He says that while there is more risk associated with connecting anything, connected cars are easier to fix.
"Historically, a vehicle rolled off the production line and it was never touched again by an auto manufacturer," he says. "If there's a flaw on a vehicle for the life of that vehicle, it becomes a real problem. We've seen few fleet-wide attacks, and what we have seen in those scenarios is that they've been patched by OTA [updates]. You don't have to wait for a recall."
"The one thing keeping [automotive security professionals] awake at night is the advancements in AI," he says.
"For some sophisticated attacks, you have to know car repair, IT infrastructure and cloud security as well," says Pentz. "Now the attackers have a much easier way to gather this information. [AI has] lowered the cost of the reconnaissance and planning part [of an attack] dramatically, especially reverse engineering software."
Martin Thompson is a senior technical specialist at ZF, which supplies advanced components for vehicles, including steering, brakes and safety systems. The company also conducts security testing for automotive manufacturers.
"It's not an exact science," he says. "There are so many things that can go wrong that it's difficult to say we guarantee that nothing [that can be hacked] gets out there."
Theft is one reason people might hack vehicles, but Thompson says there's uncertainty about what else could motivate an attack. He points to the surprising recent attack on supermarket fridges and freezers, for which the motive remains unknown.
"Somebody just having a go [at cars] for fun is one possibility and the other is somebody ransomwaring a set of cars. I can see a nation state motivation to just cause aggro."
When devices are fitted to cars after the cars leave the factory ("aftermarket devices"), it can increase the cybersecurity risk.
Researchers at UC San Diego discovered a security flaw, external in a device called KARR, which automotive dealers had installed in an estimated 2.2 million vehicles so they could use a smartphone for remote locking, unlocking, and immobilisation of vehicles on their forecourt. Customers were offered a subscription app to do the same.
Second-hand car owners might not even know that their car had the device fitted, though.
The vulnerability enabled unauthorised users to control the doors, immobiliser, lights and horn over Bluetooth.
"You don't need to physically access anything from within the vehicle," says Jerry Yu. "There's no such thing as a pairing button."
Yu was one of the researchers on the team, along with Sumanth Rao, Yibo Wei and others.
The researchers found that vehicles with a subscription were vulnerable to the attack with the engine off, but vehicles without the subscription could only be remotely controlled when the engine is on, or shortly after it has been turned off.
The team was able to unlock and immobilise Rao's car. "The fact that I was not paying for the service, but was still vulnerable to this was shocking," says Rao. "If you're in Bluetooth range, you can basically unlock the car within 30 or 40 seconds."
KARR's maker Acrisure has released a software update to address the vulnerability.
The UC San Diego team looked at several similar devices for anti-theft and remote connectivity. One of them was vulnerable, including the ignition, but Wei says the top consumer-facing products have good security design.
"We haven't seen a massive number of incidents," says Kelly. "I think the industry is very vigilant. As a car owner, I would be more conscious of aftermarket devices. The other thing I would say is accept your patching and updates as soon as possible on the vehicle."
Thompson recommends a physical steering lock to prevent theft: "It's something I've got in the boot of my car."
Acrisure and Honda were approached for comment.
Technology of Business
- Published18 November
- Published6 November
- Published28 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm98x37pn9z2o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-02T00:49:42+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/2953/live/f714a640-e3fe-11f1-99a1-253766e7ad8b.jpg",
    readTime: 10,
  },
  {
    id: "warren-buffett-the-world-s-greatest-inve-1327ff71",
    title: "Warren Buffett: 'The world's greatest investor' who pledged to give his fortune away",
    titleJa: "Warren Buffett: 'The world's greatest investor' who pledged to give his fortune away",
    summaryJa: "The US philanthropist nicknamed the \"Sage of Omaha\" urged fellow billionaires to donate large parts of their wealth.",
    bodyOriginal: `Warren Buffett: 'The world's greatest investor' who pledged to give his fortune away
- Published
The US billionaire business magnate and philanthropist Warren Buffett, who has died at the age of 96, was often described as the world's greatest money-maker.
He was certainly one of the most successful investors of all time and one of the planet's richest people.
Born in 1930, he started his investment career at an early age, buying his first shares aged just 11 and filing his first tax return aged 13. He never looked back.
When he retired in 2026, he was worth $144.6bn (£108bn), according to the US magazine Forbes.
Based in his hometown of Omaha, Nebraska, Buffett built a huge business empire centred on his firm Berkshire Hathaway.
The company said on 2 December that Buffett had "passed away peacefully today at the age of 96".
"On behalf of Berkshire's Board of Directors and its leadership team, we extend our deepest sympathies to the entire Buffett family, as well as Warren's many friends and colleagues around the world, and the millions of people he inspired and engaged," the company wrote in a statement.
Buffett developed his own way of running his business by focusing on long-term investments, "value investing" and eschewing the rapid buying and selling of shares - something he labelled as "speculation".
"The less the prudence with which others conduct their affairs, the greater the prudence with which we must conduct our own," he wrote in an annual letter to Berkshire Hathaway shareholders in 2017.
His ability to pick long-term market winners was legendary, earning him the nickname "the Sage of Omaha", and his investment choices were always closely watched.
Unlike other more aggressive players in the financial sector, he did not believe in hostile takeovers, where firms try to buy out shareholders directly without support from the target's board.
He was also sceptical of the undue attention sometimes paid to Wall Street. "The idea that people that move money around are some favoured class strikes me as getting pretty far away from where we should be," he told the BBC in 2009.
He became a noted philanthropist.
In 2006, he promised to gradually give away 99% of his fortune and, four years later launched the Giving Pledge with his friend Bill Gates, asking their fellow billionaires to agree to give away half of their wealth to charity.
Each year Buffett sold some of his shares to fulfil his pledge. In 2019, for instance, he donated $3.6bn to charitable causes, much of it to the Bill and Melinda Gates Foundation.
In a statement on The Giving Pledge website, Buffett explained his reasoning.
"Measured by dollars, this commitment is large. In a comparative sense, though, many individuals give more to others every day. Millions of people who regularly contribute to churches, schools, and other organisations thereby relinquish the use of funds that would otherwise benefit their own families.
"What I can do, however, is to take a pile of Berkshire Hathaway stock... that when converted to cash can command far-ranging resources - and commit them to benefit others who, through the luck of the draw, have received the short straws in life."
In July 2026, Buffett stopped giving stock to the Gates Foundation and began splitting his donations between philanthropic organisations run by his family.
Back in the early 1960s, Buffett took over a failing textiles firm, Berkshire Hathaway, and over the years turned it into one of the world's largest conglomerates and holding companies.
At the time of his retirement, the company had a market capitalisation of some $1.07 trillion (£799bn).
At his retirement, it had major holdings in freight rail, key insurance companies, property, newspapers and utilities - with investments in firms such as Apple, Bank of America, drinks maker Coca-Cola, financial services firm Wells Fargo and food giant Kraft Heinz.
In final years as an investor, Buffett altered his investment strategy and began buying some firms outright.
Berkshire Hathaway scooped up US car insurer Geico, clothing manufacturer Fruit of the Loom, battery manufacturer Duracell, and Northern Powergrid subsidiaries, which serve about 3.9 million customers in the UK.
The firm and its subsidiaries employ more than 367,000 people globally. Mr Buffett led it for more than six decades, amassing his vast fortune and making him the oldest chief executive of a Fortune 500 company.
The businessman was not without his critics, who accused Berkshire Hathaway of, from time to time, acting as a financial predator and investing heavily in polluting sectors of the economy.
But the average annual return for an early investor was around 20% per year, compared with 10% for the S&P 500, the benchmark index of America's largest companies.
Despite his vast wealth, Buffett lived frugally. He stayed in the same house in Omaha that he bought in 1958 for $31,000 (about $360,000 in today's money). Unlike many others among the global super-rich, he had no interest in owning homes around the world.
"If I wanted to become a superintendent of housing or something of that sort I could have gone about it as a profession, but I do not want to manage 10 houses, and I really don't even want somebody else to do it for me," he remarked. "I don't know why I'd be happier."
When it came to cars, he was no less careful. His daughter Susan told the BBC that he often bought vehicles that had been damaged by hail, thus getting a cheaper price, and drove them for as long as possible.
Buffett often seemed to go against one of the cardinal rules of investing: diversification, making sure you don't put all your money in just one company. But in the 1980s Berkshire Hathaway did just that.
Having worked out that Coca-Cola shares were a bargain, Buffett and his firm bought huge numbers of Coke shares, putting a third of Berkshire Hathaway's assets into the drinks maker.
Explaining his reasoning, he later said, "I stick with what I know. If somebody owns 50 stocks, can they like the one they rank as number 50 as well as the one they rank as number one? Can they know it as well? I don't think so."
Buffett was also able to recognise business acumen in entrepreneurs in other sectors, such as Jay-Z, now hip hop's first billionaire.
He told Forbes in 2010: "Jay is teaching in a lot bigger classroom than I'll ever teach in. For a young person growing up, he's the guy to learn from."
In April 2025, the then 94-year-old told his annual shareholder meeting in Omaha that he was handing the role of CEO of Berkshire Hathaway to Greg Abel.
A year later, he handed the chairmanship of the company to his son Howard, known as "Howie". Buffett remained chairman emeritus and retained a seat on the board, but it was the end of one of the great stories of American capitalism.
Over six decades, he had transformed a Massachusetts textile company and created a holding corporation so vast that it rivalled the stock market tech giants in size.
"Buy a stock like you would a house," he once recommended. "Understand and like it such that you'd be content to own it in the absence of any market."
Buffett will be remembered as a man who refused to flaunt his wealth and who remained humble despite his prodigious success.
"A lot of people sing a lot better than I can," he always said, "I'm just better at making money than most people."`,
    bodyJa: `Warren Buffett: 'The world's greatest investor' who pledged to give his fortune away
- Published
The US billionaire business magnate and philanthropist Warren Buffett, who has died at the age of 96, was often described as the world's greatest money-maker.
He was certainly one of the most successful investors of all time and one of the planet's richest people.
Born in 1930, he started his investment career at an early age, buying his first shares aged just 11 and filing his first tax return aged 13. He never looked back.
When he retired in 2026, he was worth $144.6bn (£108bn), according to the US magazine Forbes.
Based in his hometown of Omaha, Nebraska, Buffett built a huge business empire centred on his firm Berkshire Hathaway.
The company said on 2 December that Buffett had "passed away peacefully today at the age of 96".
"On behalf of Berkshire's Board of Directors and its leadership team, we extend our deepest sympathies to the entire Buffett family, as well as Warren's many friends and colleagues around the world, and the millions of people he inspired and engaged," the company wrote in a statement.
Buffett developed his own way of running his business by focusing on long-term investments, "value investing" and eschewing the rapid buying and selling of shares - something he labelled as "speculation".
"The less the prudence with which others conduct their affairs, the greater the prudence with which we must conduct our own," he wrote in an annual letter to Berkshire Hathaway shareholders in 2017.
His ability to pick long-term market winners was legendary, earning him the nickname "the Sage of Omaha", and his investment choices were always closely watched.
Unlike other more aggressive players in the financial sector, he did not believe in hostile takeovers, where firms try to buy out shareholders directly without support from the target's board.
He was also sceptical of the undue attention sometimes paid to Wall Street. "The idea that people that move money around are some favoured class strikes me as getting pretty far away from where we should be," he told the BBC in 2009.
He became a noted philanthropist.
In 2006, he promised to gradually give away 99% of his fortune and, four years later launched the Giving Pledge with his friend Bill Gates, asking their fellow billionaires to agree to give away half of their wealth to charity.
Each year Buffett sold some of his shares to fulfil his pledge. In 2019, for instance, he donated $3.6bn to charitable causes, much of it to the Bill and Melinda Gates Foundation.
In a statement on The Giving Pledge website, Buffett explained his reasoning.
"Measured by dollars, this commitment is large. In a comparative sense, though, many individuals give more to others every day. Millions of people who regularly contribute to churches, schools, and other organisations thereby relinquish the use of funds that would otherwise benefit their own families.
"What I can do, however, is to take a pile of Berkshire Hathaway stock... that when converted to cash can command far-ranging resources - and commit them to benefit others who, through the luck of the draw, have received the short straws in life."
In July 2026, Buffett stopped giving stock to the Gates Foundation and began splitting his donations between philanthropic organisations run by his family.
Back in the early 1960s, Buffett took over a failing textiles firm, Berkshire Hathaway, and over the years turned it into one of the world's largest conglomerates and holding companies.
At the time of his retirement, the company had a market capitalisation of some $1.07 trillion (£799bn).
At his retirement, it had major holdings in freight rail, key insurance companies, property, newspapers and utilities - with investments in firms such as Apple, Bank of America, drinks maker Coca-Cola, financial services firm Wells Fargo and food giant Kraft Heinz.
In final years as an investor, Buffett altered his investment strategy and began buying some firms outright.
Berkshire Hathaway scooped up US car insurer Geico, clothing manufacturer Fruit of the Loom, battery manufacturer Duracell, and Northern Powergrid subsidiaries, which serve about 3.9 million customers in the UK.
The firm and its subsidiaries employ more than 367,000 people globally. Mr Buffett led it for more than six decades, amassing his vast fortune and making him the oldest chief executive of a Fortune 500 company.
The businessman was not without his critics, who accused Berkshire Hathaway of, from time to time, acting as a financial predator and investing heavily in polluting sectors of the economy.
But the average annual return for an early investor was around 20% per year, compared with 10% for the S&P 500, the benchmark index of America's largest companies.
Despite his vast wealth, Buffett lived frugally. He stayed in the same house in Omaha that he bought in 1958 for $31,000 (about $360,000 in today's money). Unlike many others among the global super-rich, he had no interest in owning homes around the world.
"If I wanted to become a superintendent of housing or something of that sort I could have gone about it as a profession, but I do not want to manage 10 houses, and I really don't even want somebody else to do it for me," he remarked. "I don't know why I'd be happier."
When it came to cars, he was no less careful. His daughter Susan told the BBC that he often bought vehicles that had been damaged by hail, thus getting a cheaper price, and drove them for as long as possible.
Buffett often seemed to go against one of the cardinal rules of investing: diversification, making sure you don't put all your money in just one company. But in the 1980s Berkshire Hathaway did just that.
Having worked out that Coca-Cola shares were a bargain, Buffett and his firm bought huge numbers of Coke shares, putting a third of Berkshire Hathaway's assets into the drinks maker.
Explaining his reasoning, he later said, "I stick with what I know. If somebody owns 50 stocks, can they like the one they rank as number 50 as well as the one they rank as number one? Can they know it as well? I don't think so."
Buffett was also able to recognise business acumen in entrepreneurs in other sectors, such as Jay-Z, now hip hop's first billionaire.
He told Forbes in 2010: "Jay is teaching in a lot bigger classroom than I'll ever teach in. For a young person growing up, he's the guy to learn from."
In April 2025, the then 94-year-old told his annual shareholder meeting in Omaha that he was handing the role of CEO of Berkshire Hathaway to Greg Abel.
A year later, he handed the chairmanship of the company to his son Howard, known as "Howie". Buffett remained chairman emeritus and retained a seat on the board, but it was the end of one of the great stories of American capitalism.
Over six decades, he had transformed a Massachusetts textile company and created a holding corporation so vast that it rivalled the stock market tech giants in size.
"Buy a stock like you would a house," he once recommended. "Understand and like it such that you'd be content to own it in the absence of any market."
Buffett will be remembered as a man who refused to flaunt his wealth and who remained humble despite his prodigious success.
"A lot of people sing a lot better than I can," he always said, "I'm just better at making money than most people."`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cjqqwk5j03ko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-02T00:09:36+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/9b67/live/247d19d0-ede8-11f1-8f7f-9f802976b4bc.jpg",
    readTime: 10,
  },
  {
    id: "house-passes-baaja-permitting-bill-sough-376da6d4",
    title: "House passes BAAJA permitting bill sought by energy, tech sectors",
    titleJa: "House passes BAAJA permitting bill sought by energy, tech sectors",
    summaryJa: "The bill is highly sought by the energy and technology industries, whose fortunes are linked by the emergence of artificial intelligence.",
    bodyOriginal: `The House of Representatives on Tuesday passed a long-sought bill to overhaul the nation's environmental permitting laws as Congress attempts to speed the buildout of energy and other critical infrastructure.
The Bipartisan American Affordability and Jobs Act, known as BAAJA, was approved 249-176 and now heads to President Donald Trump's desk.
The measure is highly sought by the energy and technology industries, whose fortunes are linked by the emergence of artificial intelligence. Energy producers could see a boon from the bill, which they say would allow them to produce more energy faster by reducing environmental reviews to build or expand power plants. Tech, meanwhile, needs that electricity to feed the power-hungry data centers driving the AI boom.
Trump has said he supports the measure, which has split Democrats as they prepare to take full control of Congress come January. Some Democrats backed the measure, saying it would lower energy costs after the high cost of living spurred on the largest blue wave this century.
Other Democrats recoiled from the bill's blunting of longstanding environmental laws, claiming they could have secured a better deal when they retake the majority. They also pointed to tribal opposition to the bill. The bill would curb the National Historic Preservation Act, which Native American tribes say would limit their participation in the permitting process.
The bill is the result of years of negotiations to speed up the complex environmental permitting process and represents a compromise on thorny issues related to rolling back environmental protections and electric transmission lines that have torpedoed the process in the past.
It would significantly change existing environmental law, imposing statutory deadlines for reviews and making it harder for entities to sue to block a project. Those changes are favored by the fossil fuel industry, along with Republicans who have long railed against the laws that have in the past blocked projects like pipelines.
The bill would also overhaul regulations governing the buildout of electricity transmission such as power lines, enacting changes to make it easier to build large power lines that span states. Democrats and clean energy groups that support the changes to transmission regulations say the bill would unleash massive amounts of clean energy. Wind and solar projects are often delayed from being brought online because of a lack of grid connections to transport the energy they produce.
It also includes a provision to force data centers to pay for their associated energy costs.
A coalition of clean energy groups, labor unions and fossil fuel groups supports the bill. Environmental groups and tribes lined up against the bill.`,
    bodyJa: `The House of Representatives on Tuesday passed a long-sought bill to overhaul the nation's environmental permitting laws as Congress attempts to speed the buildout of energy and other critical infrastructure.
The Bipartisan American Affordability and Jobs Act, known as BAAJA, was approved 249-176 and now heads to President Donald Trump's desk.
The measure is highly sought by the energy and technology industries, whose fortunes are linked by the emergence of artificial intelligence. Energy producers could see a boon from the bill, which they say would allow them to produce more energy faster by reducing environmental reviews to build or expand power plants. Tech, meanwhile, needs that electricity to feed the power-hungry data centers driving the AI boom.
Trump has said he supports the measure, which has split Democrats as they prepare to take full control of Congress come January. Some Democrats backed the measure, saying it would lower energy costs after the high cost of living spurred on the largest blue wave this century.
Other Democrats recoiled from the bill's blunting of longstanding environmental laws, claiming they could have secured a better deal when they retake the majority. They also pointed to tribal opposition to the bill. The bill would curb the National Historic Preservation Act, which Native American tribes say would limit their participation in the permitting process.
The bill is the result of years of negotiations to speed up the complex environmental permitting process and represents a compromise on thorny issues related to rolling back environmental protections and electric transmission lines that have torpedoed the process in the past.
It would significantly change existing environmental law, imposing statutory deadlines for reviews and making it harder for entities to sue to block a project. Those changes are favored by the fossil fuel industry, along with Republicans who have long railed against the laws that have in the past blocked projects like pipelines.
The bill would also overhaul regulations governing the buildout of electricity transmission such as power lines, enacting changes to make it easier to build large power lines that span states. Democrats and clean energy groups that support the changes to transmission regulations say the bill would unleash massive amounts of clean energy. Wind and solar projects are often delayed from being brought online because of a lack of grid connections to transport the energy they produce.
It also includes a provision to force data centers to pay for their associated energy costs.
A coalition of clean energy groups, labor unions and fossil fuel groups supports the bill. Environmental groups and tribes lined up against the bill.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/01/baaja-permitting-bill-house-vote-trump.html",
    publishedAt: "2026-12-01T23:04:20+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 7,
  },
  {
    id: "discount-retailer-poundstretcher-up-for-4796735d",
    title: "Discount retailer Poundstretcher up for sale, boss tells staff",
    titleJa: "Discount retailer Poundstretcher up for sale, boss tells staff",
    summaryJa: "The discount chain has been put on the market just days after the collapse of rival Poundland.",
    bodyOriginal: `Discount retailer Poundstretcher up for sale, boss tells staff
- Published
The boss of UK discount retailer Poundstretcher has written to the company's 3,000 staff to tell them the business is for sale, the BBC understands.
Poundstretcher has 300 shops across the UK and is owned by Fortress Investment Group. The US investment firm has declined to comment.
The potential sale of Poundstretcher comes days after one of its rivals in the discount sector, Poundland, collapsed into administration.
Fortress Investment Group had initially expressed an interest in buying Poundland, but had not been present in more recent negotiations, an insider said.
Poundstretcher staff were told the news that the chain is for sale on Monday morning by chief executive Andy Atkinson, as first reported by ITV, external.
In a letter, Atkinson announced that Poundstretcher's board had started a process, "in consultation with our shareholder, Fortress, to find a new owner for the business".
"Like many retailers, we have faced significant pressures this year – rising costs, tighter household budgets and, recently, significant changes to the discount retail trading landscape," he added.
Its rival Poundland collapsed last week after its owners, US investment firm Gordon Brothers, cut off funding for day-to-day operations.
No agreement was reached with potential buyers for Poundland, and it is now being operated by administrators Alix Partners.
Julie Palmer, managing partner at BTG Consulting and an expert in the restructuring of businesses, noted the "striking change of direction" from Fortress Investment Group in ditching interest in Poundland and putting Poundstretcher up for sale instead.
While Poundstretcher had been under financial pressure, she said, the business was "not in an insolvency process".
"A sale gives the business a chance to find an owner with the capital and appetite to see the turnaround through. Launching a sale before Christmas, rather than waiting to bank peak trading, suggests the owners want certainty sooner rather than later," she added.
Catherine Shuttleworth, retail analyst and chief executive of Savvy Marketing, said that although cash-strapped shoppers were looking for value, there was strong competition in the discount sector.
As well as Poundland, Poundstretcher also has rivals in Home Bargains, B&M and Savers.
Lewis Browning, who works for Poundstretcher in Crawley, Sussex, said he found out the company was up for sale from news reports.
"Our store hasn't mentioned anything to us and I certainly haven't been contacted regarding this," the 19-year-old said.
He said that he has worked for the retailer for more than two years, but had been off work for the past two-and-half-weeks due to an injury.
"I don't think that being off work has made me lose out on communication as I popped in yesterday to grab a few bits of shopping and I saw my manager and he didn't mention anything to me and neither did the employees," he added.
'Wafer thin margins'
Fortress Investment Group acquired Poundstretcher in April 2024. It also owns wine store Majestic and pub group Punch.
In its latest financial results, external filed during the summer, Poundstretcher said its business was operating against a "highly challenging UK discount-retail landscapе" and that it had undergone a restructuring.
The discount chain reported losses of £43.8m during its 15-month reporting period to the end of June.
"The market is very competitive and works off wafer thin margins," Shuttleworth said.
Palmer said that low margins meant discounter businesses had "very little room to absorb rising labour costs, business rates, rents and supplier price increases".
When it came to comparisons with Poundland, Palmer added that Poundstretcher's position was "less acute".
"It has started its process with the business still trading solvently, which is the right time to do it. But the same question applies: is there a buyer and a capital structure that give the business enough runway to prove its recovery?"
Additional reporting by Kris Bramwell
Get in touch
Do you work for Poundstretcher? Are you affected?`,
    bodyJa: `Discount retailer Poundstretcher up for sale, boss tells staff
- Published
The boss of UK discount retailer Poundstretcher has written to the company's 3,000 staff to tell them the business is for sale, the BBC understands.
Poundstretcher has 300 shops across the UK and is owned by Fortress Investment Group. The US investment firm has declined to comment.
The potential sale of Poundstretcher comes days after one of its rivals in the discount sector, Poundland, collapsed into administration.
Fortress Investment Group had initially expressed an interest in buying Poundland, but had not been present in more recent negotiations, an insider said.
Poundstretcher staff were told the news that the chain is for sale on Monday morning by chief executive Andy Atkinson, as first reported by ITV, external.
In a letter, Atkinson announced that Poundstretcher's board had started a process, "in consultation with our shareholder, Fortress, to find a new owner for the business".
"Like many retailers, we have faced significant pressures this year – rising costs, tighter household budgets and, recently, significant changes to the discount retail trading landscape," he added.
Its rival Poundland collapsed last week after its owners, US investment firm Gordon Brothers, cut off funding for day-to-day operations.
No agreement was reached with potential buyers for Poundland, and it is now being operated by administrators Alix Partners.
Julie Palmer, managing partner at BTG Consulting and an expert in the restructuring of businesses, noted the "striking change of direction" from Fortress Investment Group in ditching interest in Poundland and putting Poundstretcher up for sale instead.
While Poundstretcher had been under financial pressure, she said, the business was "not in an insolvency process".
"A sale gives the business a chance to find an owner with the capital and appetite to see the turnaround through. Launching a sale before Christmas, rather than waiting to bank peak trading, suggests the owners want certainty sooner rather than later," she added.
Catherine Shuttleworth, retail analyst and chief executive of Savvy Marketing, said that although cash-strapped shoppers were looking for value, there was strong competition in the discount sector.
As well as Poundland, Poundstretcher also has rivals in Home Bargains, B&M and Savers.
Lewis Browning, who works for Poundstretcher in Crawley, Sussex, said he found out the company was up for sale from news reports.
"Our store hasn't mentioned anything to us and I certainly haven't been contacted regarding this," the 19-year-old said.
He said that he has worked for the retailer for more than two years, but had been off work for the past two-and-half-weeks due to an injury.
"I don't think that being off work has made me lose out on communication as I popped in yesterday to grab a few bits of shopping and I saw my manager and he didn't mention anything to me and neither did the employees," he added.
'Wafer thin margins'
Fortress Investment Group acquired Poundstretcher in April 2024. It also owns wine store Majestic and pub group Punch.
In its latest financial results, external filed during the summer, Poundstretcher said its business was operating against a "highly challenging UK discount-retail landscapе" and that it had undergone a restructuring.
The discount chain reported losses of £43.8m during its 15-month reporting period to the end of June.
"The market is very competitive and works off wafer thin margins," Shuttleworth said.
Palmer said that low margins meant discounter businesses had "very little room to absorb rising labour costs, business rates, rents and supplier price increases".
When it came to comparisons with Poundland, Palmer added that Poundstretcher's position was "less acute".
"It has started its process with the business still trading solvently, which is the right time to do it. But the same question applies: is there a buyer and a capital structure that give the business enough runway to prove its recovery?"
Additional reporting by Kris Bramwell
Get in touch
Do you work for Poundstretcher? Are you affected?`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c5kg7drm3gv0o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-01T22:23:25+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8e83/live/06286bc0-ed8d-11f1-97fd-45a1fb62e199.jpg",
    readTime: 10,
  },
  {
    id: "jensen-huang-tells-us-congress-he-doesn-1cacd357",
    title: "Jensen Huang tells US Congress he doesn't believe he gave sensitive information to alleged China spy",
    titleJa: "Jensen Huang tells US Congress he doesn't believe he gave sensitive information to alleged China spy",
    summaryJa: "The Nvidia CEO is facing questions from members of two congressional committees on Capitol Hill.",
    bodyOriginal: `Jensen Huang tells US Congress he doesn't believe he gave sensitive information to alleged China spy
- Published
Nvidia chief executive Jensen Huang has said he does not believe he gave information about his company to a suspected Chinese spy with whom he had an affair.
"I do not believe that I ever provided sensitive or confidential information about Nvidia or anything else to Alice Huang," he said in prepared remarks released ahead of a closed-door hearing with lawmakers on Capitol Hill on Tuesday.
Huang faces questions from two congressional committees about his company's advanced computer chips possibly ending up in the hands of China.
It comes after he returned to lead Nvidia after being forced to resign last month following news of extramarital affairs, including that with Alice Huang.
"I did not believe she [Alice Huang] was a Chinese intelligence asset or a spy, and I never received what is known as a defensive intelligence briefing about her from the US government," Jensen Huang's statement said.
Alice Huang, who is not related to Jensen Huang, is a former executive at Nvidia's Singapore-based customer Megaspeed and is alleged to have been working with Chinese intelligence.
China has rejected allegations of a spying operation targeting Jensen Huang, describing these as "groundless speculation".
Huang said it was his belief that "Nvidia has not sold restricted chips to any customer it believed was diverting or would divert chips to China".
He added that Megaspeed "did not divert chips to China, to the best of my knowledge", and said Nvidia has complied with all national security and export control laws that apply to the firm.
Huang in his statement also acknowledged making "serious mistakes in my personal life".
"I was unfaithful to my wife. My actions hurt her, our children, and our families. I hope they will heal," his statement reads, adding that his extramarital affairs "brought turmoil to the company that my colleagues and I worked so hard to build".
"I fell short of the standards expected of everyone at Nvidia. I take full responsibility for these mistakes, and I am deeply sorry."
A hallway packed full of reporters shouted questions at Huang as he walked into the hearing room but he did not respond.
Asked at the White House about Huang's appearance, President Donald Trump - who intervened to help Huang be reinstated - said he "always felt very good about him" and called him a "great gentleman".
Regarding Huang's statement, the US president said it "sounded to me to be a very truthful statement."
"He'll be questioned for a few days, and then, I think, assuming everything's okay, we have to let him get back to business," Trump said.
Additionally, he said he believed that Huang's reinstatement helped stave off a "market collapse".
"We're building it up, but it would have been a tremendous, tremendous hit to the market."
Looking to the future, Trump said the US would "watch pretty carefully" for potential intelligence compromises among tech leaders, although he repeatedly said he believed Huang was himself not compromised by foreign intelligence.
Speaking to reporters on Tuesday morning, Democratic Representative Ro Khanna said Huang's appearance in front of Congress was about "our national security".
Lawmakers need to understand "what Jensen knew" and "what the board knew", he said.
Asked about Huang being reinstated, Secretary of State Marco Rubio said Nvidia "made clear to our folks and to our people in government that they'll fully co-operate with any investigation on whether there was any diversion or how some of their high advanced chips may have wound up in the hands of Chinese entities or banned entities".
"The most important issue here is the national security of the United States and whether chips are being diverted in a way that harm the national interest of the United States," he said.
Nvidia, one of the world's most valuable companies, on Monday announced it was expanding its national security and export control compliance programmes to "strengthen oversight of how its technology is sold, deployed and accessed worldwide".
It also announced new roles – a chief compliance officer and a vice president of global intelligence and national security – both reporting to Jensen Huang.
Nvidia said it would also implement the Department of Commerce's new remote access rules around the world.
Huang's statement said his time at Nvidia marked an "American success story", explaining that his parents sent him to the US when he was nine because they believed in the American dream. He said he went on to be a busboy and dishwasher at Denny's restaurant before co-founding Nvidia 33 years ago.
Nvidia shares surged in Tuesday trading, ending the day up 2.7% as investors reacted positively to Huang's opening statement.
The company's shares have had a volatile few weeks, falling after the midterm elections and plummeting further as news broke of Huang's affairs and ouster - before soaring on news of his return as chief executive.
Related topics
- Published15 hours ago
- Published12 hours ago`,
    bodyJa: `Jensen Huang tells US Congress he doesn't believe he gave sensitive information to alleged China spy
- Published
Nvidia chief executive Jensen Huang has said he does not believe he gave information about his company to a suspected Chinese spy with whom he had an affair.
"I do not believe that I ever provided sensitive or confidential information about Nvidia or anything else to Alice Huang," he said in prepared remarks released ahead of a closed-door hearing with lawmakers on Capitol Hill on Tuesday.
Huang faces questions from two congressional committees about his company's advanced computer chips possibly ending up in the hands of China.
It comes after he returned to lead Nvidia after being forced to resign last month following news of extramarital affairs, including that with Alice Huang.
"I did not believe she [Alice Huang] was a Chinese intelligence asset or a spy, and I never received what is known as a defensive intelligence briefing about her from the US government," Jensen Huang's statement said.
Alice Huang, who is not related to Jensen Huang, is a former executive at Nvidia's Singapore-based customer Megaspeed and is alleged to have been working with Chinese intelligence.
China has rejected allegations of a spying operation targeting Jensen Huang, describing these as "groundless speculation".
Huang said it was his belief that "Nvidia has not sold restricted chips to any customer it believed was diverting or would divert chips to China".
He added that Megaspeed "did not divert chips to China, to the best of my knowledge", and said Nvidia has complied with all national security and export control laws that apply to the firm.
Huang in his statement also acknowledged making "serious mistakes in my personal life".
"I was unfaithful to my wife. My actions hurt her, our children, and our families. I hope they will heal," his statement reads, adding that his extramarital affairs "brought turmoil to the company that my colleagues and I worked so hard to build".
"I fell short of the standards expected of everyone at Nvidia. I take full responsibility for these mistakes, and I am deeply sorry."
A hallway packed full of reporters shouted questions at Huang as he walked into the hearing room but he did not respond.
Asked at the White House about Huang's appearance, President Donald Trump - who intervened to help Huang be reinstated - said he "always felt very good about him" and called him a "great gentleman".
Regarding Huang's statement, the US president said it "sounded to me to be a very truthful statement."
"He'll be questioned for a few days, and then, I think, assuming everything's okay, we have to let him get back to business," Trump said.
Additionally, he said he believed that Huang's reinstatement helped stave off a "market collapse".
"We're building it up, but it would have been a tremendous, tremendous hit to the market."
Looking to the future, Trump said the US would "watch pretty carefully" for potential intelligence compromises among tech leaders, although he repeatedly said he believed Huang was himself not compromised by foreign intelligence.
Speaking to reporters on Tuesday morning, Democratic Representative Ro Khanna said Huang's appearance in front of Congress was about "our national security".
Lawmakers need to understand "what Jensen knew" and "what the board knew", he said.
Asked about Huang being reinstated, Secretary of State Marco Rubio said Nvidia "made clear to our folks and to our people in government that they'll fully co-operate with any investigation on whether there was any diversion or how some of their high advanced chips may have wound up in the hands of Chinese entities or banned entities".
"The most important issue here is the national security of the United States and whether chips are being diverted in a way that harm the national interest of the United States," he said.
Nvidia, one of the world's most valuable companies, on Monday announced it was expanding its national security and export control compliance programmes to "strengthen oversight of how its technology is sold, deployed and accessed worldwide".
It also announced new roles – a chief compliance officer and a vice president of global intelligence and national security – both reporting to Jensen Huang.
Nvidia said it would also implement the Department of Commerce's new remote access rules around the world.
Huang's statement said his time at Nvidia marked an "American success story", explaining that his parents sent him to the US when he was nine because they believed in the American dream. He said he went on to be a busboy and dishwasher at Denny's restaurant before co-founding Nvidia 33 years ago.
Nvidia shares surged in Tuesday trading, ending the day up 2.7% as investors reacted positively to Huang's opening statement.
The company's shares have had a volatile few weeks, falling after the midterm elections and plummeting further as news broke of Huang's affairs and ouster - before soaring on news of his return as chief executive.
Related topics
- Published15 hours ago
- Published12 hours ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cj5y12ge4rd3o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-01T21:10:26+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7abe/live/8f4db840-eda8-11f1-99b6-a35a62fa4264.png",
    readTime: 10,
  },
  {
    id: "nvidia-s-jensen-huang-says-he-didn-t-bel-f1c3403c",
    title: "Nvidia’s Jensen Huang says he didn’t believe Alice Huang was a Chinese spy",
    titleJa: "Nvidia’s Jensen Huang says he didn’t believe Alice Huang was a Chinese spy",
    summaryJa: "Huang's opening statement came before his closed-door testimony before the heads of the House Foreign Affairs and China Select Committees.",
    bodyOriginal: `Nvidia CEO Jensen Huang did not believe Megaspeed executive Alice Huang was a Chinese intelligence asset or spy during his "interactions" with her, according to prepared remarks shared before his high-stakes congressional testimony Tuesday morning.
In a five-page statement, the embattled CEO addressed several key questions about his relationship with Alice Huang and the concerns that Nvidia's most powerful artificial intelligence chips have been diverted to China in violation of export controls.
"It is my belief that: NVIDIA has complied with all applicable export control and national security laws; NVIDIA has not sold restricted chips to any customer it believed was diverting or would divert chips to China; Megaspeed did not divert chips to China, to the best of my knowledge; and I do not believe that I ever provided sensitive or confidential information about NVIDIA or anything else to Alice Huang," Jensen Huang's opening statement said.
The statement from Huang, who leads the semiconductor company at the forefront of the global AI race, came minutes before he was set to begin testifying behind closed doors with the heads of the House Foreign Affairs and China Select Committees for a transcribed interview.
Huang, wearing a suit and tie instead of his signature combination of a leather jacket and dark T-shirt, did not speak as he was ushered through a crush of reporters shouting questions in the crowded hallway of Rayburn House Office Building.
His statement also said, "During my interactions with Alice Huang, I did not believe she was a Chinese intelligence asset or a spy, and I never received what is known as a defensive intelligence briefing about her from the U.S. government."
Huang's statement marks his first time acknowledging a relationship with Alice Huang, though it does not explicitly confirm the two had an extramarital affair. However, the written remarks broadly acknowledge and express regret for multiple "affairs" that have harmed Jensen Huang's family and business.
"I made serious mistakes in my personal life. I was unfaithful to my wife. My actions hurt her, our children, and our families. I hope they will heal. I know it will take time. I am working to repair the damage to my family," Huang's statement said.
"My affairs brought turmoil to the company that my colleagues and I worked so hard to build. I fell short of the standards expected of everyone at NVIDIA. I take full responsibility for these mistakes, and I am deeply sorry."
Huang's appearance on Capitol Hill follows a tumultuous, scandal-filled month for the CEO, who faced sudden and intense scrutiny about his relations with Alice Huang, then publicly admitted to an affair and soon after resigned — only to be reinstated by Nvidia's board 11 days later.
President Donald Trump, who has forged a close alliance with Huang and identifies him as a crucial component of America's push for AI dominance, took credit for convincing the board to reverse itself.
At the White House later Tuesday, Trump said that Huang's opening statement sounded "very truthful," while suggesting that scrutiny over the CEO should subside if he is cleared of wrongdoing.
"He'll be questioned for a few days, and then I think, assuming everything's OK, we have to let him get back to business," Trump told reporters in the Oval Office during a meeting with Azerbaijan President Ilham Aliyev.
Trump also signaled openness to allowing Nvidia to sell China its Blackwell chips, which are more powerful than other chips that the U.S. has authorized the company to export to Beijing.
"He told me he's got two chips that will be unbelievable, and then Blackwell will be somewhat obsolete or older, and, you know, he'd like to be able to sell to China," Trump said of Huang.
Trump later added that "a lot of very smart people," including Huang, believe in selling "everything to everybody" in order to dominate the market before competitors such as China develop their own chips.
"I understand that viewpoint, too. That's Jensen's viewpoint," Trump said.
But lawmakers from both parties have raised alarms about whether the actions of Huang and his company jeopardized U.S. national security, and many have questioned the Trump administration's handling of concerns about Nvidia and Megaspeed.
Huang is also set to appear publicly before the Senate Banking Committee on Thursday. Nvidia general counsel Tim Teter is scheduled to testify before the House committees on China and foreign affairs on Wednesday.
Tuesday's closed-door hearing has been its own source of controversy.
Democrats lashed out after the House Intelligence Committee was excluded from the proceedings on Monday, accusing their Republican colleagues of attempting a cover-up. They have vowed to expand the Nvidia investigations to encompass key Trump administration officials when they take control of the House and Senate in January.
"We cannot get to the bottom of this just with Mr. Huang," Rep. Gregory Meeks, D-N.Y., the ranking member of the foreign affairs committee, told CNBC on Tuesday morning before attending the hearing. "We need to hear from the administration."
Republicans, meanwhile, have said the decision to keep the intelligence committee out of Tuesday's proceedings was a matter of logistics.
The intelligence committee's Republican chairman, Rep. Rick Crawford of Arkansas, "felt that their questions would be better suited for a classified space, and so he decided they were going to do theirs in a classified setting," Mast said.
Rep. Jim Himes, D-Conn., the ranking member of the intelligence panel, was seen entering the hearing room midday Tuesday. It was unclear whether he had been invited to join the proceedings.
Himes later told reporters that he was not in the interview room, and reiterated that he disagreed with the decision to omit his committee from Huang's testimony.
He also said that a counterintelligence investigation would center on Alice Huang, with additional focus on understanding the "the behavior of the Commerce Department and the government here."
This is developing news. Please refresh for updates.
— CNBC's Garrett Downs contributed to this report.`,
    bodyJa: `Nvidia CEO Jensen Huang did not believe Megaspeed executive Alice Huang was a Chinese intelligence asset or spy during his "interactions" with her, according to prepared remarks shared before his high-stakes congressional testimony Tuesday morning.
In a five-page statement, the embattled CEO addressed several key questions about his relationship with Alice Huang and the concerns that Nvidia's most powerful artificial intelligence chips have been diverted to China in violation of export controls.
"It is my belief that: NVIDIA has complied with all applicable export control and national security laws; NVIDIA has not sold restricted chips to any customer it believed was diverting or would divert chips to China; Megaspeed did not divert chips to China, to the best of my knowledge; and I do not believe that I ever provided sensitive or confidential information about NVIDIA or anything else to Alice Huang," Jensen Huang's opening statement said.
The statement from Huang, who leads the semiconductor company at the forefront of the global AI race, came minutes before he was set to begin testifying behind closed doors with the heads of the House Foreign Affairs and China Select Committees for a transcribed interview.
Huang, wearing a suit and tie instead of his signature combination of a leather jacket and dark T-shirt, did not speak as he was ushered through a crush of reporters shouting questions in the crowded hallway of Rayburn House Office Building.
His statement also said, "During my interactions with Alice Huang, I did not believe she was a Chinese intelligence asset or a spy, and I never received what is known as a defensive intelligence briefing about her from the U.S. government."
Huang's statement marks his first time acknowledging a relationship with Alice Huang, though it does not explicitly confirm the two had an extramarital affair. However, the written remarks broadly acknowledge and express regret for multiple "affairs" that have harmed Jensen Huang's family and business.
"I made serious mistakes in my personal life. I was unfaithful to my wife. My actions hurt her, our children, and our families. I hope they will heal. I know it will take time. I am working to repair the damage to my family," Huang's statement said.
"My affairs brought turmoil to the company that my colleagues and I worked so hard to build. I fell short of the standards expected of everyone at NVIDIA. I take full responsibility for these mistakes, and I am deeply sorry."
Huang's appearance on Capitol Hill follows a tumultuous, scandal-filled month for the CEO, who faced sudden and intense scrutiny about his relations with Alice Huang, then publicly admitted to an affair and soon after resigned — only to be reinstated by Nvidia's board 11 days later.
President Donald Trump, who has forged a close alliance with Huang and identifies him as a crucial component of America's push for AI dominance, took credit for convincing the board to reverse itself.
At the White House later Tuesday, Trump said that Huang's opening statement sounded "very truthful," while suggesting that scrutiny over the CEO should subside if he is cleared of wrongdoing.
"He'll be questioned for a few days, and then I think, assuming everything's OK, we have to let him get back to business," Trump told reporters in the Oval Office during a meeting with Azerbaijan President Ilham Aliyev.
Trump also signaled openness to allowing Nvidia to sell China its Blackwell chips, which are more powerful than other chips that the U.S. has authorized the company to export to Beijing.
"He told me he's got two chips that will be unbelievable, and then Blackwell will be somewhat obsolete or older, and, you know, he'd like to be able to sell to China," Trump said of Huang.
Trump later added that "a lot of very smart people," including Huang, believe in selling "everything to everybody" in order to dominate the market before competitors such as China develop their own chips.
"I understand that viewpoint, too. That's Jensen's viewpoint," Trump said.
But lawmakers from both parties have raised alarms about whether the actions of Huang and his company jeopardized U.S. national security, and many have questioned the Trump administration's handling of concerns about Nvidia and Megaspeed.
Huang is also set to appear publicly before the Senate Banking Committee on Thursday. Nvidia general counsel Tim Teter is scheduled to testify before the House committees on China and foreign affairs on Wednesday.
Tuesday's closed-door hearing has been its own source of controversy.
Democrats lashed out after the House Intelligence Committee was excluded from the proceedings on Monday, accusing their Republican colleagues of attempting a cover-up. They have vowed to expand the Nvidia investigations to encompass key Trump administration officials when they take control of the House and Senate in January.
"We cannot get to the bottom of this just with Mr. Huang," Rep. Gregory Meeks, D-N.Y., the ranking member of the foreign affairs committee, told CNBC on Tuesday morning before attending the hearing. "We need to hear from the administration."
Republicans, meanwhile, have said the decision to keep the intelligence committee out of Tuesday's proceedings was a matter of logistics.
The intelligence committee's Republican chairman, Rep. Rick Crawford of Arkansas, "felt that their questions would be better suited for a classified space, and so he decided they were going to do theirs in a classified setting," Mast said.
Rep. Jim Himes, D-Conn., the ranking member of the intelligence panel, was seen entering the hearing room midday Tuesday. It was unclear whether he had been invited to join the proceedings.
Himes later told reporters that he was not in the interview room, and reiterated that he disagreed with the decision to omit his committee from Huang's testimony.
He also said that a counterintelligence investigation would center on Alice Huang, with additional focus on understanding the "the behavior of the Commerce Department and the government here."
This is developing news. Please refresh for updates.
— CNBC's Garrett Downs contributed to this report.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/01/nvidia-jensen-huang-congress-china-testimony.html",
    publishedAt: "2026-12-01T19:51:17+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "ford-to-end-car-production-in-germany-af-fcfe8131",
    title: "Ford to end car production in Germany after more than 100 years",
    titleJa: "Ford to end car production in Germany after more than 100 years",
    summaryJa: "The carmaker plans to stop making cars at its factory in Cologne, because it cannot see a way to make the site profitable.",
    bodyOriginal: `Ford to end car production in Germany after more than 100 years
- Published
Ford has announced plans to stop building cars at its flagship factory in Cologne, Germany, because it cannot see a way to make the site profitable.
The plant first opened its doors in the 1930s. It has produced a range of classic models, including the Capri, the Granada and the Fiesta, and now makes electric vehicles.
But the US giant has now decided it costs too much to run, at a time when the European industry is coming under intense pressure from rapidly-growing Chinese brands.
Some 2,300 jobs are affected by the decision, which ends more than a century of carmaking by Ford in Germany. Production is expected to stop in 2028.
The Cologne factory itself was set up on the banks of the Rhine before the Second World War. Henry Ford, the company's founder, laid the first foundation stone in 1930.
It went on to become a centrepiece of the US giant's European operations, a role it held for decades.
The cancellation of the once hugely popular Ford Fiesta in 2023 prompted a major change at the plant. Ford spent £1.5bn turning it into a state-of-the-art facility for building electric cars.
At the time, Ford had high ambitions for the factory, which was capable of producing up to 250,000 EVs a year. But an "extensive study", triggered by persistent losses at the company's European business, has concluded that it cannot be made profitable.
In a statement, Ford said: "High labour, energy and material costs, along with the cost of meeting regulatory requirements, make Germany a highly expensive place to build vehicles.
"European automakers also face growing competition from Chinese manufacturers that operate at significantly lower cost and receive government support."
The plant will stop making cars in June 2028, although it will continue to produce parts beyond that date.
Chinese brands have been expanding rapidly onto the European market, with companies such as BYD and Chery rapidly gaining market share over the past two years. Established manufacturers, meanwhile, have struggled.
In Germany, the pressures have been particularly acute. Volkswagen ended production at Dresden in late 2025 – its first factory closure in Germany in 88 years. Another four plants face an uncertain future.
Ford says it wants to maintain "a strong presence in engineering, parts, sales and marketing" at its Merkenich facility in Cologne, which is close to the main factory.
It is still pushing ahead with plans to make a range of new vehicles for the European market – including a small electric car that is widely tipped to take on the Fiesta name.
Related topics
- Published18 May`,
    bodyJa: `Ford to end car production in Germany after more than 100 years
- Published
Ford has announced plans to stop building cars at its flagship factory in Cologne, Germany, because it cannot see a way to make the site profitable.
The plant first opened its doors in the 1930s. It has produced a range of classic models, including the Capri, the Granada and the Fiesta, and now makes electric vehicles.
But the US giant has now decided it costs too much to run, at a time when the European industry is coming under intense pressure from rapidly-growing Chinese brands.
Some 2,300 jobs are affected by the decision, which ends more than a century of carmaking by Ford in Germany. Production is expected to stop in 2028.
The Cologne factory itself was set up on the banks of the Rhine before the Second World War. Henry Ford, the company's founder, laid the first foundation stone in 1930.
It went on to become a centrepiece of the US giant's European operations, a role it held for decades.
The cancellation of the once hugely popular Ford Fiesta in 2023 prompted a major change at the plant. Ford spent £1.5bn turning it into a state-of-the-art facility for building electric cars.
At the time, Ford had high ambitions for the factory, which was capable of producing up to 250,000 EVs a year. But an "extensive study", triggered by persistent losses at the company's European business, has concluded that it cannot be made profitable.
In a statement, Ford said: "High labour, energy and material costs, along with the cost of meeting regulatory requirements, make Germany a highly expensive place to build vehicles.
"European automakers also face growing competition from Chinese manufacturers that operate at significantly lower cost and receive government support."
The plant will stop making cars in June 2028, although it will continue to produce parts beyond that date.
Chinese brands have been expanding rapidly onto the European market, with companies such as BYD and Chery rapidly gaining market share over the past two years. Established manufacturers, meanwhile, have struggled.
In Germany, the pressures have been particularly acute. Volkswagen ended production at Dresden in late 2025 – its first factory closure in Germany in 88 years. Another four plants face an uncertain future.
Ford says it wants to maintain "a strong presence in engineering, parts, sales and marketing" at its Merkenich facility in Cologne, which is close to the main factory.
It is still pushing ahead with plans to make a range of new vehicles for the European market – including a small electric car that is widely tipped to take on the Fiesta name.
Related topics
- Published18 May`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/crly5z4ppvjko?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-01T13:54:09+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/fa40/live/110a85f0-ed8d-11f1-97fd-45a1fb62e199.jpg",
    readTime: 7,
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

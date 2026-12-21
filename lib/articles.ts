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
  {
    id: "dunesday-helps-smash-us-box-office-reco-78f4bace",
    title: "'Dunesday' helps smash US box office record with $465m weekend",
    titleJa: "'Dunesday' helps smash US box office record with $465m weekend",
    summaryJa: "Avengers: Doomsday and Dune: Part Three joins forces to drive a massive weekend in the US and Canada cinema ticket sales, despite the Disney movie's poor reviews.",
    bodyOriginal: `'Dunesday' helps smash US box office record with $465m weekend
- Published
Avengers: Doomsday and Dune: Part Three have driven the biggest total box office weekend in North American history - a monster $465m (£364m) in ticket sales across all movies.
Combined, the pair brought in $443m of the overall sales in the US and Canadian market this weekend.
Disney's Doomsday follows on from the highest-grossing movie of all time, Avengers: Endgame, while Dune concludes a sweeping science-fiction trilogy from director Denis Villeneuve. Audiences could see both films from this week - an event dubbed Dunesday by fans.
The duel was compared to 2023's "Barbenheimer" battle - a clash between the comedy Barbie and historical drama "Oppenheimer", which pulled in almost $225m in the US on their opening weekend.
Doomsday alone beat the record for a single film opening, passing Spider-Man: Brand New Day which set it in July.
Globally, ticket sales soared even higher, with Doomsday ($975m) and Dune ($181m) shifting a total of almost $1.2bn, Reuters reported.
Previously, only two weekends in history had topped $400m in film ticket sales in the US and Canada, according to box office data firm Rentrak - the opening weekend of Avengers: Endgame in 2019 ($402m) and the-then record $437.4m weekend of Brand New Day.
For comparison, the biggest entertainment launch in history was GTA VI in November, with the video game hitting $3.8bn in its first full-day of release.
Despite the bumper sales, reviews for Doomsday have not been as impressive, with it getting some of the worst in the 39-film history of Marvel Studios.
The film assembles dozens of superheroes from the previous 38 Marvel Cinematic Universe (MCU) movies, including the X-Men, Fantastic Four and Avengers.
The star-studded cast includes Sir Ian McKellen, Robert Downey Jr, Chris Evans, Florence Pugh, Chris Hemsworth, Pedro Pascal and Channing Tatum, as well as a posthumous appearance from Sir Patrick Stewart.
Critics have savaged the film for cramming in masses of characters and plot lines at the expense of quality cinema.
"Ridiculous plot lurches and borderline gibberish storylines, external," according to the Guardian's, film critic Peter Bradshaw.
"Thirty-six superheroes in search of a decent plot," said the Times's chief film critic Kevin Maher, who matched the two out of five stars, external offered by Bradshaw.
Clarisse Loughrey from the Independent, declared that Doomsday "is the worst film in Marvel history, external".
Adapted from Frank Herbert's 1969 novel, Dune Messiah, Villeneuve's final Dune movie goes back to the sandworm-infested desert planet of Arrakis, 17 years on from the seismic events of the last instalment. Reviews for the Warner Bros. picture are generally mixed, but it has a 77% score on Rotten Tomatoes, external.
Cinema attendance has dropped off since the Covid-19 pandemic, which also helped speed up a shift to home-streaming options like Netflix and Amazon Prime.
But the big screen has staged a bit of a comeback this year, with the North American box office takings on track to pass $10bn for the first time since 2019.
That was helped by blockbuster hits including Toy Story 5, Michael, and The Super Mario Galaxy Movie - which all made more than $1bn each.
July releases Brand New Day and The Odyssey - British director Christopher Nolan's take on the epic Greek poem - also topped the $1bn mark.
Indie horror flicks Obsession and Backrooms emerged as surprise successes, bringing in more than $390m each despite their modest budgets.
Related topics
- Published1 day ago
- Published10 December
- Published9 December`,
    bodyJa: `'Dunesday' helps smash US box office record with $465m weekend
- Published
Avengers: Doomsday and Dune: Part Three have driven the biggest total box office weekend in North American history - a monster $465m (£364m) in ticket sales across all movies.
Combined, the pair brought in $443m of the overall sales in the US and Canadian market this weekend.
Disney's Doomsday follows on from the highest-grossing movie of all time, Avengers: Endgame, while Dune concludes a sweeping science-fiction trilogy from director Denis Villeneuve. Audiences could see both films from this week - an event dubbed Dunesday by fans.
The duel was compared to 2023's "Barbenheimer" battle - a clash between the comedy Barbie and historical drama "Oppenheimer", which pulled in almost $225m in the US on their opening weekend.
Doomsday alone beat the record for a single film opening, passing Spider-Man: Brand New Day which set it in July.
Globally, ticket sales soared even higher, with Doomsday ($975m) and Dune ($181m) shifting a total of almost $1.2bn, Reuters reported.
Previously, only two weekends in history had topped $400m in film ticket sales in the US and Canada, according to box office data firm Rentrak - the opening weekend of Avengers: Endgame in 2019 ($402m) and the-then record $437.4m weekend of Brand New Day.
For comparison, the biggest entertainment launch in history was GTA VI in November, with the video game hitting $3.8bn in its first full-day of release.
Despite the bumper sales, reviews for Doomsday have not been as impressive, with it getting some of the worst in the 39-film history of Marvel Studios.
The film assembles dozens of superheroes from the previous 38 Marvel Cinematic Universe (MCU) movies, including the X-Men, Fantastic Four and Avengers.
The star-studded cast includes Sir Ian McKellen, Robert Downey Jr, Chris Evans, Florence Pugh, Chris Hemsworth, Pedro Pascal and Channing Tatum, as well as a posthumous appearance from Sir Patrick Stewart.
Critics have savaged the film for cramming in masses of characters and plot lines at the expense of quality cinema.
"Ridiculous plot lurches and borderline gibberish storylines, external," according to the Guardian's, film critic Peter Bradshaw.
"Thirty-six superheroes in search of a decent plot," said the Times's chief film critic Kevin Maher, who matched the two out of five stars, external offered by Bradshaw.
Clarisse Loughrey from the Independent, declared that Doomsday "is the worst film in Marvel history, external".
Adapted from Frank Herbert's 1969 novel, Dune Messiah, Villeneuve's final Dune movie goes back to the sandworm-infested desert planet of Arrakis, 17 years on from the seismic events of the last instalment. Reviews for the Warner Bros. picture are generally mixed, but it has a 77% score on Rotten Tomatoes, external.
Cinema attendance has dropped off since the Covid-19 pandemic, which also helped speed up a shift to home-streaming options like Netflix and Amazon Prime.
But the big screen has staged a bit of a comeback this year, with the North American box office takings on track to pass $10bn for the first time since 2019.
That was helped by blockbuster hits including Toy Story 5, Michael, and The Super Mario Galaxy Movie - which all made more than $1bn each.
July releases Brand New Day and The Odyssey - British director Christopher Nolan's take on the epic Greek poem - also topped the $1bn mark.
Indie horror flicks Obsession and Backrooms emerged as surprise successes, bringing in more than $390m each despite their modest budgets.
Related topics
- Published1 day ago
- Published10 December
- Published9 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cr3eejvq1z2jo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T20:05:13+00:00",
    category: "テクノロジー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/d9bf/live/a3c98520-fcb1-11f1-be28-a1b0fc90eb15.jpg",
    readTime: 9,
  },
  {
    id: "anthropic-to-block-claude-from-being-use-23a74462",
    title: "Anthropic to block Claude from being used to pretrain new AI models",
    titleJa: "Anthropic to block Claude from being used to pretrain new AI models",
    summaryJa: "Anthropic has also been closely associated with the AI safety movement since its founding.",
    bodyOriginal: `Anthropic's Claude will not help AI researchers pretrain new AI models, a move the company said would help prevent unsafe or uncontrollable advances in AI.
The company's next Opus model will block work on "LLM pretraining data, tokenizers, model architectures, optimizers, and scaling, at all model sizes," Anthropic co-founder Sam McCandlish wrote in a blog post published late Friday.
Pretraining is the process of creating a new general-purpose AI model by processing large amounts of data. Anthropic's announcement suggests its flagship model will no longer help AI researchers with the math or algorithms needed to build new foundation models.
"I don't want Claude to help build dangerous models without safeguards, or to feed an intelligence explosion that humans can't control," McCandlish wrote in the blog post.
Anthropic went public in a record IPO in November, and after a rocky start, confidence in the stock rebounded. On Friday, after a 12% surge, the company's market capitalization closed above $2 trillion for the first time.
Anthropic has also been closely associated with the AI safety movement since its founding. Leaders at the lab believe the rapid advancement of AI capabilities could introduce catastrophic safety risks and create systems humans cannot control.
Last month, CEO Dario Amodei said on the company's first trading day that the company was built with an "obsession" with safety from the start.
"We've always been honest that this technology has very real risks," Amodei said. "These range from misuse of technology by individuals or by nation states to economic disruption to losing control of AI systems."
Anthropic said it would not block all AI research. Work on financial models, recommendation systems, or fraud prevention tools will still be allowed. But Anthropic said it would try to prevent attempts to use Claude to improve AI models and would limit the capabilities of future model releases on "pretraining methods, AI architectures, and kernels."
Anthropic said Claude can find algorithmic improvements it calls "compute multipliers" that let more AI output be generated with fewer AI chips and computers.
Anthropic argued it's relatively easy to control the spread of AI chips to prevent uncontrollable AI, but harder to control the proliferation of algorithmic improvements, or compute multipliers.
It also warned that compute multipliers would help Chinese companies catch up to the best American models. Anthropic has previously curtailed "distillation," in which AI labs, many in China, use answers from Claude to build new AI models.
Anthropic argued that enough compute multipliers would allow dangerous models that could build bioweapons or commit cyberattacks to spread. It warned that compute multipliers could lead to AI models that could build themselves without human intervention.
"Discovering them has required extensive work by skilled researchers, but models are becoming better at finding them, which could let many more developers build powerful models with less compute," McCandlish wrote in Anthropic's blog post.
Anthropic said it would continue to use its own frontier models to build more advanced artificial intelligence.
Some AI industry figures immediately criticized Anthropic's announcement, saying it would slow legitimate AI research and concentrate power in the industry.
"In the past, the blast radius of these 'safeguards' has been way too large, creating issues even for AI or other work that is not directly competitive with Anthropic," SpaceX CEO Elon Musk wrote on X in reply to Anthropic's post.
Hugging Face CEO Clement Delangue replied to McCandlish, saying that the move would hurt legitimate AI research. AI chip giant Nvidia is in the process of acquiring Hugging Face.
"Sorry to be blunt Sam but I believe it's a very bad decision that makes the world much more unsafe by accelerating concentration of extreme power and capabilities into fewer hands," Delangue posted on X.
An Nvidia X account posted a video of CEO Jensen Huang on Saturday night with the caption: "Trying to restrict research confuses us."
"If everything is proprietary, it's hard to do research and it's hard to innovate on top of," Huang said in the clip from a March interview with podcaster Lex Fridman.
Anthropic said it expected pushback in its blog post.
"We expect this approach to be unpopular, and we know it's already frustrated some of our customers," McCandlish wrote.`,
    bodyJa: `Anthropic's Claude will not help AI researchers pretrain new AI models, a move the company said would help prevent unsafe or uncontrollable advances in AI.
The company's next Opus model will block work on "LLM pretraining data, tokenizers, model architectures, optimizers, and scaling, at all model sizes," Anthropic co-founder Sam McCandlish wrote in a blog post published late Friday.
Pretraining is the process of creating a new general-purpose AI model by processing large amounts of data. Anthropic's announcement suggests its flagship model will no longer help AI researchers with the math or algorithms needed to build new foundation models.
"I don't want Claude to help build dangerous models without safeguards, or to feed an intelligence explosion that humans can't control," McCandlish wrote in the blog post.
Anthropic went public in a record IPO in November, and after a rocky start, confidence in the stock rebounded. On Friday, after a 12% surge, the company's market capitalization closed above $2 trillion for the first time.
Anthropic has also been closely associated with the AI safety movement since its founding. Leaders at the lab believe the rapid advancement of AI capabilities could introduce catastrophic safety risks and create systems humans cannot control.
Last month, CEO Dario Amodei said on the company's first trading day that the company was built with an "obsession" with safety from the start.
"We've always been honest that this technology has very real risks," Amodei said. "These range from misuse of technology by individuals or by nation states to economic disruption to losing control of AI systems."
Anthropic said it would not block all AI research. Work on financial models, recommendation systems, or fraud prevention tools will still be allowed. But Anthropic said it would try to prevent attempts to use Claude to improve AI models and would limit the capabilities of future model releases on "pretraining methods, AI architectures, and kernels."
Anthropic said Claude can find algorithmic improvements it calls "compute multipliers" that let more AI output be generated with fewer AI chips and computers.
Anthropic argued it's relatively easy to control the spread of AI chips to prevent uncontrollable AI, but harder to control the proliferation of algorithmic improvements, or compute multipliers.
It also warned that compute multipliers would help Chinese companies catch up to the best American models. Anthropic has previously curtailed "distillation," in which AI labs, many in China, use answers from Claude to build new AI models.
Anthropic argued that enough compute multipliers would allow dangerous models that could build bioweapons or commit cyberattacks to spread. It warned that compute multipliers could lead to AI models that could build themselves without human intervention.
"Discovering them has required extensive work by skilled researchers, but models are becoming better at finding them, which could let many more developers build powerful models with less compute," McCandlish wrote in Anthropic's blog post.
Anthropic said it would continue to use its own frontier models to build more advanced artificial intelligence.
Some AI industry figures immediately criticized Anthropic's announcement, saying it would slow legitimate AI research and concentrate power in the industry.
"In the past, the blast radius of these 'safeguards' has been way too large, creating issues even for AI or other work that is not directly competitive with Anthropic," SpaceX CEO Elon Musk wrote on X in reply to Anthropic's post.
Hugging Face CEO Clement Delangue replied to McCandlish, saying that the move would hurt legitimate AI research. AI chip giant Nvidia is in the process of acquiring Hugging Face.
"Sorry to be blunt Sam but I believe it's a very bad decision that makes the world much more unsafe by accelerating concentration of extreme power and capabilities into fewer hands," Delangue posted on X.
An Nvidia X account posted a video of CEO Jensen Huang on Saturday night with the caption: "Trying to restrict research confuses us."
"If everything is proprietary, it's hard to do research and it's hard to innovate on top of," Huang said in the clip from a March interview with podcaster Lex Fridman.
Anthropic said it expected pushback in its blog post.
"We expect this approach to be unpopular, and we know it's already frustrated some of our customers," McCandlish wrote.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/anthropic-ai-claude.html",
    publishedAt: "2026-12-20T19:30:58+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 10,
  },
  {
    id: "dunesday-shattered-domestic-box-office-0b1da03a",
    title: "'Dunesday' shattered domestic box office records but didn't live up to analysts' lofty expectations",
    titleJa: "'Dunesday' shattered domestic box office records but didn't live up to analysts' lofty expectations",
    summaryJa: "Disney and Marvel's \"Avengers: Doomsday\" and Warner Bros.' \"Dune: Part Three\" boosted the weekend box office to an estimated record of $460.2 million.",
    bodyOriginal: `Moviegoers flocked to cinemas for the box office showdown known as "Dunesday," fueling a record-breaking domestic weekend.
The one-two punch of Disney and Marvel's "Avengers: Doomsday" and Warner Bros. and Legendary's "Dune: Part Three," alongside a handful of holdover releases, collected $460.2 million between Friday and Sunday, the highest domestic weekend in cinematic history, according to Rentrak data.
The previous record came in July when the launch of Sony's "Spider-Man: Brand New Day" buoyed the full weekend to $437.4 million.
"The enormity of this box office achievement cannot be overstated," Paul Dergarabedian, head of marketplace trends at Rentrak, told CNBC. Only three weekends have ever generated more than $400 million domestically, he said.
However, despite record-shattering ticket sales, both films failed to meet analysts' expectations.
"Doomsday" snared an estimated $365 million, a new record for the highest-grossing domestic film of all time. Box office analysts, however, had forecast ticket sales in excess of $375 million, with some even calling for a $400 million haul.
The domestic opening for "Doomsday" is just $8 million more than the $357 million that "Avengers: Endgame" — the benchmark for previous Marvel Cinematic Universe success — collected at its debut in 2019, according to Rentrak data.
Meanwhile, "Dune: Part Three" generated around $78 million at the box office, shy of the $80 million to $90 million Wall Street had predicted and about $4 million less than its predecessor, "Dune: Part Two," generated in 2024.
Altogether, box office experts were looking for a weekend haul of around $485 million.
"Expectations were quite lofty, to say the least," Dergarabedian said, noting that some estimates put the weekend at $500 million for the first time ever.
Pre-sale figures, which led to record-breaking Thursday pre-shows for "Doomsday," and a franchise high for Dune, had analysts "on a bit of a sugar high," Dergarabedian said.
Then the reviews came in.
While critic reviews typically have a low correlation with box office success, they can still have an impact. Many moviegoers pre-purchased tickets for the weekend to see the film first and avoid spoilers, but others may have been deterred by franchise-low Rotten Tomatoes scores for both films. "Doomsday" currently stands at 41%, a "rotten" score, while the third Dune has a 77% rating, which is lower than the 83% "Dune" achieved in 2021 and the 92% "Dune: Part Two" generated in 2024.
For "Doomsday," in particular, the coming weeks will be the true test of box office success.
Major tentpole features traditionally see a 50% to 70% drop in ticket sales after their opening weekend. However, if audience sentiment and word of mouth are poor, that decline could be much sharper and, ultimately, lead to fewer people venturing out to see the movie.
In addition, Sony's "Jumanji: Open World" debuts on Christmas Day and will vie for moviegoers' attention.
"The question for 'Doomsday' remains: How will it hold up in its second and third weeks in the face of increasingly intense competition?" Dergarabedian asked. "The final week of any given box office year is often one of the most competitive and highest-grossing moviegoing corridors of the entire year and that will put a pressure test on the latest Marvel epic."`,
    bodyJa: `Moviegoers flocked to cinemas for the box office showdown known as "Dunesday," fueling a record-breaking domestic weekend.
The one-two punch of Disney and Marvel's "Avengers: Doomsday" and Warner Bros. and Legendary's "Dune: Part Three," alongside a handful of holdover releases, collected $460.2 million between Friday and Sunday, the highest domestic weekend in cinematic history, according to Rentrak data.
The previous record came in July when the launch of Sony's "Spider-Man: Brand New Day" buoyed the full weekend to $437.4 million.
"The enormity of this box office achievement cannot be overstated," Paul Dergarabedian, head of marketplace trends at Rentrak, told CNBC. Only three weekends have ever generated more than $400 million domestically, he said.
However, despite record-shattering ticket sales, both films failed to meet analysts' expectations.
"Doomsday" snared an estimated $365 million, a new record for the highest-grossing domestic film of all time. Box office analysts, however, had forecast ticket sales in excess of $375 million, with some even calling for a $400 million haul.
The domestic opening for "Doomsday" is just $8 million more than the $357 million that "Avengers: Endgame" — the benchmark for previous Marvel Cinematic Universe success — collected at its debut in 2019, according to Rentrak data.
Meanwhile, "Dune: Part Three" generated around $78 million at the box office, shy of the $80 million to $90 million Wall Street had predicted and about $4 million less than its predecessor, "Dune: Part Two," generated in 2024.
Altogether, box office experts were looking for a weekend haul of around $485 million.
"Expectations were quite lofty, to say the least," Dergarabedian said, noting that some estimates put the weekend at $500 million for the first time ever.
Pre-sale figures, which led to record-breaking Thursday pre-shows for "Doomsday," and a franchise high for Dune, had analysts "on a bit of a sugar high," Dergarabedian said.
Then the reviews came in.
While critic reviews typically have a low correlation with box office success, they can still have an impact. Many moviegoers pre-purchased tickets for the weekend to see the film first and avoid spoilers, but others may have been deterred by franchise-low Rotten Tomatoes scores for both films. "Doomsday" currently stands at 41%, a "rotten" score, while the third Dune has a 77% rating, which is lower than the 83% "Dune" achieved in 2021 and the 92% "Dune: Part Two" generated in 2024.
For "Doomsday," in particular, the coming weeks will be the true test of box office success.
Major tentpole features traditionally see a 50% to 70% drop in ticket sales after their opening weekend. However, if audience sentiment and word of mouth are poor, that decline could be much sharper and, ultimately, lead to fewer people venturing out to see the movie.
In addition, Sony's "Jumanji: Open World" debuts on Christmas Day and will vie for moviegoers' attention.
"The question for 'Doomsday' remains: How will it hold up in its second and third weeks in the face of increasingly intense competition?" Dergarabedian asked. "The final week of any given box office year is often one of the most competitive and highest-grossing moviegoing corridors of the entire year and that will put a pressure test on the latest Marvel epic."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/dunesday-shatters-box-office-records-best-weekend-ever.html",
    publishedAt: "2026-12-20T18:18:29+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 8,
  },
  {
    id: "iran-backed-houthis-strike-jeddah-gas-co-0198a196",
    title: "Iran-backed Houthis strike Jeddah gas company, Saudi-led coalition says",
    titleJa: "Iran-backed Houthis strike Jeddah gas company, Saudi-led coalition says",
    summaryJa: "The coalition said the drone struck liquefied petroleum gas company Khazeen in the western Saudi Arabian port city of Jeddah.",
    bodyOriginal: `Iran-backed Houthis struck a gas company in the Saudi Arabian city of Jeddah with a drone, Saudi-led forces said Sunday, as concerns about energy supply disruptions in the Middle East persist.
The Saudi-led Coalition to Support Legitimacy in Yemen, where the Houthis are based, said in a post on X that the drone "attacked" the Khazeen gas company in the western Saudi port city.
Representatives of Khazeen, which specializes in storing and filling liquefied petroleum gas, did not immediately respond to CNBC's request for comment.
The Houthis have repeatedly targeted Saudi energy facilities over the last six months as the U.S.-led war on Iran, which began on Feb. 28, spread. Saudi-led forces have, in turn, been maintaining the pressure on Houthi targets.
On Saturday, the coalition said it "dealt with three vessels that were smuggling and transporting vital resources" to the port of Ras Isa on Yemen's western coast, which is under Houthi control.
"The three vessels entered Yemeni territorial waters without entry permits, in violation of the U.N. Verification and Inspection Mechanism," the coalition said.
In response, the Houthis said Jeddah would be targeted.
"The Armed Forces announce that the port of Jeddah, along with all other Saudi ports along the Red Sea coast, will be targets for our forces in retaliation for the Saudi-led enemy's targeting of the port of Ras Issa," Houthi military spokesperson Yahya Saree said in a Telegram post.
Energy markets on edge
Over the last week, attacks by Iran on shipping in the Persian Gulf have kept investors in energy markets on edge. Oil prices notched weekly gains of more than 5% on Friday.
Iran hit at least eight oil tankers in incidents across the Middle East over a 24-hour period, Reuters reported Thursday, citing maritime security sources, reflecting the largest number of strikes in a single day since the war began.
Some of Thursday's attacks included strikes on two oil tankers loading fuel near Iraq's port of Basra, while two other vessels were damaged off the coast of the United Arab Emirates in the Gulf of Oman.
The U.K.'s Maritime Trade Operations Centre reported two separate incidents of tankers being struck by unknown projectiles within the Strait of Hormuz, an energy choke point that typically handled around 20% of the world's global oil and liquefied natural gas supplies before the war.
Read more
Iran's Islamic Revolutionary Guards Navy on Wednesday declared a "new phase" of management of the strategically vital Strait of Hormuz as Tehran seeks to resist economic and military pressure from the Trump administration.
U.S. forces began a blockade of Iranian ports in April, drastically reducing its ability to generate revenues from energy exports.
Meanwhile, Iran's parliament approved the appointment of Hamid Bovard as the country's new oil minister.
"Despite sanctions and numerous ups and downs, this sector remains the driving force of the country's economic growth," Iran's Islamic Republic News Agency quoted Bovard as telling parliament. He was also quoted as saying that more than 80% of the country's damaged refinery capacity would be back on track within 48 hours.`,
    bodyJa: `Iran-backed Houthis struck a gas company in the Saudi Arabian city of Jeddah with a drone, Saudi-led forces said Sunday, as concerns about energy supply disruptions in the Middle East persist.
The Saudi-led Coalition to Support Legitimacy in Yemen, where the Houthis are based, said in a post on X that the drone "attacked" the Khazeen gas company in the western Saudi port city.
Representatives of Khazeen, which specializes in storing and filling liquefied petroleum gas, did not immediately respond to CNBC's request for comment.
The Houthis have repeatedly targeted Saudi energy facilities over the last six months as the U.S.-led war on Iran, which began on Feb. 28, spread. Saudi-led forces have, in turn, been maintaining the pressure on Houthi targets.
On Saturday, the coalition said it "dealt with three vessels that were smuggling and transporting vital resources" to the port of Ras Isa on Yemen's western coast, which is under Houthi control.
"The three vessels entered Yemeni territorial waters without entry permits, in violation of the U.N. Verification and Inspection Mechanism," the coalition said.
In response, the Houthis said Jeddah would be targeted.
"The Armed Forces announce that the port of Jeddah, along with all other Saudi ports along the Red Sea coast, will be targets for our forces in retaliation for the Saudi-led enemy's targeting of the port of Ras Issa," Houthi military spokesperson Yahya Saree said in a Telegram post.
Energy markets on edge
Over the last week, attacks by Iran on shipping in the Persian Gulf have kept investors in energy markets on edge. Oil prices notched weekly gains of more than 5% on Friday.
Iran hit at least eight oil tankers in incidents across the Middle East over a 24-hour period, Reuters reported Thursday, citing maritime security sources, reflecting the largest number of strikes in a single day since the war began.
Some of Thursday's attacks included strikes on two oil tankers loading fuel near Iraq's port of Basra, while two other vessels were damaged off the coast of the United Arab Emirates in the Gulf of Oman.
The U.K.'s Maritime Trade Operations Centre reported two separate incidents of tankers being struck by unknown projectiles within the Strait of Hormuz, an energy choke point that typically handled around 20% of the world's global oil and liquefied natural gas supplies before the war.
Read more
Iran's Islamic Revolutionary Guards Navy on Wednesday declared a "new phase" of management of the strategically vital Strait of Hormuz as Tehran seeks to resist economic and military pressure from the Trump administration.
U.S. forces began a blockade of Iranian ports in April, drastically reducing its ability to generate revenues from energy exports.
Meanwhile, Iran's parliament approved the appointment of Hamid Bovard as the country's new oil minister.
"Despite sanctions and numerous ups and downs, this sector remains the driving force of the country's economic growth," Iran's Islamic Republic News Agency quoted Bovard as telling parliament. He was also quoted as saying that more than 80% of the country's damaged refinery capacity would be back on track within 48 hours.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/houthis-strike-saudi-gas-company.html",
    publishedAt: "2026-12-20T13:26:34+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 8,
  },
  {
    id: "running-shoes-are-booming-wall-street-is-324d97f8",
    title: "Running shoes are booming. Wall Street isn't sold",
    titleJa: "Running shoes are booming. Wall Street isn't sold",
    summaryJa: "Running has been a bright spot in the footwear industry, but the stocks of some companies seeing growth in the category have lagged this year.",
    bodyOriginal: `A $200 pair of running shoes is no longer just for a jog — it's become common for running errands, too.
Sales of sneakers have boomed in recent years, defying higher prices, as consumers break them out for more occasions. Though the category made up just 11% of all sales, running accounted for about 60% of growth for the U.S. footwear industry during the 12 month-period ending September 2026, according to Circana.
Dressing in a post-pandemic society has grown more casual. On top of that, run club participation has climbed in recent years, with Gen Z using it to achieve both wellness and connection.
Brands like On, Hoka and Brooks have found success with higher-priced assortments compared with legacy players like Nike and Adidas. More than half of these three brands' shoes are priced over $150 in their men's direct-to-consumer product listings, according to Bernstein Research.
But the stocks for both On and Hoka's parent company Deckers have plummeted over the past year, even though the brands have grown sales every quarter during the same period. While shoppers have proven willing to pay a premium, analysts say high competition in the space makes it harder to sustain growth.
"The low barriers to entry allow all these new entrants to come in. And so it gets hypercompetitive," said Barclays retail analyst Adrienne Yih. "The gain or loss of momentum among these brands is that fringe customer," such as people wearing expensive sneakers to work. While that trend is still going strong, Yih said it has abated slightly since the post-pandemic peak, leaving fewer customers up for grabs.
Willing to pay
The 12-month average online price of running shoes in the U.S. climbed about 21% from September 2023 to September 2026, compared to a 10% increase for footwear overall during the same period, according to Data Purl, which tracks pricing for hundreds of thousands of shoes online. The average price for all shoes skews higher, because it incorporates every listing, including luxury brands.
Transaction totals at specialty running retailers are also rising. The checkout totals at Fleet Feet increased by 9%, Road Runner Sports rose by 12% and Running Warehouse climbed by 18% when comparing 2026 transactions through late November to 2022 totals, according to Consumer Edge.
Michael Gunther, SVP of research and market intelligence at Consumer Edge, said that can reflect an increase in prices or a change in mix, meaning what shoppers are buying.
"Regardless of the cause," said Gunther. "It shows that consumers are willing to shell out for sneakers that they deem really attractive."
Data from Circana suggests a shift toward buying higher-priced models. The sales volume of adult road running shoes sold at the sub-$100 level has decreased by about 5% when comparing the 12-month period ending in September to two years prior. More expensive shoes, mainly in the $150 to $200 price range, have gained share of total units sold.
Americans' willingness to pay triple-digit prices for sneakers traces back to economic and cultural shifts after the pandemic.
"We saw inflation because there wasn't enough product out there," said Jessica Ramirez, co-founder of retail strategy firm the Consumer Collective. "And at the same time is when we started seeing running really become a thing, people spending much more time outdoors … and we started seeing a real appetite for that consumer to have a real performance product."
That trend continued in the years that followed. Running footwear sales grew globally at a rate of 9.3% annually from 2019 to 2025, up from a rate of 2.5% from 2015 to 2019, according to Bernstein Research.
And buying more premium shoes isn't just a trend among wealthy consumers.
Bernstein Research retail analyst Aneesha Sherman said that younger shoppers, namely millennials and Gen Z, are more willing to pay for a pair of sneakers than older consumers.
"This is particularly stark because you look at the purchasing power — Gen Zs make about a third of Gen Xs. So in terms of their wallet, in terms of their discretionary income, they are disproportionately higher in their willingness to spend on a pair of sneakers," said Sherman.
Foot Locker, owned by Dick's Sporting Goods, is especially popular with consumers making less than $40,000 per year. Dick's Executive Chairman Edward Stack said on an earnings call in November that more premium brands were "really working" and that the retailer plans to add more moving forward.
High expectations
Though the category is enjoying strong sales, shares of On, Deckers and sporting retail conglomerate Amer Sports are down double-digit percentages over the past year.
On said footwear sales rose by about 15%, and Hoka said sales climbed by about 7% in each of their most recently reported fiscal quarters. Amer Sports said its outdoor performance segment grew by about 27% in its latest reported quarter, driven by its Salomon brand.
But their stocks largely reflect how Wall Street expects the companies to perform in the future — and the LSEG analyst consensus estimate for fourth-quarter earnings came down in November for On, Deckers and Amer Sports.
All three companies did not respond to CNBC's request for a comment.
On the contrary, analysts have raised their average earnings expectations for Wolverine World Wide, which owns the running line Saucony, its fastest growing brand. The stock is up nearly 29% year-to-date.
In upgrading Wolverine World Wide to a buy rating in November, Argus Research analyst John Staszak cited footwear demand and full-price sales, among other factors.
A shifting landscape
Competition has flooded the athletic footwear market. Since May 2025, Nike's global market share has fallen to 35% from 40%, while companies like On, Deckers and Asics have all taken share, according to FactSet.
Nike started pushing heavily into the direct-to-consumer space in the years leading up to pandemic. It moved away from wholesale partners like Macy's and DSW. Brands like On and Hoka successfully took over that shelf space that Nike left behind.
Even so, the company is optimistic about the running category as it tries to carry out a turnaround. Nike has said it sees an opportunity to generate more than $1 billion in additional running revenue from fiscal 2028 through fiscal 2031.
"Our investment is focused on three areas: accelerating innovation, strengthening relationships with runners and running communities, and moving faster to bring relevant products to market," said Nike in a statement to CNBC.
But as the market grows more competitive, winning over new customers — and keeping existing ones — becomes critical.
"There's only so many people in the world," said Yih. "And when you are nearing the ceiling and others are actually taking one or two transactions away from you it's inevitable... that it's going to slow."
Investment bank UBS said in a September note that it is still bullish on running footwear and associated stocks. The firm believes Nike's weak performance is company-specific rather than evidence of a broader industry slowdown in the U.S.
Globally, Bernstein Research estimates the $420 billion global sportswear market for footwear will grow around 4% over the next decade, led by the running and lifestyle segments.
"I think we will continue to see sports footwear gaining share of the closet at the expense of non-sports footwear," said Bernstein's Sherman. "That seems pretty mainstream in North America. I think there's still some growth left. But when you go outside North America, in Europe, and especially in Asia, it is a nascent trend. So there's a lot of growth left there."`,
    bodyJa: `A $200 pair of running shoes is no longer just for a jog — it's become common for running errands, too.
Sales of sneakers have boomed in recent years, defying higher prices, as consumers break them out for more occasions. Though the category made up just 11% of all sales, running accounted for about 60% of growth for the U.S. footwear industry during the 12 month-period ending September 2026, according to Circana.
Dressing in a post-pandemic society has grown more casual. On top of that, run club participation has climbed in recent years, with Gen Z using it to achieve both wellness and connection.
Brands like On, Hoka and Brooks have found success with higher-priced assortments compared with legacy players like Nike and Adidas. More than half of these three brands' shoes are priced over $150 in their men's direct-to-consumer product listings, according to Bernstein Research.
But the stocks for both On and Hoka's parent company Deckers have plummeted over the past year, even though the brands have grown sales every quarter during the same period. While shoppers have proven willing to pay a premium, analysts say high competition in the space makes it harder to sustain growth.
"The low barriers to entry allow all these new entrants to come in. And so it gets hypercompetitive," said Barclays retail analyst Adrienne Yih. "The gain or loss of momentum among these brands is that fringe customer," such as people wearing expensive sneakers to work. While that trend is still going strong, Yih said it has abated slightly since the post-pandemic peak, leaving fewer customers up for grabs.
Willing to pay
The 12-month average online price of running shoes in the U.S. climbed about 21% from September 2023 to September 2026, compared to a 10% increase for footwear overall during the same period, according to Data Purl, which tracks pricing for hundreds of thousands of shoes online. The average price for all shoes skews higher, because it incorporates every listing, including luxury brands.
Transaction totals at specialty running retailers are also rising. The checkout totals at Fleet Feet increased by 9%, Road Runner Sports rose by 12% and Running Warehouse climbed by 18% when comparing 2026 transactions through late November to 2022 totals, according to Consumer Edge.
Michael Gunther, SVP of research and market intelligence at Consumer Edge, said that can reflect an increase in prices or a change in mix, meaning what shoppers are buying.
"Regardless of the cause," said Gunther. "It shows that consumers are willing to shell out for sneakers that they deem really attractive."
Data from Circana suggests a shift toward buying higher-priced models. The sales volume of adult road running shoes sold at the sub-$100 level has decreased by about 5% when comparing the 12-month period ending in September to two years prior. More expensive shoes, mainly in the $150 to $200 price range, have gained share of total units sold.
Americans' willingness to pay triple-digit prices for sneakers traces back to economic and cultural shifts after the pandemic.
"We saw inflation because there wasn't enough product out there," said Jessica Ramirez, co-founder of retail strategy firm the Consumer Collective. "And at the same time is when we started seeing running really become a thing, people spending much more time outdoors … and we started seeing a real appetite for that consumer to have a real performance product."
That trend continued in the years that followed. Running footwear sales grew globally at a rate of 9.3% annually from 2019 to 2025, up from a rate of 2.5% from 2015 to 2019, according to Bernstein Research.
And buying more premium shoes isn't just a trend among wealthy consumers.
Bernstein Research retail analyst Aneesha Sherman said that younger shoppers, namely millennials and Gen Z, are more willing to pay for a pair of sneakers than older consumers.
"This is particularly stark because you look at the purchasing power — Gen Zs make about a third of Gen Xs. So in terms of their wallet, in terms of their discretionary income, they are disproportionately higher in their willingness to spend on a pair of sneakers," said Sherman.
Foot Locker, owned by Dick's Sporting Goods, is especially popular with consumers making less than $40,000 per year. Dick's Executive Chairman Edward Stack said on an earnings call in November that more premium brands were "really working" and that the retailer plans to add more moving forward.
High expectations
Though the category is enjoying strong sales, shares of On, Deckers and sporting retail conglomerate Amer Sports are down double-digit percentages over the past year.
On said footwear sales rose by about 15%, and Hoka said sales climbed by about 7% in each of their most recently reported fiscal quarters. Amer Sports said its outdoor performance segment grew by about 27% in its latest reported quarter, driven by its Salomon brand.
But their stocks largely reflect how Wall Street expects the companies to perform in the future — and the LSEG analyst consensus estimate for fourth-quarter earnings came down in November for On, Deckers and Amer Sports.
All three companies did not respond to CNBC's request for a comment.
On the contrary, analysts have raised their average earnings expectations for Wolverine World Wide, which owns the running line Saucony, its fastest growing brand. The stock is up nearly 29% year-to-date.
In upgrading Wolverine World Wide to a buy rating in November, Argus Research analyst John Staszak cited footwear demand and full-price sales, among other factors.
A shifting landscape
Competition has flooded the athletic footwear market. Since May 2025, Nike's global market share has fallen to 35% from 40%, while companies like On, Deckers and Asics have all taken share, according to FactSet.
Nike started pushing heavily into the direct-to-consumer space in the years leading up to pandemic. It moved away from wholesale partners like Macy's and DSW. Brands like On and Hoka successfully took over that shelf space that Nike left behind.
Even so, the company is optimistic about the running category as it tries to carry out a turnaround. Nike has said it sees an opportunity to generate more than $1 billion in additional running revenue from fiscal 2028 through fiscal 2031.
"Our investment is focused on three areas: accelerating innovation, strengthening relationships with runners and running communities, and moving faster to bring relevant products to market," said Nike in a statement to CNBC.
But as the market grows more competitive, winning over new customers — and keeping existing ones — becomes critical.
"There's only so many people in the world," said Yih. "And when you are nearing the ceiling and others are actually taking one or two transactions away from you it's inevitable... that it's going to slow."
Investment bank UBS said in a September note that it is still bullish on running footwear and associated stocks. The firm believes Nike's weak performance is company-specific rather than evidence of a broader industry slowdown in the U.S.
Globally, Bernstein Research estimates the $420 billion global sportswear market for footwear will grow around 4% over the next decade, led by the running and lifestyle segments.
"I think we will continue to see sports footwear gaining share of the closet at the expense of non-sports footwear," said Bernstein's Sherman. "That seems pretty mainstream in North America. I think there's still some growth left. But when you go outside North America, in Europe, and especially in Asia, it is a nascent trend. So there's a lot of growth left there."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/running-shoe-sales-on-deckers-stock.html",
    publishedAt: "2026-12-20T13:00:01+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "dividend-investing-trounced-the-s-p-500-2057d82a",
    title: "Dividend investing trounced the S&P 500 this year. Here's your income shopping list for 2027",
    titleJa: "Dividend investing trounced the S&P 500 this year. Here's your income shopping list for 2027",
    summaryJa: "Dividend-paying stocks can offer robust returns and solid portfolio income to cushion market bumps.",
    bodyOriginal: `The fourth quarter has been stormy for the S&P 500 as the artificial intelligence trade grows more volatile, but income-paying stocks can offer portfolios some measure of protection in the new year.
Just last week, the S&P 500 came close to turning negative for 2026. But where growth-oriented corners of the market like technology have been touch-and-go this year, dividend payers have offered robust returns and the assurance of portfolio income no matter what else happens.
Consider that the S&P 500 has a total return of about 8% this year – that is, including the reinvestment of dividends – while the State Street SPDR Portfolio S&P 500 High Dividend ETF (SPYD) sports a total return of more than 13%.
Even now, traditional dividend-paying pockets of the market are on sale. The State Street SPDR S&P Bank ETF (KBE) just suffered an historic 12-day slide. The fund, which has a dividend yield of 2.6%, had a relative strength index reading of about 27 on Friday, suggesting it was oversold.
"When we look at stocks falling in value off their highs that we've seen over the past couple weeks or months, it gives dividend investors the opportunity to find stocks they've been holding out on," said Seth Hickle, co-founder and chartered market technician at Mindset Wealth Management.
"It unlocks value for those who have cash on the sidelines looking for some end-of-the-year deals," Hickle added.
Growth and income
Hickle has a few stocks he likes for the new year, pointing to earnings, free cash flow and share repurchases as key attractions.
"Share repurchases are often overlooked as a valuable way to deliver shareholder return and, coupled with a cash dividend, that's a powerful combination," he said.
Hickle likes Texas Instruments, which has soared about 73% in 2026 and offers a current dividend yield of 2%. It has a 23-year history of hiking its dividend, having raised the quarterly payment by 7% to $1.52 per share in September.
"Texas Instruments is at the crossroads of the digital economy in today's analog world," he said, noting that companies that will benefit from the next leg of the artificial intelligence trade will be "controlling servers and temperature modules." Texas Instruments is a player in the AI infrastructure world, supplying power-management chips.
Hickle also likes Lockheed Martin, highlighting its $292 billion record order backlog in the third quarter. "The defense cycle isn't measured in quarters; it's measured in decades," he said. "Having this backlog gives you the confidence to say they will raise the dividend." Shares are up 24% in 2026, and the current dividend yield is 2.4%. The company lifted its dividend for a 24th straight year in October.
Finally, energy pipeline stock Targa Resources is on Hickle's list. Last month, the company said it expects to hike its dividend by 20%. Shares are up almost 66% this year, and offer a dividend yield of 1.6%.
"America's advantage isn't what's in the ground, but the infrastructure that allows us to transport and deliver to the rest of the world," Hickle said. "I think Targa is in a unique spot where they have the cash flow to continue to raise the dividend in a meaningful way."
Be discerning
Companies that have solid free cash flow and also pay dividends could be poised to win in the new year, according to Christian Magoon, founder of Amplify ETFs, the company behind the Amplify Cash Flow Dividend Leaders ETF (COWS).
"We think the market is broadening out to the meat-and-potatoes type companies," Magoon said. Those include "companies that look good from an underlying balance sheet standpoint, having free cash flow, money left over after you settle expenses and pay taxes."
Select dividend ETFs that are gold-rated by Morningstar
Source: Morningstar, fund sites
Wolfe Research earlier this month highlighted some dividend players that met the firm's favorite themes: They are either S&P 500 Dividend Aristocrats – companies that have consistently raised dividends for at least 25 years – or Emerging Aristocrats, with at least a 15-year track record of steady dividend increases.
The recommendations also meet at least two of the following conditions: above market dividend growth over the past 12 months, are in the second quintile of dividend yield (showing their payments aren't stretched), or they have high free cash flow relative to their sector.
See this table for some of the candidates.
Wolfe's Dividend Idea Screen
Source: Wolfe Research, FactSet
Tool manufacturer Snap-on lifted its dividend more than 12%, to $2.75 a share in November, marking its 17th straight year of dividend hikes. Shares are down 1% in 2026 and the current dividend yield sits at 3.2%.
Industrial and construction wholesaler Fastenal is a Dividend Aristocrat that raised its dividend twice in 2026. The Minnesota-based supplier now pays a 26-cent per share quarterly dividend, and its shares are up roughly 30% year to date, with a current dividend yield of about 2%.`,
    bodyJa: `The fourth quarter has been stormy for the S&P 500 as the artificial intelligence trade grows more volatile, but income-paying stocks can offer portfolios some measure of protection in the new year.
Just last week, the S&P 500 came close to turning negative for 2026. But where growth-oriented corners of the market like technology have been touch-and-go this year, dividend payers have offered robust returns and the assurance of portfolio income no matter what else happens.
Consider that the S&P 500 has a total return of about 8% this year – that is, including the reinvestment of dividends – while the State Street SPDR Portfolio S&P 500 High Dividend ETF (SPYD) sports a total return of more than 13%.
Even now, traditional dividend-paying pockets of the market are on sale. The State Street SPDR S&P Bank ETF (KBE) just suffered an historic 12-day slide. The fund, which has a dividend yield of 2.6%, had a relative strength index reading of about 27 on Friday, suggesting it was oversold.
"When we look at stocks falling in value off their highs that we've seen over the past couple weeks or months, it gives dividend investors the opportunity to find stocks they've been holding out on," said Seth Hickle, co-founder and chartered market technician at Mindset Wealth Management.
"It unlocks value for those who have cash on the sidelines looking for some end-of-the-year deals," Hickle added.
Growth and income
Hickle has a few stocks he likes for the new year, pointing to earnings, free cash flow and share repurchases as key attractions.
"Share repurchases are often overlooked as a valuable way to deliver shareholder return and, coupled with a cash dividend, that's a powerful combination," he said.
Hickle likes Texas Instruments, which has soared about 73% in 2026 and offers a current dividend yield of 2%. It has a 23-year history of hiking its dividend, having raised the quarterly payment by 7% to $1.52 per share in September.
"Texas Instruments is at the crossroads of the digital economy in today's analog world," he said, noting that companies that will benefit from the next leg of the artificial intelligence trade will be "controlling servers and temperature modules." Texas Instruments is a player in the AI infrastructure world, supplying power-management chips.
Hickle also likes Lockheed Martin, highlighting its $292 billion record order backlog in the third quarter. "The defense cycle isn't measured in quarters; it's measured in decades," he said. "Having this backlog gives you the confidence to say they will raise the dividend." Shares are up 24% in 2026, and the current dividend yield is 2.4%. The company lifted its dividend for a 24th straight year in October.
Finally, energy pipeline stock Targa Resources is on Hickle's list. Last month, the company said it expects to hike its dividend by 20%. Shares are up almost 66% this year, and offer a dividend yield of 1.6%.
"America's advantage isn't what's in the ground, but the infrastructure that allows us to transport and deliver to the rest of the world," Hickle said. "I think Targa is in a unique spot where they have the cash flow to continue to raise the dividend in a meaningful way."
Be discerning
Companies that have solid free cash flow and also pay dividends could be poised to win in the new year, according to Christian Magoon, founder of Amplify ETFs, the company behind the Amplify Cash Flow Dividend Leaders ETF (COWS).
"We think the market is broadening out to the meat-and-potatoes type companies," Magoon said. Those include "companies that look good from an underlying balance sheet standpoint, having free cash flow, money left over after you settle expenses and pay taxes."
Select dividend ETFs that are gold-rated by Morningstar
Source: Morningstar, fund sites
Wolfe Research earlier this month highlighted some dividend players that met the firm's favorite themes: They are either S&P 500 Dividend Aristocrats – companies that have consistently raised dividends for at least 25 years – or Emerging Aristocrats, with at least a 15-year track record of steady dividend increases.
The recommendations also meet at least two of the following conditions: above market dividend growth over the past 12 months, are in the second quintile of dividend yield (showing their payments aren't stretched), or they have high free cash flow relative to their sector.
See this table for some of the candidates.
Wolfe's Dividend Idea Screen
Source: Wolfe Research, FactSet
Tool manufacturer Snap-on lifted its dividend more than 12%, to $2.75 a share in November, marking its 17th straight year of dividend hikes. Shares are down 1% in 2026 and the current dividend yield sits at 3.2%.
Industrial and construction wholesaler Fastenal is a Dividend Aristocrat that raised its dividend twice in 2026. The Minnesota-based supplier now pays a 26-cent per share quarterly dividend, and its shares are up roughly 30% year to date, with a current dividend yield of about 2%.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/dividend-stocks-to-watch-2027.html",
    publishedAt: "2026-12-20T12:45:45+00:00",
    category: "エネルギー",
    imageUrl: "https://images.unsplash.com/photo-1473172367879-2dca04a4dca4?w=800&q=80",
    readTime: 10,
  },
  {
    id: "new-berkshire-buys-push-its-delta-stake-d2164e0a",
    title: "New Berkshire buys push its Delta stake above 10%",
    titleJa: "New Berkshire buys push its Delta stake above 10%",
    summaryJa: "Berkshire Hathaway revealed late Friday that it has added more than 5 million shares to its Delta Air Lines holding since the end of the third quarter on September 30.",
    bodyOriginal: `Berkshire Hathaway revealed late Friday that it has added more than 5 million shares to its Delta Air Lines holding since the end of the third quarter on September 30.
With the additions, valued at roughly $421 million based on Friday's close, Berkshire's new total of 69.6 million shares is worth almost $5.7 billion.
Berkshire now owns 10.6% of Delta's outstanding shares.
Hitting 10% triggers additional regulatory requirements, including an SEC mandate to report any changes in the position within two business days.
That prompted the new Berkshire filing reporting it paid more than $308 million for 3.8 million shares on Wednesday, Thursday, and Friday, an average price of $80.83 per share.
The filing does not include another 1.3 million shares purchased earlier this quarter, before it hit the 10% trigger, but we can infer that number by subtracting the new total from the almost 64.5 million shares in its third quarter portfolio snapshot.
The stake grew by 12% from the end of June to the end of September.
Delta's return to the portfolio earlier this year after Warren Buffett sold all of Berkshire's airline stocks in 2020 has been something of a surprise given his bumpy ride with the industry over the years.`,
    bodyJa: `Berkshire Hathaway revealed late Friday that it has added more than 5 million shares to its Delta Air Lines holding since the end of the third quarter on September 30.
With the additions, valued at roughly $421 million based on Friday's close, Berkshire's new total of 69.6 million shares is worth almost $5.7 billion.
Berkshire now owns 10.6% of Delta's outstanding shares.
Hitting 10% triggers additional regulatory requirements, including an SEC mandate to report any changes in the position within two business days.
That prompted the new Berkshire filing reporting it paid more than $308 million for 3.8 million shares on Wednesday, Thursday, and Friday, an average price of $80.83 per share.
The filing does not include another 1.3 million shares purchased earlier this quarter, before it hit the 10% trigger, but we can infer that number by subtracting the new total from the almost 64.5 million shares in its third quarter portfolio snapshot.
The stake grew by 12% from the end of June to the end of September.
Delta's return to the portfolio earlier this year after Warren Buffett sold all of Berkshire's airline stocks in 2020 has been something of a surprise given his bumpy ride with the industry over the years.`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/20/new-berkshire-buys-push-its-delta-stake-above-10percent.html",
    publishedAt: "2026-12-20T12:30:21+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    readTime: 3,
  },
  {
    id: "jordan-executes-three-men-over-deadly-ch-f24ae23b",
    title: "Jordan executes three men over deadly church shooting",
    titleJa: "Jordan executes three men over deadly church shooting",
    summaryJa: "They were executed alongside six others in what is the country's biggest mass execution in nearly a decade.",
    bodyOriginal: `Jordan executes three men over deadly church shooting
- Published
Authorities in Jordan have executed three men for carrying out a deadly mass shooting on a church.
The attack on 23 October killed 10 people and injured dozens who had been attending a Christian funeral at a Greek Orthodox church in Karak governorate.
The three perpetrators - two Jordanian brothers and their brother-in-law - fled the scene but were arrested three days later. They were convicted and sentenced to death by hanging last month.
They were executed at dawn on Sunday alongside six others who had also been convicted of "terrorist offences" in separate cases, Jordanian government spokesman Mohammad al-Momani said, making it the country's largest mass execution in nearly a decade.
The three family members, named by Al-Momani on his X account, were convicted of committing "terrorist acts", possessing weapons, "promoting the ideas of a terrorist organisation" and "conspiracy to commit terrorist acts".
CCTV footage from the day of the attack showed three men holding guns approaching and firing on St George's church in the village of Hmoud.
A second video showed dead and wounded people lying on the ground amid chaotic scenes at the church.
One man who was at the church told BBC Arabic that the attack lasted around 15 minutes.
The three men fled the scene of the shooting and were later located inside an abandoned house in Karak governorate, south of the capital, Amman.
They refused to surrender and opened fire on security forces, who returned fire and wounded all three of them, the Public Security Directorate said at the time. No security personnel were hurt in the shootout.
Karak is home to a sizeable Christian community in the Muslim-majority kingdom.
It is still unclear why the attackers chose to target that specific church.
Shortly after the attack, Jordan's King Abdullah II wrote on X: "The terrorist attack against Karak will be met with the harshest retaliation.
"Those who delude themselves into thinking that they can divide Jordanians with their bullets have no chance in the face of our unity."
The week after the shooting, Jordan struck what its military said were "terrorist organisations" in Syria in retaliation to the church attack.
Syrian health officials told state media that five people, including women, children and an elderly man, were killed in the strike on a village in the southern Daraa province. Jordan said its fighter jets had killed and wounded "several terrorists" without giving further details.
Jordan said it had co-ordinated with the Syrian government, but Syria said it had not been notified in advance.
Jordan's government spokesman said the executions on Sunday for nine individuals were for five separate cases. It is the biggest mass execution since March 2017 when 15 people were put to death.
A man convicted for his involvement in a 2016 car bomb attack near Jordan's border with Syria was also among those executed.
The attack near a makeshift refugee camp in Rukban killed seven members of the Jordanian Armed Forces.
Al-Momani said several family members of victims who had been killed by the convicted attended the executions at the permission of the Jordanian government.
Executions in Jordan are carried out by hanging. The kingdom previously observed an unofficial ban on executions from 2006 to 2014, and another pause from 2017 until June this year.
The European Union has condemned the hangings, describing them as "deeply regrettable" as it called for Jordan to reinstate its moratorium on executions as a first step towards abolishing the death penalty altogether.
"Those responsible for terrorism must face justice. But even the most heinous crimes cannot justify the death penalty," EU foreign policy chief Kaja Kallas, European Commissioner for Equality Hadja Lahbib and European Commissioner for the Mediterranean Dubravka Šuica said in a joint statement.
Related topics
- Published15 November
- Published27 October`,
    bodyJa: `Jordan executes three men over deadly church shooting
- Published
Authorities in Jordan have executed three men for carrying out a deadly mass shooting on a church.
The attack on 23 October killed 10 people and injured dozens who had been attending a Christian funeral at a Greek Orthodox church in Karak governorate.
The three perpetrators - two Jordanian brothers and their brother-in-law - fled the scene but were arrested three days later. They were convicted and sentenced to death by hanging last month.
They were executed at dawn on Sunday alongside six others who had also been convicted of "terrorist offences" in separate cases, Jordanian government spokesman Mohammad al-Momani said, making it the country's largest mass execution in nearly a decade.
The three family members, named by Al-Momani on his X account, were convicted of committing "terrorist acts", possessing weapons, "promoting the ideas of a terrorist organisation" and "conspiracy to commit terrorist acts".
CCTV footage from the day of the attack showed three men holding guns approaching and firing on St George's church in the village of Hmoud.
A second video showed dead and wounded people lying on the ground amid chaotic scenes at the church.
One man who was at the church told BBC Arabic that the attack lasted around 15 minutes.
The three men fled the scene of the shooting and were later located inside an abandoned house in Karak governorate, south of the capital, Amman.
They refused to surrender and opened fire on security forces, who returned fire and wounded all three of them, the Public Security Directorate said at the time. No security personnel were hurt in the shootout.
Karak is home to a sizeable Christian community in the Muslim-majority kingdom.
It is still unclear why the attackers chose to target that specific church.
Shortly after the attack, Jordan's King Abdullah II wrote on X: "The terrorist attack against Karak will be met with the harshest retaliation.
"Those who delude themselves into thinking that they can divide Jordanians with their bullets have no chance in the face of our unity."
The week after the shooting, Jordan struck what its military said were "terrorist organisations" in Syria in retaliation to the church attack.
Syrian health officials told state media that five people, including women, children and an elderly man, were killed in the strike on a village in the southern Daraa province. Jordan said its fighter jets had killed and wounded "several terrorists" without giving further details.
Jordan said it had co-ordinated with the Syrian government, but Syria said it had not been notified in advance.
Jordan's government spokesman said the executions on Sunday for nine individuals were for five separate cases. It is the biggest mass execution since March 2017 when 15 people were put to death.
A man convicted for his involvement in a 2016 car bomb attack near Jordan's border with Syria was also among those executed.
The attack near a makeshift refugee camp in Rukban killed seven members of the Jordanian Armed Forces.
Al-Momani said several family members of victims who had been killed by the convicted attended the executions at the permission of the Jordanian government.
Executions in Jordan are carried out by hanging. The kingdom previously observed an unofficial ban on executions from 2006 to 2014, and another pause from 2017 until June this year.
The European Union has condemned the hangings, describing them as "deeply regrettable" as it called for Jordan to reinstate its moratorium on executions as a first step towards abolishing the death penalty altogether.
"Those responsible for terrorism must face justice. But even the most heinous crimes cannot justify the death penalty," EU foreign policy chief Kaja Kallas, European Commissioner for Equality Hadja Lahbib and European Commissioner for the Mediterranean Dubravka Šuica said in a joint statement.
Related topics
- Published15 November
- Published27 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cw144zz42exeo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T11:32:25+00:00",
    category: "自動車",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/8316/live/0ba106a0-fc58-11f1-857b-116d6e26972c.jpg",
    readTime: 10,
  },
  {
    id: "iran-bans-sale-of-gta-6-over-violence-an-d5354a9a",
    title: "Iran bans sale of GTA 6 over violence and nudity",
    titleJa: "Iran bans sale of GTA 6 over violence and nudity",
    summaryJa: "The country's gaming regulator says it also features \"unconventional relationships\" unsuitable for children.",
    bodyOriginal: `Iran bans sale of GTA 6 over violence and nudity
- Published
Iran has banned the sale and distribution of Grand Theft Auto VI (GTA 6) over content including violence and nudity, the country's gaming regulator has said.
Reza Ahmadi, deputy director of Iran's National Foundation for Computer Games, said the game also featured sexual content, drug use and "unconventional relationships" that were unsuitable for children.
Released globally in November, GTA 6 generated record first-day sales of $3.8bn (£2.9bn), making it the biggest entertainment launch in history.
Earlier this month, Iraq also banned the game over concerns about "public morals", while Jordan is reportedly considering the same move.
According to the gaming regulator in Iran, the decision to ban the game was made by the country's Committee for Determining Instances of Criminal Content.
The committee is a government body responsible for "filtering the flow of information to the Iranian people", according to the US Treasury. It is sanctioned by the US.
While the regulator reported the ban on Saturday, many Iranians have already bought the game after its release in November, paying about $100 (£78) for a copy, according to AFP news agency.
The regulator said it would work to prevent disruption to the economic activities of gaming businesses.
Iraq banned the game on 9 December, saying it contained "material deemed offensive to public morals". The country has imposed a fine of 30 million Iraqi dinars (£15,600) for "each documented violation".
Jordanian media, external also reported that the country's telecom regulator was moving to ban the game to protect children.
It is not the first time Iran has banned a computer game. In 2011, it banned Battlefield 3, a first-person shooter that depicted the US Marine fighting in Tehran, Iran's capital.
The Grand Theft Auto franchise has a reputation for dark themes, violence and adult content. It is known for allowing players to commit a wide range of crimes, from hitting a passer-by to robbing a bank with a rocket launcher. GTA 6 has been assigned a PEGI age rating of 18, which covers 38 European territories.
It was named game of the year at this year's Game Awards at a ceremony in Los Angeles last week.
The BBC has contacted Rockstar Games, the developer and publisher of GTA 6, for comment.
- Published11 December
- Published19 November
- Published2 days ago
- Published1 day ago`,
    bodyJa: `Iran bans sale of GTA 6 over violence and nudity
- Published
Iran has banned the sale and distribution of Grand Theft Auto VI (GTA 6) over content including violence and nudity, the country's gaming regulator has said.
Reza Ahmadi, deputy director of Iran's National Foundation for Computer Games, said the game also featured sexual content, drug use and "unconventional relationships" that were unsuitable for children.
Released globally in November, GTA 6 generated record first-day sales of $3.8bn (£2.9bn), making it the biggest entertainment launch in history.
Earlier this month, Iraq also banned the game over concerns about "public morals", while Jordan is reportedly considering the same move.
According to the gaming regulator in Iran, the decision to ban the game was made by the country's Committee for Determining Instances of Criminal Content.
The committee is a government body responsible for "filtering the flow of information to the Iranian people", according to the US Treasury. It is sanctioned by the US.
While the regulator reported the ban on Saturday, many Iranians have already bought the game after its release in November, paying about $100 (£78) for a copy, according to AFP news agency.
The regulator said it would work to prevent disruption to the economic activities of gaming businesses.
Iraq banned the game on 9 December, saying it contained "material deemed offensive to public morals". The country has imposed a fine of 30 million Iraqi dinars (£15,600) for "each documented violation".
Jordanian media, external also reported that the country's telecom regulator was moving to ban the game to protect children.
It is not the first time Iran has banned a computer game. In 2011, it banned Battlefield 3, a first-person shooter that depicted the US Marine fighting in Tehran, Iran's capital.
The Grand Theft Auto franchise has a reputation for dark themes, violence and adult content. It is known for allowing players to commit a wide range of crimes, from hitting a passer-by to robbing a bank with a rocket launcher. GTA 6 has been assigned a PEGI age rating of 18, which covers 38 European territories.
It was named game of the year at this year's Game Awards at a ceremony in Los Angeles last week.
The BBC has contacted Rockstar Games, the developer and publisher of GTA 6, for comment.
- Published11 December
- Published19 November
- Published2 days ago
- Published1 day ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ckddd77d0769o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T09:37:08+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/eb19/live/fd3fb1c0-fc4c-11f1-83aa-1be806eb3ef7.jpg",
    readTime: 6,
  },
  {
    id: "australia-s-home-affairs-department-hit-deba3720",
    title: "Australia's Home Affairs department hit in latest wave of cyber-attacks",
    titleJa: "Australia's Home Affairs department hit in latest wave of cyber-attacks",
    summaryJa: "A number of organisations have been impacted by a string of cyber-attacks across the country in recent weeks.",
    bodyOriginal: `Australia's Home Affairs department hit in latest wave of cyber-attacks
- Published
Australia's Department of Home Affairs is responding to a cyber-incident which it says is "affecting a limited number of non-core online services".
The government department, which is responsible for cyber-security, said on Sunday that, as a precaution, it had taken some online forms and portals offline while investigations continued. The statement didn't specify which services had been impacted.
It comes amid a series of cyber-attacks targeting Australian organisations in recent weeks.
Those affected include major retailers, including Woolworths, Kmart, Coles, and Aldi, along with Australia Post, National Australia Bank (NAB), and federal and state government departments.
The department said in a statement that, "where possible, alternative arrangements have been put in place to allow people to continue accessing affected services".
Home Affairs and Cyber Security Minister Tony Burke said on Thursday that businesses and governments were dealing with cyber-attacks "at a rate not previously seen".
He said tools powered by artificial intelligence (AI) were linked to the hacks targeting Woolworths and Australia Post, adding that cyber-crime was being globally "supercharged by criminal gangs".
Burke also urged Australians to "only buy what they require" during the Christmas rush to prevent panic buying and deeper shortages after cyber-attacks disrupted Woolworths' systems and supply line.
The Australian retail giant said its online services would not be restored until the new year, while supply-chain disruptions in several states have left some shelves bare a week before Christmas.
New Zealanders, meanwhile, have been encouraged by their government to stock up on three days' worth of food, toilet paper and cash to ensure they are prepared for a significant cyber-attack.
It wasn't the first attack on a government department, with Australia's federal Attorney-General's Department confirming a cyber-breach on 11 December affecting its family dispute resolution register.
Prime Minister Anthony Albanese reassured Australians at the time that his government was well prepared to deal with cyber-attacks.
"We have the experts, infrastructure, and systems in place right across Australia, and these systems are working well," Albanese told reporters.
Related topics
- Published4 days ago`,
    bodyJa: `Australia's Home Affairs department hit in latest wave of cyber-attacks
- Published
Australia's Department of Home Affairs is responding to a cyber-incident which it says is "affecting a limited number of non-core online services".
The government department, which is responsible for cyber-security, said on Sunday that, as a precaution, it had taken some online forms and portals offline while investigations continued. The statement didn't specify which services had been impacted.
It comes amid a series of cyber-attacks targeting Australian organisations in recent weeks.
Those affected include major retailers, including Woolworths, Kmart, Coles, and Aldi, along with Australia Post, National Australia Bank (NAB), and federal and state government departments.
The department said in a statement that, "where possible, alternative arrangements have been put in place to allow people to continue accessing affected services".
Home Affairs and Cyber Security Minister Tony Burke said on Thursday that businesses and governments were dealing with cyber-attacks "at a rate not previously seen".
He said tools powered by artificial intelligence (AI) were linked to the hacks targeting Woolworths and Australia Post, adding that cyber-crime was being globally "supercharged by criminal gangs".
Burke also urged Australians to "only buy what they require" during the Christmas rush to prevent panic buying and deeper shortages after cyber-attacks disrupted Woolworths' systems and supply line.
The Australian retail giant said its online services would not be restored until the new year, while supply-chain disruptions in several states have left some shelves bare a week before Christmas.
New Zealanders, meanwhile, have been encouraged by their government to stock up on three days' worth of food, toilet paper and cash to ensure they are prepared for a significant cyber-attack.
It wasn't the first attack on a government department, with Australia's federal Attorney-General's Department confirming a cyber-breach on 11 December affecting its family dispute resolution register.
Prime Minister Anthony Albanese reassured Australians at the time that his government was well prepared to deal with cyber-attacks.
"We have the experts, infrastructure, and systems in place right across Australia, and these systems are working well," Albanese told reporters.
Related topics
- Published4 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqp8686d0k52o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T05:26:43+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/dbe6/live/4726de50-fc32-11f1-9af4-f919084a1bc2.jpg",
    readTime: 6,
  },
  {
    id: "vance-calls-out-hecklers-as-he-s-booed-a-aa51584c",
    title: "Vance calls out hecklers as he's booed at conservative conference",
    titleJa: "Vance calls out hecklers as he's booed at conservative conference",
    summaryJa: "The vice-president was speaking at AmericaFest, put on by Turning Point USA, the organisation previously run by his close friend Charlie Kirk, who was shot and killed in 2025.",
    bodyOriginal: `Vance calls out hecklers as he's booed at conservative conference
- Published
US Vice-President JD Vance was booed and heckled repeatedly during remarks he made at a conservative conference in Arizona on Saturday.
"Now I know there are a lot of people out there who are frustrated," Vance said, acknowledging the dissenters in the crowd.
His speech was focused on setting a future vision for Republicans, who are dealing with the aftermath of massive losses in last month's midterm elections.
Vance is considered to be a top contender for the Republican nomination for president in 2028. This speech was seen by some as an audition to court Republican voters ahead of the election.
"I hear the few ankle-biters out there," he said as the protesters chanted their opposition to the war in Iran - a topic which has become the source of intense divisions in conservative politics since President Donald Trump launched the operation with Israel in February.
At one point, Vance invited one of the taunters to join him on stage, and when they did not, he responded: "All of a sudden he lost his nerve when the vice-president invited him to speak his mind".
"Here's my challenge to you," Vance said as taunters repeatedly interrupted. "Rather than interrupt the speech that all these thousands of people came to hear, why don't you get your ass on up here and speak for yourself?"
The protesters were later escorted out of the venue by security staff.
Vance was speaking at AmericaFest, put on by Turning Point USA, the organisation previously run by his close friend Charlie Kirk, who was shot and killed in 2025.
Kirk's wife Erika Kirk now runs the organisation, and at last year's conference she endorsed Vance for president.
At one point during his remarks, Vance referred Charlie Kirk's practice of engaging in political debates with people he disagreed with: "Let's have the debate, let's have the conversation."
The vice-president appeared frustrated at some points, but returned to pitching the future of the Republican Party when he spoke, urging the audience to remain engaged.
He concluded his speech by telling those listening to "save this country".
"Every time the left tries to convince us that this is an evil nation, we remember the liberty to enjoy the things that make life worth living, ladies and gentlemen," Vance said. "I will fight alongside you. You fight alongside me."
Vance's pitch to conservatives attending the conference comes as speculation grows about his plans for 2028. Vance has not yet said if he will run for president in the next election.
He and Secretary of State Marco Rubio are among the Trump administration officials' names floated as potential presidential contenders.
Follow the twists and turns of Trump's second term with North America correspondent Anthony Zurcher's US Politics Unspun newsletter. Readers in the UK can sign up here. Those outside the UK can sign up here.
Related topics
- Published11 April
- Published5 November
- Published11 September
- Published17 November`,
    bodyJa: `Vance calls out hecklers as he's booed at conservative conference
- Published
US Vice-President JD Vance was booed and heckled repeatedly during remarks he made at a conservative conference in Arizona on Saturday.
"Now I know there are a lot of people out there who are frustrated," Vance said, acknowledging the dissenters in the crowd.
His speech was focused on setting a future vision for Republicans, who are dealing with the aftermath of massive losses in last month's midterm elections.
Vance is considered to be a top contender for the Republican nomination for president in 2028. This speech was seen by some as an audition to court Republican voters ahead of the election.
"I hear the few ankle-biters out there," he said as the protesters chanted their opposition to the war in Iran - a topic which has become the source of intense divisions in conservative politics since President Donald Trump launched the operation with Israel in February.
At one point, Vance invited one of the taunters to join him on stage, and when they did not, he responded: "All of a sudden he lost his nerve when the vice-president invited him to speak his mind".
"Here's my challenge to you," Vance said as taunters repeatedly interrupted. "Rather than interrupt the speech that all these thousands of people came to hear, why don't you get your ass on up here and speak for yourself?"
The protesters were later escorted out of the venue by security staff.
Vance was speaking at AmericaFest, put on by Turning Point USA, the organisation previously run by his close friend Charlie Kirk, who was shot and killed in 2025.
Kirk's wife Erika Kirk now runs the organisation, and at last year's conference she endorsed Vance for president.
At one point during his remarks, Vance referred Charlie Kirk's practice of engaging in political debates with people he disagreed with: "Let's have the debate, let's have the conversation."
The vice-president appeared frustrated at some points, but returned to pitching the future of the Republican Party when he spoke, urging the audience to remain engaged.
He concluded his speech by telling those listening to "save this country".
"Every time the left tries to convince us that this is an evil nation, we remember the liberty to enjoy the things that make life worth living, ladies and gentlemen," Vance said. "I will fight alongside you. You fight alongside me."
Vance's pitch to conservatives attending the conference comes as speculation grows about his plans for 2028. Vance has not yet said if he will run for president in the next election.
He and Secretary of State Marco Rubio are among the Trump administration officials' names floated as potential presidential contenders.
Follow the twists and turns of Trump's second term with North America correspondent Anthony Zurcher's US Politics Unspun newsletter. Readers in the UK can sign up here. Those outside the UK can sign up here.
Related topics
- Published11 April
- Published5 November
- Published11 September
- Published17 November`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c933g3k08dd7o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T04:15:07+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/f7a9/live/c1b48f10-fc13-11f1-b5bf-2ffb2826065f.jpg",
    readTime: 8,
  },
  {
    id: "serbia-seeks-international-help-to-inves-09cf5a73",
    title: "Serbia seeks international help to investigate factory explosion",
    titleJa: "Serbia seeks international help to investigate factory explosion",
    summaryJa: "Serbia says it is not ruling out any cause for the explosion that killed 16 people, while it is alleged that US officials blame Russian spies.",
    bodyOriginal: `Serbia seeks international help to investigate factory explosion
- Published
Serbia is seeking international assistance with an investigation into a massive explosion at a factory near Belgrade that killed 16 people and injured more than 1,700 a week ago.
Interim President Aleksandar Čupić, after a meeting of the country's top security body on Saturday, said Serbian prosecutors had entered the destroyed site for the first time on Thursday and were not ruling out any possible cause.
US intelligence believes Russia's military intelligence agency, known as the GRU, was responsible for the explosion, The New York Times reported on Saturday.
A Russian spokeswoman said Moscow was outraged by suggestions of a "Russian connection" to the deadly blast.
The 12 December blast at the Prva Iskra factory devastated much of the small town of Barič, about 30km (20 miles) southwest of Belgrade, leaving 6,000 people displaced.
Čupić said that ensuring "citizens' trust in establishing the truth" was a priority, on Saturday after a session of the National Security Council.
"A conclusion was reached that this investigation should be internationalised and that, at the request of the prosecutor's office, international expert assistance should be requested," he said.
The fire at the factory was finally extinguished on Wednesday and rescue teams are continuing to search destroyed homes and the factory's wreckage, the interior ministry said on Friday.
Some 48 people have been rescued from the rubble of the blast, the ministry confirmed.
The New York Times quoted unnamed US officials and an allied intelligence figure as saying that US intelligence believed Russia's military spy agency was behind the blasts.
They also reported that Serbian factories have quietly been shipping weapons to European intermediaries for use in Ukraine's fight against Russia.
BBC News has reached out to the US State Department for comment.
Serbian officials have so far not commented on that report.
If the explosions are proven to have been an act of Russian sabotage, it would amount to an attack on one of Moscow's traditional European allies.
It comes as Serbia is undergoing a political transition following the defeat of former president Aleksandar Vucic's nationalist party by a student-led movement in an October snap parliamentary election.
Russian has denied any involvement - with Russian Foreign Ministry spokeswoman Maria Zakharova calling it "entirely groundless speculations".
"We are outraged by the vile insinuations that there is supposedly a 'Russian connection' to the incident - allegedly because Moscow had previously expressed 'dissatisfaction' over the diversion of Serbian defence industry products to Ukraine via unscrupulous intermediaries," she said.
Related topics
- Published6 days ago
- Published6 days ago`,
    bodyJa: `Serbia seeks international help to investigate factory explosion
- Published
Serbia is seeking international assistance with an investigation into a massive explosion at a factory near Belgrade that killed 16 people and injured more than 1,700 a week ago.
Interim President Aleksandar Čupić, after a meeting of the country's top security body on Saturday, said Serbian prosecutors had entered the destroyed site for the first time on Thursday and were not ruling out any possible cause.
US intelligence believes Russia's military intelligence agency, known as the GRU, was responsible for the explosion, The New York Times reported on Saturday.
A Russian spokeswoman said Moscow was outraged by suggestions of a "Russian connection" to the deadly blast.
The 12 December blast at the Prva Iskra factory devastated much of the small town of Barič, about 30km (20 miles) southwest of Belgrade, leaving 6,000 people displaced.
Čupić said that ensuring "citizens' trust in establishing the truth" was a priority, on Saturday after a session of the National Security Council.
"A conclusion was reached that this investigation should be internationalised and that, at the request of the prosecutor's office, international expert assistance should be requested," he said.
The fire at the factory was finally extinguished on Wednesday and rescue teams are continuing to search destroyed homes and the factory's wreckage, the interior ministry said on Friday.
Some 48 people have been rescued from the rubble of the blast, the ministry confirmed.
The New York Times quoted unnamed US officials and an allied intelligence figure as saying that US intelligence believed Russia's military spy agency was behind the blasts.
They also reported that Serbian factories have quietly been shipping weapons to European intermediaries for use in Ukraine's fight against Russia.
BBC News has reached out to the US State Department for comment.
Serbian officials have so far not commented on that report.
If the explosions are proven to have been an act of Russian sabotage, it would amount to an attack on one of Moscow's traditional European allies.
It comes as Serbia is undergoing a political transition following the defeat of former president Aleksandar Vucic's nationalist party by a student-led movement in an October snap parliamentary election.
Russian has denied any involvement - with Russian Foreign Ministry spokeswoman Maria Zakharova calling it "entirely groundless speculations".
"We are outraged by the vile insinuations that there is supposedly a 'Russian connection' to the incident - allegedly because Moscow had previously expressed 'dissatisfaction' over the diversion of Serbian defence industry products to Ukraine via unscrupulous intermediaries," she said.
Related topics
- Published6 days ago
- Published6 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c8r4g4v691xgo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T02:00:53+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/7944/live/23d48cf0-fc0e-11f1-857b-116d6e26972c.jpg",
    readTime: 7,
  },
  {
    id: "i-asked-an-ai-bot-to-make-my-phone-calls-cdd3782e",
    title: "I asked an AI bot to make my phone calls. Here's what happened",
    titleJa: "I asked an AI bot to make my phone calls. Here's what happened",
    summaryJa: "AI bots are making phone calls on behalf of humans in their millions - but there's a warning.",
    bodyOriginal: `I asked an AI bot to make my phone calls. Here's what happened
- Published
"We are experiencing a high volume of calls at the moment."
This has been the stock recorded message greeting frustrated people on customer service phone lines for years.
But now AI firms large and small have bots to make those calls on our behalf - and millions have started using them.
All a human has to do is type out a few instructions, and the AI gets to work.
It dials the number and makes the phone call for you, using a synthetic voice, and figures out how to respond by rapidly analysing what the real person says on the end of the line - all guided by your initial instructions.
According to security company Pindrop more than 2.6 million calls made by AI - instead of humans - have been made to the businesses it monitors since July in the US alone.
The trend is in its infancy but I experimented with one service and found great potential - and some pitfalls - of this new wave of AI assistance.
I tested one called OsmO which works as a plugin through ChatGPT.
I wanted to give the bot an easy task so I got it to phone my local BBQ restaurant, famous for sticky ribs and sloppy burgers.
"Call them and ask what vegan options they have," I asked, hoping it might make for a bit of back-and-forth.
The bot dutifully made the call and kept me updated on how it went.
It was surprisingly fun and almost voyeuristic - as the phone call was going on, I could read the transcribed call in real-time.
I was also impressed when the bot asked to double-check that the chicken burger really was vegan. "Yeah, it's a plant based substitute," the bartender said.
As part of the experiment, I then phoned the restaurant back to see what they thought about me delegating the phone call to AI.
"I could tell it was AI and it was good, I didn't really mind," the busy bartender said with the loud restaurant in the background.
Other companies though are not sure how to handle this new trend.
Like many AI developments, businesses in the US are feeling the wave hit earlier as the new feature has rolled out there first.
Loretta Worters from the US Insurance Information Institute (III) said its members are trying to gauge how to deal with automated callers while maintaining service levels for customers who prefer to speak directly.
According to Worters there is also a challenge when attempting to authorise a customer's identity through their bot.
For example, what is the policy if a bot tries to confirm a human's postcode or the last four digits of their phone number?
As a direct response, US bank Wells Fargo has updated its terms and conditions to explicitly make customers responsible for any activity that bots do - either online or on the phone - as first reported by Wired, external.
"Any instructions, actions, or transactions initiated by the AI agent are deemed to have been initiated and authorized directly by you, without further verification, and we have no obligation to investigate the validity or scope of such authority," the new policy reads.
HSBC users this week were also greeted with a warning not to share login details with AI bots.
With this in mind I set my AI bot a more complex task - to call my broadband provider and find out how much my monthly bills are set to go up in the new year. I gave it my customer identifier, name and address and off it went.
But the chat log showed the call handler wasn't comfortable with this level of delegation and hung up after asking the bot to get me on the line.
Like many AI agents, the bots are only as helpful as the permissions and power you give them over your life, and that comes with increasing levels of jeopardy.
The UK Association of British Insurers (ABI) described bot calls made by customers as an emerging issue that could put users at risk.
"As AI firms aren't subject to the same level of regulation as insurers, we'll be engaging with regulators to determine what safeguards might be needed to protect consumers," a spokesperson said.
The ABI warned consumers about delegating important admin over calls to bots saying: "Make sure you understand both the advantages and risks of this new technology, and always read policy documents yourself."
Meta announced last month that its AI agent Muse is now able to make calls and Pindrop says it has seen a small but noticeable uptick in the number of calls made by bots as a result - rising to more than 1,000 a month for the businesses it looks after.
Milos Fulton, chief operating officer at AI call detection company Reality Defender, says it has also recorded a rise in the last year.
It was hired by a major US healthcare provider that wanted to find a way to screen these calls, which were clogging up the lines and slowing down how long calls take due to confused handlers who weren't sure if they were talking to a human or not.
The healthcare firm has seen the share of bot calls grow to 3% for consumer calls and 20% for business-to-business calls. The company has had to adapt to the change.
"The response is evolving going into 2027," said Fulton. "Instead of ending the calls from bots, they're now looking at ways to route AI calls either to low priority queue or to an internal AI agent that receives the signal that it will be speaking to an external agent."
Nicholas Holland from Pindrop says businesses are weighing up the costs of letting customers use AI bots or not.
"The effort used to be on the consumer to make the call and wait in line but now that is going away so we are starting to see phone lines clogged up with very thorough and chatty bots. But if you hang up and turn them away that could lead to customers going elsewhere," he said.
Pindrop's own statistics show that the vast majority of calls being made are non-malicious but concerns are growing that the tech might be misused, for example to disrupt call centres with a flood of bot calls.
The firm also tracked one bot being used to call 60 financial institutions more than 350 times in total for unknown but likely nefarious reasons.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    bodyJa: `I asked an AI bot to make my phone calls. Here's what happened
- Published
"We are experiencing a high volume of calls at the moment."
This has been the stock recorded message greeting frustrated people on customer service phone lines for years.
But now AI firms large and small have bots to make those calls on our behalf - and millions have started using them.
All a human has to do is type out a few instructions, and the AI gets to work.
It dials the number and makes the phone call for you, using a synthetic voice, and figures out how to respond by rapidly analysing what the real person says on the end of the line - all guided by your initial instructions.
According to security company Pindrop more than 2.6 million calls made by AI - instead of humans - have been made to the businesses it monitors since July in the US alone.
The trend is in its infancy but I experimented with one service and found great potential - and some pitfalls - of this new wave of AI assistance.
I tested one called OsmO which works as a plugin through ChatGPT.
I wanted to give the bot an easy task so I got it to phone my local BBQ restaurant, famous for sticky ribs and sloppy burgers.
"Call them and ask what vegan options they have," I asked, hoping it might make for a bit of back-and-forth.
The bot dutifully made the call and kept me updated on how it went.
It was surprisingly fun and almost voyeuristic - as the phone call was going on, I could read the transcribed call in real-time.
I was also impressed when the bot asked to double-check that the chicken burger really was vegan. "Yeah, it's a plant based substitute," the bartender said.
As part of the experiment, I then phoned the restaurant back to see what they thought about me delegating the phone call to AI.
"I could tell it was AI and it was good, I didn't really mind," the busy bartender said with the loud restaurant in the background.
Other companies though are not sure how to handle this new trend.
Like many AI developments, businesses in the US are feeling the wave hit earlier as the new feature has rolled out there first.
Loretta Worters from the US Insurance Information Institute (III) said its members are trying to gauge how to deal with automated callers while maintaining service levels for customers who prefer to speak directly.
According to Worters there is also a challenge when attempting to authorise a customer's identity through their bot.
For example, what is the policy if a bot tries to confirm a human's postcode or the last four digits of their phone number?
As a direct response, US bank Wells Fargo has updated its terms and conditions to explicitly make customers responsible for any activity that bots do - either online or on the phone - as first reported by Wired, external.
"Any instructions, actions, or transactions initiated by the AI agent are deemed to have been initiated and authorized directly by you, without further verification, and we have no obligation to investigate the validity or scope of such authority," the new policy reads.
HSBC users this week were also greeted with a warning not to share login details with AI bots.
With this in mind I set my AI bot a more complex task - to call my broadband provider and find out how much my monthly bills are set to go up in the new year. I gave it my customer identifier, name and address and off it went.
But the chat log showed the call handler wasn't comfortable with this level of delegation and hung up after asking the bot to get me on the line.
Like many AI agents, the bots are only as helpful as the permissions and power you give them over your life, and that comes with increasing levels of jeopardy.
The UK Association of British Insurers (ABI) described bot calls made by customers as an emerging issue that could put users at risk.
"As AI firms aren't subject to the same level of regulation as insurers, we'll be engaging with regulators to determine what safeguards might be needed to protect consumers," a spokesperson said.
The ABI warned consumers about delegating important admin over calls to bots saying: "Make sure you understand both the advantages and risks of this new technology, and always read policy documents yourself."
Meta announced last month that its AI agent Muse is now able to make calls and Pindrop says it has seen a small but noticeable uptick in the number of calls made by bots as a result - rising to more than 1,000 a month for the businesses it looks after.
Milos Fulton, chief operating officer at AI call detection company Reality Defender, says it has also recorded a rise in the last year.
It was hired by a major US healthcare provider that wanted to find a way to screen these calls, which were clogging up the lines and slowing down how long calls take due to confused handlers who weren't sure if they were talking to a human or not.
The healthcare firm has seen the share of bot calls grow to 3% for consumer calls and 20% for business-to-business calls. The company has had to adapt to the change.
"The response is evolving going into 2027," said Fulton. "Instead of ending the calls from bots, they're now looking at ways to route AI calls either to low priority queue or to an internal AI agent that receives the signal that it will be speaking to an external agent."
Nicholas Holland from Pindrop says businesses are weighing up the costs of letting customers use AI bots or not.
"The effort used to be on the consumer to make the call and wait in line but now that is going away so we are starting to see phone lines clogged up with very thorough and chatty bots. But if you hang up and turn them away that could lead to customers going elsewhere," he said.
Pindrop's own statistics show that the vast majority of calls being made are non-malicious but concerns are growing that the tech might be misused, for example to disrupt call centres with a flood of bot calls.
The firm also tracked one bot being used to call 60 financial institutions more than 350 times in total for unknown but likely nefarious reasons.
Sign up for our Tech Decoded newsletter to follow the world's top tech stories and trends. Outside the UK? Sign up here.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm0eve81dlxro?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T00:40:33+00:00",
    category: "金融政策",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/0a71/live/b9f56f30-faf4-11f1-80c4-a99833a66197.jpg",
    readTime: 10,
  },
  {
    id: "police-officers-injured-as-israel-anti-g-6cb7af5a",
    title: "Police officers injured as Israel anti-government protests turn violent",
    titleJa: "Police officers injured as Israel anti-government protests turn violent",
    summaryJa: "Thousands took to the streets in Tel Aviv following calls from the former prime minister Benjamin Netanyahu.",
    bodyOriginal: `Police officers injured as Israel anti-government protests turn violent
- Published
Thousands of right-wing protesters have taken to the streets of Tel Aviv to oppose Israel's new Prime Minister Gadi Eisenkot.
Police said 29 officers were injured after protesters threw stones, and set off fires and fireworks. Water cannon and tear gas were used to control crowds, some of whom were seen stamping on photos of the new leader. Twenty people were arrested, police said.
Benjamin Netanyahu - who was ousted after a Knesset vote last week - has called for protests until Eisenkot's coalition government - formed with the support of Arab parties - is brought down. Netanyahu said it should have a "solid Jewish majority".
Eisenkot called for calm after recent violence against Arab people.
Netanyahu, who is Israel's longest-serving leader - on Saturday called it a "fight" for their home.
"We will fight in the Knesset, in the streets, and everywhere for our identity and our very existence," he said in a video address to crowds.
"A government of leftists and terrorism supporters has taken power in Israel, and they are working to destroy Israel," he told the rally.
Israel's new internal security minister Yair Golan accused Netanyahu of "fanning hatred, violence and chaos".
"We will not let him drag Israel into a civil war just because he cannot accept defeat and the loss of power."
Netanyahu called Golan "the fascist minister of domestic dictatorship" and accused him of using "unprecedented violence" against right-wing protesters, Haaretz reported.
Earlier in the day, protesters trapped the speaker of the Knesset Matan Kahana inside a building for around four hours before he was extracted by police, according to local media.
Recent rallies have seen Israeli protesters repeatedly assault Arab citizens, who make up around a fifth of the country's population.
Last week, protests turned violent as Arab motorists were pulled from vehicles to racist chants including: "Death to Arabs."
Local reports said a motorcyclist had suffered an accident as a result, a car with a woman inside had been smashed, while a bus driver had been assaulted and forced to abandon his vehicle.
Eisenkot called on everyone to ease tensions, at the time saying such incidents crossed a "red line".
On Friday, he said: "Attacking citizens, striking and injuring them, whether they are Jews or Arabs, is totally unacceptable and I condemn it."
He added that protests were a "fundamental right" of democracy, which he is in favour of.
Similarly Golan said Israel allowed "freedom of protest and freedom of expression", but warned that there was a "clear line between protest and lynching".
"What has been happening over the past week is a new and dangerous phenomenon. Lynchings of innocent Arab citizens are not protest."
Foreign Minister Yair Lapid said he was "ashamed" and accused the former prime minister and his allies of "openly trying to set the country on fire".
Netanyahu also condemned attacks against the Arab population, who often describe themselves as Palestinian citizens of Israel.
Related topics
- Published11 December`,
    bodyJa: `Police officers injured as Israel anti-government protests turn violent
- Published
Thousands of right-wing protesters have taken to the streets of Tel Aviv to oppose Israel's new Prime Minister Gadi Eisenkot.
Police said 29 officers were injured after protesters threw stones, and set off fires and fireworks. Water cannon and tear gas were used to control crowds, some of whom were seen stamping on photos of the new leader. Twenty people were arrested, police said.
Benjamin Netanyahu - who was ousted after a Knesset vote last week - has called for protests until Eisenkot's coalition government - formed with the support of Arab parties - is brought down. Netanyahu said it should have a "solid Jewish majority".
Eisenkot called for calm after recent violence against Arab people.
Netanyahu, who is Israel's longest-serving leader - on Saturday called it a "fight" for their home.
"We will fight in the Knesset, in the streets, and everywhere for our identity and our very existence," he said in a video address to crowds.
"A government of leftists and terrorism supporters has taken power in Israel, and they are working to destroy Israel," he told the rally.
Israel's new internal security minister Yair Golan accused Netanyahu of "fanning hatred, violence and chaos".
"We will not let him drag Israel into a civil war just because he cannot accept defeat and the loss of power."
Netanyahu called Golan "the fascist minister of domestic dictatorship" and accused him of using "unprecedented violence" against right-wing protesters, Haaretz reported.
Earlier in the day, protesters trapped the speaker of the Knesset Matan Kahana inside a building for around four hours before he was extracted by police, according to local media.
Recent rallies have seen Israeli protesters repeatedly assault Arab citizens, who make up around a fifth of the country's population.
Last week, protests turned violent as Arab motorists were pulled from vehicles to racist chants including: "Death to Arabs."
Local reports said a motorcyclist had suffered an accident as a result, a car with a woman inside had been smashed, while a bus driver had been assaulted and forced to abandon his vehicle.
Eisenkot called on everyone to ease tensions, at the time saying such incidents crossed a "red line".
On Friday, he said: "Attacking citizens, striking and injuring them, whether they are Jews or Arabs, is totally unacceptable and I condemn it."
He added that protests were a "fundamental right" of democracy, which he is in favour of.
Similarly Golan said Israel allowed "freedom of protest and freedom of expression", but warned that there was a "clear line between protest and lynching".
"What has been happening over the past week is a new and dangerous phenomenon. Lynchings of innocent Arab citizens are not protest."
Foreign Minister Yair Lapid said he was "ashamed" and accused the former prime minister and his allies of "openly trying to set the country on fire".
Netanyahu also condemned attacks against the Arab population, who often describe themselves as Palestinian citizens of Israel.
Related topics
- Published11 December`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqp9d9l7lxr5o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-20T00:05:23+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/78c9/live/fbda0080-fbfa-11f1-a6a6-97f6d8dcd804.jpg",
    readTime: 8,
  },
  {
    id: "my-son-will-receive-a-300-000-settlement-513719a7",
    title: "My son will receive a $300,000 settlement from a lawsuit. How do we protect it from the IRS?",
    titleJa: "My son will receive a $300,000 settlement from a lawsuit. How do we protect it from the IRS?",
    summaryJa: "“He currently rents and has $30,000 in debt, which isn’t unusual for someone his age.”",
    bodyOriginal: `“He currently rents and has $30,000 in debt, which isn’t unusual for someone his age.”`,
    bodyJa: `“He currently rents and has $30,000 in debt, which isn’t unusual for someone his age.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/we-want-to-avoid-any-costly-mistakes-my-son-will-receive-300-000-from-a-lawsuit-how-can-he-minimize-his-taxes-13852aef?mod=mw_rss_topstories",
    publishedAt: "2026-12-19T23:00:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-40530185",
    readTime: 2,
  },
  {
    id: "my-brother-is-broke-my-parents-are-selli-354820dd",
    title: "My brother is broke. My parents are selling him their $850,000 house at a discount. Am I selfish to object?",
    titleJa: "My brother is broke. My parents are selling him their $850,000 house at a discount. Am I selfish to object?",
    summaryJa: "“My father has diabetes, my mother has arthritis, and neither has long-term-care insurance.”",
    bodyOriginal: `“My father has diabetes, my mother has arthritis, and neither has long-term-care insurance.”`,
    bodyJa: `“My father has diabetes, my mother has arthritis, and neither has long-term-care insurance.”`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/my-brother-is-broke-my-parents-are-selling-him-their-850-000-house-at-a-discount-am-i-selfish-to-object-463404b8?mod=mw_rss_topstories",
    publishedAt: "2026-12-19T19:31:00+00:00",
    category: "金融政策",
    imageUrl: "https://images.mktw.net/im-87755380",
    readTime: 2,
  },
  {
    id: "top-democrat-outraged-by-us-plan-to-ship-f1fba604",
    title: "Top Democrat 'outraged' by US plan to ship $6bn in arms to Israel",
    titleJa: "Top Democrat 'outraged' by US plan to ship $6bn in arms to Israel",
    summaryJa: "The US Department of State says it will sell $7.8bn (£6.1bn) in weapons to four allies.",
    bodyOriginal: `Top Democrat 'outraged' by US plan to ship $6bn in arms to Israel
- Published
US President Donald Trump's administration has drawn congressional criticism after announcing a multi-billion dollar weapons shipment to Israel.
The Department of State confirmed to the BBC the US would sell $7.8bn (£6.1bn) in weapons to four countries, including Israel. The other three are United Arab Emirates, El Salvador and Georgia, according to US media.
The state department said the arms would replenish stockpiles Israel used in military action against Hamas, Hezbollah and other adversaries.
Senator Jeanne Shaheen and congressman Gregory Meeks, both Democrats, condemned the deal. But while lawmakers may object, the president can ship the arms anyway.
New Hampshire Senator Shaheen, who leads Democrats on the Senate Foreign Relations Committee, said the state department had ignored her concerns over what she described as a $6bn arms shipment to Israel.
"Waiting until the end of this Congress to blow through the longstanding holds that I have placed on these sales is the antithesis of transparency," she said in a statement.
Congress is about to break for the holiday season, making it difficult for the arms shipment to be stalled by any legislative objection.
Meeks, the top Democrat on the US House of Representatives Foreign Affairs Committee, said he was concerned that the weapons would be used to violate international law in Lebanon and Gaza. He also alleged that the UAE was equipping paramilitary fighters in Sudan's civil war.
"I'm outraged that the Trump administration is again bypassing Congressional review to push through billions of dollars in large-warhead bombs for Israel and several small-arms cases for the UAE," said the New York congressman.
"Of course, Trump and Rubio are using the holiday season to slip deadly bombs out the door while keeping Congress in the dark."
The state department said Congress had been fully consulted about the arms sale in accordance with the law.
It comes as President Trump prepares to welcome new Israeli Prime Minister Gadi Eisenkot to Mar-a-Lago in Florida next Tuesday.
The Israel-bound shipment includes 40,000 bombs weighing 2,000lb each and 20,000 bunker-penetrating warheads, according to the New York Times.
Outgoing Kentucky Republican congressman Thomas Massie called for the US to stop sending such weapons as he posted on X that this shipment would be "enough to finish destroying every school, home, and hospital in Gaza".
Congress must be informed by the US state department about certain arms sales, allowing lawmakers to place an informal hold on a deal.
But the president can go ahead if he declares that an emergency requires an immediate sale.
A veto-proof resolution passed jointly by two-thirds of the House and Senate would be required to block the weapons transfer.
However, Congress has never successfully blocked a proposed US arms sale through a joint resolution of disapproval, according to the Congressional Research Service (CRS), a nonpartisan research group.
- Published17 September
- Published6 March 2025`,
    bodyJa: `Top Democrat 'outraged' by US plan to ship $6bn in arms to Israel
- Published
US President Donald Trump's administration has drawn congressional criticism after announcing a multi-billion dollar weapons shipment to Israel.
The Department of State confirmed to the BBC the US would sell $7.8bn (£6.1bn) in weapons to four countries, including Israel. The other three are United Arab Emirates, El Salvador and Georgia, according to US media.
The state department said the arms would replenish stockpiles Israel used in military action against Hamas, Hezbollah and other adversaries.
Senator Jeanne Shaheen and congressman Gregory Meeks, both Democrats, condemned the deal. But while lawmakers may object, the president can ship the arms anyway.
New Hampshire Senator Shaheen, who leads Democrats on the Senate Foreign Relations Committee, said the state department had ignored her concerns over what she described as a $6bn arms shipment to Israel.
"Waiting until the end of this Congress to blow through the longstanding holds that I have placed on these sales is the antithesis of transparency," she said in a statement.
Congress is about to break for the holiday season, making it difficult for the arms shipment to be stalled by any legislative objection.
Meeks, the top Democrat on the US House of Representatives Foreign Affairs Committee, said he was concerned that the weapons would be used to violate international law in Lebanon and Gaza. He also alleged that the UAE was equipping paramilitary fighters in Sudan's civil war.
"I'm outraged that the Trump administration is again bypassing Congressional review to push through billions of dollars in large-warhead bombs for Israel and several small-arms cases for the UAE," said the New York congressman.
"Of course, Trump and Rubio are using the holiday season to slip deadly bombs out the door while keeping Congress in the dark."
The state department said Congress had been fully consulted about the arms sale in accordance with the law.
It comes as President Trump prepares to welcome new Israeli Prime Minister Gadi Eisenkot to Mar-a-Lago in Florida next Tuesday.
The Israel-bound shipment includes 40,000 bombs weighing 2,000lb each and 20,000 bunker-penetrating warheads, according to the New York Times.
Outgoing Kentucky Republican congressman Thomas Massie called for the US to stop sending such weapons as he posted on X that this shipment would be "enough to finish destroying every school, home, and hospital in Gaza".
Congress must be informed by the US state department about certain arms sales, allowing lawmakers to place an informal hold on a deal.
But the president can go ahead if he declares that an emergency requires an immediate sale.
A veto-proof resolution passed jointly by two-thirds of the House and Senate would be required to block the weapons transfer.
However, Congress has never successfully blocked a proposed US arms sale through a joint resolution of disapproval, according to the Congressional Research Service (CRS), a nonpartisan research group.
- Published17 September
- Published6 March 2025`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cqy7r713k6m4o?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-19T19:12:38+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/1f24/live/26393c40-fbdf-11f1-8a11-ef5424b11305.jpg",
    readTime: 8,
  },
  {
    id: "anglo-american-copper-mine-in-chile-orde-7932e28a",
    title: "Anglo American copper mine in Chile ordered to suspend operations after spill",
    titleJa: "Anglo American copper mine in Chile ordered to suspend operations after spill",
    summaryJa: "Chile's environmental watchdog has ordered the mine, east of the capital, to halt work for 10 days.",
    bodyOriginal: `Anglo American copper mine in Chile ordered to suspend operations after spill
- Published
Chile's environmental watchdog has ordered one of the country's main copper mines to suspend operations for 10 days after copper-rich acidic solutions were spilled into a tributary of the Mapocho River.
The Los Bronces mine - majority-owned by British mining giant Anglo American - said it would comply, and blamed the incident on the sudden thawing of snow, which overloaded reservoirs used to store the solutions.
The spill from the mine - located around 65 kilometres (40 miles) east of Chile's capital Santiago - has affected the quality of water supplied to some homes in the region, authorities say.
Last month, a power failure resulted in the malfunction of pumps and similarly saw solutions contaminate the tributary.
Chile is one the world's top producers of copper, with the Los Bronces mine accounting for more than 2% of globally-known copper resources, according to Anglo American's website.
The company said that while it would comply with the Environmental Superintendency's (SMA) order on Saturday, suspending operations would not directly help resolve the incident, which they called a top priority.
Anglo American alerted authorities of the incident around midnight on Friday, Chilean daily newspaper La Tercera reported, citing Catalina San Martín, the mayor of the Santiago-district Las Condes.
The government and water utility Aguas Andinas said drinking water was still safe for human consumption, as it is drawn from another river and underground sources, AFP news agency reported.
There are also no risks posed to local irrigation, the SMA said.
This incident comes after the environmental watchdog last Thursday accused Anglo American's local subsidiary of possible violations, which could see the mining giant face the closure of its facilities, revocation of its environmental permit or a fine of up to $13.8m (£10.8m).
The SMA added that prosecutors had subsequently opened a criminal investigation.
Anglo American said it would continue to work with authorities and keep local communities informed on all developments.`,
    bodyJa: `Anglo American copper mine in Chile ordered to suspend operations after spill
- Published
Chile's environmental watchdog has ordered one of the country's main copper mines to suspend operations for 10 days after copper-rich acidic solutions were spilled into a tributary of the Mapocho River.
The Los Bronces mine - majority-owned by British mining giant Anglo American - said it would comply, and blamed the incident on the sudden thawing of snow, which overloaded reservoirs used to store the solutions.
The spill from the mine - located around 65 kilometres (40 miles) east of Chile's capital Santiago - has affected the quality of water supplied to some homes in the region, authorities say.
Last month, a power failure resulted in the malfunction of pumps and similarly saw solutions contaminate the tributary.
Chile is one the world's top producers of copper, with the Los Bronces mine accounting for more than 2% of globally-known copper resources, according to Anglo American's website.
The company said that while it would comply with the Environmental Superintendency's (SMA) order on Saturday, suspending operations would not directly help resolve the incident, which they called a top priority.
Anglo American alerted authorities of the incident around midnight on Friday, Chilean daily newspaper La Tercera reported, citing Catalina San Martín, the mayor of the Santiago-district Las Condes.
The government and water utility Aguas Andinas said drinking water was still safe for human consumption, as it is drawn from another river and underground sources, AFP news agency reported.
There are also no risks posed to local irrigation, the SMA said.
This incident comes after the environmental watchdog last Thursday accused Anglo American's local subsidiary of possible violations, which could see the mining giant face the closure of its facilities, revocation of its environmental permit or a fine of up to $13.8m (£10.8m).
The SMA added that prosecutors had subsequently opened a criminal investigation.
Anglo American said it would continue to work with authorities and keep local communities informed on all developments.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm8686eyen6vo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-19T19:07:20+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/e886/live/7fcbac60-fbdb-11f1-b462-6bbda1ac84cb.jpg",
    readTime: 5,
  },
  {
    id: "romania-accuses-russia-of-attacking-thre-73dd59f0",
    title: "Romania accuses Russia of attacking three cargo ships in Nato country's waters",
    titleJa: "Romania accuses Russia of attacking three cargo ships in Nato country's waters",
    summaryJa: "Concern has been growing across Europe over Russian moves against countries backing Ukraine.",
    bodyOriginal: `Romania accuses Russia of attacking three cargo ships in Nato country's waters
- Published
Russia is to blame for Friday's drone attacks on three cargo ships off the coast of Romania, the Nato country's president has said amid growing concern across Europe over Russian attacks against countries backing Ukraine.
In a statement on Saturday, President Nicușor Dan said that, based on their flight paths, there "is no doubt" that the drones responsible were launched from Crimea, the Ukrainian peninsula Russia occupied in 2014.
Russia - which launched a full-scale invasion of its neighbour in February 2022 - has denied targeting merchant shipping in the area.
Romanian officials said Friday's attack on the cargo ships in the western Black Sea, close to the border with Ukraine, came in three waves - one in the morning and two more in the afternoon.
Ukraine strikes Russian bridge to Crimea, Russia says
- Published11 hours ago
Russia accused of using AI to lure foreigners into Ukraine war
- Published2 days ago
According to reports, the Turkish captain of one of the ships is still missing at sea. The first engineer reported seeing him jump overboard, to escape a blaze.
The Black Sea is now the deadliest shipping route in the world, outstripping the risks seafarers face in the Strait of Hormuz, according to the Financial Times, external. The route is an important lifeline for Ukraine grain and other exports.
Dozens of sailors have been killed in the Black Sea and Sea of Azov this year, external, compared to 24 confirmed fatalities in the Strait, a report from the International Maritime Organization said in September.
Eighteen cargo ships have been struck in the past 10 weeks along the shipping route off the coasts of Romania and Bulgaria, both Nato member countries.
"All these incidents come within the context of Russia's war of aggression against Ukraine," Dan said.
"We cannot fail to observe and condemn the fact that the frequency of these events has been increasing significantly since the summer of this year," he added.
Later on Saturday, a Romanian F-16 warplane shot down a drone in the country's airspace over the Black Sea, the defence ministry said. Romania, which shares a 614-km (381-mile) land border with Ukraine, began shooting down drones that entered its territory earlier this year.
The Romanian secret service also said that this week alone they had foiled several Kremlin plots against weapons factories and military airbases.
Dan said Romania was in "permanent contact" with Nato at both political and military levels as it confronts these attacks in its waters.
Ukraine has repeatedly accused Moscow of attacking cargo ships in the region, while Russia has said it is targeting vessels delivering weapons and dual-use cargo to Ukrainian ports.
Russia has been accused of being behind a recent increase in sabotage attempts and cyber-attacks against defence-related and infrastructure facilities across Europe.
In September, a man appeared in court accused of planning to "torch" UK drone factories on behalf of Russia's intelligence services in an alleged sabotage plot.
Germany blamed Russia for a drone attack at Leipzig's airport in August, and Estonia has also accused Moscow of being behind an attempted arson attack at a drone factory in November.
Earlier this month UK Prime Minister Andy Burnham said it was "almost certain" that Russia had been behind a cyber-attack on Britain's energy sector in June.
Britain has since sanctioned what is known as Centre 16, a Russian intelligence (FSB) unit which it believes was behind the attack.
The same FSB unit is believed by the UK and EU to have been behind an offensive cyber-operation against Poland's energy grid in December 2025.
Had that attack been successful, it could have left some 500,000 Poles without electricity in the middle of winter, according to the UK government.
Hybrid warfare or hybrid attacks are loose terms which tend to describe non-military methods, for example cyberattacks, sabotage or misinformation, designed to exert pressure and destabilise an adversary.
These are quite often employed using proxies, but Russia always denies involvement in such attacks despite growing evidence to the contrary.
EU president António Costa strongly condemned what he called "Russian drone attacks targeting commercial vessels in Romania's territorial waters".
Posting on X, Costa said "these reckless actions pose a serious threat to maritime security and freedom".
He stressed that EU leaders had "made clear that Russia must agree to safe passage for civilian vessels in the Black Sea".
On Friday, foreign ministers from eight countries - including the UK, France and Germany - called for an immediate ceasefire against marine traffic in the Black Sea carrying grain exports and agreed to co-ordinate closely to ensure "that vital agricultural products reach global markets".
The Kremlin has previously rejected calls by European nations and the US for a naval ceasefire in the region, also blaming Ukraine for attacking Russian merchant ships there.
Additional reporting by Nick Thorpe
Related topics
- Published2 days ago`,
    bodyJa: `Romania accuses Russia of attacking three cargo ships in Nato country's waters
- Published
Russia is to blame for Friday's drone attacks on three cargo ships off the coast of Romania, the Nato country's president has said amid growing concern across Europe over Russian attacks against countries backing Ukraine.
In a statement on Saturday, President Nicușor Dan said that, based on their flight paths, there "is no doubt" that the drones responsible were launched from Crimea, the Ukrainian peninsula Russia occupied in 2014.
Russia - which launched a full-scale invasion of its neighbour in February 2022 - has denied targeting merchant shipping in the area.
Romanian officials said Friday's attack on the cargo ships in the western Black Sea, close to the border with Ukraine, came in three waves - one in the morning and two more in the afternoon.
Ukraine strikes Russian bridge to Crimea, Russia says
- Published11 hours ago
Russia accused of using AI to lure foreigners into Ukraine war
- Published2 days ago
According to reports, the Turkish captain of one of the ships is still missing at sea. The first engineer reported seeing him jump overboard, to escape a blaze.
The Black Sea is now the deadliest shipping route in the world, outstripping the risks seafarers face in the Strait of Hormuz, according to the Financial Times, external. The route is an important lifeline for Ukraine grain and other exports.
Dozens of sailors have been killed in the Black Sea and Sea of Azov this year, external, compared to 24 confirmed fatalities in the Strait, a report from the International Maritime Organization said in September.
Eighteen cargo ships have been struck in the past 10 weeks along the shipping route off the coasts of Romania and Bulgaria, both Nato member countries.
"All these incidents come within the context of Russia's war of aggression against Ukraine," Dan said.
"We cannot fail to observe and condemn the fact that the frequency of these events has been increasing significantly since the summer of this year," he added.
Later on Saturday, a Romanian F-16 warplane shot down a drone in the country's airspace over the Black Sea, the defence ministry said. Romania, which shares a 614-km (381-mile) land border with Ukraine, began shooting down drones that entered its territory earlier this year.
The Romanian secret service also said that this week alone they had foiled several Kremlin plots against weapons factories and military airbases.
Dan said Romania was in "permanent contact" with Nato at both political and military levels as it confronts these attacks in its waters.
Ukraine has repeatedly accused Moscow of attacking cargo ships in the region, while Russia has said it is targeting vessels delivering weapons and dual-use cargo to Ukrainian ports.
Russia has been accused of being behind a recent increase in sabotage attempts and cyber-attacks against defence-related and infrastructure facilities across Europe.
In September, a man appeared in court accused of planning to "torch" UK drone factories on behalf of Russia's intelligence services in an alleged sabotage plot.
Germany blamed Russia for a drone attack at Leipzig's airport in August, and Estonia has also accused Moscow of being behind an attempted arson attack at a drone factory in November.
Earlier this month UK Prime Minister Andy Burnham said it was "almost certain" that Russia had been behind a cyber-attack on Britain's energy sector in June.
Britain has since sanctioned what is known as Centre 16, a Russian intelligence (FSB) unit which it believes was behind the attack.
The same FSB unit is believed by the UK and EU to have been behind an offensive cyber-operation against Poland's energy grid in December 2025.
Had that attack been successful, it could have left some 500,000 Poles without electricity in the middle of winter, according to the UK government.
Hybrid warfare or hybrid attacks are loose terms which tend to describe non-military methods, for example cyberattacks, sabotage or misinformation, designed to exert pressure and destabilise an adversary.
These are quite often employed using proxies, but Russia always denies involvement in such attacks despite growing evidence to the contrary.
EU president António Costa strongly condemned what he called "Russian drone attacks targeting commercial vessels in Romania's territorial waters".
Posting on X, Costa said "these reckless actions pose a serious threat to maritime security and freedom".
He stressed that EU leaders had "made clear that Russia must agree to safe passage for civilian vessels in the Black Sea".
On Friday, foreign ministers from eight countries - including the UK, France and Germany - called for an immediate ceasefire against marine traffic in the Black Sea carrying grain exports and agreed to co-ordinate closely to ensure "that vital agricultural products reach global markets".
The Kremlin has previously rejected calls by European nations and the US for a naval ceasefire in the region, also blaming Ukraine for attacking Russian merchant ships there.
Additional reporting by Nick Thorpe
Related topics
- Published2 days ago`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/ck1wrwzzd1vxo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-19T16:20:25+00:00",
    category: "エネルギー",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/0da7/live/b6d4dbf0-fbbd-11f1-9370-d5018922a27d.jpg",
    readTime: 10,
  },
  {
    id: "ukraine-says-it-has-identified-suspect-i-f3310ff6",
    title: "Ukraine says it has identified suspect in Kyiv car bomb that killed senior general",
    titleJa: "Ukraine says it has identified suspect in Kyiv car bomb that killed senior general",
    summaryJa: "Ukrainian officials have not released the name of the man they want to charge in absentia with terrorism offences.",
    bodyOriginal: `Ukraine says it has identified suspect in Kyiv car bomb that killed senior general
- Published
Ukraine says it has identified the suspect of a car bomb which killed a top general in the capital Kyiv last week.
Ukraine's security service SBU said he was a 66-year-old "native of Russia", who had taken the car to Kyiv before the attack and fled the country before the blast.
The attack, which killed two other senior military officials as well as the car's driver, was part of a Russian "trap", the SBU said.
"Since the perpetrator is hiding abroad, measures are under way to bring him to justice," the SBU said on Telegram. It has not released the man's name. Russia has not yet responded.
After the car bomb on 11 December, the Ukrainian president said the suspect was a "retired" military officer with "no connection to the war, but numerous ties to Russia".
By the time of the attack, the man had already left Ukraine - first to Poland and then to Belarus, Volodymyr Zelensky said on Telegram at the time.
Brig Gen Serhiy Sirchenko, Lt Col Bogdan Kalyniuk and Maj Viktor Romaniuk were the three military figures killed in the attack.
The Ukrainian security service is carrying out the investigation alongside the police and city prosecutors.
The suspect was a native of the Tomsk region of Russia, "who resided in Myrnohrad, Donetsk region, and worked for Russian intelligence agencies", the SBU said, without giving other details. Ukrainian media say he has Russian and Ukrainian citizenship.
He had brought the car to Ukraine and registered it under his name in the run up to the attack, the SBU said, and later taken it to Kyiv "following instructions from his handler in Russia".
The secret service said Moscow had created an elaborate trap comprising of personal invitations to a "fictitious international forum dedicated to the defence industry".
The senior servicemen were lured into the rigged car under the guise of being transferred to the event venue.
The vehicle had been fitted with an audio monitoring device and a GSM module so that Russian intelligence could track and detonate it remotely.
Earlier this month, Ukrainian and Polish authorities said they had uncovered a sabotage network preparing a series of attacks against Ukrainian military personnel in Ukraine and the rest of Europe.
In Russia, several high-ranking military figures have been targeted in the past few years, although Ukraine's security services rarely admit involvement in attacks.
Russia launched a full-scale invasion of Ukraine in February 2022.`,
    bodyJa: `Ukraine says it has identified suspect in Kyiv car bomb that killed senior general
- Published
Ukraine says it has identified the suspect of a car bomb which killed a top general in the capital Kyiv last week.
Ukraine's security service SBU said he was a 66-year-old "native of Russia", who had taken the car to Kyiv before the attack and fled the country before the blast.
The attack, which killed two other senior military officials as well as the car's driver, was part of a Russian "trap", the SBU said.
"Since the perpetrator is hiding abroad, measures are under way to bring him to justice," the SBU said on Telegram. It has not released the man's name. Russia has not yet responded.
After the car bomb on 11 December, the Ukrainian president said the suspect was a "retired" military officer with "no connection to the war, but numerous ties to Russia".
By the time of the attack, the man had already left Ukraine - first to Poland and then to Belarus, Volodymyr Zelensky said on Telegram at the time.
Brig Gen Serhiy Sirchenko, Lt Col Bogdan Kalyniuk and Maj Viktor Romaniuk were the three military figures killed in the attack.
The Ukrainian security service is carrying out the investigation alongside the police and city prosecutors.
The suspect was a native of the Tomsk region of Russia, "who resided in Myrnohrad, Donetsk region, and worked for Russian intelligence agencies", the SBU said, without giving other details. Ukrainian media say he has Russian and Ukrainian citizenship.
He had brought the car to Ukraine and registered it under his name in the run up to the attack, the SBU said, and later taken it to Kyiv "following instructions from his handler in Russia".
The secret service said Moscow had created an elaborate trap comprising of personal invitations to a "fictitious international forum dedicated to the defence industry".
The senior servicemen were lured into the rigged car under the guise of being transferred to the event venue.
The vehicle had been fitted with an audio monitoring device and a GSM module so that Russian intelligence could track and detonate it remotely.
Earlier this month, Ukrainian and Polish authorities said they had uncovered a sabotage network preparing a series of attacks against Ukrainian military personnel in Ukraine and the rest of Europe.
In Russia, several high-ranking military figures have been targeted in the past few years, although Ukraine's security services rarely admit involvement in attacks.
Russia launched a full-scale invasion of Ukraine in February 2022.`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/cm62p2r1109wo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-19T15:59:59+00:00",
    category: "自動車",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/0990/live/75b8f320-fbba-11f1-8aa7-cd9aa2e3332e.jpg",
    readTime: 6,
  },
  {
    id: "wired-headphones-and-digital-cameras-are-bdfb9500",
    title: "Wired headphones and digital cameras are topping wish lists again. Why the retro tech comeback is just beginning.",
    titleJa: "Wired headphones and digital cameras are topping wish lists again. Why the retro tech comeback is just beginning.",
    summaryJa: "78% of Gen Z shoppers want nostalgic, screen-free gifts this holiday. Here’s why we’re returning to retro devices and analog everything.",
    bodyOriginal: `78% of Gen Z shoppers want nostalgic, screen-free gifts this holiday. Here’s why we’re returning to retro devices and analog everything.`,
    bodyJa: `78% of Gen Z shoppers want nostalgic, screen-free gifts this holiday. Here’s why we’re returning to retro devices and analog everything.`,
    source: "MarketWatch",
    sourceUrl: "https://www.marketwatch.com/story/wired-headphones-and-digital-cameras-are-topping-wish-lists-again-why-the-retro-tech-comeback-is-just-beginning-5d2bd736?mod=mw_rss_topstories",
    publishedAt: "2026-12-19T15:13:00+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.mktw.net/im-27939126",
    readTime: 2,
  },
  {
    id: "congress-could-take-another-crack-at-imp-73db374b",
    title: "Congress could take another crack at improving the U.S. retirement savings system via 'Secure 3.0.' Here’s what may be on the table",
    titleJa: "Congress could take another crack at improving the U.S. retirement savings system via 'Secure 3.0.' Here’s what may be on the table",
    summaryJa: "Congress could revisit retirement savings in its next session, with proposals on plan access, auto-IRAs, rollovers and emergency savings, among others.",
    bodyOriginal: `A fresh round of changes aimed at improving the nation's retirement savings system could be on the agenda in the next session of Congress.
With Democrats poised to take control of both the House and Senate in January, two longtime backers of retirement savings legislation are in line to lead the tax-writing committees that would consider many of the proposals: Rep. Richard Neal, D-Mass., will chair the House Ways and Means Committee, and Sen. Ron Wyden, D-Ore., is expected to be chairman of the Senate Finance Committee.
Retirement savings policy is an area that historically has drawn bipartisan support. Two sweeping pieces of retirement savings legislation enacted in recent years — the Secure Act of 2019 and Secure 2.0 in 2022 — passed with overwhelming support from both parties.
Among other things, the laws raised the age at which retirees must begin taking required minimum distributions from retirement accounts, expanded access to workplace retirement plans for part-time workers and boosted catch-up contribution limits for certain older savers.
Ryan Carey, a spokesman for Wyden, said the senator is "hopeful and optimistic that Democrats and Republicans can work together on another package of retirement savings policies in the coming Congress."
The timing is right to start thinking about the next iteration of changes that are necessary for the system.Shai AkabasSenior vice president of economic policy and chief economist for the Bipartisan Policy Center
Enough time has passed to evaluate what Secure 2.0 accomplished and where gaps remain, said Shai Akabas, senior vice president of economic policy and chief economist for the Bipartisan Policy Center, a think tank.
"The timing is right to start thinking about the next iteration of changes that are necessary for the system," Akabas said.
While the legislative timeline and the scope of a possible Secure 3.0 remain uncertain, here's a look at a few of the key proposals that could be part of it.
Improving access to retirement savings plans is a top goal
To retirement policy experts, one of the biggest shortcomings of the U.S. retirement savings system is access to an employer-sponsored plan.
Workers are far more likely to save when their employer offers a plan: About 90% of workers with access to a 401(k) or similar plan said they were saving for retirement, compared with 53% of workers whose employers didn't offer one, according to a Transamerica Center for Retirement Studies report released in October.
Some of the changes brought about by the original Secure Act and Secure 2.0 were aimed at improving access to retirement savings plans. Yet as of March about 35 million private-sector workers — 28% — still lacked access to a plan through their jobs, according to the Bureau of Labor Statistics, down from 32% in 2018.
Other research puts that figure much higher: An estimated 55 million private-sector workers didn't have access to an employer plan as of December 2024, according to a September analysis of Census Bureau data by the Economic Innovation Group, a think tank.
Secure 2.0 generally required newly created 401(k) and 403(b) plans to automatically enroll new employees. However, companies aren't required to create those plans in the first place. Experts say Congress could do more to address that coverage gap.
"If you want to improve access, there are two ways you can do it. You can either ask employers to facilitate [individual retirement account] contributions, or you can ask employers to open a plan," said Fiona Greig, global head of policy and research at Vanguard, which released a paper in November detailing what the mutual fund giant would like to see in any new round of retirement legislation.
"If you work for a company that does not offer a plan, or you work for a company that has a plan for which you are not eligible, we are recommending that the [company] facilitate payroll deductions into an IRA for those workers," Greig said.
Interest in auto-enrollment in IRAs
There's a precedent for that idea: Seventeen state legislatures have adopted so-called auto-IRA programs, which generally require all but the smallest employers to either offer a 401(k) or facilitate enrolling their workers in IRAs — typically the Roth version — through payroll deductions.
Neal, the next Ways and Means chairman, who was also an architect of both Secure laws, has introduced versions of auto-IRA legislation for nearly two decades. Some experts say they hope it is revived in the next Congress.
"We would love to see [either] that exact bill or a form of that bill passed under a Secure 3.0 package," said Will Hansen, chief government affairs officer of the American Retirement Association, a trade group for retirement plan professionals. He is also executive director of the Plan Sponsor Council of America, which is part of the association.
President Donald Trump also addressed the issue in an April executive order, asking the Treasury Department to develop legislative recommendations to expand access for workers without a retirement plan through their jobs. Trump's order also directed the agency to set up a website by Jan. 1 to help those workers find low-cost IRAs that accept the federal Saver's Match — a Secure 2.0 creation intended to bolster retirement savings among lower- and moderate-income workers.
"I think that is a step in the right direction, but there's a lot more that can only be done legislatively, and so we're awaiting [Treasury's] legislative recommendations," Akabas said.
The agency did not respond to a CNBC email asking for a timeline.
A bipartisan bill currently in both the House and Senate, called the Retirement Savings for Americans Act, takes a different route to expanding coverage. It would establish a federally administered retirement savings program for workers who lack access to a workplace retirement plan, including independent contractors. It would feature auto-enrollment and government contributions for qualifying workers.
Current bipartisan bills may be reintroduced
Other bipartisan measures, a sampling of which are below, in the current Congress may also offer clues about what a third Secure Act could include. Of course, they all would need to be reintroduced once the next Congress convenes.
- The Helping Young Americans Save for Retirement Act would lower the age at which employers must allow eligible workers to participate in 401(k) plans from 21 to 18 years old.
- The Retirement Rollover Flexibility Act would allow savers to roll money from eligible Roth IRAs into Roth accounts in workplace retirement plans — something generally prohibited under current law.
- The Auto Reenroll Act of 2025 would make it easier for employers to periodically automatically re-enroll workers who previously opted out of their workplace retirement plan. Workers could still opt out again.
- The Emergency Savings Enhancement Act would build on a Secure 2.0 provision that allows employers to offer emergency savings accounts linked to retirement plans. The bill would double the contribution limit to $5,000 from $2,500 and would broaden employee eligibility.
- The Charity Parity Act would allow individuals age 70½ or older to make qualified charitable distributions directly from 401(k)s. Currently, such tax-free distributions, which can count toward required minimum distributions, are only allowed from IRAs.
"Private-sector retirement security policy has traditionally been a very bipartisan area for federal policymakers, and I think it continues to be so," Akabas said. "In this era of divided government, there will be a desire from both parties to look for places where they can get easy wins, and this is as ripe as any."`,
    bodyJa: `A fresh round of changes aimed at improving the nation's retirement savings system could be on the agenda in the next session of Congress.
With Democrats poised to take control of both the House and Senate in January, two longtime backers of retirement savings legislation are in line to lead the tax-writing committees that would consider many of the proposals: Rep. Richard Neal, D-Mass., will chair the House Ways and Means Committee, and Sen. Ron Wyden, D-Ore., is expected to be chairman of the Senate Finance Committee.
Retirement savings policy is an area that historically has drawn bipartisan support. Two sweeping pieces of retirement savings legislation enacted in recent years — the Secure Act of 2019 and Secure 2.0 in 2022 — passed with overwhelming support from both parties.
Among other things, the laws raised the age at which retirees must begin taking required minimum distributions from retirement accounts, expanded access to workplace retirement plans for part-time workers and boosted catch-up contribution limits for certain older savers.
Ryan Carey, a spokesman for Wyden, said the senator is "hopeful and optimistic that Democrats and Republicans can work together on another package of retirement savings policies in the coming Congress."
The timing is right to start thinking about the next iteration of changes that are necessary for the system.Shai AkabasSenior vice president of economic policy and chief economist for the Bipartisan Policy Center
Enough time has passed to evaluate what Secure 2.0 accomplished and where gaps remain, said Shai Akabas, senior vice president of economic policy and chief economist for the Bipartisan Policy Center, a think tank.
"The timing is right to start thinking about the next iteration of changes that are necessary for the system," Akabas said.
While the legislative timeline and the scope of a possible Secure 3.0 remain uncertain, here's a look at a few of the key proposals that could be part of it.
Improving access to retirement savings plans is a top goal
To retirement policy experts, one of the biggest shortcomings of the U.S. retirement savings system is access to an employer-sponsored plan.
Workers are far more likely to save when their employer offers a plan: About 90% of workers with access to a 401(k) or similar plan said they were saving for retirement, compared with 53% of workers whose employers didn't offer one, according to a Transamerica Center for Retirement Studies report released in October.
Some of the changes brought about by the original Secure Act and Secure 2.0 were aimed at improving access to retirement savings plans. Yet as of March about 35 million private-sector workers — 28% — still lacked access to a plan through their jobs, according to the Bureau of Labor Statistics, down from 32% in 2018.
Other research puts that figure much higher: An estimated 55 million private-sector workers didn't have access to an employer plan as of December 2024, according to a September analysis of Census Bureau data by the Economic Innovation Group, a think tank.
Secure 2.0 generally required newly created 401(k) and 403(b) plans to automatically enroll new employees. However, companies aren't required to create those plans in the first place. Experts say Congress could do more to address that coverage gap.
"If you want to improve access, there are two ways you can do it. You can either ask employers to facilitate [individual retirement account] contributions, or you can ask employers to open a plan," said Fiona Greig, global head of policy and research at Vanguard, which released a paper in November detailing what the mutual fund giant would like to see in any new round of retirement legislation.
"If you work for a company that does not offer a plan, or you work for a company that has a plan for which you are not eligible, we are recommending that the [company] facilitate payroll deductions into an IRA for those workers," Greig said.
Interest in auto-enrollment in IRAs
There's a precedent for that idea: Seventeen state legislatures have adopted so-called auto-IRA programs, which generally require all but the smallest employers to either offer a 401(k) or facilitate enrolling their workers in IRAs — typically the Roth version — through payroll deductions.
Neal, the next Ways and Means chairman, who was also an architect of both Secure laws, has introduced versions of auto-IRA legislation for nearly two decades. Some experts say they hope it is revived in the next Congress.
"We would love to see [either] that exact bill or a form of that bill passed under a Secure 3.0 package," said Will Hansen, chief government affairs officer of the American Retirement Association, a trade group for retirement plan professionals. He is also executive director of the Plan Sponsor Council of America, which is part of the association.
President Donald Trump also addressed the issue in an April executive order, asking the Treasury Department to develop legislative recommendations to expand access for workers without a retirement plan through their jobs. Trump's order also directed the agency to set up a website by Jan. 1 to help those workers find low-cost IRAs that accept the federal Saver's Match — a Secure 2.0 creation intended to bolster retirement savings among lower- and moderate-income workers.
"I think that is a step in the right direction, but there's a lot more that can only be done legislatively, and so we're awaiting [Treasury's] legislative recommendations," Akabas said.
The agency did not respond to a CNBC email asking for a timeline.
A bipartisan bill currently in both the House and Senate, called the Retirement Savings for Americans Act, takes a different route to expanding coverage. It would establish a federally administered retirement savings program for workers who lack access to a workplace retirement plan, including independent contractors. It would feature auto-enrollment and government contributions for qualifying workers.
Current bipartisan bills may be reintroduced
Other bipartisan measures, a sampling of which are below, in the current Congress may also offer clues about what a third Secure Act could include. Of course, they all would need to be reintroduced once the next Congress convenes.
- The Helping Young Americans Save for Retirement Act would lower the age at which employers must allow eligible workers to participate in 401(k) plans from 21 to 18 years old.
- The Retirement Rollover Flexibility Act would allow savers to roll money from eligible Roth IRAs into Roth accounts in workplace retirement plans — something generally prohibited under current law.
- The Auto Reenroll Act of 2025 would make it easier for employers to periodically automatically re-enroll workers who previously opted out of their workplace retirement plan. Workers could still opt out again.
- The Emergency Savings Enhancement Act would build on a Secure 2.0 provision that allows employers to offer emergency savings accounts linked to retirement plans. The bill would double the contribution limit to $5,000 from $2,500 and would broaden employee eligibility.
- The Charity Parity Act would allow individuals age 70½ or older to make qualified charitable distributions directly from 401(k)s. Currently, such tax-free distributions, which can count toward required minimum distributions, are only allowed from IRAs.
"Private-sector retirement security policy has traditionally been a very bipartisan area for federal policymakers, and I think it continues to be so," Akabas said. "In this era of divided government, there will be a desire from both parties to look for places where they can get easy wins, and this is as ripe as any."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/19/secure-3-retirement-congress-2027.html",
    publishedAt: "2026-12-19T14:30:01+00:00",
    category: "金融政策",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    readTime: 10,
  },
  {
    id: "sydney-to-host-william-s-environmental-e-1ace05c7",
    title: "Sydney to host William's environmental Earthshot Prize in 2027",
    titleJa: "Sydney to host William's environmental Earthshot Prize in 2027",
    summaryJa: "The Prince of Wales says the region \"is on the frontline of so many of the challenges our planet faces\".",
    bodyOriginal: `Sydney to host William's environmental Earthshot Prize in 2027
- Published
The Australian city of Sydney has been picked to host next year's Earthshot Prize, the Prince of Wales's award for environmental innovations.
It will be the first time the prize, which was founded by Prince William in 2020 and gives a million pounds to five projects each year, will be hosted in the Pacific region.
The prince said he was "delighted" by the choice of host, adding: "The region is on the frontline of so many of the challenges our planet faces, yet from Indigenous rangers protecting ancient deserts to communities reviving entire ocean ecosystems, people are rising to meet them."
This year's prize-giving ceremony was hosted by Mumbai, India in November.
Among this year's winners was a project protecting marine wildlife in the waters around the small Pacific island nation of Niue.
Prince William announced next year's host city in a short film featuring a number of well-known Australians.
"I am utterly thrilled that you are coming to my home country," singer Kylie Minogue can be seen telling the prince. She previously performed at the Earthshot Prize Award Ceremony in Rio de Janeiro in 2025.
"There have been so many amazing climate solutions and innovations coming out of Australia, we are world leaders," said actress Cate Blanchett. "How wonderful the prize is coming home."
News that Earthshot Prize was heading next to Australia was perhaps one of the worst-kept royal secrets after Prince William was heard telling guests in Mumbai: "Big year next year, Australia!"
There is speculation that his attendance at the award ceremony, likely to be towards the end of next year, could form part of an official trip to Australia.
The Prince and Princess of Wales last visited Australia in 2014 with their eldest son, Prince George, who was then eight months old. The royal couple have not yet taken all three of their children on an overseas royal tour.
It is understood a final decision has not yet been made on an official visit.
Catherine travelled with Prince William to Mumbai for the 2026 Earthshot Prize – the first time she had joined her husband on a visit outside the UK since undergoing treatment for cancer.
Although based in Australia, the award will celebrate work being done across the region.
As well as the project in Niue, another Pacific region project to have previously won the prize was a network of indigenous women who were combining traditional knowledge and digital technology at the Great Barrier Reef.
The Earthshot Prize is aimed at giving budding environmental projects the funding to develop and scale up.
Five million-pound prizes are handed out each year in five different categories, from ocean revival to climate action, inspired by the UN's sustainable development goals.
Previous host cities of the Earthshot Prize have included London, Boston, Singapore and Cape Town.
- Published17 November
- Published17 November
- Published22 October`,
    bodyJa: `Sydney to host William's environmental Earthshot Prize in 2027
- Published
The Australian city of Sydney has been picked to host next year's Earthshot Prize, the Prince of Wales's award for environmental innovations.
It will be the first time the prize, which was founded by Prince William in 2020 and gives a million pounds to five projects each year, will be hosted in the Pacific region.
The prince said he was "delighted" by the choice of host, adding: "The region is on the frontline of so many of the challenges our planet faces, yet from Indigenous rangers protecting ancient deserts to communities reviving entire ocean ecosystems, people are rising to meet them."
This year's prize-giving ceremony was hosted by Mumbai, India in November.
Among this year's winners was a project protecting marine wildlife in the waters around the small Pacific island nation of Niue.
Prince William announced next year's host city in a short film featuring a number of well-known Australians.
"I am utterly thrilled that you are coming to my home country," singer Kylie Minogue can be seen telling the prince. She previously performed at the Earthshot Prize Award Ceremony in Rio de Janeiro in 2025.
"There have been so many amazing climate solutions and innovations coming out of Australia, we are world leaders," said actress Cate Blanchett. "How wonderful the prize is coming home."
News that Earthshot Prize was heading next to Australia was perhaps one of the worst-kept royal secrets after Prince William was heard telling guests in Mumbai: "Big year next year, Australia!"
There is speculation that his attendance at the award ceremony, likely to be towards the end of next year, could form part of an official trip to Australia.
The Prince and Princess of Wales last visited Australia in 2014 with their eldest son, Prince George, who was then eight months old. The royal couple have not yet taken all three of their children on an overseas royal tour.
It is understood a final decision has not yet been made on an official visit.
Catherine travelled with Prince William to Mumbai for the 2026 Earthshot Prize – the first time she had joined her husband on a visit outside the UK since undergoing treatment for cancer.
Although based in Australia, the award will celebrate work being done across the region.
As well as the project in Niue, another Pacific region project to have previously won the prize was a network of indigenous women who were combining traditional knowledge and digital technology at the Great Barrier Reef.
The Earthshot Prize is aimed at giving budding environmental projects the funding to develop and scale up.
Five million-pound prizes are handed out each year in five different categories, from ocean revival to climate action, inspired by the UN's sustainable development goals.
Previous host cities of the Earthshot Prize have included London, Boston, Singapore and Cape Town.
- Published17 November
- Published17 November
- Published22 October`,
    source: "BBC",
    sourceUrl: "https://www.bbc.co.uk/news/articles/c9m2j2kre53po?at_medium=RSS&at_campaign=rss",
    publishedAt: "2026-12-19T13:01:23+00:00",
    category: "貿易",
    imageUrl: "https://ichef.bbci.co.uk/ace/standard/240/cpsprodpb/68f9/live/c6b55a90-fb77-11f1-83aa-1be806eb3ef7.jpg",
    readTime: 7,
  },
  {
    id: "democrats-disagree-on-how-urgently-to-pu-59bdce8c",
    title: "Democrats disagree on how urgently to pursue key issues like Medicare for All, CNBC survey finds",
    titleJa: "Democrats disagree on how urgently to pursue key issues like Medicare for All, CNBC survey finds",
    summaryJa: "A recent CNBC survey shows policy gaps between voters who identify with the Democratic Socialists of America and other Democrats.",
    bodyOriginal: `Voters aligned with the Democratic Socialists of America differ sharply from other Democrats on the urgency of several policy priorities, like Medicare for All, taxing billionaires, abolishing ICE and raising the federal minimum wage, according to new polling data from CNBC's All-America Economic Survey.
The disparities could complicate the job of presumptive House Speaker Hakeem Jeffries, who is expected to take the helm on Jan. 3 with the largest Democratic majority in decades, while contending with a vocal progressive minority seeking to push the party to the left.
"There are a lot of gaps here between the DSA and the non-DSA," said Jay Campbell, partner at Hart Research Associates, the Democratic pollster for the survey. "The far left Democrats are emboldened, and they are speaking of high expectations."
The survey was conducted Dec. 4 through Dec. 8 and captured responses from 217 voters who identified with the DSA, and 211 who were non-DSA Democrats.
Sixty-five percent of DSA-aligned Democrats said Medicare for All was a "crucial" priority in the survey, compared to only 33% of non-DSA Democrats. Fifty-five percent of DSA-aligned Democrats polled said raising corporate taxes was a "crucial" priority for Democrats and 58% said the same of taxing billionaires. Among non-DSA Democrats, just 33% identified raising corporate taxes as crucial and 41% said the same of taxing billionaires.
Similar gaps emerged on other Democratic priorities. Fifty-one percent of DSA-aligned respondents said raising the federal minimum wage to at least $15 an hour was crucial, compared to just 34% of non-DSA Democrats. Fifty-eight percent of DSA Democrats said abolishing Immigration and Customs Enforcement was crucial, while just 33% of other Democrats said the same.
The survey also shows areas of broad agreement among Democrats when considering those who ranked key issues as either "crucial" or "major" priorities.
The gap between DSA-aligned Democrats and other Democrats shrinks to single digits on corporate taxes and to 13 percentage points on raising the federal minimum wage. There's broad agreement on ending the war in Iran, lowering prices and removing tariffs.
The gap also narrows on Medicare for All, the DSA group's top priority.
Ninety-three percent of DSA-affiliated Democrats believe it is a crucial or major issue for the new majority, while 80% of non-DSA Democrats say the same.
"Non-DSA Democrats do believe in Medicare for all. There's a lot of support for that. It's just not as high a priority for them as...corruption and lowering prices," Campbell said. "The question is how long, how patient will DSA Democrats be."
Jeffries will face pressure from the left
Democrats' 260-seat House majority gives Jeffries some cushion. It would take a large group of House progressives to hold up legislative priorities, though anything that does advance out of Congress is subject to a veto from President Donald Trump.
Jeffries, through a spokesperson, did not respond to a request for comment. But he's vowed since the election to keep an "open-door" policy and focus on consensus issues, like bringing down costs and holding the Trump administration accountable.
And even before taking the gavel, Jeffries notched a win earlier this week when a group of seven incoming progressive lawmakers who had withheld support for his speakership — five of whom are DSA members — reversed their position and endorsed him.
But maintaining that support as Democrats begin advancing legislation could be difficult.
Jeffries has publicly said that within their first year in power Democrats would work to raise the minimum wage and cut funding for ICE. But his plans on healthcare differ from some progressives in the caucus.
He's called for reversing Medicaid cuts, restoring enhanced Affordable Care Act tax subsidies that lapsed earlier this year and extending Medicare availability to children. But he's stopped short of endorsing the single-payer system progressives favor.
Other top Democrats expressed optimism that Jeffries could unite the caucus.
"I think Speaker Jeffries is going to be viewed as a uniter, somebody who's bringing our caucus together," Rep. Jim McGovern, D-Mass., who will lead the House Rules Committee next year, told CNBC. "We don't have to agree on every single issue amongst all Democrats. The point is that people need to be listened to, respected, and need to be given an opportunity to make their case."`,
    bodyJa: `Voters aligned with the Democratic Socialists of America differ sharply from other Democrats on the urgency of several policy priorities, like Medicare for All, taxing billionaires, abolishing ICE and raising the federal minimum wage, according to new polling data from CNBC's All-America Economic Survey.
The disparities could complicate the job of presumptive House Speaker Hakeem Jeffries, who is expected to take the helm on Jan. 3 with the largest Democratic majority in decades, while contending with a vocal progressive minority seeking to push the party to the left.
"There are a lot of gaps here between the DSA and the non-DSA," said Jay Campbell, partner at Hart Research Associates, the Democratic pollster for the survey. "The far left Democrats are emboldened, and they are speaking of high expectations."
The survey was conducted Dec. 4 through Dec. 8 and captured responses from 217 voters who identified with the DSA, and 211 who were non-DSA Democrats.
Sixty-five percent of DSA-aligned Democrats said Medicare for All was a "crucial" priority in the survey, compared to only 33% of non-DSA Democrats. Fifty-five percent of DSA-aligned Democrats polled said raising corporate taxes was a "crucial" priority for Democrats and 58% said the same of taxing billionaires. Among non-DSA Democrats, just 33% identified raising corporate taxes as crucial and 41% said the same of taxing billionaires.
Similar gaps emerged on other Democratic priorities. Fifty-one percent of DSA-aligned respondents said raising the federal minimum wage to at least $15 an hour was crucial, compared to just 34% of non-DSA Democrats. Fifty-eight percent of DSA Democrats said abolishing Immigration and Customs Enforcement was crucial, while just 33% of other Democrats said the same.
The survey also shows areas of broad agreement among Democrats when considering those who ranked key issues as either "crucial" or "major" priorities.
The gap between DSA-aligned Democrats and other Democrats shrinks to single digits on corporate taxes and to 13 percentage points on raising the federal minimum wage. There's broad agreement on ending the war in Iran, lowering prices and removing tariffs.
The gap also narrows on Medicare for All, the DSA group's top priority.
Ninety-three percent of DSA-affiliated Democrats believe it is a crucial or major issue for the new majority, while 80% of non-DSA Democrats say the same.
"Non-DSA Democrats do believe in Medicare for all. There's a lot of support for that. It's just not as high a priority for them as...corruption and lowering prices," Campbell said. "The question is how long, how patient will DSA Democrats be."
Jeffries will face pressure from the left
Democrats' 260-seat House majority gives Jeffries some cushion. It would take a large group of House progressives to hold up legislative priorities, though anything that does advance out of Congress is subject to a veto from President Donald Trump.
Jeffries, through a spokesperson, did not respond to a request for comment. But he's vowed since the election to keep an "open-door" policy and focus on consensus issues, like bringing down costs and holding the Trump administration accountable.
And even before taking the gavel, Jeffries notched a win earlier this week when a group of seven incoming progressive lawmakers who had withheld support for his speakership — five of whom are DSA members — reversed their position and endorsed him.
But maintaining that support as Democrats begin advancing legislation could be difficult.
Jeffries has publicly said that within their first year in power Democrats would work to raise the minimum wage and cut funding for ICE. But his plans on healthcare differ from some progressives in the caucus.
He's called for reversing Medicaid cuts, restoring enhanced Affordable Care Act tax subsidies that lapsed earlier this year and extending Medicare availability to children. But he's stopped short of endorsing the single-payer system progressives favor.
Other top Democrats expressed optimism that Jeffries could unite the caucus.
"I think Speaker Jeffries is going to be viewed as a uniter, somebody who's bringing our caucus together," Rep. Jim McGovern, D-Mass., who will lead the House Rules Committee next year, told CNBC. "We don't have to agree on every single issue amongst all Democrats. The point is that people need to be listened to, respected, and need to be given an opportunity to make their case."`,
    source: "CNBC",
    sourceUrl: "https://www.cnbc.com/2026/12/19/democrats-medicare-for-all-priorities-cnbc-survey.html",
    publishedAt: "2026-12-19T13:00:01+00:00",
    category: "テクノロジー",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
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

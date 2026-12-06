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

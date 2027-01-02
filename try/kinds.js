/* One entry for each kind of work. teach and judge: the two ends of the line in the report. ask, like, io, before, good: what the text for ChatGPT says about this kind. good comes from refs/, the rest is written by hand. Made by site-build/round27/kinds.py */
const KINDS = {
"teamwork": {
"name": "Cross-team work",
"teach": "Show it a plan that worked, and who owns what",
"judge": "Settle which team's work goes first",
"ask": "Which piece of work between teams do you do again and again?",
"like": [
"a weekly check-in between teams",
"a plan split into tasks",
"a handover from one team to the next"
],
"io": "notes from three teams in, one task list with owners out",
"before": "it goes to the teams",
"good": [
"Every task has exactly one person's name, a date, and a 'done when' you can answer yes or no.",
"Every task lists what blocks it, or says 'none, can start now'.",
"Teams on track share one line; only teams in trouble get their own lines, each with an ask.",
"For each handover, the hours of the person taking the work were checked too.",
"Avoid giving a task to two people or to 'the team', so that nobody really owns it."
]
},
"roadmap": {
"name": "Roadmap and strategy",
"teach": "Tell it your goals, and what you say no to",
"judge": "Decide what won't be built",
"ask": "Which piece of roadmap work do you do again and again?",
"like": [
"a list of new ideas to rank",
"a quarterly roadmap update",
"a page on what is not planned, and why"
],
"io": "a list of requests in, a ranked roadmap on one page out",
"before": "the team sees it",
"good": [
"Every item sits under one outcome; items that fit none are flagged or cut.",
"Every score shows its inputs; an item with a missing input says 'unscored'.",
"Every parked item has a reason and a review date, every declined one a reason.",
"Only 'Now' items carry firm dates; 'Later' items show a direction, no date.",
"Avoid moving an item up because a big customer or a boss pushed, with no inputs written down."
]
},
"comms": {
"name": "Clear writing",
"teach": "Show it two texts you're proud of",
"judge": "Read it as the reader would, then send it",
"ask": "Which text do you write again and again?",
"like": [
"a weekly progress update",
"a decision on one page",
"a message that brings bad news"
],
"io": "rough notes in, one short update out",
"before": "you send it",
"good": [
"The first sentence alone tells the reader the main point.",
"The ask names who, what and by when, or the text says 'no action needed'.",
"Bad news stands in the headline, not between two pieces of good news.",
"No paragraph ends with a sentence that only repeats or praises what it just said.",
"Avoid three paragraphs of background before the one sentence that mattered."
]
},
"stakeholders": {
"name": "Aligning people",
"teach": "Tell it who must agree, and what each one fears",
"judge": "Talk to the people, and feel when it's a yes",
"ask": "Which yes from other people do you need again and again?",
"like": [
"a plan that several teams must accept",
"a hard talk with someone who says no",
"notes on what was agreed"
],
"io": "names and what each one wants in, one page to prepare the talks out",
"before": "the first talk",
"good": [
"Everyone who can block has a tactic of their own, more than 'have a chat'.",
"Each person is asked for one specific thing, not for 'support'.",
"Your opening offer, your stopping point and your hard limit are written down before the talk.",
"Each decision shows why it was made and who carries it out by when.",
"Avoid going to the strongest opponent first, before the people they listen to are on board."
]
},
"metrics": {
"name": "Deciding with data",
"teach": "Tell it which numbers matter, and why",
"judge": "Say what you will do about it",
"ask": "Which question do you answer with numbers again and again?",
"like": [
"how last week went",
"why a number moved",
"whether a test really won"
],
"io": "a table of weekly numbers in, one page with the cause and a next step out",
"before": "others act on it",
"good": [
"No number stands alone: each shows its period and what it is compared with.",
"The cause has a data point behind it and one rival cause that was checked.",
"A test ran two full weeks or more and reached its planned size before anyone named a winner.",
"The page ends in an action with an owner and a date.",
"Avoid peeking at a test each day and stopping it on the first day it looks like a win."
]
},
"customer": {
"name": "User insight",
"teach": "Tell it what you want to learn, and from whom",
"judge": "Hear what people mean, not only what they say",
"ask": "Which piece of user insight do you work on again and again?",
"like": [
"notes from user interviews",
"comments from a survey",
"reviews that people write online"
],
"io": "ten interview notes in, five findings with quotes out",
"before": "the team builds on it",
"good": [
"No question starts with 'would you' or already contains the hoped-for answer.",
"Every theme shows its count, such as 3 of 8 people, and at least one exact quote.",
"Every finding says whether it rests on something people did or only on an opinion.",
"Beliefs that the talks disproved stand in plain sight, not in an appendix.",
"Avoid counting polite agreement with your idea as proof that people need it."
]
},
"ai": {
"name": "AI fluency",
"teach": "Give it the background, and one good example",
"judge": "Spot what sounds right and isn't",
"ask": "Which job would you like an AI to do your way, again and again?",
"like": [
"a weekly chore turned into fixed steps",
"a check of what an AI wrote",
"a long guide turned into short rules"
],
"io": "a guide and one good example in, a finished draft with its checks out",
"before": "you use it",
"good": [
"The AI got at least one finished example to follow, not only a description.",
"Every step of the plan names the result that shows it worked.",
"Where two sources disagreed, the AI showed both and asked instead of picking one.",
"No step says 'to be decided' or 'handle special cases' without saying how.",
"Avoid pasting in every document you have, so that the AI loses track of the task."
]
},
"prd": {
"name": "Product specs",
"teach": "Tell it the problem, and who has it",
"judge": "Decide what the first version leaves out",
"ask": "Which spec do you write again and again?",
"like": [
"a new feature on one page",
"a change to something that exists",
"a list of checks for the builders"
],
"io": "notes and user quotes in, a two-page spec out",
"before": "the builders start",
"good": [
"Goals name a change for users with a number, not a feature that gets built.",
"Every must-have has a check for the normal case and one for when it goes wrong.",
"Three to five things are named as not in this version, each with a reason.",
"Anything not proven is marked as an assumption, and blocking questions are marked as such.",
"Avoid calling every wish a must-have, so that the first version can't be cut down."
]
},
"sql": {
"name": "SQL",
"teach": "Say what one row means, and where the traps are",
"judge": "Know if that number can be true",
"ask": "Which question do you ask the database again and again?",
"like": [
"weekly sales numbers",
"how many customers came back",
"a list for another team"
],
"io": "a question and two sample tables in, a query and its result out",
"before": "you share the number",
"good": [
"It is written down what one row of the result stands for.",
"Each column is named; there is no 'select everything'.",
"Row counts before and after the joins were compared, and nothing was counted twice.",
"Guesses about tables or columns are listed, and so is how empty values are treated.",
"Avoid joining orders to order lines and then adding up the order total once per line."
]
},
"dashboards": {
"name": "Dashboards",
"teach": "Say who opens it, and what they decide with it",
"judge": "Pick the one number they must see first",
"ask": "Which dashboard do you build or update again and again?",
"like": [
"weekly sales on one page",
"the health of a product",
"a page for the Monday meeting"
],
"io": "an Excel file in, one page with key numbers and charts out",
"before": "people open it",
"good": [
"Every number shows last period or a target next to it.",
"The formula of each key number can be read on the page itself.",
"Row values and the grand total match a small sample worked out by hand.",
"Good and bad can be told apart without seeing red and green.",
"Avoid forcing a total of unique customers to equal the sum of its rows, when people repeat."
]
},
"partnering": {
"name": "Working with teams",
"teach": "Show it how your teams ask, and what they mean",
"judge": "Agree with the team what really counts",
"ask": "Which request from other teams do you get again and again?",
"like": [
"a vague question about numbers",
"a number two teams count differently",
"one update for several teams"
],
"io": "a vague mail in, one clear question and how to count it out",
"before": "the work begins",
"good": [
"The request is now one question with a thing to count, a group and a period.",
"The team confirmed the definition in writing before the work began.",
"Each ask to another team names the thing, the reason and the date.",
"A corrected number shows old value, new value, the cause and which decisions it touches.",
"Avoid starting to pull data on 'how are we doing?' without asking what they will decide."
]
},
"findings": {
"name": "Explaining findings",
"teach": "Show it a finding that people really acted on",
"judge": "Say how sure you are, and what it means",
"ask": "Which finding do you explain again and again?",
"like": [
"the result of an analysis",
"a chart for managers",
"one sentence for the weekly meeting"
],
"io": "a table and your notes in, one page with one chart out",
"before": "managers see it",
"good": [
"Each chart title says what was found, not just what was measured, and bars start at zero.",
"Each percentage comes with its base and period, such as 12 of 80 orders in May.",
"It says how sure the finding is and what the data can't show.",
"The key sentence has one number, and someone outside the team can repeat it.",
"Avoid telling the method in the order you did it, so the finding only comes on page five."
]
},
"kpis": {
"name": "Defining metrics",
"teach": "Tell it what the team is trying to reach",
"judge": "Choose the number you will stand behind",
"ask": "Which numbers do you have to define again and again?",
"like": [
"the key numbers of a team",
"how a number is counted",
"a target for the next quarter"
],
"io": "a goal and a list of numbers in, one card for each number out",
"before": "the team uses it",
"good": [
"Two people counting from the written definition get the same number.",
"For each number the team can say what it would do differently if it dropped.",
"Most numbers are rates or ratios, not totals that can only go up.",
"Each alarm has an owner and a first action.",
"Avoid changing what counts as 'active' midway and then comparing the new rate with the old one."
]
},
"python": {
"name": "Python or R",
"teach": "Show it a clean file, and a messy one",
"judge": "Know whether the result makes sense",
"ask": "Which analysis do you run again and again?",
"like": [
"cleaning a messy file",
"charts from a table",
"a report that repeats every month"
],
"io": "a messy CSV file in, a clean table and two charts out",
"before": "you use the result",
"good": [
"Row counts before and after cleaning are shown, and every missing row is explained.",
"Mean and median stand side by side wherever money or time per person is reported.",
"Every 'this is higher' comes with group sizes, a range, and how many comparisons were tried.",
"A forecast is a range, such as 10,000 to 12,000, never one exact figure.",
"Avoid deleting odd values automatically, when they are often your biggest customers."
]
},
"warehouse": {
"name": "Data warehouse",
"teach": "Tell it what your tables really hold",
"judge": "Say who may see which data",
"ask": "Which piece of data work do you do again and again?",
"like": [
"a page that explains a table",
"loading a new file",
"finding the right table for a question"
],
"io": "a sample table in, one page that explains it out",
"before": "others use the table",
"good": [
"Each table note says what one row is, who owns it, and how often it updates.",
"The same load can run twice and the row count stays the same.",
"Changed and deleted records are carried over too, not only new ones.",
"An alarm fires when the table is late or its row count jumps, and a named person gets it.",
"Avoid matching only the grand totals of two systems, where opposite errors cancel each other out."
]
},
"dbt": {
"name": "Data modeling",
"teach": "Tell it what one row must stand for",
"judge": "Decide what the others can rely on",
"ask": "Which table do you build or check again and again?",
"like": [
"a table that others reuse",
"tests that catch bad data",
"a check of what a change would break"
],
"io": "two raw tables in, one clean table with its tests out",
"before": "others build on it",
"good": [
"The key is unique and never blank, and a test proves it on every run.",
"No step pulls all columns, each column kept is named and described.",
"Totals match the source system for the same dates, or the gap is explained in writing.",
"For a failed run, the cause is shown by evidence and at least one other cause is ruled out.",
"Avoid linking two tables many-to-many, so revenue is counted several times and looks plausible."
]
},
"launch_team": {
"name": "Cross-team work",
"teach": "Show it your last launch, and what went late",
"judge": "Call it: ready, or not yet",
"ask": "Which piece of a launch do you do again and again?",
"like": [
"one update for each team",
"a list of who is late",
"a check before launch day"
],
"io": "status notes from four teams in, one page with what blocks the launch out",
"before": "the teams get it",
"good": [
"No blocker belongs to 'the team', each has one name and one date.",
"Every 'ready' points to something finished that can be opened or seen.",
"A conditional go lists the exact conditions and the hour they must be met.",
"The way back if it goes wrong was tried out, and a check two hours after launch is booked.",
"Avoid keeping the status green until the week before, when yellow early leaves room to act."
]
},
"mkt_measure": {
"name": "Measuring results",
"teach": "Tell it your targets, and which numbers to trust",
"judge": "Say what to do with the budget next",
"ask": "Which results do you report again and again?",
"like": [
"weekly results of all channels",
"the end of a campaign",
"a monthly page for your boss"
],
"io": "numbers from three channels in, one page with what worked out",
"before": "your boss gets it",
"good": [
"Every figure stands beside last period and target, with a status.",
"No percent without the counts behind it, so 5 to 7 is never just 'up 40%'.",
"People still in a trial or open period are shown as pending, not as lost.",
"The outlook is a range, marked low confidence when built on fewer than 12 data points.",
"Avoid dividing the full month's spend by sales that only cover part of the month."
]
},
"revenue": {
"name": "Bringing in revenue",
"teach": "Tell it how a deal is counted at your place",
"judge": "Decide which channel gets the money",
"ask": "Which link between marketing and sales do you show again and again?",
"like": [
"which channel brought in deals",
"ad claims against real sales",
"new contacts sorted for sales"
],
"io": "a list of deals and campaigns in, one table by channel out",
"before": "the budget meeting",
"good": [
"Sales claimed by several ad systems are listed side by side and never added together.",
"Each figure carries its source and its dates, such as 'paid orders, 1 to 30 November'.",
"Searches for your own brand name are split from all other searches.",
"A contact passed to sales fits the customer profile and also showed interest in buying.",
"Avoid cutting a channel because 'direct' or brand search took the credit for its work."
]
},
"campaigns": {
"name": "Campaign planning",
"teach": "Give it the goal, the audience and last year's plan",
"judge": "Pick the message you'd put your name on",
"ask": "Which piece of a campaign do you plan again and again?",
"like": [
"the brief for a campaign",
"the calendar with all pieces",
"a list of ad ideas to test"
],
"io": "a goal and a budget in, a one-page brief and a calendar out",
"before": "the team starts",
"good": [
"The goal has one main number and a date, and each channel is tied to it.",
"Every calendar row has an owner, a due date and the piece it waits for.",
"Each test names its guess, its smallest useful gain and when it stops.",
"No ad version is called the winner before about 30 sales or sign-ups per version.",
"Avoid starting the ads before the page they lead to is live and its counting is tested."
]
},
"writing": {
"name": "Writing",
"teach": "Show it three texts that sound like you",
"judge": "Cut what you would never say",
"ask": "Which text do you write again and again?",
"like": [
"a weekly email to customers",
"a web page that sells",
"a check of a text by someone else"
],
"io": "notes on an offer in, one finished email out",
"before": "it goes out",
"good": [
"One action is asked for, and the button says what the reader gets.",
"No line could stand unchanged on a rival's page.",
"A limit in the offer, such as 'on yearly plans', stands in the headline too, not in a footnote.",
"'Best', 'fastest' and 'only' appear with proof beside them or not at all.",
"Avoid swapping the author's own plain words for smoother ones and losing their voice."
]
},
"sales_support": {
"name": "Helping sales",
"teach": "Tell it what buyers really ask",
"judge": "Judge if a seller would say it out loud",
"ask": "Which help for sales do you make again and again?",
"like": [
"a one-page sheet on your offer",
"a sheet on a rival",
"answers to common doubts"
],
"io": "product notes in, a one-page sheet for a seller out",
"before": "a seller uses it",
"good": [
"It fits one page, and a seller finds the answer within seconds during a call.",
"Each fact about a rival has a source and a date, prices checked within three months.",
"Spoken answers run 3 to 5 sentences and end in a question.",
"Every proof comes from a real customer the seller can name or show.",
"Avoid arguing with 'too expensive' before asking if it means the price or no approved budget."
]
},
"content": {
"name": "Content creation",
"teach": "Show it what your readers asked you",
"judge": "Choose the one worth their time",
"ask": "Which content do you make again and again?",
"like": [
"a weekly article",
"short posts from a long text",
"a story about a customer"
],
"io": "a long text in, five short posts out",
"before": "you post it",
"good": [
"You can point to the one thing in it that the current top results do not have.",
"The topic comes from a real customer question that you can quote.",
"Each short post has its own first line and makes sense without the long piece.",
"At most about one post in five promotes your own offer.",
"Avoid pasting the same text everywhere, so it is too long here and has no hook there."
]
},
"inner_team": {
"name": "Working with teams",
"teach": "Tell it what you promised the customer",
"judge": "Decide who you bring in, and when",
"ask": "Which piece of teamwork on a deal do you do again and again?",
"like": [
"a brief for a colleague before a demo",
"a deal update for your boss",
"a handover after the sale"
],
"io": "call notes in, a one-page brief out",
"before": "your colleague gets it",
"good": [
"The first two lines hold the customer, the situation and what you need from the reader by when.",
"Every promise made to the customer is listed with an owner and a date.",
"The customer's goals are in their words with a source, not our guess.",
"The note carries its date, and links to contract and plan instead of repeating them.",
"Avoid hiding the risk under good news, so the boss learns of it when the deal slips."
]
},
"prospecting": {
"name": "Finding customers",
"teach": "Describe your three best customers",
"judge": "Pick who is worth your call",
"ask": "Which search for customers do you do again and again?",
"like": [
"a list of companies to call",
"a page on one company",
"a first mail to someone new"
],
"io": "a list of companies in, the five best with a first mail out",
"before": "you write to anyone",
"good": [
"No company is 'hot' without both a fit and a dated sign that now is the time.",
"The first line quotes at least three words from something they really published.",
"The first mail stays under 75 words, asks one thing and offers a way to opt out.",
"Each follow-up brings something new, and there are at most two of them.",
"Avoid opening with made-up praise when you found nothing, instead of asking about a problem."
]
},
"fullcycle": {
"name": "Running the deal",
"teach": "Tell it how your good deals went",
"judge": "Say which deals you believe in",
"ask": "Which piece of a deal do you work on again and again?",
"like": [
"a check of all open deals",
"an offer for a customer",
"a mail after a call"
],
"io": "a list of deals and notes in, a page with the next move for each out",
"before": "you act on it",
"good": [
"Each 'confirmed' names the call, mail or day where the customer said it.",
"Deals with no contact for 14 days or a date moved twice are flagged.",
"The mail after a call is under 150 words and lists both sides' next steps and the next meeting.",
"A deal called sure for this month shows what is still missing and who will get it.",
"Avoid trusting one friendly contact, while the person who signs has never been in a meeting."
]
},
"execs": {
"name": "Winning executives",
"teach": "Tell it who decides, and what each one wants",
"judge": "Read the room, and win their trust",
"ask": "Which piece of winning over leaders do you do again and again?",
"like": [
"a map of who decides",
"a pitch for a top boss",
"a message to each person"
],
"io": "names and meeting notes in, a map and one short pitch out",
"before": "the meeting",
"good": [
"Every role and stance on the map has its proof beside it, or says unknown.",
"Nobody is called an ally unless they did something: an intro, inside facts, a meeting.",
"The top boss reads the answer by slide 2, with no maybe in it.",
"Each likely hard question has its own appendix slide, the likeliest first.",
"Avoid resting the whole deal on one friendly contact while the person who pays was never met."
]
},
"crm": {
"name": "CRM",
"teach": "Show it one record done right",
"judge": "Say which deals are still alive",
"ask": "Which chore in your customer list do you do again and again?",
"like": [
"writing up a call",
"finding records with missing facts",
"correcting amounts and dates"
],
"io": "an export of your deals in, a list of what to fix out",
"before": "you change any record",
"good": [
"Every open deal has an amount above zero and a close date in the future.",
"Every next step reads: date, verb, what, with whom.",
"Every flagged record names the field, its value and its date.",
"Possible doubles show both records side by side, and a person decides on the merge.",
"Avoid calling a deal dead for no activity without looking for mails that were never logged."
]
},
"consultative": {
"name": "Selling on value",
"teach": "Tell it what your best customers struggled with",
"judge": "Ask the question that opens them up",
"ask": "Which piece of a first sales talk do you prepare again and again?",
"like": [
"questions for a first call",
"what the problem costs them",
"an answer to \"too expensive\""
],
"io": "notes on a customer in, one page for the talk out",
"before": "the call",
"good": [
"The cost of doing nothing stands as a sum, built only from figures the customer gave.",
"What counts as solved is written in the customer's words, not in product words.",
"Budget, signer, date and next step are each filled in, or marked not yet known.",
"Every proof names its source, and a missing proof is marked missing, not made up.",
"Avoid pitching in the first call, before anyone has said what the problem costs them."
]
},
"negotiation": {
"name": "Negotiating",
"teach": "Tell it your limits, and what you can give",
"judge": "Decide when to hold and when to say yes",
"ask": "Which negotiation do you prepare again and again?",
"like": [
"a talk about price",
"an answer to a discount request",
"a list of what to ask for in return"
],
"io": "an offer and their mail in, one page for the talk out",
"before": "the talk",
"good": [
"Opening, stop and hard limit are three different figures, and the room left is stated.",
"Each step down in price names the new thing you get for it.",
"The first reply to a discount request holds no new price.",
"A term the deal is unsafe without is in the first offer, not kept as a trade.",
"Avoid meeting in the middle: halving a point that your papers already prove."
]
},
"coding": {
"name": "Coding",
"teach": "Show it your code, and how you like it done",
"judge": "Approve only what you understand",
"ask": "Which piece of coding do you do again and again?",
"like": [
"a small feature",
"a fix for a reported bug",
"a review of someone's code"
],
"io": "a short task and the files in, the change with its tests out",
"before": "it goes live",
"good": [
"No option, wrapper or setting is in the change that nobody asked for.",
"A tidy-up passes all old tests without one of them being edited.",
"New logic with a branch, a loop or money in it leaves at least one small test behind.",
"Comments say only why, and every known shortcut names its limit and when to replace it.",
"Avoid mixing a tidy-up into a feature or bug fix, so nobody can review or undo one alone."
]
},
"explain": {
"name": "Explaining clearly",
"teach": "Tell it who reads this, and what they know",
"judge": "Check that it's true, and still simple",
"ask": "Which technical thing do you explain again and again?",
"like": [
"a change, to people outside tech",
"how one part works, in a picture",
"an answer to a customer"
],
"io": "technical notes in, one plain page with a picture out",
"before": "others read it",
"good": [
"The first two sentences tell the reader what it means for them and what they must do.",
"No tech word is left that the reader would have to look up.",
"Every number, condition and \"not sure yet\" of the technical version is still in the plain one.",
"A decision page names at least one option turned down and what the chosen one costs.",
"Avoid telling how the system works inside when the reader asked what it means for their date."
]
},
"distributed": {
"name": "Distributed systems",
"teach": "Tell it what must never go down",
"judge": "Choose which risk you can live with",
"ask": "Which check of your systems do you do again and again?",
"like": [
"what happens when one part fails",
"whether it holds twice the users",
"why two copies of data differ"
],
"io": "a list of parts and limits in, a table of what breaks first out",
"before": "anyone changes the system",
"good": [
"Each outside call has a set wait, a limit on retries and a stated result if it never answers.",
"Doing the same request twice leaves the same data as doing it once.",
"For each kind of data, one place is named as the truth and the copies can be rebuilt from it.",
"Every risky step has a go or no-go date and a way back that was tried out.",
"Avoid planning with the daily average, when one busy hour or one huge customer breaks it."
]
},
"aidev": {
"name": "Building with AI",
"teach": "Write down the rules and limits once",
"judge": "Read what it built before you say yes",
"ask": "Which piece of building with AI do you do again and again?",
"like": [
"a plan before the AI codes",
"a check of code it wrote",
"a test of answers it gives"
],
"io": "a feature in one sentence in, a plan with checks out",
"before": "you merge it",
"good": [
"Every wish in the spec points to a task, and every task ends in a test anyone can run.",
"The plan has no \"handle edge cases\" or \"to be decided\" left in it.",
"A rules file says how to build, test and name things, and what the AI must ask about first.",
"Where spec and existing code disagree, the AI asked and a person decided.",
"Avoid pouring the whole project into the chat: past about 2,000 lines per task it loses focus."
]
},
"cloud": {
"name": "Cloud",
"teach": "Tell it your limits on cost and access",
"judge": "Approve who gets in, and what goes live",
"ask": "Which piece of cloud work do you do again and again?",
"like": [
"choosing a service for a job",
"a setup for a small app",
"a look at the monthly bill"
],
"io": "a list of needs in, a table of services and steps out",
"before": "anything goes live",
"good": [
"Each chosen service names the need it meets, and none is there just in case.",
"No access rule says everyone or everything, and each part can reach only what it uses.",
"Limits and prices were looked up in today's documents, with the date noted.",
"The way back is written down with its trigger, such as errors at twice the usual level.",
"Avoid paying for machines that are always on for traffic that comes in bursts and then sleeps."
]
},
"testing": {
"name": "Testing",
"teach": "Tell it what must never break",
"judge": "Decide if it's safe to release",
"ask": "Which testing do you do again and again?",
"like": [
"tests for new code",
"a check before a release",
"a test for an old bug"
],
"io": "a list of promises in, a test plan with cases out",
"before": "the release",
"good": [
"Every expected result is something seen: a value, a message, a status, never \"works\".",
"Every bug fix has a test that failed before the fix and passes after it.",
"Every case ends as pass, fail or could not test, with a picture, log line or reason.",
"What was left untested is listed, with the risk of leaving it.",
"Avoid changing the expected value or skipping the test so that red turns green."
]
},
"api": {
"name": "API design",
"teach": "Show it one request done well",
"judge": "Decide what you will support for years",
"ask": "Which piece of API work do you do again and again?",
"like": [
"a design for a new request",
"a how-to for people who connect",
"a check that a change breaks nothing"
],
"io": "a need in plain words in, a page with requests and examples out",
"before": "others connect to it",
"good": [
"Every error comes in the same shape: a code for machines and a sentence for people.",
"Every request that returns a list has pages from the first day.",
"A change only adds optional fields, and no old field changes its name, type or meaning.",
"Each request that changes data is safe to repeat, or the guide says plainly that it is not.",
"Avoid thinking nobody uses an undocumented quirk: if it shows, someone relies on it."
]
},
"production": {
"name": "Running live systems",
"teach": "Tell it which alarms really matter",
"judge": "Decide who gets woken up, and when",
"ask": "Which piece of running a live system do you do again and again?",
"like": [
"alarms sorted into useful and useless",
"a note on what to do when a part breaks",
"a check before going live"
],
"io": "a list of alarms in, a table with who acts and how out",
"before": "the next night shift",
"good": [
"Every alarm that wakes someone has an action, and \"it heals itself\" means delete it.",
"Alarms at night come at most once or twice a week, otherwise they get reworked.",
"Each new alarm was set off once on purpose and reached the right person.",
"The way back to the old version is written and tried before the new one goes live.",
"Avoid waking people for a busy processor while nobody watches whether users get errors."
]
},
"sysdesign": {
"name": "System design",
"teach": "Tell it the limits you can't move",
"judge": "Choose the trade-off you will defend",
"ask": "Which design question do you work on again and again?",
"like": [
"two ways to build something",
"the design before a big change",
"a review of a teammate's design"
],
"io": "requirements in, one page with options and a choice out",
"before": "the team builds it",
"good": [
"Load is given for the busiest moment, with the sum shown, not as a daily average.",
"Each rejected option has the one fact that ruled it out.",
"For each step it says what happens if it fails halfway or runs twice.",
"The record lists what becomes harder, not only what gets better.",
"Avoid adding caches, queues and extra servers before any number shows that they are needed."
]
},
"client": {
"name": "Client communication",
"teach": "Show it an update this client liked",
"judge": "Hear how they feel, and pick the tone",
"ask": "Which message to a client do you write again and again?",
"like": [
"a weekly update",
"questions for a new client",
"a message that brings bad news"
],
"io": "rough notes in, one short update out",
"before": "you send it",
"good": [
"The first line tells the client the one thing to know, even if they stop reading there.",
"Every risk has its effect, a plan and a person, and every ask has a date.",
"Dates are real days, such as Friday 12 March, never \"soon\" or \"in a few days\".",
"Nothing is promised that nobody has approved, and open points are listed for you, not sent.",
"Avoid staying on green until the date is lost, so the client hears of it when it is too late."
]
},
"decks": {
"name": "Client reports",
"teach": "Show it a report your client loved",
"judge": "Decide what the client hears first",
"ask": "Which client report do you make again and again?",
"like": [
"a weekly progress report",
"a monthly results deck",
"a final report with recommendations"
],
"io": "notes and an Excel file in, five slides out",
"before": "it goes to the client",
"good": [
"Slide 1 gives the answer and what the client has to decide, by when.",
"Every slide title is a full sentence that makes a claim. Read in a row, the titles tell the whole story.",
"One proof for each slide: a chart, a small table or a big number. No slide is half empty or only bullets.",
"A number has the same value, unit and period everywhere. If two files disagree, show both and say so.",
"Every chart names its source and date. Nothing is invented."
]
},
"workstreams": {
"name": "Managing workstreams",
"teach": "Tell it who owns what, and what can slip",
"judge": "Decide what to drop when time is short",
"ask": "Which overview of parallel work do you make again and again?",
"like": [
"a weekly status report",
"a list of what is late",
"notes for a handover"
],
"io": "notes from four workstreams in, one status page out",
"before": "the team sees it",
"good": [
"Every open item in every stream shows one named owner, a due date and a colour.",
"The first three lines say what is on track, what is not, and what needs a leader's attention.",
"Each decision asked for comes with its background, a deadline and your own recommendation.",
"A stranger can start the next action of any stream from the notes, without calling anyone.",
"Avoid writing \"made progress on the market study\" instead of what is finished and what is not."
]
},
"insights": {
"name": "Data into insight",
"teach": "Tell it what the client has to decide",
"judge": "Say what it means for them",
"ask": "Which data from clients do you work with again and again?",
"like": [
"a messy table to clean",
"what stands out in the numbers",
"charts for a report"
],
"io": "an Excel file in, one page with the finding and a chart out",
"before": "the client sees it",
"good": [
"Each finding answers all four: what changed, why, what it means, what to do now.",
"Every change names its period and what it is compared with, and both periods are complete.",
"Confidence is marked high, medium or low, with the reason, and the blind spot is named.",
"Bar charts start at zero and the chart title states the finding, not only the measure.",
"Avoid averaging the averages of groups of different size instead of going back to the raw rows."
]
},
"problem": {
"name": "Solving problems",
"teach": "Tell it the real question behind the question",
"judge": "Pick the option you'd defend",
"ask": "Which kind of problem do you solve again and again?",
"like": [
"a big question split into small ones",
"options side by side",
"one page that asks for a decision"
],
"io": "a question and some facts in, one page with a recommendation out",
"before": "the client decides",
"good": [
"The question can be answered with yes or no, or with one of a few named options.",
"The recommendation stands in the first paragraph, and the page ends with an ask and a date.",
"The rejected options show real advantages, and the page says what will not be done.",
"It says whether the choice can be undone, and which assumptions would overturn it.",
"Avoid handing over a goal such as \"grow 20%\" as the answer without naming the obstacle."
]
},
"needs": {
"name": "Finding out the need",
"teach": "Tell it who you talked to, and what they fear",
"judge": "Settle what is in, and what stays out",
"ask": "Which piece of finding out a need do you do again and again?",
"like": [
"a workshop plan",
"notes turned into a list of needs",
"a picture of how the work runs today"
],
"io": "workshop notes in, a ranked list of needs out",
"before": "the client agrees to it",
"good": [
"Each need names a role, a task and a benefit, and no screen, button or product.",
"There is a list of at least three things left out, each with a short reason.",
"Each must-have has a check in the form: given this, when that, then this happens.",
"Each open question has the name of who answers it and says if it blocks the start.",
"Avoid writing down \"they want a dashboard\" without asking which decision it should help with."
]
},
"setup": {
"name": "Setting up systems",
"teach": "Tell it the client's rules and exceptions",
"judge": "Say when it's safe to switch over",
"ask": "Which piece of setting up a system do you do again and again?",
"like": [
"client rules turned into settings",
"tests that the client runs",
"a plan for the switch-over day"
],
"io": "a list of client rules in, a table of settings and tests out",
"before": "the client switches over",
"good": [
"Every client rule is linked to one setting and to at least one test that passed.",
"Each test step says what should be seen, so that two people would judge it alike.",
"Moved records match the old system in number and total, or each gap is explained.",
"Training is finished before the go-live date, and day-one helpers are named.",
"Avoid training people after the switch; on the first busy day they go back to the old sheet."
]
},
"reporting": {
"name": "Reporting to leaders",
"teach": "Show it last month's pages, and what was asked",
"judge": "Pick the change leaders must hear first",
"ask": "Which report to leaders do you make again and again?",
"like": [
"the monthly profit and loss pages",
"a weekly summary of key numbers",
"slides for a board meeting"
],
"io": "an Excel file in, five slides out",
"before": "the leaders see it",
"good": [
"Every key number stands beside its target or last period; none stands alone.",
"Revenue, staff cost and cash always get a comment, even when they barely moved.",
"Margin changes are given in percentage points, not as a percent of a percent.",
"Each decision for leaders has two options, your recommendation and a date.",
"Avoid writing \"cloud cost rose 18%\" as the explanation; that repeats the number, not the reason."
]
},
"budgeting": {
"name": "Forecasting",
"teach": "Tell it what you know and the sheet doesn't",
"judge": "Choose the forecast you will stand behind",
"ask": "Which forecast do you make again and again?",
"like": [
"the full-year forecast",
"cash for the next 13 weeks",
"best, middle and worst case"
],
"io": "last forecast and real numbers in, a new forecast with notes out",
"before": "it goes to your boss",
"good": [
"Every changed assumption shows the old value, the new value and the reason.",
"Estimates are labelled and added up separately, so one sees how much is soft.",
"The date of the cash balance and any missing data stand at the top.",
"Every week that ends below the agreed minimum cash is flagged, the first one as the headline.",
"Avoid counting hoped-for deals as income; they belong in a separate optimistic case or stay out."
]
},
"variance": {
"name": "Explaining variance",
"teach": "Show it a comment that explained a gap well",
"judge": "Say which gap needs a real talk",
"ask": "Which gap do you explain again and again?",
"like": [
"spending against the budget",
"this month against last month",
"one large gap and its causes"
],
"io": "budget and real numbers in, a table with reasons out",
"before": "the leaders ask",
"good": [
"Budget plus all listed causes equals actual, to the last unit shown.",
"Each explanation names a cause with its amount and never just repeats that cost was higher.",
"\"Timing\" always comes with the amount and the month in which it will turn back.",
"Every gap over the limit says good or bad for profit and whether the year forecast changes.",
"Avoid calling an underspend good news before asking if the work was only late or never done."
]
},
"excel": {
"name": "Excel",
"teach": "Show it your best sheet, and how you check it",
"judge": "Trust the total only once it makes sense",
"ask": "Which Excel sheet do you make or update again and again?",
"like": [
"a messy export to clean",
"a summary from raw rows",
"a monthly update of a big sheet"
],
"io": "a raw export in, a clean sheet with a summary out",
"before": "others use it",
"good": [
"No formula contains a typed number; every such value sits in a labelled input cell.",
"Each row uses the same formula from the first period to the last.",
"Every formula that hides errors has a note saying which error it hides and why that is fine.",
"The first tab says what the sheet is for, what each tab does and which one person owns it.",
"Avoid wrapping a lookup so errors show as blank; a broken match then looks like an empty cell."
]
},
"bi": {
"name": "Dashboards",
"teach": "Say who opens the page, and why",
"judge": "Decide what deserves the top spot",
"ask": "Which dashboard do you build or update again and again?",
"like": [
"costs by team",
"the main numbers on one page",
"a page for the monthly meeting"
],
"io": "an Excel file in, one page with key numbers and charts out",
"before": "managers open it",
"good": [
"The first page has at most seven key numbers, each with a target or earlier period beside it.",
"The definition of each number can be read on the page itself.",
"Red and green always come with a sign, arrow or word, so colour is never the only signal.",
"Every number on the page, totals included, matched a hand-worked sample.",
"Avoid forcing a total to equal the rows when it counts customers who appear in several rows."
]
},
"erp": {
"name": "ERP systems",
"teach": "Tell it which costs go where, and why",
"judge": "Settle the differences nobody can explain",
"ask": "Which check of the system's numbers do you do again and again?",
"like": [
"the system against your own sheet",
"costs booked to the wrong team",
"real costs for the forecast"
],
"io": "two exports in, a list of differences out",
"before": "you close the month",
"good": [
"Every row of both exports ends up as matched or in exactly one type of difference.",
"Amounts match within 0.01 or the agreed tolerance, quantities match exactly.",
"The summary gives the count and sum per type, and the share of rows that matched.",
"Every corrected row is on a list with the old value, the new value and the reason.",
"Avoid calling a likely cause proven before the person who made the posting has confirmed it."
]
},
"automation": {
"name": "Automating reports",
"teach": "Show it every step you do by hand",
"judge": "Decide what still needs human eyes",
"ask": "Which report would you like to build itself?",
"like": [
"a weekly report with the same numbers",
"a mail with the same table",
"a file that several people wait for"
],
"io": "last week's report and new numbers in, this week's report out",
"before": "it goes out",
"good": [
"When a source is late or empty, a person gets a message and no report goes out.",
"The automatic report matched the handmade one for at least one full period before the switch.",
"A figure that jumps or drops past a set limit is flagged, in both directions.",
"One named person owns it, and the steps to run it by hand are written down.",
"Avoid switching it on because it ran without an error; it can still drop rows or send twice."
]
},
"modeling": {
"name": "Financial modeling",
"teach": "Tell it the guesses your model rests on",
"judge": "Decide which guess you believe",
"ask": "Which model do you fill or check again and again?",
"like": [
"a model with new numbers",
"what happens if sales drop",
"a check that it all adds up"
],
"io": "assumptions and last year's numbers in, three cases on one sheet out",
"before": "someone decides on it",
"good": [
"The balance sheet balances in every period and the cash flow matches the change in cash.",
"For each key guess the break-even value is shown: the point where the decision turns.",
"The bad case tells a story of causes and effects; it is not the base case minus 10%.",
"Results are rounded to what the guesses can carry, and the logic fits in three sentences.",
"Avoid bending a guess until the answer looks right, without calling it a target case."
]
},
"decide": {
"name": "Decision analysis",
"teach": "Tell it the options, and what you can't risk",
"judge": "Say yes or no, and stand by it",
"ask": "Which decision do you work out again and again?",
"like": [
"whether an investment pays off",
"two suppliers side by side",
"a page that asks for yes or no"
],
"io": "costs of two options in, one page with a recommendation out",
"before": "it reaches the one who decides",
"good": [
"Options are compared over the same number of years, with running costs included.",
"The benefit is a range of three cases, and the low one is at most half the hoped gain.",
"One sentence names the key guess and the number at which the decision flips.",
"Doing nothing, or the best other use of the money, stands in the table as an option.",
"Avoid arguing with money already spent instead of what the next step costs and brings."
]
},
"planning": {
"name": "Planning",
"teach": "Tell it who is good at what, and what can slip",
"judge": "Choose what gives when dates collide",
"ask": "Which plan do you make or update again and again?",
"like": [
"a plan for a new project",
"this week's work by person",
"new dates when something is late"
],
"io": "a goal and a list of people in, a plan with dates and owners out",
"before": "the team gets it",
"good": [
"The planned days add up to no more than 80% of the days people really have.",
"Every task has one owner, an estimate, a date and the task it waits for, or \"none\".",
"Whatever was added since the last version, the plan shows what moved or came off for it.",
"The stretch tasks are marked, so all know what gets cut first when time runs short.",
"Avoid carrying an unfinished task into next week without asking why it was not done."
]
},
"risk": {
"name": "Spotting risks",
"teach": "Tell it what went wrong last time",
"judge": "Decide which risk you take",
"ask": "Which look at risks do you do again and again?",
"like": [
"the weekly list of risks",
"what could go wrong with a new plan",
"a backup plan for a big risk"
],
"io": "project notes in, a ranked list of risks out",
"before": "the leaders see it",
"good": [
"Every risk has one person's name as owner, never 'the team' or 'to be decided'.",
"Every risk scored 12 or more has a backup plan next to the action that lowers it.",
"Each risk points to the line of the plan, or the person, it came from.",
"Things that already happened sit in a separate problem list, not among the risks.",
"Avoid writing 'monitor and review' as the action, which lowers neither chance nor damage."
]
},
"projbudget": {
"name": "Budget control",
"teach": "Tell it what was promised, and to whom",
"judge": "Say where to save, and where not to",
"ask": "Which check of a project budget do you do again and again?",
"like": [
"how much money is left",
"new bills and signed orders",
"why it costs more than planned"
],
"io": "bills and the budget in, one page with what is left out",
"before": "you tell anyone a number",
"good": [
"Money left = budget minus paid minus signed; planned spend is shown but not taken off.",
"The causes of each gap add up exactly to the difference between budget and actual.",
"Any gap blamed on timing names the month it will reverse and the amount.",
"Share of budget paid and signed is set against the share of the period that has passed.",
"Avoid counting only bills received: you look under budget while contracts have used it up."
]
},
"coordination": {
"name": "Cross-team work",
"teach": "Tell it who waits for whom",
"judge": "Settle whose work goes first",
"ask": "Which piece of work between teams do you do again and again?",
"like": [
"a table of who does what",
"tasks for shared work",
"a list of what other teams owe you"
],
"io": "notes from three teams in, one task list with owners out",
"before": "the teams get it",
"good": [
"Every handover names one giver, one receiver and the thing that is handed over.",
"Each task says what it waits for, or 'nothing, can start now'.",
"Each step has exactly one person who answers for it, even if several do the work.",
"No specialist is booked above 80% and no manager above 70% of real working hours.",
"Avoid splitting by department, so nothing works until the last team has delivered."
]
},
"status": {
"name": "Status reports",
"teach": "Show it a status page people really read",
"judge": "Call it red or green, and say why",
"ask": "Which status report do you make again and again?",
"like": [
"a weekly page for the team",
"a monthly page for leaders",
"a list of decisions that are needed"
],
"io": "updates from the team in, one status page out",
"before": "the leaders see it",
"good": [
"The first line holds the colour and one reason for it.",
"Every blocker names a person, an action and a date.",
"Every decision for leaders comes with options and your recommendation.",
"The leaders' version stays under 200 words; details sit below a dividing line.",
"Avoid staying green for weeks and then jumping to red overnight."
]
},
"sourcing": {
"name": "Finding candidates",
"teach": "Describe the best person you ever hired for it",
"judge": "Pick who you want to talk to",
"ask": "Which search for people do you do again and again?",
"like": [
"a search for an open role",
"a first message to someone",
"a follow-up to people gone quiet"
],
"io": "a job post in, search words and a first message out",
"before": "you write to anyone",
"good": [
"The opening line could be sent to this one person and nobody else.",
"The first message is under 120 words and asks for one thing, like a 15-minute call.",
"The search holds at least two other names for the job title and for each key skill.",
"Nobody gets more than three follow-ups, and each one says something new.",
"Avoid opening with 'I was impressed by your profile', which tells people it is a mass mail."
]
},
"hiringmgr": {
"name": "Working with managers",
"teach": "Tell it what the boss says, and what they mean",
"judge": "Agree on who you're really looking for",
"ask": "Which piece of work with hiring managers do you do again and again?",
"like": [
"a job post",
"questions and scores for interviews",
"an update on how the search goes"
],
"io": "notes from a talk in, a job post and a score sheet out",
"before": "the manager gets it",
"good": [
"There are 4 to 6 must-haves, and you would truly turn down a great person missing one.",
"Pay is a number or a narrow range, never 'competitive' and never 15 to 45 an hour.",
"The job title is one that people type into a job search.",
"No skill is tested by two interviewers with the same question.",
"Avoid writing 'fast-paced', 'family' or 'many hats', which people read as chaos and low pay."
]
},
"fullrecruit": {
"name": "Running the search",
"teach": "Tell it what a good first year looks like",
"judge": "Hear the person behind the paper",
"ask": "Which step of a search do you do again and again?",
"like": [
"an overview of all candidates",
"messages for each step",
"a plan for a new hire's first week"
],
"io": "a list of candidates in, one page with next steps out",
"before": "you write to anyone",
"good": [
"Every score has a line from the application behind it.",
"Each person stands at one stage, with a next action and the days spent there.",
"Everyone who applied has an answer or a date on which they will get one.",
"The first-week plan names a buddy who is not the boss, and one small first task.",
"Avoid turning somebody down because the CV leaves out a licence you could have asked about."
]
},
"offer": {
"name": "Closing offers",
"teach": "Tell it what this person cares about",
"judge": "Make the call yourself",
"ask": "Which piece of an offer do you prepare again and again?",
"like": [
"an offer letter",
"a talk about more pay",
"a pay package side by side"
],
"io": "pay range and notes in, a letter and a phone script out",
"before": "the candidate sees it",
"good": [
"The letter shows base, bonus, shares and sign-on as separate lines plus a first-year total.",
"It states what the offer depends on (checks, work permit) and the day it expires.",
"Nothing in the letter is new to the candidate after the call.",
"Each legal, benefit and share term is marked as confirmed by HR or still to confirm.",
"Avoid meeting in the middle at once, before you know whether money is really the problem."
]
},
"ats": {
"name": "Applicant tracking",
"teach": "Show it one record done right",
"judge": "Decide who moves on",
"ask": "Which chore in your candidate list do you do again and again?",
"like": [
"notes after a call",
"who has been stuck too long",
"records with missing facts"
],
"io": "an export of your list in, a list of what to fix out",
"before": "you change any record",
"good": [
"Every active candidate has one stage, one owner and a next step with a date.",
"Each note carries the day of the talk, not the day it was typed in.",
"Each flagged record names the field and the date that show the problem.",
"No record was merged, rejected or deleted without a person's yes to that line.",
"Avoid calling someone gone because the list is silent, while their reply sits in the mailbox."
]
},
"screening": {
"name": "Fair screening",
"teach": "Say what the job needs, and what it doesn't",
"judge": "Give every person a fair second look",
"ask": "Which piece of screening do you do again and again?",
"like": [
"one score sheet for a role",
"applications against the job",
"interview notes turned into scores"
],
"io": "a job post and two applications in, a score sheet with reasons out",
"before": "you decide about anyone",
"good": [
"The score sheet is older than the first score given.",
"Every score above zero has a quote or a described case next to it.",
"Nothing scored is outside the sheet: no school name, career gap, address or CV design.",
"Each level from 1 to 4 is described as behaviour that an interviewer can see or hear.",
"Avoid letting a beautiful CV with vague claims beat a plain one with real proof."
]
},
"hr_metrics": {
"name": "Pipeline reports",
"teach": "Tell it how your steps are counted",
"judge": "Say what the company should change",
"ask": "Which hiring numbers do you report again and again?",
"like": [
"a weekly hiring report",
"where people drop out",
"hires so far against the plan"
],
"io": "a list of candidates by step in, one page with the biggest leak out",
"before": "the leaders see it",
"good": [
"Each number stands next to the last period and the target, with the dates it covers.",
"The report names the one step where most people are lost, and the share lost there.",
"Each cause is marked sure, likely or a guess, with the reason.",
"Hires so far are shown against the plan for the same date, not for the whole year.",
"Avoid reporting one average for all jobs while one role is stuck and another is flying."
]
},
"cand_exp": {
"name": "Candidate experience",
"teach": "Show it a no that people thanked you for",
"judge": "Call the ones who came close",
"ask": "Which message to candidates do you write again and again?",
"like": [
"a kind no",
"a message to people who wait",
"help before an interview"
],
"io": "notes on a candidate in, one warm message out",
"before": "you send it",
"good": [
"A no can be understood from the first two sentences.",
"The reason given is true, or none is given.",
"A waiting message names a day for the next news, not 'soon'.",
"Anyone who was interviewed gets a line that fits only them.",
"Avoid writing 'we will keep you in mind' when nobody will, which feeds false hope."
]
},
"flows": {
"name": "User flows",
"teach": "Show it where your users get stuck",
"judge": "Choose the path that feels right",
"ask": "Which flow do you draw again and again?",
"like": [
"the steps of a new flow",
"how people do it today",
"the step where people give up"
],
"io": "notes on a task in, a map of steps with the weak spots out",
"before": "the team builds it",
"good": [
"The map shows one kind of user doing one task.",
"Every pain point can be traced to a user, a count or a support request.",
"Each required field has a reason why it is needed at this very step.",
"Every diamond has all its exits drawn, including error, going back and giving up.",
"Avoid drawing the way you wish it went and calling it the way people do it today."
]
},
"explain_design": {
"name": "Explaining decisions",
"teach": "Tell it the goal, and what you tried",
"judge": "Stand up for the choice that matters",
"ask": "Which design decision do you explain again and again?",
"like": [
"slides for a design review",
"why this version won",
"comments on someone's screen"
],
"io": "a screen and your notes in, one page with the reasons out",
"before": "the review",
"good": [
"Every design choice is followed by a reason about the user or the goal, never about taste.",
"At least one rejected design is shown with a true advantage it has over the chosen one.",
"The expected change in what users do is given as a number, with today's figure beside it.",
"The last part asks for one decision, with a named decider and a date.",
"Avoid showing weak dummy options so that your favorite wins; reviewers see it and stop trusting."
]
},
"figma": {
"name": "Figma",
"teach": "Show it your best file, and your shared parts",
"judge": "Trust your eye: does it feel right?",
"ask": "Which piece of design work do you do again and again?",
"like": [
"a new screen described in words",
"a check of a messy file",
"a handover to the developers"
],
"io": "a screen list in, a clear plan for the file out",
"before": "the developers get it",
"good": [
"Every gap and text size in the file is on the fixed scale; no 13 px strays.",
"Space between groups is always larger than the space inside a group.",
"Every clickable layer leads to a named frame, and each screen has one filled main button.",
"Body text has contrast of at least 4.5 to 1 on every background it sits on.",
"Avoid making a label big, bold and dark all at once, until nothing on the screen stands out."
]
},
"portfolio": {
"name": "Portfolio",
"teach": "Tell it what you did, and what you learned",
"judge": "Choose the story only you can tell",
"ask": "Which piece of your portfolio do you work on again and again?",
"like": [
"one project as a story",
"the page about you",
"a short text for one picture"
],
"io": "notes and sketches in, one project story out",
"before": "others see it",
"good": [
"Each project title states an outcome, not a client name or the word redesign.",
"Each project says in one line what you did yourself and what the team did.",
"Every result shows a before and an after, or says openly that it was not measured.",
"There are no more than four projects, and the top line says who you are and for whom.",
"Avoid a wall of pretty final screens with no problem, no choice and no result beside them."
]
},
"wireframe": {
"name": "Prototyping",
"teach": "Describe the one thing people must manage",
"judge": "Feel where it is still awkward",
"ask": "Which prototype do you make again and again?",
"like": [
"a rough idea for a screen",
"a clickable version",
"the empty and error screens"
],
"io": "an idea in one sentence in, a simple clickable page out",
"before": "people try it",
"good": [
"The first version has three screens or fewer and one main action on each.",
"Empty, loading and error versions exist for every screen in the main flow.",
"The tasks describe a situation and never name the button to press.",
"Each task has a written success point, such as reaching the confirmation screen.",
"Avoid polishing the home page first while the flow people came for still has gaps."
]
},
"research": {
"name": "User research",
"teach": "Tell it what you must decide after this",
"judge": "Sit with people, and see what they hide",
"ask": "Which piece of user research do you do again and again?",
"like": [
"questions for user talks",
"a plan for a small test",
"notes sorted into findings"
],
"io": "five notes from talks in, ranked findings with quotes out",
"before": "the team acts on it",
"good": [
"No question asks whether people would use, like or pay for something in the future.",
"Every finding shows how many of the people did it, such as 4 of 5, and one real quote.",
"Each person taking part has done the task themselves in a set recent period.",
"Problems are sorted by harm first and then by how many people ran into them.",
"Avoid hearing \"great idea, I would use that\" and writing it down as proof of demand."
]
},
"designsys": {
"name": "Design systems",
"teach": "Show it one part done right",
"judge": "Decide what becomes the rule for all",
"ask": "Which piece of your design system do you work on again and again?",
"like": [
"when to use a part",
"all states of a new part",
"parts that should be the same"
],
"io": "a list of screens in, one clear page for a part out",
"before": "other teams use it",
"good": [
"Every part has default, hover, focus, active, disabled, loading and error, or says why not.",
"Every part's page says when not to use it and names the part to use instead.",
"No shared color is named after its look; the name still fits if the color changes.",
"A part has the same name in the design file, the code and the written guide.",
"Avoid spending months on a full library before one real product uses a single part."
]
},
"a11y": {
"name": "Accessibility",
"teach": "Say who uses it, and with what",
"judge": "Watch real people use it",
"ask": "Which accessibility check do you do again and again?",
"like": [
"contrast and text size",
"a page used with the keyboard only",
"a list of what to fix"
],
"io": "a page or a list of colors in, a table of what to fix out",
"before": "it goes to the developers",
"good": [
"Normal text reaches 4.5 to 1, large text and control edges 3 to 1, with the figures listed.",
"The main task can be finished by keyboard alone, and you always see where you are.",
"Every field has a visible label, and every error says in words what is wrong.",
"Every finding gives the WCAG rule number, whom it blocks, and a fix a developer can do.",
"Avoid calling a page accessible because the scan gave 100, without trying keyboard or reader."
]
},
"launch": {
"name": "Launches",
"teach": "Show it your last launch, and what hurt",
"judge": "Say go, or not yet",
"ask": "Which piece of a launch do you do again and again?",
"like": [
"a launch plan, day by day",
"a check if it's ready",
"notes for sales and support"
],
"io": "a date and a feature list in, a plan with owners out",
"before": "the launch",
"good": [
"Every blocker has one person's name and a date, never \"the team\".",
"The way back has been tried out, and the plan says when and by whom.",
"The stop signs are numbers or plain events, written down before launch day.",
"Support and sales have the common questions and know whom to call before the news goes out.",
"Avoid going live late on a Friday or before a holiday, when nobody is there to fix it."
]
},
"dataquality": {
"name": "Data quality",
"teach": "Tell it how the data should look",
"judge": "Decide if the number may be used",
"ask": "Which check of data do you do again and again?",
"like": [
"a new file before anyone uses it",
"rows that are missing or doubled",
"two systems that disagree"
],
"io": "two exports in, a list of mismatches with causes out",
"before": "anyone uses the data",
"good": [
"The verdict on top is one of three: usable, fix first, or do not trust yet.",
"Every problem comes with a row count and the exact check that someone else can repeat.",
"Key totals agree with a second source, or the gap is shown with its size.",
"Every changed or removed row is listed with its old value and the reason.",
"Avoid looking only for blanks, while doubled rows from a bad join quietly inflate the total."
]
}
};
/* The agent's steps in the report's line, in the order they are really done: "job|side" as in job-data.json, whose words they are. What belongs to another piece of work is left out. Made by site-build/round28/steps28.py */
const STEPS = {
"Product manager|Cross-team work": [
"Split a plan into tasks in order",
"Draw who hands what to whom",
"Chase late work and clear what blocks it"
],
"Product manager|Roadmap and strategy": [
"Read requests from sales and support",
"Score new ideas and rank them",
"Update the roadmap when things change"
],
"Product manager|Clear writing": [
"Write the weekly progress update",
"Shorten long messages before sending"
],
"Product manager|Aligning people": [
"List who must agree and who decides",
"Prepare a talk with someone who says no",
"Write down what was agreed, and by whom"
],
"Product manager|Deciding with data": [
"Read last week's product numbers",
"Find out why a number moved",
"Plan the next test with the team"
],
"Product manager|User insight": [
"Write questions for user interviews",
"Sum up each interview in one page",
"Sort feedback into themes and count it"
],
"Product manager|AI fluency": [
"Gather the background an AI needs",
"Question a plan before AI starts on it",
"Turn a repeated job into an AI skill"
],
"Product manager|Product specs": [
"Write the first draft of a spec",
"List what the first version leaves out",
"Write how each feature will be checked"
],
"Product manager|Launches": [
"Write the launch plan, day by day",
"Ask what could go wrong on the day",
"Check if the release is ready to go"
],
"Data analyst|SQL": [
"Write queries for new questions",
"Check that the totals add up",
"Speed up a slow query"
],
"Data analyst|Dashboards": [
"Build a new dashboard",
"Make a crowded page easy to read",
"Refresh the numbers for Monday"
],
"Data analyst|Working with teams": [
"Turn a vague request into one question",
"Agree what a number means with a team",
"Write one update for several teams"
],
"Data analyst|Explaining findings": [
"Write up what an analysis found",
"Explain a hard idea in one picture",
"Check an analysis before it goes out"
],
"Data analyst|Defining metrics": [
"Pick the few numbers a team will follow",
"Write down how a number is counted",
"Set a target for a number"
],
"Data analyst|Python or R": [
"Look over a new file for problems",
"Clean a messy file",
"Draw charts from a table"
],
"Data analyst|Data warehouse": [
"Load a new file into the warehouse",
"Set up a table that updates itself",
"Write down what the key tables mean"
],
"Data analyst|Data modeling": [
"Build a table others can reuse",
"Write tests that catch bad data",
"Check what a change would break"
],
"Data analyst|Data quality": [
"Check new data before anyone uses it",
"Find rows that are missing or doubled",
"Trace a wrong number to where it began"
],
"Marketing manager|Cross-team work": [
"Plan who hears what, and when",
"Write one update for each team",
"Check what is ready before launch day"
],
"Marketing manager|Measuring results": [
"Collect the numbers from every channel",
"Check that the numbers are right",
"Write the weekly results report"
],
"Marketing manager|Bringing in revenue": [
"Match new deals to their campaigns",
"Compare ad claims with real sales",
"Say which channel brought in money"
],
"Marketing manager|Campaign planning": [
"Write the brief for a campaign",
"Split the budget between channels",
"Pick which ad ideas to test next"
],
"Marketing manager|Writing": [
"Write the weekly email to customers",
"Check every claim before it goes out",
"Get a text approved by others"
],
"Marketing manager|Helping sales": [
"Bring the sheet on a rival up to date",
"Write answers to common objections",
"Prepare a seller for one big call"
],
"Marketing manager|AI fluency": [
"Turn a long guide into rules for AI",
"Write down a task so AI can repeat it",
"Get first drafts out of AI"
],
"Marketing manager|Content creation": [
"Choose next week's topics",
"Write one long article",
"Cut a long piece into short posts"
],
"Account executive|Working with teams": [
"Brief the engineer before a demo",
"Write a deal update for your boss",
"Hand a new customer to the care team"
],
"Account executive|Finding customers": [
"Build a list of companies to call",
"Read up on one company",
"Write first emails to new people"
],
"Account executive|Running the deal": [
"Write to customers after each call",
"Write the offer for a customer",
"Say which deals will close this month"
],
"Account executive|Winning executives": [
"Map who decides at a customer",
"Find a way in to someone you need",
"Prepare your pitch for a top boss"
],
"Account executive|CRM": [
"Write up every call and meeting",
"Correct amounts and closing dates",
"Set reminders for the next steps"
],
"Account executive|Selling on value": [
"Check if a company is a good fit",
"Plan the questions for a first call",
"Work out what the problem costs them"
],
"Account executive|Negotiating": [
"Prepare for a talk about price",
"List what to ask for in return",
"Answer a request for a discount"
],
"Software engineer|Coding": [
"Build the next small feature",
"Tidy one messy part of the code",
"Release the week's changes to users"
],
"Software engineer|Explaining clearly": [
"Draw how one part of the system works",
"Explain a change to people outside tech",
"Update the notes on how the code works"
],
"Software engineer|Distributed systems": [
"Plan for twice as many users",
"Check what happens when one part fails",
"Set how long one part waits for another"
],
"Software engineer|Building with AI": [
"Plan a feature before the AI codes it",
"Give the AI the right files and rules",
"Test the AI feature on real questions"
],
"Software engineer|Cloud": [
"Choose the cloud service that fits a job",
"Write the files that set up the cloud",
"Put a new small app online"
],
"Software engineer|Testing": [
"Write tests for new code",
"Find why a test fails only sometimes",
"Click through the site before a release"
],
"Software engineer|API design": [
"Design how other programs ask for data",
"Build and connect a new request",
"Write the how-to for people who connect"
],
"Software engineer|Running live systems": [
"Add signals that show trouble early",
"Quiet the alarms that mean nothing",
"Write what to do when a part breaks"
],
"Software engineer|System design": [
"Compare two ways to build something",
"Write the design before a big change",
"Look for how it could be attacked"
],
"Consultant|Client communication": [
"Prepare questions for a new client",
"Answer the client's emails",
"Write the weekly update to the client"
],
"Consultant|Client reports": [
"Put the story in order before the slides",
"Turn the findings into slides",
"Make all the slides look alike"
],
"Consultant|AI fluency": [
"Give the AI the background it needs",
"Let the AI question your plan",
"Turn a weekly chore into an AI skill"
],
"Consultant|Managing workstreams": [
"Split new work into clear steps",
"Chase people for what is late",
"Write the weekly status report"
],
"Consultant|Data into insight": [
"Clean up a messy table from the client",
"Look for what stands out in the data",
"Write what the numbers mean"
],
"Consultant|Solving problems": [
"Split a big question into small ones",
"Look up facts about a market",
"Write one page that asks for a decision"
],
"Consultant|Finding out the need": [
"Plan the workshop with the client's team",
"Draw how the work runs today",
"Turn the notes into a list of needs"
],
"Consultant|Setting up systems": [
"Turn the client's rules into settings",
"Move the client's old data in",
"Write the tests the client will run"
],
"Financial analyst|Reporting to leaders": [
"Update the profit and loss pages",
"Add a note under each big change",
"Turn the numbers into slides"
],
"Financial analyst|Forecasting": [
"Put real numbers into the forecast",
"Update the full-year forecast",
"Build best, middle and worst cases"
],
"Financial analyst|Explaining variance": [
"Compare real spending with the budget",
"Split the biggest gap into its causes",
"Write the reasons for the big gaps"
],
"Financial analyst|Excel": [
"Clean a messy data export",
"Build a summary table from raw rows",
"Find broken formulas in a sheet"
],
"Financial analyst|Dashboards": [
"Check that last night's data arrived",
"Build a page with the main numbers",
"Make a crowded page easy to read"
],
"Financial analyst|ERP systems": [
"Enter approved budget changes",
"Copy real costs into the new forecast"
],
"Financial analyst|Automating reports": [
"Look for steps that waste time",
"Retype numbers into the weekly report",
"Send the same report to the same people"
],
"Financial analyst|Financial modeling": [
"Fill the model with new numbers",
"Check that the model still adds up",
"Test what happens if sales drop"
],
"Financial analyst|Decision analysis": [
"Compare two suppliers on full cost",
"Find the guess the answer hangs on",
"Write one page that asks for a yes or no"
],
"Project manager|Planning": [
"Break new work into small tasks",
"Ask people how long their work takes",
"Match this week's work to the people"
],
"Project manager|Spotting risks": [
"Think through what could go wrong",
"Update the list of risks",
"Write a backup plan for a big risk"
],
"Project manager|Budget control": [
"Log new bills and signed orders",
"Match your numbers with finance's",
"Work out how much money is left"
],
"Project manager|Keeping clients close": [
"Plan who needs to hear what",
"Prepare a hard talk with a client",
"Get a yes for a change of plan"
],
"Project manager|Cross-team work": [
"Split shared work into clear tasks",
"Draw who hands what to whom",
"Chase work other teams owe you"
],
"Project manager|Status reports": [
"Collect updates from the team",
"Write the weekly status report",
"List the decisions leaders must make"
],
"Project manager|Clear writing": [
"Write up what the meeting decided",
"Cut a long message down to the point"
],
"Recruiter|Finding candidates": [
"Search for people who fit an open role",
"Write first messages to new people",
"Write follow-ups to people gone quiet"
],
"Recruiter|Working with managers": [
"Write the job post",
"Write interview questions and scores",
"Tell managers how the search is going"
],
"Recruiter|Running the search": [
"Read applications and pick who to call",
"Book interviews that suit everyone",
"Plan a new hire's first week"
],
"Recruiter|Closing offers": [
"Work out a fair pay package",
"Write the offer letter",
"Prepare for a talk about more pay"
],
"Recruiter|Applicant tracking": [
"Add new people to the candidate list",
"Write notes after each call",
"Move everyone to the right step"
],
"Recruiter|Fair screening": [
"Write one score sheet for a role",
"Read applications against the job",
"Turn interview notes into scores"
],
"Recruiter|Clear writing": [
"Write updates for busy managers",
"Cut a long message down to the point"
],
"Recruiter|Pipeline reports": [
"Count people at each step of the search",
"Find where people drop out, and why",
"Write the weekly hiring report"
],
"Recruiter|Candidate experience": [
"Prepare people for their interview",
"Write to people who are still waiting",
"Write a kind no to people not chosen"
],
"UX designer|User flows": [
"Map how people do it today",
"Find the step where people give up",
"Draw the steps of a new flow"
],
"UX designer|Explaining decisions": [
"Write down why you chose this design",
"Link the design to a business goal",
"Make slides for the design review"
],
"UX designer|Figma": [
"Draw new screens in Figma",
"Clean up a messy file",
"Hand the screens to the developers"
],
"UX designer|Portfolio": [
"Save sketches and notes as you work",
"Write up one project as a story",
"Build your portfolio site"
],
"UX designer|Prototyping": [
"Sketch rough ideas for a screen",
"Make a clickable version of an idea",
"Design the empty and error screens"
],
"UX designer|User research": [
"Plan a small test of a design",
"Write the questions for user talks",
"Sort the notes and rank the problems"
],
"UX designer|Design systems": [
"Find parts that should be the same",
"Build a new part with all its states",
"Write when to use each part"
],
"UX designer|AI fluency": [
"Write down what the AI must know",
"Test your plan with hard questions",
"Try out screen ideas with AI"
],
"UX designer|Accessibility": [
"Check color contrast and text size",
"Use a page with only the keyboard",
"Write down what to fix and how"
]
};

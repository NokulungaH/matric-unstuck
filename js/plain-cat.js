// Slow, beginner version of every CAT lesson. Same format as plain-maths.js, but with HTML in place of maths.
PLAIN.cat = String.raw`
# dollar
+ cells
= Cell reference | The address of one block, such as B2: column B, row 2.
= VAT | A tax that is added to prices. Here it is 15%.
= Copy down | Drag the small square at the corner of a cell, so that the cells below get the same formula.
> Look at the sheet | B2 to B5 hold four prices. F1 holds the VAT rate, 15%. In C2 we want the VAT on the price next to it.
> =B2*F1 | Start with = so that the program knows it must calculate. The star means times. So: “the price in B2, times the rate in F1.” For the first row this is right.
> Copy it one row down: =B3*F2 | When you copy down, <b>every</b> address moves down one row. B2 became B3, and that is good: it is the next price.
> F2 is empty | But F1 also moved, to F2. There is nothing in F2, so the answer is 0. That is the problem.
> =B2*$F$1 | A dollar sign is like a nail. $F nails the column and $1 nails the row. Now F1 cannot move.
> Copy it down again: =B3*$F$1 | B moved to the next price, and F1 stayed. That is what we want.
> Which one gets the nail? | Ask: “Must this address change in the next row?” The price must, so no nail. The rate must not, so nail it.

# ifs
+ cells
= IF | A function that asks a question and then chooses between two answers.
= >= | “Bigger than or equal to”. 80 >= 80 is true.
= Nested | One thing inside another, like boxes in boxes.
= Quotes " " | You put them around words. Numbers do not need them.
> =IF(question, answer if yes, answer if no) | An IF has three parts with commas between them. (Some computers use a semicolon ; and not a comma.)
> Is the mark 80 or more? | We have three possible answers, but an IF can choose only between two. So we ask one question at a time, and start at the top.
> B2>=80 | This is how you write the first question. The mark is in B2.
> =IF(B2>=80,"Distinction", … ) | If yes, show Distinction. We are done with this learner. If no, we still do not know: is it Pass or Fail?
> IF(B2>=50,"Pass","Fail") | So in the “no” place we ask a second question. 50 or more is Pass, and anything else is Fail.
> =IF(B2>=80,"Distinction",IF(B2>=50,"Pass","Fail")) | Put the second IF in the “no” place of the first. Two brackets were opened, so close two at the end.
> Test it with 65 | Is 65 at least 80? No, so go to the second question. Is it at least 50? Yes: Pass. Correct.

# countif
+ cells
= Range | A block of cells, written from the first to the last. A2:A50 means A2 down to A50.
= Criteria | The rule that says which cells count.
= COUNTIF | How <b>many</b> cells follow the rule.
= SUMIF | How <b>much</b> it makes if you add only the rows that follow the rule.
> Picture the list | Column A says what you bought: Food, Transport, Food … Column B says how much it cost.
> =COUNTIF(A2:A50,"Food") | First part: where to look, column A. Second part: what to look for. The answer is a number of rows, such as 12.
> =SUMIF(A2:A50,"Food", … ) | Now we want money. The first two parts are the same: find the Food rows.
> =SUMIF(A2:A50,"Food",B2:B50) | Third part: what to add. The money is in column B. So it adds up only the Food amounts.
> =COUNTIF(B2:B50,">200") | How many amounts are over R200? Now we look in column B. The rule has a sign in it, so the whole rule goes in quotes.
> =COUNTIF(B2:B50,">"&F1) | If the 200 stands in cell F1, do not put F1 inside the quotes. The & sign glues “bigger than” to whatever is in F1.

# vlookup
+ cells dollar
= VLOOKUP | V is for vertical: it looks <b>down</b> a column to find something.
= Lookup table | A list with facts, such as a price list.
= FALSE | Here it means: “only an exact match, no guessing”.
> Do it by hand first | Someone gives you a code and a price list. You run your finger down the codes until you find it, and then slide to the right to read the price. VLOOKUP does the same.
> =VLOOKUP(A2, … ) | Part 1: what are you looking for? The code in A2.
> =VLOOKUP(A2,$F$2:$H$20, … ) | Part 2: where is the price list? From F2 to H20. The dollar signs nail it down, so that it does not move when you copy.
> F = 1, G = 2, H = 3 | Part 3: which column has the answer? Count from the left edge <b>of the list</b>, not of the sheet. Code is 1, name is 2, price is 3.
> =VLOOKUP(A2,$F$2:$H$20,3, … ) | We want the price, so 3.
> =VLOOKUP(A2,$F$2:$H$20,3,FALSE) | Part 4: FALSE, because a code must match exactly. If it is not in the list, you see #N/A.

# textfn
+ cells
= Character | One letter, number, dot or space.
= LEFT | Cuts characters from the front of the text.
= FIND | Tells you at which place something is.
> sipho.m@school.co.za | We want only the part before the @.
> s-i-p-h-o-.-m | Count it: 7 characters. So we could write LEFT(A2,7). But the next learner has a longer or a shorter name, so 7 will be wrong.
> =FIND("@",A2) | Let the computer count. This asks: “At which place is the @?” The answer here is 8.
> 8 − 1 = 7 | We do not want the @ itself. So stop one place before it.
> =LEFT(A2,7) | LEFT needs two things: which text, and how many characters from the front.
> =LEFT(A2,FIND("@",A2)-1) | Put the counting part where the 7 was. Now it works for every address, however long the name is.

# rounddate
+ cells
= Round | Make a number simpler, with fewer digits after the comma.
= ROUND, ROUNDUP, ROUNDDOWN | To the nearest, always up, always down.
= The 0 at the end | How many digits you want after the comma. 0 means a whole number.
> =B1/B2 | 130 learners divided by 48 seats. The / sign means divide.
> 2,708… | You need two full buses and a bit more. But you cannot hire a bit of a bus.
> 2 × 48 = 96 | With 2 buses, only 96 learners get a seat. 34 stay behind.
> 3 × 48 = 144 | With 3 buses, everyone fits. So we must go <b>up</b>.
> =ROUNDUP(B1/B2,0) | First the number, then a comma, then 0 because we want whole buses. The answer is 3.
> Why not ROUND? | ROUND goes to the nearest. For 110 learners it is 2,29, and ROUND gives 2. Then 14 learners have no seat. ROUNDUP is always safe here.

# errors
+ cells dollar
= #DIV/0! | “You asked me to divide by zero.”
= Total | Everything added together. Here it is in cell B8.
> =B2/B8 | In C2 we divide one item by the total in B8, to see its share. It works.
> Copy it down to C3 | Now C3 shows #DIV/0!. Do not type over it. Click on it and read the formula.
> =B3/B9 | Both addresses moved down one row. B2 became B3, and that is right. But B8 became B9.
> What is in B9? | Nothing. An empty cell counts as 0, and nobody can divide by 0. That is what the message says.
> =B2/$B$8 | Go back to C2 and nail the total with dollar signs. Now it always looks at B8.
> Copy it down again | C3 is now =B3/$B$8. The error is gone.

# charts
+ cells
= Chart | A picture made from numbers.
= Axis | One of the two lines at the edge: one at the bottom and one at the side.
= Legend | The small box that says which colour is what.
> What do I want to say? | “This is how the rain changes from month to month.” Say it in one sentence before you click on anything.
> “Changes from month to month” | That is about time. For something that changes over time, use a line. Your eye follows the line up and down.
> Drag over the months and the rainfall | You must show the program which cells to draw. Take the headings along. Leave out the total.
> Insert > Line chart | Click on the Insert tab, then on the picture of a line chart. The months should be at the bottom.
> Chart title: Rainfall in 2026 | Click on the title and type what the picture is about.
> Axis title: Rainfall (mm) | A number at the side means nothing without a name. mm tells people how it was measured.

# query
+ table
= Query | A question that you ask a database.
= Criteria | The rule that a record must follow to be shown.
= * | Stands for “any letters, or none”.
= Calculated field | A new column that the database works out for you.
> “Who lives in Durban, with a surname that starts with M?” | Say the question in normal words first. There are two rules.
> Town criteria:  "Durban" | Under Town, type the word that you want. Words go in quotes.
> Surname criteria:  Like "M*" | We do not know the whole surname, only that it starts with M. The star means “and then anything”. Because of the star you need the word Like.
> Both on the same line | Same line means AND: both rules must be true. If you put one lower down, it means OR.
> Owes: | Now a new column. Type the name you want, then a colon.
> Owes: [Price]*[Quantity] | Field names go in square brackets. The star between them means times. 3 loaves at R20 each is R60.
> Run it | Click Run and look at the answers. Is every surname an M, and every town Durban?

# forms
+ table
= Validation rule | The rule that data must follow to get in.
= Validation text | The message that people see if they break the rule.
= Design View | The screen where you build the table, and not where you fill it in.
> What may come in? | A mark can be 0, 100 or anything between. 150 is a mistake.
> Right-click on the table > Design View | Here you see a list of the fields. Click on Mark.
> Look at the bottom half of the screen | These are the properties: the settings of the field that you clicked on.
> Validation Rule:  Between 0 And 100 | This is the guard at the gate. He lets in 0, 100 and everything between.
> Validation Text:  Type a mark from 0 to 100 | This is what the guard says when he stops you. Tell people what to do.
> Save, open the table and type 150 | It should stop you and show your message. Then try 75, which should work.

# word
= Section | A part of a document with its own settings, such as its own page numbers.
= Section break | The wall between two sections.
= Footer | The strip at the bottom of each page, often with the page number.
= Link to Previous | “Do the same as the section before me.”
> What do we want? | Page 1 is the cover, with no number. The next page must show 1.
> The problem | Word treats the whole document as one piece. If you delete the number on the cover, it is gone everywhere.
> Click at the end of the cover page | The wall must come after the cover.
> Layout > Breaks > Next Page | Take the one under “Section Breaks”. Now the cover is section 1, and the rest is section 2.
> Double-click at the bottom of the second page | This opens the footer of section 2.
> Turn off “Link to Previous” | Now the two sections no longer copy each other.
> Page Number > Format Page Numbers > Start at 1 | Without this, the page would be number 2.
> Insert > Page Number | Put the number in, only in section 2. Look at the cover: it must still be empty.

# refs
= Source | Where you got your information, such as a book or a website.
= Citation | A short note in your text that says whose idea it is, such as (Dube, 2024).
= Bibliography | The full list of your sources, at the back.
> Why do we do this? | If you use someone’s idea and do not say so, it looks as if you stole it. That is called plagiarism.
> Click at the end of the sentence, before the full stop | The note will come exactly where your cursor is.
> References > Insert Citation > Add New Source | A form opens. Word wants to know about the book.
> Fill in the author, title, year and publisher | You find them on the first pages of the book. You do this only once for each book.
> (Dube, 2024) | Click OK, and Word writes the short note for you.
> Go to the last page: References > Bibliography | Word makes the full list from the forms that you filled in.
> Click on the list > Update | If you add another book later, the list does not always change by itself. Tell it to.

# html
= HTML | The language in which web pages are written.
= Tag | An instruction between pointy brackets, such as &lt;b&gt;. Most have an opening tag and a closing tag with a slash.
= &lt;tr&gt; | Table row: one line of a table.
= &lt;td&gt; | Table data: one block in a row.
= &lt;th&gt; | Table heading: a block with thick, centred letters.
> Draw it on paper first | Row 1: one wide block with “Results”. Row 2: two blocks, “Maths” and “71”.
> &lt;table border="1"&gt; … &lt;/table&gt; | First the big box around everything. border="1" makes the lines visible. Everything else goes between these two tags.
> &lt;tr&gt; … &lt;/tr&gt; | Then a box for the first row.
> &lt;th&gt;Results&lt;/th&gt; | In the row, a heading block with a word in it.
> &lt;th colspan="2"&gt;Results&lt;/th&gt; | The heading must be as wide as two blocks. colspan means “stretch over so many columns”.
> &lt;tr&gt;&lt;td&gt;Maths&lt;/td&gt;&lt;td&gt;71&lt;/td&gt;&lt;/tr&gt; | The second row, with two ordinary blocks next to each other.
> Check: does each box close? | Every tag that you open must be closed, and the last one you opened must be closed first.

# links
+ html
= Link | Something you click on to go to another page.
= Folder | A place on the computer where you keep files together.
= src | Short for source: where the picture is.
= href | Where the link must go.
> &lt;img&gt; | This tag shows a picture. But which picture?
> &lt;img src="school.png"&gt; | src gives the name of the file. This works only if the picture lies right next to the web page.
> &lt;img src="images/school.png"&gt; | Our picture is in a folder called images. So first the folder, then a slash, then the file. Read it as “go into images and take school.png”.
> &lt;img src="images/school.png" width="300"&gt; | Tell it how wide. The height follows by itself.
> &lt;a href="contact.html"&gt; … &lt;/a&gt; | This is a link. Whatever is between the two tags can be clicked.
> &lt;a href="contact.html"&gt;&lt;img src="images/school.png" width="300"&gt;&lt;/a&gt; | Put the picture between them. Now the picture is the button.

# ram
+ computer
= CPU | The part that does the thinking.
= RAM | Where the computer keeps what it is busy with <b>now</b>. It is empty when you switch off.
= Storage | Where your files stay, also when the computer is off.
= Upgrade | Put in a better or bigger part.
> “Slow when many programs are open” | Find the clue in the question. The problem comes with <b>many programs at once</b>.
> “Still lots of storage space” | Another clue. The cupboard is not full, so a bigger cupboard will not help.
> What holds the programs that are open? | RAM, the desk. With many programs open, the desk is full.
> What does the computer do then? | It keeps putting things back in the cupboard and taking out others. That takes time, so it feels slow.
> Answer: add more RAM | A bigger desk. More programs can lie open at the same time.
> Say why | “With more RAM, more programs fit into memory at once, so the computer does not have to use the slower storage.” The reason earns the second mark.

# devices
+ computer
= Device | Any piece of equipment, such as a phone, a printer or a scanner.
= Motivate | Give a reason that fits this person.
= Portable | Easy to carry.
> Underline the clues | “Travelling”, “records details”, “no power”. Each clue is a mark waiting for you.
> Travelling | So it must be light and small. A desktop computer is out.
> Records details | So there must be a way to type or tap in information.
> No power | So it needs a battery that lasts long.
> A tablet with a long battery life | This fits all three clues.
> Reason 1: light, so it is easy to carry between clinics | First the feature, then the clue it belongs to.
> Reason 2: the battery lasts for hours, so it works without power | The same again. A reason with no clue earns nothing.

# software
+ computer
= Software | The programs on a computer. You cannot touch them.
= Version | Programs get improved. Each new edition is a version.
= Compatible | Able to work together.
= PDF | A file that looks the same on every device.
> What went wrong? | Someone made the file with a new program. The learner has an older one. The old program does not understand the new things in the file.
> The word for this: not compatible | Like a new phone charger that does not fit into an old phone.
> Change the file | One way: make the file easier to open.
> Solution 1: ask for a PDF, or save it in an older format | Any device can open a PDF. But you can mostly only read it.
> Change the program | The other way: get a newer program.
> Solution 2: use the free version on the internet, or update | The version online is always the newest.

# trouble
+ computer
= Troubleshooting | Finding out step by step what is wrong.
= Default printer | The printer that the computer uses if you do not choose one.
= Print queue | The line of documents that wait to be printed.
> “The printer is on” | Read what you already know. So do not write “switch it on”.
> Follow the document’s journey | It goes from the program, to the right printer, along the connection, and into the queue. It can get stuck at each place.
> Is it connected? | Is the cable in, or is the printer on the same Wi-Fi?
> Did it go to the right printer? | Maybe it was sent to another one, for example in the office.
> Is something stuck in the queue? | If the document in front has a problem, all the others wait. Cancel it.
> Is there paper and ink? | One more thing you could say. Now you have more than three.

# speed
+ computer
= Bit (b) | The smallest piece of data: a 0 or a 1.
= Byte (B) | 8 bits together. About one letter.
= Mbps | Megabits per second: how fast your internet is.
= MB | Megabyte: how big a file is.
> Small b or big B? | The speed is in mega<b>bits</b>, and the file is in mega<b>bytes</b>. You cannot compare them yet. It is like rand and dollars.
> 1 byte = 8 bits | This is the exchange rate.
> 20 ÷ 8 = 2,5 | So 20 megabits each second is 2,5 mega<b>bytes</b> each second. Now both are in bytes.
> 600 ÷ 2,5 = 240 | The file is 600 MB, and 2,5 MB comes in every second. So it takes 240 seconds.
> 240 ÷ 60 = 4 | There are 60 seconds in a minute. So 4 minutes.

# network
+ computer
= Network | Computers that are joined, so that they can share.
= Server | A strong computer that keeps files and looks after the others.
= Advantage and disadvantage | A good thing and a bad thing.
> 30 computers, not joined | You need a printer for each one, and you walk around with flash drives. Think about what gets better if you join them.
> Advantage 1: share a printer | One printer can work for everybody, so the school saves money. Always say <b>why</b> it is good.
> Advantage 2: share files | A teacher saves a worksheet once, and all the learners can open it.
> Now the bad side | If everything is joined, trouble can also travel.
> Disadvantage: a virus can spread | One sick computer can make the others sick. Or: if the server breaks, nobody can work.

# cloud
+ computer
= The cloud | Big computers of another company, which you use through the internet.
= Sync | Keep the same file up to date on all your devices.
= Backup | A spare copy, in case you lose the first.
> Where are the files now? | On one computer in the shop. Ask yourself: what can go wrong, and what is difficult?
> Good: work from anywhere | The owner can open the files at home or on a phone.
> Good: safe from theft and fire | If the computer is stolen, the files are still there.
> Now turn it around | The files are far away, with someone else. What can go wrong now?
> Bad: you need the internet | If the internet is down, you may not get to your files.
> Bad: someone else keeps your information | You must trust that company to keep it safe. You may also have to pay every month.

# online
+ computer
= Newsletter | News that a school or business sends to many people.
= Bcc | Blind carbon copy: people get the email, but nobody can see who else got it.
= Attachment | A file that you send with an email.
> Who gets it? | Hundreds of parents who do not all know each other.
> What if you put them all in To? | Every parent sees every other parent’s email address. That is private information.
> Tip 1: put the addresses in Bcc | Now each parent sees only their own.
> What if the file is very big? | It uses up the parents’ data, and some mailboxes will refuse it.
> Tip 2: send a small PDF, or a link | A link is tiny. People download it only if they want to.
> Subject: Term 1 newsletter | An extra tip. Parents see at once what it is, and do not think it is spam.

# phish
+ computer
= Phishing | A trick message that pretends to be from someone you trust, to steal your password or money.
= Link | Something you click on that opens a website.
> “Your bank card is blocked” | How does it make you feel? Scared. That is what they want, because scared people do not think.
> “Within 1 hour” | They rush you, so that you do not ask anybody. Reason 1: it creates panic with a short deadline.
> “Click here” | The link goes to a fake page that looks like the bank. What you type there goes to the thief. Reason 2: a bank does not ask you to log in through a link in an SMS.
> Do not click | Nothing happens if you leave it alone.
> Phone the bank | Use the number on the back of the card, and <b>not</b> a number in the message. That one could belong to the thief.

# law
+ computer
= Personal information | Facts about you, such as your phone number, address or ID number.
= POPIA | The South African law that protects personal information.
= Permission | Someone says yes before you do it.
> Who gave what, and why? | The members gave their phone numbers to the gym, so that the gym could phone them about their membership.
> What did the gym do? | It gave the numbers to another company, to sell vitamins.
> Is that the same reason? | No. The members said yes to one thing, and their numbers were used for another.
> So what is wrong? | The gym used personal information for something else, without asking. POPIA does not allow that.
> What should it have done? | Ask first: “May we give your number to a vitamin company?” And only share it if the member says yes.

# health
= Ergonomics | Setting up your desk and chair so that your body does not get hurt.
= RSI | Repetitive strain injury: pain because you make the same small movement again and again.
> Problem 1: sore wrists | What does the worker do all day? Type. The same small movement, thousands of times.
> Give it its name | RSI. Using the right word earns marks.
> Tip: take short breaks, and keep the wrists straight | Then explain: “so that the same muscles do not work all the time”.
> Problem 2: tired eyes | The worker looks at one near thing, the screen, for hours.
> Tip: look at something far away every now and then | Explain: “so that the eye muscles can relax”.
> Tip + reason = full marks | If the question says “explain”, a tip alone gets only half.

# info
= PAT | The big project that you do during the year. It counts 25% of your mark.
= Focus question | The one main question that your project answers.
= Source | Where you get information.
= Questionnaire | A list of questions that you give to people.
> “Cellphones at school” | This is a topic, not a question. You could write a whole book about it.
> Ask: what exactly do I want to know? | Rules? Cheating? Learning? Choose <b>one</b>.
> “Should our school let Grade 12s use phones in class for research?” | Now it says who, where and what for. And it has an answer.
> What do people here think? | Only the people at your school can tell you that. So use a questionnaire.
> What happened at other schools? | Someone has probably written about that. So use websites and articles.
> Can I trust it? | For each source, ask: who wrote it, when, and do they want to sell me something?

# ai
+ computer
= AI | Artificial intelligence: computers doing things that normally need a human mind, such as recognising a face.
= Machine learning | The computer learns from many examples, and nobody writes every rule.
= VR | Virtual reality: you wear a headset and see only a made-up world.
= AR | Augmented reality: you see the real world with something added to it.
> A clinic that is far from a hospital | Find the clue: patients are far from specialist doctors. So what could technology do here?
> AI looks at X-rays | It has learnt from thousands of X-rays, so it can warn the nurse about something strange.
> Why is that good? | The patient gets help sooner, and does not have to travel first.
> AR shows where the veins are | A picture is laid over the patient’s real arm. The nurse still sees the arm, so it is AR and not VR.
> What could go wrong? | AI can make a mistake, or learn from bad examples. So a person must still check.
> Finish with the clue | “… so patients in a far-off place get better care.” Always go back to the question.

# digital
+ computer
= Cryptocurrency | Money that exists only on computers, such as Bitcoin. No bank is in charge of it.
= Blockchain | A list of payments that everybody has a copy of, so that nobody can secretly change it.
= Big data | So much information that ordinary programs cannot handle it.
= Crowdfunding | Many people each give a little money to start something.
> Nomsa wants to start a sewing business | The clue: there is an idea but no money.
> Crowdfunding | Nomsa puts the idea on a website. If 500 people each give R100, there is R50 000.
> Why not just a loan? | A loan must be paid back with interest. With crowdfunding, people often get the product or a thank-you gift.
> What could go wrong? | If too few people give, Nomsa may get nothing.
> Should Nomsa take Bitcoin? | Good: it works across the world without a bank. Bad: its value jumps up and down, so R100 today can be R70 next week.
> Give both sides, then choose | “Discuss” means good points, bad points and a decision.
`;

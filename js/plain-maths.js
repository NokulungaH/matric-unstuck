// Slow, beginner version of every Maths lesson. See "Slow steps" in README.md.
// # lesson id   + lessons to read first   = sign or word | meaning   > working | what we did and why
PLAIN.maths = String.raw`
# expo
+ power equation factor
= $2^x$ | 2 multiplied by itself $x$ times. The small number at the top is called the power, or exponent.
= $2^{x+2}$ | The same thing, but with 2 extra twos multiplied in.
= Solve for $x$ | Find the number that $x$ is hiding.
= Surd | A root that does not come out neatly, such as $\sqrt2$.
> 2^{x+2}+2^x=40 | This is the question. In words: “two to some power, plus two to a slightly smaller power, makes 40.” We want to know the power $x$.
> 2^{x+2}=2^x\cdot2^2 | Look only at the first piece. A power counts how many twos are multiplied. $x+2$ twos is the same as $x$ twos, and then 2 more twos. The dot means “times”.
> 2^2=2\times2=4 | We can work out the extra bit. It is just 4.
> 4\cdot2^x+2^x=40 | So the first piece is “4 lots of $2^x$”. Put it back into the question.
> 5\cdot2^x=40 | Pretend $2^x$ is an apple. 4 apples plus 1 apple is 5 apples. So we have 5 lots of $2^x$.
> 2^x=8 | 5 lots make 40, so one lot is $40\div5=8$.
> 2\times2\times2=8 | Now ask: how many twos must I multiply to get 8? Count them: three.
> x=3 | So the power is 3.
> 2^5+2^3=32+8=40 | Check: put 3 where $x$ was. We get 40, so it is right.
? 1 | Look for a square number that fits into 50. 25 does, because $25\times2=50$. The root of 25 is 5, so 5 comes out. The 2 has no neat root, so it stays inside: $5\sqrt2$.
? 2 | Dividing powers means subtracting the small numbers: $(x+1)-(x-1)$. The $x$s cancel, and $1-(-1)=2$. So it is $3^2=3\times3=9$.

# roots
+ equation negative power
= $x^2$ | $x$ times $x$. We say “x squared”.
= Quadratic | An equation where the biggest power is 2, so there is an $x^2$.
= $\pm$ | “Plus or minus”. Do the sum twice: once with plus, once with minus.
= $\sqrt{\;}$ | Square root. $\sqrt{25}=5$, because $5\times5=25$.
= Root | An answer: a value of $x$ that makes the equation true.
> 2x^2-5x-1=0 | We want the numbers that make this true. It does not split into neat brackets, so we use a recipe that always works: the quadratic formula. It is on your information sheet.
> a=2 | The recipe needs three numbers. $a$ is the number in front of $x^2$.
> b=-5 | $b$ is the number in front of $x$. The minus belongs to it, so take it along.
> c=-1 | $c$ is the number standing alone. It also has a minus.
> x=\frac{-b\pm\sqrt{b^2-4ac}}{2a} | This is the recipe. Now we only swap the letters for our numbers.
> -b=-(-5)=5 | Do it piece by piece. The minus of a minus is a plus.
> b^2=(-5)\times(-5)=25 | A minus times a minus is a plus.
> 4ac=4\times2\times(-1)=-8 | One minus in the multiplication, so the answer is negative.
> 25-(-8)=33 | This is the part under the root. Taking away a minus is the same as adding.
> x=\frac{5\pm\sqrt{33}}{4} | Put the pieces back. The bottom is $2a=2\times2=4$.
> x=\frac{5+5,745}{4}=2,69 | First with plus. Your calculator says $\sqrt{33}=5,745$.
> x=\frac{5-5,745}{4}=-0,19 | Then with minus. Both are answers, because a U-shaped graph can cross the ground twice.
? 1 | $\Delta$ (delta) is the part under the root: $b^2-4ac$. You cannot take the square root of $-7$, because no number times itself is negative. So there are no real answers.
? 2 | “Equal roots” means only one answer, and that happens when the part under the root is 0. Here $a=1$, $b=6$ and $c=k$. So $6^2-4k=0$, which is $36=4k$, and $k=9$.

# simul
+ equation bracket factor
= Simultaneous | At the same time. We want one $x$ and one $y$ that make <b>both</b> equations true.
= Substitute | Swap one thing for another thing that is equal to it.
> y=x-1 | This first equation tells us something handy: $y$ is just another name for $x-1$.
> x^2+(x-1)^2=25 | So in the second equation, take out $y$ and put in $(x-1)$. Now there is only one unknown letter.
> (x-1)^2=x^2-2x+1 | “Squared” means times itself: $(x-1)(x-1)$. Multiply each part by each part.
> x^2+x^2-2x+1=25 | Put that back.
> 2x^2-2x+1=25 | One $x^2$ plus another $x^2$ is $2x^2$.
> 2x^2-2x-24=0 | Take 25 away from both sides, so that one side is zero.
> x^2-x-12=0 | Everything can be divided by 2, so make the numbers smaller.
> (x-4)(x+3)=0 | Find two numbers that multiply to $-12$ and add to $-1$. They are $-4$ and $+3$.
> x=4 \text{ or } x=-3 | Two things multiplied give zero only if one of them is zero. $x-4=0$ gives 4, and $x+3=0$ gives $-3$.
> y=4-1=3 | Now find the partner of each $x$. Use the easy equation, $y=x-1$. If $x$ is 4, $y$ is 3.
> y=-3-1=-4 | If $x$ is $-3$, $y$ is $-4$.
> 4^2+3^2=16+9=25 | Check the first pair in the second equation. It works. The answers are the pairs $(4;3)$ and $(-3;-4)$.
? 1 | You want one letter alone. In the first equation $y$ has no number in front of it, so just take $2x$ off both sides: $y=7-2x$. Then put that into the other equation.
? 2 | Each answer is a point where the line and the curve meet. One answer means they meet only once: the line just touches the curve.

# ineq
+ equation factor point
= $>$ | “Is bigger than”. The open side faces the bigger number: $5>3$.
= $<$ | “Is smaller than”.
= Inequality | A question where the answer is a whole stretch of numbers and not only one or two.
> x^2-x-6>0 | In words: “For which numbers $x$ is this sum bigger than zero?” Bigger than zero means positive.
> x^2-x-6=0 | First find where it is exactly zero. Those are the borders between positive and negative.
> (x-3)(x+2)=0 | Find two numbers that multiply to $-6$ and add to $-1$. They are $-3$ and $+2$.
> x=3 \text{ or } x=-2 | These are the two borders. On a number line they cut the line into three pieces.
> x=-3:\;\; 9+3-6=6 | Test one number from the left piece. 6 is positive, so this whole piece works.
> x=0:\;\; 0-0-6=-6 | Test one from the middle piece. It is negative, so the middle does not work.
> x=4:\;\; 16-4-6=6 | Test one from the right piece. Positive, so it works.
> x<-2 \;\text{ or }\; x>3 | So the answer is everything left of $-2$, and everything right of 3. We use “or” because a number cannot be in both pieces.
? 1 | Take out $x$: $x(x-4)\le0$. The borders are 0 and 4. Test 1, which lies between them: $1-4=-3$. That is below zero, so the middle piece is the answer.
? 2 | The borders are $-3$ and 3, because $3^2=9$. Test 0, which lies between them: $9-0=9$. That is above zero, so the middle piece is the answer.

# seq
+ letter equation
= Sequence | Numbers in a row that follow a rule.
= Term | One number in the row.
= $n$ | The seat number: 1st, 2nd, 3rd …
= $T_n$ | The number sitting in seat $n$. So $T_2$ is the second number.
= $a$ | The first number.
= $d$ | How much is added each time.
> 3;\;7;\;11;\;\dots | Look at how the numbers grow.
> 7-3=4 \;\text{ and }\; 11-7=4 | We add 4 every time. A row where you add the same number is called arithmetic. So $d=4$ and the first number is $a=3$.
> T_n=a+(n-1)d | This is the rule. In words: start at the first number, then take $n-1$ steps of size $d$. Why $n-1$? To get to seat 5 you take only 4 steps, because you are already in seat 1.
> 83=3+(n-1)\times4 | The question says the number is 83 and asks which seat. So 83 goes in place of $T_n$, and we look for $n$.
> 80=(n-1)\times4 | Take 3 away from both sides. We have climbed 80 since the start.
> 20=n-1 | Each step is 4, and $80\div4=20$. So we took 20 steps.
> n=21 | 20 steps after seat 1 is seat 21. So 83 is the 21st number.
? 1 | $10\div5=2$, $20\div10=2$ and $40\div20=2$. You multiply by 2 each time, so it is geometric, and $r=2$.
? 2 | The first number is 2 and the step is 3. The 10th number is $2+9\times3=29$. Pair the first and the last: $2+29=31$. Ten numbers make 5 pairs, so $5\times31=155$.

# quadpat
+ letter equation power
= General term, $T_n$ | A rule that gives you any number in the row, if you put in its seat number $n$.
= First differences | The jumps between the numbers.
= Second differences | The jumps between the jumps.
= Quadratic pattern | A row where the jumps change, but the jumps between the jumps are all the same.
> 5;\;10;\;17;\;26 | Write the numbers with space between them.
> +5\quad+7\quad+9 | How much is added each time? $10-5=5$, $17-10=7$, $26-17=9$. The jumps are not the same.
> +2\quad+2 | Look at how the jumps grow: from 5 to 7 is 2, from 7 to 9 is 2. These are the same, so the pattern is quadratic.
> T_n=an^2+bn+c | Every quadratic pattern has a rule of this shape. We must find the three numbers $a$, $b$ and $c$.
> 2a=2 \;\to\; a=1 | The number in the bottom row is always equal to $2a$. Ours is 2, so $a$ is 1.
> 3a+b=5 | The first jump is always equal to $3a+b$. Our first jump is 5.
> 3+b=5 \;\to\; b=2 | We know $a=1$, so $3a=3$. What do we add to 3 to get 5? It is 2.
> a+b+c=5 | The very first number is always $a+b+c$. Ours is 5. That is what you get if you put $n=1$ into the rule.
> 1+2+c=5 \;\to\; c=2 | 1 and 2 make 3, so $c$ must be 2.
> T_n=n^2+2n+2 | Put the three numbers into the rule.
> T_4=16+8+2=26 | Check with seat 4: $4^2=16$, $2\times4=8$, plus 2. We get 26, which is right.
? 1 | The bottom row is always equal to $2a$. If $2a=6$, then $a=3$.
? 2 | The jumps are 4, 6 and 8, and they grow by 2. So $2a=2$ and $a=1$. Then $3a+b=4$ gives $b=1$, and $a+b+c=2$ gives $c=0$. Check seat 3: $9+3=12$. Correct.

# sigma
+ letter bracket
= $\sum$ | The Greek letter sigma. It means “add up”.
= Number at the bottom | Where to start counting.
= Number at the top | Where to stop counting.
= $S_n$ | The total of the first $n$ numbers.
> \sum_{k=1}^{20}(3k+2) | In words: “Put $k=1$ into $3k+2$, then $k=2$, then $k=3$, and so on up to 20. Add up all the answers.”
> k=1:\;\; 3(1)+2=5 | The first number to add. $3(1)$ means $3\times1$.
> k=2:\;\; 3(2)+2=8 | The second number.
> k=3:\;\; 3(3)+2=11 | The third number.
> 5+8+11+\dots | We could add all 20, but look: it goes up by 3 each time. So there is a shortcut.
> a=5,\;\; d=3,\;\; n=20 | The first number is 5, the step is 3, and from 1 to 20 there are 20 numbers.
> k=20:\;\; 3(20)+2=62 | Work out the last number too.
> 5+62=67 | The trick: pair the first with the last. Then the second with the second last: $8+59=67$. Every pair makes 67.
> 10\times67=670 | 20 numbers make 10 pairs. That is the total.
> S_n=\frac n2[2a+(n-1)d] | This formula on your sheet does the same trick: $\frac n2$ is the number of pairs, and the bracket is what each pair makes.
? 1 | Count from 3 up to 10: 3, 4, 5, 6, 7, 8, 9, 10. That is 8 numbers. The quick way is top minus bottom plus 1.
? 2 | Put in $k=1$, 2, 3 and 4. You get 2, 4, 8 and 16. Add them: 30.

# infinity
+ letter fraction
= Geometric | A row where you multiply by the same number each time.
= $r$ | The number you multiply by each time, called the ratio.
= Converge | The total gets closer and closer to one number and does not run away.
> 1+\tfrac12+\tfrac14+\tfrac18+\dots | Start with an easy one. You eat 1 pizza, then half, then a quarter … You go on forever, but you never pass 2 pizzas. The total “converges” to 2.
> 1+2+4+8+\dots | Now multiply by 2 each time. This total runs away. So it only works if the pieces get smaller.
> -1<r<1 | Pieces get smaller only if you multiply by a number between $-1$ and 1, such as a half. That is the rule for “converge”.
> r=\frac{(x-2)^2}{(x-2)}=x-2 | Now our question. What do we multiply by each time? Divide the second piece by the first. One $(x-2)$ cancels, and one is left.
> -1<x-2<1 | Put our $r$ into the rule. In words: “$x-2$ must lie between $-1$ and 1.”
> 1<x<3 | We want $x$ alone, so get rid of the $-2$ by adding 2 to all three parts: $-1+2=1$, and $1+2=3$.
> x=2,5:\;\; r=0,5 | Check with a number between 1 and 3. $2,5-2=0,5$, and half is small enough. It works.
? 1 | What do you multiply by each time? $4\div12=\frac13$. The formula is $S_\infty=\frac a{1-r}$. The bottom is $1-\frac13=\frac23$, and $12\div\frac23=12\times\frac32=18$.
? 2 | Look for pieces that get smaller. $-5\div10=-\frac12$, so each piece is half as big as the one before it. The minus only makes the signs swap, and that is fine.

# rates
+ fraction power
= % | “Out of 100”. So 12% is $12\div100=0,12$.
= p.a. | Per annum, which means per year.
= Compounded monthly | The bank adds interest every month, and next month you also earn interest on that interest.
= Effective rate | What you really earn in a whole year.
> 12\%\div12=1\% | The bank says 12% a year, but works it out every month. There are 12 months, so each month you get 1%.
> 1\%=0,01 | Write it as a decimal: $1\div100$.
> 1+0,01=1,01 | Imagine you put in R1. After a month you have your R1 plus 1 cent. So “add 1%” is the same as “times 1,01”.
> 1,01\times1,01\times\dots | This happens again every month, 12 times.
> (1,01)^{12}=1,1268 | “Times itself 12 times” is a power. On a calculator, type 1,01 then the power key, then 12.
> 1,1268-1=0,1268 | Your R1 became about R1,1268. Take away the R1 that was yours. What is left is the interest.
> 0,1268\times100=12,68\% | Turn it back into a percentage. So “12%” really gives you 12,68%, because you earn interest on interest.
? 1 | If interest is added every month, next month you also earn interest on that interest. The more often it is added, the more you get.
? 2 | Losing 20% means keeping 80%, so multiply by 0,8 each year. After year 1 it is R80 000. After year 2 it is $80\,000\times0{,}8=$ R64 000. In the second year you lose 20% of what is <b>left</b>.

# annuity
+ fraction power order
= Annuity | The same amount paid again and again, at regular times.
= $F$ | Future value: how much there is at the end.
= $x$ | The amount paid each time.
= $i$ | The interest rate for one payment period, as a decimal.
= $n$ | How many payments there are.
> F=\frac{x[(1+i)^n-1]}{i} | Thandi saves every month and wants the total at the end. This formula from your sheet adds up all the payments and all their interest in one go. We only have to fill in the letters.
> x=1000 | Thandi pays R1 000 each month.
> 9\%=0,09 | The interest for a whole year, as a decimal: $9\div100$.
> i=0,09\div12=0,0075 | But Thandi pays monthly, so we need the interest for one month. There are 12 months in a year.
> n=5\times12=60 | 5 years, with 12 payments each year.
> F=\frac{1000[(1,0075)^{60}-1]}{0,0075} | Swap each letter for its number. $1+i$ is $1,0075$.
> (1,0075)^{60}=1,56568 | Now the calculator. Start with the power.
> 1,56568-1=0,56568 | Then finish the bracket.
> 1000\times0,56568=565,68 | Then multiply by 1 000.
> 565,68\div0,0075=75\,424 | Then divide by $i$. If you keep all the decimals on the calculator, you get R75 424,14.
> 60\times1000=60\,000 | Does it make sense? Thandi put in R60 000 of their own money. The other R15 424 is interest.

# balance
+ fraction power equation
= Loan | Money you borrow and pay back with interest.
= $P$ | Present value: the money at the beginning. For a loan, that is what you borrow.
= Outstanding balance | How much you still owe.
= $(1,01)^{-60}$ | A negative power means “divide by it”: 1 divided by $(1,01)^{60}$.
> P=\frac{x[1-(1+i)^{-n}]}{i} | Zanele gets the money now and pays it back later. For money at the beginning we use the $P$ formula.
> i=0,12\div12=0,01 | 12% a year is 1% a month.
> n=5\times12=60 | 5 years of monthly payments.
> 120\,000=\frac{x[1-(1,01)^{-60}]}{0,01} | Fill in what we know. The only letter left is $x$, the monthly payment.
> \frac{1-(1,01)^{-60}}{0,01}=44,95504 | Work out the messy part on the calculator first.
> 120\,000=44,95504\,x | So 44,95504 payments’ worth of money is R120 000.
> x=120\,000\div44,95504=2\,669,33 | Divide. Zanele pays R2 669,33 each month.
> 3\times12=36 | Now the second question. After 3 years, 36 payments are done.
> 60-36=24 | So 24 payments are still left.
> \frac{2669,33\,[1-(1,01)^{-24}]}{0,01} | What you still owe is the value today of the payments that are left. So use the same formula, but with 24 in place of 60.
> \text{R}56\,705,69 | That is what is left to pay. It is a lot after 3 years, because the first payments go mostly to interest.
? 1 | You still owe for the payments that you have <b>not</b> made: $240-200=40$.
? 2 | Altogether you pay $n$ times $x$. You borrowed $P$ of that. The rest is interest. For example: pay R1 200 for a loan of R1 000, and the interest is R200.

# logs
+ power function
= $f(x)$ | “f of x”. A machine called $f$: you put in $x$ and something comes out.
= $f^{-1}$ | The machine running backwards. It is called the inverse. The $-1$ here is <b>not</b> a power.
= $\log_2 8$ | A question: “2 to what power gives 8?” The answer is 3.
> f(2)=3^2=9 | Our machine is $f(x)=3^x$. Put in 2, and out comes 9.
> f^{-1}(9)=2 | The backwards machine must take 9 and give back 2. So in and out swap places.
> y=3^x | Write the machine with $y$ for what comes out.
> x=3^y | Swap $x$ and $y$. That is all that “backwards” means.
> y=\log_3x | We want $y$ alone. Read the line above: “$y$ is the power you put on 3 to get $x$.” The short way to write this is a log.
> 2^x=10 | Now the second question: 2 to what power gives 10?
> 2^3=8 \;\text{ and }\; 2^4=16 | 10 is between 8 and 16. So the power is between 3 and 4, a bit more than 3.
> x=\log_210=3,32 | “2 to what power gives 10” is exactly what a log asks. Use the log key with the small box, and type 2 and 10.
? 1 | The question is: 5 to what power gives 125? $5\times5=25$, and $25\times5=125$. That is three 5s, so the answer is 3.
? 2 | Swap $x$ and $y$: $x=2y+6$. Now get $y$ alone. Take 6 off both sides: $x-6=2y$. Halve everything: $y=\frac12x-3$.

# shift
+ point function equation
= Asymptote | A line that the graph gets closer and closer to, but does not touch.
= Hyperbola | A graph with two curved arms, made by dividing by $x$.
= $(3;4)$ | A point on the graph: 3 across and 4 up.
> y=\frac{a}{x+p}+q | This is the shape of the rule. We must find the numbers $a$, $p$ and $q$.
> y=1 \;\to\; q=1 | $q$ lifts the whole graph up or down, and the flat line lifts with it. The flat line is at 1, so $q$ is 1.
> x=2 | The standing line is at $x=2$. Why is there a line? Because you may not divide by zero. At $x=2$ the bottom of the fraction must be zero.
> 2+p=0 \;\to\; p=-2 | The bottom is $x+p$. With $x=2$ it must make zero, so $p$ is $-2$.
> y=\frac{a}{x-2}+1 | Put in what we have. Only $a$ is missing.
> 4=\frac{a}{3-2}+1 | The graph goes through $(3;4)$. So if $x$ is 3, $y$ must be 4. Put them in.
> 4=\frac a1+1 | $3-2=1$, and dividing by 1 changes nothing.
> 3=a | Take 1 away from both sides.
> y=\frac{3}{x-2}+1 | Put everything together.
? 1 | You may not divide by zero. The bottom, $x+1$, is zero when $x=-1$, so that is the standing line. The $-4$ at the end moves the flat line down to $-4$.
? 2 | The minus in front turns the U upside down, so it is a hill with a highest point. The bracket is zero at $x=-1$, and there $y=5$.

# readgraph
+ point function factor
= $f(x)$ | The height of graph $f$ at that $x$.
= $f(x)\le g(x)$ | “Where is graph $f$ lower than graph $g$, or touching it?”
= Vertical distance | How far apart two graphs are, measured straight up and down.
> f:\;\text{a U shape} | $x^2$ with a plus in front gives a U.
> g:\;\text{a straight line} | There is no $x^2$, so it is straight. A line can cut a U in two places. Between those places the U hangs below the line.
> x^2-2x-3=x+1 | Where do they cross? There they have the same height, so make them equal.
> x^2-3x-4=0 | Bring everything to one side. $-2x-x=-3x$ and $-3-1=-4$.
> (x-4)(x+1)=0 | Two numbers that multiply to $-4$ and add to $-3$: they are $-4$ and $+1$.
> x=4 \text{ or } x=-1 | The crossing points.
> -1\le x\le4 | Between them the U is lower. So the first answer is: all $x$ from $-1$ to 4.
> D=(x+1)-(x^2-2x-3) | Now the distance between the graphs. It is the height of the top one minus the height of the bottom one.
> D=-x^2+3x+4 | Take away the bracket. Every sign inside it changes: $x+1-x^2+2x+3$.
> x=\frac{-1+4}{2}=1,5 | This is an upside-down U, so the biggest distance is at the very top. The top is halfway between the two crossing points.
> D=-(1,5)^2+3(1,5)+4 | Put 1,5 in to find the biggest distance.
> D=-2,25+4,5+4=6,25 | So the greatest distance is 6,25 units.

# derive
+ line function bracket
= Gradient | How steep something is: how far up for each step across.
= $f'(x)$ | “f dash of x”. How steep graph $f$ is at the point $x$. It is also called the derivative.
= $h$ | A tiny step to the right.
= $\lim\limits_{h\to0}$ | “What do we get as $h$ shrinks to nothing?”
> \text{steepness}=\frac{\text{up}}{\text{across}} | For a straight hill you measure how far it goes up, and divide by how far you walked across. A curve changes all the time, so we take a tiny walk.
> x \;\to\; x+h | Start at $x$ and walk a tiny step $h$. Now you are at $x+h$. So “across” is $h$.
> f(x)=3x^2 | Your height at the start.
> f(x+h)=3(x+h)^2 | Your height after the step. It is the same rule, with $(x+h)$ where $x$ was.
> (x+h)^2=x^2+2xh+h^2 | “Squared” means times itself. Multiply $(x+h)(x+h)$, each part by each part.
> f(x+h)=3x^2+6xh+3h^2 | Multiply everything by 3.
> \text{up}=6xh+3h^2 | “Up” is the new height minus the old height. The $3x^2$ is in both, so it disappears.
> \frac{6xh+3h^2}{h}=6x+3h | Divide up by across. Each piece has an $h$ in it, so one $h$ cancels in each.
> h\to0:\;\; 6x+3h\to6x | Now let the step shrink to nothing. $3h$ becomes nothing, and $6x$ stays.
> f'(x)=6x | So this is the steepness at any point. At $x=1$ it is 6. At $x=2$ it is 12: the curve gets steeper.
? 1 | The quick rule: the 2 comes to the front, and the power goes down by one. So $f'(x)=2x$. Put in 2: $2\times2=4$. It goes up 4 for each step across.

# rules
+ line function power
= Derivative, $f'(x)$ | A formula for how steep the graph is.
= Tangent | A straight line that just touches the curve at one point and is equally steep there.
= $m$ | The gradient (steepness) of a straight line.
= $x^{-1}$ | Another way to write $\frac1x$.
> x^3 \;\to\; 3x^2 | The quick rule: bring the power to the front, then make the power one less. The power 3 comes to the front, and 3 becomes 2.
> 2x \;\to\; 2 | $2x$ is a straight line that goes up 2 for every step. So its steepness is just 2.
> f(x)=x^3-2x | Now our question. To write down a straight line we need two things: a point on it, and how steep it is.
> f(2)=2^3-2(2)=4 | The point: put 2 into $f$ to get the height. $8-4=4$, so the point is $(2;4)$.
> f'(x)=3x^2-2 | The steepness: use the quick rule on each piece.
> m=3(2)^2-2=10 | Put 2 in. $3\times4=12$, minus 2 is 10. So the line goes up 10 for every step across.
> y-y_1=m(x-x_1) | The formula for a line, if you know a point $(x_1;y_1)$ and the gradient $m$. It is on your sheet.
> y-4=10(x-2) | Put in our point and our gradient.
> y-4=10x-20 | Multiply out the bracket.
> y=10x-16 | Add 4 to both sides.
> 10(2)-16=4 | Check: at $x=2$ the line has height 4, the same as the curve. Correct.
? 1 | First write it as a power: $\frac4x=4x^{-1}$. The power comes to the front: $4\times-1=-4$. Then one off the power: $-1-1=-2$. So $-4x^{-2}$, which is $-\frac4{x^2}$.
? 2 | First write the root as a power: $\sqrt x=x^{\frac12}$. The $\frac12$ comes to the front. Then one off the power: $\frac12-1=-\frac12$.

# cubic
+ factor function power
= Cubic | The biggest power is 3.
= Turning point | The top of a hill or the bottom of a valley on the graph.
= $f'(x)$ | How steep the graph is.
= $f''(x)$ | How the steepness itself changes. It tells you which way the graph bends.
= Point of inflection | Where the bend changes, from a hill shape to a bowl shape.
> f'(x)=0 | Think of a road over a hill. At the very top the road is level for a moment. Level means the steepness is zero. So we look for where the steepness is zero.
> f'(x)=3x^2-12x+9 | Find the steepness formula: power to the front, then one off the power, for each piece.
> 3x^2-12x+9=0 | Make it equal to zero.
> x^2-4x+3=0 | Divide everything by 3 to make it easier.
> (x-1)(x-3)=0 | Two numbers that multiply to 3 and add to $-4$: they are $-1$ and $-3$.
> x=1 \text{ or } x=3 | The graph is level at these two places.
> f(1)=1-6+9=4 | How high is it there? Put 1 into the <b>original</b> $f$. The first turning point is $(1;4)$.
> f(3)=27-54+27=0 | Put in 3. The second turning point is $(3;0)$.
> f''(x)=6x-12 | For the bend, use the quick rule again, now on $f'$.
> 6x-12=0 \;\to\; x=2 | The bend changes where this is zero.
> f(2)=8-24+18=2 | The height there. So the point of inflection is $(2;2)$, exactly halfway between the hill and the valley.

# optimise
+ equation bracket factor
= Maximum | The biggest possible.
= Minimum | The smallest possible.
= Volume of a box | Length × width × height: how much fits inside.
= $V'$ | How fast the volume changes when $x$ changes.
> \text{height}=x | Take a square piece of card and cut a small square of side $x$ out of each corner. Fold up the sides. The box is as high as the squares you cut out.
> \text{length}=12-x-x=12-2x | The card was 12 cm. You lose $x$ at both ends, so take it off twice.
> \text{width}=12-2x | The card is square, so the width is the same.
> V=x(12-2x)(12-2x) | Volume is length times width times height.
> (12-2x)^2=144-48x+4x^2 | Multiply the two brackets.
> V=4x^3-48x^2+144x | Then multiply everything by $x$. Now it is ready for the quick rule.
> V'=12x^2-96x+144 | Small cuts give a flat box and big cuts give a tiny one. Somewhere in between is the best. At the best point the graph of $V$ is level, so we need the steepness.
> 12x^2-96x+144=0 | Level means the steepness is zero.
> x^2-8x+12=0 | Divide everything by 12.
> (x-2)(x-6)=0 | Two numbers that multiply to 12 and add to $-8$.
> x=2 \text{ or } x=6 | Which one makes sense? If you cut 6 cm from both ends of a 12 cm card, nothing is left. So it must be 2.
> V=2\times8\times8=128 | With $x=2$, each side is $12-4=8$. The biggest box holds 128 cm³.
? 1 | At its highest, the ball stops for a moment, so its speed is zero. The quick rule gives $s'(t)=20-10t$. Make it zero: $10t=20$, so $t=2$.

# prob
+ fraction
= Probability | How likely something is, from 0 (never) to 1 (certain). 0,5 is half the time.
= $P(A)$ | “The probability that $A$ happens.”
= Independent | One does not change the chance of the other, like two different coins.
= Mutually exclusive | They cannot both happen.
= “or” | $A$ happens, or $B$ happens, or both.
> P(A)=0,4 | Imagine 100 learners. 40 of them play soccer. That is $A$.
> P(B)=0,5 | 50 of them sing in the choir. That is $B$. We want to know how many do soccer <b>or</b> choir.
> 40+50=90 | Just adding is wrong, because someone who does both is counted twice.
> 0,4\times0,5=0,2 | So how many do both? “Independent” means we may multiply. Half of the 40 soccer players also sing: 20 learners.
> 0,4+0,5=0,9 | Now do it with the decimals. Add the two chances.
> 0,9-0,2=0,7 | Take away the “both” group once, because it was counted twice. 70 out of 100 learners do at least one.
? 1 | Two things are independent if multiplying their chances gives the chance of both. $0{,}3\times0{,}6=0{,}18$, and that is exactly the number given.

# trees
+ fraction
= Tree diagram | A drawing with a branch for each thing that can happen.
= $\frac58$ | 5 out of 8.
= Without replacement | You keep the ball out, so there is one less for the next turn.
> 5+3=8 | Count all the balls: 5 red and 3 blue make 8.
> P(\text{red first})=\frac58 | 5 of the 8 balls are red.
> 8-1=7 | You keep that ball out. Now 7 balls are left, and 3 of them are still blue.
> P(\text{then blue})=\frac37 | 3 blue out of 7.
> \frac58\times\frac37=\frac{15}{56} | For “first this <b>and</b> then that”, multiply. Top times top is 15, and bottom times bottom is 56.
> \frac38\times\frac57=\frac{15}{56} | But you could also get blue first and then red. 3 out of 8 are blue. Then 7 are left and 5 are red.
> \frac{15}{56}+\frac{15}{56}=\frac{30}{56} | Both stories give one of each colour. For “this story <b>or</b> that story”, add. The bottoms are the same, so only add the tops.
> \frac{30}{56}=\frac{15}{28} | Divide top and bottom by 2 to make it simpler. That is a bit more than half.
? 1 | First red: 5 out of 8. One red ball is gone, so then 4 out of 7. Multiply: $\frac{5\times4}{8\times7}=\frac{20}{56}$. Divide top and bottom by 4: $\frac5{14}$.
? 2 | “At least one blue” is everything except “both red”. All the chances together make 1. So $1-\frac5{14}=\frac{14}{14}-\frac5{14}=\frac9{14}$.

# count
+ order
= Arrange | Put in an order.
= $5!$ | “Five factorial”: $5\times4\times3\times2\times1$.
= Vowels | A, E, I, O, U. In MATRIC they are A and I.
> 3\times2\times1=6 | Start small. In how many ways can 3 people queue? The first place has 3 choices, then 2 people are left, then 1. We multiply the choices: 6 ways. That is $3!$.
> M,\;A,\;T,\;R,\;I,\;C | Now our word. It has 6 letters, but A and I must stay next to each other.
> \boxed{AI} | Tie A and I together, like two friends who hold hands in the queue. They now move as one.
> \boxed{AI},\;M,\;T,\;R,\;C | Count what must be arranged: 1 parcel and 4 letters. That is 5 things.
> 5!=5\times4\times3\times2\times1=120 | Ways to put 5 things in order.
> AI \text{ or } IA | Inside the parcel the friends can swap places. That is 2 ways.
> 120\times2=240 | Each of the 120 orders can happen in 2 ways. So there are 240.
? 1 | Picture 4 empty blocks. Each one can be any of the 10 digits, 0 to 9. So $10\times10\times10\times10=10\,000$.
? 2 | The first block has 10 choices. That digit is used up, so the next has 9, then 8, then 7. Multiply them: 5 040.

# quart
+ order point
= Median, $Q_2$ | The middle number, when they stand in order from small to big.
= Quartile | The numbers that cut the row into four equal parts.
= IQR | Interquartile range: how wide the middle half is.
= Outlier | A number so far away from the rest that it looks strange.
> 3,\;5,\;7,\;8,\;9,\;11,\;12,\;15,\;21 | First check that the numbers go from small to big. Always do this first.
> \text{smallest}=3,\;\; \text{biggest}=21 | Two of the five numbers are easy.
> Q_2=9 | There are 9 numbers. The one in the middle has 4 on each side. That is the median.
> 3,\;5,\;7,\;8 | Now take the lower half, without the 9. There are 4 numbers, so the middle falls between 5 and 7.
> Q_1=\frac{5+7}2=6 | Halfway between two numbers: add them and divide by 2.
> Q_3=\frac{12+15}2=13,5 | Do the same with the upper half: 11, 12, 15, 21.
> \text{IQR}=13,5-6=7,5 | How wide is the middle half? $Q_3$ minus $Q_1$.
> 1,5\times7,5=11,25 | How far is too far? The rule says 1,5 times the IQR past the box.
> 13,5+11,25=24,75 | The fence on the right side. A number above this is an outlier. Our biggest is 21, so it is fine.
> 6-11,25=-5,25 | The fence on the left side. Nothing is below it. So there are no outliers.

# spread
+ line point
= Standard deviation | How far the numbers usually are from the average. Small means close together.
= $\hat y$ | “y hat”. A guess for $y$, made by a line and not measured.
= Regression line | The straight line that fits best between the dots.
= $r$ | How well the dots follow a line. Near 1 or $-1$ is strong. Near 0 means there is almost no link.
> \hat y=22+6x | $x$ is the hours a learner studies and $\hat y$ is the mark we expect. The line says: start at 22 marks, and add 6 for each hour.
> x=5 | We want the mark for 5 hours. So put 5 where $x$ is.
> 6\times5=30 | First multiply: 5 hours, at 6 marks each.
> 22+30=52 | Then add the 22. We expect about 52%.
> r=0,93 | Now “comment on the link”. 0,93 is very close to 1. So the dots lie almost on a line: a strong link.
> r>0 | It is positive, so the two go up together: more hours, more marks. In exam words: a strong positive correlation.

# lines
+ point line trig
= $(-2;1)$ | A place on the graph: 2 to the left, and 1 up.
= Midpoint | The point exactly in the middle.
= Gradient, $m$ | Steepness: up divided by across.
= Inclination, $\theta$ | The angle that the line makes with the flat axis, measured from the right-hand side.
> A(-2;1)\quad B(4;9) | To walk from $A$ to $B$, how far do you go across, and how far up?
> 4-(-2)=6 | Across: from $-2$ to 4 is 6 steps. Taking away a minus is the same as adding.
> 9-1=8 | Up: from 1 to 9 is 8.
> AB^2=6^2+8^2 | Across and up make a corner of 90°, and $AB$ is the long side. That is Pythagoras.
> AB^2=36+64=100 | Square each one and add.
> AB=\sqrt{100}=10 | Which number times itself is 100? So the length is 10.
> \frac{-2+4}2=1 | For the middle, take the average. First the two $x$ numbers: add them and divide by 2.
> \frac{1+9}2=5 | Then the two $y$ numbers. The midpoint is $(1;5)$.
> m=\frac86=\frac43 | Steepness is up divided by across. Divide both by 2 to make it simpler.
> \tan\theta=\frac43 | In a triangle with a 90° corner, tan is also up divided by across. So tan of the angle is the gradient.
> \theta=53,13^\circ | Ask your calculator which angle that is: shift, tan, 4 ÷ 3.
? 1 | Gradient $-1$ means down 1 for each step, so it slopes at 45°, but downhill. The calculator says $-45^\circ$. We measure from the right-hand side, so add 180°: 135°.

# circle
+ point bracket power line
= Centre | The middle point of the circle.
= Radius, $r$ | How far it is from the centre to the edge.
= $(x-a)^2+(y-b)^2=r^2$ | A circle with centre $(a;b)$ and radius $r$.
= Tangent | A straight line that touches the circle at one point.
> x^2+y^2-6x+4y-12=0 | You cannot see the centre in this mess. We want to turn it into the neat form above.
> x^2-6x\quad+\quad y^2+4y\;=\;12 | Put the $x$ pieces together and the $y$ pieces together. Move the $-12$ to the other side, where it becomes $+12$.
> (x-3)^2=x^2-6x+9 | Look at $x^2-6x$. It is almost $(x-3)^2$, only the 9 is missing. Where does 3 come from? It is half of 6. And 9 is $3\times3$.
> (y+2)^2=y^2+4y+4 | The same for $y$: half of 4 is 2, and $2\times2=4$. The 4 is missing.
> (x-3)^2+(y+2)^2=12+9+4 | We add the missing 9 and 4 on the left. To stay fair, we add them on the right too.
> (x-3)^2+(y+2)^2=25 | Now you can read it. The signs swap: the centre is $(3;-2)$. The radius is $\sqrt{25}=5$.
> \frac{2-(-2)}{6-3}=\frac43 | Now the tangent. First the steepness of the radius, from the centre $(3;-2)$ to the point $(6;2)$: up 4, across 3.
> m=-\frac34 | A tangent makes a 90° corner with the radius. To turn a gradient by 90°, flip the fraction and change the sign.
> y-2=-\frac34(x-6) | A line through $(6;2)$ with this steepness.
> y=-\frac34x+\frac{18}4+2 | Multiply out: $-\frac34\times-6=\frac{18}4=4,5$. Then add 2 to both sides.
> y=-\frac34x+\frac{13}2 | $4,5+2=6,5$, and that is $\frac{13}2$.
? 1 | The circle rule has minus signs: $(x-a)^2$. So $x+4$ is $x-(-4)$, and the centre is at $-4$. And $y-1$ gives 1. The 9 is the radius times itself, so the radius is 3.
? 2 | A tangent makes a 90° corner with the radius. Flip the fraction, $\frac25$ becomes $\frac52$, and change the sign from minus to plus.

# cast
+ trig point negative
= $\cos x$ | On a circle with radius 1: how far <b>across</b> you are after turning by angle $x$.
= $\sin x$ | On that circle: how far <b>up</b> you are.
= Quarter (quadrant) | The circle is cut in four: right-up, left-up, left-down and right-down.
= Reduce | Rewrite with a smaller, simpler angle.
> 180^\circ-x | Take $x$ as a small angle, say 30°. Then $180^\circ-x$ is 150°. That is on the left side, still above the ground.
> \sin150^\circ=0,5 | Sin is how high up you are. Your calculator says 0,5.
> \sin30^\circ=0,5 | The same height! 150° is the mirror picture of 30°, so they are equally high.
> \sin(180^\circ-x)=\sin x | So the top is just $\sin x$.
> 90^\circ+x | Now the bottom. With $x=30^\circ$, this is 120°. That is also on the left side.
> \cos120^\circ=-0,5 | Cos is how far across. We are on the left, so it is negative.
> \cos(90^\circ+x)=-\sin x | The size is 0,5, the same as $\sin30^\circ$. With 90° the names swap: cos becomes sin. And we need the minus.
> \frac{\sin x}{-\sin x} | Put the top and the bottom together.
> =-1 | Something divided by itself is 1. There is one minus, so the answer is $-1$.
? 1 | Try it with 45°. $\tan45^\circ=1$, and $\tan225^\circ$ is also 1. Half a turn puts you on the opposite side: left <b>and</b> down. Two minuses divided make a plus, so tan stays the same.
? 2 | Cos is “across”, so negative means on the left. Tan is up divided by across. It is positive if both are minus: left and down. That is the third quarter.

# identity
+ trig fraction bracket
= Identity | Two things that look different, but are always equal, for every $x$.
= Prove | Show with steps that it must be true.
= LHS and RHS | Left-hand side and right-hand side.
= $\cos^2x$ | $\cos x$ times $\cos x$.
> \tan x=\frac{\sin x}{\cos x} | This is where we want to end. Keep it in mind.
> \frac{\sin2x}{1+\cos2x} | Start with the messy side. The problem is the $2x$. We want only $x$.
> \sin2x=2\sin x\cos x | Your information sheet lets you swap $\sin2x$ for this.
> \cos2x=2\cos^2x-1 | There are three choices for $\cos2x$. Take the one with $-1$, because it will kill the $+1$ at the bottom.
> 1+2\cos^2x-1=2\cos^2x | The bottom: $1-1=0$, so only one piece is left.
> \frac{2\sin x\cos x}{2\cos x\cos x} | Write the whole fraction. At the bottom, write $\cos^2x$ as cos times cos.
> \frac{\sin x}{\cos x} | There is a 2 at the top and at the bottom: cancel. There is a $\cos x$ at the top and at the bottom: cancel one.
> =\tan x | That is what we wanted. So the two sides are the same.
? 1 | Look at your sheet: $\cos A\cos B+\sin A\sin B=\cos(A-B)$. Here $A$ is 50° and $B$ is 20°. So it is $\cos(50^\circ-20^\circ)=\cos30^\circ$.
? 2 | Your sheet says $\cos2x=1-2\sin^2x$. Here $x$ is 15°, so it is $\cos30^\circ$. That is $\frac{\sqrt3}2$, or about 0,87.

# general
+ trig factor equation
= General solution | <b>All</b> the angles that work, not only one.
= $k$ | Any whole number, such as $-1$, 0, 1 or 2: how many extra turns you make.
= $k\in\mathbb Z$ | “$k$ is a whole number” in maths writing.
> \sin30^\circ=0,5 | If you turn a full circle, 360°, you are back at the same place. So $\sin390^\circ$ is also 0,5. That is why there are endless answers.
> \sin2x=\cos x | Our question. One side has $2x$ and the other has $x$. We want the same angle everywhere.
> 2\sin x\cos x=\cos x | Swap $\sin2x$ for $2\sin x\cos x$. It is on your sheet.
> 2\sin x\cos x-\cos x=0 | Bring everything to one side.
> \cos x(2\sin x-1)=0 | Both pieces have a $\cos x$ in them. Take it out to the front.
> \cos x=0 \;\text{ or }\; 2\sin x-1=0 | Two things multiplied give zero only if one of them is zero.
> \cos x=0:\;\; x=90^\circ | First part. Cos is “across”. You are at zero across when you are straight up, at 90°, or straight down, at 270°.
> x=90^\circ+k\cdot180^\circ | From straight up to straight down is half a turn, 180°. So you can keep adding 180°.
> 2\sin x=1 \;\to\; \sin x=\tfrac12 | Second part. Add 1 to both sides, then divide by 2.
> x=30^\circ \text{ or } 150^\circ | Sin is “up”. You are half way up in two places: at 30° on the right, and at its mirror picture, 150°, on the left.
> +\,k\cdot360^\circ | You can add full turns to both. So $x=30^\circ+k360^\circ$ or $x=150^\circ+k360^\circ$, with $k\in\mathbb Z$.
? 1 | $\tan45^\circ=1$. The tan graph repeats after half a turn, 180°. So keep adding 180°.
? 2 | You have $2x$ and want $x$, so divide everything by 2. $60\div2=30$, and $360\div2=180$.

# trigraph
+ trig function
= Wave | The graph of sin or cos. It goes up and down in the same way forever.
= Amplitude | How tall the wave is, from the middle to the top.
= Period | How many degrees one full wave takes before it starts again.
= Range | All the heights that the graph can reach.
> y=\cos x | The plain wave: it goes from $-1$ up to 1, and one wave takes 360°.
> y=2\cos3x-1 | Our wave has three changes: a 2, a 3 and a $-1$. Take them one at a time.
> \text{Amplitude}=2 | The 2 in front makes the wave twice as tall.
> 360^\circ\div3=120^\circ | The 3 inside squeezes the wave, so that 3 waves fit where there was one. So one wave takes 120°. That is the period.
> \text{Middle at }-1 | The $-1$ at the end drops the whole wave down by 1. So its middle line is now at $-1$.
> -1+2=1 | The top: go 2 up from the middle.
> -1-2=-3 | The bottom: go 2 down from the middle.
> -3\le y\le1 | The range: the wave stays between $-3$ and 1.
? 1 | The number with $x$ is a half. One wave normally takes 360°. $360\div\frac12=360\times2=720$. A small number stretches the wave.
? 2 | Cos is at its top when the bracket is 0. That was at $x=0$, and now it is at $x=30^\circ$. So everything moved 30° to the right.

# triangle
+ trig power equation
= $\triangle ABC$ | A triangle with corners $A$, $B$ and $C$.
= $\hat A$ | The angle at corner $A$.
= $a$ | The side <b>across from</b> angle $A$. Small letters are sides and capital letters are angles.
= Opposite | Across from.
> b=7,\;\; c=5,\;\; \hat A=60^\circ | Make a quick drawing. Two sides of 7 and 5 start at corner $A$, with 60° between them. We want the third side, $a$.
> \text{Which rule?} | There is no 90° corner, so Pythagoras alone does not work. There are two other rules. The sine rule needs an angle <b>and</b> the side across from it. We know $\hat A$, but not $a$. So use the cosine rule.
> a^2=b^2+c^2-2bc\cos A | The cosine rule. It is Pythagoras with a correction at the end, for a corner that is not 90°.
> a^2=7^2+5^2-2(7)(5)\cos60^\circ | Swap the letters for numbers.
> 7^2+5^2=49+25=74 | The Pythagoras part.
> 2\times7\times5=70 | The first part of the correction.
> 70\times\cos60^\circ=70\times0,5=35 | Your calculator says $\cos60^\circ=0,5$.
> a^2=74-35=39 | Take the correction away. Do the multiplying first and the taking away last.
> a=\sqrt{39}=6,24 | We have $a$ times $a$, and we want $a$. So take the square root.

# trig3d
+ angle trig equation
= Vertical | Standing straight up, like a pole.
= Angle of elevation | How far you must tilt your eyes up from level ground to see the top.
= $R\hat QS$ | The angle at the middle letter, $Q$.
> P \text{ top, } Q \text{ foot, } R \text{ and } S \text{ on the ground} | Picture it. $PQ$ is a tower. You stand at $R$ and a friend stands at $S$, 100 m from you. The foot of the tower, you and your friend make a triangle flat on the ground.
> \text{Two triangles} | There is a second triangle, standing up: the top of the tower, its foot, and you. The two triangles share one side: $QR$, from you to the tower. So first find $QR$.
> 180^\circ-50^\circ-60^\circ=70^\circ | On the ground: the three angles of a triangle always add to 180°. So the angle at the tower is 70°.
> \frac{QR}{\sin60^\circ}=\frac{RS}{\sin70^\circ} | The sine rule: each side divided by the sin of the angle across from it gives the same number. $QR$ is across from 60°, and $RS$ is across from 70°.
> \frac{QR}{\sin60^\circ}=\frac{100}{\sin70^\circ} | $RS$ is 100 m.
> QR=\frac{100\times\sin60^\circ}{\sin70^\circ} | Multiply both sides by $\sin60^\circ$ to get $QR$ alone.
> QR=92,16 | You are 92,16 m from the tower.
> \tan40^\circ=\frac{PQ}{QR} | Now the standing triangle. It has a 90° corner at the foot. Tan is the side across from the angle (the tower) divided by the side next to it (the ground).
> PQ=92,16\times\tan40^\circ | Multiply both sides by $QR$.
> PQ=77,33 | The tower is 77,33 m high. That is about 25 floors, so it is a sensible answer.

# theorems
+ angle
= Theorem | A fact that is always true and has been proved.
= Chord | A straight line from one point on a circle to another.
= Arc | A piece of the circle’s edge.
= $A\hat OB$ | The angle at $O$, between the lines to $A$ and to $B$.
= Cyclic quad | A shape with four corners that all lie on one circle.
> A\hat OB=110^\circ | Picture a round pizza. $O$ is the middle. Two cuts go from the middle to $A$ and $B$ on the crust, with 110° between them.
> C \text{ on the big arc} | Someone sits at $C$, on the crust on the far side, and looks at $A$ and $B$. From farther away, the same piece looks narrower. The fact is: exactly half as wide.
> \hat C=110^\circ\div2=55^\circ | So divide by 2. In the exam you must also write the reason: ∠ at centre = 2 × ∠ at circumference.
> A,\;C,\;B,\;D | Now $D$. All four points lie on the circle. Join them in order and you get a shape with four corners: a cyclic quad.
> \hat C+\hat D=180^\circ | The fact about such a shape: corners across from each other add up to 180°. The reason is: opp ∠s of cyclic quad.
> \hat D=180^\circ-55^\circ=125^\circ | Take away the one you know.

# cyclic
+ angle letter
= Quadrilateral | A shape with four straight sides.
= Cyclic | All four corners lie on one circle.
= Converse | A fact used backwards.
= $\therefore$ | “Therefore”, or “so”.
> \text{cyclic}\;\to\;\text{opposite corners make }180^\circ | We know this fact: if the corners lie on a circle, opposite corners add up to 180°.
> 180^\circ\;\to\;\text{cyclic} | It also works backwards. If opposite corners add up to 180°, the four corners must lie on a circle. So we only have to add two angles.
> \hat A+\hat C | In a shape called $ABCD$, you walk around from $A$ to $B$ to $C$ to $D$. So $A$ and $C$ are across from each other.
> (2x+10^\circ)+(170^\circ-2x) | Put in what the question gives for each.
> 2x-2x=0 | The $x$ parts cancel. So it does not matter what $x$ is.
> 10^\circ+170^\circ=180^\circ | The numbers make exactly 180°.
> \therefore ABCD\text{ is cyclic} | So the corners lie on a circle. Write the reason: converse opp ∠s of cyclic quad.

# similar
+ angle fraction equation
= $DE\parallel BC$ | $DE$ and $BC$ are parallel: they run next to each other like train tracks and never meet.
= Similar, $|||$ | The same shape, but a different size, like a photo and its enlargement.
= In proportion | They grow by the same number of times.
> AD=4,\;\; DB=6 | Draw a big triangle $ABC$ with $A$ at the top. A line $DE$ cuts across it, parallel to the bottom. On the left side, the top piece is 4 and the bottom piece is 6.
> \frac{AD}{DB}=\frac{AE}{EC} | A parallel line cuts both sides in the same way. So “top piece over bottom piece” is the same on the left and on the right.
> \frac46=\frac5{EC} | Put in the numbers. On the right side, the top piece is 5.
> 4\times EC=6\times5=30 | Multiply across the equals sign, corner to corner.
> EC=30\div4=7,5 | Divide by 4.
> \triangle ADE\;|||\;\triangle ABC | Now $DE$. The small top triangle has the same angles as the whole triangle, so it is a smaller copy.
> AB=4+6=10 | The whole left side of the big triangle. Be careful: it is not 6.
> \frac{AD}{AB}=\frac4{10} | So the small triangle is $\frac4{10}$ of the size of the big one.
> DE=\frac4{10}\times20=8 | The bottom shrinks in the same way: $20\times4\div10=8$.
? 2 | $AD:DB=2:3$ means 2 parts on top and 3 parts below. The right side is cut in the same way. The whole side is $2+3=5$ parts, so $AE:AC=2:5$.

# proofs
+ angle letter
= Proof | A chain of steps that nobody can argue with. Each step has a reason.
= Construction | An extra line that you draw to help you.
= $\hat O_1$ | One of the angles at $O$. The small number tells you which one.
> \text{Draw a circle with }A,B,C,D\text{ on it} | Join the four points in order. We must show that corner $A$ and corner $C$ add up to 180°.
> \text{Draw }BO\text{ and }DO | $O$ is the centre. These two extra lines make two angles at $O$: one on each side. Together they go all the way around.
> \hat O_1=2\hat A | We already know this fact: the angle in the middle is twice the angle on the edge. $\hat O_1$ is the middle angle that belongs to $A$.
> \hat O_2=2\hat C | The same fact for the other side. $\hat O_2$ belongs to $C$.
> \hat O_1+\hat O_2=360^\circ | Once all the way around a point is a full turn.
> 2\hat A+2\hat C=360^\circ | Swap $\hat O_1$ and $\hat O_2$ for what they are equal to.
> \hat A+\hat C=180^\circ | Divide everything by 2. That is what we had to show.
`;

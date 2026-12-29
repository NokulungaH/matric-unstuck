// Slow, beginner version of every Physical Sciences lesson. Same format as plain-maths.js.
PLAIN.science = String.raw`
# newton
+ arrows rearrange
= Force, $F$ | A push or a pull. Measured in newton (N). An apple in your hand pushes down with about 1 N.
= Net force | What is left when you put all the forces together.
= Acceleration, $a$ | How quickly the speed changes. $4\text{ m}\cdot\text{s}^{-2}$ means: every second, 4 m/s faster.
= Tension, $T$ | The pull inside a rope.
= Frictionless | So smooth that nothing holds it back.
> \text{3 kg block}\;-\;\text{rope}\;-\;\text{2 kg block} | Picture two boxes on ice, tied together. You pull the front one with 20 N, and the back one follows.
> 3+2=5\text{ kg} | They move together, so first treat them as one big box of 5 kg.
> F_{\text{net}}=ma | Newton’s second law in words: force = mass × acceleration. The heavier it is, or the quicker you want it to speed up, the harder you must pull.
> 20=5\times a | The force is 20 N and the mass is 5 kg.
> a=20\div5=4 | So every second they go 4 m/s faster, in the direction that you pull. We write $4\text{ m}\cdot\text{s}^{-2}$ forward.
> \text{Now only the back box} | What pulls the back box? Only the rope. You do not touch it.
> T=2\times4 | Use the same law for this box: its mass is 2 kg and it also speeds up at 4.
> T=8\text{ N} | So the rope pulls with 8 N. It is less than 20 N, because the rope has to move only the small box.

# momentum
+ arrows rearrange
= Momentum, $p$ | How hard it is to stop something: mass times velocity.
= Velocity, $v$ | Speed with a direction, such as 3 m/s east.
= At rest | Standing still, so the speed is 0.
= Isolated system | Nothing from outside pushes or pulls on the objects.
= Elastic | A collision where no kinetic (movement) energy is lost.
> p=mv | Momentum is mass times velocity. We count it for each trolley.
> 2\times3=6 | The first trolley: 2 kg, moving at 3 m/s. It has 6 units of momentum, to the east.
> 1\times0=0 | The second trolley stands still, so it has none.
> 6+0=6 | The total before the crash is 6.
> \text{Total after}=6 | The big rule: in a crash, momentum is shared but not lost. So after the crash the total is still 6.
> 2+1=3\text{ kg} | They stick together, so now there is one object of 3 kg.
> 6=3\times v | Momentum = mass × velocity. Which velocity makes it 6?
> v=2 | $6\div3=2$. So they roll on together at 2 m/s to the east.
> E_k=\tfrac12mv^2 | Is it elastic? Compare the movement energy before and after. This is the formula for it: half × mass × speed × speed.
> \tfrac12\times2\times3\times3=9\text{ J} | Before the crash.
> \tfrac12\times3\times2\times2=6\text{ J} | After the crash.
> 9\ne6 | They are not equal. 3 J turned into sound, heat and bent metal. So the crash is inelastic.
? 1 | Say it goes in at $+mv$. It comes back the other way, so $-mv$. The change is end minus start: $-mv-mv=-2mv$. To turn it around, you first take away all its momentum, and then give it the same again.

# projectile
+ arrows rearrange maths-negative
= $v_i$ | The velocity at the start (i for initial).
= $v_f$ | The velocity at the end (f for final).
= $\Delta y$ | How far up or down it has moved. The triangle $\Delta$ means “change in”.
= $\Delta t$ | How much time has passed.
= $9{,}8\text{ m}\cdot\text{s}^{-2}$ | What gravity does to anything that falls: each second it changes the speed by 9,8 m/s, downwards.
> \text{Choose: up is }+ | We need plus and minus to show direction. If up is plus, then down is minus.
> v_i=+20 | You throw the ball upwards at 20 m/s. Up, so plus.
> a=-9,8 | Gravity pulls down, so minus.
> v_f=0 | At the very top the ball stops for a moment before it comes down. So there its velocity is 0.
> v_f^2=v_i^2+2a\Delta y | Choose the formula that has what we know, and the height that we want. This one needs no time, and we do not know the time yet.
> 0=400+2(-9,8)\Delta y | $20^2=400$. Put in the numbers.
> 0=400-19,6\,\Delta y | $2\times-9,8=-19,6$.
> 19,6\,\Delta y=400 | Move it to the other side, where it becomes plus.
> \Delta y=20,41\text{ m} | $400\div19,6$. That is about as high as a 6-storey building.
> 20\div9,8=2,04\text{ s} | Now the time. The ball starts at 20 and loses 9,8 every second. So it takes 2,04 s until nothing is left: the top.
> 2,04\times2=4,08\text{ s} | Coming down takes as long as going up. So it is back in your hand after 4,08 s.

# energy
+ rearrange maths-power maths-negative
= Work, $W$ | Energy that a force gives to something, or takes away. Measured in joule (J).
= $E_k$ | Kinetic energy: energy of moving. $\frac12mv^2$.
= $E_p$ | Potential energy: energy saved up by being high. $mgh$.
= Non-conservative force | A force such as friction that turns movement into heat.
> \text{At the top: high, not moving} | Picture a box on a rough slide, 5 m up. It has “height energy” and no “moving energy”.
> E_p=mgh=2\times9,8\times5=98\text{ J} | How much height energy? Mass × gravity × height.
> \text{At the bottom: moving, not high} | Now the height energy is 0, and the box has moving energy.
> E_k=\tfrac12\times2\times8\times8=64\text{ J} | Half × mass × speed × speed.
> 98\;\to\;64 | It started with 98 J and ended with only 64 J. So where is the rest?
> 98-64=34\text{ J} | Friction took it and turned it into heat. That is why your hands get warm when you rub them.
> W_f=-34\text{ J} | Friction took energy <b>away</b>, so the work done by friction gets a minus.

# doppler
+ rearrange maths-fraction
= Frequency, $f$ | How many waves reach you each second. Measured in hertz (Hz). More waves means a higher sound.
= Source, $s$ | The thing that makes the sound.
= Listener, $L$ | The one who hears it.
= $v$ | The speed of sound: here 340 m/s.
> \text{Before you calculate: higher or lower?} | The ambulance comes towards you. It drives after its own sound waves and squashes them together. So more waves reach you each second, and the sound is higher. The answer must be more than 700.
> f_L=\frac{v\pm v_L}{v\pm v_s}\times f_s | The formula from your sheet. $f_s$ is the real sound, and $f_L$ is what you hear.
> v_L=0 | You are the listener and you stand still. So the top is just 340.
> 340-30=310 | The bottom has $\pm$: you must choose. We want a bigger answer, and dividing by a smaller number gives a bigger answer. So choose minus.
> f_L=\frac{340}{310}\times700 | Put everything in.
> \frac{340}{310}=1,0968 | So you hear the sound about 1,1 times as high.
> 1,0968\times700=767,74\text{ Hz} | More than 700, just as we said at the start.
? 2 | “Red-shifted” means that the light waves look longer, because red light has longer waves. Waves stretch when the thing that makes them moves away.

# charges
+ units sci maths-fraction
= Charge, $Q$ | How electric something is. Measured in coulomb (C). It can be plus or minus.
= $\mu\text{C}$ | Microcoulomb: a millionth of a coulomb.
= $k$ | A fixed number, $9\times10^9$. It is on your sheet.
= $r$ | The distance between the two charges, in metres.
> F=\frac{kQ_1Q_2}{r^2} | The formula for the pull or push between two charges. More charge makes it stronger, and more distance makes it weaker.
> 2\;\mu\text{C}=2\times10^{-6}\text{ C} | The formula wants coulomb. “Micro” means divided by a million, and we write that as $\times10^{-6}$.
> 3\;\mu\text{C}=3\times10^{-6}\text{ C} | The other one. Leave out its minus: that is only for the direction later.
> 30\text{ cm}=0,3\text{ m} | The formula wants metres. Divide by 100.
> r^2=0,3\times0,3=0,09 | The distance must be squared.
> 9\times2\times3=54 | Now the top. First multiply the ordinary numbers.
> 10^9\times10^{-6}\times10^{-6}=10^{-3} | Then the tens: add the powers. $9-6-6=-3$.
> 54\times10^{-3}=0,054 | $10^{-3}$ means divide by 1 000.
> F=0,054\div0,09=0,6\text{ N} | Top divided by bottom.
> +\;\text{ and }\;- | Now the signs. One is plus and one is minus. Opposites attract, so they pull towards each other.

# circuits
+ rearrange maths-fraction
= Current, $I$ | How much electricity flows past each second. Measured in ampere (A).
= Voltage, $V$ | How hard the electricity is pushed. Measured in volt (V).
= Resistance, $R$ | How hard it is to get through. Measured in ohm ($\Omega$).
= Series | One after the other, on one road.
= Parallel | Next to each other, so the road splits.
= Emf, $\varepsilon$ | All the volts that the battery makes.
= Internal resistance, $r$ | The resistance inside the battery itself.
> V=I\times R | The most important rule: volts = current × resistance.
> 3\;\Omega\text{ and }6\;\Omega\text{ side by side} | We want one number for the whole circuit. Start with the part where the road splits.
> \frac{3\times6}{3+6} | For two resistors in parallel: multiply them, then divide by their sum.
> \frac{18}{9}=2\;\Omega | So this pair acts like one resistor of 2 Ω. That is less than each of them, because two roads are easier than one.
> 2+3,5=5,5\;\Omega | The 3,5 Ω comes after it on the same road. In series you simply add.
> 5,5+0,5=6\;\Omega | The electricity must also get through the battery itself. Add its 0,5 Ω.
> 12=I\times6 | The battery makes 12 V, and it pushes through 6 Ω in total.
> I=2\text{ A} | $12\div6=2$.
> 2\times0,5=1\text{ V} | How many volts does the battery use up inside itself? Current × its own resistance.
> 12-1=11\text{ V} | The rest gets out. That is what the voltmeter shows.

# motors
+ rearrange
= Motor | Electricity goes in, movement comes out. Like a fan.
= Generator | Movement goes in, electricity comes out. Like a wind turbine.
= AC | Alternating current: it flows forwards and backwards, many times a second. That is what comes out of a wall plug.
= DC | Direct current: it flows one way only. That is what a battery gives.
= rms | A kind of average for AC. It is the number that people normally use, such as 230 V.
= Power, $P$ | How much energy is used each second. Measured in watt (W).
> P=V\times I | Power = volts × current. It also works for AC, if you use the rms numbers.
> 2300=230\times I | The kettle uses 2 300 W, and the wall plug gives 230 V.
> I=2300\div230=10\text{ A} | So 10 A flows. This is the rms current.
> \text{AC goes up and down like a wave} | So sometimes there is more than 10 A, and sometimes less. The question also wants the highest point of the wave: the peak.
> \sqrt2=1,414 | For this kind of wave the peak is always 1,414 times the rms.
> 10\times1,414=14,14\text{ A} | So multiply. The peak must come out bigger than the rms, and it does.

# photo
+ sci units
= Photon | One tiny packet of light.
= $h$ | Planck’s constant, a fixed number: $6{,}63\times10^{-34}$. It is on your sheet.
= Frequency, $f$ | For light, this decides the colour. Blue is higher than red.
= Work function, $W_0$ | The “price” to get one electron out of the metal.
> \text{coin}\;-\;\text{price}\;=\;\text{change} | Think of the vending machine. The packet of light is the coin. The work function is the price. What is left over makes the electron move.
> E=h\times f | How much is one coin worth? Planck’s constant × frequency.
> 6,63\times8=53,04 | Multiply the ordinary numbers.
> 10^{-34}\times10^{14}=10^{-20} | Then the tens: add the powers. $-34+14=-20$.
> 53,04\times10^{-20}=5,30\times10^{-19} | Write it with one digit before the comma. Move the comma one place, so the power goes up by one.
> 5,30>3,84 | Compare the coin with the price. Both have $\times10^{-19}$, so just look at the front. The coin is worth more than the price. So yes, electrons come out.
> 5,30-3,84=1,46 | The change.
> E_k=1,46\times10^{-19}\text{ J} | That is the most moving energy that an electron can have.

# moles
+ atoms balance rearrange
= Mole (mol) | A counting word, like “dozen”. A dozen is 12, and a mole is a huge number, because atoms are tiny.
= $n$ | How many moles.
= $m$ | The mass in grams.
= $M$ | Molar mass: how many grams one mole weighs. Read it off the periodic table.
= STP | Standard conditions: 0 °C and normal air pressure. Then one mole of any gas fills 22,4 dm³.
= dm³ | The same as a litre.
> \mathrm{Mg+2HCl\to MgCl_2+H_2} | A recipe. In words: 1 magnesium and 2 hydrochloric acid make 1 magnesium chloride and 1 hydrogen gas.
> M(\mathrm{Mg})=24 | On the periodic table, Mg has the number 24. So one mole of magnesium weighs 24 g.
> n=\frac mM=\frac6{24} | We have 6 g. How many groups of 24 g is that? Divide.
> n=0,25\text{ mol} | A quarter of a mole.
> 1\,\mathrm{Mg}\;\to\;1\,\mathrm{H_2} | Look at the recipe. No number in front means 1. So each magnesium gives one hydrogen.
> n(\mathrm{H_2})=0,25\text{ mol} | So a quarter of a mole of magnesium gives a quarter of a mole of hydrogen.
> 1\text{ mol}=22,4\text{ dm}^3 | One mole of gas would fill 22,4 litres.
> 0,25\times22,4=5,6\text{ dm}^3 | We have a quarter of that: 5,6 litres of hydrogen.
? 1 | The recipe says 2 hydrogen for each 1 oxygen. With 4 hydrogen you use only 2 oxygen, but you have 3. So the hydrogen is finished first, and 1 oxygen is left over.
? 2 | Change to dm³ first: $250\div1\,000=0{,}25$. Then moles are concentration × volume: $0{,}2\times0{,}25=0{,}05$.

# naming
+ atoms
= Organic | Chemistry of molecules built from carbon (C).
= Chain | Carbon atoms holding hands in a row.
= Branch | A shorter piece that hangs from the chain.
= Alkane | A molecule with only C and H and only single bonds. The name ends in -ane.
> \mathrm{CH_3-CH(CH_3)-CH_2-CH_3} | Write it with lines to see the row. Something in brackets hangs from the carbon before it.
> \mathrm{C-C-C-C} | Look only at the carbons in the row, and count them: 4.
> 4\;\to\;\text{but} | Each length has its own name: 1 meth, 2 eth, 3 prop, 4 but. So the name has “but” in it.
> \text{but}+\text{ane}=\text{butane} | All the bonds are single, so it ends in -ane.
> \mathrm{CH_3}\;\to\;\text{methyl} | Now the piece that hangs down. It has 1 carbon: “meth”. A hanging piece ends in -yl.
> \text{From the left: 2}\qquad\text{From the right: 3} | On which carbon does it hang? Count from both sides, and use the smaller number: 2.
> \text{2-methylbutane} | Put it together: where it hangs, what hangs there, and how long the chain is.

# boiling
+ atoms
= Molecule | A few atoms joined together.
= Boiling | A liquid turns into a gas: the molecules let go of each other.
= Intermolecular forces | How strongly one molecule holds on to the <b>next</b> molecule.
= Hydrogen bond | A strong kind of hold. It happens when H is joined to O, N or F.
= London force | A weak kind of hold. All molecules have it.
> \text{Ethanol: 78 °C}\qquad\text{Propane: }-42\text{ °C} | Ethanol is the alcohol in hand sanitiser. Propane is a gas you can braai with. They are about equally heavy, but propane boils far more easily. Why?
> \mathrm{CH_3CH_2OH}\qquad\mathrm{CH_3CH_2CH_3} | Compare them. Ethanol has an OH at the end, and propane does not.
> \text{Ethanol: hydrogen bonds} | Because H is joined to O, the ethanol molecules hold each other tightly.
> \text{Propane: only London forces} | Propane has nothing special, so its molecules hold each other weakly.
> \text{Stronger hold}\to\text{more energy} | To boil, molecules must be pulled apart. If they hold tightly, you need more energy.
> \text{More energy}\to\text{higher temperature} | More energy means you must make it hotter. So ethanol boils at a higher temperature. Say all four parts in the exam: the difference, both forces, which is stronger, and the energy.

# orgreact
+ atoms naming
= Reaction | Molecules change into other molecules.
= Double bond, C=C | Two carbons that hold each other with two hands.
= Alkene | A molecule with a double bond. The name ends in -ene.
= Catalyst | Something that makes a reaction faster and is not used up.
> \mathrm{CH_2{=}CH-CH_3} | This is propene. “Prop” is 3 carbons, and “ene” means there is a double bond.
> \mathrm{H-OH} | This is water, $\mathrm{H_2O}$, written as two pieces: an H and an OH.
> \mathrm{C{=}C}\to\mathrm{C-C} | One of the two bonds opens. Now each of the two carbons has a free hand.
> \text{H to one, OH to the other} | The two pieces of water take those free hands. Two molecules became one, so we call it <b>addition</b>. Adding water has its own name: <b>hydration</b>.
> \mathrm{CH_2}\text{ or }\mathrm{CH}\text{?} | Which carbon gets the H? The first has 2 H atoms, and the second has only 1. The one that already has more gets more. So H goes to the first.
> \text{OH goes to carbon 2} | The OH takes the other one, in the middle.
> \mathrm{CH_3-CH(OH)-CH_3} | This is the new molecule.
> \text{propan-2-ol} | Its name: 3 carbons (propan), an OH (-ol), on carbon 2.
? 1 | The alcohol gives the first word: ethanol becomes ethyl. The acid gives the second word: propanoic acid becomes propanoate. The name is ethyl propanoate.

# rate
+ maths-fraction maths-line
= Reaction rate | How fast a reaction goes: how much is made, or used up, each second.
= Collision | Two particles bumping into each other.
= Effective collision | A bump that is hard enough, and the right way round, so that something really changes.
= Reactants | What you start with.
> \text{speed}=\frac{\text{how much}}{\text{how long}} | It is just like the speed of a car: kilometres divided by hours. Here it is gas divided by seconds.
> \frac{48}{60}=0,8 | 48 cm³ of gas in 60 seconds. So 0,8 cm³ of gas every second.
> \text{Start: full of particles} | Why does it slow down? Imagine a dance floor full of people with their eyes closed. They bump into each other all the time.
> \text{Later: fewer particles} | In the reaction, particles that have reacted are gone. The floor gets emptier.
> \text{Fewer bumps each second} | With fewer people there are fewer bumps. So the reaction gets slower.
> \text{Nothing left: it stops} | When one of the reactants is finished, no more gas is made. The graph becomes flat.

# equil
+ balance maths-power maths-fraction
= $\rightleftharpoons$ | The reaction goes both ways at the same time.
= Equilibrium | Both ways are equally fast, so the amounts stay the same.
= $[\mathrm{N_2}]$ | Square brackets mean concentration: how many moles in each dm³.
= $K_c$ | A number that says whether you end with mostly products (large) or mostly reactants (small).
> \mathrm{N_2+3H_2\rightleftharpoons2NH_3} | Left is what you start with: nitrogen and hydrogen. Right is what you make: ammonia, used for fertiliser.
> K_c=\frac{\text{right}}{\text{left}} | The rule: what you make goes on top, and what you started with goes at the bottom.
> 2\,\mathrm{NH_3}\to[\mathrm{NH_3}]^2 | A number in front becomes a power. There is a 2 in front of ammonia, so square it.
> 3\,\mathrm{H_2}\to[\mathrm{H_2}]^3 | A 3 in front of hydrogen, so the power is 3. Nitrogen has no number, which means 1.
> K_c=\frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3} | Two things next to each other are multiplied.
> 0,4\times0,4=0,16 | The top.
> 0,2\times0,2\times0,2=0,008 | The hydrogen part at the bottom.
> 0,5\times0,008=0,004 | Multiply by the nitrogen.
> K_c=0,16\div0,004=40 | 40 is more than 1. So there is more on the right: mostly product.
? 1 | Exothermic means that the forward reaction gives off heat. If you add heat, the system wants to get rid of it. So it runs backwards, which uses up heat. You end with less product.

# acids
+ atoms balance moles
= Acid | Something that gives away $\mathrm{H^+}$. Lemon juice and vinegar are acids.
= Base | Something that takes $\mathrm{H^+}$. Bicarb and soap are bases.
= Neutralise | Mix just enough acid and base so that they cancel each other out.
= Concentration, $c$ | How much is dissolved in each litre. Like how strong you mix your cooldrink.
= Titration | Carefully adding an acid to a base, to find out how strong one of them is.
> \mathrm{H_2SO_4+2NaOH\to Na_2SO_4+2H_2O} | The recipe. One sulphuric acid cancels <b>two</b> sodium hydroxide, because it has two H to give.
> 20\text{ cm}^3=0,02\text{ dm}^3 | We need dm³ (litres). There are 1 000 cm³ in a dm³, so divide by 1 000.
> n=c\times V | How many moles? Concentration × volume.
> 0,1\times0,02=0,002\text{ mol} | That is how much acid was used.
> 2\times0,002=0,004\text{ mol} | The recipe says twice as much base as acid. So there were 0,004 moles of base.
> 25\text{ cm}^3=0,025\text{ dm}^3 | The volume of the base, also in litres.
> c=n\div V | We want its concentration: moles divided by litres.
> 0,004\div0,025=0,16 | So the base has a concentration of $0,16\text{ mol}\cdot\text{dm}^{-3}$.
? 1 | $0{,}01$ is $10^{-2}$, and HCl splits up completely. pH asks for the power of ten, without the minus. So the pH is 2.

# electro
+ atoms maths-negative
= Electron, $e^-$ | A tiny negative particle. Electricity is electrons that move.
= Ion | An atom that has lost or gained electrons, such as $\mathrm{Zn^{2+}}$, which has lost 2.
= Oxidation | Losing electrons.
= Reduction | Gaining electrons.
= Anode and cathode | The two metal pieces. Oxidation happens at the anode, and reduction at the cathode.
= $E^\theta$ | A number from your table. It shows how much something wants to gain electrons.
> \text{Two metals, one wire} | A battery works because one metal would rather give electrons away, and the other would rather take them. The electrons run through the wire from the one to the other.
> \text{Zinc: }-0,76\qquad\text{Copper: }+0,34 | Who gives? The table tells you: the lower number gives electrons away more easily.
> -0,76<0,34 | So zinc gives and copper takes.
> \mathrm{Zn\to Zn^{2+}+2e^-} | A zinc atom lets go of 2 electrons. The electrons are on the right, because they leave. Losing is oxidation, so zinc is the anode.
> \mathrm{Cu^{2+}+2e^-\to Cu} | A copper ion takes those 2 electrons and becomes ordinary copper. Gaining is reduction, so copper is the cathode.
> E_{\text{cell}}=\text{cathode}-\text{anode} | How many volts do we get? The one that takes, minus the one that gives.
> 0,34-(-0,76) | Put the numbers in, with the minus that belongs to zinc.
> 0,34+0,76=1,10\text{ V} | Taking away a minus is the same as adding. A plus answer means that it works by itself.

# gravity
+ sci rearrange maths-power
= $G$ | A fixed, very small number: $6{,}67\times10^{-11}$. It is on your sheet.
= $m_1$ and $m_2$ | The masses of the two objects, in kg.
= $r$ | The distance between their <b>centres</b>, in metres.
= Weight | The force with which a planet pulls you. It is not the same as mass.
> F=\frac{Gm_1m_2}{r^2} | Everything pulls on everything else. This formula says how hard.
> \text{The Earth and you} | One object is the Earth. The other is you, and your mass is 60 kg. How far apart are the centres? As far as from the ground to the middle of the Earth.
> m_1=5,98\times10^{24}\text{ kg} | The Earth’s mass, from the data sheet.
> r=6,38\times10^6\text{ m} | The Earth’s radius, also from the data sheet.
> 6,67\times5,98\times60=2393,2 | First the ordinary numbers at the top.
> 10^{-11}\times10^{24}=10^{13} | Then the tens at the top: $-11+24=13$.
> 6,38^2=40,70 | Now the bottom. Square the number …
> (10^6)^2=10^{12} | … and square the tens: $6\times2=12$.
> 2393,2\div40,70=58,80 | Top divided by bottom, for the ordinary numbers.
> 10^{13}\div10^{12}=10 | And for the tens: $13-12=1$, so it is just 10.
> F=58,80\times10=588\text{ N} | Check with the easy way: $w=mg=60\times9,8=588$ N. The same.

# yield
+ moles maths-fraction atoms
= Empirical formula | The simplest recipe of a molecule: the smallest whole-number ratio of its atoms.
= Molecular formula | The real number of each atom in one molecule.
= Percentage yield | How much you really got, out of what you could have got.
= Percentage purity | How much of a dirty sample is the real stuff.
> 40\%\text{ C},\;\;6,7\%\text{ H},\;\;53,3\%\text{ O} | “Per cent” means out of 100. So pretend you have exactly 100 g. Then you have 40 g of carbon, 6,7 g of hydrogen and 53,3 g of oxygen.
> \text{C: }40\div12=3,33 | We want to compare the <b>number</b> of atoms, not grams. So change to moles. Carbon weighs 12 g per mole.
> \text{H: }6,7\div1=6,7 | Hydrogen weighs 1 g per mole.
> \text{O: }53,3\div16=3,33 | Oxygen weighs 16 g per mole.
> 3,33\;:\;6,7\;:\;3,33 | Now make it simple. Divide all three by the smallest, 3,33.
> 1\;:\;2\;:\;1 | 1 carbon, 2 hydrogen, 1 oxygen.
> \mathrm{CH_2O} | That is the empirical formula.
> 12+2+16=30 | How heavy is one of these pieces? Add the masses: one C, two H, one O.
> 60\div30=2 | The question says that the real molecule weighs 60. So two of our pieces fit into it.
> \mathrm{C_2H_4O_2} | Take everything times 2. This is ethanoic acid, the acid in vinegar.
? 2 | 6, 12 and 6 can all be divided by 6. You get 1, 2 and 1: $\mathrm{CH_2O}$.

# profile
+ maths-point maths-negative
= $\Delta H$ | Heat of reaction: energy at the end minus energy at the start.
= Exothermic | Gives off heat, like a fire. $\Delta H$ is negative.
= Endothermic | Takes in heat, like an instant ice pack. $\Delta H$ is positive.
= Activation energy, $E_a$ | The push needed to get it started, like striking a match.
= Activated complex | The shaky in-between stage at the top of the hill.
> \text{start}=80,\;\;\text{top}=200,\;\;\text{end}=30 | Think of a ball that you push over a hill. It starts at a height of 80, must go over a top at 200, and rolls down to 30.
> 200-80=120 | How hard must you push? From where you start up to the top. So the activation energy is $120\text{ kJ}\cdot\text{mol}^{-1}$.
> 30-80 | Now the heat of reaction: end minus start. Always in that order.
> \Delta H=-50 | A minus: it ended lower than it began.
> \text{Lower}\to\text{gave energy away} | The 50 that is missing went out as heat. So it is exothermic.
> 200\to150 | A catalyst digs a lower path through the hill. The top is now at 150.
> 150-80=70 | So you need a smaller push: 70 and not 120.
> 30-80=-50 | The start and the end did not move, so $\Delta H$ is still $-50$.

# spectra
+ sci units
= Spectrum | Light spread out into its colours, like a rainbow.
= Energy level | A step on a ladder where an electron may stand. It cannot stand between two steps.
= Emission | Giving light out.
= Absorption | Taking light in.
> \text{An electron on a ladder} | Inside an atom, an electron can stand only on certain steps. High steps have more energy.
> \text{Falls down}\to\text{light comes out} | When it falls to a lower step, it has energy left over. It throws that out as one packet of light.
> E=\text{high step}-\text{low step} | The packet’s energy is exactly the difference between the two steps.
> 5,45-2,42=3,03 | Our two steps are at $-2,42$ and $-5,45$ (both $\times10^{-19}$ J). The distance between them is 3,03.
> E=3,03\times10^{-19}\text{ J} | The energy of the packet of light.
> E=hf\;\to\;f=\frac Eh | We want the frequency, because that is the colour. Divide by Planck’s constant.
> 3,03\div6,63=0,457 | The ordinary numbers.
> 10^{-19}\div10^{-34}=10^{15} | The tens: $-19-(-34)=15$.
> f=4,57\times10^{14}\text{ Hz} | Move the comma one place. This is red light. Each kind of atom has its own ladder, so it has its own colours, like a fingerprint.

# kwh
+ units rearrange
= Watt (W) | How fast something uses energy.
= Kilowatt (kW) | 1 000 watt.
= Kilowatt-hour (kWh) | What Eskom sells you: the energy that a 1 000 W appliance uses in one hour. People call it a “unit”.
> 2000\text{ W}\div1000=2\text{ kW} | The heater says 2 000 W. Electricity is sold in kilowatt, and kilo means 1 000. So divide by 1 000.
> 5\times30=150\text{ hours} | It is on for 5 hours a day, for 30 days.
> 2\times150=300\text{ kWh} | Energy = kilowatt × hours. That is 300 units.
> 300\times2,50=750 | Each unit costs R2,50. So the heater costs R750 for the month.
> 10\text{ W}=0,01\text{ kW} | Compare it with an LED bulb of 10 W, for the same 150 hours.
> 0,01\times150=1,5\text{ kWh} | Only one and a half units.
> 1,5\times2,50=3,75 | The bulb costs R3,75. That is why you switch off the heater and geyser first, not the lights.
`;

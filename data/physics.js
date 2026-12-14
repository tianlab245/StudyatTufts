window.STUDY = window.STUDY || {};
(function () {
const R = String.raw;
const PE3 = 'Practice exam 3';
const GE3 = 'Group exam 3';
const PE2 = 'Practice exam 2';
const PS9 = 'Problem set 9';
const PS10 = 'Problem set 10';
const PS11 = 'Problem set 11';
STUDY.physics = {
  id: 'physics', name: 'Physics', examLabel: 'Physics final',
  exam: '2026-12-21T08:30:00-05:00',
  intro: R`Mostly rotation: rotational kinematics, torque, rolling and angular momentum, plus work and energy from earlier in the course. Most problems come from the exam docs, with the rotation problem sets mixed in.`,
  notOnExam: R`Precession is not on this exam. Problems that need a picture are described in words. The teacher's solutions use \(g=10\text{ m/s}^2\); the new practice problems use \(g=9.81\).`,
  topics: [

/* ------------------------------------------------------------------ */
{ id: 'kinematics', name: 'Rotational kinematics and rolling',
  blurb: 'Angle, angular velocity and acceleration, and how rolling ties them to straight-line motion.',
  subs: [
  { id: 'angular', name: 'Angular motion', problems: [
    { gen: true, like: 'Problem set 9, Q3', q: R`A disk starts from rest and spins up with constant angular acceleration \(\alpha=4\text{ rad/s}^2\) for 5 s. Find its final angular velocity and how many revolutions it makes.`,
      ans: R`\(\omega=20\) rad/s; \(\theta=50\) rad \(\approx7.96\) rev`,
      sol: R`<p>Same equations as straight-line motion with \(x\to\theta\), \(v\to\omega\), \(a\to\alpha\).</p>
\[\omega=\omega_0+\alpha t=0+4(5)=20\text{ rad/s},\qquad\theta=\tfrac12\alpha t^2=\tfrac12(4)(25)=50\text{ rad}.\]
<p>One revolution is \(2\pi\) rad, so \(\frac{50}{2\pi}\approx7.96\) rev.</p>` },
    { src: PS9 + ', Q2', q: R`A stone slides across the ice and hits a stick lying on the ice. Compare the stone hitting the end of the stick with it hitting the center, with the same stone velocity each time.
<ol type="a"><li>In which case is the velocity of the center of mass of the stick + stone system greater?</li><li>In which case does the stick spin faster around its center?</li><li>In which case is the stone more likely to dent the stick?</li></ol>`,
      ans: R`(a) The same (b) the end hit (c) the center hit`,
      sol: R`<p><b>(a)</b> No outside horizontal forces act on stick + stone, so total momentum is the same either way, and so is \(v_{cm}=\frac{p}{m_{total}}\). (If you only look at the stick after a bounce, the center hit usually sends it off faster.)</p>
<p><b>(b)</b> A hit at the center pushes along a line through the center of mass, so it makes no torque about it and the stick doesn't spin. A hit at the end has a lever arm, so it spins.</p>
<p><b>(c)</b> In the center hit none of the energy goes into spinning, so more of it is left to go into deforming the stick: more of a dent. This idea comes back in practice exam 3, Q11.</p>` },
  ]},
  { id: 'rolling', name: 'Rolling without slipping', problems: [
    { src: PS9 + ', Q3', q: R`You're helping a friend park. They drive at 5 mph, and you see a pebble stuck in the tread of the 26-inch diameter tire.
<ol type="a"><li>From the side of the road, what path does the pebble take while the tire rolls without sliding?</li><li>How many rotations per minute do the tires make?</li><li>(Optional) In one revolution the center of the tire moves about 80 inches. How far does the pebble move?</li></ol>`,
      ans: R`(a) A cycloid: a string of arches (b) about 65 rpm (c) about 104 inches (\(8R\))`,
      sol: R`<p><b>(a)</b> The pebble touches the road and is momentarily at rest, rises in an arch to the top of the tire (where it moves at twice the car's speed), and comes back down to touch the road again. The path is a row of arches called a cycloid. Try the rolling wheel model on Key Concepts.</p>
<p><b>(b)</b> 5 mph = \(5\times63360\) in/hr \(=5280\) in/min. Rolling without slipping: \(v=\omega R\) with \(R=13\) in:</p>
\[\omega=\frac{5280}{13}\approx406\text{ rad/min}=\frac{406}{2\pi}\approx65\text{ rpm}.\]
<p><b>(c)</b> One arch of a cycloid has length \(8R=8(13)=104\) in, more than the 82 in the center moves (\(2\pi R\)). That's an arc length problem from Calc 2.</p>` },
    { gen: true, like: 'Problem set 9, Q3', q: R`A bike wheel of radius 0.35 m rolls without slipping at 6 m/s. Find its angular speed, the speed of the top of the tire, the speed of the point touching the ground, and the rpm.`,
      ans: R`\(\omega\approx17.1\) rad/s; top 12 m/s; bottom 0; about 164 rpm`,
      sol: R`<p>\(\omega=\frac vR=\frac{6}{0.35}\approx17.14\) rad/s.</p>
<p>Each point's velocity is \(v_{cm}\) plus its velocity around the center (\(\omega R=6\) m/s). At the top they add: 12 m/s. At the bottom they cancel: 0, which is what "no slipping" means.</p>
<p>rpm: \(\frac{17.14}{2\pi}\times60\approx164\).</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'inertia', name: 'Moment of inertia and rotational energy',
  blurb: 'How mass placement sets I, and kinetic energy split between moving and spinning.',
  subs: [
  { id: 'moment', name: 'Moment of inertia', problems: [
    { src: PS9 + ', Q6', q: R`A bar of length \(L\) with negligible mass holds weights. Find the moment of inertia about the left end when:
<ol type="a"><li>two weights of \(M/2\) sit at the middle and at the right end,</li><li>four weights of \(M/4\) sit at \(L/4,\ L/2,\ 3L/4,\ L\),</li><li>eight weights of \(M/8\) sit at \(L/8,\ 2L/8,\dots,L\).</li><li>What happens as the mass spreads out evenly along the bar?</li></ol>`,
      ans: R`(a) \(\frac58ML^2\) (b) \(\frac{15}{32}ML^2\) (c) \(\frac{51}{128}ML^2\) (d) approaches \(\frac13ML^2\)`,
      sol: R`<p>\(I=\sum m_ir_i^2\) about the left end.</p>
<p><b>(a)</b> \(\frac M2\left(\frac L2\right)^2+\frac M2L^2=\frac M2\cdot\frac54L^2=\frac58ML^2\).</p>
<p><b>(b)</b> \(\frac M4\cdot\frac{L^2}{16}(1+4+9+16)=\frac{30}{64}ML^2=\frac{15}{32}ML^2\approx0.469ML^2\).</p>
<p><b>(c)</b> \(\frac M8\cdot\frac{L^2}{64}(1+4+\dots+64)=\frac{204}{512}ML^2=\frac{51}{128}ML^2\approx0.398ML^2\).</p>
<p><b>(d)</b> The sums are Riemann sums for \(\int_0^L\frac ML x^2\,dx=\frac13ML^2\), the moment of inertia of a uniform rod about its end.</p>` },
    { src: PE3 + ', Q7', q: R`A disk of radius 20 cm has beads of mass 10 g in it: four at radius 10 cm and four at radius 20 cm. It spins at 2 revolutions per second. Which quantities are greater for the outer set than the inner set?
<ol type="I"><li>total kinetic energy</li><li>total momentum \(\sum m\vec v\)</li><li>total angular momentum</li><li>angular velocity \(\omega\)</li><li>linear speed \(v\)</li></ol>`,
      choices: ['All of them', 'I, II, III, V', 'I, II, V', 'I, III, V', 'III and IV', 'I and V', 'Only IV', 'Only V', 'None of them'],
      ans: R`I, III and V`,
      sol: R`<p>The whole disk turns together, so \(\omega\) is the same for every bead (IV is equal). The outer beads move on a bigger circle in the same time, so \(v=\omega r\) is bigger (V), and so is \(\frac12mv^2\) (I).</p>
<p>Momentum: each bead's \(m\vec v\) is bigger, but the four point in different directions and add to zero for both sets (II is equal). Angular momentum: every bead turns the same way, so they add, and \(L=mvr\) is bigger for the outer set (III).</p>` },
    { gen: true, like: 'Problem set 9, Q6', q: R`A uniform rod has mass 1.2 kg and length 0.8 m. Find its moment of inertia about its center and about one end.`,
      ans: R`\(I_{cm}=0.064\) kg·m²; \(I_{end}=0.256\) kg·m²`,
      sol: R`<p>\(I_{cm}=\frac1{12}ML^2=\frac{1}{12}(1.2)(0.64)=0.064\).</p>
<p>Parallel axis: \(I_{end}=I_{cm}+Md^2=0.064+1.2(0.4)^2=0.256\). Check: \(\frac13ML^2=0.256\). ✓</p>` },
  ]},
  { id: 'rotke', name: 'Rotational kinetic energy', problems: [
    { src: PS9 + ', Q4', q: R`A hoop (all its mass \(M\) at radius \(R\)) rotates once every time \(T\).
<ol type="a"><li>Spinning in place: find the speed \(V\) of each point, and the kinetic energy relative to the center.</li><li>Now it rolls without slipping, still once every \(T\). Find the speed \(v\) of the center and the kinetic energy of the center's motion.</li><li>Write the total kinetic energy in terms of \(M\) and \(V\). Does it make sense?</li></ol>`,
      ans: R`(a) \(V=\frac{2\pi R}{T}\), \(K=\frac12MV^2\) (b) \(v=V\), \(K=\frac12MV^2\) (c) \(K=MV^2\)`,
      sol: R`<p><b>(a)</b> Each point goes around \(2\pi R\) in time \(T\): \(V=\frac{2\pi R}T\). All the mass moves at \(V\), so \(K_{rot}=\frac12MV^2\).</p>
<p><b>(b)</b> Rolling, the center moves one circumference per turn: \(v=\frac{2\pi R}T=V\), and \(K_{trans}=\frac12MV^2\).</p>
<p><b>(c)</b> \(K=\frac12MV^2+\frac12MV^2=MV^2\). For a hoop exactly half the energy is in spinning. That's why a hoop loses the race down a ramp: it needs twice the energy of a sliding block at the same speed.</p>` },
    { src: PS10 + ', Q3', q: R`A round object of mass \(M\), radius \(R\) and \(I=CMR^2\) rolls without slipping from height \(h\). Find its speed at the bottom. Compare a hoop (\(C=1\)), solid cylinder (\(\frac12\)), solid sphere (\(\frac25\)) and hollow sphere (\(\frac23\)).`,
      ans: R`\(v=\sqrt{\dfrac{2gh}{1+C}}\); fastest to slowest: solid sphere, solid cylinder, hollow sphere, hoop`,
      sol: R`<p>No slipping means no energy lost, and \(\omega=\frac vR\):</p>
\[Mgh=\tfrac12Mv^2+\tfrac12CMR^2\left(\tfrac vR\right)^2=\tfrac12Mv^2(1+C)\ \Rightarrow\ v=\sqrt{\frac{2gh}{1+C}}.\]
<p>Mass and radius cancel. Smaller \(C\) means less energy tied up in spinning, so faster. Race them in the rolling race model.</p>` },
    { src: PE3 + ', Q6', q: R`A hollow cylinder and a block of ice, same mass, both start up an incline at speed \(v_0\). The cylinder rolls without slipping; the block slides without friction. Which is true?`,
      choices: ['The block goes farther up the ramp.', 'The cylinder goes farther up the ramp.', 'Same max height, block gets there first.', 'Same max height, cylinder gets there first.', 'Same max height in the same time.'],
      ans: R`The cylinder goes farther up the ramp.`,
      sol: R`<p>At the same speed the cylinder has more kinetic energy: \(\frac12Mv_0^2\) from moving plus \(\frac12Mv_0^2\) from spinning (hollow, \(C=1\)). Rolling without slipping loses none, so it climbs until all of it is potential energy: twice as high as the block.</p>
<p>Force view: the cylinder's spin has to slow down, so friction must point up the ramp, which helps it along.</p>` },
    { src: PE3 + ', Q8', q: R`Two identical disks are released from the same height. One falls freely. The other has a string wrapped around it, tied to the ceiling, and falls by unwinding. Statement I: both reach the ground at the same time. Statement II: both reach the ground with the same total kinetic energy.`,
      choices: ['Both are true.', 'Both are false.', 'I is true and II is false.', 'I is false and II is true.', 'Not enough information.'],
      ans: R`I is false and II is true.`,
      sol: R`<p>The free disk only has gravity on it, so \(a=g\). The unwinding disk is also pulled up by the string, so \(a\lt g\) and it lands later. I is false.</p>
<p>Both lose the same \(mgh\) and nothing takes energy away, so both have the same total kinetic energy. II is true. The unwinding one just has part of it in spinning, which is another way to see it moves down slower.</p>` },
    { gen: true, like: 'Problem set 10, Q3', q: R`A 2 kg solid sphere rolls without slipping at 3 m/s. Find its translational and rotational kinetic energy, and the fraction that is rotational.`,
      ans: R`\(K_{trans}=9\) J, \(K_{rot}=3.6\) J, fraction \(\frac27\)`,
      sol: R`<p>\(K_{trans}=\frac12(2)(9)=9\) J. \(K_{rot}=\frac12\cdot\frac25MR^2\cdot\frac{v^2}{R^2}=\frac15Mv^2=3.6\) J.</p>
<p>Fraction: \(\frac{3.6}{12.6}=\frac27\), which is \(\frac{C}{1+C}\) with \(C=\frac25\).</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'torque', name: 'Torque and equilibrium',
  blurb: 'Torque, lever arms, and objects that stay put.',
  subs: [
  { id: 'statics', name: 'Static equilibrium', problems: [
    { src: PE2 + ', Q2', q: R`A 2 kg rock hangs from the end of a stick. The rock and stick balance at a point \(\frac14\) of the stick's length from the rock end. What is the mass of the stick?`,
      choices: ['4 kg', '2 kg', '1 kg', '0.5 kg', '0.25 kg'],
      ans: R`2 kg`,
      sol: R`<p>Torques about the balance point. The rock is \(\frac L4\) on one side. The stick's weight acts at its middle, \(\frac L2-\frac L4=\frac L4\) on the other side. Equal lever arms, so equal weights: 2 kg.</p>` },
    { src: PE3 + ', Q2', q: R`Lean a stick against a wall two ways: bottom farther from the wall (case 1) or closer (case 2). In which case is the friction force from the floor greater? (Assume a smooth wall.)`,
      choices: ['Case 1', 'Case 2', 'Equal', 'Not enough information'],
      ans: R`Case 1`,
      sol: R`<p>Think of leaning your own body against a wall: the farther your feet are, the more they want to slide.</p>
<p>Torques about the bottom: the weight acts at the middle, and its lever arm grows the more the stick leans. The wall's push has to balance that torque, so the wall pushes harder. Horizontal forces must cancel, so floor friction has to be bigger too.</p>` },
    { src: PE3 + ', Q9', q: R`You hold a box of mass \(M\) on an incline at angle \(\theta\) by pushing up along the incline. Push too hard and it slides up; too little and it slides down. With coefficient of friction \(\mu\), what range of forces keeps it in place?`,
      ans: R`\((\sin\theta-\mu\cos\theta)Mg\le F\le(\sin\theta+\mu\cos\theta)Mg\)`,
      sol: R`<p>Normal force: \(N=Mg\cos\theta\), so max static friction is \(\mu Mg\cos\theta\).</p>
<p><b>Largest push:</b> about to slide up, so friction points down the slope: \(F_{max}-\mu Mg\cos\theta-Mg\sin\theta=0\).</p>
<p><b>Smallest push:</b> about to slide down, so friction points up the slope: \(F_{min}+\mu Mg\cos\theta-Mg\sin\theta=0\).</p>
<p>Any force in between works. Sanity check with 20 kg, 30°, \(\mu=0.3\): about 50 N to 150 N.</p>` },
    { src: PS11 + ', Q2', q: R`A bookstore ladder hooks over a bar at the top and leans at 20° with its feet on the floor. It is 3 m long with mass 10 kg, and the floor is frictionless. A 70 kg person stands on the middle rung (1.5 m up). Estimate the force between the hook and the bar.`,
      ans: R`About 400 N (straight up)`,
      sol: R`<p>The floor is frictionless, so it can only push straight up. Nothing else pushes sideways, so the hook's force must be vertical too.</p>
<p>Torques about the bottom of the ladder: both weights act at the middle, the hook at the top, twice as far along the ladder. Every force is vertical, so every lever arm has the same \(\sin\) factor, and it cancels:</p>
\[F_{hook}\cdot3=(10+70)g\cdot1.5\ \Rightarrow\ F_{hook}=40g\approx400\text{ N}.\]
<p>The floor takes the other 400 N. The angle doesn't matter.</p>` },
    { src: PS11 + ', Q4', solBy: 'mine', note: 'Part (c) uses the brick lying on its 20 cm × 5 cm face, so it is 10 cm tall and tips over a 5 cm wide base. The picture showing this was not in the text.',
      q: R`A 10 kg brick measures 20 × 10 × 5 cm and sits at the edge of a table.
<ol type="a"><li>Standing on its end (20 cm tall), what is the smallest force that makes it start to rotate?</li><li>What is the minimum energy to tip it over?</li><li>Same questions with the brick on its long thin side.</li></ol>`,
      ans: R`(a) \(\frac{mg}8\approx13\) N (b) \(\approx0.3\) J (c) \(\frac{mg}4\approx25\) N and \(\approx0.59\) J (with \(g=10\))`,
      sol: R`<p><b>(a)</b> It tips most easily over the edge of its narrowest side (5 cm). Push sideways at the top, 20 cm up. Torques about the tipping edge: the weight acts 2.5 cm from the edge.</p>
\[F(0.20)=mg(0.025)\ \Rightarrow\ F=\frac{mg}{8}\approx12.5\text{ N}.\]
<p><b>(b)</b> It tips once the center of mass is right above the edge. The center is 10 cm up and 2.5 cm in, so it rises to \(\sqrt{0.1^2+0.025^2}=0.1031\) m:</p>
\[E=mg\,\Delta h=100(0.0031)\approx0.31\text{ J}.\]
<p><b>(c)</b> Now it is 10 cm tall with the same 5 cm base. \(F(0.10)=mg(0.025)\Rightarrow F=\frac{mg}4=25\) N. The center goes from 5 cm up to \(\sqrt{0.05^2+0.025^2}=0.0559\) m: \(E=100(0.0059)\approx0.59\) J.</p>
<p>Lying lower makes it harder to tip, as you'd expect.</p>` },
    { gen: true, like: 'Problem set 11, Q2', q: R`A 4 m, 20 kg uniform beam rests on supports at both ends. A 60 kg person stands 1 m from the left end. Find the force from each support.`,
      ans: R`Left 539.55 N, right 245.25 N`,
      sol: R`<p>Torques about the left end: \(F_R(4)=20g(2)+60g(1)=100g\Rightarrow F_R=25g=245.25\) N.</p>
<p>Forces: \(F_L=80g-25g=55g=539.55\) N. The person is closer to the left, so the left support carries more.</p>` },
  ]},
  { id: 'torquecalc', name: 'Computing torque', problems: [
    { gen: true, like: 'Problem set 11, Q3', q: R`You push with 80 N on the end of a 0.25 m wrench, at 60° to the handle. What torque do you apply?`,
      ans: R`\(\tau\approx17.3\) N·m`,
      sol: R`<p>\(\tau=rF\sin\phi=0.25(80)\sin60^\circ\approx17.32\) N·m. Only the part of the force perpendicular to the handle turns it. Try the torque model to see the lever arm change.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'dynamics', name: 'Rotational dynamics (τ = Iα)',
  blurb: 'Forces and torques together: pulleys, spools, yo-yos and rolling down ramps.',
  subs: [
  { id: 'pulleys', name: 'Pulleys and unwinding string', problems: [
    { src: PS10 + ', Q2', q: R`A 0.5 kg block hangs from a cord wrapped around a 2 kg disk of radius 10 cm on a fixed, frictionless axle (\(I=\frac12MR^2=0.010\) kg·m²).
<ol type="a"><li>As the block falls, what fraction of the kinetic energy goes into the block?</li><li>Find the tension and the block's acceleration. Does it agree with (a)?</li></ol>`,
      ans: R`(a) \(\frac13\) (b) \(a=\frac g3\approx3.3\) m/s², \(T\approx3.3\) N (with \(g=10\))`,
      sol: R`<p><b>(a)</b> The cord doesn't slip, so \(v=\omega R\). Block: \(\frac12mv^2=\frac12(0.5)v^2=0.25v^2\). Disk: \(\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2}=\frac14Mv^2=0.5v^2\). The block gets \(\frac{0.25}{0.75}=\frac13\).</p>
<p><b>(b)</b> Block: \(mg-T=ma\). Disk: \(TR=I\alpha=\frac12MR^2\cdot\frac aR\Rightarrow T=\frac12Ma\). Add them:</p>
\[mg=\left(m+\tfrac M2\right)a\ \Rightarrow\ a=\frac{0.5g}{1.5}=\frac g3\approx3.33\text{ m/s}^2,\quad T=\tfrac12(2)a\approx3.3\text{ N}.\]
<p>Agrees with (a): energy gives \(mgh=0.75v^2\), so \(v^2=\frac{2g}{3}h\), which is \(v^2=2ah\) with \(a=\frac g3\).</p>` },
    { src: GE3 + ', Q1', q: R`Two identical cylinders (mass \(M\), radius \(R\)) sit on a level frictionless surface. One has a string tied to its center; the other has a string wound around it. Each string is pulled with the same constant force \(F\). Starting from rest, which reaches the finish line first? Give two lines of reasoning and reconcile them.`,
      ans: R`A tie: both have \(a_{cm}=\frac FM\). The wound one also spins, because your hand pulls 3 times as much string and does 3 times the work.`,
      sol: R`<p><b>Energy reasoning:</b> the wound cylinder splits its energy between moving and spinning, so it seems it should move slower, like a rolling object losing to a sliding block on a ramp.</p>
<p><b>Force reasoning:</b> \(F_{net}=Ma_{cm}\). Same mass, same net force, so same acceleration. Force isn't "used up" by making a torque.</p>
<p><b>Reconciling:</b> Newton's law is right. The energy argument assumed equal work, but the string unwinds, so your hand moves farther. With \(I=\frac12MR^2\): \(\alpha=\frac{FR}{I}=\frac{2F}{MR}\). The hand moves \(x_{cm}+R\theta\), so \(a_{hand}=\frac FM+\frac{2F}M=3a_{cm}\). For every \(d\) the cylinder moves, you pull \(3d\) of string: \(W=3Fd\), three times the kinetic energy of the other cylinder.</p>
<p>Note that here \(a_{cm}\neq R\alpha\), because the cylinder slides on the frictionless floor; it isn't rolling.</p>` },
    { gen: true, like: 'Problem set 10, Q2', q: R`An Atwood machine has 3 kg and 2 kg masses on a pulley that is a 2 kg solid disk. The rope doesn't slip. Find the acceleration and the two tensions.`,
      ans: R`\(a\approx1.635\) m/s², \(T_{3kg}\approx24.5\) N, \(T_{2kg}\approx22.9\) N`,
      sol: R`<p>3 kg: \(3g-T_1=3a\). 2 kg: \(T_2-2g=2a\). Pulley: \((T_1-T_2)R=\frac12MR^2\frac aR\Rightarrow T_1-T_2=\frac12(2)a=a\).</p>
<p>Add all three: \(g=(3+2+1)a\Rightarrow a=\frac g6\approx1.635\) m/s².</p>
<p>\(T_1=3(g-a)\approx24.53\) N, \(T_2=2(g+a)\approx22.89\) N. The tensions differ, and that difference is what spins the pulley. A massless pulley would give \(a=\frac g5\).</p>` },
    { gen: true, like: 'Practice exam 3, Q8', q: R`A 0.2 kg yo-yo (treat it as a solid disk with the string at its outer edge) falls as its string unwinds from a fixed hand. Find its acceleration, the string tension, and its speed after falling 0.5 m.`,
      ans: R`\(a=\frac{2g}{3}\approx6.54\) m/s², \(T\approx0.654\) N, \(v\approx2.56\) m/s`,
      sol: R`<p>\(mg-T=ma\) and \(TR=\frac12mR^2\cdot\frac aR\Rightarrow T=\frac12ma\). So \(mg=\frac32ma\), \(a=\frac23g\approx6.54\) m/s².</p>
<p>\(T=\frac12(0.2)(6.54)\approx0.654\) N. Speed: \(v=\sqrt{2ah}=\sqrt{2(6.54)(0.5)}\approx2.56\) m/s.</p>` },
  ]},
  { id: 'rollingdyn', name: 'Rolling with friction', problems: [
    { src: PS11 + ', Q3', q: R`A spool sits on a table. Its cord is wrapped around the inner radius \(\frac R2\) and comes off the bottom; you pull the cord to the right with constant tension \(T\). The spool rolls without sliding, with \(I=\frac13MR^2\).
<ol type="a"><li>Which way does it accelerate?</li><li>Find the acceleration of its center.</li></ol>`,
      ans: R`(a) To the right (b) \(a=\dfrac{3T}{8M}\)`,
      sol: R`<p>Forces: \(T-f=Ma\), with friction \(f\) to the left. Torques about the center (clockwise positive): the cord pulls at \(\frac R2\) below the center, which turns it counterclockwise; friction at the bottom, at \(R\), turns it clockwise.</p>
\[fR-T\tfrac R2=I\alpha=\tfrac13MR^2\cdot\tfrac aR\ \Rightarrow\ f=\tfrac T2+\tfrac13Ma.\]
<p>Put that in the force equation: \(T-\frac T2-\frac13Ma=Ma\Rightarrow a=\frac{3T}{8M}\), positive, so it rolls right, toward your pull. Friction is \(f=\frac58T\).</p>
<p>Try the spool model: tilting the cord up past a critical angle flips the direction.</p>` },
    { src: GE3 + ', Q2', q: R`A spool can roll down a ramp on its outer radius \(R\), or (on a thin enough ramp) on its inner radius \(\frac R2\). In which case is the acceleration of the center greater? Use \(I=\frac13mR^2\).`,
      ans: R`On the outer radius: \(\frac34g\sin\theta\) vs \(\frac37g\sin\theta\)`,
      sol: R`<p>Energy view: on the inner radius it has to turn twice as many times per meter, so more energy goes into spinning. Torque view: friction acts at a smaller radius, so it's harder to get the spool turning. Both say the outer radius wins.</p>
<p>With rolling radius \(r\): \(mg\sin\theta-f=ma\), \(fr=I\alpha\), \(a=r\alpha\). So</p>
\[a=\frac{g\sin\theta}{1+\frac{I}{mr^2}}.\]
<p>\(I\) is the same either way (same mass layout). \(r=R\): \(\frac{g\sin\theta}{1+1/3}=\frac34g\sin\theta\). \(r=\frac R2\): \(\frac{g\sin\theta}{1+4/3}=\frac37g\sin\theta\).</p>` },
    { src: GE3 + ', Q4', q: R`A bike stands upright at rest; someone steadies it without pushing. One pedal is at its lowest point. You pull that pedal horizontally toward the back of the bike. Does the bike move forward, backward, or stay put?`,
      ans: R`It rolls backward.`,
      sol: R`<p>Riding instinct says the pedal stroke drives the rear wheel, so friction pushes the bike forward. Newton says your backward pull is an outside force on the bike. Both forces are real; which is bigger?</p>
<p>Follow it through: crank length \(L\), chainring \(r_1\), rear cog \(r_2\), wheel \(R\). Chain tension \(\frac{FL}{r_1}\); torque on the wheel \(\frac{FLr_2}{r_1}\); friction \(f=F\frac L R\frac{r_2}{r_1}\).</p>
<p>With \(L=17\) cm, \(R=34\) cm, 42-tooth ring and 21-tooth cog: \(f=\frac F4\). Net force \(\frac34F\) backward. When you ride, your foot's push is inside the bike + you system; here you stand on the ground, so it counts as outside.</p>` },
    { gen: true, like: 'Group exam 3, Q2', q: R`A solid cylinder rolls without slipping down a 30° incline. Find its acceleration and the smallest coefficient of static friction that allows it.`,
      ans: R`\(a=\frac23g\sin\theta\approx3.27\) m/s², \(\mu_{min}=\frac{\tan\theta}{3}\approx0.192\)`,
      sol: R`<p>\(a=\frac{g\sin\theta}{1+1/2}=\frac23(9.81)(0.5)\approx3.27\) m/s².</p>
<p>Friction: \(f=mg\sin\theta-ma=\frac13mg\sin\theta\). It must not exceed \(\mu mg\cos\theta\), so \(\mu\ge\frac13\tan30^\circ\approx0.192\).</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'angmom', name: 'Angular momentum',
  blurb: 'When L is conserved, and what happens to kinetic energy.',
  subs: [
  { id: 'conservation', name: 'Conservation of angular momentum', problems: [
    { src: PE3 + ', Q10', q: R`Two blocks of mass \(m\) are joined by a light string through a small hole in a frictionless table. One hangs below; the other moves at speed \(v\) in a circle of radius \(r\) on the table.
<ol type="a"><li>Find \(v\) so the hanging block stays still.</li><li>You pull the hanging block down until the circle has radius \(\frac r2\). What happens to the speed and the tension?</li><li>How much extra mass should hang so it stays still now?</li></ol>`,
      ans: R`(a) \(v=\sqrt{rg}\) (b) speed doubles to \(2v\), tension becomes \(8mg\) (c) add \(7m\)`,
      sol: R`<p><b>(a)</b> Tension \(mg\) is the centripetal force: \(mg=\frac{mv^2}r\Rightarrow v=\sqrt{rg}\).</p>
<p><b>(b)</b> The string pulls along the radius, so it makes no torque about the hole, and \(L=mrv\) stays the same. Halving \(r\) doubles the speed: \(2v\). (Kinetic energy goes up 4 times; the energy comes from your pull.) Tension: \(\frac{m(2v)^2}{r/2}=8\frac{mv^2}{r}=8mg\).</p>
<p><b>(c)</b> A total hanging mass of \(8m\), so add \(7m\).</p>` },
    { src: PS11 + ', Q6', solBy: 'mine', q: R`A ball of mass \(m\) on a string through a tube moves at speed \(v\) in a circle of radius \(r\). You pull the string to bring it in to \(\frac r2\).
<ol type="a"><li>What is its initial angular momentum about the tube?</li><li>What torque does the string exert while you pull?</li><li>What is the new speed?</li><li>What happens to the kinetic energy? Does that make sense?</li></ol>`,
      ans: R`(a) \(mvr\) (b) zero (c) \(2v\) (d) it goes up 4 times, from the work your pull does`,
      sol: R`<p><b>(a)</b> \(L=mvr\).</p><p><b>(b)</b> The string pulls along the radius, so \(\vec r\) and \(\vec F\) are parallel: \(\tau=rF\sin0=0\).</p>
<p><b>(c)</b> No torque, so \(L\) is conserved: \(mv'\frac r2=mvr\Rightarrow v'=2v\).</p>
<p><b>(d)</b> \(\frac12m(2v)^2=4\cdot\frac12mv^2\). That makes sense: you pull the string inward while the ball moves inward, a force through a distance, so you do positive work.</p>` },
    { src: PS11 + ', Q5', solBy: 'mine', q: R`A merry-go-round has mass \(M\), radius \(R\), \(I=\frac12MR^2\).
<ol type="a"><li>You (mass \(m\)) stand at the edge, all at rest, then jump off tangent to the edge at speed \(v\) relative to the ground. Find the merry-go-round's angular velocity.</li><li>Later it's at rest again. You run at speed \(v\) and jump on at \(\frac R2\), moving tangent to that circle. Find its angular velocity.</li></ol>`,
      ans: R`(a) \(\omega=\dfrac{2mv}{MR}\) (b) \(\omega=\dfrac{2mv}{R(2M+m)}\)`,
      sol: R`<p><b>(a)</b> Total \(L\) starts at 0 and nothing outside makes a torque about the axle. You carry \(mvR\) one way, so the merry-go-round turns the other way with \(\frac12MR^2\omega=mvR\Rightarrow\omega=\frac{2mv}{MR}\).</p>
<p><b>(b)</b> Before: \(L=mv\frac R2\). After you both turn together: \(I_{total}=\frac12MR^2+m\left(\frac R2\right)^2\).</p>
\[\omega=\frac{mvR/2}{\frac12MR^2+\frac14mR^2}=\frac{2mv}{R(2M+m)}.\]` },
    { gen: true, like: 'Problem set 11, Q6', q: R`A spinning skater pulls in their arms, going from \(I=4\) kg·m² to \(1.6\) kg·m². They started at 3 rad/s. Find the new angular speed and the kinetic energy before and after.`,
      ans: R`\(\omega=7.5\) rad/s; \(K\): 18 J \(\to\) 45 J`,
      sol: R`<p>\(I_1\omega_1=I_2\omega_2\Rightarrow\omega_2=\frac{4(3)}{1.6}=7.5\) rad/s.</p>
<p>\(K_1=\frac12(4)(9)=18\) J, \(K_2=\frac12(1.6)(56.25)=45\) J. The extra energy is work done by their arm muscles pulling inward.</p>` },
    { gen: true, like: 'Practice exam 3, Q5', q: R`A disk with \(I_1=0.5\) kg·m² spins at 10 rad/s. A second disk, \(I_2=0.3\) kg·m², not spinning, is dropped onto it, and they end up turning together. Find the final angular speed and the kinetic energy lost.`,
      ans: R`\(6.25\) rad/s; \(K\): 25 J \(\to\) 15.625 J, so 9.375 J lost`,
      sol: R`<p>\(L\) is conserved: \(0.5(10)=0.8\,\omega\Rightarrow\omega=6.25\) rad/s.</p>
<p>\(K_1=\frac12(0.5)(100)=25\) J; \(K_2=\frac12(0.8)(6.25^2)=15.625\) J. The difference goes to heat from the disks rubbing until they match.</p>` },
    { gen: true, like: 'Problem set 11, Q5', q: R`A 30 kg child runs at 4 m/s tangent to the edge of a merry-go-round (\(M=150\) kg, \(R=2\) m, solid disk, at rest) and jumps on at the edge. Find the angular speed.`,
      ans: R`\(\omega=\frac{240}{420}\approx0.571\) rad/s`,
      sol: R`<p>\(L=mvR=30(4)(2)=240\). After: \(I=\frac12(150)(4)+30(4)=300+120=420\). \(\omega=\frac{240}{420}\approx0.571\) rad/s.</p>` },
  ]},
  { id: 'subtle', name: 'When L is (or isn\'t) conserved', problems: [
    { src: PE3 + ', Q5', q: R`Two identical disks turn freely on fixed axles through their centers. The left one spins, the right one is at rest. You bring them together so their edges touch, until they reach the same angular speed. What happens to the total angular momentum and total kinetic energy?`,
      choices: ['Both stay constant.', 'L stays constant, K decreases.', 'K stays constant, L decreases.', 'Both decrease.'],
      ans: R`Both decrease.`,
      sol: R`<p>Touching edges make the right disk spin the opposite way. When they turn at equal and opposite speeds, their angular momenta cancel: \(L_{total}=0\). (The axles exert outside torques, so \(L\) doesn't have to be conserved here.)</p>
<p>Each ends at \(\frac\omega2\): \(K=2\cdot\frac12I\frac{\omega^2}4=\frac14I\omega^2\), half the original \(\frac12I\omega^2\). The rest went to heat from rubbing.</p>` },
    { src: PE3 + ', Q11', q: R`A rectangular block rests across a gap between two tables. A pellet shot from below sticks in it. Hit at the center, the block rises to height \(h\). If the pellet hits off-center (so the block also spins), does it rise to the same height?`,
      ans: R`Yes, the same height.`,
      sol: R`<p>Energy argument: the off-center block spins, so it seems less energy is left for rising.</p>
<p>Momentum argument: the pellet brings the same momentum either way, so the center of mass leaves with the same speed and reaches the same height.</p>
<p>Reconciling: the momentum argument is right. Energy isn't conserved in the collision. More is lost to deformation in the center hit (the pellet digs in more), and less in the off-center hit, which is where the spinning energy comes from. Same idea as the stone and stick in pset 9.</p>` },
    { src: GE3 + ', Q3', q: R`You ride a bike at constant speed, then onto black ice, and squeeze both brakes hard so the wheels stop turning. What happens to the bike's speed on the ice?`,
      ans: R`It stays the same. The wheels' spinning energy goes to heat in the brakes.`,
      sol: R`<p>Energy might suggest: the wheel spin energy moves into forward motion, so it speeds up. That sounds wrong.</p>
<p>Forces: on ice there is almost no friction, so no outside horizontal force acts, and the center of mass keeps its speed.</p>
<p>So kinetic energy is not conserved: the rotational part \(2\cdot\frac12I\omega^2\) becomes heat in the brake pads.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'energy', name: 'Work, energy and momentum',
  blurb: 'From earlier in the course: work, energy conservation, friction losses and collisions.',
  subs: [
  { id: 'work', name: 'Work and energy', problems: [
    { src: PE2 + ', Q6', q: R`Your friend throws you a 0.1 kg baseball at 20 m/s. How much work do you do on it to stop it?`,
      choices: ['2 J', '20 J', '−2 J', '−20 J', 'Not enough information'],
      ans: R`−20 J`,
      sol: R`<p>Work–energy: \(W=\Delta K=0-\frac12(0.1)(20^2)=-20\) J. Negative, since your force points against the motion.</p>` },
    { src: PE2 + ', Q7', q: R`A block of mass \(m\) is attached to a spring of constant \(k\). The floor has friction coefficient \(\mu\). How far must you compress the spring so the block stops exactly where the spring is relaxed?`,
      choices: [R`\(\mu mg/4k\)`, R`\(\mu mg/2k\)`, R`\(\mu mg/k\)`, R`\(2\mu mg/k\)`, R`\(4\mu mg/k\)`],
      ans: R`\(D=\dfrac{2\mu mg}{k}\)`,
      sol: R`<p>All the spring energy goes into friction over the distance \(D\): \(\frac12kD^2=\mu mgD\Rightarrow D=\frac{2\mu mg}k\).</p>` },
    { src: PE2 + ', Q10', q: R`A 3 kg mass starts 1 m above the floor and a 2 kg mass starts on the floor, joined by a light rope over a pulley.
<ol type="a"><li>Describe what happens.</li><li>How fast is the 2 kg mass rising when the 3 kg one hits the ground?</li><li>Then the rope goes slack. How high does the 2 kg mass get?</li></ol>`,
      ans: R`(b) 2 m/s (c) 1.2 m (with \(g=10\))`,
      sol: R`<p><b>(a)</b> The heavier side wins: the 3 kg falls, the 2 kg rises, both speeding up with \(a=\frac{(3-2)g}{5}\). After the 3 kg lands, the 2 kg keeps going up like a thrown ball.</p>
<p><b>(b)</b> Energy: \(3g(1)-2g(1)=\frac12(5)v^2\Rightarrow v^2=\frac{2g}5=4\), \(v=2\) m/s.</p>
<p><b>(c)</b> Extra rise \(\frac{v^2}{2g}=0.2\) m, so it peaks at 1.2 m.</p>` },
    { src: PE3 + ', Q1', q: R`Two metal balls, masses \(m\) and \(2m\), roll off the end of a table at the same speed. Which lands farther from the table?`,
      choices: ['The heavier one, twice as far.', 'The heavier one, less than twice as far.', 'The lighter one, twice as far.', 'The lighter one, less than twice as far.', 'They land the same distance away.'],
      ans: R`They land the same distance away.`,
      sol: R`<p>Same launch height, same horizontal speed, same downward acceleration \(g\). Mass doesn't appear anywhere, so they follow the same path.</p>` },
    { gen: true, like: 'Practice exam 2, Q7', q: R`A block slides from rest down a frictionless ramp 3 m high, then onto a level floor with \(\mu_k=0.25\). Find its speed at the bottom and how far it slides on the floor.`,
      ans: R`\(v\approx7.67\) m/s; 12 m`,
      sol: R`<p>\(v=\sqrt{2gh}=\sqrt{2(9.81)(3)}\approx7.67\) m/s.</p>
<p>Friction takes it all: \(mgh=\mu mgd\Rightarrow d=\frac h\mu=12\) m.</p>` },
    { gen: true, like: 'Practice exam 2, Q7', q: R`A spring (\(k=400\) N/m) compressed 0.15 m launches a 0.5 kg block along a frictionless floor and up a frictionless ramp. Find the launch speed and the height reached.`,
      ans: R`\(v\approx4.24\) m/s; \(h\approx0.917\) m`,
      sol: R`<p>\(\frac12kx^2=\frac12(400)(0.0225)=4.5\) J. \(v=\sqrt{\frac{2(4.5)}{0.5}}\approx4.24\) m/s. \(h=\frac{4.5}{0.5(9.81)}\approx0.917\) m.</p>` },
    { gen: true, like: 'Practice exam 2, Q9', q: R`You pull a 40 kg crate 5 m across a floor with a 200 N horizontal force. \(\mu_k=0.3\). Find the work by friction, the crate's final kinetic energy, and its speed (from rest).`,
      ans: R`\(W_f\approx-588.6\) J; \(K\approx411.4\) J; \(v\approx4.54\) m/s`,
      sol: R`<p>Friction: \(0.3(40)(9.81)=117.72\) N, so \(W_f=-588.6\) J. Your work: \(1000\) J.</p>
<p>\(K=1000-588.6=411.4\) J, \(v=\sqrt{\frac{2(411.4)}{40}}\approx4.54\) m/s.</p>` },
  ]},
  { id: 'collisions', name: 'Momentum and collisions', problems: [
    { src: PE2 + ', Q5', q: R`A toy cart of mass \(m\) moving at \(v\) hits a cart at rest. Afterward both move at \(\frac v3\), in opposite directions (the first one bounces back). Friction is negligible. What is the mass of the second cart?`,
      choices: ['m', '2m', '3m', '4m', '6m', 'Not enough information'],
      ans: R`\(4m\)`,
      sol: R`<p>Momentum: \(mv=m\left(-\frac v3\right)+M\frac v3\Rightarrow\frac43mv=\frac M3v\Rightarrow M=4m\).</p>
<p>Check energy: before \(\frac12mv^2\); after \(\frac12m\frac{v^2}9+\frac12(4m)\frac{v^2}9=\frac{5}{18}mv^2\). Less, so it's possible (some energy lost).</p>` },
    { src: PE2 + ', Q9', q: R`A 2 kg block is tossed at 5 m/s onto an 8 kg cart at rest. \(\mu_k=0.5\) between them; the cart rolls freely.
<ol type="a"><li>Find the final common speed.</li><li>About how much energy is lost?</li><li>About how far does the block slide on the cart?</li></ol>`,
      ans: R`(a) 1 m/s (b) 20 J (c) 2 m (with \(g=10\))`,
      sol: R`<p><b>(a)</b> Friction between them is internal: \(2(5)=10v_f\Rightarrow v_f=1\) m/s.</p>
<p><b>(b)</b> \(K\): \(\frac12(2)(25)=25\) J before, \(\frac12(10)(1)=5\) J after. 20 J lost.</p>
<p><b>(c)</b> The loss is friction times the sliding distance relative to the cart: \(\mu mg\,d=20\Rightarrow10d=20\), \(d=2\) m.</p>` },
    { src: PE2 + ', Q8', q: R`Two cars drive toward the same intersection on perpendicular roads at constant 10 m/s and 20 m/s. At some moment both are 100 m from the intersection. What is the closest they get?`,
      choices: ['Less than 50 m', '50 m', 'Between 50 and 100 m', '100 m', 'More than 100 m'],
      ans: R`Less than 50 m (about 44.7 m)`,
      sol: R`<p>Put one car at \((-100+10t,0)\) and the other at \((0,-100+20t)\). Distance squared:</p>
\[d^2=(10t-100)^2+(20t-100)^2.\]
<p>Set the derivative to zero: \(20(10t-100)+40(20t-100)=0\Rightarrow t=6\) s. Then \(d=\sqrt{40^2+20^2}\approx44.7\) m.</p>` },
  ]},
]},

]};
})();

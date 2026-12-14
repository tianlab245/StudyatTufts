window.STUDY = window.STUDY || {};
(function () {
const R = String.raw;
const PE3 = 'Practice exam 3';
const GE3 = 'Group exam 3';
const PE2 = 'Practice exam 2';
const PS9 = 'Problem set 9';
const PS10 = 'Problem set 10';
const PS11 = 'Problem set 11';
const PE1 = 'Practice exam 1';
const GE1 = 'Group exam 1';
const E1B = 'Exam 1, set B';
const E1C = 'Exam 1, set C';
const E1D = 'Exam 1, set D';
const E2B = 'Exam 2, set B';
const E2C = 'Exam 2, set C';
const E2D = 'Exam 2, set D';
STUDY.physics = {
  id: 'physics', name: 'Physics', examLabel: 'Physics final',
  exam: '2026-12-21T08:30:00-05:00',
  intro: R`Mostly rotation: rotational kinematics, torque, rolling and angular momentum, plus work and energy from earlier in the course. There's also a forces topic from exam 1, in case it comes back. Most problems come from the exam docs, with the rotation problem sets mixed in.`,
  notOnExam: R`Precession is not on this exam. Problems that need a picture are described in words. The teacher's solutions use \(g=10\text{ m/s}^2\); the new practice problems use \(g=9.81\).`,
  topics: [

/* ------------------------------------------------------------------ */
{ id: 'kinematics', name: 'Rotational kinematics and rolling',
  blurb: 'Angle, angular velocity and acceleration, and how rolling ties them to straight-line motion.',
  subs: [
  { id: 'angular', name: 'Angular motion', formulas: ['rotkin/arc-length-and-speed', 'rotkin/constant-alpha', 'rotkin/revolutions-and-rpm', 'rotkin/centripetal-acceleration'], problems: [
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
    { gen: true, like: 'the exam multiple choice', q: R`A merry-go-round turns at a steady rate. Ana sits 1 m from the center and Ben sits 2 m from the center. Compare their angular speeds \(\omega\) and their speeds \(v\).`,
      choices: [R`Same \(\omega\); Ben's \(v\) is twice Ana's.`, R`Same \(\omega\); same \(v\).`, R`Ben's \(\omega\) is twice Ana's; same \(v\).`, R`Ben's \(\omega\) and \(v\) are both twice Ana's.`, R`Same \(\omega\); Ben's \(v\) is four times Ana's.`],
      ans: R`Same \(\omega\); Ben's \(v\) is twice Ana's.`,
      formulas: ['rotkin/arc-length-and-speed'],
      sol: R`<p>The whole merry-go-round turns as one piece, so everyone on it sweeps the same angle in the same time: same \(\omega\).</p>
<p>Speed is \(v=r\omega\). Ben is twice as far out, so he covers twice the distance per turn: twice the speed.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A wheel starts from rest and spins up with constant angular acceleration. In the first 2 seconds it turns 10 revolutions. How many revolutions does it turn in the <em>next</em> 2 seconds?`,
      choices: ['10', '20', '30', '40', 'Not enough information'],
      correct: 2, ans: R`30 revolutions`,
      formulas: ['rotkin/constant-alpha'],
      sol: R`<p>From rest, \(\theta=\frac12\alpha t^2\), so the angle grows like \(t^2\). Doubling the time to 4 s gives four times the angle: 40 revolutions in total.</p>
<p>The next 2 seconds are \(40-10=30\) revolutions. It's still speeding up, so it covers more in the later stretch.</p>` },
    { gen: true, like: 'Practice exam 1, Q3', q: R`A fan is switched off and its blades slow down at a steady rate. At one instant, which way does the acceleration of a blade tip point?`,
      choices: ['Straight toward the center', 'Along the tip\'s velocity', 'Opposite the tip\'s velocity', 'Between "toward the center" and "opposite the velocity"', 'Between "toward the center" and "along the velocity"'],
      ans: R`Between "toward the center" and "opposite the velocity"`,
      formulas: ['rotkin/centripetal-acceleration', 'rotkin/arc-length-and-speed'],
      sol: R`<p>Two things are changing. The direction of the velocity changes because the tip moves in a circle: that's the centripetal part, \(\omega^2r\), toward the center. The speed is dropping: that's the tangential part, \(a_t=r\alpha\), opposite the velocity.</p>
<p>The total is the sum of the two, so it points in between. Same idea as the pendulum on Practice exam 1.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A record player turns at 30 rpm. About what is its angular speed?`,
      choices: [R`\(\pi\) rad/s`, R`30 rad/s`, R`0.5 rad/s`, R`\(2\pi\) rad/s`, R`\(60\pi\) rad/s`],
      correct: 0, ans: R`\(\pi\) rad/s (about 3.14 rad/s)`,
      formulas: ['rotkin/revolutions-and-rpm'],
      sol: R`<p>30 revolutions per minute is half a revolution per second. One revolution is \(2\pi\) rad, so half of one is \(\pi\) rad. That gives \(\omega=\pi\) rad/s.</p>
<p>0.5 is the right number in rev/s, not rad/s.</p>` },
  ]},
  { id: 'rolling', name: 'Rolling without slipping', formulas: ['rotkin/rolling-without-slipping', 'rotenergy/rolling-kinetic-energy'], problems: [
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
    { src: PE1 + ', Q11', q: R`A car drives at 60 mph along a straight road, with a pebble stuck in the tread of one tire. Each time the tire goes around, there's a moment when the pebble touches the pavement. To someone standing on the sidewalk, how fast is the pebble moving at that moment, and in what direction?
<ol type="a"><li>Give sensible reasoning for one answer.</li><li>Give sensible reasoning for another answer.</li><li>Explain how you reconcile the two.</li></ol>`,
      ans: R`It is at rest for that instant (0 mph). At the top of the tire it moves at 120 mph forward.`,
      formulas: ['rotkin/rolling-without-slipping'],
      sol: R`<p><b>(a)</b> The pebble goes around the tire, and at the bottom the tread is heading backward, so it's moving backward. Mud spinning off a stuck tire flies backward too.</p>
<p><b>(b)</b> The tire grips the road. That's what traction means: the tread at the bottom doesn't slide along the pavement. So for that instant the pebble isn't moving relative to the road. Roll a roll of tape along a table and watch the paper being laid down: it doesn't move.</p>
<p><b>(c)</b> (b) is right. (a) is the motion relative to the car, and the car itself moves forward at 60 mph. Backward 60 mph relative to the car plus forward 60 mph with the car gives 0. At the top, it's forward 60 mph relative to the car plus 60 mph with the car: 120 mph. The average over a turn is still 60 mph, the car's speed.</p>` },
    { gen: true, like: 'Practice exam 1, Q11', q: R`A bike wheel rolls without slipping at speed \(v\). Rank the speeds, measured from the ground, of four points on the wheel: the top of the tire (T), the hub at the center (C), the front edge level with the hub (F), and the point touching the ground (B).`,
      choices: ['T > F > C > B', 'T = F = C = B', 'T > C = F > B', 'C > T > F > B', 'T = B > F > C'],
      correct: 0, ans: R`T > F > C > B (that is \(2v\), \(\sqrt2\,v\), \(v\), 0)`,
      formulas: ['rotkin/rolling-without-slipping'],
      sol: R`<p>Every point moves with the hub at \(v\) forward, plus its spin around the hub at speed \(\omega R=v\), tangent to the rim.</p>
<p>Top: spin is forward, so \(v+v=2v\). Bottom: spin is backward, \(v-v=0\). Front edge: spin is straight down, at right angles to \(v\), so \(\sqrt{v^2+v^2}=\sqrt2\,v\). Hub: just \(v\).</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A wheel of radius 0.5 m rolls without slipping, and its center moves 10 m. About how many times does it turn?`,
      choices: ['About 3.2', 'About 6.4', '10', '20', 'Not enough information'],
      correct: 0, ans: R`About 3.2 turns`,
      formulas: ['rotkin/rolling-without-slipping', 'rotkin/arc-length-and-speed'],
      sol: R`<p>Rolling without slipping lays the rim down on the road, so one turn moves the center one circumference: \(2\pi(0.5)\approx3.14\) m.</p>
<p>\(10/3.14\approx3.2\) turns. (In radians, \(\theta=\frac sR=20\) rad.)</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A car tries to pull away on ice. Its wheels spin so that \(\omega R\) is larger than the car's forward speed \(v\). Relative to the ice, the bottom of each tire is moving`,
      choices: ['Not at all', 'Backward', 'Forward', 'Straight down', 'It depends on the mass of the car'],
      ans: R`Backward`,
      formulas: ['rotkin/rolling-without-slipping'],
      sol: R`<p>The bottom point moves at \(v\) forward with the car and \(\omega R\) backward from the spin. Since \(\omega R>v\), the total is backward: the tire is slipping, scraping backward on the ice.</p>
<p>That's why \(v=\omega R\) only holds when it rolls without slipping.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'inertia', name: 'Moment of inertia and rotational energy',
  blurb: 'How mass placement sets I, and kinetic energy split between moving and spinning.',
  subs: [
  { id: 'moment', name: 'Moment of inertia', formulas: ['inertia'], problems: [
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
      correct: 3, ans: R`I, III and V`,
      sol: R`<p>The whole disk turns together, so \(\omega\) is the same for every bead (IV is equal). The outer beads move on a bigger circle in the same time, so \(v=\omega r\) is bigger (V), and so is \(\frac12mv^2\) (I).</p>
<p>Momentum: each bead's \(m\vec v\) is bigger, but the four point in different directions and add to zero for both sets (II is equal). Angular momentum: every bead turns the same way, so they add, and \(L=mvr\) is bigger for the outer set (III).</p>` },
    { gen: true, like: 'Problem set 9, Q6', q: R`A uniform rod has mass 1.2 kg and length 0.8 m. Find its moment of inertia about its center and about one end.`,
      ans: R`\(I_{cm}=0.064\) kg·m²; \(I_{end}=0.256\) kg·m²`,
      sol: R`<p>\(I_{cm}=\frac1{12}ML^2=\frac{1}{12}(1.2)(0.64)=0.064\).</p>
<p>Parallel axis: \(I_{end}=I_{cm}+Md^2=0.064+1.2(0.4)^2=0.256\). Check: \(\frac13ML^2=0.256\). ✓</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A thin uniform rod is spun about an axis through one end, then about an axis through its middle. Both axes are perpendicular to the rod. How does \(I_{end}\) compare with \(I_{middle}\)?`,
      choices: ['The same', 'Twice as big', 'Three times as big', 'Four times as big', 'A quarter as big'],
      ans: R`Four times as big`,
      formulas: ['inertia/rod', 'inertia/parallel-axis-theorem'],
      sol: R`<p>\(I_{end}=\frac13ML^2\) and \(I_{cm}=\frac1{12}ML^2\). The ratio is 4.</p>
<p>Check with the parallel axis theorem: \(\frac1{12}ML^2+M\left(\frac L2\right)^2=\frac13ML^2\). From the end, more of the mass is far from the axis.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A hoop and a solid disk have the same mass and the same radius, and both can spin about their centers. Starting from rest, each gets the same torque for the same time. Which ends up spinning faster?`,
      choices: ['The disk, twice as fast', 'The hoop, twice as fast', 'They spin at the same rate', R`The disk, \(\sqrt2\) times as fast`, 'Not enough information'],
      ans: R`The disk, twice as fast`,
      formulas: ['inertia/common-shapes', 'torque/newton-for-rotation'],
      sol: R`<p>\(\alpha=\frac{\tau}{I}\). The hoop has \(I=MR^2\), the disk \(\frac12MR^2\). Same torque gives the disk twice the angular acceleration, and over the same time, twice the angular speed.</p>
<p>The hoop's mass is all at the rim, which is harder to spin up.</p>` },
    { gen: true, like: 'Problem set 9, Q6', q: R`A dumbbell is two 1 kg balls on the ends of a light 2 m rod. Compare its moment of inertia about the center of the rod with its moment of inertia about one ball (axes perpendicular to the rod; treat the balls as points).`,
      choices: ['About one ball is twice as big', 'About one ball is four times as big', 'They are the same', 'About the center is twice as big', 'About one ball is three times as big'],
      correct: 0, ans: R`About one ball is twice as big: 4 kg·m² versus 2 kg·m²`,
      formulas: ['inertia/point-masses', 'inertia/parallel-axis-theorem'],
      sol: R`<p>About the center: \(2\times(1)(1)^2=2\) kg·m².</p>
<p>About one ball: that ball is on the axis and adds nothing. The other is 2 m away: \((1)(2)^2=4\) kg·m². Parallel axis agrees: \(2+(2)(1)^2=4\).</p>` },
  ]},
  { id: 'rotke', name: 'Rotational kinetic energy', formulas: ['rotenergy/rotational-kinetic-energy', 'rotenergy/rolling-kinetic-energy', 'rotenergy/rolling-down-a-ramp', 'inertia/common-shapes'], problems: [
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
    { gen: true, like: 'Practice exam 3, Q6', q: R`A solid disk and a hoop, same mass and radius, are released from rest at the top of the same ramp and roll without slipping to the bottom. At the bottom, which has more total kinetic energy?`,
      choices: ['The disk', 'The hoop', 'They have the same', 'It depends on the angle of the ramp', 'Not enough information'],
      correct: 2, ans: R`They have the same total kinetic energy, \(Mgh\)`,
      formulas: ['rotenergy/rolling-kinetic-energy', 'rotenergy/rolling-down-a-ramp'],
      sol: R`<p>Both lose the same \(Mgh\) and rolling without slipping loses nothing to heat, so both arrive with \(Mgh\) of kinetic energy.</p>
<p>What differs is the split. The hoop puts more into spinning, so less into moving: it arrives slower. The disk wins the race, but the total energy is a tie.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A flywheel has 100 J of rotational kinetic energy. Its angular speed is then tripled. What is its kinetic energy now?`,
      choices: ['100 J', '300 J', '600 J', '900 J', 'Not enough information'],
      ans: R`900 J`,
      formulas: ['rotenergy/rotational-kinetic-energy'],
      sol: R`<p>\(K=\frac12I\omega^2\) goes as \(\omega^2\). Three times \(\omega\) gives \(3^2=9\) times the energy: 900 J.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'torque', name: 'Torque and equilibrium',
  blurb: 'Torque, lever arms, and objects that stay put.',
  subs: [
  { id: 'statics', name: 'Static equilibrium', formulas: ['torque/torque', 'torque/static-equilibrium', 'work/center-of-mass'], problems: [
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
      ans: R`(a) \(\frac{mg}8=12.5\) N, pushing horizontally at the top (b) \(\approx0.3\) J (c) \(\frac{mg}4\approx25\) N and \(\approx0.59\) J (with \(g=10\))`,
      sol: R`<p><b>(a)</b> It tips most easily over the edge of its narrowest side (5 cm). Push sideways at the top, 20 cm up. Torques about the tipping edge: the weight acts 2.5 cm from the edge.</p>
\[F(0.20)=mg(0.025)\ \Rightarrow\ F=\frac{mg}{8}\approx12.5\text{ N}.\]
<p>(Pushing at an angle, perpendicular to the line from the tipping edge to the top corner, gives a longer lever arm and an even smaller force, about 12 N.)</p>
<p><b>(b)</b> It tips once the center of mass is right above the edge. The center is 10 cm up and 2.5 cm in, so it rises to \(\sqrt{0.1^2+0.025^2}=0.1031\) m:</p>
\[E=mg\,\Delta h=100(0.0031)\approx0.31\text{ J}.\]
<p><b>(c)</b> Now it is 10 cm tall with the same 5 cm base. \(F(0.10)=mg(0.025)\Rightarrow F=\frac{mg}4=25\) N. The center goes from 5 cm up to \(\sqrt{0.05^2+0.025^2}=0.0559\) m: \(E=100(0.0059)\approx0.59\) J.</p>
<p>Lying lower makes it harder to tip, as you'd expect.</p>` },
    { gen: true, like: 'Problem set 11, Q2', q: R`A 4 m, 20 kg uniform beam rests on supports at both ends. A 60 kg person stands 1 m from the left end. Find the force from each support.`,
      ans: R`Left 539.55 N, right 245.25 N`,
      sol: R`<p>Torques about the left end: \(F_R(4)=20g(2)+60g(1)=100g\Rightarrow F_R=25g=245.25\) N.</p>
<p>Forces: \(F_L=80g-25g=55g=539.55\) N. The person is closer to the left, so the left support carries more.</p>` },
    { gen: true, like: 'Practice exam 2, Q2', q: R`A 4 m seesaw is pivoted at its center. A 30 kg child sits 1.6 m from the pivot. Where should a 40 kg child sit, on the other side, to balance it?`,
      choices: ['0.9 m from the pivot', '1.2 m from the pivot', '1.6 m from the pivot', '2.0 m from the pivot', '2.1 m from the pivot'],
      ans: R`1.2 m from the pivot`,
      formulas: ['torque/torque', 'torque/static-equilibrium'],
      sol: R`<p>Balance torques about the pivot: \(30g(1.6)=40g\,d\), so \(d=\frac{48}{40}=1.2\) m. \(g\) cancels.</p>
<p>The heavier child sits closer in.</p>` },
    { gen: true, like: 'Problem set 11, Q2', q: R`A uniform plank rests on two supports, one at each end. A painter stands on it, closer to the left support. Which support pushes up harder?`,
      choices: ['The left one', 'The right one', 'They push equally', 'It depends on the mass of the plank', 'Not enough information'],
      ans: R`The left one`,
      formulas: ['torque/static-equilibrium', 'torque/torque'],
      sol: R`<p>Take torques about the right support. The left support's force has the longest lever arm (the whole plank). The painter's weight is closer to the left, so it has a long lever arm about the right support, and the left support must push hard to cancel it.</p>
<p>The plank's own weight sits in the middle and splits evenly, so it adds the same to both and doesn't change which is bigger.</p>` },
    { gen: true, like: 'Practice exam 2, Q2', q: R`A uniform meter stick balances at its 50 cm mark. You hang a 100 g mass at the 10 cm mark, and now it balances at the 30 cm mark. What is the mass of the stick?`,
      choices: ['50 g', '100 g', '200 g', '400 g', 'Not enough information'],
      ans: R`100 g`,
      formulas: ['torque/static-equilibrium', 'work/center-of-mass'],
      sol: R`<p>Take torques about the new balance point, 30 cm. The 100 g mass is 20 cm to the left. The stick's weight acts at its center, 50 cm, which is 20 cm to the right.</p>
<p>Equal lever arms, so equal weights: the stick is 100 g. Same reasoning as the rock and stick on Practice exam 2.</p>` },
  ]},
  { id: 'torquecalc', name: 'Computing torque', formulas: ['torque/torque'], problems: [
    { gen: true, like: 'Problem set 11, Q3', q: R`You push with 80 N on the end of a 0.25 m wrench, at 60° to the handle. What torque do you apply?`,
      ans: R`\(\tau\approx17.3\) N·m`,
      sol: R`<p>\(\tau=rF\sin\phi=0.25(80)\sin60^\circ\approx17.32\) N·m. Only the part of the force perpendicular to the handle turns it. Try the torque model to see the lever arm change.</p>` },
    { gen: true, like: 'Problem set 11, Q3', q: R`You push on a door. Rank the torques about the hinge:
<ol><li>20 N, perpendicular to the door, 0.8 m from the hinge</li><li>40 N, perpendicular to the door, 0.4 m from the hinge</li><li>40 N at 30° to the door, 0.8 m from the hinge</li><li>40 N pointing straight at the hinge, 0.8 m from it</li></ol>`,
      choices: ['1 = 2 = 3 > 4', '3 > 1 = 2 > 4', '1 > 2 > 3 > 4', '2 > 1 > 3 = 4', 'All are equal'],
      ans: R`1 = 2 = 3 > 4`,
      formulas: ['torque/torque'],
      sol: R`<p>\(\tau=rF\sin\phi\).</p>
<ol><li>\(0.8(20)(1)=16\) N·m</li><li>\(0.4(40)(1)=16\) N·m</li><li>\(0.8(40)\sin30^\circ=16\) N·m</li><li>Points through the hinge, \(\phi=0\): 0</li></ol>` },
    { gen: true, like: 'Problem set 11, Q3', q: R`A light pole 1.5 m long sticks out from a pivot, tilted 30° above the horizontal. A 2 kg mass hangs from its far end. About what torque does the hanging mass make about the pivot? (\(g=9.81\))`,
      choices: ['14.7 N·m', '25.5 N·m', '29.4 N·m', '2.6 N·m', '0'],
      ans: R`About 25.5 N·m`,
      formulas: ['torque/torque'],
      sol: R`<p>The weight \(mg=19.62\) N points straight down. Its lever arm is the horizontal distance from the pivot: \(1.5\cos30^\circ\approx1.30\) m.</p>
<p>\(\tau=19.62(1.30)\approx25.5\) N·m. Using \(1.5\sin30^\circ\) gives 14.7, the common slip; ignoring the tilt gives 29.4.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'dynamics', name: 'Rotational dynamics (τ = Iα)',
  blurb: 'Forces and torques together: pulleys, spools, yo-yos and rolling down ramps.',
  subs: [
  { id: 'pulleys', name: 'Pulleys and unwinding string', formulas: ['torque/newton-for-rotation', 'torque/newton-for-the-center-of-mass', 'rotkin/rolling-without-slipping'], problems: [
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
    { gen: true, like: 'Problem set 10, Q2', q: R`An Atwood machine hangs over a heavy pulley (a solid disk with friction-free bearings). The rope doesn't slip, and the heavier side goes down. Compare the tension on the heavy side, \(T_h\), with the tension on the light side, \(T_l\).`,
      choices: [R`\(T_h>T_l\)`, R`\(T_h=T_l\)`, R`\(T_h\lt T_l\)`, 'It depends on the length of the rope', 'Not enough information'],
      ans: R`\(T_h>T_l\)`,
      formulas: ['torque/newton-for-rotation', 'torque/newton-for-the-center-of-mass'],
      sol: R`<p>The pulley speeds up its spin, so it needs a net torque: \((T_h-T_l)R=I\alpha>0\). The heavy side must pull harder.</p>
<p>Equal tensions only work for a massless pulley, where \(I=0\).</p>` },
    { gen: true, like: 'Practice exam 3, Q8', q: R`A yo-yo, treated as a solid disk with the string at its edge, falls as its string unwinds from a hand held still. What is the tension in the string?`,
      choices: [R`\(mg\)`, R`\(\frac12mg\)`, R`\(\frac13mg\)`, R`\(\frac23mg\)`, '0'],
      ans: R`\(\frac13mg\)`,
      formulas: ['torque/newton-for-rotation', 'torque/newton-for-the-center-of-mass', 'rotkin/rolling-without-slipping'],
      sol: R`<p>Down: \(mg-T=ma\). Spin: \(TR=\frac12mR^2\alpha\) with \(a=R\alpha\), so \(T=\frac12ma\).</p>
<p>Then \(mg=\frac32ma\), \(a=\frac23g\), and \(T=\frac13mg\). It falls slower than \(g\), so the string must be pulling up, but less than \(mg\).</p>` },
    { gen: true, like: 'Problem set 10, Q2', q: R`A bucket hangs from a rope wrapped around a well's crank, a solid cylinder that turns freely. The bucket is let go. Its acceleration is`,
      choices: [R`\(g\)`, R`Less than \(g\), and smaller if the cylinder is heavier`, R`Less than \(g\), and larger if the cylinder is heavier`, R`More than \(g\)`, '0'],
      ans: R`Less than \(g\), and smaller if the cylinder is heavier`,
      formulas: ['torque/newton-for-rotation', 'torque/newton-for-the-center-of-mass'],
      sol: R`<p>The rope has to spin up the cylinder, so it pulls up on the bucket and \(a\lt g\).</p>
<p>With a cylinder of mass \(M\): \(a=\frac{mg}{m+\frac12M}\). Bigger \(M\) means more to spin up and a smaller acceleration.</p>` },
  ]},
  { id: 'rollingdyn', name: 'Rolling with friction', formulas: ['torque/newton-for-rotation', 'torque/newton-for-the-center-of-mass', 'torque/friction-limits', 'rotenergy/rolling-down-a-ramp'], problems: [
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
    { gen: true, like: 'Practice exam 3, Q6', q: R`A ball rolls without slipping <em>down</em> a ramp, speeding up. Which way does static friction on the ball point?`,
      choices: ['Up the ramp', 'Down the ramp', 'There is no friction', 'Into the ramp', 'It depends on the ball\'s mass'],
      ans: R`Up the ramp`,
      formulas: ['torque/newton-for-rotation', 'torque/friction-limits'],
      sol: R`<p>The ball's spin has to speed up. About its center, gravity and the normal force make no torque, so friction is the only thing that can. To spin it faster in the rolling direction, friction at the bottom has to point up the ramp.</p>
<p>That's also why it speeds up less than a sliding block: friction takes away from \(mg\sin\theta\).</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A bowling ball rolls without slipping at a constant speed across a level floor. Ignore air and rolling resistance. The friction force from the floor on the ball is`,
      choices: ['Zero', R`\(\mu_smg\) backward`, R`\(\mu_smg\) forward`, R`Backward, but less than \(\mu_smg\)`, R`Forward, but less than \(\mu_smg\)`],
      ans: R`Zero`,
      formulas: ['torque/friction-limits', 'torque/newton-for-the-center-of-mass'],
      sol: R`<p>Neither the speed nor the spin is changing, so no net force and no net torque are needed. Static friction is only as big as it needs to be, which here is zero.</p>` },
    { gen: true, like: 'Group exam 3, Q2', q: R`From the same height on the same ramp, you release a hoop, a solid disk and a solid sphere (rolling without slipping) and an ice block (sliding without friction). Rank their accelerations.`,
      choices: ['block > sphere > disk > hoop', 'All are equal', 'hoop > disk > sphere > block', 'sphere > disk > hoop > block', 'block > hoop > disk > sphere'],
      ans: R`block > sphere > disk > hoop`,
      formulas: ['rotenergy/rolling-down-a-ramp', 'inertia/common-shapes'],
      sol: R`<p>\(a=\frac{g\sin\theta}{1+C}\). The block has \(C=0\), then the sphere \(\frac25\), the disk \(\frac12\), the hoop 1. Smaller \(C\), bigger acceleration.</p>
<p>Try it in the rolling race model on the key concepts page.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`You throw a bowling ball so it lands on the lane sliding, with no spin. While it skids, kinetic friction from the lane`,
      choices: ['Slows its center down and speeds up its spin', 'Speeds up both its center and its spin', 'Slows down both its center and its spin', 'Does nothing until it starts rolling', 'Speeds up its center and slows its spin'],
      ans: R`Slows its center down and speeds up its spin`,
      formulas: ['torque/newton-for-rotation', 'torque/newton-for-the-center-of-mass', 'torque/friction-limits'],
      sol: R`<p>The bottom of the ball slides forward on the lane, so kinetic friction points backward. Backward force: the center slows. That same force acts at the bottom, below the center, so it makes a torque that spins the ball forward.</p>
<p>This goes on until \(v=\omega R\). Then it rolls without slipping and kinetic friction stops.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'angmom', name: 'Angular momentum',
  blurb: 'When L is conserved, and what happens to kinetic energy.',
  subs: [
  { id: 'conservation', name: 'Conservation of angular momentum', formulas: ['angmom/angular-momentum', 'angmom/conservation', 'rotenergy/rotational-kinetic-energy'], problems: [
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
    { gen: true, like: 'Problem set 11, Q6', q: R`A skater spinning with arms out pulls them in and spins faster. What happens to her angular momentum \(L\) and kinetic energy \(K\)?`,
      choices: [R`\(L\) stays the same, \(K\) increases`, R`\(L\) and \(K\) both stay the same`, R`\(L\) increases, \(K\) stays the same`, R`\(L\) decreases, \(K\) increases`, R`Both increase`],
      ans: R`\(L\) stays the same, \(K\) increases`,
      formulas: ['angmom/conservation', 'rotenergy/rotational-kinetic-energy'],
      sol: R`<p>No outside torque, so \(L=I\omega\) is conserved. \(I\) drops and \(\omega\) rises by the same factor.</p>
<p>\(K=\frac{L^2}{2I}\). Same \(L\), smaller \(I\): more energy. It comes from the work her arms do pulling inward.</p>` },
    { gen: true, like: 'Practice exam 3, Q5', q: R`A lump of clay is dropped straight down onto a spinning turntable and sticks near the edge. The turntable bearings are frictionless. Afterward,`,
      choices: [R`The turntable turns slower, and the total \(L\) of turntable plus clay is unchanged`, R`The turntable turns slower, and the total \(L\) decreases`, 'The turntable keeps the same speed', 'The turntable turns faster', 'The turntable stops'],
      correct: 0, ans: R`It turns slower, and the total \(L\) is unchanged`,
      formulas: ['angmom/conservation'],
      sol: R`<p>The clay falls straight down, so it brings no angular momentum about the axis, and nothing outside twists the system. \(L\) is conserved, \(I\) goes up, so \(\omega\) goes down.</p>
<p>Kinetic energy is lost here, to the clay squishing and rubbing as it catches up.</p>` },
    { gen: true, like: 'Problem set 11, Q5', q: R`A turntable with \(I=0.2\) kg·m² spins freely at 6 rad/s. You drop a 0.5 kg ring of radius 0.4 m onto it, centered, and they turn together. About what is the new angular speed?`,
      choices: ['2.6 rad/s', '3.0 rad/s', '4.3 rad/s', '6.0 rad/s', '8.4 rad/s'],
      ans: R`About 4.3 rad/s`,
      formulas: ['angmom/conservation', 'inertia/common-shapes'],
      sol: R`<p>The ring is a hoop: \(I=MR^2=0.5(0.4)^2=0.08\) kg·m².</p>
\[0.2(6)=(0.2+0.08)\,\omega\ \Rightarrow\ \omega=\frac{1.2}{0.28}\approx4.3\text{ rad/s}.\]` },
    { gen: true, like: 'Problem set 11, Q6', q: R`You stand at the center of a freely turning platform and walk out to its edge. The platform`,
      choices: ['Slows down', 'Speeds up', 'Keeps the same angular speed', 'Stops', 'Starts turning the other way'],
      ans: R`Slows down`,
      formulas: ['angmom/conservation', 'inertia/point-masses'],
      sol: R`<p>You and the platform have no outside torque about the axis, so \(L\) stays the same. Moving your mass out raises \(I\) (by \(mr^2\)), so \(\omega\) drops. Walk back in and it speeds up again.</p>` },
  ]},
  { id: 'subtle', name: 'When L is (or isn\'t) conserved', formulas: ['angmom', 'work/momentum-conservation'], problems: [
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
    { gen: true, like: 'Group exam 3, Q2', q: R`A ball flies horizontally into the bottom end of a rod that hangs from a pivot at its top, and sticks. During the quick collision, what is conserved for the ball plus rod?`,
      choices: ['Angular momentum about the pivot, but not linear momentum', 'Linear momentum, but not angular momentum', 'Both', 'Kinetic energy and angular momentum', 'Neither'],
      ans: R`Angular momentum about the pivot, but not linear momentum`,
      formulas: ['angmom/conservation', 'work/momentum-conservation'],
      sol: R`<p>The pivot pushes sideways on the rod during the hit (otherwise the top of the rod would fly off). That's an outside force, so linear momentum changes.</p>
<p>That force acts at the pivot, so it makes no torque about the pivot: angular momentum about the pivot is conserved. The ball sticks, so kinetic energy is lost.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A planet moves around its star on an elliptical orbit. As it moves closer to the star, its speed`,
      choices: ['Increases', 'Decreases', 'Stays the same', 'Increases only if the orbit is a circle', 'Not enough information'],
      ans: R`Increases`,
      formulas: ['angmom/angular-momentum', 'angmom/conservation'],
      sol: R`<p>Gravity points straight at the star, so it makes no torque about the star, and \(L=mvr_\perp\) is conserved. Smaller \(r\) means bigger \(v\).</p>
<p>Energy says the same thing: it's moving down toward the star, so potential energy turns into kinetic.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'energy', name: 'Work, energy and momentum',
  blurb: 'From earlier in the course: work, energy conservation, friction losses and collisions.',
  subs: [
  { id: 'work', name: 'Work and energy', formulas: ['work/work', 'work/work-energy-theorem', 'work/potential-energies', 'work/energy-with-friction'], problems: [
    { src: PE2 + ', Q6', q: R`Your friend throws you a 0.1 kg baseball at 20 m/s. How much work do you do on it to stop it?`,
      choices: ['2 J', '20 J', '−2 J', '−20 J', 'Not enough information'],
      ans: R`−20 J`,
      sol: R`<p>Work–energy: \(W=\Delta K=0-\frac12(0.1)(20^2)=-20\) J. Negative, since your force points against the motion.</p>` },
    { src: PE2 + ', Q7', q: R`A block of mass \(m\) is attached to a spring of constant \(k\). The floor has friction coefficient \(\mu\). How far must you compress the spring so the block stops exactly where the spring is relaxed?`,
      choices: [R`\(\mu mg/4k\)`, R`\(\mu mg/2k\)`, R`\(\mu mg/k\)`, R`\(2\mu mg/k\)`, R`\(4\mu mg/k\)`],
      correct: 3, ans: R`\(D=\dfrac{2\mu mg}{k}\)`,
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
    { src: E2B + ', Q2', q: R`A 1 kg block hangs from a cord that runs over a light pulley to a 3 kg block on a table. Both start at rest, and the 1 kg block descends. Ignore friction. What is the kinetic energy of the 3 kg block when the hanging block has descended 1 m? Take \(g=10\text{ m/s}^2\).`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['2.5 J', '5 J', '7.5 J', '10 J', '30 J'],
      ans: R`7.5 J`,
      formulas: ['work/potential-energies', 'work/work-energy-theorem'],
      sol: R`<p>The system loses \(mgh=1(10)(1)=10\) J of potential energy, and all of it becomes kinetic energy of the two blocks.</p>
<p>They're tied together, so they move at the same speed. Kinetic energy splits by mass: the 3 kg block gets \(\frac34\) of 10 J, which is 7.5 J.</p>` },
    { src: E2B + ', Q4', q: R`You throw a stone from a cliff and ignore air resistance. Think about its flight from just after it leaves your hand to just before it hits the ground. Which of these would be the same, no matter what initial velocity you give it?
<ol type="I"><li>The change in its kinetic energy</li><li>The change in its momentum</li><li>Its average velocity</li><li>Its average acceleration</li></ol>`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['I only', 'I and IV', 'II and IV', 'I, II and IV', 'All four'],
      ans: R`I and IV`,
      formulas: ['work/work-energy-theorem', 'work/impulse'],
      sol: R`<p>I: gravity does work \(mg\Delta h\) for the same drop no matter how you throw, so \(\Delta K\) is the same.</p>
<p>II: \(\Delta p=mg\,\Delta t\), and the time in the air depends on the throw (straight up stays up longer than straight down). III: depends on the throw too. IV: the acceleration is \(g\) the whole time, so its average is \(g\).</p>` },
    { src: E2C + ', Q4', q: R`An elevator of mass \(M\) is lowered by a cable with tension \(T\). It starts at height \(H\) moving down at speed \(v\) and reaches the ground with speed 0. Taking the elevator as the system, what are the signs of the work by the cable \(W_c\), the work by gravity \(W_g\), and the total work \(W_{total}\)?`,
      choices: [R`\(W_c>0,\ W_g>0,\ W_{total}>0\)`, R`\(W_c>0,\ W_g\lt0,\ W_{total}>0\)`, R`\(W_c\lt0,\ W_g>0,\ W_{total}=0\)`, R`\(W_c\lt0,\ W_g>0,\ W_{total}>0\)`, R`\(W_c\lt0,\ W_g>0,\ W_{total}\lt0\)`],
      ans: R`\(W_c\lt0,\ W_g>0,\ W_{total}\lt0\)`,
      formulas: ['work/work', 'work/work-energy-theorem'],
      sol: R`<p>The cable pulls up while the elevator moves down: \(W_c\lt0\). Gravity pulls down along the motion: \(W_g>0\).</p>
<p>It slows from \(v\) to 0, so \(\Delta K\lt0\) and \(W_{total}=\Delta K\lt0\). Same thing from forces: slowing on the way down means the acceleration is up, so \(T>Mg\).</p>` },
    { src: E2C + ', Q6', q: R`The work needed to speed an object up from 0 to 10 m/s`,
      choices: ['Is more than the work to speed it up from 10 to 20 m/s', 'Is less than the work to speed it up from 10 to 20 m/s', 'Is equal to the work to speed it up from 10 to 20 m/s', 'Can be any of these, depending on how long it takes', 'Can\'t be compared without the mass'],
      correct: 1, ans: R`Is less than the work to go from 10 to 20 m/s`,
      formulas: ['work/work-energy-theorem'],
      sol: R`<p>\(W=\Delta K\) and \(K\) goes as \(v^2\). From 0 to 10: \(\frac12m(100)\). From 10 to 20: \(\frac12m(400-100)=\frac12m(300)\), three times as much.</p>
<p>The mass is the same in both, so you don't need it to compare.</p>` },
    { src: E2D + ', Q4', q: R`You stand on a cliff with two identical stones. You throw stone 1 straight down and drop stone 2 from rest, from the same height. Ignore air resistance. From release to the bottom, compare their changes in momentum \(\Delta p\) and in kinetic energy \(\Delta K\).`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: [R`\(\Delta p_1=\Delta p_2\) and \(\Delta K_1=\Delta K_2\)`, R`\(\Delta p_1\lt\Delta p_2\) and \(\Delta K_1=\Delta K_2\)`, R`\(\Delta p_1>\Delta p_2\) and \(\Delta K_1=\Delta K_2\)`, R`\(\Delta p_1\lt\Delta p_2\) and \(\Delta K_1\lt\Delta K_2\)`, R`\(\Delta p_1>\Delta p_2\) and \(\Delta K_1>\Delta K_2\)`],
      ans: R`\(\Delta p_1\lt\Delta p_2\) and \(\Delta K_1=\Delta K_2\)`,
      formulas: ['work/work-energy-theorem', 'work/impulse'],
      sol: R`<p>Energy: same force (gravity) over the same distance, so the same work and the same \(\Delta K\).</p>
<p>Momentum: \(\Delta p=mg\,\Delta t\). Stone 1 starts with speed, so it reaches the bottom sooner, and gravity has less time to act on it.</p>` },
    { src: E2D + ', Q1', q: R`A cart rolls to the right on a track with negligible friction. From \(x=0\) to \(x=2\) m you push it to the right with a force that grows steadily from 0 to \(F\). From \(x=2\) m to \(x=4\) m your push shrinks steadily back to 0. How does the cart's speed change from 0 to 4 m?`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['It increases the whole time', 'It increases until 2 m, then decreases', 'It increases until 2 m, then stays constant', 'It stays the same', 'It decreases the whole time'],
      ans: R`It increases the whole time`,
      formulas: ['work/work', 'work/work-energy-theorem'],
      sol: R`<p>Your push is to the right the whole way, along the motion, so you do positive work the whole way and the kinetic energy keeps growing.</p>
<p>A shrinking push means it speeds up <em>more slowly</em>, not that it slows down. It speeds up fastest at 2 m.</p>` },
    { src: E2B + ', Q1', q: R`You drop a small iron pellet from different heights \(h\) and measure its kinetic energy as it lands. Ignoring air resistance, what does a graph of the landing kinetic energy against \(h\) look like?`,
      note: 'The original choices were graphs, so they are described in words here.',
      choices: ['A straight line through the origin', 'A curve that bends upward, like a parabola', 'A curve that flattens out, like a square root', 'A horizontal line', 'A straight line that starts above zero'],
      ans: R`A straight line through the origin`,
      formulas: ['work/potential-energies'],
      sol: R`<p>Gravity does work \(mgh\) on the way down, so \(K=mgh\): proportional to \(h\). Zero height gives zero kinetic energy.</p>
<p>The <em>speed</em> goes like \(\sqrt h\), which is the square-root trap.</p>` },
  ]},
  { id: 'collisions', name: 'Momentum and collisions', formulas: ['work/momentum-conservation', 'work/impulse', 'work/k-and-p', 'work/center-of-mass'], problems: [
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
      correct: 0, ans: R`Less than 50 m (about 44.7 m)`,
      sol: R`<p>Put one car at \((-100+10t,0)\) and the other at \((0,-100+20t)\). Distance squared:</p>
\[d^2=(10t-100)^2+(20t-100)^2.\]
<p>Set the derivative to zero: \(20(10t-100)+40(20t-100)=0\Rightarrow t=6\) s. Then \(d=\sqrt{40^2+20^2}\approx44.7\) m.</p>` },
    { src: E2C + ', Q1', q: R`Two objects, one with twice the mass of the other, sit on a frictionless table with a compressed light spring between them. The spring is released. Afterward,`,
      choices: ['They have the same kinetic energy', 'The lighter one has twice the kinetic energy of the heavier one', 'The heavier one has twice the kinetic energy of the lighter one', 'The lighter one has four times the kinetic energy of the heavier one', 'The heavier one has four times the kinetic energy of the lighter one'],
      ans: R`The lighter one has twice the kinetic energy of the heavier one`,
      formulas: ['work/momentum-conservation', 'work/k-and-p'],
      sol: R`<p>They start at rest, so the total momentum stays 0: equal and opposite momenta \(p\).</p>
<p>\(K=\frac{p^2}{2m}\). Same \(p\), half the mass: twice the kinetic energy.</p>` },
    { src: E2C + ', Q2', q: R`A ball of mass \(m\) moving right at \(+v\) hits a wall and bounces back elastically at \(-v\). What impulse does the wall give the ball?`,
      choices: [R`\(-2mv\)`, R`\(-mv\)`, '0', R`\(+mv\)`, R`\(+2mv\)`],
      ans: R`\(-2mv\)`,
      formulas: ['work/impulse'],
      sol: R`<p>Impulse is the change in momentum: \(m(-v)-m(v)=-2mv\).</p>
<p>The speed is the same before and after, but the velocity flips, and that's a big change.</p>` },
    { src: E2C + ', Q3', q: R`A person stands on a wheeled cart, at rest, with a wall to her left. She throws a ball to the left, it bounces off the wall, and she catches it. What is the cart's final motion?`,
      choices: ['At rest', 'Moving to the right', 'Moving to the left', 'Can\'t say without the masses'],
      ans: R`Moving to the right`,
      formulas: ['forces/third-law', 'work/momentum-conservation'],
      sol: R`<p>To throw the ball left, she pushes it left, so it pushes her right. To catch it coming back to the right, she pushes it left again, and again it pushes her right.</p>
<p>Both pushes on her are to the right, so she and the cart end up moving right. (The wall is outside the system, which is why the total momentum isn't zero at the end.)</p>` },
    { src: E2C + ', Q5', q: R`Two carts on a frictionless track; the left one has twice the mass of the right one. At the same time, each gets a quick push toward the middle, and the two pushes have the same size of impulse. They collide and stick. What does the center of mass do before and after the collision?`,
      choices: ['At rest before, and at rest after', 'Moving right before, at rest after', 'At rest before, moving right after', 'Moving right before, and still moving right after', 'Moving left before, at rest after'],
      ans: R`At rest before, and at rest after`,
      formulas: ['work/center-of-mass', 'work/impulse', 'work/momentum-conservation'],
      sol: R`<p>Equal impulses in opposite directions give the carts equal and opposite momenta, so the total momentum is 0 and the center of mass doesn't move.</p>
<p>The collision only involves forces between the carts, so the total stays 0 afterward. The light cart moving faster doesn't change this.</p>` },
    { src: E2C + ', Q7', q: R`A block slides right at speed \(V\) on a frictionless floor and hits a bigger block moving left at \(\frac V4\). Afterward both move at \(\frac V2\), in opposite directions. Is momentum conserved? Is mechanical energy conserved?`,
      choices: ['Neither is conserved', 'Momentum is not conserved, energy is', 'Both are conserved', 'Momentum is conserved, energy is not', 'Can\'t say without the ratio of the masses'],
      correct: 3, ans: R`Momentum is conserved, mechanical energy is not`,
      formulas: ['work/momentum-conservation'],
      sol: R`<p>No outside horizontal force during the collision, so momentum is conserved.</p>
<p>They approach each other at \(V+\frac V4=\frac54V\) and separate at \(\frac V2+\frac V2=V\). In an elastic collision those would be equal. They separate slower, so some kinetic energy was lost.</p>` },
    { src: E2B + ', Q6', q: R`Arturo and Beatriz stand together on skateboards with negligible friction. \(m_A=\frac14m_B\). Beatriz pushes Arturo away and they roll apart. Compare their momenta and kinetic energies.`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['Same momentum and same kinetic energy', 'Same size of momentum; Arturo has 4 times the kinetic energy', 'Same size of momentum; Beatriz has 4 times the kinetic energy', 'Arturo has 4 times the momentum and 16 times the kinetic energy', 'Same kinetic energy; Arturo has 4 times the momentum'],
      ans: R`Same size of momentum; Arturo has 4 times the kinetic energy`,
      formulas: ['work/momentum-conservation', 'work/k-and-p'],
      sol: R`<p>They start at rest and nothing outside pushes sideways, so their momenta are equal and opposite.</p>
<p>Arturo has a quarter of the mass, so four times the speed, and \(\frac12mv^2\) gives him four times the kinetic energy. Same as \(K=\frac{p^2}{2m}\).</p>` },
    { src: E2D + ', Q2', q: R`Arturo and Beatriz stand at rest on ice, each holding one end of a rope. One or both pull it in hand over hand. \(m_B=4m_A\). Ignore the rope's mass and friction with the ice. By the time Arturo has moved 20 feet, how far has Beatriz moved?`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['5 feet, no matter who pulls', '5 feet, but only if Arturo pulls', '20 feet', '80 feet', 'It depends on who pulls'],
      ans: R`5 feet, no matter who pulls`,
      formulas: ['work/center-of-mass', 'forces/third-law'],
      sol: R`<p>The rope pulls each of them with the same tension, whoever is pulling it in. No outside horizontal force, so the center of mass stays put.</p>
<p>\(m_A(20)=m_B\,d=4m_A\,d\), so \(d=5\) feet.</p>` },
    { src: E2D + ', Q7', q: R`Standing on the ground, you throw a bouncy ball at 25 m/s at the back of a truck that drives away from you at a steady 10 m/s. The ball bounces elastically, and the truck is so massive its speed doesn't change. Treat everything as horizontal. What is the ball's velocity after the bounce, as you see it?`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['5 m/s toward you', '15 m/s toward you', '25 m/s toward you', '35 m/s toward you', '5 m/s away from you'],
      ans: R`5 m/s toward you`,
      formulas: ['work/momentum-conservation'],
      sol: R`<p>Look from the truck: the ball comes in at \(25-10=15\) m/s. An elastic bounce off something huge sends it back at 15 m/s relative to the truck.</p>
<p>Back on the ground: the truck moves away at 10 m/s and the ball moves 15 m/s toward you relative to it, so \(10-15=-5\): 5 m/s toward you.</p>` },
    { src: E2B + ', Q5', q: R`A 40 kg runner, 18 years old, sprints at 6 m/s off a 0.7 m high platform and lands in a 20 kg cart, 0.2 m high, that rolls with little friction. The cart starts at rest. What is the cart's speed after she lands in it?`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['2 m/s', '3 m/s', '4 m/s', '6 m/s', '12 m/s'],
      ans: R`4 m/s`,
      formulas: ['work/momentum-conservation'],
      sol: R`<p>Use horizontal momentum, which is conserved as she lands (it's a sticky collision, so don't use energy). Her age and the heights don't matter for the horizontal part.</p>
<p>\(40(6)=(40+20)v\Rightarrow v=4\) m/s.</p>` },
    { src: E2B + ', Q8', q: R`Case I: a cart of mass \(2M\) is pressed against a wall with a spring compressed between them, then released. Case II: two carts, each of mass \(M\), have an identical spring compressed the same amount between them, then are released. Compare the final speed of each cart in II with the cart in I.`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['Each cart in II has the same speed as the cart in I', 'Each cart in II has half the speed', R`Each cart in II has \(\sqrt2\) times the speed`, 'Each cart in II has twice the speed', R`Each cart in II has \(\frac1{\sqrt2}\) times the speed`],
      correct: 0, ans: R`The same speed`,
      formulas: ['work/potential-energies', 'work/momentum-conservation'],
      sol: R`<p>Same spring, same compression: the same energy \(E\) in both.</p>
<p>I: \(\frac12(2M)v^2=E\). II: momentum says the carts move apart at equal speeds \(u\), so \(2\cdot\frac12Mu^2=E\). Both give \(Mv^2=E\): the same speed.</p>` },
  ]},
]},
/* ------------------------------------------------------------------ */
{ id: 'forces', name: 'Forces and motion',
  blurb: 'From exam 1: velocity changes, projectiles, Newton\'s laws, friction and circular motion. In case it comes back on the final.',
  subs: [
  { id: 'motion', name: 'Velocity, acceleration and projectiles', formulas: ['forces/velocity-change', 'forces/kinematics', 'forces/projectiles'], problems: [
    { src: PE1 + ', Q2', q: R`You're hitting a bowling ball with a mallet. Compare the changes in velocity \(\Delta\vec v_1\) and \(\Delta\vec v_2\) in two cases. Case 1: the ball rolls at speed \(v\), 45° below the x-axis, and after the hit it moves at the same speed, 45° above the x-axis. Case 2: the ball rolls at speed \(v\) in the negative y direction, and the hit stops it.`,
      choices: ['They are equal.', 'Same size, different directions.', R`Same direction; \(\Delta v_1\) is larger.`, R`Same direction; \(\Delta v_2\) is larger.`, R`Different directions; \(\Delta v_1\) is larger.`, R`Different directions; \(\Delta v_2\) is larger.`],
      correct: 2, ans: R`Same direction (both straight up, \(+y\)); \(\Delta v_1\) is larger.`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Use components. Case 1: \(v_x\) stays \(\frac{v}{\sqrt2}\), and \(v_y\) goes from \(-\frac{v}{\sqrt2}\) to \(+\frac{v}{\sqrt2}\). So \(\Delta\vec v_1=\sqrt2\,v\) in the \(+y\) direction.</p>
<p>Case 2: from \(-v\) in y to 0, so \(\Delta\vec v_2=v\) in the \(+y\) direction. Both point up, and \(\sqrt2\,v>v\).</p>` },
    { src: E1D + ', Q4', q: R`You bike toward a wall at velocity \(\vec v\) and don't want to hit it. Option 1: brake to a stop without turning, changing your velocity by \(\Delta\vec v_b\). Option 2: turn 90° without braking, changing it by \(\Delta\vec v_t\). Compare the two changes.`,
      choices: [R`\(\Delta v_b=\Delta v_t\), same direction`, R`\(\Delta v_b=\Delta v_t\), different directions`, R`\(\Delta v_b>\Delta v_t\), same direction`, R`\(\Delta v_b>\Delta v_t\), different directions`, R`\(\Delta v_b\lt\Delta v_t\), same direction`, R`\(\Delta v_b\lt\Delta v_t\), different directions`],
      ans: R`\(\Delta v_b\lt\Delta v_t\), different directions`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Braking: from \(\vec v\) to 0, so \(\Delta\vec v_b=-\vec v\), size \(v\), pointing back.</p>
<p>Turning: from \(\vec v\) to a vector of the same size at 90°. The difference is the diagonal of a square with side \(v\): size \(\sqrt2\,v\), pointing back and to the side. Bigger, and in a different direction. Turning at full speed is a big change in velocity.</p>` },
    { src: E1C + ', Q3', q: R`Drop a stone from a cliff, and \(\frac12\) second later drop another. Air resistance is negligible. Two seconds after that,`,
      choices: ['The first stone is moving about 20 m/s faster', 'The first stone is moving about 15 m/s faster', 'The first stone is moving about 10 m/s faster', 'The first stone is moving about 5 m/s faster', 'They are moving at about the same speed'],
      ans: R`The first stone is moving about 5 m/s faster`,
      formulas: ['forces/kinematics'],
      sol: R`<p>Both gain 10 m/s every second. The first has been falling \(\frac12\) s longer, so it's ahead by \(10\times\frac12=5\) m/s, and the gap stays 5 m/s for as long as both fall. (The distance between them does grow.)</p>` },
    { src: E1B + ', Q7', q: R`You throw a softball to each of two friends, Lex and Sky, at the same time. Both balls rise to the same maximum height, but Lex is closer to you than Sky. Ignore air resistance. Compare when they catch the balls and how fast the balls are going when caught.`,
      choices: ['Lex catches hers first, and it is slower than Sky\'s', 'Lex catches hers first, and both are caught at the same speed', 'They catch at the same time, at the same speed', 'They catch at the same time, and Lex\'s ball is slower', 'Sky catches hers first, and it is slower than Lex\'s'],
      ans: R`They catch at the same time, and Lex's ball is slower`,
      formulas: ['forces/projectiles'],
      sol: R`<p>Same maximum height means the same vertical launch speed, and time in the air depends only on that. So they're caught at the same time.</p>
<p>Lex's ball covers less horizontal distance in that time, so it has a smaller horizontal speed, and a smaller total speed when caught.</p>` },
    { src: PE2 + ', Q1', q: R`A car moves along the highway at 30 m/s. A deer runs out, and the driver brakes to a stop without hitting it. What is the size of the driver's acceleration as the car stops?`,
      choices: [R`0 m/s²`, R`10 m/s²`, R`30 m/s²`, R`−30 m/s²`, 'Not enough information'],
      ans: R`Not enough information`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Acceleration is the change in velocity divided by the time it takes. We know the change (30 m/s) but not the time, so we can't say. (It surely took more than a second, so 30 m/s² is far too big.)</p>` },
    { src: E2D + ', Q3', q: R`A projectile is launched from level ground with kinetic energy \(K\) and lands a distance \(d\) away. It is launched again at the same angle with kinetic energy \(2K\). Ignoring air resistance, how far does it go now?`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: [R`\(d\)`, R`\(\sqrt2\,d\)`, R`\(2d\)`, R`\(4d\)`, R`\(\frac d2\)`],
      ans: R`\(2d\)`,
      formulas: ['forces/projectiles', 'work/potential-energies'],
      sol: R`<p>Twice the kinetic energy means \(\sqrt2\) times the speed, and at the same angle both components grow by \(\sqrt2\).</p>
<p>Time in the air is set by the vertical speed: \(\sqrt2\) times longer. Horizontal speed is \(\sqrt2\) times faster. Distance is \(\sqrt2\cdot\sqrt2=2\) times as far. (Range goes like \(v^2\), so like \(K\).)</p>` },
    { src: PE1 + ', Q9', q: R`A stone thrower stands 20 m from the edge of a cliff that is 40 m tall. On one throw, the stone reaches its highest point just as it passes over the edge, 5 m above the thrower (45 m above the ground at the bottom). Ignore air resistance; the cliff is vertical. When the stone lands, how far is it from the base of the cliff? Take \(g=10\text{ m/s}^2\).`,
      ans: R`60 m from the base`,
      formulas: ['forces/projectiles', 'forces/kinematics'],
      sol: R`<p>Do the vertical motion first. To rise 5 m: \(\frac{v_{0y}^2}{2g}=5\Rightarrow v_{0y}=10\) m/s, which takes \(\frac{10}{10}=1\) s.</p>
<p>It covers 20 m horizontally in that 1 s, so \(v_x=20\) m/s, and that never changes.</p>
<p>From the top it falls 45 m from rest: \(\frac12(10)t^2=45\Rightarrow t=3\) s. In 3 s it goes \(3\times20=60\) m further: it lands 60 m from the base.</p>` },
    { src: E1D + ', Q9', q: R`You throw a bouncy ball horizontally at speed \(v_0\) from height \(h\). It bounces once: the bounce flips the vertical part of its velocity from down to up and leaves the horizontal part alone. Ignore air resistance. Find the horizontal distance \(d\) it travels from your hand until it's back at height \(h\), in terms of \(h\), \(v_0\) and \(g\).`,
      ans: R`\(d=2v_0\sqrt{\dfrac{2h}{g}}\)`,
      formulas: ['forces/projectiles', 'forces/kinematics'],
      sol: R`<p>Horizontally there's no force, so the ball moves at \(v_0\) the whole time and \(d=v_0\tau\).</p>
<p>Falling \(h\) from no vertical speed takes \(t=\sqrt{2h/g}\). The bounce just reverses the vertical velocity, so going back up takes the same time. \(\tau=2t\), so \(d=2v_0\sqrt{2h/g}\).</p>` },
    { gen: true, like: 'Exam 1, set D, Q1', q: R`A ball rolls off a 1.8 m high table at 12 m/s. About how far from the table does it land? (\(g=9.81\))`,
      choices: ['2.2 m', '3.6 m', '7.3 m', '12 m', '14.5 m'],
      ans: R`About 7.3 m`,
      formulas: ['forces/projectiles'],
      sol: R`<p>Falling 1.8 m from no vertical speed: \(t=\sqrt{\frac{2(1.8)}{9.81}}\approx0.606\) s.</p>
<p>Horizontally: \(12(0.606)\approx7.3\) m. The ball's mass doesn't matter.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A ball is thrown at an angle and follows a curved path. Ignore air resistance. At the very top of the path,`,
      choices: [R`\(\vec v=0\) and \(\vec a=0\)`, R`\(\vec v\) is horizontal and \(\vec a=g\) down`, R`\(\vec v=0\) and \(\vec a=g\) down`, R`\(\vec v\) is horizontal and \(\vec a=0\)`, R`\(\vec v\) is horizontal and \(\vec a\) is horizontal`],
      ans: R`\(\vec v\) is horizontal and \(\vec a=g\) down`,
      formulas: ['forces/projectiles'],
      sol: R`<p>Only the vertical part of the velocity is zero at the top; it keeps its horizontal speed. Gravity never switches off, so the acceleration is \(g\) down the whole flight, top included.</p>` },
  ]},
  { id: 'newton', name: "Newton's laws and free-body diagrams", formulas: ['forces/second-law', 'forces/third-law', 'forces/weight-normal'], problems: [
    { src: PE1 + ', Q5', q: R`Three objects all move down the same height \(h\). One just falls, one slides down a frictionless ramp, and one swings down on the end of a string. Which one reaches the bottom first?`,
      choices: ['The one that just falls', 'The one that slides down the ramp', 'The one that swings on the string', 'They all take the same time', 'Not enough information'],
      ans: R`The one that just falls`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p>Gravity pulls all three down. The ramp's normal force and the string's tension each have an upward part, which cuts the downward acceleration below \(g\). The one in free fall has the full \(g\) the whole way down.</p>
<p>They all arrive with the same speed (same drop, no friction), but not at the same time.</p>` },
    { src: PE1 + ', Q6', q: R`Xena and Yara stand still on slippery ice. Xena's mass is half of Yara's (\(m_X=\frac12m_Y\)). Xena holds a light rope tied around Yara's waist. Ignore the rope's mass and friction with the ice. Xena gives the rope a tug. As a result,`,
      choices: ['Yara moves toward Xena; Xena doesn\'t move', 'Xena moves toward Yara; Yara doesn\'t move', R`They move toward each other; Yara twice as fast: \(v_Y=-2v_X\)`, R`They move toward each other at the same speed: \(v_Y=-v_X\)`, R`They move toward each other; Yara half as fast: \(v_Y=-\frac12v_X\)`],
      ans: R`They move toward each other; Yara half as fast: \(v_Y=-\frac12v_X\)`,
      formulas: ['forces/third-law', 'forces/second-law'],
      sol: R`<p>The light rope has the same tension all along, so it pulls Xena and Yara with the same size of force, toward each other. It doesn't matter who tugs.</p>
<p>Same force, twice the mass: Yara gets half the acceleration and ends up with half the speed.</p>` },
    { src: PE1 + ', Q7', q: R`You throw a cotton ball as high as you can and catch it as it comes down. It's light, so air resistance is <b>not</b> negligible. When is the net force on it smallest in size?`,
      choices: ['On the way up, after it leaves your hand', 'At the top, the instant it reaches its highest point', 'On the way down, just before you catch it', 'At the bottom, the instant you catch it'],
      ans: R`On the way down, just before you catch it`,
      formulas: ['forces/second-law'],
      sol: R`<p>Going up, gravity and air drag both point down: the net force is bigger than \(mg\). At the top it isn't moving, so there's no drag: net force \(mg\).</p>
<p>Coming down, drag points up and cancels part of gravity: less than \(mg\), and smallest when it's moving fastest, just before the catch. (The catch itself is a big upward force.)</p>` },
    { src: PE1 + ', Q8', q: R`Two masses hang from a light rope over a pulley: 10 kg on the left, 5 kg on the right. They're out of balance, so they start moving. What is the size of the tension the rope exerts on the 5 kg mass? Take \(g=10\text{ m/s}^2\).`,
      choices: ['50 N', '100 N', '150 N', 'Less than 50 N', 'More than 50 N, less than 100 N', 'More than 100 N, less than 150 N'],
      ans: R`More than 50 N, less than 100 N`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p>The 5 kg mass accelerates up, so the rope must pull it up harder than its 50 N weight. The 10 kg mass accelerates down, so the rope pulls it up with less than its 100 N weight. Same rope, same tension: between 50 and 100 N.</p>
<p>Exactly: \(a=\frac{100-50}{15}=\frac{10}3\) m/s², and \(T=5(10+\frac{10}3)\approx67\) N.</p>` },
    { src: E1D + ', Q5', q: R`You pull on a heavy box with a force \(F\) angled up above the horizontal, but it doesn't move. The forces on the box are your pull \(F\), friction \(f\) and the normal force \(N\) from the floor, and its weight \(mg\). Which must be true about their sizes?`,
      choices: [R`\(F=f\) and \(N=mg\)`, R`\(F=f\) and \(N>mg\)`, R`\(F=f\) and \(N\lt mg\)`, R`\(F>f\) and \(N=mg\)`, R`\(F>f\) and \(N>mg\)`, R`\(F>f\) and \(N\lt mg\)`, R`\(F\lt f\) and \(N=mg\)`, R`\(F\lt f\) and \(N>mg\)`, R`\(F\lt f\) and \(N\lt mg\)`],
      ans: R`\(F>f\) and \(N\lt mg\)`,
      formulas: ['forces/second-law', 'forces/weight-normal', 'forces/friction'],
      sol: R`<p>It doesn't move, so the net force is zero in each direction.</p>
<p>Horizontal: \(F\cos\theta=f\). That's only part of \(F\), so \(F>f\). Vertical: \(N+F\sin\theta=mg\). Your pull lifts a bit, so the floor pushes up less: \(N\lt mg\).</p>` },
    { src: E1D + ', Q6', q: R`A book sits at rest on a table. Which force is the Newton's third law partner of the normal force the book exerts on the table?`,
      choices: ['The normal force the table exerts on the book', 'The gravitational force the book exerts on the Earth', 'The gravitational force the Earth exerts on the book', 'The friction force the table exerts on the book', 'More than one of these'],
      ans: R`The normal force the table exerts on the book`,
      formulas: ['forces/third-law'],
      sol: R`<p>Third law pairs are the same interaction seen from both sides: book pushes table, so table pushes book. Same type of force, two objects swapped.</p>
<p>The book's weight is equal and opposite to the table's push here too, but that's because the book isn't accelerating (second law), and it's a different interaction (with the Earth).</p>` },
    { src: GE1, q: R`Sten (70 kg) sits on a 10 kg bench tied to a rope. The rope goes up over a pulley on the ceiling and comes back down to Sten's hands, and he holds himself steady. Ignore the rope's mass and pulley friction. How hard does Sten pull on the rope? Take \(g=10\text{ m/s}^2\).`,
      note: 'On the group exam this asked for two lines of reasoning; it is set as multiple choice here.',
      choices: ['800 N', '700 N', '400 N', '350 N', '1600 N'],
      ans: R`400 N`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p>Take Sten plus the bench as one object. Two rope ends pull it up: the one tied to the bench and the one in his hands. Each pulls with the tension \(T\), so \(2T=800\) N and \(T=400\) N.</p>
<p>The tempting answer, 800 N, treats force like something only one end can supply. One rope can pull at both ends.</p>` },
    { src: E2D + ', Q5', q: R`A spring scale lies on a table. A string is tied to each end; each string runs over a pulley at the table's edge and hangs down to a 0.3 kg mass. Everything is at rest, and the strings, scale and pulley friction are negligible. What does the scale read? Take \(g=10\text{ m/s}^2\).`,
      note: 'The choices were not in the exam doc, so these were written for this site.',
      choices: ['0 N', '1.5 N', '3 N', '6 N', '0.3 N'],
      ans: R`3 N`,
      formulas: ['forces/weight-normal', 'forces/second-law'],
      sol: R`<p>A scale reads the tension, the pull on each end. Hang the scale from a hook with one 0.3 kg mass below it: it reads 3 N, and the hook pulls up with 3 N.</p>
<p>Here the second mass does the hook's job. The scale feels exactly the same forces, so it reads 3 N, not 6 N.</p>` },
    { gen: true, like: 'Exam 1, set C, Q5', q: R`You stand on a bathroom scale in an elevator that is moving down and slowing to a stop. The scale reads`,
      choices: [R`More than your weight \(mg\)`, R`Exactly \(mg\)`, R`Less than \(mg\)`, 'Zero', 'Not enough information'],
      correct: 0, ans: R`More than your weight`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p>Moving down and slowing means the acceleration points up. So the net force is up: the scale pushes up harder than gravity pulls down, and \(N>mg\).</p>
<p>Direction of motion doesn't decide it; direction of acceleration does.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A 70 kg person stands on a scale in an elevator that is speeding up on its way up at 2 m/s². About what does the scale read? (\(g=9.81\))`,
      choices: ['827 N', '687 N', '547 N', '140 N', '70 N'],
      ans: R`About 827 N`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p>\(N-mg=ma\Rightarrow N=m(g+a)=70(9.81+2)\approx827\) N.</p>
<p>687 N is just the weight; 547 N is what you'd get with the acceleration pointing down.</p>` },
    { src: E1C + ', Q9', q: R`A 2000 kg truck rams into a 1000 kg car.
<ol type="a"><li>How does the force by the truck on the car compare to the force by the car on the truck?</li><li>How does the car's change in velocity compare to the truck's? If the truck slows by about 5 m/s, about how much does the car speed up?</li><li>Compare with everyday thinking, and reconcile any conflict.</li></ol>`,
      ans: R`(a) Equal size, opposite directions (b) Twice as big: about 10 m/s (c) Same force, but the car has half the mass, so twice the effect`,
      formulas: ['forces/third-law', 'forces/second-law'],
      sol: R`<p><b>(a)</b> Newton's third law: equal in size, opposite in direction.</p>
<p><b>(b)</b> Same force for the same time, half the mass: the car gets twice the acceleration, so twice the change in velocity (opposite direction). Truck slows by 5 m/s, car speeds up by 10 m/s.</p>
<p><b>(c)</b> People say the truck hits harder. The forces are equal, but the everyday idea survives as the second law: the same force does more to a smaller mass.</p>` },
    { src: E1B + ', Q10', q: R`A bear cub wanders into your campsite. You climb a tree and use a fishing line to haul your 10 kg backpack 4.5 m up, out of reach. You have at most 3 s. Your mass is 55 kg, and your branch can hold about 70 kg. The line breaks above 150 N, and you can pull with at most 200 N. Take \(g=10\text{ m/s}^2\).
<ol type="a"><li>What could go wrong?</li><li>Can you save your food? Start from rest.</li></ol>`,
      ans: R`(b) Yes: you need 110 N on the line, under 150 N, and the branch then holds 660 N, under its 700 N limit.`,
      formulas: ['forces/second-law', 'forces/kinematics', 'forces/third-law'],
      sol: R`<p><b>(a)</b> Pull too gently and it doesn't get up in time. Pull too hard and the line snaps, or the branch breaks, since pulling the line also pulls you down.</p>
<p><b>(b)</b> From rest, 4.5 m in 3 s: average speed 1.5 m/s, final speed 3 m/s, so \(a=1\) m/s². Backpack: \(T-mg=ma\Rightarrow T=10(10+1)=110\) N. That's under 150 N, and you can pull that hard.</p>
<p>You: the line pulls you down with 110 N (third law), plus your 550 N weight, so the branch holds 660 N, under its 700 N limit. Food saved.</p>` },
    { gen: true, like: 'Exam 1, set C, Q9', q: R`A 3 kg block and a 2 kg block sit side by side on a frictionless floor. You push the 3 kg block with 20 N, so it pushes the 2 kg block ahead of it. Find the acceleration and the force between the blocks.`,
      ans: R`\(a=4\) m/s²; the blocks push on each other with 8 N`,
      formulas: ['forces/second-law', 'forces/third-law'],
      sol: R`<p>Both blocks together: \(20=5a\Rightarrow a=4\) m/s².</p>
<p>The 2 kg block only feels the push from the 3 kg block: \(F=2(4)=8\) N. Check the 3 kg block: \(20-8=12=3(4)\). The force between them is less than your push, because part of your push accelerates the first block.</p>` },
  ]},
  { id: 'friction', name: 'Friction and inclines', formulas: ['forces/friction', 'forces/incline', 'forces/second-law'], problems: [
    { src: E1B + ', Q4', q: R`A truck drives to the right with a box in the back. The truck is slowing down, and the box doesn't slide relative to the truck. What can you say about the friction force on the box?`,
      choices: ['Static friction, to the right', 'Static friction, to the left', 'Kinetic friction, to the right', 'Kinetic friction, to the left', 'There is no friction on the box'],
      ans: R`Static friction, to the left`,
      formulas: ['forces/friction', 'forces/second-law'],
      sol: R`<p>The box doesn't slide on the truck bed, so it's static friction. The box is slowing down along with the truck, so its acceleration is to the left, and friction is the only horizontal force on it. It points left.</p>` },
    { src: E1C + ', Q6', q: R`A student pulls a block across a level floor at <em>constant speed</em> with a force \(F\) angled up above the horizontal. The other forces are friction \(f\), the normal force \(N\) and the weight \(mg\). Which must be true about their sizes?`,
      choices: [R`\(F=f\) and \(N>mg\)`, R`\(F=f\) and \(N=mg\)`, R`\(F>f\) and \(N=mg\)`, R`\(F>f\) and \(N\lt mg\)`, 'None of these must be true'],
      ans: R`\(F>f\) and \(N\lt mg\)`,
      formulas: ['forces/second-law', 'forces/friction', 'forces/weight-normal'],
      sol: R`<p>Constant speed means zero net force. Horizontal: \(F\cos\theta=f\), so \(F>f\). Vertical: \(N+F\sin\theta=mg\), so \(N\lt mg\).</p>` },
    { src: E1C + ', Q8', q: R`An 8 kg cart carries a 2 kg box, with \(\mu_s=0.3\) between them. They move together to the right at 3 m/s. You push only on the cart, to the left, to stop it as fast as you can without the box sliding. What is the shortest stopping time? Take \(g=10\text{ m/s}^2\).`,
      choices: ['There is no minimum', '1 s', '2 s', '3 s', '4 s'],
      ans: R`1 s`,
      formulas: ['forces/friction', 'forces/second-law', 'forces/kinematics'],
      sol: R`<p>Only friction from the cart can slow the box. At most it's \(\mu_smg=0.3(2)(10)=6\) N, giving the box at most \(\frac62=3\) m/s².</p>
<p>From 3 m/s at 3 m/s²: 1 s. The cart's mass doesn't matter for the time. (It would for your push: \(10(3)=30\) N.)</p>` },
    { src: GE1, q: R`A 2 kg block sits on an 8 kg cart that rolls with little friction. \(\mu_s=0.3\) between block and cart. You tie a string to the <em>block</em> and pull it horizontally. What is the largest pull that doesn't make the block slip? Give two lines of reasoning and reconcile them. Take \(g=10\text{ m/s}^2\).`,
      ans: R`7.5 N (not 6 N)`,
      formulas: ['forces/friction', 'forces/second-law'],
      sol: R`<p><b>A tempting answer:</b> the most friction can hold is \(\mu_smg=0.3(2)(10)=6\) N, so 6 N. That would be right if the cart were bolted down.</p>
<p><b>Better:</b> the cart is free. The only horizontal force on the cart is friction from the block, at most 6 N, so the cart's largest acceleration is \(\frac68=0.75\) m/s². Without slipping, the block has the same acceleration, so you're accelerating 10 kg at 0.75 m/s²: \(F=7.5\) N.</p>
<p><b>Reconcile:</b> at 6 N, both would accelerate at 0.6 m/s², needing only \(8(0.6)=4.8\) N of friction, less than the 6 N available. So you can pull harder. Check at 7.5 N: block feels \(7.5-6=1.5\) N, and \(\frac{1.5}2=0.75\) m/s². It works.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`A 5 kg box sits at rest on a ramp tilted 20°. \(\mu_s=0.6\). What is the friction force on the box? (\(g=9.81\))`,
      choices: ['16.8 N', '27.7 N', '29.4 N', '46.1 N', '0 N'],
      ans: R`About 16.8 N`,
      formulas: ['forces/incline', 'forces/friction'],
      sol: R`<p>It's at rest, so friction just balances the pull down the slope: \(f=mg\sin20^\circ=5(9.81)(0.342)\approx16.8\) N.</p>
<p>27.7 N is \(\mu_smg\cos\theta\), the most static friction <em>could</em> give. It only needs 16.8 N, so it stays put.</p>` },
    { gen: true, like: 'Exam 1, set C, Q6', q: R`You move a sled across level snow at constant speed, either pulling it with a rope at 30° above horizontal or pushing it with a handle at 30° below horizontal, with the same \(\mu_k\). Which way has the bigger friction force?`,
      choices: ['Pushing', 'Pulling', 'They are the same', 'It depends on the speed', 'Not enough information'],
      ans: R`Pushing`,
      formulas: ['forces/friction', 'forces/weight-normal'],
      sol: R`<p>Kinetic friction is \(\mu_kN\). Pushing down at an angle presses the sled into the snow: \(N=mg+F\sin30^\circ\). Pulling up at an angle lifts it: \(N=mg-F\sin30^\circ\). Bigger \(N\), bigger friction, so pulling is easier.</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`You push on a heavy couch, harder and harder, but it doesn't move yet. The static friction force on the couch`,
      choices: ['Grows to match your push', R`Stays at \(\mu_smg\) the whole time`, 'Is zero until the couch starts moving', 'Is bigger than your push', 'Shrinks as you push harder'],
      ans: R`Grows to match your push`,
      formulas: ['forces/friction'],
      sol: R`<p>The couch isn't accelerating, so friction equals your push at every moment. Static friction is only as big as it needs to be. Once your push passes \(\mu_sN\), it can't keep up, and the couch moves.</p>` },
    { gen: true, like: 'Practice exam 2, Q7', q: R`A block slides from rest down a 30° incline with \(\mu_k=0.2\). Find its acceleration and its speed after sliding 2 m.`,
      ans: R`\(a\approx3.21\) m/s²; \(v\approx3.58\) m/s`,
      formulas: ['forces/incline', 'forces/friction', 'forces/kinematics'],
      sol: R`<p>Along the slope: \(ma=mg\sin30^\circ-\mu_kmg\cos30^\circ\), so</p>
\[a=9.81(0.5-0.2\times0.866)\approx3.21\text{ m/s}^2.\]
<p>\(v=\sqrt{2a\,d}=\sqrt{2(3.21)(2)}\approx3.58\) m/s. The mass cancels.</p>` },
  ]},
  { id: 'circular', name: 'Circular motion', formulas: ['forces/centripetal', 'forces/second-law', 'forces/weight-normal'], problems: [
    { src: E1B + ', Q3', q: R`Which is true about the velocity and acceleration vectors of a particle moving in a circle at constant speed?`,
      choices: ['The velocity keeps changing but the acceleration is constant', 'The velocity and acceleration both have constant size', 'The velocity and acceleration are both constant', 'The velocity\'s size changes, but the acceleration\'s size is constant', 'The velocity\'s size is constant, and the acceleration is constant'],
      ans: R`The velocity and acceleration both have constant size`,
      formulas: ['forces/centripetal'],
      sol: R`<p>The speed is constant but the direction keeps turning, so the velocity changes. That takes an acceleration of size \(\frac{v^2}R\), always pointing at the center, so its direction keeps turning too. Both sizes stay constant; neither vector does.</p>` },
    { src: PE1 + ', Q3', q: R`A pendulum is released from 90° (string horizontal). At one instant it is past the bottom, moving up and to the right. Which way does its acceleration point?`,
      note: 'The original choices were arrows on a figure, so they are described in words here.',
      choices: ['Toward the pivot', 'Straight down', 'Along its velocity', 'Opposite its velocity', 'Between "toward the pivot" and "opposite its velocity"'],
      ans: R`Between "toward the pivot" and "opposite its velocity"`,
      formulas: ['forces/centripetal', 'rotkin/centripetal-acceleration'],
      sol: R`<p>Kinematics: it moves on a circle, so there's a part toward the pivot. It's rising, so it's slowing down: a part opposite the velocity. The total is in between.</p>
<p>Forces: tension pulls along the string toward the pivot, gravity pulls straight down. Their sum points the same in-between way.</p>` },
    { src: E1C + ', Q7', q: R`A pendulum swings back and forth. The string pulls with \(\vec T\) and the Earth with \(m\vec g\). Which is true?`,
      choices: [R`At all times, \(\vec T=-m\vec g\)`, R`Only at the bottom, \(\vec T=-m\vec g\)`, R`While it swings down, \(T\) gets smaller`, R`\(T\) has the same size all the way`, R`The net force \(\vec T+m\vec g\) always points at the pivot`, 'None of the above'],
      ans: R`None of the above`,
      formulas: ['forces/centripetal', 'forces/second-law'],
      sol: R`<p>\(\vec T\) points along the string and \(m\vec g\) points down, so they're only opposite at the bottom. Even there, the bob is moving in a circle and needs a net upward force, so \(T>mg\).</p>
<p>\(T\) grows on the way down (think of a rope swing). At the ends of the swing the bob is at rest for an instant, so the net force is tangential, not toward the pivot.</p>` },
    { src: E1B + ', Q8', q: R`Seen from above, a car drives counterclockwise around a circular track, slowing down, from the easternmost point (moving north) until it stops at the northernmost point. Which way does its average acceleration point over that time?`,
      choices: ['North', 'West', 'Northwest', 'Southwest', 'South'],
      ans: R`South`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Average acceleration points along \(\Delta\vec v=\vec v_f-\vec v_i\). It ends at rest, so \(\Delta\vec v=-\vec v_i\). It started moving north, so \(\Delta\vec v\) points south.</p>
<p>The path in between doesn't matter for the average.</p>` },
    { src: PE1 + ', Q10', q: R`You're in a car moving at about 10 m/s when it goes through a dip in the road shaped like an arc of a circle with radius 20 m.
<ol type="a"><li>Without calculating, do you feel lighter or heavier at the bottom of the dip? Why?</li><li>Find the force from the seat on you, as a percentage of your weight. Take \(g=10\text{ m/s}^2\).</li></ol>`,
      ans: R`(a) Heavier (b) 150% of your weight`,
      formulas: ['forces/centripetal', 'forces/weight-normal'],
      sol: R`<p><b>(a)</b> Just before the bottom your velocity points a little down, just after a little up. That change points up, so you're accelerating up, and the seat has to push up harder than usual. You feel heavier.</p>
<p><b>(b)</b> \(a=\frac{v^2}r=\frac{100}{20}=5\) m/s², half of \(g\), upward. \(N-mg=m(0.5g)\Rightarrow N=1.5mg\): 150% of your weight.</p>` },
    { src: E1B + ', Q9', q: R`A 30 kg child sits on a merry-go-round 2.0 m from the center, moving at a steady 3 m/s.
<ol type="a"><li>Draw the forces on the child.</li><li>What is the smallest coefficient of static friction that keeps the child from sliding off? Take \(g=10\text{ m/s}^2\).</li></ol>`,
      ans: R`(b) \(\mu_s=0.45\)`,
      formulas: ['forces/centripetal', 'forces/friction'],
      sol: R`<p><b>(a)</b> Weight down, normal force up (equal, no vertical motion), and static friction pointing toward the center. Friction is the only force that can supply the inward pull.</p>
<p><b>(b)</b> \(a=\frac{v^2}R=\frac{9}{2}=4.5\) m/s², so friction must be \(30(4.5)=135\) N. With \(N=300\) N: \(\mu_s(300)\ge135\Rightarrow\mu_s\ge0.45\).</p>` },
    { src: E1C + ', Q10', q: R`People on a Ferris wheel of radius \(R\) move in a vertical circle at constant speed.
<ol type="a"><li>What is the smallest speed that would make riders feel weightless for a moment at the top?</li><li>At the side, could a rider with closed eyes tell whether they're going up or down?</li></ol>`,
      ans: R`(a) \(v=\sqrt{gR}\) (b) Not at that instant: the seat pushes up with \(mg\) either way`,
      formulas: ['forces/centripetal'],
      sol: R`<p><b>(a)</b> Weightless means the seat doesn't push at all, so gravity alone supplies the centripetal force: \(mg=\frac{mv^2}R\Rightarrow v=\sqrt{gR}\).</p>
<p><b>(b)</b> At the side the acceleration is horizontal (toward the center), so vertically the seat must just balance gravity: it pushes up with \(mg\), going up or going down. (They might remember whether they just felt light, near the top, or heavy, near the bottom.)</p>` },
    { src: E1D + ', Q10', q: R`Two small blocks, each 0.1 kg, are joined by a light string through a small hole in a frictionless table. One hangs below the table; the other moves on the table in a circle of radius 0.1 m at speed \(v\). Take \(g=10\text{ m/s}^2\).
<ol type="a"><li>Find \(v\) so that the hanging block stays still.</li><li>If you pull the hanging block down until the circle's radius is halved, the speed doubles. What tension keeps the table block moving at that speed?</li><li>How much more mass would you hang to keep it there?</li></ol>`,
      ans: R`(a) 1 m/s (b) 8 N (c) 0.7 kg more`,
      formulas: ['forces/centripetal', 'forces/weight-normal'],
      sol: R`<p><b>(a)</b> The hanging block is still, so \(T=mg=1\) N. That tension is the table block's centripetal force: \(mg=\frac{mv^2}r\Rightarrow v=\sqrt{gr}=1\) m/s.</p>
<p><b>(b)</b> \(T=\frac{m(2v)^2}{r/2}=8\frac{mv^2}r=8mg=8\) N.</p>
<p><b>(c)</b> To hang still with 8 N of tension, the hanging mass must be 0.8 kg, so add 0.7 kg.</p>` },
    { gen: true, like: 'Exam 1, set C, Q10', q: R`A car drives over the top of a hill shaped like a circle of radius 40 m. About what is the fastest it can go over the top without its tires leaving the road? (\(g=9.81\))`,
      choices: ['14.0 m/s', '19.8 m/s', '39.2 m/s', '62.6 m/s', 'There is no limit'],
      ans: R`About 19.8 m/s`,
      formulas: ['forces/centripetal', 'forces/weight-normal'],
      sol: R`<p>At the top, \(mg-N=\frac{mv^2}r\). The tires leave the road when \(N\) reaches 0: \(v=\sqrt{gr}=\sqrt{9.81(40)}\approx19.8\) m/s.</p>` },
    { gen: true, like: 'Exam 1, set B, Q9', q: R`A 1200 kg car rounds a flat curve of radius 50 m at 15 m/s. How much friction force does the road need to supply?`,
      choices: ['0 N', '360 N', '2700 N', '5400 N', '11,772 N'],
      correct: 3, ans: R`5400 N (so \(\mu_s\) must be at least about 0.46)`,
      formulas: ['forces/centripetal', 'forces/friction'],
      sol: R`<p>On a flat road, friction is the only sideways force, so it supplies all of \(\frac{mv^2}r=\frac{1200(225)}{50}=5400\) N, toward the center.</p>
<p>The road can give at most \(\mu_s(1200)(9.81)\), so \(\mu_s\ge\frac{5400}{11772}\approx0.46\).</p>` },
    { gen: true, like: 'the exam multiple choice', q: R`Seen from above, you whirl a ball on a string in a horizontal circle. When the ball is at the north point of the circle, moving east, the string breaks. Ignoring gravity's pull downward, the ball then moves`,
      choices: ['East, in a straight line', 'North, straight away from the center', 'Northeast', 'Along the circle for a while, then straight', 'South, toward the center'],
      ans: R`East, in a straight line`,
      formulas: ['forces/centripetal', 'forces/second-law'],
      sol: R`<p>With the string gone, nothing pulls it sideways, so it keeps the velocity it had: east, in a straight line, tangent to the circle. There's no outward force flinging it north.</p>` },
  ]},
]},

]};
})();

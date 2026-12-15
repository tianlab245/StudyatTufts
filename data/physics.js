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
  notOnExam: R`Precession is not on this exam. Problems from the exams show the original picture. The teacher's solutions use \(g=10\text{ m/s}^2\); the new practice problems use \(g=9.81\).`,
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
    { src: PS9 + ', Q2', fig: [{"src":"img/physics/ps9-q2.png","alt":"A stone sliding toward a bar, hitting it on the end or at the center"}], q: R`Here’s another collision. A stone slides across the ice and collides with a stick. Compare two ways the stone could hit the stick. One way, the stone hits the end of the stick; the other way, the stone hits the center of the stick. Suppose the stone has the same velocity in each case.
<ol type="A"><li>Just qualitatively, thinking of the physics we’ve studied so far, in which case is the <em>velocity</em> of the center of mass of the stick+stone system greater? Does it match your intuition?</li><li>Just intuitively, or maybe try the experiment with a coin and a pencil: In which case is the <em>angular velocity</em> of the stick greater? That is, in which case does the stick spin faster around its center?</li><li>And again, intuitively: In which case would you expect the stone would be more likely to leave a dent in the stick from the impact?</li></ol>`,
      ans: R`(A) The same (B) the end hit (C) the center hit`,
      sol: R`<p><b>(A)</b> No outside horizontal forces act on stick + stone, so total momentum is the same either way, and so is \(v_{cm}=\frac{p}{m_{total}}\). (If you only look at the stick after a bounce, the center hit usually sends it off faster.)</p>
<p><b>(B)</b> A hit at the center pushes along a line through the center of mass, so it makes no torque about it and the stick doesn't spin. A hit at the end has a lever arm, so it spins.</p>
<p><b>(C)</b> In the center hit none of the energy goes into spinning, so more of it is left to go into deforming the stick: more of a dent. This idea comes back in practice exam 3, Q11.</p>` },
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
    { src: PS9 + ', Q3', fig: [{"src":"img/physics/ps9-q3.jpg","alt":"Photo of pebbles stuck in a tire tread"}], q: R`Say you’re helping your friend park their car. They’re driving 5 mph and you, out of the car, see a pebble stuck in the treads of the 26-inch diameter tire.
<ol type="A"><li>From the side of the road, what’s the path you’d see the pebble take while the tire rolls without sliding? Draw it and describe what’s happening.</li><li>How many rotations-per-minute do the tires undergo?</li></ol>
<ul><li>Optional math-spicy question: After one revolution, the CM of the tire moves about 80 inches... How much does the pebble move in that same revolution?</li></ul>`,
      ans: R`(A) A cycloid: a string of arches (B) \(\omega\approx400\) rad/min, about 60 rpm, about 1 rotation per second (65 rpm without rounding) (Optional) \(8R\), about 100 inches`,
      sol: R`<p><b>(A)</b> The pebble touches the road and is momentarily at rest, rises in an arch to the top of the tire (where it moves at twice the car's speed), and comes back down to touch the road again. The path is a row of arches called a cycloid. Try the rolling wheel model on Key Concepts.</p>
<p><b>(B)</b> The car's speed is the speed of the wheel's center. 5 mph = \(5\times5280\times12\) inches per 60 minutes \(=5280\) in/min. Rolling without slipping: \(v=\omega R\) with \(R=13\) in:</p>
\[\omega=\frac{5280}{13}\approx406\approx400\text{ rad/min},\qquad\frac{400}{2\pi}\approx60\text{ rpm}.\]
<p>That's about 1 rotation per second, which seems about right. (Without rounding: \(\frac{406}{2\pi}\approx65\) rpm.)</p>
<p><b>(Optional)</b> One arch of a cycloid has length \(8R\), about 100 inches here (\(8\times13=104\)), more than the 80 or so inches the center moves (\(2\pi R\approx82\)). That's an arc length integral from Calc 2.</p>` },
    { gen: true, like: 'Problem set 9, Q3', q: R`A bike wheel of radius 0.35 m rolls without slipping at 6 m/s. Find its angular speed, the speed of the top of the tire, the speed of the point touching the ground, and the rpm.`,
      ans: R`\(\omega\approx17.1\) rad/s; top 12 m/s; bottom 0; about 164 rpm`,
      sol: R`<p>\(\omega=\frac vR=\frac{6}{0.35}\approx17.14\) rad/s.</p>
<p>Each point's velocity is \(v_{cm}\) plus its velocity around the center (\(\omega R=6\) m/s). At the top they add: 12 m/s. At the bottom they cancel: 0, which is what "no slipping" means.</p>
<p>rpm: \(\frac{17.14}{2\pi}\times60\approx164\).</p>` },
    { src: PE1 + ', Q11', fig: [{"src":"img/physics/pe1-q11.png","alt":"A car on the road with a close-up of the tire and a pebble"}], q: R`Picture a car driving at 60 miles per hour, along a straight stretch of road, with a pebble stuck in the treads of one of the tires. There's a moment each time the tire goes around when the pebble is touching the pavement. From the perspective of someone standing on the sidewalk, how fast is the pebble moving at the moment when it is touching the pavement, and in what direction?
<ol type="A"><li>Give sensible reasoning for an answer.</li><li>Give sensible reasoning for another answer.</li><li>If you can, explain how you reconcile the disagreement. If you can’t, explain what has you confused.</li></ol>`,
      ans: R`It is at rest for that instant (0 mph). At the top of the tire it moves at 120 mph forward.`,
      formulas: ['rotkin/rolling-without-slipping'],
      sol: R`<p><b>(A)</b> The pebble goes around the tire, and at the bottom the tread is heading backward, so it's moving backward. Mud spinning off a stuck tire flies backward too.</p>
<p><b>(B)</b> The tire grips the road. That's what traction means: the tread at the bottom doesn't slide along the pavement. So for that instant the pebble isn't moving relative to the road. Roll a roll of tape along a table and watch the paper being laid down: it doesn't move.</p>
<p><b>(C)</b> (B) is right. (A) is the motion relative to the car, and the car itself moves forward at 60 mph. Backward 60 mph relative to the car plus forward 60 mph with the car gives 0. At the top, it's forward 60 mph relative to the car plus 60 mph with the car: 120 mph. The average over a turn is still 60 mph, the car's speed.</p>` },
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
    { src: PS9 + ', Q6', fig: [{"src":"img/physics/ps9-q6a.png","alt":"Bar of length L with two masses M/2"},{"src":"img/physics/ps9-q6b.png","alt":"Bar of length L with four masses M/4"},{"src":"img/physics/ps9-q6c.png","alt":"Bar of length L with eight masses M/8"}], q: R`Think of that bar from lecture with the adjustable weights. Say it has length \(L\) and negligible mass. You place the two weights, each of mass \(M/2\), one in the middle and one in the end, as shown.
<ol type="A"><li>Calculate the moment of inertia about an axis going through its left end.</li><li>Let’s redistribute the mass such that there is \(M/4\) in the equidistant points as shown. What’s the moment of inertia about the left end?</li><li>Now let’s redistribute it such that there is \(M/8\) in the equidistant points as shown. What’s the moment of inertia about the left end now?</li><li>What can you conclude about the moment of inertia about the left end if you continue the progression in the limit of the total mass \(M\) distributed continuously along the bar?</li></ol>`,
      ans: R`(A) \(\frac58ML^2\) (B) \(\frac{15}{32}ML^2\) (C) \(\frac{51}{128}ML^2\) (D) approaches \(\frac13ML^2\)`,
      sol: R`<p>\(I=\sum m_ir_i^2\) about the left end.</p>
<p><b>(A)</b> \(\frac M2\left(\frac L2\right)^2+\frac M2L^2=\frac M2\cdot\frac54L^2=\frac58ML^2\).</p>
<p><b>(B)</b> \(\frac M4\cdot\frac{L^2}{16}(1+4+9+16)=\frac{30}{64}ML^2=\frac{15}{32}ML^2\approx0.469ML^2\).</p>
<p><b>(C)</b> \(\frac M8\cdot\frac{L^2}{64}(1+4+\dots+64)=\frac{204}{512}ML^2=\frac{51}{128}ML^2\approx0.398ML^2\).</p>
<p><b>(D)</b> The sums are Riemann sums for \(\int_0^L\frac ML x^2\,dx=\frac13ML^2\), the moment of inertia of a uniform rod about its end.</p>` },
    { src: PE3 + ', Q7', fig: [{"src":"img/physics/pe3-q7.png","alt":"A disk with beads placed on it"}], q: R`A disk of radius 20 cm has little beads in it, each of mass 10 grams. There is a set of four beads all a radius of 10 cm, and a set of four beads at radius 20 cm. The disk spins two times around per second.<br>Compare the outer set of beads to the inner set, with respect to their
<ol type="I"><li>Total kinetic energy \(\sum\tfrac12mv^2\)</li><li>Total momentum \(\sum m\vec v\)</li><li>Total angular momentum \(\sum mvr\)</li><li>Angular velocity ω</li><li>Linear speed \(v\)</li></ol>
Which of those quantities are greater in magnitude for the outer set of beads than for the inner set?`,
      choices: [R`All of them.`, R`I, II, III, V.`, R`I, II, V.`, R`I, III, V.`, R`III and IV.`, R`I and V.`, R`Only IV.`, R`Only V.`, R`None of them.`],
      correct: 3, ans: R`I, III, V.`,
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
    { src: PS9 + ', Q4', q: R`This one’s about the kinetic energy of a simple wheel — a hoop, or a hollow cylinder — rolling on a level surface. The overall question is this: What is the kinetic energy of a simple wheel as it rolls? The simplicity here is that <em>all</em> of the mass of the wheel is at the same distance \(R\) from the center.<br>Parts A and B are relative to the center of mass:
<ol type="A"><li>First, forget rolling. Just have the wheel rotating on its axis. It’s a simple wheel of radius \(R\) and total mass \(M\). Suppose it rotates with frequency \(f\) (once every time \(T\)). Find the speed \(V\) (uppercase \(V\)) of each of the points of the wheel knowing that they are all at the same distance \(R\) from the center.</li><li>To find the kinetic energy of the whole wheel rotating, think about the wheel as several little masses together each with some kinetic energy due to that speed you calculated in Part A. Sum them all! That is, what’s the kinetic energy of the wheel relative to its CM?</li></ol>
Now think about the wheel rolling without slipping on the floor relative to you. That means it is both rotating on its axis and moving along the surface.
<ol type="A" start="3"><li>If the wheel rotates once every time \(T\) as before, what is the speed of the center of mass \(v\) (lower case \(v\)) along the surface?</li><li>What would be the kinetic energy of an object of mass \(M\) moving with that speed calculated in Part C?</li></ol>
Now put it all together. The total kinetic energy of the wheel is the sum of the kinetic energy due to the motion of the center of mass calculated in Part D, plus the kinetic energy due to motion around the center of mass, which you found in Part B. So:
<ol type="A" start="5"><li>Write an expression for the total kinetic energy of the rolling wheel in terms of \(M\) and \(V\).</li><li>And last thing, as always, take a look at your expression. Does it make sense? Does it raise any questions or surprises for you?</li></ol>`,
      ans: R`(A) \(V=\frac{2\pi R}{T}=2\pi Rf\) (B) \(K_1=\frac12MV^2\) (C) \(v=\frac{2\pi R}T=V\) (D) \(K_2=\frac12Mv^2=\frac12MV^2\) (E) \(K=MV^2\) (F) Twice the kinetic energy of a block sliding at the same speed`,
      sol: R`<p><b>(A)</b> In one turn every bit of the rim goes around \(2\pi R\) in time \(T\): \(V=\frac{2\pi R}T=2\pi Rf\). Or, with \(\omega=2\pi f\), \(V=R\omega\).</p>
<p><b>(B)</b> Every little piece \(dm\) moves at the same \(V\), so \(K_1=\int\frac12V^2\,dm=\frac12V^2\int dm=\frac12MV^2\).</p>
<p><b>(C)</b> Rolling without slipping, the wheel moves one circumference per turn: \(v=\frac{2\pi R}T=V\), or \(v=R\omega\). The rim's speed around the axle equals the axle's speed along the ground, which is why the bottom point isn't moving.</p>
<p><b>(D)</b> \(K_2=\frac12Mv^2=\frac12MV^2\).</p>
<p><b>(E)</b> \(K=K_1+K_2=\frac12MV^2+\frac12MV^2=MV^2\).</p>
<p><b>(F)</b> A hoop rolling at speed \(V\) has twice the kinetic energy of a mass sliding at that speed, because it's both translating and rotating. It may be surprising that \(R\) doesn't appear. Written as \(\frac12M(R\omega)^2\cdot2\), a bigger wheel turning at the same rate has more energy; at the same linear speed, a bigger wheel just turns more slowly. This is also why a hoop loses the race down a ramp against a sliding block.</p>` },
    { src: PS10 + ', Q3', fig: [{"src":"img/physics/ps10-q3.png","alt":"A round object at the top of a curved ramp"}], q: R`This one’s about Lab 3, when you rolled different round objects down ramps. It’s time to make sense of your data again.
<ol type="A"><li>First, theoretically: You have a round object of mass \(M\) and radius \(R\). Its moment of inertia about its center of mass is \(I=CMR^2\), where \(C\) is a fraction between 0 and 1. If the object is released from a height \(h\) and rolls down without slipping, what would be its speed \(v\) at the end of the ramp? Here are some values of \(C\), which one can find by integrating \(I=\int dm\,r^2\):
<ul><li>Hoop or hollow cylinder, \(C=1\)</li><li>Solid disk or cylinder, \(C=\tfrac12\)</li><li>Solid sphere, \(C=\tfrac25\)</li><li>Hollow sphere, \(C=\tfrac23\)</li></ul></li><li>Now go back to your data from Lab 3. How well do the theoretical calculations in part A match the data you found in lab? (If you don't have data and need it, or if you have good data to share, post something on Piazza!)</li></ol>`,
      ans: R`(A) \(v=\sqrt{\dfrac{2gh}{1+C}}\); fastest to slowest: solid sphere, solid cylinder, hollow sphere, hoop (B) Depends on your data: rolling objects should come out slower than the no-friction guess \(\sqrt{2gh}\), and more so the bigger \(C\) is`,
      sol: R`<p><b>(A)</b> No slipping means no energy lost, and \(\omega=\frac vR\):</p>
\[Mgh=\tfrac12Mv^2+\tfrac12CMR^2\left(\tfrac vR\right)^2=\tfrac12Mv^2(1+C)\ \Rightarrow\ v=\sqrt{\frac{2gh}{1+C}}.\]
<p>Mass and radius cancel: only how the mass is spread out (\(C\)) matters. Smaller \(C\) means less energy tied up in spinning, so faster. Race them in the rolling race model.</p>
<p><b>(B)</b> This one depends on your own lab data. A reasonable first guess for a ball rolling down a ramp would be \(v=\sqrt{2gh}\), which is right only if nothing rolls (no friction). An object that <em>rolls</em> needs friction, and part of its energy goes into spinning, so it comes out slower, by the factor \(\frac1{\sqrt{1+C}}\). Compare your measured speeds to this, object by object.</p>` },
    { src: PE3 + ', Q6', q: R`A hollow cylinder and a block of ice, both of the same mass, start moving up an incline at an initial speeds \(v_0\). The cylinder rolls without slipping; the block slides without friction. Which of the following statements would be true?`,
      choices: [R`The block will go farther up the ramp before it stops.`, R`The cylinder will go farther up the ramp before it stops.`, R`The block and cylinder will reach the same maximum height, but the block will get there first.`, R`The block and cylinder will reach the same maximum height, but the cylinder will get there first.`, R`The block and cylinder will reach the same maximum height in the same amount of time.`],
      correct: 1, ans: R`The cylinder will go farther up the ramp before it stops.`,
      sol: R`<p>At the same speed the cylinder has more kinetic energy: \(\frac12Mv_0^2\) from moving plus \(\frac12Mv_0^2\) from spinning (hollow, \(C=1\)). Rolling without slipping loses none, so it climbs until all of it is potential energy: twice as high as the block.</p>
<p>Force view: the cylinder's spin has to slow down, so friction must point up the ramp, which helps it along.</p>` },
    { src: PE3 + ', Q8', fig: [{"src":"img/physics/pe3-q8.png","alt":"Two disks hanging from strings, height h"}], q: R`Two identical disks are released simultaneously from the same height \(h\). One falls freely. The other has a string wrapped around it, attached to the ceiling, and it falls by unwinding, as shown.<br>The following two statements are made:
<ol type="I"><li>Both disks reach the ground simultaneously.</li><li>Both disks reach the ground with the same total kinetic energy.</li></ol>
What can we say about these statements?`,
      choices: [R`Both are true.`, R`Both are false.`, R`I is true and II is false.`, R`I is false and II is true.`, R`There’s not enough information to tell.`],
      correct: 3, ans: R`I is false and II is true.`,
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
    { src: PE2 + ', Q2', fig: [{"src":"img/physics/pe2-q2.png","alt":"A rock hanging from the end of a stick balanced on a support"}], q: R`A 2-kg rock hangs from the end of a stick. The rock and stick together balance at the point shown, \(\tfrac14\) of the length of the stick from the end with the rock. What’s the mass of the stick?`,
      choices: [R`4 kg`, R`2 kg`, R`1 kg`, R`0.5 kg`, R`0.25 kg`],
      correct: 1, ans: R`2 kg`,
      sol: R`<p>Torques about the balance point. The rock is \(\frac L4\) on one side. The stick's weight acts at its middle, \(\frac L2-\frac L4=\frac L4\) on the other side. Equal lever arms, so equal weights: 2 kg.</p>` },
    { src: PE3 + ', Q2', fig: [{"src":"img/physics/pe3-q2.png","alt":"A stick leaned against a wall in two ways, cases 1 and 2"}], q: R`Lean a stick against the wall in two ways, with the bottom of the stick farther from the wall (case 1) or closer to the wall (case 2). In which case is the friction force greater, by the floor on the stick?`,
      choices: [R`In case 1.`, R`In case 2.`, R`Neither, they would be equal.`, R`There is not enough information to know.`],
      correct: 0, ans: R`In case 1.`,
      sol: R`<p>Think of leaning your own body against a wall: the farther your feet are, the more they want to slide.</p>
<p>Torques about the bottom: the weight acts at the middle, and its lever arm grows the more the stick leans. The wall's push has to balance that torque, so the wall pushes harder. Horizontal forces must cancel, so floor friction has to be bigger too.</p>` },
    { src: PE3 + ', Q9', fig: [{"src":"img/physics/pe3-q9.png","alt":"A person pushing a box up an incline at angle theta"}], q: R`You hold a box of mass \(M\) on an incline, as shown. You notice that if you push a bit too hard, it starts to slide up; and if you don’t push quite hard enough, it starts to slide down.<br>What’s the range of forces you can apply such that the box stays in place?<br>Call the coefficient of friction between the box and the ramp \(\mu\).<br>(As always, feel free to come up with numbers that make sense to you if that helps you think through it.)`,
      ans: R`\((\sin\theta-\mu\cos\theta)Mg\le F\le(\sin\theta+\mu\cos\theta)Mg\), where \(\theta\) is the angle of the incline and you push along the incline`,
      sol: R`<p>Call the incline's angle \(\theta\), with your push along the incline as shown. Normal force: \(N=Mg\cos\theta\), so max static friction is \(\mu Mg\cos\theta\).</p>
<p><b>Largest push:</b> about to slide up, so friction points down the slope: \(F_{max}-\mu Mg\cos\theta-Mg\sin\theta=0\).</p>
<p><b>Smallest push:</b> about to slide down, so friction points up the slope: \(F_{min}+\mu Mg\cos\theta-Mg\sin\theta=0\).</p>
<p>Any force in between works. Sanity check with 20 kg, 30°, \(\mu=0.3\): about 50 N to 150 N.</p>` },
    { src: PS11 + ', Q2', fig: [{"src":"img/physics/ps11-q2.png","alt":"Side view of the ladder hooked over a bar, at 20 degrees from vertical"}], q: R`Here’s a side view of a bookstore ladder. Unlike other ladders you might have seen, this one hooks over a bar at the top. Suppose it leans at an angle of 20° with its legs resting on the floor. (The worksheet links a photo of a real example here.)<br>Suppose the ladder is 3 meters long, and it has a mass of 10 kg. The bottom of the ladder is designed to slide easily on the floor, to make it easy to reposition the ladder, so let’s suppose that the friction with the floor is small enough to ignore.<br>If someone of mass 70 kg is standing on the middle rung (so 1.5 meters from the bottom of the ladder), estimate the size of the force between the hook and the bar.`,
      ans: R`About 400 N (straight up)`,
      sol: R`<p>The floor is frictionless, so it can only push straight up. Nothing else pushes sideways, so the hook's force must be vertical too.</p>
<p>Torques about the bottom of the ladder: both weights act at the middle, the hook at the top, twice as far along the ladder. Every force is vertical, so every lever arm has the same \(\sin\) factor, and it cancels:</p>
\[F_{hook}\cdot3=(10+70)g\cdot1.5\ \Rightarrow\ F_{hook}=40g\approx400\text{ N}.\]
<p>The floor takes the other 400 N. The angle doesn't matter.</p>` },
    { src: PS11 + ', Q4', fig: [{"src":"img/physics/ps11-q4a.png","alt":"A brick standing on its end at the edge of a table"},{"src":"img/physics/ps11-q4b.png","alt":"The brick"}], solBy: 'mine', q: R`You have a heavy brick of dimensions 20 cm × 10 cm × 5 cm, and mass 10 kg on the edge of a table. There’s a safety worry from the chance of the brick toppling off onto someone’s foot!<br>Here’s the physics question: What would it take for that to happen?
<ol type="A"><li>First, find the smallest magnitude of force it would take to make the brick <em>start</em> rotating if it’s standing up on its end like shown.</li><li>Now, find the minimum energy it would take in joules for the brick to tip over. (We can think that the brick toppling would mean that, in rotating up onto a corner, its center of mass is no longer over the table.)</li><li>Same questions but this time put the brick on its long thin side like this:</li></ol>`,
      ans: R`(A) \(\frac{mg}8\approx13\) N (12.5 N), pushing horizontally at the top (B) about 0.3 J (C) \(\frac{mg}4\approx25\) N and about 0.59 J (with \(g=10\))`,
      sol: R`<p><b>(A)</b> It tips most easily over the edge of its narrowest side (5 cm). Push sideways at the top, 20 cm up. Torques about the tipping edge: the weight acts 2.5 cm from the edge.</p>
\[F(0.20)=mg(0.025)\ \Rightarrow\ F=\frac{mg}{8}\approx12.5\text{ N}.\]
<p>(Pushing at an angle, perpendicular to the line from the tipping edge to the top corner, gives a longer lever arm and an even smaller force, about 12 N.)</p>
<p><b>(B)</b> It tips once the center of mass is right above the edge. The center is 10 cm up and 2.5 cm in, so it rises to \(\sqrt{0.1^2+0.025^2}=0.1031\) m:</p>
\[E=mg\,\Delta h=100(0.0031)\approx0.31\text{ J}.\]
<p><b>(C)</b> This part assumes the picture shows the brick lying on its 20 cm × 5 cm face, so it is 10 cm tall and tips over a 5 cm wide base. \(F(0.10)=mg(0.025)\Rightarrow F=\frac{mg}4=25\) N. The center goes from 5 cm up to \(\sqrt{0.05^2+0.025^2}=0.0559\) m: \(E=100(0.0059)\approx0.59\) J.</p>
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
    { src: PS10 + ', Q2', fig: [{"src":"img/physics/ps10-q2.png","alt":"A block hanging from a cord wrapped around a disk at the edge of a table"}], q: R`A block of mass \(m=0.5\) kg hangs from a cord that’s wrapped around a disk of mass \(M=2\) kg and radius \(R=10\) cm, as shown. As the block descends, the cord unwinds from the disk, which spins on a fixed axle at its center with negligible friction. The moment of inertia of the disk is \(I=\tfrac12MR^2=\tfrac12(2\text{ kg})(0.10\text{ m})^2=0.010\text{ kg}\cdot\text{m}^2\).
<ol type="A"><li>First, think in terms of energy: As the block descends a distance \(h\) from rest, the gravitational potential energy it loses, \(mgh\), becomes kinetic energy: \(\tfrac12mv^2\) for the block, and \(\tfrac12I\omega^2\) for the disk. What fraction of that kinetic energy goes into the block?</li><li>Now think in terms of forces and torques: The cord exerts a force of tension \(T\) down on the disk and up on the block. Find that tension, and use it to find the acceleration of the block. Is your answer consistent with what you found in part A?</li></ol>`,
      ans: R`(A) \(\frac13\) (B) \(a=\frac g3\approx3.3\) m/s², \(T\approx3.3\) N (with \(g=10\))`,
      sol: R`<p><b>(A)</b> The cord doesn't slip, so \(v=\omega R\). Block: \(\frac12mv^2=\frac12(0.5)v^2=0.25v^2\). Disk: \(\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2}=\frac14Mv^2=0.5v^2\). The block gets \(\frac{0.25}{0.75}=\frac13\).</p>
<p><b>(B)</b> Block: \(mg-T=ma\). Disk: \(TR=I\alpha=\frac12MR^2\cdot\frac aR\Rightarrow T=\frac12Ma\). Add them:</p>
\[mg=\left(m+\tfrac M2\right)a\ \Rightarrow\ a=\frac{0.5g}{1.5}=\frac g3\approx3.33\text{ m/s}^2,\quad T=\tfrac12(2)a\approx3.3\text{ N}.\]
<p>Agrees with (A): energy gives \(mgh=0.75v^2\), so \(v^2=\frac{2g}{3}h\), which is \(v^2=2ah\) with \(a=\frac g3\).</p>` },
    { src: GE3 + ', Q1', fig: [{"src":"img/physics/ge3-q1.png","alt":"Two cylinders pulled by strings, perspective and top views"}], q: R`Two identical cylinders, each of mass \(M\) and radius \(R\), are on a level, frictionless surface. There’s a string tied to the center of one of them, and another string wound many times around the other. Each string is pulled with the same constant force \(F\).<br>If they both start from rest, which one gets to the finish line first?
<ol type="A"><li>Consider and explain one sensible line of reasoning.</li><li>Consider and explain a different sensible line of reasoning.</li><li>If you can, reconcile conflicting arguments. If you can’t, explain what has you unsure or confused.</li></ol>`,
      ans: R`A tie: both have \(a_{cm}=\frac FM\). The wound one also spins, because your hand pulls 3 times as much string and does 3 times the work.`,
      sol: R`<p><b>A. Energy reasoning:</b> the wound cylinder splits its energy between moving and spinning, so it seems it should move slower, like a rolling object losing to a sliding block on a ramp.</p>
<p><b>B. Force reasoning:</b> \(F_{net}=Ma_{cm}\). Same mass, same net force, so same acceleration. Force isn't "used up" by making a torque.</p>
<p><b>C. Reconciling:</b> Newton's law is right. The energy argument assumed equal work, but the string unwinds, so your hand moves farther. With \(I=\frac12MR^2\): \(\alpha=\frac{FR}{I}=\frac{2F}{MR}\). The hand moves \(x_{cm}+R\theta\), so \(a_{hand}=\frac FM+\frac{2F}M=3a_{cm}\). For every \(d\) the cylinder moves, you pull \(3d\) of string: \(W=3Fd\), three times the kinetic energy of the other cylinder.</p>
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
    { src: PS11 + ', Q3', fig: [{"src":"img/physics/ps11-q3.png","alt":"A spool with a cord being pulled, perspective and side views"}], q: R`We started the course with this question! And here we are at the end. If you have a spool of thread handy, you could try it. The inner radius, where the thread is wrapped, needs to be smaller than the outer radius that rolls. A yo-yo is perfect, if you have one. Assume the spool never slides on the surface.
<ol type="A"><li>The spool starts out sitting still on the table, and you pull the cord to the right. In which direction does the spool accelerate and why?</li><li>Suppose the moment of inertia of the spool is \(I=\tfrac13MR^2\), where \(R\) is the radius of the outer discs. Let’s say the inner radius, where the cord is wrapped, is \(R/2\). And assume you pull while keeping the tension constant, so the force by the cord on the spool is \(T\). Find the acceleration \(a\) of the center of mass of the spool in terms of \(T\), \(M\), and \(R\).</li></ol>
Here’s some help, if you’d like guidance:
<ul><li>There’s a <em>net torque</em> on the wheel, by the pull of the cord and by the friction force to the left by the table, that causes an angular acceleration \(\alpha\).</li><li>There’s a <em>net force</em> on the wheel, by the cord and friction, that causes a linear acceleration \(a\).</li><li>That the wheel is rolling means the angular acceleration \(\alpha\) and the linear acceleration \(a\) are related... How and why?</li></ul>`,
      ans: R`(A) To the right (B) \(a=\dfrac{3T}{8M}\)`,
      sol: R`<p><b>(A)</b> Think of the point touching the table as the pivot: friction makes no torque about it, and the cord, pulling right below the center but above that point, turns the spool clockwise about it, so it rolls to the right. (If it rolled left one turn, only \(\pi R\) of cord would come off while the spool moved \(2\pi R\), so your hand would have to move left while you pull right.)</p>
<p><b>(B)</b> Forces: \(T-f=Ma\), with friction \(f\) to the left. Torques about the center (clockwise positive): the cord pulls at \(\frac R2\) below the center, which turns it counterclockwise; friction at the bottom, at \(R\), turns it clockwise.</p>
\[fR-T\tfrac R2=I\alpha=\tfrac13MR^2\cdot\tfrac aR\ \Rightarrow\ f=\tfrac T2+\tfrac13Ma.\]
<p>Put that in the force equation: \(T-\frac T2-\frac13Ma=Ma\Rightarrow a=\frac{3T}{8M}\), positive, so it rolls right, toward your pull. Friction is \(f=\frac58T\).</p>
<p>Try the spool model: tilting the cord up past a critical angle flips the direction.</p>` },
    { src: GE3 + ', Q2', fig: [{"src":"img/physics/ge3-q2.png","alt":"A spool rolling down a ramp on its outer and inner radius"}], q: R`A spool can roll down a ramp in the two ways depicted: on its outer radius, or if we have a thin enough ramp, on its inner radius.<br>In which case will the linear acceleration of the center of mass of the spool be greater?
<ol type="A"><li>Consider and explain one sensible line of reasoning.</li><li>Consider and explain a different sensible line of reasoning.</li><li>If you can, reconcile conflicting arguments. If you can’t, explain what has you unsure or confused.</li></ol>`,
      ans: R`On the outer radius. Taking the outer radius \(R\), the inner radius \(\frac R2\) and \(I=\frac13mR^2\): \(\frac34g\sin\theta\) vs \(\frac37g\sin\theta\).`,
      sol: R`<p>For some numbers, say the outer radius is \(R\), the inner radius is \(\frac R2\), and \(I=\frac13mR^2\) as in the pset.</p>
<p><b>A. Energy:</b> on the inner radius it has to turn twice as many times to go the same distance, so more of the kinetic energy goes into spinning. <b>B. Torque:</b> the friction that makes it turn acts at half the radius, so it's harder to get the spool turning. Both say the outer radius wins.</p>
<p><b>C.</b> With rolling radius \(r\) and the ramp at angle \(\theta\): \(mg\sin\theta-f=ma\), \(fr=I\alpha\), \(a=r\alpha\) (rolling without slipping). So</p>
\[a=\frac{g\sin\theta}{1+\frac{I}{mr^2}}.\]
<p>\(I\) is the same either way (same mass layout about the center). \(r=R\): \(\frac{g\sin\theta}{1+1/3}=\frac34g\sin\theta\). \(r=\frac R2\): \(\frac{g\sin\theta}{1+4/3}=\frac37g\sin\theta\). Sliding without friction would give \(g\sin\theta\) in both cases.</p>` },
    { src: GE3 + ', Q4', fig: [{"src":"img/physics/ge3-q4.png","alt":"A bicycle with a force F on the lower pedal"}], q: R`A bicycle stands upright on level ground, at rest, with no one on it. Someone steadies it lightly so it doesn’t tip over, without pushing it forward or backward. The cranks are turned so that one pedal is at its lowest point, as shown. You apply a horizontal force to that pedal, pointing toward the back of the bicycle. Does the bicycle move forward, move backward, or stay where it is? Explain your reasoning.
<ol type="A"><li>Consider and explain one sensible line of reasoning.</li><li>Consider and explain a different sensible line of reasoning.</li><li>If you can, reconcile conflicting arguments. If you can’t, explain what has you unsure or confused.</li></ol>`,
      ans: R`It rolls backward.`,
      sol: R`<p><b>A.</b> Pushing the bottom pedal back is what your foot does in a normal pedal stroke. The chain drives the rear wheel, the tire pushes back on the ground, and friction pushes the bike forward. So it should go forward.</p>
<p><b>B.</b> \(F_{net}=Ma_{cm}\). Your pull is an outside force on the bike, pointing backward. Unless something pushes forward even harder, the bike accelerates backward.</p>
<p><b>C.</b> Both forces are real; which is bigger? Follow it through: crank length \(L\), chainring \(r_1\), rear cog \(r_2\), wheel \(R\). Chain tension \(\frac{FL}{r_1}\); torque on the wheel \(\frac{FLr_2}{r_1}\); friction \(f=F\frac L R\frac{r_2}{r_1}\). With \(L=17\) cm, \(R=34\) cm, a 42-tooth ring and a 21-tooth cog: \(f=\frac F4\). Net force \(\frac34F\) backward: it rolls backward. When you ride, your foot's push is inside the bike + you system; here you stand on the ground, so it counts as outside.</p>
<p>Energy check: if the bike rolls back \(d\), the pedal moves forward \(\frac d4\) relative to the bike, so back \(\frac{3d}4\) relative to the ground, and you do positive work \(\frac34Fd\).</p>` },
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
    { src: PE3 + ', Q10', fig: [{"src":"img/physics/pe3-q10.png","alt":"A block circling on a table, string through a hole to a hanging mass"}], q: R`Two little blocks, both of mass \(m\), are connected by a light string that goes through a little hole in an horizontal table. One block hangs by the string under the table; the other moves at speed \(v\) in a circle of radius \(r\). Friction is negligible, and so is the mass of the string.
<ol type="A"><li>Solve for the speed \(v\) such that the hanging block remains still.</li><li>You then pull the hanging block down, until the block on the table is moving in a circle of radius \(r/2\). Explain what happens to the speed of the block on the table and the tension in the string in the process.</li><li>If you let the hanging block go, it won’t remain still. But you could hang more mass on it so that it will stay still. How much more mass should you hang?</li></ol>`,
      ans: R`(A) \(v=\sqrt{rg}\) (B) speed doubles to \(2v\), tension becomes \(8mg\) (C) add \(7m\)`,
      sol: R`<p><b>(A)</b> Tension \(mg\) is the centripetal force: \(mg=\frac{mv^2}r\Rightarrow v=\sqrt{rg}\).</p>
<p><b>(B)</b> The string pulls along the radius, so it makes no torque about the hole, and \(L=mrv\) stays the same. Halving \(r\) doubles the speed: \(2v\). (Kinetic energy goes up 4 times; the energy comes from your pull.) Tension: \(\frac{m(2v)^2}{r/2}=8\frac{mv^2}{r}=8mg\).</p>
<p><b>(C)</b> A total hanging mass of \(8m\), so add \(7m\).</p>` },
    { src: PS11 + ', Q6', fig: [{"src":"img/physics/ps11-q6.png","alt":"A ball on a string whirled in a circle above a tube"}], solBy: 'mine', q: R`The picture shows a ball attached to a string that runs through a tube. (You could make something like this with a piece of string, some small mass to tie to the end, and a straw.) The ball has mass \(m\), much larger than the mass of the string, and it starts out moving at speed \(v\) in a circle of radius \(r\) around the top of the tube, the string exerting the centripetal force. To keep the calculation simple, suppose the string pulls along the radius of the motion, and that friction is negligible. (If you try it with a straw, friction probably won’t be negligible, but you’ll still be able to see the effect. And you’ll see the string is angled down — we expect you can explain why! — but you could imagine doing this on the International Space Station.)
<ol type="A"><li>What is the initial angular momentum of the ball, about the axis of the tube, moving around the circle of radius \(r\) at speed \(v\)?</li><li>How much torque does the string exert on the ball while you pull?</li><li>Find the new <em>speed</em> of the ball after you pull it in to \(r/2\).</li><li>Does the kinetic energy of the ball increase, decrease, or stay the same as before? Explain whether that makes sense.</li></ol>`,
      ans: R`(A) \(mvr\) (B) zero (C) \(2v\) (D) it goes up 4 times, from the work your pull does`,
      sol: R`<p><b>(A)</b> \(L=mvr\).</p><p><b>(B)</b> The string pulls along the radius, so \(\vec r\) and \(\vec F\) are parallel: \(\tau=rF\sin0=0\).</p>
<p><b>(C)</b> No torque, so \(L\) is conserved: \(mv'\frac r2=mvr\Rightarrow v'=2v\).</p>
<p><b>(D)</b> \(\frac12m(2v)^2=4\cdot\frac12mv^2\). That makes sense: you pull the string inward while the ball moves inward, a force through a distance, so you do positive work.</p>` },
    { src: PS11 + ', Q5', fig: [{"src":"img/physics/ps11-q5a.png","alt":"Top view of a merry-go-round with you standing at the edge"},{"src":"img/physics/ps11-q5b.png","alt":"A runner heading toward the merry-go-round off center"}], solBy: 'mine', q: R`Here’s a playground merry-go-round of mass \(M\) and radius \(R\), with moment of inertia \(\tfrac12MR^2\).
<ol type="A"><li>Think of yourself, with mass \(m\), standing on the edge of it— we can suppose all of your mass is at distance \(R\) from the center of the merry-go-round (as if you, in comparison, were a point particle). Everything starts out at rest, and then you jump off of it. Suppose you jump to the left, in a direction tangent to the edge of the merry-go-round, so that you’re moving at a speed \(v\) relative to the ground. Find the angular velocity of the merry-go-round.</li><li>Okay, the merry-go-round has stopped after a while, and this time you run onto it with speed \(v\), but this time jump on at \(R/2\), as shown. Again, find the angular velocity of the merry-go-round.</li></ol>`,
      ans: R`(A) \(\omega=\dfrac{2mv}{MR}\) (B) \(\omega=\dfrac{2mv}{R(2M+m)}\)`,
      sol: R`<p><b>(A)</b> Total \(L\) starts at 0 and nothing outside makes a torque about the axle. You carry \(mvR\) one way, so the merry-go-round turns the other way with \(\frac12MR^2\omega=mvR\Rightarrow\omega=\frac{2mv}{MR}\).</p>
<p><b>(B)</b> Before: \(L=mv\frac R2\). After you both turn together: \(I_{total}=\frac12MR^2+m\left(\frac R2\right)^2\).</p>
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
    { src: PE3 + ', Q5', fig: [{"src":"img/physics/pe3-q5.png","alt":"Two disks on vertical rods"}], q: R`Two identical disks are free to rotate with little friction about axles that go through their centers. At first, the left disk is spinning, and the right disk is at rest, as shown. Then, you bring them together so their edges touch, which gets the right one to start spinning too, until they reach the same angular speed. What happens, in the process, to the sum of their angular momentums, \(L_{total}\), and to the sum of their kinetic energies, \(K_{total}\)?`,
      choices: [R`Both \(L_{total}\) and \(K_{total}\) remain constant.`, R`\(L_{total}\) stays constant but \(K_{total}\) decreases.`, R`\(K_{total}\) stays constant but \(L_{total}\) decreases.`, R`Both \(L_{total}\) and \(K_{total}\) decrease.`],
      correct: 3, ans: R`Both \(L_{total}\) and \(K_{total}\) decrease.`,
      sol: R`<p>Touching edges make the right disk spin the opposite way. When they turn at equal and opposite speeds, their angular momenta cancel: \(L_{total}=0\). (The axles exert outside torques, so \(L\) doesn't have to be conserved here.)</p>
<p>Each ends at \(\frac\omega2\): \(K=2\cdot\frac12I\frac{\omega^2}4=\frac14I\omega^2\), half the original \(\frac12I\omega^2\). The rest went to heat from rubbing.</p>` },
    { src: PE3 + ', Q11', fig: [{"src":"img/physics/pe3-q11.png","alt":"A block resting across two tables"}], q: R`A rectangular block is held by the sides of two tables as shown. We shoot a pellet into the block from below. In one case, the pellet hits and sticks into the block at the center, which launches the block up off the table, reaching a height \(h\) before it falls back. In the other case, the pellet hits and sticks into the block off-center as shown. Will the block (with the pellet stuck in it) rise to the same height \(h\), when the hit is off-center?<br>As ever — and we hope this lasts with you! — please consider and explain more than one sensible line of reasoning. If you can, reconcile conflicting arguments. If you can’t, full credit (and respect!) for a clear, reasonable explanation of what has you unsure.`,
      ans: R`Yes, the same height.`,
      sol: R`<p>Energy argument: the off-center block spins, so it seems less energy is left for rising.</p>
<p>Momentum argument: the pellet brings the same momentum either way, so the center of mass leaves with the same speed and reaches the same height.</p>
<p>Reconciling: the momentum argument is right. Energy isn't conserved in the collision. More is lost to deformation in the center hit (the pellet digs in more), and less in the off-center hit, which is where the spinning energy comes from. Same idea as the stone and stick in pset 9.</p>` },
    { src: GE3 + ', Q3', q: R`You’re riding a bike at constant speed on flat ground. The tires roll without slipping. Suddenly, you ride onto a long patch of black ice. Once you’re on the ice, you panic and squeeze the brakes hard, so both wheels stop turning completely.<br>What happens to the bike’s translational speed, \(v\), while you’re on the ice?
<ol type="A"><li>Consider and explain one sensible line of reasoning.</li><li>Consider and explain a different sensible line of reasoning.</li><li>If you can, reconcile conflicting arguments. If you can’t, explain what has you unsure or confused.</li></ol>`,
      ans: R`It stays the same. The wheels' spinning energy goes to heat in the brakes.`,
      sol: R`<p><b>A. Energy:</b> before, \(K_i=\frac12Mv_i^2+2\cdot\frac12I\omega_i^2\); sliding with locked wheels, \(K_f=\frac12Mv_f^2\). If those were equal, \(v_f\) would be bigger than \(v_i\): the bike would speed up. That sounds wrong.</p>
<p><b>B. Forces:</b> tires sliding on ice get almost no friction, so the net force on bike + you is about zero, and the center of mass doesn't accelerate. The speed stays constant.</p>
<p><b>C.</b> B is right. Kinetic energy isn't conserved: the wheels' spinning energy \(2\cdot\frac12I\omega^2\) goes into heating the brakes and wheels, so \(K_i>K_f\).</p>` },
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
    { src: PE2 + ', Q6', q: R`Your friend throws you a 0.1-kg baseball at a speed of 20 m/s. How much work would you do on it to stop it?`,
      choices: [R`2 Joules`, R`20 Joules`, R`– 2 Joules`, R`– 20 Joules`, R`There's not enough information to know`],
      correct: 3, ans: R`– 20 Joules`,
      sol: R`<p>Work–energy: \(W=\Delta K=0-\frac12(0.1)(20^2)=-20\) J. Negative, since your force points against the motion.</p>` },
    { src: PE2 + ', Q7', fig: [{"src":"img/physics/pe2-q7.png","alt":"A block against a compressed spring and the relaxed spring, distance D"}], q: R`A block of mass \(m\) is connected to a spring of constant \(k\) on one of its ends. The coefficient of friction between the floor and the block is \(\mu\). How much do you have to compress the spring in order for it to stop exactly where the spring would be relaxed?`,
      choices: [R`\(D=\mu mg/4k\)`, R`\(D=\mu mg/2k\)`, R`\(D=\mu mg/k\)`, R`\(D=2\mu mg/k\)`, R`\(D=4\mu mg/k\)`],
      correct: 3, ans: R`\(D=\dfrac{2\mu mg}{k}\)`,
      sol: R`<p>All the spring energy goes into friction over the distance \(D\): \(\frac12kD^2=\mu mgD\Rightarrow D=\frac{2\mu mg}k\).</p>` },
    { src: PE2 + ', Q10', fig: [{"src":"img/physics/pe2-q10.png","alt":"Pulley with a 3 kg mass 1 m above the floor and a 2 kg mass on the floor"}], q: R`Again with two masses hanging from a light rope on opposite sides of a pulley. This time, there’s a 3-kg mass that starts falling from 1 meter above the ground and a 2-kg one that starts rising from the floor.
<ol type="A"><li>First, conceptually: Describe what happens. You can talk about forces, energy, whatever you find important.</li><li>How fast is the 2-kg mass moving up when the 3-kg one hits the ground?</li><li>After that, the light rope becomes slack. How far up does the 2-kg mass reach?</li></ol>`,
      ans: R`(B) 2 m/s (C) 1.2 m (with \(g=10\))`,
      sol: R`<p><b>(A)</b> The heavier side wins: the 3 kg falls, the 2 kg rises, both speeding up with \(a=\frac{(3-2)g}{5}\). After the 3 kg lands, the 2 kg keeps going up like a thrown ball.</p>
<p><b>(B)</b> Energy: \(3g(1)-2g(1)=\frac12(5)v^2\Rightarrow v^2=\frac{2g}5=4\), \(v=2\) m/s.</p>
<p><b>(C)</b> Extra rise \(\frac{v^2}{2g}=0.2\) m, so it peaks at 1.2 m.</p>` },
    { src: PE3 + ', Q1', fig: [{"src":"img/physics/pe3-q1.png","alt":"Two balls rolling off a table and landing a distance x away"}], q: R`Two metal balls roll off the end of a table and fall to the floor. One has mass \(m\), the other \(2m\); air resistance is negligible. They roll off the table at the same speed. Which ball lands a farther distance \(x\) from the table?`,
      choices: [R`The heavier ball lands twice as far.`, R`The heavier ball lands farther, but less than twice as far.`, R`The lighter ball lands twice as far.`, R`The lighter ball lands farther, but less than twice as far.`, R`They land at the same distance from the table.`],
      correct: 4, ans: R`They land at the same distance from the table.`,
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
    { src: E2B + ', Q2', fig: [{"src":"img/physics/e2b-q2.png","alt":"A 3 kg block on a table tied over a pulley to a hanging 1 kg block"}], q: R`A 1 kg block hangs from a cord, tied (over a pulley) to a 3 kg block on the table. They start at rest, and the 1 kg descends. What is the kinetic energy of the 3 kg block when the hanging mass has descended 1 meter?`,
      ans: R`7.5 J (ignoring friction, with \(g=10\text{ m/s}^2\))`,
      formulas: ['work/potential-energies', 'work/work-energy-theorem'],
      sol: R`<p>The system loses \(mgh=1(10)(1)=10\) J of potential energy, and all of it becomes kinetic energy of the two blocks.</p>
<p>They're tied together, so they move at the same speed. Kinetic energy splits by mass: the 3 kg block gets \(\frac34\) of 10 J, which is 7.5 J.</p>
<p>(The teacher's note: the exam forgot to say "ignore friction." To include friction you'd need a coefficient \(\mu\).)</p>` },
    { src: E2B + ', Q4', q: R`Throw a stone from a cliff; ignore air resistance, and consider its trajectory from just after you release it to just before it hits the ground. Which of the following would be the same, regardless of the stone’s initial velocity?
<ol type="I"><li>the change in its kinetic energy</li><li>the change in its momentum</li><li>the average of its velocity</li><li>the average of its acceleration</li></ol>`,
      ans: R`I and IV`,
      formulas: ['work/work-energy-theorem', 'work/impulse'],
      sol: R`<p>I: gravity does work \(mg\Delta h\) for the same drop no matter how you throw, so \(\Delta K\) is the same.</p>
<p>II: \(\Delta p=mg\,\Delta t\), and the time in the air depends on the throw (straight up stays up longer than straight down). III: depends on the throw too. IV: the acceleration is \(g\) the whole time, so its average is \(g\).</p>` },
    { src: E2C + ', Q4', fig: [{"src":"img/physics/e2c-q4.png","alt":"Forces on the elevator: tension T up, weight Mg down"}], q: R`An elevator with mass \(M\) is being lowered to the ground by a cable with tension \(T\). It starts at height \(H\) with an initial speed \(v\), and has speed 0 m/s when it reaches the ground. Considering our system to be the elevator, which of the following is a true statement about the work done by the cable (\(W_c\)), gravity (\(W_g\)), and the total work (\(W_{Total}\)) during this process?`,
      choices: [R`\(W_c>0,\ \ W_g>0,\ \ W_{Total}>0\)`, R`\(W_c>0,\ \ W_g\lt0,\ \ W_{Total}>0\)`, R`\(W_c\lt0,\ \ W_g>0,\ \ W_{Total}=0\)`, R`\(W_c\lt0,\ \ W_g>0,\ \ W_{Total}>0\)`, R`\(W_c\lt0,\ \ W_g>0,\ \ W_{Total}\lt0\)`],
      correct: 4, ans: R`\(W_c\lt0,\ \ W_g>0,\ \ W_{Total}\lt0\)`,
      formulas: ['work/work', 'work/work-energy-theorem'],
      sol: R`<p>The cable pulls up while the elevator moves down: \(W_c\lt0\). Gravity pulls down along the motion: \(W_g>0\).</p>
<p>It slows from \(v\) to 0, so \(\Delta K\lt0\) and \(W_{total}=\Delta K\lt0\). Same thing from forces: slowing on the way down means the acceleration is up, so \(T>Mg\).</p>` },
    { src: E2C + ', Q6', q: R`The work required to accelerate an object from 0 to 10 m/s:`,
      choices: [R`Is more than that required to accelerate it from 10 m/s to 20 m/s`, R`Is less than that required to accelerate if from 10 m/s to 20 m/s`, R`Is equal to that required to accelerate it from 10 m/s to 20 m/s`, R`Can be any of A-C, depending on the time taken`, R`It is impossible to say without knowing the mass of the object`],
      correct: 1, ans: R`Is less than that required to accelerate if from 10 m/s to 20 m/s`,
      formulas: ['work/work-energy-theorem'],
      sol: R`<p>\(W=\Delta K\) and \(K\) goes as \(v^2\). From 0 to 10: \(\frac12m(100)\). From 10 to 20: \(\frac12m(400-100)=\frac12m(300)\), three times as much.</p>
<p>The mass is the same in both, so you don't need it to compare.</p>` },
    { src: E2D + ', Q4', q: R`You stand at the top of a cliff holding two identical stones, labeled 1 and 2. You throw stone 1 straight down and release stone 2 from rest, both from the same height. Neglect air resistance.<br>From the moment each stone leaves your hand until it reaches the bottom of the cliff, its momentum changes by \(\Delta p\) and its kinetic energy changes by \(\Delta K\). How does \(\Delta p_1\) compare to \(\Delta p_2\), and how does \(\Delta K_1\) compare to \(\Delta K_2\)?`,
      ans: R`\(\Delta p_1\lt\Delta p_2\) and \(\Delta K_1=\Delta K_2\).`,
      formulas: ['work/work-energy-theorem', 'work/impulse'],
      sol: R`<p>Energy: same force (gravity) over the same distance, so the same work and the same \(\Delta K\).</p>
<p>Momentum: \(\Delta p=mg\,\Delta t\). Stone 1 starts with speed, so it reaches the bottom sooner, and gravity has less time to act on it.</p>` },
    { src: E2D + ', Q1', fig: [{"src":"img/physics/e2d-q1.png","alt":"A cart pushed along a track from x = 0 to x = 4 m"}], q: R`A cart is rolling to the right with negligible friction on the horizontal track shown. From \(x=0\) to \(x=2\) m, you push it with a force that steadily increases from 0 to \(F\). From \(x=2\) m to \(x=4\) m, your push steadily decreases from \(F\) back to 0. How does the cart’s speed change from \(x=0\) to \(x=4\) m?`,
      ans: R`It increases the whole time.`,
      formulas: ['work/work', 'work/work-energy-theorem'],
      sol: R`<p>Your push is to the right the whole way, along the motion, so you do positive work the whole way and the kinetic energy keeps growing.</p>
<p>A shrinking push means it speeds up <em>more slowly</em>, not that it slows down. It speeds up fastest at 2 m.</p>` },
    { src: E2B + ', Q1', fig: [{"src":"img/physics/e2b-q1.png","alt":"Five graphs A to E of energy against height"}], q: R`We set up an experiment to measure the kinetic energy of a small iron pellet as it lands after falling from different heights. Which graph best represents the theoretical prediction we’d make for the kinetic energy of the pellet, as a function of the height from which it fell, if we neglected air resistance in our calculations?`,
      ans: R`C: a straight line through the origin (\(K=mgh\), linear in the height)`,
      formulas: ['work/potential-energies'],
      sol: R`<p>The correct answer is C. As the pellet falls, the pull of the Earth does work \(mgh\) on it, linear in the height. Or, same thing, the potential energy it loses is proportional to the height. Zero height gives zero kinetic energy.</p>
<p>The <em>speed</em> goes like \(\sqrt h\), which is the square-root trap.</p>` },
  ]},
  { id: 'collisions', name: 'Momentum and collisions', formulas: ['work/momentum-conservation', 'work/impulse', 'work/k-and-p', 'work/center-of-mass'], problems: [
    { src: PE2 + ', Q5', fig: [{"src":"img/physics/pe2-q5.png","alt":"Two toy trucks before and after a collision"}], q: R`A toy car comes from the left with speed \(v\) towards one that’s initially at rest. Both their speeds after the collision are \(v/3\) and directions of motion are opposite, as shown. Friction between the carts and the floor is negligible. If the mass of the left toy cart is \(m\), what is the mass of the right one?`,
      choices: [R`\(1m\)`, R`\(2m\)`, R`\(3m\)`, R`\(4m\)`, R`\(6m\)`, R`There’s not enough information to say`],
      correct: 3, ans: R`\(4m\)`,
      sol: R`<p>Momentum: \(mv=m\left(-\frac v3\right)+M\frac v3\Rightarrow\frac43mv=\frac M3v\Rightarrow M=4m\).</p>
<p>Check energy: before \(\frac12mv^2\); after \(\frac12m\frac{v^2}9+\frac12(4m)\frac{v^2}9=\frac{5}{18}mv^2\). Less, so it's possible (some energy lost).</p>` },
    { src: PE2 + ', Q9', fig: [{"src":"img/physics/pe2-q9.png","alt":"A 2 kg block tossed at 5 m/s onto an 8 kg cart"}], q: R`More with this 2-kg block on the 8-kg cart. This time, the cart is at rest on the floor and you toss the block on it with a horizontal velocity of 5 m/s as shown. The coefficient of kinetic friction between the block and cart is \(\mu_K=0.5\), and that the cart rolls on the floor with little friction.
<ol type="A"><li>After the block slides on the cart for a bit, they both end up moving together at some speed \(v_f\). Find that speed. (Assume the cart rolls on the floor with little friction and is long enough that the block won’t fall off the other end.)</li><li>About how much energy is lost in the process due to friction?</li><li>And about how far does the block slide over the cart?</li></ol>`,
      ans: R`(A) 1 m/s (B) 20 J (C) 2 m (with \(g=10\))`,
      sol: R`<p><b>(A)</b> Friction between them is internal: \(2(5)=10v_f\Rightarrow v_f=1\) m/s.</p>
<p><b>(B)</b> \(K\): \(\frac12(2)(25)=25\) J before, \(\frac12(10)(1)=5\) J after. 20 J lost.</p>
<p><b>(C)</b> The loss is friction times the sliding distance relative to the cart: \(\mu mg\,d=20\Rightarrow10d=20\), \(d=2\) m.</p>` },
    { src: PE2 + ', Q8', fig: [{"src":"img/physics/pe2-q8.png","alt":"Two cars approaching an intersection, 100 m away each"}], q: R`Two cars are moving along flat roads in perpendicular directions with constant speeds 10 and 20 m/s. At a certain moment they are both 100 meters (a bit more than 300 feet) from the intersection as shown in the figure. If they continue to move with constant velocity before and after crossing the intersection, what is the minimum distance the cars will come to each other?`,
      choices: [R`Less than 50 meters`, R`50 meters`, R`Between 50 meters and 100 meters`, R`100 meters`, R`More than 100 meters`],
      correct: 0, ans: R`Less than 50 meters (about 44.7 m)`,
      sol: R`<p>Put one car at \((-100+10t,0)\) and the other at \((0,-100+20t)\). Distance squared:</p>
\[d^2=(10t-100)^2+(20t-100)^2.\]
<p>Set the derivative to zero: \(20(10t-100)+40(20t-100)=0\Rightarrow t=6\) s. Then \(d=\sqrt{40^2+20^2}\approx44.7\) m.</p>` },
    { src: E2C + ', Q1', fig: [{"src":"img/physics/e2c-q1.png","alt":"Masses 2m and m with a compressed spring, before and after release"}], q: R`Two objects, one with twice the mass of the other, rest on a horizontal frictionless table with a compressed massless spring between them. When the spring is released, the energy stored in the spring is converted to kinetic energy of the two masses such that:`,
      choices: [R`They have the same KE`, R`The lighter one has twice the KE of the heavier one.`, R`The heavier one has twice the KE of the lighter one.`, R`The lighter one has four times the KE of the heavier one.`, R`The heavier one has four times the KE of the lighter one.`],
      correct: 1, ans: R`The lighter one has twice the KE of the heavier one.`,
      formulas: ['work/momentum-conservation', 'work/k-and-p'],
      sol: R`<p>They start at rest, so the total momentum stays 0: equal and opposite momenta \(p\).</p>
<p>\(K=\frac{p^2}{2m}\). Same \(p\), half the mass: twice the kinetic energy.</p>` },
    { src: E2C + ', Q2', q: R`A ball of mass \(m\) travelling to the right with a speed of \(+v\) strikes a vertical wall and rebounds elastically with velocity \(-v\).<br>What is the impulse imparted to the ball by the wall?`,
      choices: [R`\(-2mv\)`, R`\(-mv\)`, R`zero`, R`\(+mv\)`, R`\(+2mv\)`],
      correct: 0, ans: R`\(-2mv\)`,
      formulas: ['work/impulse'],
      sol: R`<p>Impulse is the change in momentum: \(m(-v)-m(v)=-2mv\).</p>
<p>The speed is the same before and after, but the velocity flips, and that's a big change.</p>` },
    { src: E2C + ', Q3', fig: [{"src":"img/physics/e2c-q3.png","alt":"A person on a cart throwing a ball at a wall"}], q: R`A person stands on a wheeled cart. There is a vertical wall nearby. She throws a ball that bounces off the wall and she catches it after it rebounds as shown.<br>Before she throws the ball, the cart is at rest. What is the final state of motion of the cart?`,
      choices: [R`Stationary`, R`Moving to the right`, R`Moving to the left`, R`Cannot say without knowing the mass of the person, cart, and ball`],
      correct: 1, ans: R`Moving to the right`,
      formulas: ['forces/third-law', 'work/momentum-conservation'],
      sol: R`<p>In the figure the wall is to her left. To throw the ball to the left, she has to exert a force on it in that direction, and to catch it when it comes back (moving right), she again has to exert a force on it to the left.</p>
<p>By Newton's third law, the ball pushes her to the right both during the throw and during the catch, so she and the cart end up moving to the right. (Momentum: the ball ends up with her, so the wall has given the system a push to the right.)</p>` },
    { src: E2C + ', Q5', fig: [{"src":"img/physics/e2c-q5.png","alt":"Carts of mass 2m and m on a track"}], q: R`Two carts are on a frictionless track. The cart on the left has twice the mass of the one on the right. They are simultaneously given a sudden push towards the middle with impulses of equal magnitude. They eventually collide and stick together.<br>What can we say about the motion of the center of mass::
<ul><li>When the carts are moving towards each other before the collision.</li><li>After the collision.</li></ul>`,
      choices: [R`Before they collide, the center of mass is at rest, and it remains at rest after the collision.`, R`Before they collide, the center of mass is moving to the right, but it is no longer moving after the collision.`, R`Before they collide, the center of mass is at rest, but after the collision it is moving to the right.`, R`Before they collide, the center of mass is moving to the right, and it continues moving to the right after the collision.`, R`Before they collide, the center of mass is moving to the left, but it is no longer moving after the collision.`],
      correct: 0, ans: R`Before they collide, the center of mass is at rest, and it remains at rest after the collision.`,
      formulas: ['work/center-of-mass', 'work/impulse', 'work/momentum-conservation'],
      sol: R`<p>Equal impulses in opposite directions give the carts equal and opposite momenta, so the total momentum is 0 and the center of mass doesn't move.</p>
<p>The collision only involves forces between the carts, so the total stays 0 afterward. The light cart moving faster doesn't change this.</p>` },
    { src: E2C + ', Q7', fig: [{"src":"img/physics/e2c-q7.png","alt":"Two blocks before and after a collision"}], q: R`A block slides to the right with speed \(V\) on a frictionless floor and collides with a bigger block which is traveling to the left with a speed of \(V/4\). After the collision the speed of both blocks is \(V/2\) in opposite directions.<br>Is momentum conserved during this collision? Is mechanical energy conserved?`,
      choices: [R`Neither momentum nor mechanical energy are conserved.`, R`Momentum is not conserved, mechanical energy is conserved..`, R`Momentum is conserved, mechanical energy is conserved.`, R`Momentum is conserved, mechanical energy is not conserved.`, R`Impossible to say without knowing the ratio of the masses`],
      correct: 3, ans: R`Momentum is conserved, mechanical energy is not conserved.`,
      formulas: ['work/momentum-conservation'],
      sol: R`<p>No outside horizontal force during the collision, so momentum is conserved.</p>
<p>They approach each other at \(V+\frac V4=\frac54V\) and separate at \(\frac V2+\frac V2=V\). In an elastic collision those would be equal. They separate slower, so some kinetic energy was lost.</p>` },
    { src: E2B + ', Q6', fig: [{"src":"img/physics/e2b-q6.png","alt":"Two skaters pushing apart with velocities vA and vB"}], q: R`Arturo and Beatriz are on very good skateboards that roll with negligible friction. \(m_A=\tfrac14m_B\). Starting at rest together, Beatriz pushes Arturo away, and they roll apart. Compare their momentums and kinetic energies.`,
      ans: R`Arturo has the same (magnitude of) momentum and four times as much kinetic energy as Beatriz.`,
      formulas: ['work/momentum-conservation', 'work/k-and-p'],
      sol: R`<p>They start at rest and nothing outside pushes sideways, so their momenta are equal and opposite.</p>
<p>Arturo has a quarter of the mass, so four times the speed, and \(\frac12mv^2\) gives him four times the kinetic energy. Same as \(K=\frac{p^2}{2m}\).</p>` },
    { src: E2D + ', Q2', fig: [{"src":"img/physics/e2d-q2.png","alt":"Arturo and Beatriz holding a rope on ice"}], q: R`Here are Arturo and Beatriz again, at rest on ice, each holding one end of a rope the whole time. One or both of them pull it in hand over hand. Beatriz’s mass is four times Arturo’s (\(m_B=4m_A\)). Neglect the mass of the rope and any friction between their shoes and the ice. By the time Arturo has moved 20 feet, how far has Beatriz moved?`,
      ans: R`5 feet, no matter who pulls.`,
      formulas: ['work/center-of-mass', 'forces/third-law'],
      sol: R`<p>The rope pulls each of them with the same tension, whoever is pulling it in. No outside horizontal force, so the center of mass stays put.</p>
<p>\(m_A(20)=m_B\,d=4m_A\,d\), so \(d=5\) feet.</p>` },
    { src: E2D + ', Q7', fig: [{"src":"img/physics/e2d-q7.png","alt":"A ball thrown at 25 m/s toward a truck moving at 10 m/s"}], q: R`Standing on the ground, you throw a bouncy ball at 25 m/s toward the back of a truck that is driving away from you at a constant 10 m/s. The ball bounces elastically off the back of the truck. The truck is so much more massive than the ball that its velocity doesn’t change. Treat all motion as horizontal and neglect air resistance. What is the velocity of the ball after the bounce, as measured by you?`,
      ans: R`5 m/s toward you.`,
      formulas: ['work/momentum-conservation'],
      sol: R`<p>Look from the truck: the ball comes in at \(25-10=15\) m/s. An elastic bounce off something huge sends it back at 15 m/s relative to the truck.</p>
<p>Back on the ground: the truck moves away at 10 m/s and the ball moves 15 m/s toward you relative to it, so \(10-15=-5\): 5 m/s toward you.</p>` },
    { src: E2B + ', Q5', fig: [{"src":"img/physics/e2b-q5.png","alt":"A runner at 6 m/s jumping off a platform into a 20 kg cart"}], q: R`A woman (40 kg, 18 years old) sprints at 6 m/s off of a platform (0.7 m high) and jumps into a cart (20 kg, 0.2 meters high, low friction wheels). The cart is initially at rest. When she lands in it, the cart starts rolling to the right.<br>Use the relevant information to find the cart’s speed after the woman lands in it.`,
      ans: R`\(v=4\) m/s`,
      formulas: ['work/momentum-conservation'],
      sol: R`<p>Use horizontal momentum, which is conserved as she lands (it's a sticky collision, so don't use energy). Her age and the heights don't matter for the horizontal part.</p>
<p>\(40(6)=(40+20)v\Rightarrow v=4\) m/s.</p>` },
    { src: E2B + ', Q8', fig: [{"src":"img/physics/e2b-q8.png","alt":"Situations I and II: a cart with a spring against a wall, and two carts with a spring"}], q: R`Compare the final speeds of the carts in these two situations.<br>In the first, we have a cart of mass \(2M\), with a spring compressed up against the wall; release the cart and the spring pushes it away from the wall.<br>In the second, we have two carts, each of mass \(M\), with an identical spring, compressed as before. Release these carts, and the spring pushes them apart.`,
      ans: R`Each cart in (II) moves with the same speed as the cart in (I).`,
      formulas: ['work/potential-energies', 'work/momentum-conservation'],
      sol: R`<p>Same spring, same compression: the same energy \(E\) in both.</p>
<p>(I): \(\frac12(2M)v^2=E\). (II): momentum says the carts move apart at equal speeds \(u\), so \(2\cdot\frac12Mu^2=E\). Both give \(Mv^2=E\): the same speed.</p>` },
  ]},
]},
/* ------------------------------------------------------------------ */
{ id: 'forces', name: 'Forces and motion',
  blurb: 'From exam 1: velocity changes, projectiles, Newton\'s laws, friction and circular motion. In case it comes back on the final.',
  subs: [
  { id: 'motion', name: 'Velocity, acceleration and projectiles', formulas: ['forces/velocity-change', 'forces/kinematics', 'forces/projectiles'], problems: [
    { src: PE1 + ', Q2', fig: [{"src":"img/physics/pe1-q2.png","alt":"Balls struck by a hammer in cases 1 and 2"}], q: R`Still hitting that bowling ball. Compare the changes in velocity between cases <b>1</b> and <b>2</b>, that is \(\Delta\vec v_1\) and \(\Delta\vec v_2\). In <b>1</b>, the ball is rolling at speed \(v\) as shown, 45° below the \(x\)-axis, and after you hit it, it’s moving at the same speed but now 45° above the \(x\)-axis. In <b>2</b>, the ball is rolling at speed \(v\) along the \(y\)-axis, in the negative direction, and your hit makes it stop.`,
      choices: [R`\(\Delta\vec v_1\) and \(\Delta\vec v_2\) are equal.`, R`\(\Delta\vec v_1\) and \(\Delta\vec v_2\) have the same size, but are in different directions.`, R`\(\Delta\vec v_1\) and \(\Delta\vec v_2\) are in the same direction; the size of \(\Delta\vec v_1\) is larger.`, R`\(\Delta\vec v_1\) and \(\Delta\vec v_2\) are in the same direction; the size of \(\Delta\vec v_2\) is larger.`, R`\(\Delta\vec v_1\) and \(\Delta\vec v_2\) are in different directions; the size of \(\Delta\vec v_1\) is larger.`, R`\(\Delta\vec v_1\) and \(\Delta\vec v_2\) are in different directions; the size of \(\Delta\vec v_2\) is larger.`],
      correct: 2, ans: R`\(\Delta\vec v_1\) and \(\Delta\vec v_2\) are in the same direction (both straight up, \(+y\)); the size of \(\Delta\vec v_1\) is larger.`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Use components. Case 1: \(v_x\) stays \(\frac{v}{\sqrt2}\), and \(v_y\) goes from \(-\frac{v}{\sqrt2}\) to \(+\frac{v}{\sqrt2}\). So \(\Delta\vec v_1=\sqrt2\,v\) in the \(+y\) direction.</p>
<p>Case 2: from \(-v\) in y to 0, so \(\Delta\vec v_2=v\) in the \(+y\) direction. Both point up, and \(\sqrt2\,v>v\).</p>` },
    { src: E1D + ', Q4', fig: [{"src":"img/physics/e1d-q4.png","alt":"A cyclist moving toward a wall at distance d"}], q: R`You bike at velocity \(\vec v\) toward a wall, and you don’t want to hit it. You can do many things, but let’s consider these two options: you can brake to a stop (without turning) and you’ll change your velocity by \(\Delta\vec v_b\), or you can turn 90° (without braking) and you’ll change your velocity by \(\Delta\vec v_t\). What can we say about the magnitude and direction of those two changes in velocity?`,
      choices: [R`\(\Delta v_b=\Delta v_t\) and their directions are the same`, R`\(\Delta v_b=\Delta v_t\) and their directions are different`, R`\(\Delta v_b>\Delta v_t\) and their directions are the same`, R`\(\Delta v_b>\Delta v_t\) and their directions are different`, R`\(\Delta v_b\lt\Delta v_t\) and their directions are the same`, R`\(\Delta v_b\lt\Delta v_t\) and their directions are different`],
      correct: 5, ans: R`\(\Delta v_b\lt\Delta v_t\) and their directions are different`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Braking: from \(\vec v\) to 0, so \(\Delta\vec v_b=-\vec v\), size \(v\), pointing back.</p>
<p>Turning: from \(\vec v\) to a vector of the same size at 90°. The difference is the diagonal of a square with side \(v\): size \(\sqrt2\,v\), pointing back and to the side. Bigger, and in a different direction. Turning at full speed is a big change in velocity.</p>` },
    { src: E1C + ', Q3', q: R`Drop a stone from a cliff, and ½ second later drop another stone. (Air resistance is negligible.) After two more seconds,`,
      choices: [R`The first stone is moving about 20 m/s faster than the second stone.`, R`The first stone is moving about 15 m/s faster.`, R`The first stone is moving about 10 m/s faster.`, R`The first stone is moving about 5 m/s faster.`, R`The two stones are moving at about the same speed.`],
      correct: 3, ans: R`The first stone is moving about 5 m/s faster.`,
      formulas: ['forces/kinematics'],
      sol: R`<p>Both gain 10 m/s every second. The first has been falling \(\frac12\) s longer, so it's ahead by \(10\times\frac12=5\) m/s, and the gap stays 5 m/s for as long as both fall. (The distance between them does grow.)</p>` },
    { src: E1B + ', Q7', fig: [{"src":"img/physics/e1b-q7.png","alt":"You, Lex and Sky throwing a ball"}], q: R`You’re playing softball again with Lex and Sky. You manage to throw a ball to each of them at the same time such that they rise to the same maximum height. What can we say about the time it takes for the ball to get to each of them, and the speed it has when it is caught? (Please ignore air resistance.)`,
      choices: [R`Lex catches her ball first, and it has a lower speed than Sky’s.`, R`Lex catches her ball first, and the two balls are caught with the same speed.`, R`They catch the balls at the same time with the same speed.`, R`They catch the balls at the same time, and Lex’s has a lower speed.`, R`Sky catches her ball first, and it has a lower speed than Lex’s.`],
      correct: 3, ans: R`They catch the balls at the same time, and Lex’s has a lower speed.`,
      formulas: ['forces/projectiles'],
      sol: R`<p>The \(y\)-motion of the two balls is identical, so they had the same initial \(y\)-velocity and spent the same time in the air: how long it takes to go up and come back down depends only on the initial \(y\)-velocity. So they're caught at the same time.</p>
<p>The ball to Lex travels less far in the \(x\)-direction (Lex is the closer one in the picture), so it had a smaller \(x\)-velocity, and so a lower speed overall.</p>` },
    { src: PE2 + ', Q1', q: R`A car is moving along the highway at 30 m/s (about 65 mph). Suddenly, a deer runs in front of it, and the driver brakes to a stop, without hitting the deer! What is the magnitude of the driver’s acceleration in the car, as the car comes to a stop?`,
      choices: [R`0 m/s²`, R`10 m/s²`, R`30 m/s²`, R`– 30 m/s²`, R`There is not enough information to say`],
      correct: 4, ans: R`There is not enough information to say`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Acceleration is the change in velocity divided by the time it takes. We know the change (30 m/s) but not the time, so we can't say. (It surely took more than a second, so 30 m/s² is far too big.)</p>` },
    { src: E2D + ', Q3', q: R`A projectile is launched from level ground with kinetic energy \(K\) and lands a distance \(d\) away. If it is launched at the same angle but with twice the kinetic energy, \(2K\), how far will it go? Neglect air resistance`,
      ans: R`\(2d\)`,
      formulas: ['forces/projectiles', 'work/potential-energies'],
      sol: R`<p>Twice the kinetic energy means \(\sqrt2\) times the speed, and at the same angle both components grow by \(\sqrt2\).</p>
<p>Time in the air is set by the vertical speed: \(\sqrt2\) times longer. Horizontal speed is \(\sqrt2\) times faster. Distance is \(\sqrt2\cdot\sqrt2=2\) times as far. (Range goes like \(v^2\), so like \(K\).)</p>` },
    { src: PE1 + ', Q9', fig: [{"src":"img/physics/pe1-q9.png","alt":"A projectile with 20 m, 5 m and a 40 m cliff"}], q: R`A stone-thrower is 20 meters from the edge of a cliff, 40 meters above the ground at the bottom. On one throw, the stone reaches its maximum height as it passes over the edge of the cliff. That height is 5 meters above the thrower, or 45 meters above the ground at the bottom of the cliff. Assume air resistance is negligible and the cliff is perfectly vertical.<br>When the stone lands, how far is it from the base of the cliff? Take \(g\) to be 10 m/s².`,
      ans: R`60 m from the base`,
      formulas: ['forces/projectiles', 'forces/kinematics'],
      sol: R`<p>Do the vertical motion first. To rise 5 m: \(\frac{v_{0y}^2}{2g}=5\Rightarrow v_{0y}=10\) m/s, which takes \(\frac{10}{10}=1\) s.</p>
<p>It covers 20 m horizontally in that 1 s, so \(v_x=20\) m/s, and that never changes.</p>
<p>From the top it falls 45 m from rest: \(\frac12(10)t^2=45\Rightarrow t=3\) s. In 3 s it goes \(3\times20=60\) m further: it lands 60 m from the base.</p>` },
    { src: E1D + ', Q9', fig: [{"src":"img/physics/e1d-q9.png","alt":"A ball launched at v0 from height h, bouncing, distance d"}], q: R`You throw a bouncy ball with a horizontal velocity \(v_0\) from a height \(h\), and let it bounce once from the floor as shown. For a simple model, suppose air resistance is negligible, and the bounce makes the vertical component of the ball’s velocity change from down to up, while the horizontal component doesn’t change.<br>Write an expression for the distance the ball moves in the horizontal direction \(d\), from its toss at height \(h\) to its return to that height after one bounce. Your expression should be a function of \(h\), \(v_0\), and \(g\). Feel free to use some numbers that make sense to you if it helps!`,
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
    { src: PE1 + ', Q5', fig: [{"src":"img/physics/pe1-q5.png","alt":"An object dropping, sliding down a ramp and swinging, all through height h"}], q: R`Three objects all move down the same distance \(h\). One just falls, one slides down a frictionless ramp, and one swings from the end of a string.<br>Which one takes the least time to get to the bottom?`,
      choices: [R`The one that just falls`, R`The one that slides down ramp`, R`The one that swings on string`, R`They all take the same time`, R`There is not enough information to say`],
      correct: 0, ans: R`The one that just falls`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p>Gravity pulls all three down. The ramp's normal force and the string's tension each have an upward part, which cuts the downward acceleration below \(g\). The one in free fall has the full \(g\) the whole way down.</p>
<p>They all arrive with the same speed (same drop, no friction), but not at the same time.</p>` },
    { src: PE1 + ', Q6', fig: [{"src":"img/physics/pe1-q6.png","alt":"Xena and Yara joined by a rope"}], q: R`Meet Xena and Yara. Xena’s mass is half of Yara’s mass (\(m_X=\tfrac12m_Y\)). They are standing on slippery ice, and Xena is holding a light rope that is tied around Yara’s waist. The mass of the rope and friction with the ice are both small enough to ignore, for this question.<br>They are standing still until Xena gives the rope a tug. As a result…`,
      choices: [R`Yara starts moving toward Xena; Xena doesn’t move.`, R`Xena starts moving toward Yara; Yara doesn’t move.`, R`They start moving toward each other; Yara moves twice as fast as Xena: \(v_Y=-2v_X\).`, R`They start moving toward each other at the same speed: \(v_Y=-v_X\).`, R`They start moving toward each other; Yara moves half as fast as Xena: \(v_Y=-\tfrac12v_X\).`],
      correct: 4, ans: R`They start moving toward each other; Yara moves half as fast as Xena: \(v_Y=-\tfrac12v_X\).`,
      formulas: ['forces/third-law', 'forces/second-law'],
      sol: R`<p>The light rope has the same tension all along, so it pulls Xena and Yara with the same size of force, toward each other. It doesn't matter who tugs.</p>
<p>Same force, twice the mass: Yara gets half the acceleration and ends up with half the speed.</p>` },
    { src: PE1 + ', Q7', q: R`Throw a cotton ball high up in the air, as high as you can, and catch it as it comes down. It’s a light ball, so <b>air resistance is not negligible.</b> When is the total of forces acting on the ball \(\vec F_{net}\) the smallest in magnitude?`,
      choices: [R`During its motion up, after it leaves your hand.`, R`At the top of its motion, the instant it reaches its maximum height.`, R`During its motion down, just before you catch it.`, R`At the bottom of its fall back down, the instant you catch it.`],
      correct: 2, ans: R`During its motion down, just before you catch it.`,
      formulas: ['forces/second-law'],
      sol: R`<p>Going up, gravity and air drag both point down: the net force is bigger than \(mg\). At the top it isn't moving, so there's no drag: net force \(mg\).</p>
<p>Coming down, drag points up and cancels part of gravity: less than \(mg\), and smallest when it's moving fastest, just before the catch. (The catch itself is a big upward force.)</p>` },
    { src: PE1 + ', Q8', fig: [{"src":"img/physics/pe1-q8.png","alt":"Atwood machine with 10 kg and 5 kg masses"}], q: R`Here are two masses hanging from a light rope on opposite sides of a pulley, 10 kg on the left and 5 kg on the right. They’re out of balance, so they won’t just stay at rest. What is the magnitude of the tension force \(T\) by the rope on the 5 kg mass? Take \(g\) to be 10 m/s².`,
      choices: [R`50 Newtons`, R`100 Newtons`, R`150 Newtons`, R`Less than 50 Newtons`, R`More than 50, less than 100 Newtons`, R`More than 100, less than 150 Newtons`],
      correct: 4, ans: R`More than 50, less than 100 Newtons (about 67 N)`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p>The 5 kg mass accelerates up, so the rope must pull it up harder than its 50 N weight. The 10 kg mass accelerates down, so the rope pulls it up with less than its 100 N weight. Same rope, same tension: between 50 and 100 N.</p>
<p>Exactly: \(a=\frac{100-50}{15}=\frac{10}3\) m/s², and \(T=5(10+\frac{10}3)\approx67\) N.</p>` },
    { src: E1D + ', Q5', fig: [{"src":"img/physics/e1d-q5.png","alt":"Forces on the box: N, F, f and mg"}], q: R`You pull a box with a force \(F\) as shown, but it’s too heavy and you don’t get it to move. The arrows in the diagram correctly indicate the directions, but not necessarily the magnitudes of all the forces on the box by you (\(F\)), the floor (\(N\) and \(f\)), and the Earth (\(mg\)). Which of the following must be true for the force magnitudes?`,
      choices: [R`\(F=f\) and \(N=mg\)`, R`\(F=f\) and \(N>mg\)`, R`\(F=f\) and \(N\lt mg\)`, R`\(F>f\) and \(N=mg\)`, R`\(F>f\) and \(N>mg\)`, R`\(F>f\) and \(N\lt mg\)`, R`\(F\lt f\) and \(N=mg\)`, R`\(F\lt f\) and \(N>mg\)`, R`\(F\lt f\) and \(N\lt mg\)`],
      correct: 5, ans: R`\(F>f\) and \(N\lt mg\)`,
      formulas: ['forces/second-law', 'forces/weight-normal', 'forces/friction'],
      sol: R`<p>It doesn't move, so the net force is zero in each direction.</p>
<p>Horizontal: \(F\cos\theta=f\). That's only part of \(F\), so \(F>f\). Vertical: \(N+F\sin\theta=mg\). Your pull lifts a bit, so the floor pushes up less: \(N\lt mg\).</p>` },
    { src: E1D + ', Q6', q: R`A book is sitting at rest on a table. Which of the following describes Newton’s third law pair to the normal force the book exerts on the table?`,
      choices: [R`The normal force that the table exerts on the book`, R`The gravitational force that the book exerts on the earth`, R`The gravitational force that the earth exerts on the book`, R`The frictional force that the table exerts on the book`, R`More than one of the above`],
      correct: 0, ans: R`The normal force that the table exerts on the book`,
      formulas: ['forces/third-law'],
      sol: R`<p>Third law pairs are the same interaction seen from both sides: book pushes table, so table pushes book. Same type of force, two objects swapped.</p>
<p>The book's weight is equal and opposite to the table's push here too, but that's because the book isn't accelerating (second law), and it's a different interaction (with the Earth).</p>` },
    { src: GE1 + ', Q4', fig: [{"src":"img/physics/ge1-q4.png","alt":"Sten on a bench hanging from a rope over a pulley"}], q: R`Meet Sten. His mass is 70 kg, and he’s sitting on a bench of mass 10 kg that’s attached to a rope. The rope goes through a pulley; the pulley is attached to the ceiling as shown (once with some artistry and once as a simple diagram).<br>The rope’s mass is small enough to ignore, and assume the pulley turns with negligible friction. Sten is holding himself steadily in place.<br>What is the magnitude of the force Sten exerts on the rope?
<ol type="A"><li>Consider and explain one sensible line of reasoning.</li><li>Consider and explain a different sensible line of reasoning.</li><li>If you can, reconcile conflicting arguments. If you can’t, explain what has you unsure or confused.</li></ol>`,
      ans: R`400 N`,
      formulas: ['forces/second-law', 'forces/weight-normal'],
      sol: R`<p><b>A.</b> The total force on Sten and the bench must be 0, since there's no acceleration. So the force up by the rope has to be 800 N, equal to \((m_{Sten}+m_{bench})g\) with \(g=10\text{ m/s}^2\). For many people, that means Sten exerts 800 N.</p>
<p><b>B.</b> But two rope ends pull up on Sten and the bench: the end in his hands and the end tied to the bench. Each pulls up with tension \(T\), so \(2T=800\) N and each end pulls with 400 N.</p>
<p><b>C.</b> How can one rope pull twice? Imagine cutting the rope at the pulley and holding each side separately: then it really is two ropes holding up the bench, and Sten and the bench wouldn't feel any difference. Argument A treats force like a "supply" that only Sten has, which only works for conserved quantities like mass, money or energy. A rope isn't limited in how much force it exerts: your shoelace pulls on every eyelet. The answer is 400 N.</p>` },
    { src: E2D + ', Q5', fig: [{"src":"img/physics/e2d-q5.png","alt":"A scale between two 3 N weights hung over pulleys"}], q: R`A spring scale lies horizontally on a tabletop. A string is tied to each end of the scale, and each string runs over a pulley at the edge of the table and hangs down to a 0.3-kg mass as shown. The system is at rest. Consider the mass of the strings and the scale to be negligible, as well as the friction in the pulleys. What does the spring scale read?`,
      ans: R`3 N (with \(g=10\text{ m/s}^2\))`,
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
    { src: E1C + ', Q9', fig: [{"src":"img/physics/e1c-q9.png","alt":"A truck of mass 2M and a car of mass M"}], q: R`Suppose a truck of mass 2000 kg rams into a car of mass 1000 kg.<br>a) How does the force by the truck on the car compare to the force by the car on the truck?<br>b) How would the car’s change of velocity compare to the truck’s, in the collision? For example, if the truck slows by about 5 m/s, about how much would the car speed up?<br>c) Compare these answers to everyday thinking, and try to reconcile any conflict.`,
      ans: R`a) Equal size, opposite directions b) Twice as big, opposite direction: about 10 m/s c) Same force, but the car has half the mass, so twice the effect`,
      formulas: ['forces/third-law', 'forces/second-law'],
      sol: R`<p><b>a)</b> Newton's third law: the force by the car on the truck is equal in size and opposite in direction to the force by the truck on the car.</p>
<p><b>b)</b> Same size force on half the mass: the car gets twice the acceleration. We don't know how long the collision lasts, but whatever the truck's acceleration is, the car's is twice that, so the car's change in velocity is twice the truck's (and in the opposite direction). Truck slows by 5 m/s, car speeds up by 10 m/s.</p>
<p><b>c)</b> Most people would say the truck has a bigger effect on the car than the car has on the truck. The third law says the forces are equal and opposite, but the second law says there is a bigger effect on the car: the same force on a smaller mass means a greater acceleration. The everyday thinking still works; we just refine it in terms of acceleration.</p>` },
    { src: E1B + ', Q10', fig: [{"src":"img/physics/e1b-q10.png","alt":"A backpack hung from a tree branch 4.5 m up, with a bear"}], q: R`You are camping when a bear cub wanders in. You quickly climb a tree to safety, but you realize that you left your backpack containing your food on the ground. You come up with a plan. In your pocket you have a fishing line with a hook. You drop it down and manage to snag it on your backpack. You’re going to pull it up to you and out of reach of the hungry cub, which will require raising it 4.5 m above the ground.<br>But being a smart physics student, you decide to do a quick analysis of the situation.
<ul><li>Your mass is 55 kg and you’re sitting on a branch that seems like it could hold 70 kg at most. Your backpack has a mass of 10 kg.</li><li>Your fishing line will break when under a tension of greater than 150 N.</li><li>You can pull upwards with a maximum force of 200 N.</li><li>Judging from the location of the bear and its speed, you will have at most 3 seconds to pull it up to safety..</li></ul>
<ol type="A"><li>What could possibly go wrong?</li><li>Can you save your food with this plan?</li></ol>`,
      ans: R`(A) You raise it too slowly and the bear gets it, or you pull too hard and the line or the branch breaks. (B) Yes: you need 110 N on the line, under 150 N, and the branch then holds 660 N, under its 700 N limit.`,
      formulas: ['forces/second-law', 'forces/kinematics', 'forces/third-law'],
      sol: R`<p><b>(A)</b> Pull too gently and it doesn't get up in time. Pull too hard and the line snaps, or the branch breaks, since pulling the line also pulls you down.</p>
<p><b>(B)</b> From rest, 4.5 m in 3 s: average speed 1.5 m/s, final speed 3 m/s, so \(a=1\) m/s². Backpack: \(T-mg=ma\Rightarrow T=10(10+1)=110\) N. That's under 150 N, and you can pull that hard.</p>
<p>You: the line pulls you down with 110 N (third law), plus your 550 N weight, so the branch holds 660 N, under its 700 N limit. Food saved. (Except that, as a student pointed out, bear cubs can climb trees!)</p>` },
    { gen: true, like: 'Exam 1, set C, Q9', q: R`A 3 kg block and a 2 kg block sit side by side on a frictionless floor. You push the 3 kg block with 20 N, so it pushes the 2 kg block ahead of it. Find the acceleration and the force between the blocks.`,
      ans: R`\(a=4\) m/s²; the blocks push on each other with 8 N`,
      formulas: ['forces/second-law', 'forces/third-law'],
      sol: R`<p>Both blocks together: \(20=5a\Rightarrow a=4\) m/s².</p>
<p>The 2 kg block only feels the push from the 3 kg block: \(F=2(4)=8\) N. Check the 3 kg block: \(20-8=12=3(4)\). The force between them is less than your push, because part of your push accelerates the first block.</p>` },
  ]},
  { id: 'friction', name: 'Friction and inclines', formulas: ['forces/friction', 'forces/incline', 'forces/second-law'], problems: [
    { src: E1B + ', Q4', fig: [{"src":"img/physics/e1b-q4.png","alt":"A box on a truck bed moving at velocity v"}], q: R`A truck is travelling to the right and carrying a box in the back. The truck is slowing down, and the box isn’t sliding relative to the truck. What can we say about the frictional force acting on the box?`,
      choices: [R`It’s static friction, acting to the right`, R`It’s static friction, acting to the left`, R`It’s kinetic friction, acting to the right`, R`It’s kinetic friction, acting to the left`, R`There is no frictional force on the box`],
      correct: 1, ans: R`It’s static friction, acting to the left`,
      formulas: ['forces/friction', 'forces/second-law'],
      sol: R`<p>The box doesn't slide on the truck bed, so it's static friction. The box is slowing down along with the truck, so its acceleration is to the left, and friction is the only horizontal force on it. It points left.</p>` },
    { src: E1C + ', Q6', fig: [{"src":"img/physics/e1c-q6.png","alt":"Forces on the block: N, F, f and mg"}], q: R`A student pulls a block across a horizontal surface at a constant speed by applying a force \(F\). The arrows in the diagram correctly indicate the directions, but not necessarily the magnitudes of all the forces on the box by you (\(F\)), the floor (\(N\) and \(f\)), and the Earth (\(mg\)). Which of the following must be true for the force magnitudes?`,
      choices: [R`\(F=f\) and \(N>mg\)`, R`\(F=f\) and \(N=mg\)`, R`\(F>f\) and \(N=mg\)`, R`\(F>f\) and \(N\lt mg\)`, R`None of these must be true.`],
      correct: 3, ans: R`\(F>f\) and \(N\lt mg\)`,
      formulas: ['forces/second-law', 'forces/friction', 'forces/weight-normal'],
      sol: R`<p>Constant speed means zero net force. Call the angle of \(F\) up from horizontal \(\theta\). Horizontal: \(f=F\cos\theta\), so \(F>f\). Vertical: \(N+F\sin\theta=mg\), so \(N\lt mg\).</p>` },
    { src: E1C + ', Q8', fig: [{"src":"img/physics/e1c-q8.png","alt":"A 2 kg block on an 8 kg cart"}], q: R`Here’s that cart with the box, same as problem set 4. The cart has a mass of 8 kg, the box 2 kg, and the coefficient of friction between them is \(\mu_S=0.3\). Suppose the cart and box are moving together to the right, at a speed of 3 m/s. You want to stop the cart as quickly as possible, but you don’t want the box to slide off. You exert a force on the cart to the left (you’re only touching the cart). What’s the minimum time it will take to stop the cart, without the box sliding?`,
      choices: [R`There is no minimum.`, R`1 second`, R`2 seconds`, R`3 seconds`, R`4 seconds`],
      correct: 1, ans: R`1 second`,
      formulas: ['forces/friction', 'forces/second-law', 'forces/kinematics'],
      sol: R`<p>Only friction from the cart can slow the box. At most it's \(\mu_smg=0.3(2)(10)=6\) N, giving the box at most \(\frac62=3\) m/s².</p>
<p>From 3 m/s at 3 m/s²: 1 s. The cart's mass doesn't matter for the time. (It would for your push: \(10(3)=30\) N.)</p>` },
    { src: GE1 + ', Q3', fig: [{"src":"img/physics/ge1-q3.png","alt":"A 2 kg block on an 8 kg cart, pulled by a string"}], q: R`A 2-kg block sits on a cart of mass 8 kg. The coefficient of static friction between the block and cart is \(\mu_s=0.3\). (Suppose the cart can roll on the floor with little friction.) This time, we’ll exert the force on the 2-kg block, by tying a string to it and pulling. What is the maximum force you can apply to the 2-kg block without it slipping?
<ol type="A"><li>Consider and explain one sensible line of reasoning.</li><li>Consider and explain a different sensible line of reasoning.</li><li>If you can, reconcile conflicting arguments. If you can’t, explain what has you unsure or confused.</li></ol>`,
      ans: R`7.5 N (not 6 N)`,
      formulas: ['forces/friction', 'forces/second-law'],
      sol: R`<p><b>A.</b> The normal force between the block and the cart is 20 N, and the maximum static friction is \(\mu_sN=6\) N. So the most the block can push the cart to the right is 6 N, which accelerates the 8 kg cart at \(\frac{6}{8}=\frac34\) m/s². Without slipping, the block has the same acceleration, so you're accelerating 10 kg at \(\frac34\) m/s²: you pull with 7.5 N. Check: on the block, 7.5 N right and 6 N of friction left leave 1.5 N, and \(\frac{1.5}{2}=\frac34\) m/s². It works.</p>
<p><b>B.</b> A tempting answer: the most friction can hold is \((0.3)(2\text{ kg})g=6\) N, so 6 N. That's sensible, and it's right if the block sits on a surface that can't accelerate.</p>
<p><b>C.</b> Suppose B were right and you pull with 6 N. That's 6 N on 10 kg, so everything accelerates at 0.6 m/s², and friction on the cart only needs to be \((8)(0.6)=4.8\) N, less than the 6 N available. So you can pull harder: B can't be right. It matters that the cart can accelerate. For a cart of any mass \(m\), the most friction can give it is \(a=\frac{6\text{ N}}m\), so \(F=(2+m)\frac6m\) N. As \(m\to\infty\) that goes to 6 N (a cart that can't move), and as \(m\to0\) it grows without limit.</p>` },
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
    { src: E1B + ', Q3', q: R`Which of the following is a true statement about the velocity and acceleration vectors for a particle moving in a circle with constant speed?`,
      choices: [R`The velocity vector is always changing but the acceleration vector is constant.`, R`The magnitude of the velocity vector and the magnitude of the acceleration vector are constant.`, R`The velocity vector and acceleration vector are both constant.`, R`The magnitude of the velocity vector changes but the magnitude of the acceleration vector is constant.`, R`The magnitude of the velocity vector is constant and the acceleration vector is constant.`],
      correct: 1, ans: R`The magnitude of the velocity vector and the magnitude of the acceleration vector are constant.`,
      formulas: ['forces/centripetal'],
      sol: R`<p>The speed is constant but the direction keeps turning, so the velocity changes. That takes an acceleration of size \(\frac{v^2}R\), always pointing at the center, so its direction keeps turning too. Both sizes stay constant; neither vector does.</p>` },
    { src: PE1 + ', Q3', fig: [{"src":"img/physics/pe1-q3.png","alt":"A pendulum with candidate acceleration arrows A to H"}], q: R`Release a pendulum from a 90˚ angle. At the instant shown, it is moving up and to the right. Which vector best represents the direction of its acceleration?`,
      ans: R`B: in between A (toward the pivot) and C (opposite the velocity).`,
      formulas: ['forces/centripetal', 'rotkin/centripetal-acceleration'],
      sol: R`<p>The right answer is B.</p>
<p>Kinematics: the velocity is changing in both direction and size. Changing direction means a centripetal part, toward the center, in the direction of A. It's rising, so it's slowing down: a tangential part opposite the velocity, C. The sum of those two parts is in between, B.</p>
<p>Dynamics: tension pulls along the string toward the pivot, gravity pulls straight down. Their sum, \(\sum\vec F\), points the same in-between way, and the acceleration points along \(\sum\vec F\).</p>` },
    { src: E1C + ', Q7', q: R`Consider a swinging pendulum. The string pulls it with force \(\vec T\) and the Earth pulls it with force \(m\vec g\). Which of the following is true about these forces?`,
      choices: [R`At all times, \(\vec T=-m\vec g\)`, R`Only at the bottom, \(\vec T=-m\vec g\)`, R`While it swings down, \(\vec T\) decreases in magnitude`, R`\(\vec T\) is constant in magnitude all throughout`, R`The net force \(\vec T+m\vec g\) always points towards the pivot`, R`None of the above`],
      correct: 5, ans: R`None of the above`,
      formulas: ['forces/centripetal', 'forces/second-law'],
      sol: R`<p>\(\vec T\) points along the string and \(m\vec g\) points down, so they're only opposite at the bottom. Even there, the bob is moving in a circle and needs a net upward force, so \(T>mg\).</p>
<p>\(T\) grows on the way down (think of a rope swing). At the ends of the swing the bob is at rest for an instant, so the net force is tangential, not toward the pivot.</p>` },
    { src: E1B + ', Q8', fig: [{"src":"img/physics/e1b-q8.png","alt":"A block on a circular track, starting at vi and stopping at the top"}], q: R`A car is travelling in a counter-clockwise direction around a circular track, slowing down as it does so and coming to rest at the northernmost location. The Figure at right shows the situation as seen from above. What is the direction of the average acceleration vector during this time period?`,
      choices: [R`North`, R`West`, R`Northwest`, R`Southwest`, R`South`],
      correct: 4, ans: R`South`,
      formulas: ['forces/velocity-change'],
      sol: R`<p>Average acceleration points along \(\Delta\vec v=\vec v_f-\vec v_i\). It ends at rest, so \(\Delta\vec v=-\vec v_i\), the negative of the initial velocity. In the figure the car starts at the easternmost point moving north, so \(\Delta\vec v\) points south.</p>
<p>The path in between doesn't matter for the average.</p>` },
    { src: PE1 + ', Q10', fig: [{"src":"img/physics/pe1-q10.png","alt":"A car at the bottom of a dip in the road"}], q: R`You’re in a car that’s moving about 10 m/s. You come to a depression in the road. Suppose the depression is shaped like an arc of a circle with a radius of 20 meters.
<ol type="A"><li>First, without doing any calculations, explain whether you feel lighter or heavier when the car is at the bottom of the depression, as shown, and why.</li><li>Find the magnitude of the force by the car seat on you at that moment, expressed as a percentage of your weight. Take \(g\) to be 10 m/s².</li></ol>`,
      ans: R`(A) Heavier (B) 150% of your weight`,
      formulas: ['forces/centripetal', 'forces/weight-normal'],
      sol: R`<p><b>(A)</b> Just before the bottom your velocity points a little down, just after a little up. That change points up, so you're accelerating up, and the seat has to push up harder than usual. You feel heavier.</p>
<p><b>(B)</b> \(a=\frac{v^2}r=\frac{100}{20}=5\) m/s², half of \(g\), upward. \(N-mg=m(0.5g)\Rightarrow N=1.5mg\): 150% of your weight.</p>` },
    { src: E1B + ', Q9', fig: [{"src":"img/physics/e1b-q9.png","alt":"Top view of a merry-go-round with the child"}], q: R`A child with a mass of 30 kg is sitting on a rotating merry-go-round, 2.0 m from the center, and is travelling with a constant speed of 3 m/s.
<ol type="A"><li>Draw a free body diagram or diagrams for the forces acting on the child at the moment shown.</li><li>What is the minimum coefficient of static friction required to keep the child on the merry-go-round?</li></ol>`,
      ans: R`(A) Weight down, normal force up, static friction toward the center (B) \(\mu_s=0.45\)`,
      formulas: ['forces/centripetal', 'forces/friction'],
      sol: R`<p><b>(A)</b> Weight down, normal force up (equal, no vertical motion), and static friction pointing toward the center. Friction is the only force that can supply the inward pull.</p>
<p><b>(B)</b> \(a=\frac{v^2}R=\frac{9}{2}=4.5\) m/s², so friction must be \(30(4.5)=135\) N. The normal force equals the child's weight, \(N=300\) N (with \(g=10\text{ m/s}^2\)): \(\mu_s(300)\ge135\Rightarrow\mu_s\ge0.45\).</p>` },
    { src: E1C + ', Q10', fig: [{"src":"img/physics/e1c-q10.jpg","alt":"Photo of a Ferris wheel"}], q: R`This is a Ferris Wheel. People moving in a large, vertical circle, at a constant speed. If it would turn fast enough, people would feel “weightless” at the top.
<ol type="A"><li>How fast would that be? Solve for the minimum speed \(v\) of a seat on the Ferris Wheel of radius \(R\) that would give passengers a moment of feeling weightless.</li><li>Now think about what they feel at the side. If their eyes were closed, could they tell if they were going up or coming down?</li></ol>`,
      ans: R`(A) \(v=\sqrt{gR}\) (B) Not at that instant: the seat pushes up with \(mg\) either way`,
      formulas: ['forces/centripetal'],
      sol: R`<p><b>(A)</b> Weightless means the seat doesn't push at all, so gravity alone supplies the centripetal force: \(mg=\frac{mv^2}R\Rightarrow v=\sqrt{gR}\).</p>
<p><b>(B)</b> At the side the acceleration is horizontal (toward the center), so vertically the seat must just balance gravity: it pushes up with \(mg\), going up or going down. (They might remember whether they just felt light, near the top, or heavy, near the bottom.)</p>` },
    { src: E1D + ', Q10', fig: [{"src":"img/physics/e1d-q10.png","alt":"A block circling on a table, string through a hole to a hanging mass"}], q: R`Two little blocks, both of mass \(m=0.1\) kilograms, are connected by a light string that goes through a little hole in an horizontal table. One block hangs by the string under the table; the other moves at speed \(v\) in a circle of radius \(r=0.1\) meters. Friction is negligible, and so is the mass of the string.
<ol type="A"><li>Solve for the speed \(v\) such that the hanging block remains still.</li><li>If you pull the hanging block down until the block on the table is moving in a circle of radius \(r/2\), the speed of the block on the table will double. (Later in the course we’ll be able to explain why!) What should be the tension in the string to keep the block on the table moving at such a constant speed?</li><li>If you let the hanging block go, it won’t remain still. But you could hang more mass on it so that it will stay still. How much more mass should you hang?</li></ol>`,
      ans: R`(A) 1 m/s (B) \(8mg=8\) N (C) 700 g more (total \(8m\))`,
      formulas: ['forces/centripetal', 'forces/weight-normal'],
      sol: R`<p><b>(A)</b> The hanging block is still, so \(T=mg=1\) N (taking \(g=10\text{ m/s}^2\)). That tension is the table block's centripetal force: \(mg=\frac{mv^2}r\Rightarrow v=\sqrt{gr}=1\) m/s.</p>
<p><b>(B)</b> \(T=\frac{m(2v)^2}{r/2}=8\frac{mv^2}r=8mg=8\) N.</p>
<p><b>(C)</b> To hang still with 8 N of tension, the hanging mass must be 0.8 kg, so add 0.7 kg.</p>` },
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

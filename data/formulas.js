window.STUDY = window.STUDY || {};
(function () {
const R = String.raw;
/* Each group: { title, items: [ { name, f, what, when } ] } */
STUDY.formulas = {
physics: {
  concepts: [
    { title: 'Rotation is straight-line motion with new letters', body: R`Angle \(\theta\), angular velocity \(\omega\), angular acceleration \(\alpha\) play the roles of \(x\), \(v\), \(a\). Moment of inertia \(I\) plays mass, torque \(\tau\) plays force, angular momentum \(L\) plays momentum. Almost every formula below is an old one with the letters swapped.` },
    { title: 'Where the mass is matters', body: R`\(I=\sum mr^2\): the same mass far from the axis is much harder to spin. That's why a hoop loses a race down a ramp to a solid disk, and why a skater spins up when pulling in their arms.` },
    { title: 'Rolling ties the two motions together', body: R`Rolling without slipping means the contact point is momentarily at rest, so \(v_{cm}=\omega R\). The top of the wheel moves at \(2v_{cm}\). If the object slides (on ice, or a cylinder pulled on a frictionless floor), this link is gone.` },
    { title: 'Force and torque are separate equations', body: R`Every force acts fully in \(F_{net}=ma_{cm}\), even if it also makes a torque. Force isn't "used up" spinning things. Solve \(\sum F=ma\) and \(\sum\tau=I\alpha\) together, plus \(a=R\alpha\) if it rolls.` },
    { title: 'Force sets acceleration, not velocity', body: R`Draw every force on one object, then add them as vectors. The sum points the way the object speeds up or turns, which may not be the way it's moving. Forces between two objects come in equal and opposite pairs, but they act on different objects, so different masses react differently.` },
    { title: 'Energy can be shared or lost; momentum and L have rules', body: R`Kinetic energy splits between moving and spinning. It's lost in sticky collisions, rubbing, braking and sliding. Momentum is conserved when the net outside force is zero; angular momentum when the net outside torque is zero. When two arguments disagree, check which quantity is actually conserved, and how much work was really done.` },
  ],
  groups: [
  { id: 'rotkin', title: 'Rotational kinematics', items: [
    { name: 'Arc length and speed', f: R`s=r\theta,\quad v=r\omega,\quad a_t=r\alpha`, what: R`Turns angle into distance along the circle.`, when: R`Angles in radians. \(v=r\omega\) is speed relative to the axis.` },
    { id: 'constant-alpha', name: 'Constant α equations', f: R`\omega=\omega_0+\alpha t,\quad\Delta\theta=\omega_0t+\tfrac12\alpha t^2,\quad\omega^2=\omega_0^2+2\alpha\,\Delta\theta`, what: R`Same as the constant-acceleration equations.`, when: R`Only when \(\alpha\) is constant. Angles in radians.` },
    { name: 'Centripetal acceleration', f: R`a_c=\frac{v^2}{r}=\omega^2r`, what: R`Points toward the center for anything moving in a circle.`, when: R`Always for circular motion; needs a net inward force \(\frac{mv^2}r\).` },
    { name: 'Rolling without slipping', f: R`v_{cm}=\omega R,\quad a_{cm}=\alpha R`, what: R`Links the center's motion to the spin. Contact point is at rest; top moves at \(2v_{cm}\).`, when: R`Only when it rolls without slipping, on the radius it rolls on. Not for sliding, or a string unwinding on a frictionless floor.` },
    { name: 'Revolutions and rpm', f: R`1\text{ rev}=2\pi\text{ rad},\quad\text{rpm}=\frac{60\,\omega}{2\pi}`, what: R`Unit changes.`, when: R`\(\omega\) in rad/s.` },
  ]},
  { id: 'inertia', title: 'Moment of inertia', items: [
    { name: 'Point masses', f: R`I=\sum m_ir_i^2`, what: R`How hard it is to spin up.`, when: R`\(r\) is the distance to the axis you're spinning about.` },
    { name: 'Common shapes', f: R`\text{hoop }MR^2,\ \ \text{disk }\tfrac12MR^2,\ \ \text{solid sphere }\tfrac25MR^2,\ \ \text{hollow sphere }\tfrac23MR^2`, what: R`Write as \(I=CMR^2\).`, when: R`Uniform objects. Hoop (or thin-walled cylinder) and disk (or solid cylinder): axis through the center, perpendicular to the flat face. Spheres: any axis through the center; "hollow" means a thin shell.` },
    { name: 'Rod', f: R`I_{cm}=\tfrac1{12}ML^2,\quad I_{end}=\tfrac13ML^2`, what: R`Thin uniform rod, axis perpendicular to it.`, when: R`Uniform, thin rod.` },
    { name: 'Parallel axis theorem', f: R`I=I_{cm}+Md^2`, what: R`Moves the axis away from the center of mass.`, when: R`\(I_{cm}\) must be about the axis through the center of mass. The new axis is parallel to it, a distance \(d\) away. To go between two non-CM axes, go through the CM axis first.` },
  ]},
  { id: 'rotenergy', title: 'Energy with rotation', items: [
    { name: 'Rotational kinetic energy', f: R`K_{rot}=\tfrac12I\omega^2`, what: R`Energy of spinning.`, when: R`\(I\) about the axis it spins around.` },
    { name: 'Rolling kinetic energy', f: R`K=\tfrac12Mv_{cm}^2+\tfrac12I_{cm}\omega^2=\tfrac12Mv^2(1+C)`, what: R`Moving plus spinning.`, when: R`The \((1+C)\) form needs rolling without slipping.` },
    { name: 'Rolling down a ramp', f: R`v=\sqrt{\frac{2gh}{1+C}},\qquad a=\frac{g\sin\theta}{1+C}`, what: R`Smaller \(C\) wins the race. Mass and radius cancel.`, when: R`Rolling without slipping on its outer radius; static friction does no work. \(v\) formula: starts from rest, \(h\) is the vertical drop. On another radius \(r\), use \(1+\frac{I_{cm}}{Mr^2}\).` },
    { name: 'Work by a torque', f: R`W=\tau\,\Delta\theta`, what: R`Like \(W=Fd\).`, when: R`Constant torque.` },
  ]},
  { id: 'torque', title: 'Torque and dynamics', items: [
    { name: 'Torque', f: R`\tau=rF\sin\phi=r_\perp F`, what: R`Turning effect of a force; \(r_\perp\) is the lever arm.`, when: R`\(r\) from the pivot to where the force acts; \(\phi\) is the angle between them.` },
    { name: 'Newton for rotation', f: R`\sum\tau=I\alpha`, what: R`Torque causes angular acceleration.`, when: R`About a fixed axis, or about the center of mass even if it moves.` },
    { name: 'Newton for the center of mass', f: R`\sum F=Ma_{cm}`, what: R`Every outside force counts, wherever it acts.`, when: R`Always. Internal forces cancel.` },
    { name: 'Static equilibrium', f: R`\sum F=0\quad\text{and}\quad\sum\tau=0`, what: R`Nothing speeds up or starts spinning.`, when: R`Both conditions. Torques may be taken about any point; pick one that kills unknown forces.` },
    { name: 'Friction limits', f: R`f_s\le\mu_sN,\qquad f_k=\mu_kN`, what: R`Static friction is whatever is needed, up to a max.`, when: R`Rolling without slipping uses static friction, often less than the max.` },
  ]},
  { id: 'angmom', title: 'Angular momentum', items: [
    { name: 'Angular momentum', f: R`L=I\omega,\qquad L=mvr_\perp`, what: R`Spinning object; point mass about a point.`, when: R`Same axis for everything you add.` },
    { name: 'Conservation', f: R`I_1\omega_1=I_2\omega_2`, what: R`Pull mass in, spin faster.`, when: R`Only when the net outside torque about that axis is zero (forces through the axis are fine). With several objects, add every \(L\): \(\sum L_{before}=\sum L_{after}\).` },
    { name: 'Torque changes L', f: R`\tau_{net}=\frac{\Delta L}{\Delta t}`, what: R`Like \(F=\frac{\Delta p}{\Delta t}\).`, when: R`Same axis for \(\tau\) and \(L\).` },
  ]},
  { id: 'work', title: 'Work, energy and momentum', items: [
    { name: 'Work', f: R`W=Fd\cos\theta`, what: R`Force through a distance.`, when: R`Constant force; \(\theta\) between force and displacement.` },
    { name: 'Work–energy theorem', f: R`W_{net}=\Delta K`, what: R`Net work changes kinetic energy.`, when: R`Always.` },
    { name: 'Potential energies', f: R`U_g=mgh,\qquad U_s=\tfrac12kx^2`, what: R`Stored energy.`, when: R`\(mgh\) near Earth's surface; \(x\) from the spring's relaxed length.` },
    { name: 'Energy with friction', f: R`K_i+U_i=K_f+U_f+\mu_kNd`, what: R`Friction turns energy into heat.`, when: R`\(d\) is the sliding distance (relative to the surface it rubs). Assumes \(N\) is constant and friction is the only non-conservative force; add any other work (a push, a motor) to the left side.` },
    { name: 'Momentum conservation', f: R`\sum m\vec v_{\text{before}}=\sum m\vec v_{\text{after}}`, what: R`Collisions and explosions.`, when: R`No outside force in that direction (or the collision is too quick for it to matter).` },
    { name: 'Center of mass', f: R`x_{cm}=\frac{\sum m_ix_i}{\sum m_i},\qquad v_{cm}=\frac{\sum m_iv_i}{\sum m_i}`, what: R`Balance point, and how it moves. With no outside force, \(v_{cm}\) stays the same.`, when: R`Use for balance problems, and for "who moves how far" problems on ice or frictionless tracks.` },
    { id: 'impulse', name: 'Impulse', f: R`\vec J=\vec F_{avg}\,\Delta t=\Delta\vec p`, what: R`A force over time changes momentum. Same \(\Delta p\) with a longer time means a smaller force.`, when: R`Always; \(\vec F_{avg}\) is the average net force during the contact (in a short collision, the contact force dominates).` },
    { id: 'k-and-p', name: 'Kinetic energy from momentum', f: R`K=\tfrac12mv^2=\frac{p^2}{2m}`, what: R`Two objects pushed apart from rest get equal and opposite momentum, so the lighter one gets more kinetic energy.`, when: R`Use with momentum conservation.` },
  ]},
  { id: 'forces', title: 'Forces and motion', items: [
    { id: 'kinematics', name: 'Constant acceleration', f: R`v=v_0+at,\quad x=x_0+v_0t+\tfrac12at^2,\quad v^2=v_0^2+2a\,\Delta x`, what: R`Position and velocity when the acceleration doesn't change. Average velocity is \(\frac{v_0+v}{2}\).`, when: R`Only when \(a\) is constant. Use one direction at a time.` },
    { id: 'projectiles', name: 'Projectiles', f: R`a_x=0,\quad a_y=-g,\qquad t_{top}=\frac{v_{0y}}{g},\quad h_{max}=\frac{v_{0y}^2}{2g}`, what: R`Horizontal motion is steady, vertical motion is free fall. Time in the air depends only on the vertical part. Mass doesn't matter.`, when: R`Air resistance negligible. Up is positive. \(h_{max}\) is height above the launch point. Total time is \(2t_{top}\) only if it lands at launch height.` },
    { id: 'velocity-change', name: 'Change in velocity', f: R`\Delta\vec v=\vec v_f-\vec v_i,\qquad \vec a_{avg}=\frac{\Delta\vec v}{\Delta t}`, what: R`Subtract as vectors (flip \(\vec v_i\) and add). Acceleration points along \(\Delta\vec v\), not along \(\vec v\).`, when: R`Always. Turning at the same speed is still a change in velocity.` },
    { id: 'second-law', name: "Newton's second law", f: R`\sum\vec F=m\vec a`, what: R`Net force sets acceleration, not velocity. No net force means constant velocity, not zero velocity.`, when: R`Add every force on one object, as vectors. Use components.` },
    { id: 'third-law', name: "Newton's third law", f: R`\vec F_{A\text{ on }B}=-\vec F_{B\text{ on }A}`, what: R`Forces come in pairs between two objects, same size, opposite directions. Equal forces on different masses give different accelerations.`, when: R`Always, even while things speed up. The pair acts on different objects, so it never cancels on one object.` },
    { id: 'weight-normal', name: 'Weight, normal force and tension', f: R`F_g=mg,\qquad N=mg\ \text{only if nothing else is vertical},\qquad T\ \text{same all along a light rope}`, what: R`The normal force is whatever keeps you from sinking into the surface. A scale reads the normal force (or the tension), not your weight.`, when: R`\(N=mg\) on a flat surface with no other vertical force and no vertical acceleration. Same tension needs a light rope and a light, frictionless pulley.` },
    { id: 'friction', name: 'Friction', f: R`f_s\le\mu_sN,\qquad f_k=\mu_kN`, what: R`Static friction is only as big as needed, up to \(\mu_sN\). Kinetic friction is fixed. Both point against the slipping (or the would-be slipping).`, when: R`Static: the surfaces don't slide relative to each other. Kinetic: they do. Use \(N\), not \(mg\).` },
    { id: 'incline', name: 'Incline', f: R`F_\parallel=mg\sin\theta,\qquad N=mg\cos\theta`, what: R`Split gravity into a part along the ramp and a part into it. A block at rest on a ramp has \(f_s=mg\sin\theta\).`, when: R`\(N=mg\cos\theta\) if nothing else pushes into the ramp. \(\theta\) measured from horizontal.` },
    { id: 'centripetal', name: 'Circular motion', f: R`a_c=\frac{v^2}{r},\qquad \sum F_{\text{toward center}}=\frac{mv^2}{r}`, what: R`The net inward force needed to keep something on a circle. It isn't a new force: tension, gravity, normal force or friction supply it.`, when: R`Any circular path. If the speed also changes, there is a tangential acceleration too.` },
  ]},
  ]
},
math: {
  concepts: [
    { title: 'Integration is undoing a derivative', body: R`Look at the integrand and ask what derivative made it. u-sub undoes the chain rule, parts undoes the product rule, and trig identities rewrite powers into something you can undo.` },
    { title: 'Slice, add up, take the limit', body: R`Volume, mass, work and arc length are all the same move: cut the thing into thin slices you can measure, write one slice, integrate. Choose the slice direction so each slice is simple (one density, one lift distance, one radius).` },
    { title: 'Improper means a limit', body: R`An infinite bound or a blow-up inside the interval means replace it with a letter and take a limit. Check the whole interval for vertical asymptotes, not just the ends.` },
    { title: 'Parametric and polar are new ways to draw', body: R`Parametric: \(x\) and \(y\) both depend on \(t\), which adds a direction and a speed. Polar: distance \(r\) from the origin at angle \(\theta\). Negative \(r\) means go the opposite way. Use the models below to build intuition.` },
    { title: 'Series: does the sum settle?', body: R`A series converges if its partial sums approach a number. Use the divergence test first, then pick a test by shape: geometric, p-series, telescoping, ratio (factorials, powers), comparison (looks like something known), integral (a function you can integrate), alternating series (signs flip). Power series converge on an interval; always check the ends separately.` },
  ],
  groups: [
  { id: 'integ', title: 'Integration techniques', items: [
    { name: 'FTC part 1', f: R`\frac{d}{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)`, what: R`The derivative of an accumulation function.`, when: R`\(f\) continuous; don't forget the chain rule \(g'(x)\).` },
    { name: 'FTC part 2', f: R`\int_a^bf(x)\,dx=F(b)-F(a)`, what: R`Evaluate with any antiderivative.`, when: R`\(f\) continuous on all of \([a,b]\). With an asymptote inside, it's improper.` },
    { name: 'u-substitution', f: R`\int f(g(x))g'(x)\,dx=\int f(u)\,du`, what: R`Undoes the chain rule.`, when: R`For definite integrals, change the bounds to \(u\)-values (or switch back to \(x\)).` },
    { name: 'Integration by parts', f: R`\int u\,dv=uv-\int v\,du`, what: R`Undoes the product rule. Pick \(u\) by LIATE: log, inverse trig, algebraic, trig, exponential.`, when: R`For \(e^x\sin x\)-type integrals, do it twice and solve for the integral.` },
    { name: 'Odd function trick', f: R`\int_{-a}^af(x)\,dx=0\text{ if }f(-x)=-f(x)`, what: R`Symmetric bounds kill odd functions.`, when: R`Bounds must be symmetric and the integral must converge.` },
  ]},
  { id: 'trig', title: 'Trig integrals', items: [
    { name: 'Pythagorean identities', f: R`\sin^2x+\cos^2x=1,\qquad\tan^2x+1=\sec^2x`, what: R`Swap between powers.`, when: R`Always.` },
    { name: 'Half-angle', f: R`\sin^2x=\frac{1-\cos2x}{2},\qquad\cos^2x=\frac{1+\cos2x}{2}`, what: R`Lowers even powers.`, when: R`Use when both sin and cos powers are even.` },
    { name: 'Odd power of sin or cos', f: R`\sin^{2k+1}x=(1-\cos^2x)^k\sin x`, what: R`Save one factor, convert the rest, then \(u=\cos x\) (or swap roles).`, when: R`At least one of the powers is odd.` },
    { name: 'tan and sec powers', f: R`u=\tan x\ (\text{save }\sec^2x)\quad\text{or}\quad u=\sec x\ (\text{save }\sec x\tan x)`, what: R`Even power of sec: save \(\sec^2\). Odd power of tan: save \(\sec\tan\).`, when: R`Pick based on which power is even/odd.` },
    { name: 'Know these', f: R`\int\tan x\,dx=\ln|\sec x|,\qquad\int\sec x\,dx=\ln|\sec x+\tan x|`, what: R`The lecturer says to use the sec formula, not derive it.`, when: R`Plus \(C\).` },
  ]},
  { id: 'improper', title: 'Improper integrals and limits', items: [
    { name: 'Infinite bound', f: R`\int_a^\infty f\,dx=\lim_{b\to\infty}\int_a^bf\,dx`, what: R`Converges if the limit is a finite number.`, when: R`Split \(\int_{-\infty}^\infty\) into two pieces; both must converge.` },
    { name: 'Asymptote', f: R`\int_a^bf\,dx=\lim_{c\to a^+}\int_c^bf\,dx`, what: R`Same idea at a blow-up.`, when: R`Formula is for a blow-up at \(x=a\); at \(x=b\) use \(\lim_{c\to b^-}\int_a^c\). An asymptote in the middle: split there; both pieces must converge.` },
    { name: 'p-integrals', f: R`\int_1^\infty\frac{dx}{x^p}\text{ conv. iff }p>1;\quad\int_0^1\frac{dx}{x^p}\text{ conv. iff }p\lt 1`, what: R`Benchmarks for comparison.`, when: R`\(p\) constant.` },
    { id: 'lhopital', name: "L'Hôpital's rule", f: R`\lim\frac{f}{g}=\lim\frac{f'}{g'}`, what: R`Differentiate top and bottom separately.`, when: R`Only for \(\frac00\) or \(\frac\infty\infty\); check before each use. Rewrite \(0\cdot\infty\) and \(\infty-\infty\) as one fraction; for \(1^\infty,0^0,\infty^0\) take \(\ln\) first. If \(\lim\frac{f'}{g'}\) doesn't exist, the rule tells you nothing.` },
  ]},
  { id: 'volumes', title: 'Volumes, mass and work', items: [
    { name: 'Disk / washer', f: R`V=\pi\int_a^b\left(R_{out}^2-R_{in}^2\right)dx`, what: R`Slices perpendicular to the axis.`, when: R`Radii measured from the axis of rotation, e.g. \(\sqrt x+1\) for \(y=-1\). If the axis cuts through the region, split it. Integrate along the axis: \(dx\) for a horizontal axis, \(dy\) for a vertical one.` },
    { name: 'Shells', f: R`V=2\pi\int_a^b(\text{radius})(\text{height})\,dx`, what: R`Strips parallel to the axis.`, when: R`Radius = distance from the strip to the axis, e.g. \(x+1\) for \(x=-1\). Integrate across the axis: \(dx\) for a vertical axis, \(dy\) for a horizontal one.` },
    { name: 'Known cross-sections', f: R`V=\int_a^bA(x)\,dx`, what: R`Area of one slice, integrated.`, when: R`Slices perpendicular to the direction you integrate.` },
    { name: 'Mass', f: R`m=\int\rho\,dV`, what: R`Density times slice volume.`, when: R`Slice so the density is constant on each slice: \(\rho(x)\) means slice in \(x\), \(\rho(y)\) in \(y\).` },
    { name: 'Pumping work', f: R`W=\int\rho g\,A(y)\,(\text{lift distance})\,dy`, what: R`Weight of a slab times how far it goes.`, when: R`Lift distance is from the slab to where it's pumped to (the top, or a spout above it). Fix where \(y=0\) is first. Bounds cover only where the liquid is. If \(\rho\) is a weight density (lb/ft³), drop \(g\).` },
  ]},
  { id: 'arc', title: 'Arc length, parametric and polar', items: [
    { name: 'Arc length of a graph', f: R`L=\int_a^b\sqrt{1+f'(x)^2}\,dx`, what: R`Length of the curve.`, when: R`\(f'\) continuous. Look for \(1+f'^2\) being a perfect square.` },
    { name: 'Arc length function', f: R`s(z)=\int_0^z\sqrt{1+f'(x)^2}\,dx,\quad s'(z)=\sqrt{1+f'(z)^2}`, what: R`FTC 1 gives derivatives for Taylor polynomials.`, when: R`Same as above.` },
    { name: 'Parametric arc length', f: R`L=\int_\alpha^\beta\sqrt{x'(t)^2+y'(t)^2}\,dt`, what: R`Speed integrated over time.`, when: R`Curve traced once (no backtracking) on \([\alpha,\beta]\).` },
    { name: 'Parametric slope', f: R`\frac{dy}{dx}=\frac{dy/dt}{dx/dt}`, what: R`Tangent slope.`, when: R`\(\frac{dx}{dt}\ne0\). Horizontal tangent: \(\frac{dy}{dt}=0\) with \(\frac{dx}{dt}\ne0\). Vertical: \(\frac{dx}{dt}=0\) with \(\frac{dy}{dt}\ne0\). Both zero: take a limit.` },
    { name: 'Segment and circle', f: R`(x_0,y_0)+t(\Delta x,\Delta y),\ 0\le t\le1;\qquad(h+r\cos\omega t,\ k+r\sin\omega t)`, what: R`Standard parametrizations.`, when: R`Circle goes counterclockwise; use \(-\sin\) (or swap) for clockwise.` },
    { name: 'Polar to Cartesian', f: R`x=r\cos\theta,\ y=r\sin\theta,\ r^2=x^2+y^2`, what: R`Multiply through by \(r\) to convert.`, when: R`Negative \(r\) points the opposite way.` },
    { name: 'Polar area', f: R`A=\frac12\int_\alpha^\beta r^2\,d\theta`, what: R`Area swept out.`, when: R`The curve is traced once on \([\alpha,\beta]\). Between curves: \(\frac12\int_\alpha^\beta(r_{out}^2-r_{in}^2)\,d\theta\). Find intersections, and watch for the origin.` },
    { name: 'Standard polar curves', f: R`r=2a\cos\theta,\ r=a(1+\cos\theta),\ r=a\cos(n\theta)`, what: R`Circle, cardioid, rose.`, when: R`Rose: \(n\) petals if \(n\) odd, \(2n\) if even. One full trace takes \(\pi\) (odd) or \(2\pi\) (even).` },
  ]},
  { id: 'series', title: 'Sequences and series', items: [
    { name: 'Geometric series', f: R`\sum_{k=0}^\infty ar^k=\frac{a}{1-r}`, what: R`First term over one minus ratio.`, when: R`Only when \(|r|\lt 1\); diverges otherwise.` },
    { name: 'p-series', f: R`\sum\frac1{k^p}`, what: R`Benchmark.`, when: R`Converges iff \(p>1\).` },
    { name: 'Divergence test', f: R`\lim a_k\ne0\Rightarrow\sum a_k\text{ diverges}`, what: R`Check first.`, when: R`One way only: \(a_k\to0\) proves nothing.` },
    { name: 'Integral test', f: R`\sum_{k=1}^\infty a_k\ \text{and}\ \int_1^\infty f(x)\,dx`, what: R`Both converge or both diverge. The values are not equal.`, when: R`\(f\) positive, continuous, decreasing (eventually is enough), \(f(k)=a_k\).` },
    { name: 'Ratio test', f: R`\rho=\lim\left|\frac{a_{k+1}}{a_k}\right|`, what: R`\(\rho\lt 1\) converges absolutely; \(\rho>1\) (or \(\infty\)) diverges.`, when: R`\(\rho=1\) tells you nothing. Best with factorials and powers.` },
    { name: 'Comparison / limit comparison', f: R`0\le a_k\le b_k;\qquad\lim\frac{a_k}{b_k}=c,\ 0\lt c\lt\infty`, what: R`Behaves like a known series.`, when: R`Positive terms. Smaller than convergent converges; bigger than divergent diverges.` },
    { name: 'Alternating series test', f: R`\sum(-1)^kb_k`, what: R`Converges.`, when: R`\(b_k\) positive, decreasing, \(b_k\to0\).` },
    { name: 'Monotone convergence', f: R`\text{bounded}+\text{monotonic}\Rightarrow\text{converges}`, what: R`For sequences.`, when: R`Need both.` },
  ]},
  { id: 'power', title: 'Power series and Taylor', items: [
    { name: 'Radius of convergence', f: R`\lim_{k\to\infty}\left|\frac{a_{k+1}(x-c)^{k+1}}{a_k(x-c)^k}\right|\lt 1\ \Rightarrow\ |x-c|\lt R`, what: R`Ratio test on the whole term, \(x\) included. It gives the open interval \(c-R\lt x\lt c+R\).`, when: R`Always test both endpoints separately. Each can converge or diverge, so the interval may be open, closed or half-open. \(R\) can be \(0\) or \(\infty\).` },
    { name: 'Building from geometric', f: R`\frac1{1-u}=\sum_{n=0}^\infty u^n`, what: R`Substitute, multiply by \(x^m\), differentiate or integrate.`, when: R`\(|u|\lt 1\). The radius stays the same when you integrate or differentiate, but endpoints can change, so recheck them. Integrating adds a constant: plug in the center to find it.` },
    { name: 'Taylor polynomial', f: R`p_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k`, what: R`Best polynomial near \(a\).`, when: R`\(f\) has \(n\) derivatives at \(a\). Good near \(a\), worse far away.` },
    { name: 'Know these series', f: R`e^x=\sum_{k=0}^\infty\frac{x^k}{k!},\qquad\sin x=\sum_{k=0}^\infty\frac{(-1)^kx^{2k+1}}{(2k+1)!},\qquad\cos x=\sum_{k=0}^\infty\frac{(-1)^kx^{2k}}{(2k)!}`, what: R`Plus \(\ln(1+x)=\sum_{k\ge1}\frac{(-1)^{k+1}x^k}{k}\).`, when: R`\(e^x,\sin,\cos\): all \(x\). \(\ln(1+x)\): \(-1\lt x\le1\).` },
  ]},
  ]
}
};
})();

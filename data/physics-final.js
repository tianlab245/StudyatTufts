/* Final exam multiple choice practice: 5 versions of 8 new questions each, in the format of
   Spring 2025 exam 3 and Practice exam 3 (mix of earlier units and rotation). Generated, so
   they are not counted in the progress bars. */
(function () {
if (!window.STUDY) return;
STUDY.physicsFinal = {
 "versions": [
  {
   "id": "1",
   "name": "Version 1",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q1",
     "q": "<p>A pendulum swings back and forth. When the bob is at the <b>lowest point</b> of its swing, moving to the right, the string breaks. Which path is closest to what the bob does from that instant on? (Ignore air resistance.)</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 260\" role=\"img\" aria-label=\"A pendulum bob at the lowest point of its swing moving right, with five numbered dashed paths drawn from it\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv1q1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"80.0\" y1=\"30.0\" x2=\"180.0\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"80.0\" y1=\"30.0\" x2=\"88.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"30.0\" x2=\"100.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"30.0\" x2=\"112.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"30.0\" x2=\"124.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"30.0\" x2=\"136.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"30.0\" x2=\"148.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"30.0\" x2=\"160.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"30.0\" x2=\"172.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"30.0\" x2=\"184.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><path d=\"M52.9,121.9 A120,120 0 0 0 207.1,121.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"3 4\"/><line x1=\"130.0\" y1=\"30.0\" x2=\"130.0\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"130.0\" cy=\"150.0\" r=\"7.0\" fill=\"currentColor\"/><line x1=\"55.0\" y1=\"120.0\" x2=\"95.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ah-fv1q1)\"/><text x=\"75.0\" y=\"112.0\" text-anchor=\"middle\" fill=\"currentColor\" font-style=\"italic\">v</text><text x=\"90.0\" y=\"174.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">string breaks here</text><line x1=\"130.0\" y1=\"160.0\" x2=\"130.0\" y2=\"245.0\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv1q1)\"/><text x=\"118.0\" y=\"242.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">1</text><line x1=\"140.0\" y1=\"150.0\" x2=\"330.0\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv1q1)\"/><text x=\"340.0\" y=\"155.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">2</text><path d=\"M138.0,153.0 Q 240.0,155.0 295.0,240.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv1q1)\"/><text x=\"305.0\" y=\"248.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">3</text><path d=\"M134.0,150.0 A120,120 0 0 0 224.6,103.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv1q1)\"/><text x=\"232.6\" y=\"97.9\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">4</text><line x1=\"138.0\" y1=\"142.0\" x2=\"250.0\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv1q1)\"/><text x=\"258.0\" y=\"38.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">5</text></svg></figure>",
     "choices": [
      "Path 1",
      "Path 2",
      "Path 3",
      "Path 4",
      "Path 5"
     ],
     "correct": 2,
     "ans": "Path 3: it leaves horizontally and curves down like a projectile.",
     "sol": "<p>Once the string breaks, the only force on the bob is gravity. At the lowest point its velocity is horizontal (to the right), so it starts out moving horizontally and then curves downward, like a ball rolled off a table. That is path 3.</p><p>Path 4 would need the string to keep pulling it toward the pivot. Path 2 would need no gravity. Path 1 ignores the speed it already has.</p>",
     "formulas": [
      "forces/projectiles",
      "forces/centripetal"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q2",
     "q": "<p>A car of mass 2,000 kg moving east at 15 m/s runs into a parked car of mass 1,000 kg. The two cars lock together. What is their speed just after the collision? (Friction with the road is much smaller than the forces of the collision.)</p>",
     "choices": [
      "7.5 m/s",
      "10 m/s",
      "12.5 m/s",
      "15 m/s",
      "20 m/s"
     ],
     "correct": 1,
     "ans": "10 m/s",
     "sol": "<p>Momentum is conserved in the collision: \\((2000)(15)=(2000+1000)v\\), so \\(v=30000/3000=10\\) m/s.</p>",
     "formulas": [
      "work/momentum-conservation"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q3",
     "q": "<p>A cart starts from rest and speeds up at a constant 2 m/s<sup>2</sup> for 5 s. Then it coasts at constant speed for another 5 s. How far does it travel in the 10 s?</p>",
     "choices": [
      "75 m",
      "100 m",
      "125 m",
      "150 m",
      "200 m"
     ],
     "correct": 0,
     "ans": "75 m",
     "sol": "<p>First 5 s: \\(d=\\tfrac12at^2=\\tfrac12(2)(5)^2=25\\) m, and it ends at \\(v=at=10\\) m/s.</p><p>Next 5 s: \\(d=vt=(10)(5)=50\\) m. Total: 75 m.</p>",
     "formulas": [
      "forces/kinematics"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q4",
     "q": "<p>Two blocks sit at rest on frictionless ice. One has mass \\(m\\) and the other \\(4m\\). You push each one with the same constant horizontal force \\(F\\) over the same distance \\(d\\). How do their kinetic energies and momenta compare when you stop pushing?</p>",
     "choices": [
      "Same kinetic energy; the heavier block has 4 times the momentum.",
      "Same kinetic energy and same momentum.",
      "The heavier block has 4 times the kinetic energy; same momentum.",
      "The lighter block has 4 times the kinetic energy; same momentum.",
      "Same kinetic energy; the heavier block has twice the momentum."
     ],
     "correct": 4,
     "ans": "Same kinetic energy; the heavier block has twice the momentum.",
     "sol": "<p>Same force over the same distance means the same work, \\(W=Fd\\), so both get the same kinetic energy \\(K\\).</p><p>Momentum and kinetic energy are linked by \\(p=\\sqrt{2mK}\\). With the same \\(K\\), four times the mass gives \\(\\sqrt4=2\\) times the momentum. (The heavier block also takes longer to cover \\(d\\), so the force acts on it for longer: more impulse.)</p>",
     "formulas": [
      "work/work-energy-theorem",
      "work/k-and-p"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q7",
     "q": "<p>A uniform plank of mass \\(M\\) and length \\(L\\) rests on two supports: one at its left end, and one a distance \\(L/4\\) from its right end, as shown. How large is the upward force from the right-hand support?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 150\" role=\"img\" aria-label=\"A uniform plank resting on a support at its left end and on a second support one quarter of its length from its right end\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv1q5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><rect x=\"40.0\" y=\"90.0\" width=\"320.0\" height=\"14.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M42.0,104.0 L28.0,129.2 L56.0,129.2 z\" fill=\"currentColor\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M280.0,104.0 L266.0,129.2 L294.0,129.2 z\" fill=\"currentColor\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"20.0\" y1=\"130.0\" x2=\"380.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20.0\" y1=\"130.0\" x2=\"12.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"130.0\" x2=\"24.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"44.0\" y1=\"130.0\" x2=\"36.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"56.0\" y1=\"130.0\" x2=\"48.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"68.0\" y1=\"130.0\" x2=\"60.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"130.0\" x2=\"72.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"130.0\" x2=\"84.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"130.0\" x2=\"96.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"130.0\" x2=\"108.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"130.0\" x2=\"120.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"130.0\" x2=\"132.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"130.0\" x2=\"144.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"130.0\" x2=\"156.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"130.0\" x2=\"168.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"188.0\" y1=\"130.0\" x2=\"180.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"130.0\" x2=\"192.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"212.0\" y1=\"130.0\" x2=\"204.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"130.0\" x2=\"216.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236.0\" y1=\"130.0\" x2=\"228.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"248.0\" y1=\"130.0\" x2=\"240.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"260.0\" y1=\"130.0\" x2=\"252.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"272.0\" y1=\"130.0\" x2=\"264.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"130.0\" x2=\"276.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"130.0\" x2=\"288.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"308.0\" y1=\"130.0\" x2=\"300.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"320.0\" y1=\"130.0\" x2=\"312.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"332.0\" y1=\"130.0\" x2=\"324.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"344.0\" y1=\"130.0\" x2=\"336.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"356.0\" y1=\"130.0\" x2=\"348.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"368.0\" y1=\"130.0\" x2=\"360.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"280.0\" y1=\"76.0\" x2=\"280.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"360.0\" y1=\"76.0\" x2=\"360.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"68.0\" x2=\"280.0\" y2=\"68.0\" stroke=\"currentColor\" stroke-width=\"1.2\" marker-end=\"url(#ah-fv1q5)\"/><line x1=\"340.0\" y1=\"68.0\" x2=\"360.0\" y2=\"68.0\" stroke=\"currentColor\" stroke-width=\"1.2\" marker-end=\"url(#ah-fv1q5)\"/><text x=\"320.0\" y=\"73.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-style=\"italic\">L/4</text><text x=\"140.0\" y=\"66.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">uniform plank, mass M, length L</text></svg></figure>",
     "choices": [
      "\\(\\tfrac14Mg\\)",
      "\\(\\tfrac13Mg\\)",
      "\\(\\tfrac12Mg\\)",
      "\\(\\tfrac23Mg\\)",
      "\\(\\tfrac34Mg\\)"
     ],
     "correct": 3,
     "ans": "\\(\\tfrac23Mg\\)",
     "sol": "<p>Take torques about the left support. The weight \\(Mg\\) acts at the middle, \\(L/2\\) from it. The right support is at \\(3L/4\\).</p><p>\\(N_R\\cdot\\tfrac34L=Mg\\cdot\\tfrac12L\\), so \\(N_R=\\tfrac23Mg\\). (The left support then carries the other \\(\\tfrac13Mg\\).)</p>",
     "formulas": [
      "torque/static-equilibrium",
      "torque/torque"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q6",
     "q": "<p>A 2 kg cart and a 1 kg cart move along a frictionless track. There are no springs or explosives involved, so no stored energy is released. Which of these collisions could actually happen? Answer E if none could.</p><table class=\"ftab\"><thead><tr><th>Case</th><th>Before</th><th>After</th></tr></thead><tbody><tr><th>A</th><td>2 kg at 3 m/s right; 1 kg at rest</td><td>2 kg at 2 m/s right; 1 kg at 3 m/s right</td></tr><tr><th>B</th><td>2 kg at 3 m/s right; 1 kg at rest</td><td>2 kg at 1 m/s right; 1 kg at 4 m/s right</td></tr><tr><th>C</th><td>2 kg at 3 m/s right; 1 kg at rest</td><td>2 kg at rest; 1 kg at 6 m/s right</td></tr><tr><th>D</th><td>2 kg at 1 m/s right; 1 kg at 1 m/s left</td><td>stuck together and at rest</td></tr></tbody></table>",
     "choices": [
      "Case A",
      "Case B",
      "Case C",
      "Case D",
      "None of them could happen."
     ],
     "correct": 1,
     "ans": "Case B",
     "sol": "<p>Check momentum (right positive), then kinetic energy, which can stay the same or drop but can't rise here.</p><ul><li><b>A:</b> \\(p\\) before \\(=6\\), after \\(=4+3=7\\). Momentum not conserved.</li><li><b>B:</b> \\(p\\): \\(6=2+4\\). KE: \\(9\\) J before, \\(1+8=9\\) J after. Both work (an elastic collision).</li><li><b>C:</b> \\(p\\): \\(6=6\\), but KE goes from 9 J to 18 J. Impossible with no energy source.</li><li><b>D:</b> \\(p\\) before \\(=2-1=1\\), after \\(=0\\). Momentum not conserved.</li></ul>",
     "formulas": [
      "work/momentum-conservation",
      "work/energy-with-friction"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q6",
     "q": "<p>A solid ball and a hollow ball have the same mass and the same radius. Both roll without slipping across the floor at the same speed, then roll up the same ramp. Which goes higher before it stops?</p>",
     "choices": [
      "The hollow ball goes higher.",
      "The solid ball goes higher.",
      "They reach the same height.",
      "They reach the same height, but the solid ball gets there first.",
      "There is not enough information to say."
     ],
     "correct": 0,
     "ans": "The hollow ball goes higher.",
     "sol": "<p>All the kinetic energy turns into height: \\(Mgh=K\\).</p><p>Solid ball: \\(K=\\tfrac12Mv^2+\\tfrac12\\cdot\\tfrac25MR^2\\omega^2=0.7Mv^2\\). Hollow ball: \\(K=\\tfrac12Mv^2+\\tfrac12\\cdot\\tfrac23MR^2\\omega^2=\\tfrac56Mv^2\\approx0.83Mv^2\\).</p><p>At the same speed the hollow ball carries more total kinetic energy (more of its mass is far from the center), so it climbs higher.</p>",
     "formulas": [
      "rotenergy/rolling-kinetic-energy",
      "inertia/common-shapes"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q8",
     "q": "<p>A figure skater spins at 2 revolutions per second with arms out, with moment of inertia 3.0 kg·m<sup>2</sup>. She pulls her arms in, and her moment of inertia drops to 1.0 kg·m<sup>2</sup>. Friction with the ice is negligible. What is her new spin rate, and what happens to her rotational kinetic energy?</p>",
     "choices": [
      "2/3 rev/s; the kinetic energy drops to a third.",
      "6 rev/s; the kinetic energy stays the same.",
      "6 rev/s; the kinetic energy becomes 9 times as large.",
      "6 rev/s; the kinetic energy becomes 3 times as large.",
      "18 rev/s; the kinetic energy stays the same."
     ],
     "correct": 3,
     "ans": "6 rev/s; the kinetic energy becomes 3 times as large.",
     "sol": "<p>No outside torque, so \\(L=I\\omega\\) stays the same: \\((3.0)(2)=(1.0)\\omega\\), so \\(\\omega=6\\) rev/s.</p><p>\\(K=\\tfrac12I\\omega^2=\\dfrac{L^2}{2I}\\). Same \\(L\\), a third of the \\(I\\), so \\(K\\) triples. The extra energy comes from the work her muscles do pulling her arms in.</p>",
     "formulas": [
      "angmom/conservation",
      "rotenergy/rotational-kinetic-energy"
     ]
    }
   ]
  },
  {
   "id": "2",
   "name": "Version 2",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q4",
     "q": "<p>A ball is thrown at an angle and follows the path shown. Air resistance is negligible. At the highest point of its path, which describes its velocity and its acceleration?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 230\" role=\"img\" aria-label=\"The dashed curved path of a thrown ball with the ball shown at the highest point\" style=\"width:100%;max-width:380px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv2q1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"20.0\" y1=\"210.0\" x2=\"360.0\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20.0\" y1=\"210.0\" x2=\"12.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"210.0\" x2=\"24.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"44.0\" y1=\"210.0\" x2=\"36.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"56.0\" y1=\"210.0\" x2=\"48.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"68.0\" y1=\"210.0\" x2=\"60.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"210.0\" x2=\"72.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"210.0\" x2=\"84.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"210.0\" x2=\"96.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"210.0\" x2=\"108.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"210.0\" x2=\"120.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"210.0\" x2=\"132.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"210.0\" x2=\"144.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"210.0\" x2=\"156.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"210.0\" x2=\"168.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"188.0\" y1=\"210.0\" x2=\"180.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"210.0\" x2=\"192.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"212.0\" y1=\"210.0\" x2=\"204.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"210.0\" x2=\"216.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236.0\" y1=\"210.0\" x2=\"228.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"248.0\" y1=\"210.0\" x2=\"240.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"260.0\" y1=\"210.0\" x2=\"252.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"272.0\" y1=\"210.0\" x2=\"264.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"210.0\" x2=\"276.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"210.0\" x2=\"288.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"308.0\" y1=\"210.0\" x2=\"300.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"320.0\" y1=\"210.0\" x2=\"312.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"332.0\" y1=\"210.0\" x2=\"324.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"344.0\" y1=\"210.0\" x2=\"336.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"356.0\" y1=\"210.0\" x2=\"348.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><path d=\"M40,208 Q190,-80 340,208\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"5 5\"/><circle cx=\"190.0\" cy=\"65.0\" r=\"8.0\" fill=\"currentColor\"/><text x=\"190.0\" y=\"48.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">highest point</text></svg></figure>",
     "choices": [
      "Velocity horizontal; acceleration zero.",
      "Velocity zero; acceleration straight down.",
      "Velocity horizontal; acceleration straight down.",
      "Velocity horizontal; acceleration horizontal.",
      "Velocity zero; acceleration zero."
     ],
     "correct": 2,
     "ans": "Velocity horizontal; acceleration straight down.",
     "sol": "<p>At the top the vertical part of the velocity is zero, but the horizontal part never changed, so the velocity is horizontal (not zero).</p><p>The only force is gravity the whole time, so the acceleration is \\(g\\) straight down everywhere on the path, including at the top.</p>",
     "formulas": [
      "forces/projectiles"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q2",
     "q": "<p>A 0.5 kg ball moving at 4 m/s hits a wall head-on and bounces straight back at 4 m/s. What is the size of the impulse the wall gives the ball?</p>",
     "choices": [
      "0 N·s",
      "1 N·s",
      "2 N·s",
      "3 N·s",
      "4 N·s"
     ],
     "correct": 4,
     "ans": "4 N·s",
     "sol": "<p>Impulse equals the change in momentum. Taking the incoming direction as positive: \\(\\Delta p=m(v_f-v_i)=0.5(-4-4)=-4\\) N·s, so its size is 4 N·s.</p><p>0 N·s forgets that velocity is a vector; 2 N·s only counts stopping the ball, not sending it back.</p>",
     "formulas": [
      "work/impulse"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q3",
     "q": "<p>A box sliding across the floor slows down at a constant rate, from 6 m/s to a stop in 3 s. How far does it slide in that time?</p>",
     "choices": [
      "6 m",
      "9 m",
      "12 m",
      "18 m",
      "27 m"
     ],
     "correct": 1,
     "ans": "9 m",
     "sol": "<p>With constant deceleration the average velocity is \\((6+0)/2=3\\) m/s, so \\(d=(3)(3)=9\\) m.</p><p>Same answer from \\(a=-2\\) m/s<sup>2</sup> and \\(d=v_0t+\\tfrac12at^2=18-9=9\\) m.</p>",
     "formulas": [
      "forces/kinematics"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q2",
     "q": "<p>A heavy box sits at rest on the floor. You push on it horizontally, but it doesn't move. You push a bit harder, and it still doesn't move. What happened to the friction force from the floor on the box?</p>",
     "choices": [
      "It increased, and it is still equal to your push.",
      "It stayed the same, equal to \\(\\mu_sN\\) the whole time.",
      "It decreased.",
      "It is zero, because the box isn't moving.",
      "It is now greater than your push."
     ],
     "correct": 0,
     "ans": "It increased, and it is still equal to your push.",
     "sol": "<p>The box stays at rest, so the net horizontal force is zero: static friction exactly matches your push. Push harder and static friction grows to match, up to its maximum \\(\\mu_sN\\). Only when your push exceeds \\(\\mu_sN\\) does the box start to slide.</p>",
     "formulas": [
      "forces/friction"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q7",
     "q": "<p>A uniform beam of mass \\(M\\) is hinged to a wall and held level by a cable from its far end up to the wall. In case I the cable makes 30° with the beam; in case II it makes 60°. In which case is the tension in the cable greater, and by how much?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" role=\"img\" aria-label=\"Two cases of a uniform beam hinged to a wall and held level by a cable from its far end to the wall, at 30 degrees in case I and 60 degrees in case II\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv2q5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"40.0\" y1=\"20.0\" x2=\"40.0\" y2=\"215.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40.0\" y1=\"20.0\" x2=\"32.0\" y2=\"28.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"32.0\" x2=\"32.0\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"44.0\" x2=\"32.0\" y2=\"52.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"56.0\" x2=\"32.0\" y2=\"64.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"68.0\" x2=\"32.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"80.0\" x2=\"32.0\" y2=\"88.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"92.0\" x2=\"32.0\" y2=\"100.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"104.0\" x2=\"32.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"116.0\" x2=\"32.0\" y2=\"124.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"128.0\" x2=\"32.0\" y2=\"136.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"140.0\" x2=\"32.0\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"152.0\" x2=\"32.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"164.0\" x2=\"32.0\" y2=\"172.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"176.0\" x2=\"32.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"188.0\" x2=\"32.0\" y2=\"196.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"200.0\" x2=\"32.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"212.0\" x2=\"32.0\" y2=\"220.0\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"40.0\" y=\"194.0\" width=\"110.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"43.0\" cy=\"200.0\" r=\"4.0\" fill=\"currentColor\"/><line x1=\"150.0\" y1=\"194.0\" x2=\"40.0\" y2=\"136.5\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"40.0\" cy=\"136.5\" r=\"3.0\" fill=\"currentColor\"/><path d=\"M124.0,194.0 A26,26 0 0 1 127.5,181.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"106.0\" y=\"184.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">30°</text><text x=\"95.0\" y=\"230.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">I</text><line x1=\"240.0\" y1=\"20.0\" x2=\"240.0\" y2=\"215.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"240.0\" y1=\"20.0\" x2=\"232.0\" y2=\"28.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"32.0\" x2=\"232.0\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"44.0\" x2=\"232.0\" y2=\"52.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"56.0\" x2=\"232.0\" y2=\"64.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"68.0\" x2=\"232.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"80.0\" x2=\"232.0\" y2=\"88.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"92.0\" x2=\"232.0\" y2=\"100.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"104.0\" x2=\"232.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"116.0\" x2=\"232.0\" y2=\"124.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"128.0\" x2=\"232.0\" y2=\"136.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"140.0\" x2=\"232.0\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"152.0\" x2=\"232.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"164.0\" x2=\"232.0\" y2=\"172.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"176.0\" x2=\"232.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"188.0\" x2=\"232.0\" y2=\"196.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"200.0\" x2=\"232.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"212.0\" x2=\"232.0\" y2=\"220.0\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"240.0\" y=\"194.0\" width=\"110.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"243.0\" cy=\"200.0\" r=\"4.0\" fill=\"currentColor\"/><line x1=\"350.0\" y1=\"194.0\" x2=\"240.0\" y2=\"9.5\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"240.0\" cy=\"9.5\" r=\"3.0\" fill=\"currentColor\"/><path d=\"M324.0,194.0 A26,26 0 0 1 337.0,171.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"306.0\" y=\"174.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">60°</text><text x=\"295.0\" y=\"230.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">II</text></svg></figure>",
     "choices": [
      "The tension is the same in both cases.",
      "II is greater, by a factor of 2.",
      "I is greater, by a factor of 2.",
      "I is greater, by a factor of \\(\\sqrt3\\) (about 1.7).",
      "II is greater, by a factor of \\(\\sqrt3\\) (about 1.7)."
     ],
     "correct": 3,
     "ans": "I is greater, by a factor of \\(\\sqrt3\\).",
     "sol": "<p>Torques about the hinge. The weight acts at \\(L/2\\); only the vertical part of the tension, \\(T\\sin\\theta\\), makes a torque about the hinge, at distance \\(L\\):</p><p>\\(T\\sin\\theta\\cdot L=Mg\\cdot\\tfrac L2\\), so \\(T=\\dfrac{Mg}{2\\sin\\theta}\\).</p><p>Case I: \\(T=\\dfrac{Mg}{2(1/2)}=Mg\\). Case II: \\(T=\\dfrac{Mg}{2(\\sqrt3/2)}=\\dfrac{Mg}{\\sqrt3}\\). The ratio is \\(\\sqrt3\\), with the shallower cable pulling harder.</p>",
     "formulas": [
      "torque/static-equilibrium",
      "torque/torque"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q3",
     "q": "<p>You drop a ball from rest. It falls, bounces off the floor without losing any speed, and rises again. Taking <b>up as positive</b>, which graph best shows the ball's velocity from the moment you let go?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 250\" role=\"img\" aria-label=\"Five small graphs of velocity against time, labeled Graph 1 to Graph 5\" style=\"width:100%;max-width:480px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv2q6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"30.0\" y1=\"60.0\" x2=\"130.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"30.0\" y1=\"21.0\" x2=\"30.0\" y2=\"99.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"24.0\" y=\"29.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">v</text><text x=\"142.0\" y=\"64.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">t</text><path d=\"M30.0,60.0 L70.0,28.5 L70.0,60.0 L110.0,28.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"117.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-size=\"13\">Graph 1</text><line x1=\"170.0\" y1=\"60.0\" x2=\"270.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"170.0\" y1=\"21.0\" x2=\"170.0\" y2=\"99.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"164.0\" y=\"29.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">v</text><text x=\"282.0\" y=\"64.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">t</text><path d=\"M170.0,60.0 L210.0,91.5 L270.0,44.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"220.0\" y=\"117.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-size=\"13\">Graph 2</text><line x1=\"310.0\" y1=\"60.0\" x2=\"410.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"310.0\" y1=\"21.0\" x2=\"310.0\" y2=\"99.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"304.0\" y=\"29.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">v</text><text x=\"422.0\" y=\"64.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">t</text><path d=\"M310.0,60.0 L350.0,91.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M350.0,28.5 L410.0,75.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"350.0\" y1=\"91.5\" x2=\"350.0\" y2=\"28.5\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text x=\"360.0\" y=\"117.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-size=\"13\">Graph 3</text><line x1=\"100.0\" y1=\"185.0\" x2=\"200.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"100.0\" y1=\"146.0\" x2=\"100.0\" y2=\"224.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"94.0\" y=\"154.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">v</text><text x=\"212.0\" y=\"189.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">t</text><path d=\"M100.0,185.0 L140.0,216.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M140.0,185.0 L200.0,185.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"140.0\" y1=\"216.5\" x2=\"140.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text x=\"150.0\" y=\"242.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-size=\"13\">Graph 4</text><line x1=\"240.0\" y1=\"185.0\" x2=\"340.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"240.0\" y1=\"146.0\" x2=\"240.0\" y2=\"224.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"234.0\" y=\"154.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">v</text><text x=\"352.0\" y=\"189.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\" font-style=\"italic\">t</text><path d=\"M240.0,206.0 L280.0,206.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M280.0,164.0 L340.0,164.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"280.0\" y1=\"206.0\" x2=\"280.0\" y2=\"164.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text x=\"290.0\" y=\"242.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-size=\"13\">Graph 5</text></svg></figure>",
     "choices": [
      "Graph 1",
      "Graph 2",
      "Graph 3",
      "Graph 4",
      "Graph 5"
     ],
     "correct": 2,
     "ans": "Graph 3",
     "sol": "<p>While falling, \\(v\\) starts at 0 and becomes more and more negative at a steady rate (slope \\(-g\\)). At the bounce it suddenly flips from \\(-v\\) to \\(+v\\). On the way up it again decreases at the same slope, passing through zero at the top. That is graph 3.</p><p>Graph 1 shows speed, not velocity. Graph 2 has no sudden bounce and a changed slope. Graph 4 is a ball that doesn't bounce. Graph 5 has constant velocity, ignoring gravity.</p>",
     "formulas": [
      "forces/kinematics"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q8",
     "q": "<p>A block of mass \\(m\\) hangs from a light string wrapped around a pulley that is a uniform disk of mass \\(M\\) and radius \\(R\\) (\\(I=\\tfrac12MR^2\\)), on a frictionless axle. The block and the pulley have the <b>same mass</b>, \\(m=M\\). The block is released from rest. What is its acceleration?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 230\" role=\"img\" aria-label=\"A uniform disk pulley of mass M and radius R on a fixed axle, with a block of mass m hanging from a string wrapped around it\" style=\"width:100%;max-width:300px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv2q7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"110.0\" y1=\"18.0\" x2=\"190.0\" y2=\"18.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"110.0\" y1=\"18.0\" x2=\"118.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"122.0\" y1=\"18.0\" x2=\"130.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"134.0\" y1=\"18.0\" x2=\"142.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"146.0\" y1=\"18.0\" x2=\"154.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"158.0\" y1=\"18.0\" x2=\"166.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"170.0\" y1=\"18.0\" x2=\"178.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"182.0\" y1=\"18.0\" x2=\"190.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"150.0\" y1=\"18.0\" x2=\"150.0\" y2=\"80.0\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"150.0\" cy=\"80.0\" r=\"45.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"150.0\" cy=\"80.0\" r=\"4.0\" fill=\"currentColor\"/><line x1=\"195.0\" y1=\"80.0\" x2=\"195.0\" y2=\"175.0\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"173.0\" y=\"175.0\" width=\"44.0\" height=\"40.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"195.0\" y=\"200.0\" text-anchor=\"middle\" fill=\"currentColor\" font-style=\"italic\">m</text><text x=\"95.0\" y=\"84.0\" text-anchor=\"end\" fill=\"currentColor\" font-style=\"italic\">M</text><line x1=\"150.0\" y1=\"80.0\" x2=\"118.5\" y2=\"111.5\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"136.0\" y=\"114.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-style=\"italic\">R</text></svg></figure>",
     "choices": [
      "0",
      "\\(g/3\\)",
      "\\(g/2\\)",
      "\\(2g/3\\)",
      "\\(g\\)"
     ],
     "correct": 3,
     "ans": "\\(2g/3\\)",
     "sol": "<p>Block: \\(mg-T=ma\\). Pulley: \\(TR=I\\alpha=\\tfrac12MR^2\\cdot\\dfrac aR\\), so \\(T=\\tfrac12Ma\\).</p><p>Add them: \\(mg=(m+\\tfrac12M)a\\). With \\(m=M\\): \\(a=\\dfrac{g}{1.5}=\\tfrac23g\\).</p>",
     "formulas": [
      "torque/newton-for-rotation",
      "forces/second-law"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q5",
     "q": "<p>A disk spins at angular speed \\(\\omega\\) on a frictionless axle. An identical disk, not spinning, is dropped onto it from directly above, and friction between them makes them spin together. What is their final angular speed, and how does the total kinetic energy compare with before?</p>",
     "choices": [
      "\\(\\omega/2\\); the kinetic energy stays the same.",
      "\\(\\omega/4\\); a quarter of the kinetic energy is left.",
      "\\(\\omega\\); half the kinetic energy is left.",
      "\\(\\omega/2\\); a quarter of the kinetic energy is left.",
      "\\(\\omega/2\\); half the kinetic energy is left."
     ],
     "correct": 4,
     "ans": "\\(\\omega/2\\); half the kinetic energy is left.",
     "sol": "<p>Angular momentum is conserved (no outside torque on the axle): \\(I\\omega=(2I)\\omega_f\\), so \\(\\omega_f=\\omega/2\\).</p><p>\\(K_f=\\tfrac12(2I)(\\omega/2)^2=\\tfrac14I\\omega^2\\), which is half of \\(K_i=\\tfrac12I\\omega^2\\). The rest went to heat from the friction between the disks, just like a sticky collision.</p>",
     "formulas": [
      "angmom/conservation",
      "rotenergy/rotational-kinetic-energy"
     ]
    }
   ]
  },
  {
   "id": "3",
   "name": "Version 3",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q1",
     "q": "<p>Two identical balls roll off the edge of a table. One leaves the edge at speed \\(v\\), the other at \\(2v\\). Air resistance is negligible. How do their landing spots and landing times compare?</p>",
     "choices": [
      "The faster ball lands four times as far from the table.",
      "The faster ball lands twice as far, and both hit the floor at the same time.",
      "The faster ball lands twice as far, and it hits the floor later.",
      "The faster ball lands farther, but less than twice as far.",
      "They land the same distance from the table."
     ],
     "correct": 1,
     "ans": "Twice as far, at the same time.",
     "sol": "<p>The fall time depends only on the height: both start with zero vertical velocity, so both take the same time \\(t\\) to reach the floor.</p><p>Horizontal distance is \\(x=v_xt\\). Twice the horizontal speed, same time, twice the distance.</p>",
     "formulas": [
      "forces/projectiles"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q2",
     "q": "<p>Two skaters stand at rest on smooth ice, a 60 kg skater and a 40 kg skater. They push off each other. Afterward the 60 kg skater glides away at 2 m/s. How fast does the 40 kg skater move?</p>",
     "choices": [
      "1.3 m/s",
      "2 m/s",
      "3 m/s",
      "4.5 m/s",
      "6 m/s"
     ],
     "correct": 2,
     "ans": "3 m/s",
     "sol": "<p>Total momentum starts at zero and stays zero: \\((60)(2)=(40)v\\), so \\(v=3\\) m/s, in the opposite direction.</p>",
     "formulas": [
      "work/momentum-conservation"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q2",
     "q": "<p>A 50 kg person stands on a bathroom scale in an elevator. The elevator is speeding up as it goes <b>up</b>, with acceleration 2 m/s<sup>2</sup>. What does the scale read? Use \\(g=9.81\\) m/s<sup>2</sup>.</p>",
     "choices": [
      "100 N",
      "390.5 N",
      "490.5 N",
      "590.5 N",
      "981 N"
     ],
     "correct": 3,
     "ans": "590.5 N",
     "sol": "<p>The scale reads the normal force. Newton's second law, up positive: \\(N-mg=ma\\), so \\(N=m(g+a)=50(9.81+2)=590.5\\) N.</p><p>490.5 N is the reading at rest or at constant velocity; 390.5 N would be accelerating downward.</p>",
     "formulas": [
      "forces/second-law",
      "forces/weight-normal"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q4",
     "q": "<p>A car drives over the top of a rounded hill at constant speed \\(v\\). The top of the hill is part of a circle of radius \\(r\\), and the car stays on the road. At the very top, how does the normal force \\(N\\) from the road compare with the car's weight \\(mg\\)?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 235\" role=\"img\" aria-label=\"A car driving over the top of a rounded hill at speed v, with the hilltop a circle of radius r\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv3q4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><path d=\"M20,200 Q200,10 380,200\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"175.0\" y=\"86.0\" width=\"50.0\" height=\"18.0\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"186.0\" cy=\"107.0\" r=\"6.0\" fill=\"currentColor\"/><circle cx=\"214.0\" cy=\"107.0\" r=\"6.0\" fill=\"currentColor\"/><line x1=\"232.0\" y1=\"92.0\" x2=\"285.0\" y2=\"92.0\" stroke=\"currentColor\" stroke-width=\"1.8\" marker-end=\"url(#ah-fv3q4)\"/><text x=\"262.0\" y=\"84.0\" text-anchor=\"middle\" fill=\"currentColor\" font-style=\"italic\">v</text><line x1=\"200.0\" y1=\"110.0\" x2=\"200.0\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"208.0\" y=\"160.0\" text-anchor=\"start\" fill=\"currentColor\" font-style=\"italic\">r</text><text x=\"200.0\" y=\"225.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">(center of the circular hilltop is below)</text></svg></figure>",
     "choices": [
      "\\(N\\lt mg\\)",
      "\\(N=mg\\)",
      "\\(N\\gt mg\\)",
      "\\(N=0\\), always",
      "It depends on the mass of the car."
     ],
     "correct": 0,
     "ans": "\\(N\\lt mg\\)",
     "sol": "<p>At the top the car moves in a circle whose center is below it, so the net force must point down, toward the center: \\(mg-N=\\dfrac{mv^2}{r}\\).</p><p>So \\(N=mg-\\dfrac{mv^2}{r}\\lt mg\\). (It only reaches zero if \\(v=\\sqrt{gr}\\), when the car is about to leave the road.)</p>",
     "formulas": [
      "forces/centripetal"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q5",
     "q": "<p>Two boxes have the same mass, and each has its center of mass at its middle. One is tall and narrow, the other short and wide, as shown. You want to tip each one over its bottom edge by slowly pushing on it. Which takes less energy, and why?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 235\" role=\"img\" aria-label=\"A tall narrow box and a short wide box of the same mass on the floor, each with its center of mass marked\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv3q5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"20.0\" y1=\"200.0\" x2=\"380.0\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20.0\" y1=\"200.0\" x2=\"12.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"200.0\" x2=\"24.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"44.0\" y1=\"200.0\" x2=\"36.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"56.0\" y1=\"200.0\" x2=\"48.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"68.0\" y1=\"200.0\" x2=\"60.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"200.0\" x2=\"72.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"200.0\" x2=\"84.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"200.0\" x2=\"96.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"200.0\" x2=\"108.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"200.0\" x2=\"120.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"200.0\" x2=\"132.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"200.0\" x2=\"144.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"200.0\" x2=\"156.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"200.0\" x2=\"168.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"188.0\" y1=\"200.0\" x2=\"180.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"200.0\" x2=\"192.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"212.0\" y1=\"200.0\" x2=\"204.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"200.0\" x2=\"216.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236.0\" y1=\"200.0\" x2=\"228.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"248.0\" y1=\"200.0\" x2=\"240.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"260.0\" y1=\"200.0\" x2=\"252.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"272.0\" y1=\"200.0\" x2=\"264.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"200.0\" x2=\"276.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"200.0\" x2=\"288.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"308.0\" y1=\"200.0\" x2=\"300.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"320.0\" y1=\"200.0\" x2=\"312.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"332.0\" y1=\"200.0\" x2=\"324.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"344.0\" y1=\"200.0\" x2=\"336.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"356.0\" y1=\"200.0\" x2=\"348.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"368.0\" y1=\"200.0\" x2=\"360.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"70.0\" y=\"60.0\" width=\"40.0\" height=\"140.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"90.0\" cy=\"130.0\" r=\"4.0\" fill=\"currentColor\"/><text x=\"90.0\" y=\"222.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">tall, narrow</text><rect x=\"200.0\" y=\"150.0\" width=\"140.0\" height=\"50.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"270.0\" cy=\"175.0\" r=\"4.0\" fill=\"currentColor\"/><text x=\"270.0\" y=\"222.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">short, wide</text><text x=\"200.0\" y=\"30.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">Both boxes: same mass, center of mass marked with a dot</text></svg></figure>",
     "choices": [
      "The short, wide box, because its center of mass rises less before it tips.",
      "The short, wide box, because its center of mass is lower.",
      "They take the same energy, because they have the same mass.",
      "The tall, narrow box, because its center of mass rises less before it tips.",
      "The tall, narrow box, because gravity pushes harder on a taller box."
     ],
     "correct": 3,
     "ans": "The tall, narrow box, because its center of mass rises less before it tips.",
     "sol": "<p>The energy you need is \\(mg\\Delta h\\): how far the center of mass must rise until it is directly above the bottom edge.</p><p>The center of mass is a distance \\(\\sqrt{(w/2)^2+(h/2)^2}\\) from the edge, and it starts at height \\(h/2\\). For a tall, narrow box those two are almost equal, so it barely rises. For a short, wide box the distance to the edge is much bigger than \\(h/2\\), so it has to rise a lot.</p><p>Example: a 0.4 m by 1.2 m box rises about 0.03 m; a 1.0 m by 0.4 m box rises about 0.34 m.</p>",
     "formulas": [
      "work/potential-energies",
      "work/center-of-mass"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q7",
     "q": "<p>A rigid rod turns about a fixed axle at one end, and it is speeding up. Point P is at the middle of the rod, and point Q is at the far end. Compare Q with P:</p><ol type=\"I\"><li>angular velocity</li><li>linear speed</li><li>centripetal acceleration</li><li>angular acceleration</li></ol><p>Which of these are greater at Q than at P?</p>",
     "choices": [
      "All four.",
      "I and II only.",
      "II only.",
      "None of them.",
      "II and III only."
     ],
     "correct": 4,
     "ans": "II and III only.",
     "sol": "<p>Every point on a rigid rod has the same \\(\\omega\\) and the same \\(\\alpha\\), so I and IV are equal.</p><p>Q is twice as far from the axle, so \\(v=\\omega r\\) is twice as big and \\(a_c=\\omega^2r\\) is twice as big. So II and III.</p>",
     "formulas": [
      "rotkin/arc-length-and-speed",
      "rotkin/centripetal-acceleration"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q7",
     "q": "<p>Looking down from above, you push on a door 1.0 m wide at its outer edge with a force of 20 N. Your push makes a 30° angle with the surface of the door, as shown. What is the size of the torque about the hinges?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 190\" role=\"img\" aria-label=\"Top view of a door 1.0 meter wide, hinged at the left, with a 20 newton push at the outer edge at 30 degrees to the door\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv3q7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"40.0\" y1=\"40.0\" x2=\"40.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40.0\" y1=\"40.0\" x2=\"32.0\" y2=\"48.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"52.0\" x2=\"32.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"64.0\" x2=\"32.0\" y2=\"72.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"76.0\" x2=\"32.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"88.0\" x2=\"32.0\" y2=\"96.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"100.0\" x2=\"32.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"112.0\" x2=\"32.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"124.0\" x2=\"32.0\" y2=\"132.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"136.0\" x2=\"32.0\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"148.0\" x2=\"32.0\" y2=\"156.0\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"44.0\" cy=\"100.0\" r=\"4.0\" fill=\"currentColor\"/><text x=\"44.0\" y=\"182.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">hinge</text><rect x=\"44.0\" y=\"95.0\" width=\"256.0\" height=\"10.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"217.7\" y1=\"47.5\" x2=\"298.0\" y2=\"95.0\" stroke=\"currentColor\" stroke-width=\"2.2\" marker-end=\"url(#ah-fv3q7)\"/><text x=\"213.7\" y=\"41.5\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"13\">20 N</text><path d=\"M260.0,95 A40,40 0 0 1 265.4,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"248.0\" y=\"88.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">30°</text><line x1=\"44.0\" y1=\"125.0\" x2=\"300.0\" y2=\"125.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"172.0\" y=\"142.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">1.0 m</text><text x=\"320.0\" y=\"30.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">top view</text></svg></figure>",
     "choices": [
      "0 N·m",
      "10 N·m",
      "17.3 N·m",
      "20 N·m",
      "40 N·m"
     ],
     "correct": 1,
     "ans": "10 N·m",
     "sol": "<p>\\(\\tau=rF\\sin\\phi\\), where \\(\\phi\\) is the angle between the door (the lever arm) and the force: \\(\\tau=(1.0)(20)\\sin30°=10\\) N·m.</p><p>Only the part of the push perpendicular to the door, \\(20\\sin30°=10\\) N, turns it. 17.3 N·m uses the cosine, which is the part along the door.</p>",
     "formulas": [
      "torque/torque"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q8",
     "q": "<p>A merry-go-round is a uniform disk of mass 200 kg and radius 2 m, so \\(I=\\tfrac12MR^2=400\\) kg·m<sup>2</sup>. It spins at 1 rad/s with negligible friction. A 100 kg person (treat them as a point mass) standing at the center walks out and stands at the outer edge. What is the new angular speed?</p>",
     "choices": [
      "0.25 rad/s",
      "0.33 rad/s",
      "0.5 rad/s",
      "1 rad/s",
      "2 rad/s"
     ],
     "correct": 2,
     "ans": "0.5 rad/s",
     "sol": "<p>At the center the person adds nothing to the moment of inertia; at the edge they add \\(mR^2=100(2)^2=400\\) kg·m<sup>2</sup>.</p><p>Angular momentum is conserved: \\(400(1)=(400+400)\\omega\\), so \\(\\omega=0.5\\) rad/s.</p>",
     "formulas": [
      "angmom/conservation",
      "inertia/point-masses"
     ]
    }
   ]
  },
  {
   "id": "4",
   "name": "Version 4",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q4",
     "q": "<p>A planet moves counterclockwise in an elliptical orbit around a star at one focus. At the position shown, at the top of the orbit, which arrow shows the direction of the planet's acceleration?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 265\" role=\"img\" aria-label=\"A planet at the top of an elliptical orbit around a star at one focus, moving counterclockwise, with four numbered arrows drawn from the planet\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv4q1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><ellipse cx=\"200\" cy=\"150\" rx=\"150\" ry=\"95\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><circle cx=\"83.9\" cy=\"150.0\" r=\"10.0\" fill=\"currentColor\"/><text x=\"83.9\" y=\"180.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">star</text><line x1=\"196.0\" y1=\"150.0\" x2=\"204.0\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"146.0\" x2=\"200.0\" y2=\"154.0\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"200.0\" cy=\"55.0\" r=\"6.0\" fill=\"currentColor\"/><text x=\"200.0\" y=\"41.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">planet</text><line x1=\"200.0\" y1=\"55.0\" x2=\"140.0\" y2=\"55.0\" stroke=\"currentColor\" stroke-width=\"2\" marker-end=\"url(#ah-fv4q1)\"/><text x=\"126.0\" y=\"60.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">1</text><line x1=\"200.0\" y1=\"55.0\" x2=\"153.6\" y2=\"93.0\" stroke=\"currentColor\" stroke-width=\"2\" marker-end=\"url(#ah-fv4q1)\"/><text x=\"142.7\" y=\"106.9\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">2</text><line x1=\"200.0\" y1=\"55.0\" x2=\"200.0\" y2=\"115.0\" stroke=\"currentColor\" stroke-width=\"2\" marker-end=\"url(#ah-fv4q1)\"/><text x=\"200.0\" y=\"134.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">3</text><line x1=\"200.0\" y1=\"55.0\" x2=\"260.0\" y2=\"55.0\" stroke=\"currentColor\" stroke-width=\"2\" marker-end=\"url(#ah-fv4q1)\"/><text x=\"274.0\" y=\"60.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">4</text></svg></figure>",
     "choices": [
      "Arrow 1",
      "Arrow 2",
      "Arrow 3",
      "Arrow 4",
      "There is not enough information to say."
     ],
     "correct": 1,
     "ans": "Arrow 2, toward the star.",
     "sol": "<p>The only force on the planet is the star's gravity, which pulls straight toward the star. So the acceleration points toward the star (arrow 2), wherever the planet is in its orbit.</p><p>Arrow 3 points toward the center of the ellipse, which has no special meaning. Arrow 1 is the direction of the velocity, not the acceleration. Because the acceleration isn't perpendicular to the velocity here, the planet's speed is changing at this point.</p>",
     "formulas": [
      "forces/second-law"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q6",
     "q": "<p>A 1 kg ball moving at 6 m/s to the right collides head-on with a 2 kg ball at rest. The collision is perfectly <b>elastic</b>. What are the velocities just after the collision?</p>",
     "choices": [
      "The 1 kg ball stops; the 2 kg ball moves at 3 m/s right.",
      "Both move at 2 m/s right.",
      "The 1 kg ball moves at 6 m/s left; the 2 kg ball stays at rest.",
      "The 1 kg ball moves at 3 m/s left; the 2 kg ball moves at 4.5 m/s right.",
      "The 1 kg ball moves at 2 m/s left; the 2 kg ball moves at 4 m/s right."
     ],
     "correct": 4,
     "ans": "1 kg: 2 m/s left; 2 kg: 4 m/s right.",
     "sol": "<p>An elastic collision conserves both momentum and kinetic energy. Before: \\(p=6\\) kg·m/s, \\(K=\\tfrac12(1)(36)=18\\) J.</p><ul><li><b>2 m/s left, 4 m/s right:</b> \\(p=-2+8=6\\), \\(K=2+16=18\\) J. Both conserved.</li><li>Stops and 3 m/s: \\(p=6\\) but \\(K=9\\) J, so energy was lost.</li><li>Both at 2 m/s: \\(p=6\\), \\(K=6\\) J (a sticky collision).</li><li>6 m/s left, other at rest: \\(p=-6\\). Momentum not conserved.</li><li>3 m/s left, 4.5 m/s right: \\(p=6\\), but \\(K=4.5+20.25=24.75\\) J, more than before.</li></ul>",
     "formulas": [
      "work/momentum-conservation",
      "work/k-and-p"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q3",
     "q": "<p>The graph shows a car's velocity over 25 s. How far does it travel in that time?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 200\" role=\"img\" aria-label=\"Graph of velocity against time: rising in a straight line from 0 to 20 meters per second over 10 seconds, flat at 20 until 20 seconds, then falling in a straight line to 0 at 25 seconds\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv4q3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"50.0\" y1=\"170.0\" x2=\"350.0\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"1.4\" marker-end=\"url(#ah-fv4q3)\"/><line x1=\"50.0\" y1=\"170.0\" x2=\"50.0\" y2=\"20.0\" stroke=\"currentColor\" stroke-width=\"1.4\" marker-end=\"url(#ah-fv4q3)\"/><text x=\"350.0\" y=\"198.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"13\">t (s)</text><text x=\"42.0\" y=\"25.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"13\">v (m/s)</text><path d=\"M50.0,170.0 L150.0,50.0 L250.0,50.0 L300.0,170.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"150.0\" y1=\"170.0\" x2=\"150.0\" y2=\"175.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"150.0\" y=\"190.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">10</text><line x1=\"150.0\" y1=\"170.0\" x2=\"150.0\" y2=\"50.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3 4\"/><line x1=\"250.0\" y1=\"170.0\" x2=\"250.0\" y2=\"175.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"250.0\" y=\"190.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">20</text><line x1=\"250.0\" y1=\"170.0\" x2=\"250.0\" y2=\"50.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3 4\"/><line x1=\"300.0\" y1=\"170.0\" x2=\"300.0\" y2=\"175.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"300.0\" y=\"190.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">25</text><line x1=\"45.0\" y1=\"50.0\" x2=\"50.0\" y2=\"50.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"42.0\" y=\"54.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">20</text><text x=\"42.0\" y=\"174.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">0</text></svg></figure>",
     "choices": [
      "250 m",
      "300 m",
      "350 m",
      "400 m",
      "500 m"
     ],
     "correct": 2,
     "ans": "350 m",
     "sol": "<p>Distance is the area under the velocity graph.</p><p>0 to 10 s: triangle, \\(\\tfrac12(10)(20)=100\\) m. 10 to 20 s: rectangle, \\((10)(20)=200\\) m. 20 to 25 s: triangle, \\(\\tfrac12(5)(20)=50\\) m. Total 350 m.</p>",
     "formulas": [
      "forces/kinematics"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q2",
     "q": "<p>A block rests on a ramp without sliding. You tilt the ramp a little steeper, and the block still doesn't slide. Compared with before, what happened to the normal force and the friction force on the block?</p>",
     "choices": [
      "Both increased.",
      "The normal force decreased, and friction increased.",
      "The normal force increased, and friction decreased.",
      "Both decreased.",
      "Both stayed the same."
     ],
     "correct": 1,
     "ans": "The normal force decreased, and friction increased.",
     "sol": "<p>The block is in equilibrium. Perpendicular to the ramp: \\(N=mg\\cos\\theta\\). Along the ramp, static friction balances the pull of gravity down the slope: \\(f=mg\\sin\\theta\\).</p><p>A steeper ramp (larger \\(\\theta\\)) means smaller \\(\\cos\\theta\\) and larger \\(\\sin\\theta\\): less normal force, more friction.</p>",
     "formulas": [
      "forces/incline",
      "forces/friction"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q7",
     "q": "<p>A uniform plank 4 m long with mass 20 kg rests on supports at both ends. A 60 kg person stands 1 m from the left end, as shown. About how large is the upward force from the <b>left</b> support? Use \\(g=9.81\\) m/s<sup>2</sup>.</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 215\" role=\"img\" aria-label=\"A 4 meter uniform plank on supports at both ends, with a 60 kilogram person standing 1 meter from the left end\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv4q5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><rect x=\"40.0\" y=\"120.0\" width=\"320.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M44.0,132.0 L30.0,157.2 L58.0,157.2 z\" fill=\"currentColor\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M356.0,132.0 L342.0,157.2 L370.0,157.2 z\" fill=\"currentColor\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"20.0\" y1=\"158.0\" x2=\"380.0\" y2=\"158.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20.0\" y1=\"158.0\" x2=\"12.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"158.0\" x2=\"24.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"44.0\" y1=\"158.0\" x2=\"36.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"56.0\" y1=\"158.0\" x2=\"48.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"68.0\" y1=\"158.0\" x2=\"60.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"158.0\" x2=\"72.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"158.0\" x2=\"84.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"158.0\" x2=\"96.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"158.0\" x2=\"108.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"158.0\" x2=\"120.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"158.0\" x2=\"132.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"158.0\" x2=\"144.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"158.0\" x2=\"156.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"158.0\" x2=\"168.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"188.0\" y1=\"158.0\" x2=\"180.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"158.0\" x2=\"192.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"212.0\" y1=\"158.0\" x2=\"204.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"158.0\" x2=\"216.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236.0\" y1=\"158.0\" x2=\"228.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"248.0\" y1=\"158.0\" x2=\"240.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"260.0\" y1=\"158.0\" x2=\"252.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"272.0\" y1=\"158.0\" x2=\"264.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"158.0\" x2=\"276.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"158.0\" x2=\"288.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"308.0\" y1=\"158.0\" x2=\"300.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"320.0\" y1=\"158.0\" x2=\"312.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"332.0\" y1=\"158.0\" x2=\"324.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"344.0\" y1=\"158.0\" x2=\"336.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"356.0\" y1=\"158.0\" x2=\"348.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"368.0\" y1=\"158.0\" x2=\"360.0\" y2=\"166.0\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"120.0\" cy=\"58.0\" r=\"9.0\" fill=\"currentColor\" fill-opacity=\"0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"120.0\" y1=\"67.0\" x2=\"120.0\" y2=\"98.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"120.0\" y1=\"75.0\" x2=\"106.0\" y2=\"88.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"120.0\" y1=\"75.0\" x2=\"134.0\" y2=\"88.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"120.0\" y1=\"98.0\" x2=\"110.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"120.0\" y1=\"98.0\" x2=\"130.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40.0\" y1=\"180.0\" x2=\"40.0\" y2=\"190.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"120.0\" y1=\"180.0\" x2=\"120.0\" y2=\"190.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"360.0\" y1=\"180.0\" x2=\"360.0\" y2=\"190.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"70.0\" y1=\"185.0\" x2=\"40.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv4q5)\"/><line x1=\"90.0\" y1=\"185.0\" x2=\"120.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv4q5)\"/><text x=\"80.0\" y=\"202.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">1 m</text><line x1=\"228.0\" y1=\"185.0\" x2=\"120.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv4q5)\"/><line x1=\"252.0\" y1=\"185.0\" x2=\"360.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv4q5)\"/><text x=\"240.0\" y=\"202.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">3 m</text><text x=\"275.0\" y=\"108.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">uniform plank, 20 kg, 4 m long</text><text x=\"138.0\" y=\"60.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"13\">60 kg</text></svg></figure>",
     "choices": [
      "245 N",
      "392 N",
      "491 N",
      "540 N",
      "785 N"
     ],
     "correct": 3,
     "ans": "About 540 N",
     "sol": "<p>Take torques about the right support. The plank's weight acts at its middle, 2 m away; the person is 3 m away; the left support is 4 m away:</p><p>\\(N_L(4)=(20g)(2)+(60g)(3)=220g\\), so \\(N_L=55g\\approx540\\) N.</p><p>Check: the right support gives \\(80g-55g=25g\\approx245\\) N, less because the person stands near the left end.</p>",
     "formulas": [
      "torque/static-equilibrium"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q8",
     "q": "<p>A ring (hoop) and a solid disk have the same mass and radius. They are released from rest at the same height on the same ramp and roll down without slipping.</p><ol type=\"I\"><li>The disk reaches the bottom first.</li><li>Both reach the bottom with the same total kinetic energy.</li></ol><p>What can we say about these statements?</p>",
     "choices": [
      "Both are true.",
      "Both are false.",
      "I is true and II is false.",
      "I is false and II is true.",
      "There is not enough information to tell."
     ],
     "correct": 0,
     "ans": "Both are true.",
     "sol": "<p>II: each loses the same potential energy \\(mgh\\) and no energy is lost (rolling without slipping does no friction work), so both have total kinetic energy \\(mgh\\) at the bottom.</p><p>I: the ring has \\(I=mR^2\\), so it puts half its kinetic energy into spinning. The disk (\\(I=\\tfrac12mR^2\\)) puts only a third into spinning, so it moves faster at every height and wins the race.</p>",
     "formulas": [
      "rotenergy/rolling-down-a-ramp",
      "inertia/common-shapes"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q7",
     "q": "<p>A dumbbell is made of two small 1 kg balls (treat them as points) on the ends of a light rod 1 m long. Compare its moment of inertia about an axis through the middle of the rod with its moment of inertia about an axis through one of the balls (both axes perpendicular to the rod).</p>",
     "choices": [
      "About the middle is larger, by a factor of 2.",
      "They are the same.",
      "About one ball is larger, by a factor of 2.",
      "About one ball is larger, by a factor of 4.",
      "About the middle is larger, by a factor of 4."
     ],
     "correct": 2,
     "ans": "About one ball is larger, by a factor of 2.",
     "sol": "<p>Treat the balls as points. About the middle: \\(I=2\\times(1)(0.5)^2=0.5\\) kg·m<sup>2</sup>.</p><p>About one ball: that ball is on the axis and adds nothing; the other is 1 m away: \\(I=(1)(1)^2=1\\) kg·m<sup>2</sup>. Twice as big.</p>",
     "formulas": [
      "inertia/point-masses"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q8",
     "q": "<p>A student sits at rest on a stool that turns freely. She holds a bicycle wheel spinning so that its angular momentum \\(L\\) points straight <b>up</b>. She flips the wheel over, so its angular momentum now points straight <b>down</b> (same spin rate). What happens to her and the stool?</p>",
     "choices": [
      "They stay at rest.",
      "They spin with angular momentum \\(L\\) pointing up.",
      "They spin with angular momentum \\(L\\) pointing down.",
      "They spin with angular momentum \\(2L\\) pointing up.",
      "They spin with angular momentum \\(2L\\) pointing down."
     ],
     "correct": 3,
     "ans": "They spin with angular momentum \\(2L\\) pointing up.",
     "sol": "<p>The stool turns freely, so the total vertical angular momentum stays at \\(L\\) up.</p><p>After the flip the wheel has \\(L\\) down, i.e. \\(-L\\). So student plus stool must have \\(L_{\\text{total}}-(-L)=2L\\), pointing up.</p>",
     "formulas": [
      "angmom/conservation"
     ]
    }
   ]
  },
  {
   "id": "5",
   "name": "Version 5",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q1",
     "q": "<p>Looking down from above, you whirl a ball on a string in a horizontal circle, counterclockwise. When the ball is at the top of the circle in the picture, the string breaks. Which path does the ball follow, as seen from above?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 300\" role=\"img\" aria-label=\"Top view of a ball whirled in a horizontal circle counterclockwise, shown at the top of the circle where the string breaks, with five numbered dashed paths\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv5q1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><circle cx=\"170.0\" cy=\"170.0\" r=\"85.0\" fill=\"currentColor\" fill-opacity=\"0\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 5\"/><circle cx=\"170.0\" cy=\"170.0\" r=\"3.0\" fill=\"currentColor\"/><line x1=\"170.0\" y1=\"170.0\" x2=\"170.0\" y2=\"85.0\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"2 3\"/><circle cx=\"170.0\" cy=\"85.0\" r=\"7.0\" fill=\"currentColor\"/><text x=\"182.0\" y=\"75.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">string breaks here</text><path d=\"M259.7,211.8 A99,99 0 0 0 259.7,128.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" marker-end=\"url(#ah-fv5q1)\"/><text x=\"279.0\" y=\"174.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">motion</text><path d=\"M162.0,86.0 A85,85 0 0 0 96.4,127.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv5q1)\"/><text x=\"82.0\" y=\"131.5\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">1</text><line x1=\"170.0\" y1=\"77.0\" x2=\"170.0\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv5q1)\"/><text x=\"170.0\" y=\"23.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">2</text><line x1=\"162.0\" y1=\"79.0\" x2=\"95.0\" y2=\"35.0\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv5q1)\"/><text x=\"86.0\" y=\"33.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">3</text><path d=\"M162.0,85.0 Q 80.0,83.0 30.0,135.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv5q1)\"/><text x=\"22.0\" y=\"151.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">4</text><line x1=\"162.0\" y1=\"85.0\" x2=\"20.0\" y2=\"85.0\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 4\" marker-end=\"url(#ah-fv5q1)\"/><text x=\"10.0\" y=\"90.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">5</text><text x=\"170.0\" y=\"283.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">top view</text></svg></figure>",
     "choices": [
      "Path 1",
      "Path 2",
      "Path 3",
      "Path 4",
      "Path 5"
     ],
     "correct": 4,
     "ans": "Path 5: a straight line along the direction it was moving.",
     "sol": "<p>Moving counterclockwise, at the top of the circle the ball is heading straight to the left. Once the string breaks there is no horizontal force on it, so it keeps going in a straight line in that direction: path 5, tangent to the circle.</p><p>Path 1 would still need the string. Paths 2 and 3 have it flying outward, which would need an outward force; there isn't one. Path 4 bends, which also needs a force.</p>",
     "formulas": [
      "forces/centripetal"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q2",
     "q": "<p>A 0.1 kg lump of clay moving at 10 m/s hits a 0.9 kg cart at rest on a frictionless track and sticks to it. What fraction of the original kinetic energy is lost in the collision?</p>",
     "choices": [
      "50%",
      "81%",
      "90%",
      "95%",
      "100%"
     ],
     "correct": 2,
     "ans": "90%",
     "sol": "<p>Momentum: \\((0.1)(10)=(1.0)v\\), so \\(v=1\\) m/s.</p><p>Kinetic energy before: \\(\\tfrac12(0.1)(10)^2=5\\) J. After: \\(\\tfrac12(1.0)(1)^2=0.5\\) J. Lost: 4.5 J out of 5 J, which is 90%.</p>",
     "formulas": [
      "work/momentum-conservation",
      "work/k-and-p"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q1",
     "q": "<p>A ball is kicked horizontally off the top of a cliff 19.62 m high, at 15 m/s. Air resistance is negligible. How far from the base of the cliff does it land? Use \\(g=9.81\\) m/s<sup>2</sup>.</p>",
     "choices": [
      "20 m",
      "30 m",
      "40 m",
      "45 m",
      "60 m"
     ],
     "correct": 1,
     "ans": "30 m",
     "sol": "<p>Vertical: it starts with no vertical velocity, so \\(19.62=\\tfrac12(9.81)t^2\\), giving \\(t^2=4\\) and \\(t=2\\) s.</p><p>Horizontal: constant speed, so \\(x=(15)(2)=30\\) m.</p>",
     "formulas": [
      "forces/projectiles"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q4",
     "q": "<p>Car A has mass \\(m\\) and moves at speed \\(2v\\). Car B has mass \\(2m\\) and moves at speed \\(v\\). Both brake, and the braking force has the same constant size on each. How do their stopping times and stopping distances compare?</p>",
     "choices": [
      "A goes twice as far; they take the same time.",
      "They go the same distance in the same time.",
      "A goes four times as far and takes twice as long.",
      "A goes twice as far and takes twice as long.",
      "B goes twice as far; they take the same time."
     ],
     "correct": 0,
     "ans": "A goes twice as far; same time.",
     "sol": "<p><b>Time:</b> impulse \\(Ft=\\Delta p\\). Both start with the same momentum, \\(m(2v)=(2m)v\\), and the same force, so they take the same time.</p><p><b>Distance:</b> work \\(Fd=\\Delta K\\). A has \\(K=\\tfrac12m(2v)^2=2mv^2\\); B has \\(\\tfrac12(2m)v^2=mv^2\\). Same force, twice the kinetic energy, so A goes twice as far.</p>",
     "formulas": [
      "work/impulse",
      "work/work-energy-theorem"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q5",
     "q": "<p>A uniform 100 g meter stick has a 100 g mass sitting on it at the 10 cm mark, as shown. Where should you put a pivot under the stick so that it balances?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 140\" role=\"img\" aria-label=\"A uniform 100 gram meter stick with a 100 gram mass sitting at the 10 centimeter mark\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv5q5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><rect x=\"30.0\" y=\"90.0\" width=\"340.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30.0\" y1=\"96.0\" x2=\"30.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"30.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">0</text><line x1=\"64.0\" y1=\"96.0\" x2=\"64.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"64.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">10</text><line x1=\"98.0\" y1=\"96.0\" x2=\"98.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"98.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">20</text><line x1=\"132.0\" y1=\"96.0\" x2=\"132.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"132.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">30</text><line x1=\"166.0\" y1=\"96.0\" x2=\"166.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"166.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">40</text><line x1=\"200.0\" y1=\"96.0\" x2=\"200.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"200.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">50</text><line x1=\"234.0\" y1=\"96.0\" x2=\"234.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"234.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">60</text><line x1=\"268.0\" y1=\"96.0\" x2=\"268.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"268.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">70</text><line x1=\"302.0\" y1=\"96.0\" x2=\"302.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"302.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">80</text><line x1=\"336.0\" y1=\"96.0\" x2=\"336.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"336.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">90</text><line x1=\"370.0\" y1=\"96.0\" x2=\"370.0\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"370.0\" y=\"116.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">100</text><rect x=\"52.0\" y=\"66.0\" width=\"24.0\" height=\"24.0\" fill=\"currentColor\" fill-opacity=\"0.4\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"82.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">100 g</text><text x=\"200.0\" y=\"138.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">meter stick, 100 g, uniform (marks in cm)</text></svg></figure>",
     "choices": [
      "20 cm",
      "30 cm",
      "35 cm",
      "40 cm",
      "45 cm"
     ],
     "correct": 1,
     "ans": "At the 30 cm mark.",
     "sol": "<p>It balances at the combined center of mass. The stick's own center of mass is at 50 cm.</p><p>\\(x_{cm}=\\dfrac{(100)(10)+(100)(50)}{100+100}=30\\) cm.</p><p>Check with torques about 30 cm: the mass is 20 cm to the left, the stick's weight 20 cm to the right, and the weights are equal.</p>",
     "formulas": [
      "work/center-of-mass"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q6",
     "q": "<p>A solid cylinder (\\(I=\\tfrac12MR^2\\)) rolls without slipping across the floor. What fraction of its total kinetic energy is rotational?</p>",
     "choices": [
      "1/6",
      "1/4",
      "1/3",
      "1/2",
      "2/3"
     ],
     "correct": 2,
     "ans": "1/3",
     "sol": "<p>Rolling without slipping means \\(\\omega=v/R\\).</p><p>Rotational: \\(\\tfrac12\\cdot\\tfrac12MR^2\\cdot\\dfrac{v^2}{R^2}=\\tfrac14Mv^2\\). Translational: \\(\\tfrac12Mv^2\\). Total: \\(\\tfrac34Mv^2\\).</p><p>Fraction rotational: \\(\\dfrac{1/4}{3/4}=\\dfrac13\\).</p>",
     "formulas": [
      "rotenergy/rolling-kinetic-energy",
      "inertia/common-shapes"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q7",
     "q": "<p>A uniform rod of mass \\(M\\) is hinged to a wall and held level by a vertical string. In case I the string is tied at the far end of the rod; in case II it is tied at the middle. In which case is the tension greater, and by how much?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 200\" role=\"img\" aria-label=\"Two cases of a uniform rod hinged to a wall and held level by a vertical string: in case I the string is at the far end, in case II at the middle\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv5q7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"30.0\" y1=\"90.0\" x2=\"30.0\" y2=\"190.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30.0\" y1=\"90.0\" x2=\"22.0\" y2=\"98.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"102.0\" x2=\"22.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"114.0\" x2=\"22.0\" y2=\"122.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"126.0\" x2=\"22.0\" y2=\"134.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"138.0\" x2=\"22.0\" y2=\"146.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"150.0\" x2=\"22.0\" y2=\"158.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"162.0\" x2=\"22.0\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"174.0\" x2=\"22.0\" y2=\"182.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"186.0\" x2=\"22.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"30.0\" y1=\"30.0\" x2=\"210.0\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"30.0\" y1=\"30.0\" x2=\"38.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"42.0\" y1=\"30.0\" x2=\"50.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"54.0\" y1=\"30.0\" x2=\"62.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"66.0\" y1=\"30.0\" x2=\"74.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"78.0\" y1=\"30.0\" x2=\"86.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"90.0\" y1=\"30.0\" x2=\"98.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"102.0\" y1=\"30.0\" x2=\"110.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"114.0\" y1=\"30.0\" x2=\"122.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"126.0\" y1=\"30.0\" x2=\"134.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"138.0\" y1=\"30.0\" x2=\"146.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"150.0\" y1=\"30.0\" x2=\"158.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"162.0\" y1=\"30.0\" x2=\"170.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"174.0\" y1=\"30.0\" x2=\"182.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"186.0\" y1=\"30.0\" x2=\"194.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"198.0\" y1=\"30.0\" x2=\"206.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"30.0\" y=\"134.0\" width=\"160.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"33.0\" cy=\"140.0\" r=\"4.0\" fill=\"currentColor\"/><line x1=\"186.0\" y1=\"30.0\" x2=\"186.0\" y2=\"134.0\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"110.0\" y=\"180.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">I</text><line x1=\"230.0\" y1=\"90.0\" x2=\"230.0\" y2=\"190.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"230.0\" y1=\"90.0\" x2=\"222.0\" y2=\"98.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"102.0\" x2=\"222.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"114.0\" x2=\"222.0\" y2=\"122.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"126.0\" x2=\"222.0\" y2=\"134.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"138.0\" x2=\"222.0\" y2=\"146.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"150.0\" x2=\"222.0\" y2=\"158.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"162.0\" x2=\"222.0\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"174.0\" x2=\"222.0\" y2=\"182.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"186.0\" x2=\"222.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"230.0\" y1=\"30.0\" x2=\"410.0\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"230.0\" y1=\"30.0\" x2=\"238.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"242.0\" y1=\"30.0\" x2=\"250.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"254.0\" y1=\"30.0\" x2=\"262.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"266.0\" y1=\"30.0\" x2=\"274.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"278.0\" y1=\"30.0\" x2=\"286.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"290.0\" y1=\"30.0\" x2=\"298.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"302.0\" y1=\"30.0\" x2=\"310.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"314.0\" y1=\"30.0\" x2=\"322.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"326.0\" y1=\"30.0\" x2=\"334.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"338.0\" y1=\"30.0\" x2=\"346.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"350.0\" y1=\"30.0\" x2=\"358.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"362.0\" y1=\"30.0\" x2=\"370.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"374.0\" y1=\"30.0\" x2=\"382.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"386.0\" y1=\"30.0\" x2=\"394.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"398.0\" y1=\"30.0\" x2=\"406.0\" y2=\"22.0\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"230.0\" y=\"134.0\" width=\"160.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"233.0\" cy=\"140.0\" r=\"4.0\" fill=\"currentColor\"/><line x1=\"310.0\" y1=\"30.0\" x2=\"310.0\" y2=\"134.0\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"310.0\" y=\"180.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">II</text></svg></figure>",
     "choices": [
      "I is greater, by a factor of 2.",
      "I is greater, by a factor of 4.",
      "The tension is the same in both cases.",
      "II is greater, by a factor of 2.",
      "II is greater, by a factor of 4."
     ],
     "correct": 3,
     "ans": "II is greater, by a factor of 2.",
     "sol": "<p>Torques about the hinge. The weight acts at the middle, \\(L/2\\) from the hinge.</p><p>Case I: \\(T\\cdot L=Mg\\cdot\\tfrac L2\\), so \\(T=\\tfrac12Mg\\). Case II: \\(T\\cdot\\tfrac L2=Mg\\cdot\\tfrac L2\\), so \\(T=Mg\\) (the hinge then pushes with no force at all).</p><p>Case II has twice the tension.</p>",
     "formulas": [
      "torque/static-equilibrium"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q8",
     "q": "<p>A merry-go-round with moment of inertia 400 kg·m<sup>2</sup> and radius 2 m is at rest; its axle has negligible friction. A 50 kg child runs at 4 m/s along a line tangent to its edge and jumps on at the edge. What is the angular speed of the merry-go-round with the child on it?</p>",
     "choices": [
      "0.33 rad/s",
      "0.5 rad/s",
      "0.67 rad/s",
      "1 rad/s",
      "2 rad/s"
     ],
     "correct": 2,
     "ans": "About 0.67 rad/s",
     "sol": "<p>Angular momentum about the axle is conserved. Before: the child's \\(L=mvR=(50)(4)(2)=400\\) kg·m<sup>2</sup>/s.</p><p>After: \\(I=400+mR^2=400+50(2)^2=600\\) kg·m<sup>2</sup>, so \\(\\omega=400/600=\\tfrac23\\approx0.67\\) rad/s.</p><p>0.5 rad/s would mean the child moving at only 1 m/s at the edge; 1 rad/s forgets to add the child's own moment of inertia.</p>",
     "formulas": [
      "angmom/conservation",
      "angmom/angular-momentum"
     ]
    }
   ]
  }
 ]
};
})();

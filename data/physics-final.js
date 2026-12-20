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
  },
  {
   "id": "6",
   "name": "Version 6 (harder)",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q2",
     "q": "<p>A 60 kg person stands at one end of a 30 kg boat that is 6 m long, floating at rest on still water. The person walks to the other end of the boat and stops. Neglect friction between the boat and the water. How far does the boat move?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 200\" role=\"img\" aria-label=\"A 60 kilogram person standing at the left end of a 30 kilogram boat 6 meters long floating on still water\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv6q1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><path d=\"M10,150 Q60,144 110,150 T210,150 T310,150 T410,150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M60,110 L340,110 L320,155 L80,155 z\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"80.0\" cy=\"48.0\" r=\"9.0\" fill=\"currentColor\" fill-opacity=\"0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"80.0\" y1=\"57.0\" x2=\"80.0\" y2=\"85.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"80.0\" y1=\"65.0\" x2=\"67.0\" y2=\"78.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"80.0\" y1=\"65.0\" x2=\"93.0\" y2=\"78.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"80.0\" y1=\"85.0\" x2=\"71.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"80.0\" y1=\"85.0\" x2=\"89.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"96.0\" y=\"50.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"13\">60 kg</text><text x=\"200.0\" y=\"138.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">boat: 30 kg, 6 m long</text><line x1=\"60.0\" y1=\"175.0\" x2=\"60.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"340.0\" y1=\"175.0\" x2=\"340.0\" y2=\"185.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"180.0\" y1=\"180.0\" x2=\"60.0\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv6q1)\"/><line x1=\"220.0\" y1=\"180.0\" x2=\"340.0\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv6q1)\"/><text x=\"200.0\" y=\"184.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">6 m</text></svg></figure>",
     "choices": [
      "2 m",
      "3 m",
      "4 m",
      "6 m",
      "12 m"
     ],
     "correct": 2,
     "ans": "4 m",
     "sol": "<p>There is no horizontal outside force, so the center of mass of person plus boat stays put.</p><p>The person moves 6 m relative to the boat. If the boat moves a distance \\(d\\) backward, the person moves \\(6-d\\) forward relative to the water. Center of mass fixed: \\(60(6-d)=30d\\), so \\(360=90d\\) and \\(d=4\\) m.</p><p>The person only moves 2 m relative to the water. The lighter boat moves farther, twice as far as the person, because it has half the mass.</p>",
     "formulas": [
      "work/center-of-mass",
      "work/momentum-conservation"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q2",
     "q": "<p>A shell is fired from level ground. If nothing happened to it, it would land a distance \\(R\\) from the launch point. Instead, at the top of its path it explodes into two pieces of equal mass. Right after the explosion one piece is at rest, and it falls straight down. Neglect air resistance. How far from the launch point does the other piece land?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 255\" role=\"img\" aria-label=\"The dashed path a shell would follow from launch to a landing point a distance R away, with the shell exploding at the top of the path\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv6q2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"20.0\" y1=\"200.0\" x2=\"380.0\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20.0\" y1=\"200.0\" x2=\"12.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"200.0\" x2=\"24.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"44.0\" y1=\"200.0\" x2=\"36.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"56.0\" y1=\"200.0\" x2=\"48.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"68.0\" y1=\"200.0\" x2=\"60.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"200.0\" x2=\"72.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"200.0\" x2=\"84.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"200.0\" x2=\"96.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"200.0\" x2=\"108.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"200.0\" x2=\"120.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"200.0\" x2=\"132.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"200.0\" x2=\"144.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"200.0\" x2=\"156.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"200.0\" x2=\"168.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"188.0\" y1=\"200.0\" x2=\"180.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"200.0\" x2=\"192.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"212.0\" y1=\"200.0\" x2=\"204.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"200.0\" x2=\"216.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236.0\" y1=\"200.0\" x2=\"228.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"248.0\" y1=\"200.0\" x2=\"240.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"260.0\" y1=\"200.0\" x2=\"252.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"272.0\" y1=\"200.0\" x2=\"264.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"200.0\" x2=\"276.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"200.0\" x2=\"288.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"308.0\" y1=\"200.0\" x2=\"300.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"320.0\" y1=\"200.0\" x2=\"312.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"332.0\" y1=\"200.0\" x2=\"324.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"344.0\" y1=\"200.0\" x2=\"336.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"356.0\" y1=\"200.0\" x2=\"348.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"368.0\" y1=\"200.0\" x2=\"360.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><path d=\"M30,198 Q190,-78 350,198\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"5 5\"/><line x1=\"197.0\" y1=\"60.0\" x2=\"206.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"194.9\" y1=\"64.9\" x2=\"201.3\" y2=\"71.3\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"190.0\" y1=\"67.0\" x2=\"190.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"185.1\" y1=\"64.9\" x2=\"178.7\" y2=\"71.3\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"183.0\" y1=\"60.0\" x2=\"174.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"185.1\" y1=\"55.1\" x2=\"178.7\" y2=\"48.7\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"190.0\" y1=\"53.0\" x2=\"190.0\" y2=\"44.0\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"194.9\" y1=\"55.1\" x2=\"201.3\" y2=\"48.7\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"212.0\" y=\"50.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">explodes here</text><text x=\"30.0\" y=\"218.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">launch</text><line x1=\"30.0\" y1=\"232.0\" x2=\"30.0\" y2=\"242.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"350.0\" y1=\"232.0\" x2=\"350.0\" y2=\"242.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"170.0\" y1=\"237.0\" x2=\"30.0\" y2=\"237.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv6q2)\"/><line x1=\"210.0\" y1=\"237.0\" x2=\"350.0\" y2=\"237.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv6q2)\"/><text x=\"190.0\" y=\"241.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-style=\"italic\">R</text><text x=\"350.0\" y=\"218.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">would have landed</text></svg></figure>",
     "choices": [
      "\\(3R/4\\)",
      "\\(R\\)",
      "\\(5R/4\\)",
      "\\(3R/2\\)",
      "\\(2R\\)"
     ],
     "correct": 3,
     "ans": "\\(3R/2\\)",
     "sol": "<p>The explosion forces are internal, so the center of mass keeps following the original path and lands at \\(R\\) (both pieces fall from the same height, so they land at the same time).</p><p>The top of the path is halfway, so the piece that falls straight down lands at \\(R/2\\). Two equal masses have their center of mass halfway between them: \\(\\tfrac12(R/2+x)=R\\), so \\(x=3R/2\\).</p>",
     "formulas": [
      "work/center-of-mass",
      "forces/projectiles"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q7",
     "q": "<p>A train is moving toward you at a constant 5 m/s. Standing on the ground, you throw a bouncy ball at 15 m/s straight at the front of the train. The ball bounces elastically, and the train is so massive that its velocity doesn't change. Treat all motion as horizontal. What is the velocity of the ball after the bounce, as measured by you?</p>",
     "choices": [
      "5 m/s away from you",
      "10 m/s toward you",
      "15 m/s toward you",
      "20 m/s toward you",
      "25 m/s toward you"
     ],
     "correct": 4,
     "ans": "25 m/s toward you",
     "sol": "<p>Work in the train's frame. Relative to the train the ball approaches at \\(15+5=20\\) m/s. An elastic bounce off something far more massive sends it back at the same relative speed: 20 m/s away from the train, toward you.</p><p>Back in your frame, add the train's velocity toward you: \\(20+5=25\\) m/s toward you. The ball gains speed because the train was moving into it, like a bat hitting a pitch.</p>",
     "formulas": [
      "work/momentum-conservation",
      "forces/velocity-change"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q4",
     "q": "<p>From the top of a cliff you throw two identical stones with the same speed: stone 1 straight up, stone 2 straight down. Neglect air resistance. From the moment each leaves your hand until it reaches the bottom, how do the changes in momentum (\\(|\\Delta\\vec p|\\)) and in kinetic energy (\\(\\Delta K\\)) compare?</p>",
     "choices": [
      "\\(|\\Delta\\vec p_1|\\gt|\\Delta\\vec p_2|\\) and \\(\\Delta K_1=\\Delta K_2\\)",
      "\\(|\\Delta\\vec p_1|=|\\Delta\\vec p_2|\\) and \\(\\Delta K_1=\\Delta K_2\\)",
      "\\(|\\Delta\\vec p_1|\\lt|\\Delta\\vec p_2|\\) and \\(\\Delta K_1=\\Delta K_2\\)",
      "\\(|\\Delta\\vec p_1|=|\\Delta\\vec p_2|\\) and \\(\\Delta K_1\\gt\\Delta K_2\\)",
      "\\(|\\Delta\\vec p_1|\\gt|\\Delta\\vec p_2|\\) and \\(\\Delta K_1\\gt\\Delta K_2\\)"
     ],
     "correct": 0,
     "ans": "\\(|\\Delta\\vec p_1|\\gt|\\Delta\\vec p_2|\\) and \\(\\Delta K_1=\\Delta K_2\\)",
     "sol": "<p><b>Energy:</b> gravity does work \\(mgh\\) on each stone, since each ends up the same height \\(h\\) below where it started. So \\(\\Delta K_1=\\Delta K_2\\). (They land with the same speed.)</p><p><b>Momentum:</b> the impulse is \\(mg\\,\\Delta t\\). Stone 1 goes up first and is in the air longer, so it gets more impulse: \\(|\\Delta\\vec p_1|\\gt|\\Delta\\vec p_2|\\). Check: stone 1 goes from \\(v\\) up to \\(v_f\\) down, a change of \\(m(v+v_f)\\); stone 2 goes from \\(v\\) down to \\(v_f\\) down, only \\(m(v_f-v)\\).</p>",
     "formulas": [
      "work/impulse",
      "work/work-energy-theorem"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q2",
     "q": "<p>A uniform square plate is 12 cm on a side. Its top right quarter (a 6 cm by 6 cm square) is cut out, as shown. Using axes through the center O of the original square, where is the center of mass of the remaining L-shaped piece?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 275\" role=\"img\" aria-label=\"A uniform square plate 12 centimeters on a side with its top right quarter cut out, and x and y axes through the center O of the original square\" style=\"width:100%;max-width:360px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv6q5\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><path d=\"M60,30 L160,30 L160,130 L260,130 L260,230 L60,230 z\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M160,30 L260,30 L260,130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 4\"/><text x=\"210.0\" y=\"84.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">cut out</text><line x1=\"40.0\" y1=\"130.0\" x2=\"290.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv6q5)\"/><line x1=\"160.0\" y1=\"250.0\" x2=\"160.0\" y2=\"5.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv6q5)\"/><text x=\"292.0\" y=\"146.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-style=\"italic\">x</text><text x=\"170.0\" y=\"18.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"13\" font-style=\"italic\">y</text><circle cx=\"160.0\" cy=\"130.0\" r=\"3.0\" fill=\"currentColor\"/><text x=\"154.0\" y=\"124.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">O</text><line x1=\"60.0\" y1=\"244.0\" x2=\"260.0\" y2=\"244.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"160.0\" y=\"260.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">12 cm</text></svg></figure>",
     "choices": [
      "\\((0,\\,0)\\)",
      "\\((-1\\text{ cm},\\,-1\\text{ cm})\\)",
      "\\((-1.5\\text{ cm},\\,-1.5\\text{ cm})\\)",
      "\\((-2\\text{ cm},\\,-2\\text{ cm})\\)",
      "\\((-3\\text{ cm},\\,-3\\text{ cm})\\)"
     ],
     "correct": 1,
     "ans": "\\((-1\\text{ cm},\\,-1\\text{ cm})\\)",
     "sol": "<p>Think of the full square (center of mass at O) as the L-shape plus the cut-out piece. The cut-out piece has \\(\\tfrac14\\) of the mass, centered at \\((3,3)\\) cm. The L-shape has \\(\\tfrac34\\) of the mass, at an unknown \\((x,y)\\).</p><p>\\(\\tfrac34x+\\tfrac14(3)=0\\), so \\(x=-1\\) cm, and the same for \\(y\\). The center of mass shifts away from the hole, along the diagonal.</p><p>Another way: the three remaining quarters are centered at \\((-3,3)\\), \\((-3,-3)\\) and \\((3,-3)\\); their average is \\((-1,-1)\\).</p>",
     "formulas": [
      "work/center-of-mass"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q8",
     "q": "<p>A yo-yo is a uniform solid disk of mass \\(m\\), with its string wound around its rim. You hold the end of its string still, and the yo-yo falls, unwinding the string, which stays vertical. What is the tension in the string while it falls?</p>",
     "choices": [
      "0",
      "\\(mg/3\\)",
      "\\(mg/2\\)",
      "\\(2mg/3\\)",
      "\\(mg\\)"
     ],
     "correct": 1,
     "ans": "\\(mg/3\\)",
     "sol": "<p>Center of mass: \\(mg-T=ma\\). Rotation about the center: \\(TR=I\\alpha=\\tfrac12mR^2\\cdot\\dfrac aR\\), so \\(T=\\tfrac12ma\\).</p><p>Then \\(mg=\\tfrac32ma\\), so \\(a=\\tfrac23g\\) and \\(T=\\tfrac12m\\cdot\\tfrac23g=\\tfrac13mg\\).</p><p>The tension can't be \\(mg\\) (then it wouldn't fall) or 0 (then it wouldn't spin).</p>",
     "formulas": [
      "torque/newton-for-rotation",
      "torque/newton-for-the-center-of-mass",
      "inertia/common-shapes"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q7",
     "q": "<p>A uniform rod of mass \\(m\\) and length \\(L\\) is hinged at one end, held horizontal, and released from rest, as shown. The hinge has no friction. Right at the instant of release, what is the acceleration of the free end of the rod? (For a rod about one end, \\(I=\\tfrac13mL^2\\).)</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 195\" role=\"img\" aria-label=\"A uniform rod hinged at a wall at its left end, held horizontal and then released\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv6q7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"40.0\" y1=\"40.0\" x2=\"40.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40.0\" y1=\"40.0\" x2=\"32.0\" y2=\"48.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"52.0\" x2=\"32.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"64.0\" x2=\"32.0\" y2=\"72.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"76.0\" x2=\"32.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"88.0\" x2=\"32.0\" y2=\"96.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"100.0\" x2=\"32.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"112.0\" x2=\"32.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"124.0\" x2=\"32.0\" y2=\"132.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"136.0\" x2=\"32.0\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"148.0\" x2=\"32.0\" y2=\"156.0\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"44.0\" cy=\"100.0\" r=\"5.0\" fill=\"currentColor\"/><rect x=\"44.0\" y=\"94.0\" width=\"280.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"184.0\" y=\"84.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">uniform rod, mass m, length L</text><text x=\"44.0\" y=\"182.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">hinge</text><text x=\"324.0\" y=\"130.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">free end</text><path d=\"M300,120 A260,260 0 0 1 270,170\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"4 4\" marker-end=\"url(#ah-fv6q7)\"/></svg></figure>",
     "choices": [
      "\\(g/2\\)",
      "\\(3g/4\\)",
      "\\(g\\)",
      "\\(3g/2\\)",
      "\\(2g\\)"
     ],
     "correct": 3,
     "ans": "\\(3g/2\\)",
     "sol": "<p>Torque about the hinge from gravity, which acts at the center of mass, \\(L/2\\) away: \\(\\tau=mg\\tfrac L2\\).</p><p>\\(\\alpha=\\dfrac{\\tau}{I}=\\dfrac{mgL/2}{mL^2/3}=\\dfrac{3g}{2L}\\). The free end is at distance \\(L\\), so \\(a=\\alpha L=\\tfrac32g\\).</p><p>The center of mass accelerates at \\(\\alpha\\tfrac L2=\\tfrac34g\\), less than \\(g\\) because the hinge pushes up. The far end beats free fall: a coin resting there would be left behind.</p>",
     "formulas": [
      "torque/newton-for-rotation",
      "inertia/rod"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q5",
     "q": "<p>A small puck of mass \\(m\\) on a frictionless table is tied to a string that runs down through a small hole in the table. The puck moves in a circle of radius \\(r\\) at speed \\(v\\). From below, you slowly pull the string until the radius is \\(r/2\\). What is the puck's new speed, and how much work did you do?</p>",
     "choices": [
      "\\(v\\); no work",
      "\\(2v\\); no work",
      "\\(2v\\); work \\(\\tfrac32mv^2\\)",
      "\\(2v\\); work \\(mv^2\\)",
      "\\(4v\\); work \\(\\tfrac{15}2mv^2\\)"
     ],
     "correct": 2,
     "ans": "\\(2v\\); work \\(\\tfrac32mv^2\\)",
     "sol": "<p>The string pulls straight toward the hole, so it exerts no torque about the hole: angular momentum \\(mvr\\) stays the same. Halving \\(r\\) doubles \\(v\\).</p><p>Kinetic energy goes from \\(\\tfrac12mv^2\\) to \\(\\tfrac12m(2v)^2=2mv^2\\). The only thing doing work is your pull, so \\(W=2mv^2-\\tfrac12mv^2=\\tfrac32mv^2\\).</p>",
     "formulas": [
      "angmom/conservation",
      "work/work-energy-theorem"
     ]
    }
   ]
  },
  {
   "id": "7",
   "name": "Version 7 (harder)",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q2",
     "q": "<p>Two skaters stand at rest on smooth ice, 12 m apart, each holding one end of a light rope. Ana has mass 50 kg and Ben has mass 70 kg. Ana pulls the rope in hand over hand until they meet. Neglect friction with the ice. How far from Ana's starting point do they meet?</p>",
     "choices": [
      "4 m",
      "5 m",
      "6 m",
      "7 m",
      "12 m"
     ],
     "correct": 3,
     "ans": "7 m",
     "sol": "<p>No horizontal outside force acts, so the center of mass stays where it started, and that is where they meet. It doesn't matter who pulls.</p><p>Measured from Ana: \\(x_{cm}=\\dfrac{50(0)+70(12)}{50+70}=\\dfrac{840}{120}=7\\) m.</p><p>So Ana moves 7 m and Ben moves 5 m. The lighter skater moves farther.</p>",
     "formulas": [
      "work/center-of-mass",
      "work/momentum-conservation"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q6",
     "q": "<p>Two blocks sit at rest on frictionless ice, not touching: a 1 kg block and a 3 kg block. You push only the 1 kg block with a steady horizontal force of 4 N. What is the acceleration of the center of mass of the two-block system?</p>",
     "choices": [
      "0",
      "1 m/s<sup>2</sup>",
      "1.33 m/s<sup>2</sup>",
      "2 m/s<sup>2</sup>",
      "4 m/s<sup>2</sup>"
     ],
     "correct": 1,
     "ans": "1 m/s<sup>2</sup>",
     "sol": "<p>The center of mass of a system moves as if the total outside force acted on the total mass: \\(a_{cm}=\\dfrac{F_\\text{ext}}{M}=\\dfrac{4}{1+3}=1\\) m/s<sup>2</sup>.</p><p>Check: the 1 kg block accelerates at 4 m/s<sup>2</sup> and the 3 kg block at 0, and \\(\\dfrac{(1)(4)+(3)(0)}{4}=1\\) m/s<sup>2</sup>. It doesn't matter which block you push.</p>",
     "formulas": [
      "work/center-of-mass",
      "forces/second-law"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q5",
     "q": "<p>A 3 kg mass and a 1 kg mass hang on either side of a light, frictionless pulley. A light spring scale is part of the string above the 3 kg mass, as shown. The masses are released and start moving. What does the scale read while they move? Use \\(g=9.81\\) m/s<sup>2</sup>.</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 235\" role=\"img\" aria-label=\"Two masses, 3 kilograms and 1 kilogram, hanging on either side of a pulley, with a spring scale in the string above the 3 kilogram mass\" style=\"width:100%;max-width:300px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv7q3\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"130.0\" y1=\"20.0\" x2=\"230.0\" y2=\"20.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"130.0\" y1=\"20.0\" x2=\"138.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"142.0\" y1=\"20.0\" x2=\"150.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"154.0\" y1=\"20.0\" x2=\"162.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"166.0\" y1=\"20.0\" x2=\"174.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"178.0\" y1=\"20.0\" x2=\"186.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"190.0\" y1=\"20.0\" x2=\"198.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"202.0\" y1=\"20.0\" x2=\"210.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"214.0\" y1=\"20.0\" x2=\"222.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"226.0\" y1=\"20.0\" x2=\"234.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"180.0\" y1=\"20.0\" x2=\"180.0\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"180.0\" cy=\"70.0\" r=\"22.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"180.0\" cy=\"70.0\" r=\"3.0\" fill=\"currentColor\"/><line x1=\"158.0\" y1=\"70.0\" x2=\"158.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"146.0\" y=\"110.0\" width=\"24.0\" height=\"40.0\" fill=\"currentColor\" fill-opacity=\"0.05\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"142.0\" y=\"134.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"11\">scale</text><line x1=\"150.0\" y1=\"114.0\" x2=\"166.0\" y2=\"114.0\" stroke=\"currentColor\" stroke-width=\"0.8\"/><line x1=\"150.0\" y1=\"120.0\" x2=\"166.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.8\"/><line x1=\"150.0\" y1=\"126.0\" x2=\"166.0\" y2=\"126.0\" stroke=\"currentColor\" stroke-width=\"0.8\"/><line x1=\"150.0\" y1=\"132.0\" x2=\"166.0\" y2=\"132.0\" stroke=\"currentColor\" stroke-width=\"0.8\"/><line x1=\"150.0\" y1=\"138.0\" x2=\"166.0\" y2=\"138.0\" stroke=\"currentColor\" stroke-width=\"0.8\"/><line x1=\"150.0\" y1=\"144.0\" x2=\"166.0\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"0.8\"/><line x1=\"158.0\" y1=\"150.0\" x2=\"158.0\" y2=\"175.0\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"134.0\" y=\"175.0\" width=\"48.0\" height=\"48.0\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"158.0\" y=\"204.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">3 kg</text><line x1=\"202.0\" y1=\"70.0\" x2=\"202.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"186.0\" y=\"120.0\" width=\"32.0\" height=\"32.0\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"202.0\" y=\"141.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">1 kg</text></svg></figure>",
     "choices": [
      "9.81 N",
      "14.7 N",
      "19.6 N",
      "29.4 N",
      "39.2 N"
     ],
     "correct": 1,
     "ans": "About 14.7 N",
     "sol": "<p>The scale reads the tension. The whole system accelerates at \\(a=\\dfrac{(3-1)g}{3+1}=\\dfrac g2\\).</p><p>For the 1 kg mass, which speeds up going up: \\(T-mg=ma\\), so \\(T=1(g+g/2)=1.5g\\approx14.7\\) N. (Check with the 3 kg mass: \\(3g-T=3(g/2)\\) gives \\(T=1.5g\\) too.)</p><p>The tension is between the two weights, 9.81 N and 29.4 N. It would be 29.4 N only if the 1 kg side were held still.</p>",
     "formulas": [
      "forces/second-law"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q8",
     "q": "<p>You lift a 60 kg crate slowly and steadily with the block and tackle shown, in which four rope segments hold up the moving pulleys. Neglect the mass of the pulleys and rope and any friction. You pull 2 m of rope through your hands. How much work do you do? Use \\(g=9.81\\) m/s<sup>2</sup>.</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 225\" role=\"img\" aria-label=\"A block and tackle: four rope segments run between a fixed pulley block on the ceiling and a moving pulley block holding a 60 kilogram crate, with the free end of the rope pulled down\" style=\"width:100%;max-width:320px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv7q4\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"100.0\" y1=\"18.0\" x2=\"260.0\" y2=\"18.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"100.0\" y1=\"18.0\" x2=\"108.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"112.0\" y1=\"18.0\" x2=\"120.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"124.0\" y1=\"18.0\" x2=\"132.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"136.0\" y1=\"18.0\" x2=\"144.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"148.0\" y1=\"18.0\" x2=\"156.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"160.0\" y1=\"18.0\" x2=\"168.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"172.0\" y1=\"18.0\" x2=\"180.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"184.0\" y1=\"18.0\" x2=\"192.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"196.0\" y1=\"18.0\" x2=\"204.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"208.0\" y1=\"18.0\" x2=\"216.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"220.0\" y1=\"18.0\" x2=\"228.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"232.0\" y1=\"18.0\" x2=\"240.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"244.0\" y1=\"18.0\" x2=\"252.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"256.0\" y1=\"18.0\" x2=\"264.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"180.0\" y1=\"18.0\" x2=\"180.0\" y2=\"32.0\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"125.0\" y=\"32.0\" width=\"110.0\" height=\"24.0\" fill=\"currentColor\" fill-opacity=\"0.25\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"180.0\" y=\"48.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">fixed pulleys</text><rect x=\"125.0\" y=\"130.0\" width=\"110.0\" height=\"24.0\" fill=\"currentColor\" fill-opacity=\"0.25\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"180.0\" y=\"146.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">moving pulleys</text><line x1=\"150.0\" y1=\"56.0\" x2=\"150.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"170.0\" y1=\"56.0\" x2=\"170.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"190.0\" y1=\"56.0\" x2=\"190.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"210.0\" y1=\"56.0\" x2=\"210.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"180.0\" y1=\"154.0\" x2=\"180.0\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"150.0\" y=\"170.0\" width=\"60.0\" height=\"44.0\" fill=\"currentColor\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"180.0\" y=\"197.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">60 kg</text><path d=\"M235,44 Q255,44 258,80 L258,150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"272.0\" y1=\"110.0\" x2=\"272.0\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1.8\" marker-end=\"url(#ah-fv7q4)\"/><text x=\"280.0\" y=\"135.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">you pull</text><text x=\"118.0\" y=\"95.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">4 rope segments</text></svg></figure>",
     "choices": [
      "74 J",
      "147 J",
      "294 J",
      "589 J",
      "1177 J"
     ],
     "correct": 2,
     "ans": "About 294 J",
     "sol": "<p>One way: four segments hold up the crate, so each carries \\(mg/4\\), and the rope tension (your pull) is \\(mg/4=147\\) N. Work \\(=(147)(2)\\approx294\\) J.</p><p>Other way: pulling 2 m of rope shortens each of the 4 segments by 0.5 m, so the crate rises 0.5 m. Work = gain in potential energy \\(=mgh=(60)(9.81)(0.5)\\approx294\\) J.</p><p>The pulleys cut the force by 4 but make you pull 4 times as far: same work. 1177 J would be lifting the crate 2 m.</p>",
     "formulas": [
      "work/work",
      "work/potential-energies"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q10",
     "q": "<p>A 10 g bullet moving at 400 m/s hits a 1.99 kg wooden block hanging at rest from long strings and stays inside it. How high does the block (with the bullet) swing above its starting point? Use \\(g=9.81\\) m/s<sup>2</sup>.</p>",
     "choices": [
      "0.10 m",
      "0.20 m",
      "0.41 m",
      "0.82 m",
      "2.0 m"
     ],
     "correct": 1,
     "ans": "About 0.20 m",
     "sol": "<p><b>Collision</b> (momentum conserved, energy not): \\((0.01)(400)=(2.00)V\\), so \\(V=2\\) m/s.</p><p><b>Swing</b> (energy conserved): \\(\\tfrac12V^2=gh\\), so \\(h=\\dfrac{4}{2(9.81)}\\approx0.20\\) m.</p><p>Using energy conservation through the collision itself would wildly overestimate the height; most of the bullet's kinetic energy goes into heat and damage.</p>",
     "formulas": [
      "work/momentum-conservation",
      "work/potential-energies"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q2",
     "q": "<p>A uniform ladder leans against a smooth (frictionless) wall, with its foot on a rough floor. A person starts climbing the ladder, as shown, and it doesn't slip. As the person climbs higher, what happens to the friction force from the floor on the ladder?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 350 245\" role=\"img\" aria-label=\"A uniform ladder leaning against a smooth wall on a rough floor, with a person partway up and climbing\" style=\"width:100%;max-width:340px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv7q6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"20.0\" y1=\"210.0\" x2=\"330.0\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20.0\" y1=\"210.0\" x2=\"12.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"210.0\" x2=\"24.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"44.0\" y1=\"210.0\" x2=\"36.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"56.0\" y1=\"210.0\" x2=\"48.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"68.0\" y1=\"210.0\" x2=\"60.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"210.0\" x2=\"72.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"210.0\" x2=\"84.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"210.0\" x2=\"96.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"210.0\" x2=\"108.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"210.0\" x2=\"120.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"210.0\" x2=\"132.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"210.0\" x2=\"144.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"210.0\" x2=\"156.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"210.0\" x2=\"168.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"188.0\" y1=\"210.0\" x2=\"180.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"210.0\" x2=\"192.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"212.0\" y1=\"210.0\" x2=\"204.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"210.0\" x2=\"216.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236.0\" y1=\"210.0\" x2=\"228.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"248.0\" y1=\"210.0\" x2=\"240.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"260.0\" y1=\"210.0\" x2=\"252.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"272.0\" y1=\"210.0\" x2=\"264.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"210.0\" x2=\"276.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"210.0\" x2=\"288.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"308.0\" y1=\"210.0\" x2=\"300.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"320.0\" y1=\"210.0\" x2=\"312.0\" y2=\"218.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"20.0\" x2=\"300.0\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"300.0\" y1=\"20.0\" x2=\"308.0\" y2=\"28.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"32.0\" x2=\"308.0\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"44.0\" x2=\"308.0\" y2=\"52.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"56.0\" x2=\"308.0\" y2=\"64.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"68.0\" x2=\"308.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"80.0\" x2=\"308.0\" y2=\"88.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"92.0\" x2=\"308.0\" y2=\"100.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"104.0\" x2=\"308.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"116.0\" x2=\"308.0\" y2=\"124.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"128.0\" x2=\"308.0\" y2=\"136.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"140.0\" x2=\"308.0\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"152.0\" x2=\"308.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"164.0\" x2=\"308.0\" y2=\"172.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"176.0\" x2=\"308.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"188.0\" x2=\"308.0\" y2=\"196.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"300.0\" y1=\"200.0\" x2=\"308.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"210.0\" x2=\"300.0\" y2=\"40.0\" stroke=\"currentColor\" stroke-opacity=\"0.55\" stroke-width=\"6\"/><circle cx=\"151.0\" cy=\"104.5\" r=\"8.0\" fill=\"currentColor\" fill-opacity=\"0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"151.0\" y1=\"112.5\" x2=\"155.0\" y2=\"138.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"153.0\" y1=\"120.5\" x2=\"167.0\" y2=\"126.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"155.0\" y1=\"138.5\" x2=\"147.0\" y2=\"152.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"155.0\" y1=\"138.5\" x2=\"163.0\" y2=\"150.5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"150.0\" y=\"230.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">rough floor</text><text x=\"296.0\" y=\"232.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">smooth wall</text><line x1=\"179.0\" y1=\"114.5\" x2=\"217.0\" y2=\"84.5\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\" marker-end=\"url(#ah-fv7q6)\"/><text x=\"221.0\" y=\"86.5\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">climbing</text></svg></figure>",
     "choices": [
      "It increases.",
      "It decreases.",
      "It stays the same.",
      "It is zero, because the ladder doesn't slip.",
      "It increases, then decreases once the person passes the middle."
     ],
     "correct": 0,
     "ans": "It increases.",
     "sol": "<p>The only horizontal forces are the wall's push \\(N_w\\) (away from the wall) and friction \\(f\\) at the floor (toward the wall), so \\(f=N_w\\).</p><p>Take torques about the foot of the ladder. The weights of the ladder and the person try to rotate it down toward the floor; only \\(N_w\\), acting at the top, balances them. As the person climbs, their weight acts farther (horizontally) from the foot, so \\(N_w\\) must grow, and so must \\(f\\). That is why ladders tend to slip when you are near the top.</p>",
     "formulas": [
      "torque/static-equilibrium",
      "torque/friction-limits"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q6",
     "q": "<p>Two identical disks lie flat on frictionless ice, as shown from above. You pull each with the same force \\(F\\) for the same short time. In case I you pull at the center; in case II you pull on a string wound around the rim. Compare the accelerations of the disks' centers and the kinetic energies they end up with.</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 220\" role=\"img\" aria-label=\"Top view of two identical disks on frictionless ice: in case I a force F pulls at the center, in case II the same force pulls on a string wound around the rim\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv7q7\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><circle cx=\"100.0\" cy=\"110.0\" r=\"55.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"100.0\" cy=\"110.0\" r=\"3.0\" fill=\"currentColor\"/><line x1=\"100.0\" y1=\"110.0\" x2=\"190.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"2.2\" marker-end=\"url(#ah-fv7q7)\"/><text x=\"180.0\" y=\"100.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-style=\"italic\">F</text><text x=\"100.0\" y=\"187.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">pulled at the center</text><text x=\"100.0\" y=\"207.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">I</text><circle cx=\"300.0\" cy=\"110.0\" r=\"55.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"300.0\" cy=\"110.0\" r=\"3.0\" fill=\"currentColor\"/><line x1=\"300.0\" y1=\"55.0\" x2=\"370.0\" y2=\"55.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"370.0\" y1=\"55.0\" x2=\"395.0\" y2=\"55.0\" stroke=\"currentColor\" stroke-width=\"2.2\" marker-end=\"url(#ah-fv7q7)\"/><text x=\"380.0\" y=\"45.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-style=\"italic\">F</text><text x=\"300.0\" y=\"187.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">string wound around rim</text><text x=\"300.0\" y=\"207.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">II</text><text x=\"200.0\" y=\"22.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">top view, both on frictionless ice</text></svg></figure>",
     "choices": [
      "Disk II's center accelerates less, and both end with the same kinetic energy.",
      "Disk II's center accelerates more, and it ends with more kinetic energy.",
      "The centers accelerate equally, and both end with the same kinetic energy.",
      "Disk II's center accelerates less, and it ends with less kinetic energy.",
      "The centers accelerate equally, but disk II ends with more kinetic energy."
     ],
     "correct": 4,
     "ans": "Equal center accelerations, but disk II ends with more kinetic energy.",
     "sol": "<p>The center of mass moves as if the net outside force acted there: \\(a_{cm}=F/M\\) in both cases, no matter where the force is applied. So the centers move identically.</p><p>Disk II also spins, so it has extra rotational kinetic energy on top of the same translational kinetic energy. That energy comes from extra work: the string end moves farther than the center, because the rope also unwinds, so the force acts over a longer distance.</p>",
     "formulas": [
      "torque/newton-for-the-center-of-mass",
      "rotenergy/rotational-kinetic-energy"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q8",
     "q": "<p>Seen from above, a uniform rod of mass 2 kg and length 1 m lies on a frictionless table, pivoted at its center. A 1 kg lump of clay slides at 6 m/s perpendicular to the rod, hits one end, and sticks. What is the angular speed just afterward? (A rod about its center: \\(I=\\tfrac1{12}ML^2\\).)</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 240\" role=\"img\" aria-label=\"Top view of a 2 kilogram, 1 meter rod pivoted at its center, with a 1 kilogram lump of clay moving at 6 meters per second perpendicular to the rod toward one end\" style=\"width:100%;max-width:340px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv7q8\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><rect x=\"172.0\" y=\"20.0\" width=\"16.0\" height=\"200.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"180.0\" cy=\"120.0\" r=\"5.0\" fill=\"currentColor\"/><text x=\"194.0\" y=\"125.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">pivot</text><circle cx=\"60.0\" cy=\"28.0\" r=\"8.0\" fill=\"currentColor\"/><line x1=\"70.0\" y1=\"28.0\" x2=\"160.0\" y2=\"28.0\" stroke=\"currentColor\" stroke-width=\"2\" marker-end=\"url(#ah-fv7q8)\"/><text x=\"110.0\" y=\"16.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\">6 m/s</text><text x=\"60.0\" y=\"50.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">1 kg clay</text><text x=\"196.0\" y=\"210.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"12\">rod: 2 kg, 1 m long</text><text x=\"330.0\" y=\"20.0\" text-anchor=\"end\" fill=\"currentColor\" font-size=\"12\">top view</text></svg></figure>",
     "choices": [
      "3 rad/s",
      "6 rad/s",
      "7.2 rad/s",
      "12 rad/s",
      "18 rad/s"
     ],
     "correct": 2,
     "ans": "7.2 rad/s",
     "sol": "<p>The pivot can push, but it exerts no torque about itself, so angular momentum about the pivot is conserved (linear momentum is not).</p><p>Before: \\(L=mvr=(1)(6)(0.5)=3\\) kg·m<sup>2</sup>/s.</p><p>After: \\(I=\\tfrac1{12}(2)(1)^2+(1)(0.5)^2=\\tfrac16+\\tfrac14=\\tfrac5{12}\\) kg·m<sup>2</sup>, so \\(\\omega=\\dfrac{3}{5/12}=7.2\\) rad/s.</p><p>12 rad/s forgets the clay's own moment of inertia; 18 rad/s forgets the rod's.</p>",
     "formulas": [
      "angmom/conservation",
      "inertia/rod",
      "inertia/point-masses"
     ]
    }
   ]
  },
  {
   "id": "8",
   "name": "Version 8 (harder)",
   "problems": [
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q6",
     "q": "<p>A 40 kg child runs at 4 m/s and jumps onto a 10 kg sled that is at rest on smooth ice. What is the horizontal velocity of the center of mass of the child-plus-sled system just <b>before</b> the child lands on the sled, and just <b>after</b>?</p>",
     "choices": [
      "3.2 m/s before, and 3.2 m/s after",
      "0 before, and 3.2 m/s after",
      "4 m/s before, and 3.2 m/s after",
      "4 m/s before, and 4 m/s after",
      "2 m/s before, and 3.2 m/s after"
     ],
     "correct": 0,
     "ans": "3.2 m/s before and after.",
     "sol": "<p>No horizontal outside force acts on child plus sled, so the center of mass moves at constant velocity the whole time.</p><p>\\(v_{cm}=\\dfrac{(40)(4)+(10)(0)}{50}=3.2\\) m/s before. Afterward they move together at \\(\\dfrac{160}{50}=3.2\\) m/s, the same.</p><p>The collision changes the individual speeds and loses kinetic energy, but it can't change the center of mass velocity.</p>",
     "formulas": [
      "work/center-of-mass",
      "work/momentum-conservation"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q7",
     "q": "<p>A uniform plank 6 m long with mass 30 kg lies on a flat roof, with 4 m on the roof and 2 m sticking out past the edge, as shown. A 20 kg cat walks out along the plank past the edge. How far past the edge can the cat go before the plank starts to tip?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 260\" role=\"img\" aria-label=\"A uniform 6 meter, 30 kilogram plank lying on a flat roof with 4 meters on the roof and 2 meters sticking out past the edge, and a 20 kilogram cat walking out on the overhang\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv8q2\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><rect x=\"20.0\" y=\"110.0\" width=\"220.0\" height=\"110.0\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"130.0\" y=\"170.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">roof</text><rect x=\"40.0\" y=\"98.0\" width=\"300.0\" height=\"12.0\" fill=\"currentColor\" fill-opacity=\"0.15\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"140.0\" y=\"90.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">uniform plank: 30 kg, 6 m</text><line x1=\"40.0\" y1=\"240.0\" x2=\"40.0\" y2=\"250.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"240.0\" y1=\"240.0\" x2=\"240.0\" y2=\"250.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"340.0\" y1=\"240.0\" x2=\"340.0\" y2=\"250.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"130.0\" y1=\"245.0\" x2=\"40.0\" y2=\"245.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv8q2)\"/><line x1=\"150.0\" y1=\"245.0\" x2=\"240.0\" y2=\"245.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv8q2)\"/><text x=\"140.0\" y=\"240.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">4 m</text><line x1=\"280.0\" y1=\"245.0\" x2=\"240.0\" y2=\"245.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv8q2)\"/><line x1=\"300.0\" y1=\"245.0\" x2=\"340.0\" y2=\"245.0\" stroke=\"currentColor\" stroke-width=\"1\" marker-end=\"url(#ah-fv8q2)\"/><text x=\"290.0\" y=\"240.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">2 m</text><line x1=\"240.0\" y1=\"110.0\" x2=\"240.0\" y2=\"240.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3 4\"/><path d=\"M270,98 q6,-14 18,-10 q10,4 6,10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"296.0\" cy=\"84.0\" r=\"5.0\" fill=\"currentColor\" fill-opacity=\"0\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"290.0\" y=\"70.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\">20 kg cat</text></svg></figure>",
     "choices": [
      "0.5 m",
      "1 m",
      "1.5 m",
      "2 m, right to the end, where it just starts to tip",
      "It can reach the end without the plank tipping."
     ],
     "correct": 2,
     "ans": "1.5 m",
     "sol": "<p>At the moment it starts to tip, the roof pushes only at the edge, so take torques about the edge.</p><p>The plank's center of mass is at its middle, 3 m from either end, which is 1 m back from the edge (on the roof side). Tipping starts when the cat's torque equals the plank's: \\((20)x=(30)(1)\\), so \\(x=1.5\\) m.</p><p>Another way to see it: the plank tips once the combined center of mass of plank plus cat moves past the edge.</p>",
     "formulas": [
      "torque/static-equilibrium",
      "work/center-of-mass"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q3",
     "q": "<p>A projectile is launched from level ground with kinetic energy \\(K\\). It stays in the air for a time \\(t\\) and lands a distance \\(d\\) away. If it is launched at the same angle with kinetic energy \\(4K\\), how do its time in the air and its range change? Neglect air resistance.</p>",
     "choices": [
      "Range \\(2d\\), time \\(t\\)",
      "Range \\(4d\\), time \\(t\\)",
      "Range \\(2d\\), time \\(2t\\)",
      "Range \\(4d\\), time \\(2t\\)",
      "Range \\(16d\\), time \\(4t\\)"
     ],
     "correct": 3,
     "ans": "Range \\(4d\\), time \\(2t\\)",
     "sol": "<p>Four times the kinetic energy means twice the speed (\\(K\\propto v^2\\)), so both the vertical and horizontal parts of the velocity double.</p><p>Time in the air depends on the vertical part: \\(t=2v_y/g\\), so it doubles. Range is horizontal speed times time: twice as fast for twice as long, so \\(4d\\).</p>",
     "formulas": [
      "forces/projectiles",
      "work/k-and-p"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q7",
     "q": "<p>A 1 kg cart moving at 3 m/s catches up with a 2 kg cart moving at 1 m/s in the same direction on a frictionless track. They collide <b>elastically</b>. What are their velocities afterward (forward is the original direction of motion)?</p>",
     "choices": [
      "1 kg: 1 m/s; 2 kg: 2 m/s",
      "1 kg: 1 m/s; 2 kg: 3 m/s",
      "Both: 5/3 m/s",
      "1 kg: −1/3 m/s; 2 kg: 8/3 m/s",
      "1 kg: 1/3 m/s; 2 kg: 7/3 m/s"
     ],
     "correct": 4,
     "ans": "1 kg: 1/3 m/s forward; 2 kg: 7/3 m/s forward",
     "sol": "<p>Before: \\(p=(1)(3)+(2)(1)=5\\) kg·m/s and \\(K=\\tfrac12(1)(9)+\\tfrac12(2)(1)=5.5\\) J. An elastic collision keeps both.</p><ul><li><b>1/3 and 7/3:</b> \\(p=\\tfrac13+\\tfrac{14}3=5\\); \\(K=\\tfrac1{18}+\\tfrac{49}9=5.5\\) J. Both conserved.</li><li>1 and 2: \\(p=5\\), but \\(K=4.5\\) J, so energy was lost.</li><li>1 and 3: \\(p=7\\). Momentum not conserved.</li><li>Both 5/3: a sticky collision, \\(K\\approx4.2\\) J.</li><li>−1/3 and 8/3: \\(p=5\\), but \\(K\\approx7.2\\) J, more than before.</li></ul><p>Shortcut: in an elastic collision the relative speed is the same before and after (here 2 m/s), and \\(\\tfrac73-\\tfrac13=2\\).</p>",
     "formulas": [
      "work/momentum-conservation",
      "work/k-and-p"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "MV² exam 2, Q9",
     "q": "<p>You drag a box across a rough floor at constant speed with a rope. Compared with pulling horizontally, what happens to the size of the force you need if you tilt the rope a little upward?</p>",
     "choices": [
      "It is always larger, because only part of your pull is horizontal.",
      "For a small tilt it is smaller, because the upward part of your pull reduces the normal force and so the friction.",
      "It is the same, because the friction coefficient doesn't change.",
      "It is smaller at every angle, all the way up to vertical.",
      "It is zero, because the box moves at constant speed."
     ],
     "correct": 1,
     "ans": "For a small tilt it is smaller, because tilting the rope reduces the normal force and so the friction.",
     "sol": "<p>At constant speed: horizontally \\(F\\cos\\theta=\\mu N\\), vertically \\(N=mg-F\\sin\\theta\\). So \\(F=\\dfrac{\\mu mg}{\\cos\\theta+\\mu\\sin\\theta}\\).</p><p>For a small tilt, \\(\\cos\\theta+\\mu\\sin\\theta\\) is bigger than 1, so \\(F\\) is smaller than \\(\\mu mg\\). Lifting a little takes some weight off the floor, which cuts the friction by more than you lose from not pulling straight. At steep angles it grows again: at 90° you need \\(F=mg\\), which is more than \\(\\mu mg\\) whenever \\(\\mu\\lt1\\).</p>",
     "formulas": [
      "forces/friction",
      "forces/second-law"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Practice exam 3, Q6",
     "q": "<p>A yo-yo rests on a table, as shown. You pull the string horizontally to the right with a gentle force; the string leaves from the <b>bottom</b> of the axle. The yo-yo rolls without slipping. What does it do?</p><figure class=\"p-fig p-svg\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 235\" role=\"img\" aria-label=\"Side view of a yo-yo resting on a table, outer radius R and axle radius r, with the string leaving the bottom of the axle and pulled horizontally to the right\" style=\"width:100%;max-width:420px;height:auto\" font-family=\"sans-serif\" font-size=\"14\"><defs><marker id=\"ah-fv8q6\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs><line x1=\"20.0\" y1=\"200.0\" x2=\"360.0\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20.0\" y1=\"200.0\" x2=\"12.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"200.0\" x2=\"24.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"44.0\" y1=\"200.0\" x2=\"36.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"56.0\" y1=\"200.0\" x2=\"48.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"68.0\" y1=\"200.0\" x2=\"60.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"80.0\" y1=\"200.0\" x2=\"72.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"200.0\" x2=\"84.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"104.0\" y1=\"200.0\" x2=\"96.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"116.0\" y1=\"200.0\" x2=\"108.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"128.0\" y1=\"200.0\" x2=\"120.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"140.0\" y1=\"200.0\" x2=\"132.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"200.0\" x2=\"144.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"200.0\" x2=\"156.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"176.0\" y1=\"200.0\" x2=\"168.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"188.0\" y1=\"200.0\" x2=\"180.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"200.0\" y1=\"200.0\" x2=\"192.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"212.0\" y1=\"200.0\" x2=\"204.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"200.0\" x2=\"216.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236.0\" y1=\"200.0\" x2=\"228.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"248.0\" y1=\"200.0\" x2=\"240.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"260.0\" y1=\"200.0\" x2=\"252.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"272.0\" y1=\"200.0\" x2=\"264.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"200.0\" x2=\"276.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"200.0\" x2=\"288.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"308.0\" y1=\"200.0\" x2=\"300.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"320.0\" y1=\"200.0\" x2=\"312.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"332.0\" y1=\"200.0\" x2=\"324.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"344.0\" y1=\"200.0\" x2=\"336.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"356.0\" y1=\"200.0\" x2=\"348.0\" y2=\"208.0\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"150.0\" cy=\"130.0\" r=\"70.0\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"150.0\" cy=\"130.0\" r=\"30.0\" fill=\"currentColor\" fill-opacity=\"0.3\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"150.0\" cy=\"130.0\" r=\"3.0\" fill=\"currentColor\"/><line x1=\"150.0\" y1=\"160.0\" x2=\"330.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"330.0\" y1=\"160.0\" x2=\"350.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"2.2\" marker-end=\"url(#ah-fv8q6)\"/><text x=\"340.0\" y=\"150.0\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\" font-style=\"italic\">F</text><line x1=\"150.0\" y1=\"130.0\" x2=\"100.3\" y2=\"80.3\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"120.0\" y=\"96.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-style=\"italic\">R</text><line x1=\"150.0\" y1=\"130.0\" x2=\"171.3\" y2=\"108.7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"172.0\" y=\"108.0\" text-anchor=\"start\" fill=\"currentColor\" font-size=\"13\" font-style=\"italic\">r</text><text x=\"190.0\" y=\"226.0\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"11\">string leaves the bottom of the axle</text></svg></figure>",
     "choices": [
      "It rolls to the left, and the string unwinds.",
      "It rolls to the right, and the string winds up.",
      "It spins in place without moving.",
      "It slides to the right without turning.",
      "It rolls to the right, and the string unwinds."
     ],
     "correct": 1,
     "ans": "It rolls to the right, toward your pull, and the string winds up.",
     "sol": "<p>Take torques about the point where the yo-yo touches the table (friction acts there, so it makes no torque about that point). Your pull is horizontal at a height \\(R-r\\) above that point, so it turns the yo-yo clockwise about the contact point: it rolls to the right.</p><p>Rolling to the right, the center moves at \\(\\omega R\\), but the bottom of the axle, where the string leaves, moves at only \\(\\omega(R-r)\\). The yo-yo moves faster than the string end, so it catches up and the string winds up.</p>",
     "formulas": [
      "torque/torque",
      "rotkin/rolling-without-slipping"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q5",
     "q": "<p>A uniform rod of length \\(L\\) hangs straight down from a frictionless hinge at its top end. You give it a sharp push so that its bottom end starts moving with speed \\(v\\). What is the smallest \\(v\\) that lets the rod swing all the way up to horizontal? (For a rod about one end, \\(I=\\tfrac13mL^2\\).)</p>",
     "choices": [
      "\\(\\sqrt{gL}\\)",
      "\\(\\sqrt{2gL}\\)",
      "\\(\\sqrt{3gL}\\)",
      "\\(2\\sqrt{gL}\\)",
      "\\(\\sqrt{6gL}\\)"
     ],
     "correct": 2,
     "ans": "\\(\\sqrt{3gL}\\)",
     "sol": "<p>To reach horizontal, the center of mass must rise by \\(L/2\\), so the rod needs potential energy \\(mg\\tfrac L2\\).</p><p>Its kinetic energy is rotational: \\(\\tfrac12\\cdot\\tfrac13mL^2\\omega^2=mg\\tfrac L2\\), so \\(\\omega^2=\\dfrac{3g}{L}\\).</p><p>The bottom end moves at \\(v=\\omega L=\\sqrt{3gL}\\). \\(\\sqrt{gL}\\) treats the rod as a point mass rising \\(L/2\\); \\(\\sqrt{2gL}\\) treats it as a point mass rising \\(L\\).</p>",
     "formulas": [
      "rotenergy/rotational-kinetic-energy",
      "inertia/rod",
      "work/center-of-mass"
     ]
    },
    {
     "gen": true,
     "keepOrder": true,
     "like": "Spring 2025 exam 3, Q8",
     "q": "<p>A merry-go-round with moment of inertia 300 kg·m<sup>2</sup> and radius 2 m spins at 1 rad/s with negligible friction. A 25 kg child (treat as a point) stands at its edge. The child jumps off in such a way that, just after jumping, they are at rest relative to the ground. What is the merry-go-round's angular speed afterward?</p>",
     "choices": [
      "0.75 rad/s",
      "1 rad/s",
      "1.33 rad/s",
      "2 rad/s",
      "4 rad/s"
     ],
     "correct": 2,
     "ans": "About 1.33 rad/s",
     "sol": "<p>Angular momentum of the merry-go-round plus child is conserved. Before: \\(I=300+(25)(2)^2=400\\) kg·m<sup>2</sup>, so \\(L=400(1)=400\\) kg·m<sup>2</sup>/s.</p><p>After: the child is at rest, so they carry no angular momentum. The merry-go-round alone has \\(L=400\\): \\(\\omega=400/300\\approx1.33\\) rad/s.</p><p>To end up at rest, the child pushed backward on the merry-go-round, which speeds it up. If the child just stepped off without pushing, it would keep turning at 1 rad/s.</p>",
     "formulas": [
      "angmom/conservation",
      "inertia/point-masses"
     ]
    }
   ]
  }
 ]
};
})();

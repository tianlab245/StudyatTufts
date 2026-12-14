/* Calc 2 problems. Teacher problems are labeled with the document they came from.
   Problems marked gen are new ones written in the same style. All answers were
   checked with a SymPy script. LaTeX uses \( \) and \[ \] delimiters. */
window.STUDY = window.STUDY || {};
(function () {
const R = String.raw;
const TL = 'Fall 2026 topics list';
const PP = 'Final practice problems';
const F25 = 'Fall 2025 final';
const S23 = 'Spring 2023 exam 2';
const S22 = 'Spring 2022 exam 2';

STUDY.math = {
  id: 'math',
  name: 'Calc 2',
  examLabel: 'Calc 2 final',
  exam: '2026-12-22T08:30:00-05:00',
  intro: R`The final is cumulative, with the heaviest weight on material since exam 2: improper integrals, volumes, arc length, work and mass, parametric curves, and polar coordinates. Expect one question each in the style of midterm 1 and midterm 2, and possibly some multiple choice.`,
  notOnExam: R`Not on the exam, per the lecturer: the alternating series remainder, Taylor's remainder theorem, polar arc length, cot/csc powers, deriving \(\int\sec x\,dx\) (just know it), trig substitution and complex numbers. Problems that the lecturer said to skip (Spring 2023 1c, 2, 3b; Fall 2025 1b, 3, 8, 9; Spring 2022 4) are left out.`,
  topics: [

/* ------------------------------------------------------------------ */
{ id: 'integration', name: 'Integration techniques',
  blurb: 'u-substitution, FTC, integration by parts, trig integrals.',
  subs: [
  { id: 'usub', name: 'u-substitution', formulas: ['integ/u-substitution', 'integ/ftc-part-2'], problems: [
    { src: TL, q: R`Evaluate \(\displaystyle\int x\sin(x^2)\,dx\).`,
      ans: R`\(-\tfrac12\cos(x^2)+C\)`,
      sol: R`<p>Let \(u=x^2\), so \(du=2x\,dx\) and \(x\,dx=\tfrac12du\).</p>
\[\int x\sin(x^2)\,dx=\tfrac12\int\sin u\,du=-\tfrac12\cos u+C=-\tfrac12\cos(x^2)+C.\]` },
    { src: TL, q: R`Evaluate \(\displaystyle\int x^3\sqrt{x^2+1}\,dx\).`,
      ans: R`\(\tfrac15(x^2+1)^{5/2}-\tfrac13(x^2+1)^{3/2}+C\)`,
      sol: R`<p>Let \(u=x^2+1\). Then \(du=2x\,dx\) and \(x^2=u-1\), so split \(x^3\,dx=x^2\cdot x\,dx=(u-1)\tfrac12du\).</p>
\[\tfrac12\int (u-1)\sqrt u\,du=\tfrac12\int\left(u^{3/2}-u^{1/2}\right)du=\tfrac15u^{5/2}-\tfrac13u^{3/2}+C.\]
<p>Back in \(x\): \(\tfrac15(x^2+1)^{5/2}-\tfrac13(x^2+1)^{3/2}+C\), which also equals \(\tfrac1{15}\sqrt{x^2+1}\,(3x^4+x^2-2)+C\).</p>` },
    { src: PP + ', 5(iv)', q: R`Evaluate \(\displaystyle\int_0^1 x(x^2+3)^{100}\,dx\).`,
      ans: R`\(\dfrac{4^{101}-3^{101}}{202}\)`,
      sol: R`<p>Let \(u=x^2+3\), \(du=2x\,dx\). Change the limits: \(x=0\Rightarrow u=3\), \(x=1\Rightarrow u=4\).</p>
\[\tfrac12\int_3^4 u^{100}\,du=\tfrac12\cdot\frac{u^{101}}{101}\Big|_3^4=\frac{4^{101}-3^{101}}{202}.\]` },
    { src: PP + ', 5(v)', q: R`Evaluate \(\displaystyle\int_{-\pi}^{\pi} x^3\cos x\,dx\).`,
      ans: R`\(0\)`,
      sol: R`<p>No integration needed. \(f(x)=x^3\cos x\) is odd: \(f(-x)=(-x)^3\cos(-x)=-x^3\cos x\). An odd function integrated over a symmetric interval \([-a,a]\) gives 0.</p>` },
    { src: PP + ', 5(vi)', q: R`Evaluate \(\displaystyle\int \frac{1}{x\ln x}\,dx\).`,
      ans: R`\(\ln|\ln x|+C\)`,
      sol: R`<p>Let \(u=\ln x\), \(du=\tfrac1x dx\). Then \(\int\frac{du}{u}=\ln|u|+C=\ln|\ln x|+C\).</p>` },
    { src: PP + ', 5(iii)', q: R`Evaluate \(\displaystyle\int_0^1 \frac{x}{x-2}\,dx\).`,
      ans: R`\(1-2\ln 2=1-\ln 4\)`,
      sol: R`<p>Rewrite the fraction: \(\dfrac{x}{x-2}=\dfrac{(x-2)+2}{x-2}=1+\dfrac{2}{x-2}\).</p>
\[\int_0^1\left(1+\frac{2}{x-2}\right)dx=\Big[x+2\ln|x-2|\Big]_0^1=(1+2\ln1)-(0+2\ln2)=1-2\ln2.\]
<p>Sanity check: on \([0,1]\) the integrand is \(\le 0\), and \(1-2\ln 2\approx-0.386\) is negative.</p>` },
    { src: PP + ', 5(ix)', q: R`Evaluate \(\displaystyle\int_{-\sqrt2/2}^{\sqrt2/2} x^3\sqrt{1-x^2}\,dx\).`,
      ans: R`\(0\)`,
      sol: R`<p>\(x^3\sqrt{1-x^2}\) is odd and the interval is symmetric about 0, so the integral is 0. Always look for this before doing any work.</p>` },
    { src: S23 + ', 7(a)', q: R`Evaluate \(\displaystyle\int_0^1 x^3\sqrt{1-x^2}\,dx\).`,
      ans: R`\(\tfrac{2}{15}\)`,
      sol: R`<p>Let \(u=1-x^2\), \(du=-2x\,dx\), and \(x^2=1-u\). Limits: \(x=0\Rightarrow u=1\), \(x=1\Rightarrow u=0\).</p>
\[\int_0^1 x^2\sqrt{1-x^2}\;x\,dx=\int_1^0(1-u)\sqrt u\left(-\tfrac12du\right)=\tfrac12\int_0^1\left(u^{1/2}-u^{3/2}\right)du=\tfrac12\left(\tfrac23-\tfrac25\right)=\tfrac2{15}.\]` },
    { src: F25 + ', 2(b)', note: 'Rebuilt from a blurry scan of the exam. Check the original if anything looks off.',
      q: R`Evaluate \(\displaystyle\int \frac{x^3}{\sqrt{4+x^2}}\,dx\).`,
      ans: R`\(\tfrac13(x^2+4)^{3/2}-4\sqrt{x^2+4}+C=\tfrac13(x^2-8)\sqrt{x^2+4}+C\)`,
      sol: R`<p>Let \(u=4+x^2\), \(du=2x\,dx\), \(x^2=u-4\).</p>
\[\int\frac{x^2\cdot x\,dx}{\sqrt{4+x^2}}=\tfrac12\int\frac{u-4}{\sqrt u}\,du=\tfrac12\int\left(u^{1/2}-4u^{-1/2}\right)du=\tfrac13u^{3/2}-4u^{1/2}+C.\]
<p>So the answer is \(\tfrac13(x^2+4)^{3/2}-4\sqrt{x^2+4}+C\). Factoring out \(\sqrt{x^2+4}\) gives \(\tfrac13(x^2-8)\sqrt{x^2+4}+C\).</p>` },
    { src: S22 + ', 1(b)', note: 'Rebuilt from a blurry scan of the exam.',
      q: R`Find the error (there is only one), explain why it is wrong, and say what should have been done:
\[\int_0^5\frac{2x+1}{\sec(x^2+x)}\,dx=\int_0^5\frac{1}{\sec u}\,du\ \ (u=x^2+x)=\int_0^5\cos u\,du=\sin u\Big|_0^5=\sin 5-\sin 0.\]`,
      ans: R`The limits were not changed. With \(u=x^2+x\), \(x=0\to u=0\) and \(x=5\to u=30\), so the answer is \(\sin 30\).`,
      sol: R`<p>The substitution itself is fine: \(du=(2x+1)dx\) and \(1/\sec u=\cos u\).</p>
<p>The error is the limits. After switching to \(u\), the limits must be \(u\)-values: \(u(0)=0\) and \(u(5)=25+5=30\).</p>
\[\int_0^{30}\cos u\,du=\sin 30.\]
<p>(Or keep \(x\)-limits but switch back to \(x\) first: \(\sin(x^2+x)\big|_0^5=\sin30\).)</p>` },
    { gen: true, like: 'Topics list u-sub', q: R`Evaluate \(\displaystyle\int x^2\cos(x^3)\,dx\).`,
      ans: R`\(\tfrac13\sin(x^3)+C\)`,
      sol: R`<p>Let \(u=x^3\), \(du=3x^2dx\), so \(x^2dx=\tfrac13du\). Then \(\tfrac13\int\cos u\,du=\tfrac13\sin(x^3)+C\).</p>` },
    { gen: true, like: 'Practice problem 5(iv)', q: R`Evaluate \(\displaystyle\int_0^1 x(x^2+1)^5\,dx\).`,
      ans: R`\(\tfrac{21}{4}\)`,
      sol: R`<p>\(u=x^2+1\), \(du=2x\,dx\); limits \(u=1\) to \(u=2\).</p>
\[\tfrac12\int_1^2u^5\,du=\tfrac12\cdot\frac{u^6}{6}\Big|_1^2=\frac{64-1}{12}=\frac{63}{12}=\frac{21}{4}.\]` },
  ]},
  { id: 'ftc', name: 'Fundamental theorem and integral rules', formulas: ['integ/ftc-part-1', 'integ/ftc-part-2', 'integ/odd-function-trick'], problems: [
    { src: F25 + ', 1(e)', q: R`If \(f(x)\) is continuous and \(f(b)>0\), then \(\displaystyle\int_0^x f(t)\,dt\) is`,
      choices: [R`positive at \(x=b\).`, R`increasing at \(x=b\).`, R`not necessarily positive or increasing at \(x=b\).`],
      ans: R`Increasing at \(x=b\).`,
      sol: R`<p>By FTC 1, \(\dfrac{d}{dx}\displaystyle\int_0^x f(t)\,dt=f(x)\). At \(x=b\) the derivative is \(f(b)>0\), so the function is increasing there.</p>
<p>It need not be positive: if \(f\) is very negative on \([0,b)\), the accumulated area can still be negative at \(b\).</p>` },
    { src: PP + ', 3', q: R`Give the linear approximation of \(A(x)=\displaystyle\int_0^x e^{-t^2/2}\,dt\) centered at 0. Does it make sense that the slope is positive?`,
      ans: R`\(A(x)\approx x\)`,
      sol: R`<p>Linear approximation: \(L(x)=A(0)+A'(0)\,x\).</p>
<ul><li>\(A(0)=\int_0^0\cdots=0\).</li><li>FTC 1: \(A'(x)=e^{-x^2/2}\), so \(A'(0)=1\).</li></ul>
<p>So \(A(x)\approx x\). The slope is positive because \(e^{-t^2/2}>0\) everywhere, so \(A\) is always increasing.</p>` },
    { src: PP + ', 4', q: R`Find the derivative of \(f(x)=e^x\sin x\), and evaluate \(\displaystyle\int_0^\pi e^x(\sin x+\cos x)\,dx\).`,
      ans: R`\(f'(x)=e^x(\sin x+\cos x)\); the integral is \(0\).`,
      sol: R`<p>Product rule: \(f'(x)=e^x\sin x+e^x\cos x=e^x(\sin x+\cos x)\).</p>
<p>That is exactly the integrand, so by FTC 2:</p>
\[\int_0^\pi e^x(\sin x+\cos x)\,dx=e^x\sin x\Big|_0^\pi=e^\pi\cdot0-1\cdot0=0.\]` },
    { src: S22 + ', 2', note: 'Rebuilt from a blurry scan of the exam.',
      q: R`Suppose \(\int_0^4 f(x)\,dx=7\) and \(\int_0^4 g(x)\,dx=3\). Give each value if possible, or say there is not enough information.
<ol type="a"><li>\(\int_2^4 f(x)\,dx\)</li><li>\(\int_4^0 g(x)\,dx\)</li><li>\(\int_0^4\frac{1+2f(x)}{2}\,dx\)</li><li>\(\int_0^4 f(x)g(x)\,dx\)</li><li>\(\int_0^4 \frac{f(x)}{g(x)}\,dx\)</li></ol>`,
      ans: R`(a) not enough information (b) \(-3\) (c) \(9\) (d) not enough information (e) not enough information`,
      sol: R`<ol type="a"><li>Knowing the total over \([0,4]\) says nothing about how it splits between \([0,2]\) and \([2,4]\).</li>
<li>Swapping limits flips the sign: \(-3\).</li>
<li>\(\int_0^4\tfrac12dx+\int_0^4f\,dx=2+7=9\).</li>
<li>There is no product rule for integrals: \(\int fg\ne(\int f)(\int g)\) in general.</li>
<li>Same reason, no quotient rule.</li></ol>` },
    { src: S22 + ', 1(a)', note: 'Rebuilt from a blurry scan of the exam.',
      q: R`Find the error, explain it, and fix it:
\[\int_0^5\frac{3x^2}{x^2+1}dx=\int_0^5\frac{3(x^2+1)-3}{x^2+1}dx=\int_0^5\left(3-\frac{3}{x^2+1}\right)dx=3x-3\ln|x^2+1|\Big|_0^5=15-3\ln 26.\]`,
      ans: R`\(\int\frac{1}{x^2+1}dx=\arctan x\), not \(\ln|x^2+1|\). Correct value: \(15-3\arctan 5\).`,
      sol: R`<p>The algebra is right. The mistake is the antiderivative of \(\frac{1}{x^2+1}\). A log only shows up when the top is the derivative of the bottom (here that would need \(2x\) on top).</p>
\[\int_0^5\left(3-\frac{3}{x^2+1}\right)dx=\Big[3x-3\arctan x\Big]_0^5=15-3\arctan5.\]` },
    { gen: true, like: 'FTC 1 with a chain rule', q: R`Find \(\dfrac{d}{dx}\displaystyle\int_1^{x^2} e^{t^2}\,dt\).`,
      ans: R`\(2x\,e^{x^4}\)`,
      sol: R`<p>Let \(F(u)=\int_1^u e^{t^2}dt\), so \(F'(u)=e^{u^2}\) by FTC 1. We want \(\frac{d}{dx}F(x^2)\).</p>
<p>Chain rule: \(F'(x^2)\cdot 2x=e^{(x^2)^2}\cdot2x=2x\,e^{x^4}\).</p>` },
  ]},
  { id: 'parts', name: 'Integration by parts', formulas: ['integ/integration-by-parts'], problems: [
    { src: TL, q: R`Evaluate each:
<ol type="a"><li>\(\int x\sin x\,dx\)</li><li>\(\int x^2\sin x\,dx\)</li><li>\(\int e^x\sin x\,dx\)</li><li>\(\int\ln x\,dx\)</li><li>\(\int x^3\sin(x^2)\,dx\)</li></ol>`,
      ans: R`(a) \(-x\cos x+\sin x+C\) (b) \(-x^2\cos x+2x\sin x+2\cos x+C\) (c) \(\tfrac12e^x(\sin x-\cos x)+C\) (d) \(x\ln x-x+C\) (e) \(-\tfrac12x^2\cos(x^2)+\tfrac12\sin(x^2)+C\)`,
      sol: R`<p>Formula: \(\int u\,dv=uv-\int v\,du\). Pick \(u\) to be the part that gets simpler when you differentiate (LIATE: logs, inverse trig, algebraic, trig, exponential).</p>
<p><b>(a)</b> \(u=x\), \(dv=\sin x\,dx\), so \(du=dx\), \(v=-\cos x\): \(\;-x\cos x+\int\cos x\,dx=-x\cos x+\sin x+C\).</p>
<p><b>(b)</b> \(u=x^2\), \(dv=\sin x\,dx\): \(-x^2\cos x+\int2x\cos x\,dx\). Parts again with \(u=2x\), \(dv=\cos x\,dx\): \(\int2x\cos x\,dx=2x\sin x-\int2\sin x\,dx=2x\sin x+2\cos x\). Total: \(-x^2\cos x+2x\sin x+2\cos x+C\).</p>
<p><b>(c)</b> Call it \(I\). \(u=\sin x\), \(dv=e^xdx\): \(I=e^x\sin x-\int e^x\cos x\,dx\). Parts again, \(u=\cos x\): \(\int e^x\cos x\,dx=e^x\cos x+\int e^x\sin x\,dx=e^x\cos x+I\). So \(I=e^x\sin x-e^x\cos x-I\), and \(I=\tfrac12e^x(\sin x-\cos x)+C\).</p>
<p><b>(d)</b> \(u=\ln x\), \(dv=dx\): \(x\ln x-\int x\cdot\tfrac1x\,dx=x\ln x-x+C\).</p>
<p><b>(e)</b> First substitute \(w=x^2\), \(dw=2x\,dx\): \(\int x^2\sin(x^2)\,x\,dx=\tfrac12\int w\sin w\,dw\). By (a) that is \(\tfrac12(-w\cos w+\sin w)+C=-\tfrac12x^2\cos(x^2)+\tfrac12\sin(x^2)+C\).</p>` },
    { src: PP + ', 5(vii)', q: R`Evaluate \(\displaystyle\int e^{x/2}\cos x\,dx\).`,
      ans: R`\(\tfrac25e^{x/2}(2\sin x+\cos x)+C\)`,
      sol: R`<p>Call it \(I\). Parts with \(u=\cos x\), \(dv=e^{x/2}dx\) (\(v=2e^{x/2}\)):</p>
\[I=2e^{x/2}\cos x+2\int e^{x/2}\sin x\,dx.\]
<p>Parts again with \(u=\sin x\): \(\int e^{x/2}\sin x\,dx=2e^{x/2}\sin x-2I\).</p>
\[I=2e^{x/2}\cos x+4e^{x/2}\sin x-4I\;\Rightarrow\;5I=e^{x/2}(4\sin x+2\cos x).\]
<p>So \(I=\tfrac25e^{x/2}(2\sin x+\cos x)+C\). Check by differentiating: you get back \(e^{x/2}\cos x\).</p>` },
    { src: PP + ', 5(x)', q: R`Evaluate \(\displaystyle\int x\ln x\,dx\), \(x>0\).`,
      ans: R`\(\tfrac12x^2\ln x-\tfrac14x^2+C\)`,
      sol: R`<p>\(u=\ln x\), \(dv=x\,dx\), so \(du=\tfrac1xdx\), \(v=\tfrac12x^2\).</p>
\[\tfrac12x^2\ln x-\int\tfrac12x^2\cdot\tfrac1x\,dx=\tfrac12x^2\ln x-\tfrac14x^2+C.\]` },
    { src: PP + ', 5(xvi)', q: R`Evaluate \(\displaystyle\int_0^1\arctan x\,dx\).`,
      ans: R`\(\dfrac\pi4-\dfrac12\ln2\)`,
      sol: R`<p>\(u=\arctan x\), \(dv=dx\): \(du=\frac{dx}{1+x^2}\), \(v=x\).</p>
\[x\arctan x\Big|_0^1-\int_0^1\frac{x}{1+x^2}dx=\frac\pi4-\tfrac12\ln(1+x^2)\Big|_0^1=\frac\pi4-\tfrac12\ln2.\]
<p>(The last integral is a u-sub with \(u=1+x^2\).)</p>` },
    { src: PP + ', 18(a)', q: R`For an integer \(n>0\), show that \(\displaystyle\int y^n\ln y\,dy=\frac{y^{n+1}\ln y}{n+1}-\frac{y^{n+1}}{(n+1)^2}+C\).`,
      ans: R`Parts with \(u=\ln y\), \(dv=y^n\,dy\).`,
      sol: R`<p>\(u=\ln y\), \(dv=y^ndy\), so \(du=\frac{dy}{y}\), \(v=\frac{y^{n+1}}{n+1}\).</p>
\[\frac{y^{n+1}\ln y}{n+1}-\int\frac{y^{n+1}}{n+1}\cdot\frac1y\,dy=\frac{y^{n+1}\ln y}{n+1}-\frac{1}{n+1}\cdot\frac{y^{n+1}}{n+1}+C.\]` },
    { gen: true, like: 'Topics list (a)', q: R`Evaluate \(\displaystyle\int x e^{2x}\,dx\).`,
      ans: R`\(\tfrac12xe^{2x}-\tfrac14e^{2x}+C\)`,
      sol: R`<p>\(u=x\), \(dv=e^{2x}dx\), \(v=\tfrac12e^{2x}\): \(\tfrac12xe^{2x}-\int\tfrac12e^{2x}dx=\tfrac12xe^{2x}-\tfrac14e^{2x}+C\).</p>` },
    { gen: true, like: 'Practice problem 5(x)', q: R`Evaluate \(\displaystyle\int x^2\ln x\,dx\).`,
      ans: R`\(\tfrac13x^3\ln x-\tfrac19x^3+C\)`,
      sol: R`<p>\(u=\ln x\), \(dv=x^2dx\), \(v=\tfrac13x^3\): \(\tfrac13x^3\ln x-\int\tfrac13x^2\,dx=\tfrac13x^3\ln x-\tfrac19x^3+C\). (This is 18(a) with \(n=2\).)</p>` },
    { gen: true, like: 'Topics list (c)', q: R`Evaluate \(\displaystyle\int e^x\cos x\,dx\).`,
      ans: R`\(\tfrac12e^x(\sin x+\cos x)+C\)`,
      sol: R`<p>Call it \(I\). \(u=\cos x\), \(dv=e^xdx\): \(I=e^x\cos x+\int e^x\sin x\,dx\). Again with \(u=\sin x\): \(\int e^x\sin x\,dx=e^x\sin x-I\).</p>
<p>So \(2I=e^x(\cos x+\sin x)\) and \(I=\tfrac12e^x(\sin x+\cos x)+C\).</p>` },
  ]},
  { id: 'trig', name: 'Trig integrals', formulas: ['trig'], problems: [
    { src: TL, q: R`Evaluate each:
<ol type="a"><li>\(\int\tan x\,dx\)</li><li>\(\int\sin^3x\cos^6x\,dx\)</li><li>\(\int\tan^3x\sec^5x\,dx\)</li><li>\(\int\tan^2x\,dx\)</li><li>\(\int\sin^2x\cos^4x\,dx\)</li></ol>`,
      ans: R`(a) \(-\ln|\cos x|+C=\ln|\sec x|+C\) (b) \(\tfrac19\cos^9x-\tfrac17\cos^7x+C\) (c) \(\tfrac17\sec^7x-\tfrac15\sec^5x+C\) (d) \(\tan x-x+C\) (e) \(\tfrac{x}{16}-\tfrac{\sin4x}{64}+\tfrac{\sin^32x}{48}+C\)`,
      sol: R`<p><b>(a)</b> \(\int\frac{\sin x}{\cos x}dx\), \(u=\cos x\), \(du=-\sin x\,dx\): \(-\ln|\cos x|+C\).</p>
<p><b>(b)</b> Odd power of sine: save one \(\sin x\), turn the rest into cosines. \(\sin^3x=(1-\cos^2x)\sin x\). With \(u=\cos x\):</p>
\[-\int(1-u^2)u^6\,du=-\frac{u^7}{7}+\frac{u^9}{9}+C=\tfrac19\cos^9x-\tfrac17\cos^7x+C.\]
<p><b>(c)</b> Odd power of tangent: save \(\sec x\tan x\,dx\), turn the rest into secants. \(\tan^3x\sec^5x=\tan^2x\sec^4x\,(\sec x\tan x)=(\sec^2x-1)\sec^4x\,(\sec x\tan x)\). With \(u=\sec x\):</p>
\[\int(u^2-1)u^4\,du=\frac{u^7}{7}-\frac{u^5}{5}+C.\]
<p><b>(d)</b> \(\tan^2x=\sec^2x-1\), so \(\int(\sec^2x-1)dx=\tan x-x+C\).</p>
<p><b>(e)</b> Both powers even: use half-angle formulas. \(\sin^2x\cos^4x=(\sin x\cos x)^2\cos^2x=\tfrac14\sin^22x\cdot\tfrac12(1+\cos2x)\).</p>
\[\tfrac18\int\sin^22x\,dx+\tfrac18\int\sin^22x\cos2x\,dx.\]
<p>First piece: \(\tfrac18\int\tfrac12(1-\cos4x)dx=\tfrac{x}{16}-\tfrac{\sin4x}{64}\). Second piece, \(u=\sin2x\): \(\tfrac18\cdot\tfrac12\cdot\tfrac{u^3}{3}=\tfrac{\sin^32x}{48}\).</p>` },
    { src: F25 + ', 2(a)', q: R`Evaluate \(\displaystyle\int\cot x\,dx\). Show your work.`,
      ans: R`\(\ln|\sin x|+C\)`,
      sol: R`<p>\(\cot x=\frac{\cos x}{\sin x}\). Let \(u=\sin x\), \(du=\cos x\,dx\): \(\int\frac{du}{u}=\ln|u|+C=\ln|\sin x|+C\).</p>` },
    { src: PP + ', 5(viii)', q: R`Evaluate \(\displaystyle\int\sin^3(2x)\cos^2(2x)\,dx\).`,
      ans: R`\(\tfrac1{10}\cos^5(2x)-\tfrac16\cos^3(2x)+C\)`,
      sol: R`<p>Odd power of sine. \(\sin^3(2x)=(1-\cos^2 2x)\sin2x\). Let \(u=\cos2x\), \(du=-2\sin2x\,dx\).</p>
\[-\tfrac12\int(1-u^2)u^2\,du=-\tfrac12\left(\frac{u^3}{3}-\frac{u^5}{5}\right)+C=\tfrac1{10}\cos^5(2x)-\tfrac16\cos^3(2x)+C.\]` },
    { src: PP + ', 5(xiii)', q: R`Evaluate \(\displaystyle\int_0^1\tan^3x\sec^3x\,dx\).`,
      ans: R`\(\tfrac15\sec^5(1)-\tfrac13\sec^3(1)+\tfrac2{15}\)`,
      sol: R`<p>Save \(\sec x\tan x\,dx\): \(\tan^2x\sec^2x\,(\sec x\tan x)=(\sec^2x-1)\sec^2x\,(\sec x\tan x)\). With \(u=\sec x\), limits \(u=1\) to \(u=\sec1\):</p>
\[\int_1^{\sec 1}(u^4-u^2)\,du=\left[\frac{u^5}{5}-\frac{u^3}{3}\right]_1^{\sec1}=\frac{\sec^51}{5}-\frac{\sec^31}{3}-\left(\frac15-\frac13\right).\]
<p>and \(-(\tfrac15-\tfrac13)=\tfrac2{15}\).</p>` },
    { src: PP + ', 5(xv)', q: R`Evaluate \(\displaystyle\int_0^1\sin^3(\pi x)\cos^4(\pi x)\,dx\).`,
      ans: R`\(\dfrac{4}{35\pi}\)`,
      sol: R`<p>\(u=\cos\pi x\), \(du=-\pi\sin\pi x\,dx\); limits \(u=1\) to \(u=-1\).</p>
\[\int_1^{-1}(1-u^2)u^4\left(-\tfrac{du}{\pi}\right)=\frac1\pi\int_{-1}^{1}(u^4-u^6)\,du=\frac1\pi\left(\frac25-\frac27\right)=\frac{4}{35\pi}.\]` },
    { src: S23 + ', 7(b)', q: R`Evaluate \(\displaystyle\int_0^\pi\sin^2x\cos^3x\,dx\).`,
      ans: R`\(0\)`,
      sol: R`<p>Odd power of cosine: \(\cos^3x=(1-\sin^2x)\cos x\), \(u=\sin x\). Limits: \(u=\sin0=0\) to \(u=\sin\pi=0\). Same limits, so the integral is 0.</p>
<p>(Picture check: around \(x=\pi/2\) the integrand is antisymmetric, since \(\cos^3\) flips sign and \(\sin^2\) doesn't.)</p>` },
    { gen: true, like: 'Topics list (b)', q: R`Evaluate \(\displaystyle\int\sin^5x\cos^2x\,dx\).`,
      ans: R`\(-\tfrac13\cos^3x+\tfrac25\cos^5x-\tfrac17\cos^7x+C\)`,
      sol: R`<p>\(\sin^5x=(1-\cos^2x)^2\sin x\). With \(u=\cos x\):</p>
\[-\int(1-u^2)^2u^2\,du=-\int(u^2-2u^4+u^6)\,du=-\frac{u^3}{3}+\frac{2u^5}{5}-\frac{u^7}{7}+C.\]` },
    { gen: true, like: 'Topics list (c)', q: R`Evaluate \(\displaystyle\int\tan^3x\sec^4x\,dx\).`,
      ans: R`\(\tfrac14\tan^4x+\tfrac16\tan^6x+C\)`,
      sol: R`<p>Even power of secant: save \(\sec^2x\,dx\) and turn the other \(\sec^2x\) into \(1+\tan^2x\). With \(u=\tan x\):</p>
\[\int u^3(1+u^2)\,du=\frac{u^4}{4}+\frac{u^6}{6}+C.\]
<p>(Saving \(\sec x\tan x\) also works and gives \(\tfrac16\sec^6x-\tfrac14\sec^4x+C\), which differs only by a constant.)</p>` },
    { gen: true, like: 'Topics list (e)', q: R`Evaluate \(\displaystyle\int_0^{\pi/2}\sin^2x\cos^2x\,dx\).`,
      ans: R`\(\dfrac{\pi}{16}\)`,
      sol: R`<p>\(\sin^2x\cos^2x=\tfrac14\sin^22x=\tfrac18(1-\cos4x)\).</p>
\[\tfrac18\int_0^{\pi/2}(1-\cos4x)\,dx=\tfrac18\left[x-\tfrac14\sin4x\right]_0^{\pi/2}=\frac{\pi}{16}.\]` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'improper', name: 'Improper integrals and limits',
  blurb: "Infinite limits, vertical asymptotes, L'Hôpital.",
  subs: [
  { id: 'improper', name: 'Improper integrals', formulas: ['improper/infinite-bound', 'improper/asymptote', 'improper/p-integrals'], problems: [
    { src: TL, q: R`Decide whether each converges, and find the value if it does.
<ol type="a"><li>\(\int_0^1\ln x\,dx\)</li><li>\(\int_{-1}^{1}\frac{1}{x^2}\,dx\)</li><li>\(\int_0^\infty 2^{-x}\,dx\)</li><li>\(\int_{-\infty}^0 e^x\,dx\)</li></ol>`,
      ans: R`(a) \(-1\) (b) diverges (c) \(\frac{1}{\ln2}\) (d) \(1\)`,
      sol: R`<p><b>(a)</b> \(\ln x\to-\infty\) as \(x\to0^+\), so use a limit. Antiderivative \(x\ln x-x\):</p>
\[\lim_{a\to0^+}\Big[x\ln x-x\Big]_a^1=(0-1)-\lim_{a\to0^+}(a\ln a-a)=-1-0=-1.\]
<p>(\(a\ln a\to0\): write it as \(\frac{\ln a}{1/a}\) and use L'Hôpital.)</p>
<p><b>(b)</b> The trouble is at \(x=0\), in the middle. Split it: \(\int_0^1x^{-2}dx=\lim_{a\to0^+}\left[-\tfrac1x\right]_a^1=\lim(-1+\tfrac1a)=\infty\). One piece diverges, so the whole thing diverges.</p>
<p><b>(c)</b> \(2^{-x}=e^{-x\ln2}\): \(\lim_{b\to\infty}\left[-\frac{2^{-x}}{\ln2}\right]_0^b=0+\frac{1}{\ln2}=\frac1{\ln2}\).</p>
<p><b>(d)</b> \(\lim_{a\to-\infty}\big[e^x\big]_a^0=1-0=1\).</p>` },
    { src: F25 + ', 1(a)', q: R`True or false: \(\displaystyle\int_{-1}^{1}\frac{1}{x^2}\,dx=-2\).`,
      ans: R`False. The integral diverges.`,
      sol: R`<p>The \(-2\) comes from plugging in \(-\frac1x\big|_{-1}^1\) blindly, but \(\frac1{x^2}\) has a vertical asymptote at \(x=0\), inside the interval. FTC 2 doesn't apply. The integrand is positive, so the answer could never be negative anyway. Splitting at 0 shows it diverges.</p>` },
    { src: PP + ', 16', q: R`Evaluate \(\displaystyle\int_0^1 x\ln x\,dx\). This is improper, so show the limits.`,
      ans: R`\(-\tfrac14\)`,
      sol: R`<p>Antiderivative (parts): \(\tfrac12x^2\ln x-\tfrac14x^2\).</p>
\[\lim_{a\to0^+}\left[\tfrac12x^2\ln x-\tfrac14x^2\right]_a^1=-\tfrac14-\lim_{a\to0^+}\left(\tfrac12a^2\ln a-\tfrac14a^2\right).\]
<p>\(a^2\ln a=\frac{\ln a}{a^{-2}}\to\) (L'Hôpital) \(\frac{1/a}{-2a^{-3}}=-\tfrac{a^2}{2}\to0\). So the value is \(-\tfrac14\).</p>` },
    { src: S23 + ', 7(c)', q: R`Evaluate \(\displaystyle\int_0^1 6x\ln x\,dx\).`,
      ans: R`\(-\tfrac32\)`,
      sol: R`<p>This is 6 times the previous problem: \(6\cdot(-\tfrac14)=-\tfrac32\). Same steps: parts with \(u=\ln x\), then a limit as \(a\to0^+\), using \(a^2\ln a\to0\).</p>` },
    { src: F25 + ', 1(c)', note: 'The answer choices were garbled in the scan and are rebuilt here.',
      q: R`Let \(f\) and \(g\) be positive, decreasing, continuous functions on \([1,\infty)\) with \(f(x)\ge g(x)\) and \(\lim_{x\to\infty}f(x)=0=\lim_{x\to\infty}g(x)\). Which statement is true?`,
      choices: [R`If \(\int_1^\infty f(x)\,dx=\infty\), then \(\int_1^\infty g(x)\,dx=\infty\) as well.`, R`If \(\int_1^\infty g(x)\,dx=\infty\), then \(\int_1^\infty f(x)\,dx=\infty\) as well.`, R`\(\int_1^\infty f\,dx\) and \(\int_1^\infty g\,dx\) either both converge or both diverge.`, R`\(\int_1^\infty(f(x)-g(x))\,dx\) must converge.`],
      correct: 1, ans: R`If \(\int_1^\infty g=\infty\), then \(\int_1^\infty f=\infty\).`,
      sol: R`<p>Comparison test: the bigger function \(f\) has at least as much area as \(g\). If the smaller one is already infinite, the bigger one is too.</p>
<p>The others fail: \(f=\frac1x\), \(g=\frac1{x^2}\) breaks the first and third, and \(f=\frac2x,\ g=\frac1x\) breaks the last.</p>` },
    { src: S22 + ', 3', note: 'Rebuilt from a blurry scan of the exam.',
      q: R`Let \(K\) be a constant and \(f(x)=\dfrac{1}{x(x-K)}=\dfrac{-1/K}{x}+\dfrac{1/K}{x-K}\) (the second form only holds for \(K\ne0\)).
<ol type="a"><li>What is \(\int_1^\infty f(x)\,dx\) if \(K=0\)?</li><li>For \(0\lt K\lt 1\), compute \(\int_1^\infty f(x)\,dx\).</li><li>For \(0\lt K\lt 1\), does \(\sum_{n=1}^\infty\frac{1}{n(n-K)}\) converge?</li><li>Does the limit of (b) as \(K\to0^+\) agree with (a)?</li></ol>`,
      ans: R`(a) \(1\) (b) \(-\dfrac{\ln(1-K)}{K}\) (c) converges (d) yes, the limit is 1`,
      sol: R`<p><b>(a)</b> \(\int_1^\infty x^{-2}dx=\lim_{b\to\infty}\left[-\tfrac1x\right]_1^b=1\).</p>
<p><b>(b)</b> Using the partial fractions:</p>
\[\int_1^b f\,dx=\frac1K\Big[\ln|x-K|-\ln x\Big]_1^b=\frac1K\left[\ln\frac{b-K}{b}-\ln(1-K)\right].\]
<p>As \(b\to\infty\), \(\frac{b-K}{b}\to1\) and \(\ln1=0\). So the integral is \(-\frac{\ln(1-K)}{K}\), which is positive since \(\ln(1-K)\lt 0\).</p>
<p><b>(c)</b> Integral test: \(f\) is positive, continuous and decreasing on \([1,\infty)\) and its integral is finite, so the series converges.</p>
<p><b>(d)</b> \(\lim_{K\to0^+}\frac{-\ln(1-K)}{K}\) is \(\frac00\); L'Hôpital gives \(\lim\frac{1/(1-K)}{1}=1\). It matches (a).</p>` },
    { gen: true, like: 'Practice problem 16', q: R`Evaluate \(\displaystyle\int_1^\infty\frac{\ln x}{x^2}\,dx\).`,
      ans: R`\(1\)`,
      sol: R`<p>Parts: \(u=\ln x\), \(dv=x^{-2}dx\), \(v=-\frac1x\). Antiderivative: \(-\frac{\ln x}{x}-\frac1x\).</p>
\[\lim_{b\to\infty}\left[-\frac{\ln x}{x}-\frac1x\right]_1^b=(0-0)-(0-1)=1,\]
<p>using \(\frac{\ln b}{b}\to0\) (L'Hôpital: \(\frac{1/b}{1}\to0\)).</p>` },
    { gen: true, like: 'Topics list (c)', q: R`Evaluate \(\displaystyle\int_0^\infty x e^{-x}\,dx\).`,
      ans: R`\(1\)`,
      sol: R`<p>Parts: antiderivative \(-xe^{-x}-e^{-x}\).</p>
\[\lim_{b\to\infty}\Big[-xe^{-x}-e^{-x}\Big]_0^b=(0-0)-(0-1)=1,\]
<p>since \(be^{-b}=\frac{b}{e^b}\to0\).</p>` },
    { gen: true, like: 'Topics list (a), (b)', q: R`Which converge? (a) \(\int_0^1\frac{1}{\sqrt x}dx\) (b) \(\int_1^\infty\frac{1}{\sqrt x}dx\)`,
      ans: R`(a) converges to 2 (b) diverges`,
      sol: R`<p><b>(a)</b> \(\lim_{a\to0^+}\big[2\sqrt x\big]_a^1=2\).</p><p><b>(b)</b> \(\lim_{b\to\infty}\big[2\sqrt x\big]_1^b=\infty\).</p>
<p>The rule of thumb: \(\int\frac{dx}{x^p}\) near 0 converges when \(p\lt 1\); out to \(\infty\) it converges when \(p>1\).</p>` },
  ]},
  { id: 'lhopital', name: "Limits and L'Hôpital", formulas: ['improper/lhopital'], problems: [
    { src: TL, q: R`Find each limit:
<ol type="a"><li>\(\lim_{x\to0}\frac{\sin x}{x}\)</li><li>\(\lim_{x\to\infty}x\sin\frac1x\)</li><li>\(\lim_{x\to0^+}x^x\)</li><li>\(\lim_{x\to\infty}\left(1+\frac ax\right)^x\)</li></ol>`,
      ans: R`(a) 1 (b) 1 (c) 1 (d) \(e^a\)`,
      sol: R`<p><b>(a)</b> \(\frac00\): L'Hôpital gives \(\lim\frac{\cos x}{1}=1\).</p>
<p><b>(b)</b> \(\infty\cdot0\). Rewrite as \(\frac{\sin(1/x)}{1/x}\) and let \(t=\frac1x\to0^+\): this is (a), so 1.</p>
<p><b>(c)</b> \(0^0\). Take logs: \(\ln y=x\ln x=\frac{\ln x}{1/x}\to\frac{1/x}{-1/x^2}=-x\to0\). So \(y\to e^0=1\).</p>
<p><b>(d)</b> \(1^\infty\). \(\ln y=x\ln(1+\frac ax)=\frac{\ln(1+a/x)}{1/x}\). L'Hôpital: \(\frac{\frac{-a/x^2}{1+a/x}}{-1/x^2}=\frac{a}{1+a/x}\to a\). So \(y\to e^a\).</p>` },
    { gen: true, like: 'Topics list (a)', q: R`Find \(\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}\).`,
      ans: R`\(\tfrac12\)`,
      sol: R`<p>\(\frac00\). L'Hôpital: \(\frac{\sin x}{2x}\), still \(\frac00\). Again: \(\frac{\cos x}{2}\to\frac12\).</p>` },
    { gen: true, like: 'Topics list (c)', q: R`Find \(\displaystyle\lim_{x\to\infty}x^{1/x}\).`,
      ans: R`\(1\)`,
      sol: R`<p>\(\infty^0\). \(\ln y=\frac{\ln x}{x}\to\frac{1/x}{1}\to0\), so \(y\to1\).</p>` },
    { gen: true, like: 'Practice problem 18(c)', q: R`Find \(\displaystyle\lim_{r\to0^+}r^2\ln r\).`,
      ans: R`\(0\)`,
      sol: R`<p>\(0\cdot(-\infty)\). Rewrite as \(\frac{\ln r}{r^{-2}}\) (\(\frac{-\infty}{\infty}\)). L'Hôpital: \(\frac{1/r}{-2r^{-3}}=-\frac{r^2}{2}\to0\).</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'volumes', name: 'Volumes',
  blurb: 'Disks and washers, shells, known cross-sections.',
  subs: [
  { id: 'washers', name: 'Disks and washers', formulas: ['volumes/disk-washer'], problems: [
    { src: TL, q: R`Find the volume when the region bounded by \(y=\sqrt x\), \(y=0\) and \(x=3\) is rotated about the \(x\)-axis.`,
      ans: R`\(\dfrac{9\pi}{2}\)`,
      sol: R`<p>Slices perpendicular to the \(x\)-axis are disks of radius \(\sqrt x\).</p>
\[V=\pi\int_0^3(\sqrt x)^2dx=\pi\int_0^3x\,dx=\frac{9\pi}{2}.\]` },
    { src: TL, q: R`Find the volume when the region bounded by \(y=\sqrt x\), \(y=-1\) and \(x=3\) is rotated about \(y=-1\).`,
      ans: R`\(\pi\left(\tfrac{15}{2}+4\sqrt3\right)\)`,
      sol: R`<p>The region touches the axis \(y=-1\), so slices are disks. Radius = distance from the axis to the curve = \(\sqrt x-(-1)=\sqrt x+1\).</p>
\[V=\pi\int_0^3(\sqrt x+1)^2dx=\pi\int_0^3\left(x+2\sqrt x+1\right)dx=\pi\left(\tfrac92+\tfrac43\cdot3^{3/2}+3\right)=\pi\left(\tfrac{15}{2}+4\sqrt3\right).\]` },
    { src: TL, q: R`Find the volume when the region bounded by \(y=\sqrt x\), \(y=0\) and \(x=3\) is rotated about \(y=-1\).`,
      ans: R`\(\pi\left(\tfrac92+4\sqrt3\right)\)`,
      sol: R`<p>Now there is a gap between the axis \(y=-1\) and the region (which starts at \(y=0\)), so slices are washers.</p>
<ul><li>Outer radius: \(\sqrt x+1\)</li><li>Inner radius: \(0-(-1)=1\)</li></ul>
\[V=\pi\int_0^3\left[(\sqrt x+1)^2-1^2\right]dx=\pi\int_0^3(x+2\sqrt x)\,dx=\pi\left(\tfrac92+4\sqrt3\right).\]` },
    { src: TL, q: R`Find the volume when the region bounded by \(y=\sqrt x\), \(y=2\), \(x=0\) and \(x=3\) is rotated about \(y=1\).`,
      ans: R`\(\dfrac{\pi(12\sqrt3-13)}{3}\)`,
      sol: R`<p>Careful: the axis \(y=1\) cuts through the region. The region runs from \(y=\sqrt x\) up to \(y=2\).</p>
<p><b>For \(0\le x\le1\):</b> \(\sqrt x\le1\), so the axis is inside the slice. The slice reaches \(2-1=1\) above the axis and \(1-\sqrt x\le1\) below. Rotating fills a full disk of radius 1.</p>
<p><b>For \(1\le x\le3\):</b> the slice sits entirely above the axis. Washer with outer radius \(2-1=1\) and inner radius \(\sqrt x-1\).</p>
\[V=\pi\int_0^1 1^2\,dx+\pi\int_1^3\left[1-(\sqrt x-1)^2\right]dx=\pi+\pi\int_1^3\left(2\sqrt x-x\right)dx.\]
\[\int_1^3(2\sqrt x-x)\,dx=\left[\tfrac43x^{3/2}-\tfrac12x^2\right]_1^3=4\sqrt3-\tfrac{16}{3}.\]
<p>Total: \(\pi\left(1+4\sqrt3-\tfrac{16}3\right)=\frac{\pi(12\sqrt3-13)}{3}\approx 8.1\).</p>` },
    { src: TL, q: R`The region between \(y=\sqrt x\) and \(y=x^2\) is rotated about (a) the \(x\)-axis, (b) the line \(y=-1\). Find both volumes.`,
      ans: R`(a) \(\dfrac{3\pi}{10}\) (b) \(\dfrac{29\pi}{30}\)`,
      sol: R`<p>The curves meet at \(x=0\) and \(x=1\); on \([0,1]\), \(\sqrt x\ge x^2\).</p>
<p><b>(a)</b> Washers: outer \(\sqrt x\), inner \(x^2\). \(\pi\int_0^1(x-x^4)dx=\pi(\tfrac12-\tfrac15)=\tfrac{3\pi}{10}\).</p>
<p><b>(b)</b> Add 1 to each radius: outer \(\sqrt x+1\), inner \(x^2+1\).</p>
\[\pi\int_0^1\left[(\sqrt x+1)^2-(x^2+1)^2\right]dx=\pi\int_0^1\left(x+2\sqrt x-x^4-2x^2\right)dx=\pi\left(\tfrac12+\tfrac43-\tfrac15-\tfrac23\right)=\tfrac{29\pi}{30}.\]` },
    { src: PP + ', 6(a)', q: R`\(R\) is bounded by \(f(x)=\sin x\), \(g(x)=x\) and \(x=\pi\). Find the volume when \(R\) is rotated about the \(x\)-axis.`,
      ans: R`\(\dfrac{\pi^4}{3}-\dfrac{\pi^2}{2}\)`,
      sol: R`<p>On \([0,\pi]\), \(x\ge\sin x\). Washers: outer \(x\), inner \(\sin x\).</p>
\[V=\pi\int_0^\pi\left(x^2-\sin^2x\right)dx=\pi\left(\frac{\pi^3}{3}-\frac{\pi}{2}\right),\]
<p>using \(\int_0^\pi\sin^2x\,dx=\frac\pi2\).</p>` },
    { src: PP + ', 6(c)', q: R`\(R\) is bounded by \(f(x)=x^2\), \(g(x)=x\) and \(x=\pi\). Find the volume when \(R\) is rotated about \(y=-1\).`,
      note: 'The curves also enclose a small region on [0, 1]; the line x = π points to the region from x = 1 to x = π, which is what this solution uses.',
      ans: R`\(\pi\left(\dfrac{\pi^5}{5}+\dfrac{\pi^3}{3}-\pi^2+\dfrac{7}{15}\right)\)`,
      sol: R`<p>On \([1,\pi]\), \(x^2\ge x\). Washers about \(y=-1\): outer \(x^2+1\), inner \(x+1\).</p>
\[V=\pi\int_1^\pi\left[(x^2+1)^2-(x+1)^2\right]dx=\pi\int_1^\pi\left(x^4+x^2-2x\right)dx\]
\[=\pi\left[\frac{x^5}{5}+\frac{x^3}{3}-x^2\right]_1^\pi=\pi\left(\frac{\pi^5}{5}+\frac{\pi^3}{3}-\pi^2+\frac7{15}\right).\]` },
    { src: PP + ', 14', q: R`\(R\) is bounded by \(f(x)=\sqrt{(x-1)\sin(x-1)}\), \(x=1\), \(x=\pi+1\) and the \(x\)-axis. Find the volume when \(R\) is rotated about the \(x\)-axis.`,
      ans: R`\(\pi^2\)`,
      sol: R`<p>Disks: \(V=\pi\int_1^{\pi+1}(x-1)\sin(x-1)\,dx\). Shift with \(u=x-1\): \(\pi\int_0^\pi u\sin u\,du\).</p>
<p>Parts: \(\int u\sin u\,du=-u\cos u+\sin u\). From 0 to \(\pi\): \(\pi\). So \(V=\pi\cdot\pi=\pi^2\).</p>` },
    { src: PP + ', 8', q: R`Derive the volume of a sphere of radius \(R\) using volumes of rotation.`,
      ans: R`\(\tfrac43\pi R^3\)`,
      sol: R`<p>Rotate the top half of the circle, \(y=\sqrt{R^2-x^2}\), about the \(x\)-axis.</p>
\[V=\pi\int_{-R}^{R}(R^2-x^2)\,dx=\pi\left[R^2x-\frac{x^3}{3}\right]_{-R}^{R}=\pi\left(2R^3-\frac{2R^3}{3}\right)=\frac43\pi R^3.\]` },
    { src: S22 + ', 7(a), (c)', q: R`Let \(f(x)=x^n\) (\(n\) a positive integer) and \(R\) the region bounded by \(y=0\), \(x=1\) and \(f\). \(A_n\) is the volume when \(R\) is rotated about the \(x\)-axis. Give the integral for \(A_n\), and find \(\lim_{n\to\infty}A_n\).`,
      ans: R`\(A_n=\pi\int_0^1x^{2n}dx=\dfrac{\pi}{2n+1}\to0\)`,
      sol: R`<p>Disks of radius \(x^n\): \(A_n=\pi\int_0^1x^{2n}dx=\frac{\pi}{2n+1}\).</p>
<p>Without computing: as \(n\) grows, \(x^n\) hugs the \(x\)-axis on \([0,1)\) and only shoots up near \(x=1\). The region becomes a thin sliver along the bottom and right edge, so the solid shrinks to almost nothing. \(A_n\to0\).</p>` },
    { gen: true, like: 'Topics list disk problems', q: R`The region under \(y=x^2\) from \(x=0\) to \(x=2\) is rotated about the \(x\)-axis. Find the volume.`,
      ans: R`\(\dfrac{32\pi}{5}\)`,
      sol: R`\[V=\pi\int_0^2(x^2)^2dx=\pi\frac{x^5}{5}\Big|_0^2=\frac{32\pi}5.\]` },
    { gen: true, like: 'Topics list washer about y = −1', q: R`The region between \(y=x^2+1\) and \(y=1\) for \(0\le x\le2\) is rotated about the \(x\)-axis. Find the volume.`,
      ans: R`\(\dfrac{176\pi}{15}\)`,
      sol: R`<p>Washers: outer \(x^2+1\), inner \(1\).</p>
\[\pi\int_0^2\left[(x^2+1)^2-1\right]dx=\pi\int_0^2(x^4+2x^2)\,dx=\pi\left(\frac{32}5+\frac{16}3\right)=\frac{176\pi}{15}.\]` },
    { gen: true, like: 'Topics list rotated about a line above the region', q: R`The region between \(y=x\) and \(y=x^2\) is rotated about the line \(y=2\). Find the volume.`,
      ans: R`\(\dfrac{8\pi}{15}\)`,
      sol: R`<p>The axis is above the region, so distances are \(2-y\). The lower curve \(y=x^2\) is farther from the axis.</p>
<ul><li>Outer radius: \(2-x^2\)</li><li>Inner radius: \(2-x\)</li></ul>
\[\pi\int_0^1\left[(2-x^2)^2-(2-x)^2\right]dx=\pi\int_0^1\left(x^4-5x^2+4x\right)dx=\pi\left(\tfrac15-\tfrac53+2\right)=\frac{8\pi}{15}.\]` },
  ]},
  { id: 'shells', name: 'Shells and vertical axes', formulas: ['volumes/shells'], problems: [
    { src: TL, q: R`The region bounded by \(y=x^2\), \(y=9x^2\) and \(y=4\) (in the first quadrant) is rotated about \(x=6\). Find the volume.`,
      ans: R`\(\dfrac{320\pi}{9}\)`,
      sol: R`<p>Use horizontal washers (slices in \(y\)). Solve for \(x\): \(y=9x^2\Rightarrow x=\frac{\sqrt y}{3}\) (left edge), \(y=x^2\Rightarrow x=\sqrt y\) (right edge).</p>
<p>The axis \(x=6\) is to the right of the region, so distance is \(6-x\).</p>
<ul><li>Outer radius: \(6-\frac{\sqrt y}{3}\) (the far edge)</li><li>Inner radius: \(6-\sqrt y\)</li></ul>
\[V=\pi\int_0^4\left[\left(6-\tfrac{\sqrt y}{3}\right)^2-\left(6-\sqrt y\right)^2\right]dy=\pi\int_0^4\left(8\sqrt y-\tfrac89y\right)dy=\pi\left(\tfrac{128}{3}-\tfrac{64}{9}\right)=\frac{320\pi}{9}.\]
<p>Shells give the same answer and make a good check.</p>` },
    { src: TL, q: R`The region bounded by \(y=\sqrt x\), \(y=0\) and \(x=3\) is rotated about \(x=-1\). Find the volume.`,
      ans: R`\(\dfrac{56\sqrt3\,\pi}{5}\)`,
      sol: R`<p>Shells: vertical strips at \(x\), height \(\sqrt x\), radius \(x-(-1)=x+1\).</p>
\[V=2\pi\int_0^3(x+1)\sqrt x\,dx=2\pi\left[\tfrac25x^{5/2}+\tfrac23x^{3/2}\right]_0^3=2\pi\left(\tfrac{18\sqrt3}{5}+2\sqrt3\right)=\frac{56\sqrt3\,\pi}{5}.\]` },
    { src: PP + ', 6(b)', q: R`\(R\) is bounded by \(f(x)=\sin x\), \(g(x)=x\) and \(x=\pi\). Find the volume when \(R\) is rotated about \(x=-1\).`,
      ans: R`\(\dfrac{\pi\left(2\pi^3+3\pi^2-6\pi-12\right)}{3}\)`,
      sol: R`<p>Shells: radius \(x+1\), height \(x-\sin x\).</p>
\[V=2\pi\int_0^\pi(x+1)(x-\sin x)\,dx=2\pi\left[\int_0^\pi(x^2+x)\,dx-\int_0^\pi(x+1)\sin x\,dx\right].\]
<p>\(\int_0^\pi(x^2+x)dx=\frac{\pi^3}3+\frac{\pi^2}2\). Parts: \(\int_0^\pi(x+1)\sin x\,dx=\big[-(x+1)\cos x+\sin x\big]_0^\pi=(\pi+1)+1=\pi+2\).</p>
\[V=2\pi\left(\frac{\pi^3}{3}+\frac{\pi^2}{2}-\pi-2\right)=\frac{\pi(2\pi^3+3\pi^2-6\pi-12)}{3}.\]` },
    { src: S22 + ', 7(b), (d)', q: R`With \(R\) bounded by \(y=0\), \(x=1\) and \(y=x^n\), let \(B_n\) be the volume when \(R\) is rotated about the \(y\)-axis. Give the integral for \(B_n\) and find \(\lim_{n\to\infty}B_n\).`,
      ans: R`\(B_n=2\pi\int_0^1x\cdot x^n\,dx=\dfrac{2\pi}{n+2}\to0\)`,
      sol: R`<p>Shells: radius \(x\), height \(x^n\): \(B_n=2\pi\int_0^1x^{n+1}dx=\frac{2\pi}{n+2}\).</p>
<p>As \(n\to\infty\) the region collapses toward the \(x\)-axis (except a spike at \(x=1\) with no width), so the volume goes to 0.</p>` },
    { src: PP + ', 18(b)', q: R`\(R\) is bounded by \(y=x^2\) and \(y=1\) in the first quadrant. Find the volume when \(R\) is rotated about the \(y\)-axis.`,
      ans: R`\(\dfrac{\pi}{2}\)`,
      sol: R`<p>Disks in \(y\): radius \(x=\sqrt y\). \(V=\pi\int_0^1(\sqrt y)^2dy=\pi\int_0^1y\,dy=\frac\pi2\).</p>` },
    { gen: true, like: 'Topics list shells', q: R`The region under \(y=\sqrt x\) from \(x=0\) to \(x=4\) is rotated about the \(y\)-axis. Find the volume.`,
      ans: R`\(\dfrac{128\pi}{5}\)`,
      sol: R`\[V=2\pi\int_0^4x\sqrt x\,dx=2\pi\cdot\tfrac25x^{5/2}\Big|_0^4=2\pi\cdot\tfrac{64}{5}=\frac{128\pi}5.\]` },
    { gen: true, like: 'Topics list rotated about x = 6', q: R`The same region (under \(y=\sqrt x\), \(0\le x\le4\)) is rotated about \(x=4\). Find the volume.`,
      ans: R`\(\dfrac{256\pi}{15}\)`,
      sol: R`<p>Shells with radius \(4-x\):</p>
\[2\pi\int_0^4(4-x)\sqrt x\,dx=2\pi\left[\tfrac83x^{3/2}-\tfrac25x^{5/2}\right]_0^4=2\pi\left(\tfrac{64}{3}-\tfrac{64}{5}\right)=\frac{256\pi}{15}.\]` },
    { gen: true, like: 'Topics list rotated about x = −1', q: R`The region between \(y=x\) and \(y=x^2\) is rotated about \(x=-1\). Find the volume.`,
      ans: R`\(\dfrac{\pi}{2}\)`,
      sol: R`<p>Shells: radius \(x+1\), height \(x-x^2\).</p>
\[2\pi\int_0^1(x+1)(x-x^2)\,dx=2\pi\int_0^1(x-x^3)\,dx=2\pi\cdot\tfrac14=\frac\pi2.\]` },
  ]},
  { id: 'cross', name: 'Known cross-sections', formulas: ['volumes/known-cross-sections'], problems: [
    { src: TL, q: R`Find the volume of a pyramid with a square base of side \(B\) and height \(H\).`,
      ans: R`\(\tfrac13B^2H\)`,
      sol: R`<p>Measure \(y\) down from the tip. At depth \(y\) the cross-section is a square whose side grows linearly from 0 to \(B\): side \(=\frac{B}{H}y\).</p>
\[V=\int_0^H\left(\frac{By}{H}\right)^2dy=\frac{B^2}{H^2}\cdot\frac{H^3}{3}=\frac13B^2H.\]` },
    { src: PP + ', 7', q: R`Find the volume of the right square-based pyramid with height 10 and base 8.`,
      ans: R`\(\dfrac{640}{3}\)`,
      sol: R`<p>Same set-up with \(B=8\), \(H=10\): \(\int_0^{10}\left(\tfrac{8y}{10}\right)^2dy=\tfrac{64}{100}\cdot\tfrac{1000}{3}=\tfrac{640}{3}\).</p>` },
    { gen: true, like: 'Practice problem 7', q: R`A solid has a base that is the disk \(x^2+y^2\le4\). Cross-sections perpendicular to the \(x\)-axis are squares. Find the volume.`,
      ans: R`\(\dfrac{128}{3}\)`,
      sol: R`<p>At \(x\) the base runs from \(y=-\sqrt{4-x^2}\) to \(\sqrt{4-x^2}\), so the square has side \(2\sqrt{4-x^2}\) and area \(4(4-x^2)\).</p>
\[V=\int_{-2}^{2}4(4-x^2)\,dx=4\left(16-\tfrac{16}{3}\right)=\frac{128}{3}.\]` },
    { gen: true, like: 'Practice problem 7', q: R`The base of a solid is the region under \(y=\sqrt x\) for \(0\le x\le4\). Cross-sections perpendicular to the \(x\)-axis are semicircles with their diameter in the base. Find the volume.`,
      ans: R`\(\pi\)`,
      sol: R`<p>Diameter \(\sqrt x\), so radius \(\frac{\sqrt x}{2}\) and area \(\tfrac12\pi\left(\frac{\sqrt x}{2}\right)^2=\frac{\pi x}{8}\).</p>
\[V=\int_0^4\frac{\pi x}{8}\,dx=\frac{\pi}{8}\cdot8=\pi.\]` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'applications', name: 'Mass and work',
  blurb: 'Variable density, and pumping liquid out of a tank.',
  subs: [
  { id: 'mass', name: 'Mass with variable density', formulas: ['volumes/mass'], problems: [
    { src: TL, q: R`Let \(R\) be the region in the first quadrant bounded by \(y=e^x\) and \(x=\ln5\). Find the mass of the shape obtained when \(R\) is rotated about the \(x\)-axis with density function \(\rho(x)=x^2\).`,
      ans: R`\(\dfrac{\pi}{2}\left(25\ln^25-25\ln5+12\right)\)`,
      sol: R`<p>Slices perpendicular to the \(x\)-axis are disks of radius \(e^x\). Density depends only on \(x\), so each thin disk has constant density:</p>
\[dm=\rho(x)\,dV=x^2\cdot\pi\left(e^x\right)^2dx.\]
\[m=\pi\int_0^{\ln5}x^2e^{2x}\,dx.\]
<p>Parts twice gives \(\int x^2e^{2x}dx=e^{2x}\left(\tfrac{x^2}{2}-\tfrac x2+\tfrac14\right)\). At \(\ln5\), \(e^{2x}=25\); at 0 it is 1:</p>
\[m=\pi\left[25\left(\tfrac{\ln^25}{2}-\tfrac{\ln5}{2}+\tfrac14\right)-\tfrac14\right]=\frac{\pi}{2}\left(25\ln^25-25\ln5+12\right)\approx 51.3.\]` },
    { src: PP + ', 12', q: R`Find the mass of the shape obtained by rotating the region \(R\) about the \(y\)-axis when the shape has density \(\rho(y)=y^2\). \(R\) is bounded by \(f(x)=x^2\) and \(g(x)=\sqrt x\).`,
      ans: R`\(\dfrac{3\pi}{28}\)`,
      sol: R`<p>Density depends on \(y\), so slice horizontally (washers in \(y\)) so each slice has one density.</p>
<p>At height \(y\): \(y=\sqrt x\Rightarrow x=y^2\) (inner edge), \(y=x^2\Rightarrow x=\sqrt y\) (outer edge).</p>
\[m=\int_0^1 y^2\cdot\pi\left[(\sqrt y)^2-(y^2)^2\right]dy=\pi\int_0^1\left(y^3-y^6\right)dy=\pi\left(\tfrac14-\tfrac17\right)=\frac{3\pi}{28}.\]` },
    { src: PP + ', 13', q: R`Let \(R\) be the region bounded by \(f(x)=\sin(x^2)\), \(x=0\) and \(x=\sqrt\pi\). Set up (don't evaluate) the integral for the volume when \(R\) is rotated about the \(x\)-axis. Then find the mass if the density is \(\rho(x)=x\).`,
      ans: R`\(V=\pi\int_0^{\sqrt\pi}\sin^2(x^2)\,dx\); mass \(=\dfrac{\pi^2}{4}\)`,
      sol: R`<p>Volume: disks of radius \(\sin(x^2)\), so \(V=\pi\int_0^{\sqrt\pi}\sin^2(x^2)\,dx\). (This one has no nice antiderivative, which is why it says don't evaluate.)</p>
<p>Mass: the extra \(x\) is exactly what u-sub needs.</p>
\[m=\pi\int_0^{\sqrt\pi}x\sin^2(x^2)\,dx\quad(u=x^2,\ du=2x\,dx)\quad=\frac\pi2\int_0^{\pi}\sin^2u\,du=\frac\pi2\cdot\frac\pi2=\frac{\pi^2}{4}.\]` },
    { src: PP + ', 15 and 29', q: R`Let \(R\) be bounded by \(f(x)=\cos(x^2)\), \(x=0\), \(x=\sqrt{\pi/2}\) and the \(x\)-axis. Find the mass of the shape obtained by rotating \(R\) about the \(x\)-axis if the density is \(\rho(x)=x^3\).`,
      ans: R`\(\dfrac{\pi(\pi^2-4)}{32}\)`,
      sol: R`\[m=\pi\int_0^{\sqrt{\pi/2}}x^3\cos^2(x^2)\,dx.\]
<p>Let \(u=x^2\), \(du=2x\,dx\), so \(x^3dx=\tfrac12u\,du\), and \(u\) runs from 0 to \(\frac\pi2\):</p>
\[m=\frac\pi2\int_0^{\pi/2}u\cos^2u\,du=\frac\pi2\int_0^{\pi/2}\frac{u+u\cos2u}{2}\,du.\]
<p>\(\int_0^{\pi/2}u\,du=\frac{\pi^2}{8}\). Parts: \(\int_0^{\pi/2}u\cos2u\,du=\left[\tfrac{u\sin2u}{2}+\tfrac{\cos2u}{4}\right]_0^{\pi/2}=-\tfrac14-\tfrac14=-\tfrac12\).</p>
\[m=\frac\pi4\left(\frac{\pi^2}{8}-\frac12\right)=\frac{\pi(\pi^2-4)}{32}\approx0.578.\]` },
    { src: PP + ', 18(a), (d)', q: R`(a) For an integer \(n>0\), show \(\displaystyle\int y^n\ln y\,dy=\frac{y^{n+1}\ln y}{n+1}-\frac{y^{n+1}}{(n+1)^2}+C\).<br>(d) The region bounded by \(y=x^2\) and \(y=1\) (first quadrant) is rotated about the \(y\)-axis. The solid has density \(\rho(y)=-\ln y\). Find its mass. This is improper, so set it up correctly.`,
      ans: R`(d) \(\dfrac{\pi}{4}\)`,
      sol: R`<p><b>(a)</b> Parts with \(u=\ln y\), \(dv=y^n\,dy\): \(du=\frac{dy}y\), \(v=\frac{y^{n+1}}{n+1}\).</p>
\[\int y^n\ln y\,dy=\frac{y^{n+1}\ln y}{n+1}-\int\frac{y^n}{n+1}dy=\frac{y^{n+1}\ln y}{n+1}-\frac{y^{n+1}}{(n+1)^2}+C.\]
<p><b>(d)</b> Horizontal disks of radius \(\sqrt y\), area \(\pi y\). Density blows up at \(y=0\), so use a limit:</p>
\[m=\lim_{a\to0^+}\int_a^1(-\ln y)\,\pi y\,dy=-\pi\lim_{a\to0^+}\left[\frac{y^2\ln y}{2}-\frac{y^2}{4}\right]_a^1.\]
<p>At 1: \(-\frac14\). At \(a\): \(\frac{a^2\ln a}{2}-\frac{a^2}4\to0\) (part (c): \(r^2\ln r\to0\)). So \(m=-\pi\left(-\tfrac14\right)=\frac\pi4\).</p>` },
    { gen: true, like: 'Topics list mass problem', q: R`The region under \(y=\sqrt x\) for \(0\le x\le4\) is rotated about the \(x\)-axis. The solid has density \(\rho(x)=x\). Find its mass.`,
      ans: R`\(\dfrac{64\pi}{3}\)`,
      sol: R`\[m=\int_0^4x\cdot\pi(\sqrt x)^2\,dx=\pi\int_0^4x^2\,dx=\frac{64\pi}{3}.\]` },
    { gen: true, like: 'Practice problem 12', q: R`The region between \(y=x\) and \(y=x^2\) is rotated about the \(x\)-axis. The solid has density \(\rho(x)=\frac1x\). Find its mass.`,
      ans: R`\(\dfrac{\pi}{4}\)`,
      sol: R`<p>Washers: outer \(x\), inner \(x^2\). Density depends on \(x\), so vertical slices work.</p>
\[m=\pi\int_0^1\frac1x\left(x^2-x^4\right)dx=\pi\int_0^1\left(x-x^3\right)dx=\pi\left(\tfrac12-\tfrac14\right)=\frac\pi4.\]
<p>(No trouble at \(x=0\): \(\frac{x^2-x^4}{x}\) is just \(x-x^3\).)</p>` },
  ]},
  { id: 'work', name: 'Work pumping liquid', formulas: ['volumes/pumping-work'], problems: [
    { src: PP + ', 9', note: 'The pyramid is taken to stand point-up (base on the ground), like a normal pyramid.',
      q: R`Find the work required to lift liquid of density \(\rho\) out of a right square-based pyramid tank with height \(H\) and base \(B\), to a height \(k\) above the tank. Use \(g\) for gravity.`,
      ans: R`\(\dfrac{\rho gB^2H(3H+4k)}{12}\)`,
      sol: R`<p>Put \(y=0\) at the base. At height \(y\) the square has side \(B\left(1-\frac yH\right)\), so a slab of thickness \(dy\) has volume \(B^2\left(1-\frac yH\right)^2dy\).</p>
<p>It has to go up to \(H+k\), a distance of \(H+k-y\).</p>
\[W=\rho gB^2\int_0^H\left(1-\frac yH\right)^2(H+k-y)\,dy.\]
<p>Let \(u=1-\frac yH\) (so \(H+k-y=k+Hu\), \(dy=-H\,du\)):</p>
\[W=\rho gB^2H\int_0^1u^2(k+Hu)\,du=\rho gB^2H\left(\frac k3+\frac H4\right)=\frac{\rho gB^2H(3H+4k)}{12}.\]` },
    { src: PP + ', 10', q: R`Find the work required to lift liquid of density \(\rho\) out of an inverted cone (point down) with base radius \(R\) and height \(H\), to the top of the tank.`,
      ans: R`\(\dfrac{\pi\rho gR^2H^2}{12}\)`,
      sol: R`<p>\(y=0\) at the point. Radius grows linearly: \(r(y)=\frac{R}{H}y\). Slab volume \(\pi\frac{R^2}{H^2}y^2dy\), lifted \(H-y\).</p>
\[W=\frac{\pi\rho gR^2}{H^2}\int_0^H y^2(H-y)\,dy=\frac{\pi\rho gR^2}{H^2}\left(\frac{H^4}{3}-\frac{H^4}{4}\right)=\frac{\pi\rho gR^2H^2}{12}.\]` },
    { src: S23 + ', 4', note: 'Numbers rebuilt from a hard-to-read scan; the set-up is the same.',
      q: R`A tank is an inverted cone with height 2 m and top radius 2 m, full of liquid of density \(\rho\). (a) Set up the volume of the tank as an integral. (b) Find the work to pump all of the liquid to a spout 1 m above the top of the tank.`,
      ans: R`(a) \(\pi\int_0^2y^2\,dy\) (b) \(4\pi\rho g\)`,
      sol: R`<p>With \(y=0\) at the point, the radius at height \(y\) is \(r=y\).</p>
<p><b>(a)</b> \(V=\int_0^2\pi y^2\,dy=\frac{8\pi}{3}\).</p>
<p><b>(b)</b> The spout is at height 3, so a slab at \(y\) moves \(3-y\):</p>
\[W=\rho g\pi\int_0^2y^2(3-y)\,dy=\rho g\pi\left(8-4\right)=4\pi\rho g.\]` },
    { src: F25 + ', 5', note: 'Numbers rebuilt from a hard-to-read scan; the set-up is the same.',
      q: R`A bucket-shaped tank (a cone with the tip cut off) is 0.5 m tall, with radius 0.2 m at the bottom and 0.3 m at the top. It is full of water (\(\rho=1000\) kg/m³). How much work does it take to pump all the water out over the top?`,
      ans: R`\(\dfrac{11\pi\rho g}{1600}\approx212\) J`,
      sol: R`<p>The radius grows linearly from 0.2 to 0.3 over 0.5 m: \(r(y)=0.2+\frac y5\).</p>
<p>A slab at height \(y\) has volume \(\pi(0.2+\frac y5)^2dy\) and is lifted \(0.5-y\).</p>
\[W=\rho g\pi\int_0^{0.5}\left(0.2+\frac y5\right)^2(0.5-y)\,dy=\frac{11\pi\rho g}{1600}.\]
<p>With \(\rho=1000\), \(g=9.81\): \(W\approx212\) J.</p>` },
    { src: PP + ', 11', note: 'The lecturer calls this too long for the exam, but it is good practice thinking in terms of time.',
      q: R`A 350 kg bucket holding 4650 kg of cement rests on the ground. A crane lifts it at a constant 5 m/min while cement leaks out at 100 kg/min. How much work does it take to lift it 30 m? Ignore the cable. Use \(g=9.8\).`,
      ans: R`\(1{,}381{,}800\) J`,
      sol: R`<p>Reaching 30 m takes \(\frac{30}{5}=6\) min. At time \(t\) the mass is \(5000-100t\) kg and the height is \(y=5t\), so \(t=\frac y5\) and</p>
\[m(y)=5000-20y.\]
\[W=\int_0^{30}9.8\,(5000-20y)\,dy=9.8\left(150000-9000\right)=1{,}381{,}800\text{ J}.\]` },
    { gen: true, like: 'Practice problem 10', q: R`A cylindrical tank with radius 2 m and height 5 m is full of water (\(\rho=1000\), \(g=9.81\)). Find the work to pump all of it out over the top.`,
      ans: R`\(50\pi\rho g\approx1.54\times10^6\) J`,
      sol: R`<p>Every slab has volume \(4\pi\,dy\) and is lifted \(5-y\).</p>
\[W=\rho g\int_0^5 4\pi(5-y)\,dy=4\pi\rho g\cdot\frac{25}{2}=50\pi\rho g\approx1.54\times10^6\text{ J}.\]` },
    { gen: true, like: 'Practice problem 10 and Spring 2023 exam 2, Q4', q: R`An inverted cone tank (point down) is 4 m tall with top radius 2 m, full of water. The water is pumped to a pipe 3 m above the top of the tank. Find the work.`,
      ans: R`\(\dfrac{64\pi\rho g}{3}\approx6.57\times10^5\) J`,
      sol: R`<p>Radius \(r=\frac y2\); a slab at \(y\) is lifted to height 7, a distance \(7-y\).</p>
\[W=\rho g\pi\int_0^4\frac{y^2}{4}(7-y)\,dy=\frac{\rho g\pi}{4}\left(\frac{7\cdot64}{3}-64\right)=\frac{64\pi\rho g}{3}\approx6.57\times10^5\text{ J}.\]` },
    { gen: true, like: 'Practice problem 10', q: R`A hemispherical bowl of radius \(R\) is full of liquid of density \(\rho\). Find the work to pump all of it over the rim.`,
      ans: R`\(\dfrac{\pi\rho gR^4}{4}\)`,
      sol: R`<p>Measure depth \(h\) down from the rim. At depth \(h\) the slice is a circle of radius \(\sqrt{R^2-h^2}\), and it is lifted \(h\).</p>
\[W=\rho g\pi\int_0^R(R^2-h^2)\,h\,dh=\rho g\pi\left(\frac{R^4}{2}-\frac{R^4}{4}\right)=\frac{\pi\rho gR^4}{4}.\]` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'arclength', name: 'Arc length',
  blurb: 'Length of a graph, and arc length as a function.',
  subs: [
  { id: 'graphs', name: 'Arc length of a graph', formulas: ['arc/arc-length-of-a-graph'], problems: [
    { src: TL, q: R`Find the arc length on the given interval:
<ol type="a"><li>\(f(x)=(x+1)^{3/2}\) from \(-1\) to \(1\)</li><li>\(f(x)=\frac{e^x+e^{-x}}2\) from 0 to \(\ln2\)</li><li>\(f(x)=\sqrt{1-x^2}\) from \(-1\) to 1</li></ol>`,
      ans: R`(a) \(\frac{22\sqrt{22}-8}{27}\) (b) \(\frac34\) (c) \(\pi\)`,
      sol: R`<p>Formula: \(L=\int_a^b\sqrt{1+f'(x)^2}\,dx\).</p>
<p><b>(a)</b> \(f'=\frac32(x+1)^{1/2}\), so \(1+f'^2=1+\frac94(x+1)\). With \(u=1+\frac94(x+1)\):</p>
\[L=\int_{-1}^1\sqrt{1+\tfrac94(x+1)}\,dx=\frac49\cdot\frac23u^{3/2}\Big|_1^{11/2}=\frac{8}{27}\left[\left(\tfrac{11}{2}\right)^{3/2}-1\right]=\frac{22\sqrt{22}-8}{27}\approx3.53.\]
<p><b>(b)</b> \(f'=\frac{e^x-e^{-x}}2\). Then \(1+f'^2=\left(\frac{e^x+e^{-x}}2\right)^2\), a perfect square:</p>
\[L=\int_0^{\ln2}\frac{e^x+e^{-x}}2\,dx=\frac{e^x-e^{-x}}{2}\Big|_0^{\ln2}=\frac{2-\frac12}{2}=\frac34.\]
<p><b>(c)</b> This is the top half of the unit circle, so the length is half of \(2\pi\): \(\pi\). (Through the formula: \(\int_{-1}^1\frac{dx}{\sqrt{1-x^2}}=\arcsin x\big|_{-1}^1=\pi\), an improper integral.)</p>` },
    { src: PP + ', 17', q: R`Compute the arc length of \(f(x)=\frac{e^x+e^{-x}}2\) from 0 to \(\ln 2\).`,
      ans: R`\(\tfrac34\)`,
      sol: R`<p>Same as topics list (b): \(1+f'^2=\left(\frac{e^x+e^{-x}}{2}\right)^2\), so \(L=\frac{e^x-e^{-x}}2\Big|_0^{\ln2}=\frac34\).</p>` },
    { src: PP + ', 19', q: R`Let \(f(x)=x^2-1\). Find
<ol type="a"><li>the area under the curve from \(-2\) to 2,</li><li>the area under \(|f(x)|\) from \(-2\) to 2,</li><li>the arc length of \(f\) from \(-2\) to 2 (you may use \(\int_{\arctan(-4)}^{\arctan4}\sec x\,dx=\ln\frac{\sqrt{17}+4}{\sqrt{17}-4}\)),</li><li>the arc length of \(|f(x)|\) from \(-2\) to 2 (spend under 30 seconds).</li></ol>`,
      ans: R`(a) \(\frac43\) (b) \(4\) (c) \(2\sqrt{17}+\frac14\ln\frac{\sqrt{17}+4}{\sqrt{17}-4}\approx9.29\) (d) same as (c)`,
      sol: R`<p><b>(a)</b> \(\int_{-2}^2(x^2-1)\,dx=\frac{16}{3}-4=\frac43\) (signed area).</p>
<p><b>(b)</b> \(f\lt 0\) on \((-1,1)\). By symmetry, \(2\left[\int_0^1(1-x^2)dx+\int_1^2(x^2-1)dx\right]=2\left[\frac23+\frac43\right]=4\).</p>
<p><b>(c)</b> \(L=\int_{-2}^2\sqrt{1+4x^2}\,dx\). Trig sub \(2x=\tan\theta\), \(dx=\frac12\sec^2\theta\,d\theta\):</p>
\[L=\frac12\int_{\arctan(-4)}^{\arctan4}\sec^3\theta\,d\theta=\frac12\cdot\frac12\Big[\sec\theta\tan\theta+\ln|\sec\theta+\tan\theta|\Big].\]
<p>At \(\theta=\arctan4\): \(\tan\theta=4\), \(\sec\theta=\sqrt{17}\). The \(\sec\tan\) part gives \(2\cdot4\sqrt{17}\), and the log part is the given integral. Total:</p>
\[L=2\sqrt{17}+\frac14\ln\frac{\sqrt{17}+4}{\sqrt{17}-4}\approx9.294.\]
<p><b>(d)</b> Taking the absolute value flips the dip between \(-1\) and 1 upside down. Flipping a piece of curve doesn't change its length, so the answer is the same as (c).</p>` },
    { src: TL, q: R`Find the arc length of \(f(x)=x^{3/2}\) for \(0\le x\le1\).`,
      ans: R`\(\dfrac{13\sqrt{13}-8}{27}\)`,
      sol: R`<p>\(f'=\frac32x^{1/2}\), so \(L=\int_0^1\sqrt{1+\frac94x}\,dx\). With \(u=1+\frac94x\):</p>
\[L=\frac49\cdot\frac23u^{3/2}\Big|_1^{13/4}=\frac{8}{27}\left[\left(\tfrac{13}{4}\right)^{3/2}-1\right]=\frac{13\sqrt{13}-8}{27}\approx1.44.\]` },
    { gen: true, like: 'Topics list (a)', q: R`Find the arc length of \(y=\frac13(x^2+2)^{3/2}\) from \(x=0\) to \(x=3\).`,
      ans: R`\(12\)`,
      sol: R`<p>\(y'=x\sqrt{x^2+2}\), so \(1+y'^2=1+x^4+2x^2=(x^2+1)^2\).</p>
\[L=\int_0^3(x^2+1)\,dx=9+3=12.\]` },
    { gen: true, like: 'Topics list (b)', q: R`Find the arc length of \(y=\ln(\sec x)\) from 0 to \(\frac\pi4\).`,
      ans: R`\(\ln(1+\sqrt2)\)`,
      sol: R`<p>\(y'=\frac{\sec x\tan x}{\sec x}=\tan x\), so \(\sqrt{1+\tan^2x}=\sec x\).</p>
\[L=\int_0^{\pi/4}\sec x\,dx=\ln|\sec x+\tan x|\Big|_0^{\pi/4}=\ln(\sqrt2+1).\]` },
    { gen: true, like: 'Topics list (b)', q: R`Find the arc length of \(y=\frac{x^2}{2}-\frac{\ln x}{4}\) from 1 to 2.`,
      ans: R`\(\dfrac32+\dfrac{\ln2}{4}\)`,
      sol: R`<p>\(y'=x-\frac1{4x}\). Then \(1+y'^2=x^2+\frac12+\frac1{16x^2}=\left(x+\frac1{4x}\right)^2\).</p>
\[L=\int_1^2\left(x+\frac1{4x}\right)dx=\frac32+\frac{\ln2}4.\]` },
  ]},
  { id: 'arcfn', name: 'Arc length functions and Taylor', formulas: ['arc/arc-length-function', 'power/taylor-polynomial', 'power/know-these-series'], problems: [
    { src: PP + ', 1', note: 'Part (c) uses the Taylor remainder theorem, which the lecturer says you can skip.',
      q: R`Let \(f(x)=\frac23x^{3/2}\), \(x\ge0\).<br>(a) Write the arc length of \(f\) from 0 to \(z\) as a function \(s(z)\).<br>(b) Find the third-degree Taylor polynomial for \(s(z)\) at 0 and use it to estimate the arc length from 0 to 1. (Hint: FTC 1.)`,
      ans: R`(a) \(s(z)=\int_0^z\sqrt{1+x}\,dx\) (b) \(p_3=z+\frac{z^2}4-\frac{z^3}{24}\), estimate \(\frac{29}{24}\approx1.208\)`,
      sol: R`<p><b>(a)</b> \(f'=x^{1/2}\), so \(s(z)=\int_0^z\sqrt{1+x}\,dx\).</p>
<p><b>(b)</b> By FTC 1, \(s'(z)=\sqrt{1+z}\). Then \(s''=\frac12(1+z)^{-1/2}\), \(s'''=-\frac14(1+z)^{-3/2}\). At 0: \(s=0\), \(s'=1\), \(s''=\frac12\), \(s'''=-\frac14\).</p>
\[p_3(z)=z+\frac{1/2}{2!}z^2+\frac{-1/4}{3!}z^3=z+\frac{z^2}{4}-\frac{z^3}{24}.\]
<p>\(p_3(1)=1+\frac14-\frac1{24}=\frac{29}{24}\approx1.2083\). (Exact: \(\frac{4\sqrt2-2}{3}\approx1.2190\).)</p>` },
    { src: PP + ', 2', q: R`Let \(a_n\) be the arc length of \(f(x)=x^n\) from \(x=0\) to \(x=1\). Compute \(a_0\) and \(a_1\), and write a formula for \(a_n\) as an integral. Argue that the sequence is positive, increasing and bounded, so it converges. What do you think it converges to?`,
      ans: R`\(a_0=1\), \(a_1=\sqrt2\), \(a_n=\int_0^1\sqrt{1+n^2x^{2n-2}}\,dx\); converges to 2`,
      sol: R`<p>\(a_0\): \(f=1\) is a flat segment of length 1. \(a_1\): \(y=x\) from \((0,0)\) to \((1,1)\) has length \(\sqrt2\).</p>
<p>In general \(a_n=\int_0^1\sqrt{1+\left(nx^{n-1}\right)^2}\,dx\).</p>
<p>Every curve joins \((0,0)\) to \((1,1)\) (for \(n\ge1\)), so it is at least as long as the straight line: positive. As \(n\) grows the curve hugs the \(x\)-axis longer and then shoots up near \(x=1\), so it gets longer: increasing. It always lies inside the unit square and is increasing, so it is never longer than going right 1 and up 1: bounded by 2.</p>
<p>A bounded monotonic sequence converges (monotone convergence theorem). The curves approach the path along the bottom and up the right side, so the limit is 2.</p>` },
    { src: PP + ', 28', note: 'Part (c) uses the Taylor remainder theorem, which the lecturer says you can skip.',
      q: R`For \(x(t)=e^t\sin t\), \(y(t)=e^t\cos t\):<br>(a) Write the arc length from 0 to \(z\) as \(s(z)\).<br>(b) Find the second-degree Taylor polynomial of \(s(z)\) at 0 and use it to estimate the arc length from 0 to 1.`,
      ans: R`(a) \(s(z)=\int_0^z\sqrt2\,e^t\,dt=\sqrt2(e^z-1)\) (b) \(p_2=\sqrt2z+\frac{\sqrt2}{2}z^2\), estimate \(\frac{3\sqrt2}{2}\approx2.12\)`,
      sol: R`<p>\(x'=e^t(\sin t+\cos t)\), \(y'=e^t(\cos t-\sin t)\). Adding squares, the cross terms cancel:</p>
\[x'^2+y'^2=e^{2t}\left[(\sin t+\cos t)^2+(\cos t-\sin t)^2\right]=2e^{2t}.\]
<p><b>(a)</b> \(s(z)=\int_0^z\sqrt2\,e^t\,dt=\sqrt2(e^z-1)\).</p>
<p><b>(b)</b> \(s'(z)=\sqrt2e^z\), \(s''(z)=\sqrt2e^z\). At 0: \(s=0\), \(s'=\sqrt2\), \(s''=\sqrt2\). So \(p_2=\sqrt2z+\frac{\sqrt2}{2}z^2\), and \(p_2(1)=\frac{3\sqrt2}{2}\approx2.121\) (exact \(\sqrt2(e-1)\approx2.430\)).</p>` },
    { src: S23 + ', 6', note: 'Rebuilt from a hard-to-read scan; the idea is the same.',
      q: R`Let \(s(x)\) be the arc length of \(y=e^t\) from \(t=0\) to \(t=x\). Find the second-degree Taylor polynomial of \(s\) at 0 and use it to estimate \(s(0.1)\).`,
      ans: R`\(p_2=\sqrt2x+\frac{\sqrt2}{4}x^2\), \(p_2(0.1)\approx0.14496\)`,
      sol: R`<p>\(s(x)=\int_0^x\sqrt{1+e^{2t}}\,dt\), so \(s'(x)=\sqrt{1+e^{2x}}\) (FTC 1) and \(s''(x)=\frac{e^{2x}}{\sqrt{1+e^{2x}}}\).</p>
<p>At 0: \(s=0\), \(s'=\sqrt2\), \(s''=\frac1{\sqrt2}=\frac{\sqrt2}2\).</p>
\[p_2(x)=\sqrt2x+\frac{\sqrt2}{4}x^2,\qquad p_2(0.1)=0.1\sqrt2+0.0025\sqrt2\approx0.14496.\]` },
    { src: PP + ', 35', q: R`Compute the arc length of \(x(t)=t\sin t\), \(y(t)=t\cos t\) between \((0,0)\) and \((\sin1,\cos1)\).`,
      ans: R`\(\dfrac{\sqrt2}{2}+\dfrac12\ln(1+\sqrt2)\approx1.148\)`,
      sol: R`<p>The points match \(t=0\) and \(t=1\). \(x'=\sin t+t\cos t\), \(y'=\cos t-t\sin t\), and</p>
\[x'^2+y'^2=1+t^2.\]
\[L=\int_0^1\sqrt{1+t^2}\,dt=\frac12\Big[t\sqrt{1+t^2}+\ln\left(t+\sqrt{1+t^2}\right)\Big]_0^1=\frac{\sqrt2}{2}+\frac12\ln(1+\sqrt2).\]
<p>(Trig sub \(t=\tan\theta\) turns it into \(\int\sec^3\theta\,d\theta\).)</p>` },
    { gen: true, like: 'Practice problem 35', q: R`Find the arc length of \(x=t^2\), \(y=\frac23t^3\) for \(0\le t\le\sqrt3\).`,
      ans: R`\(\dfrac{14}{3}\)`,
      sol: R`<p>\(x'=2t\), \(y'=2t^2\), so \(\sqrt{x'^2+y'^2}=2t\sqrt{1+t^2}\) (for \(t\ge0\)).</p>
\[L=\int_0^{\sqrt3}2t\sqrt{1+t^2}\,dt=\frac23(1+t^2)^{3/2}\Big|_0^{\sqrt3}=\frac23(8-1)=\frac{14}3.\]` },
    { gen: true, like: 'Practice problem 35', q: R`Find the length of one arch of the cycloid \(x=t-\sin t\), \(y=1-\cos t\), \(0\le t\le2\pi\).`,
      ans: R`\(8\)`,
      sol: R`<p>\(x'^2+y'^2=(1-\cos t)^2+\sin^2t=2-2\cos t=4\sin^2\frac t2\).</p>
\[L=\int_0^{2\pi}2\sin\frac t2\,dt=-4\cos\frac t2\Big|_0^{2\pi}=8.\]` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'parametric', name: 'Parametric curves',
  blurb: 'Sketching, eliminating t, building parametrizations, tangent slopes.',
  subs: [
  { id: 'sketch', name: 'Sketching and eliminating t', formulas: ['arc/segment-and-circle', 'arc/parametric-slope'], problems: [
    { src: TL, q: R`Graph these parametric curves (think about different intervals of \(t\)):
<ol><li>\(x=a\cos(kt),\ y=a\sin(kt)\)</li><li>\(x=t\cos(2\pi t),\ y=t\sin(2\pi t)\)</li><li>\(x=1+\cos(2\pi t),\ y=-2+\sin(2\pi t)\)</li><li>\(x=t,\ y=t^2\)</li><li>\(x=t^2,\ y=t\)</li><li>\(x=t^3,\ y=t^2\)</li></ol>`,
      ans: R`Circle; spiral; shifted circle; upward parabola; sideways parabola; a cusp curve \(y=x^{2/3}\)`,
      sol: R`<ol>
<li>\(x^2+y^2=a^2\): a circle of radius \(|a|\). \(k\) sets the speed and direction (\(k>0\) counterclockwise, one lap every \(\frac{2\pi}{k}\)).</li>
<li>Distance from the origin is \(|t|\) and the angle is \(2\pi t\): a spiral that winds out one lap per unit of \(t\).</li>
<li>\((x-1)^2+(y+2)^2=1\): circle of radius 1 centered at \((1,-2)\), counterclockwise, one lap per unit of time, starting at \((2,-2)\).</li>
<li>\(y=x^2\), traced left to right.</li>
<li>\(x=y^2\): a parabola opening right, traced bottom to top.</li>
<li>\(t=x^{1/3}\), so \(y=x^{2/3}\). It has a sharp point (cusp) at the origin; it comes in from the left and leaves to the right.</li></ol>
<p>Try the parametric tracer on the Key Concepts page to watch these move.</p>` },
    { src: PP + ', 26', note: 'Parts (a) to (d), (f) and (g) are quick sketches; the worked answers below cover the trickier ones too.',
      q: R`Graph the following:
<ol type="a"><li>\(x=\cos t,\ y=\sin t\), \(0\le t\le\frac{3\pi}{2}\)</li><li>\(x=\sin t,\ y=\cos t\), \(0\le t\le\pi\)</li><li>\(x=\cos t-1,\ y=\sin t-1\)</li><li>\(x=t\cos t,\ y=t\sin t\), \(0\le t\le5\pi\)</li><li>\(x=t\cos t,\ y=t\sin t\), \(-5\pi\le t\le0\)</li><li>\(x=t^2,\ y=t\)</li><li>\(x=\sin t,\ y=t\)</li><li>\(x=t^2+2,\ y=t^2\)</li><li>\(x=1+t,\ y=1-2t\), \(-1\le t\le\frac12\)</li><li>\(x=\tan t,\ y=\sec^2t-1\), \(\frac\pi4\le t\lt \frac\pi2\)</li></ol>`,
      ans: R`See the solution for each part.`,
      sol: R`<ol type="a">
<li>Unit circle counterclockwise from \((1,0)\), three quarters of the way, stopping at \((0,-1)\).</li>
<li>Unit circle clockwise from \((0,1)\) to \((0,-1)\): the right half.</li>
<li>Unit circle centered at \((-1,-1)\), counterclockwise.</li>
<li>Spiral out from the origin counterclockwise, 2.5 turns, ending at \((-5\pi,0)\).</li>
<li>At \(t=-5\pi\) the point is \((5\pi,0)\). As \(t\) rises to 0 the distance \(|t|\) shrinks, so it spirals counterclockwise into the origin.</li>
<li>Sideways parabola \(x=y^2\), traced bottom to top.</li>
<li>A sine wave on its side: \(x=\sin y\), oscillating between \(x=-1\) and 1 as you move up.</li>
<li>\(y=t^2\ge0\) and \(x=y+2\): the ray \(y=x-2\) for \(x\ge2\). It comes in along the ray and goes back out (for \(t\lt 0\) then \(t>0\)).</li>
<li>\(t=x-1\), so \(y=1-2(x-1)=3-2x\). From \(t=-1\): \((0,3)\) to \(t=\frac12\): \((\frac32,0)\). A segment.</li>
<li>\(\sec^2t-1=\tan^2t\), so \(y=x^2\). At \(t=\frac\pi4\), \(x=1\); as \(t\to\frac\pi2\), \(x\to\infty\). The part of \(y=x^2\) with \(x\ge1\).</li></ol>` },
    { src: S23 + ', 1(a)', note: 'Rebuilt from a hard-to-read scan; the idea is the same.',
      q: R`Compare the curves \(x=\cos t,\ y=\sin t\) and \(x=\cos(-t),\ y=\sin(-t)\) for \(0\le t\le2\pi\). Are they the same curve? Are they the same parametrization?`,
      ans: R`Same unit circle, opposite directions.`,
      sol: R`<p>Both satisfy \(x^2+y^2=1\), so the picture is the same unit circle, starting at \((1,0)\).</p>
<p>But \(\cos(-t)=\cos t\) and \(\sin(-t)=-\sin t\), so the second one is \((\cos t,-\sin t)\): it goes clockwise. Same curve, different parametrization (opposite orientation).</p>` },
    { gen: true, like: 'Practice problem 26(j)', q: R`Eliminate the parameter and identify the curve: \(x=3\cos t,\ y=2\sin t\), \(0\le t\le2\pi\).`,
      ans: R`\(\dfrac{x^2}{9}+\dfrac{y^2}{4}=1\), an ellipse traced counterclockwise`,
      sol: R`<p>\(\cos t=\frac x3\), \(\sin t=\frac y2\), and \(\cos^2t+\sin^2t=1\) gives \(\frac{x^2}9+\frac{y^2}4=1\): an ellipse, 3 wide each side and 2 tall each side, starting at \((3,0)\) and going counterclockwise once.</p>` },
  ]},
  { id: 'build', name: 'Building parametrizations', formulas: ['arc/segment-and-circle'], problems: [
    { src: TL, q: R`Give a parametrization for the line segment between \((1,2)\) and \((3,10)\). State the interval for \(t\).`,
      ans: R`\(x=1+2t,\ y=2+8t\), \(0\le t\le1\)`,
      sol: R`<p>Start + \(t\)·(end − start): \((1,2)+t\big((3,10)-(1,2)\big)=(1+2t,\ 2+8t)\) for \(0\le t\le1\).</p>` },
    { src: PP + ', 20', q: R`Give parametric equations for:
<ol type="a"><li>The segment from \((-3,100)\) at \(t=0\) to \((1,1)\) at \(t=1\). What \(t\) values are in the domain?</li><li>The circle centered at \((1,1)\), counterclockwise, making one revolution per unit of time.</li></ol>`,
      ans: R`(a) \(x=-3+4t,\ y=100-99t\), \(0\le t\le1\) (b) \(x=1+r\cos2\pi t,\ y=1+r\sin2\pi t\)`,
      sol: R`<p><b>(a)</b> Change in \(x\) is \(4\), change in \(y\) is \(-99\): \(x=-3+4t\), \(y=100-99t\), \(t\in[0,1]\).</p>
<p><b>(b)</b> No radius was given, so call it \(r\). Using \(2\pi t\) as the angle makes one full turn as \(t\) goes from 0 to 1: \(x=1+r\cos(2\pi t)\), \(y=1+r\sin(2\pi t)\).</p>` },
    { src: PP + ', 31 and 32', q: R`Give a parametric equation for a circle of radius 2, oriented clockwise, centered at \((0,-2)\), with initial point \((0,0)\). (Problem 32 asks the same without giving the radius. Why can you still answer it?)`,
      ans: R`\(x=2\sin t,\ y=-2+2\cos t\), \(0\le t\le2\pi\)`,
      sol: R`<p>The start \((0,0)\) is straight above the center \((0,-2)\). Starting at the top and going clockwise means \(x\) increases first, so use \(\sin\) for \(x\) and \(\cos\) for \(y\):</p>
\[x=2\sin t,\qquad y=-2+2\cos t.\]
<p>Check: \(t=0\) gives \((0,0)\); \(t=\frac\pi2\) gives \((2,-2)\), to the right, so clockwise. For 32: the circle has to pass through \((0,0)\) and be centered at \((0,-2)\), so the radius is forced to be 2.</p>` },
    { gen: true, like: 'Practice problem 31', q: R`Parametrize the circle of radius 3 centered at \((2,-1)\), going clockwise, starting at its rightmost point and taking 2 units of time per lap.`,
      ans: R`\(x=2+3\cos(\pi t),\ y=-1-3\sin(\pi t)\), \(0\le t\le2\)`,
      sol: R`<p>The rightmost point is \((5,-1)\). The usual \((\cos,\sin)\) goes counterclockwise; flipping the sign of \(\sin\) makes it clockwise. One lap in 2 units means the angle is \(\pi t\).</p>
\[x=2+3\cos(\pi t),\qquad y=-1-3\sin(\pi t).\]` },
  ]},
  { id: 'tangent', name: 'Tangent lines', formulas: ['arc/parametric-slope', 'arc/parametric-arc-length'], problems: [
    { src: TL, q: R`Find the slope of the tangent line to \(x(t)=\frac1t,\ y(t)=t^2\) at the point \(\left(\frac12,4\right)\).`,
      ans: R`\(-16\)`,
      sol: R`<p>The point is at \(t=2\). \(\frac{dy}{dx}=\frac{dy/dt}{dx/dt}=\frac{2t}{-1/t^2}=-2t^3\). At \(t=2\): \(-16\).</p>` },
    { src: F25 + ', 4', note: 'Rebuilt from a hard-to-read scan; the set-up is the same.',
      q: R`A ball's position is \(x(t)=20+4t\), \(y(t)=4t-\frac12gt^2\).<br>(a) Find the tangent line at \(t=1\).<br>(b) Eliminate \(t\) to write \(y\) as a function of \(x\).`,
      ans: R`(a) \(y-\left(4-\frac g2\right)=\left(1-\frac g4\right)(x-24)\) (b) \(y=(x-20)-\frac{g}{32}(x-20)^2\)`,
      sol: R`<p><b>(a)</b> At \(t=1\): the point is \(\left(24,\ 4-\frac g2\right)\). Slope \(\frac{dy}{dx}=\frac{4-gt}{4}\), so at \(t=1\) it is \(1-\frac g4\).</p>
\[y-\left(4-\tfrac g2\right)=\left(1-\tfrac g4\right)(x-24).\]
<p><b>(b)</b> \(t=\frac{x-20}4\), so \(4t=x-20\) and \(\frac12gt^2=\frac{g(x-20)^2}{32}\): \(y=(x-20)-\frac{g}{32}(x-20)^2\), a downward parabola, as a thrown ball should be.</p>` },
    { gen: true, like: 'Topics list tangent slope', q: R`For \(x=t^2-1\), \(y=t^3-t\), find the slope of the tangent line at the point \((3,6)\).`,
      ans: R`\(\dfrac{11}{4}\)`,
      sol: R`<p>\(t^2-1=3\Rightarrow t=\pm2\); \(y=t^3-t=6\) only for \(t=2\).</p>
\[\frac{dy}{dx}=\frac{3t^2-1}{2t}=\frac{11}{4}\text{ at }t=2.\]` },
    { gen: true, like: 'Topics list tangent slope', q: R`For \(x=t^2-1\), \(y=t^3-3t\), find all points with a horizontal tangent and all points with a vertical tangent.`,
      ans: R`Horizontal at \((0,-2)\) and \((0,2)\); vertical at \((-1,0)\)`,
      sol: R`<p>Horizontal: \(y'=3t^2-3=0\) with \(x'\ne0\): \(t=\pm1\). \(t=1\): \((0,-2)\); \(t=-1\): \((0,2)\).</p>
<p>Vertical: \(x'=2t=0\) with \(y'\ne0\): \(t=0\), giving \((-1,0)\).</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'polar', name: 'Polar coordinates',
  blurb: 'Converting, sketching circles, cardioids and roses, and polar area.',
  subs: [
  { id: 'graphs', name: 'Graphs and conversion', formulas: ['arc/polar-to-cartesian', 'arc/standard-polar-curves'], problems: [
    { src: PP + ', 22', q: R`Write a polar equation for:
<ol type="a"><li>the circle centered at \((a,0)\) of radius \(a\)</li><li>the circle centered at \((0,a)\) of radius \(a\)</li><li>a cardioid (there are two types)</li><li>a 3-petal rose</li><li>a 12-petal rose</li></ol>`,
      ans: R`(a) \(r=2a\cos\theta\) (b) \(r=2a\sin\theta\) (c) \(r=a(1\pm\cos\theta)\) or \(r=a(1\pm\sin\theta)\) (d) \(r=\cos3\theta\) (e) \(r=\cos6\theta\)`,
      sol: R`<p><b>(a)</b> \((x-a)^2+y^2=a^2\Rightarrow x^2+y^2=2ax\Rightarrow r^2=2ar\cos\theta\Rightarrow r=2a\cos\theta\).</p>
<p><b>(b)</b> Same with \(y\): \(r=2a\sin\theta\).</p>
<p><b>(c)</b> \(r=a+a\cos\theta\) (points right) or \(r=a+a\sin\theta\) (points up). Minus signs flip them.</p>
<p><b>(d)</b> \(r=\cos(n\theta)\) has \(n\) petals when \(n\) is odd: \(r=\cos3\theta\).</p>
<p><b>(e)</b> \(2n\) petals when \(n\) is even, so \(2n=12\): \(r=\cos6\theta\).</p>` },
    { src: PP + ', 33', q: R`Graph \(r(\theta)=\dfrac{2}{2\cos\theta+3\sin\theta}\). Hint: convert to Cartesian.`,
      ans: R`The line \(2x+3y=2\)`,
      sol: R`<p>Multiply up: \(2r\cos\theta+3r\sin\theta=2\), so \(2x+3y=2\). A straight line through \((1,0)\) and \(\left(0,\frac23\right)\).</p>` },
    { src: F25 + ', 6', note: 'Rebuilt from a hard-to-read scan; the curve is the one the solution sketches.',
      q: R`Sketch \(r(\theta)=1+\sin(2\theta)\). Mark where \(r=0\) and where \(r\) is largest.`,
      ans: R`\(r=0\) at \(\theta=\frac{3\pi}4,\frac{7\pi}4\); max \(r=2\) at \(\theta=\frac\pi4,\frac{5\pi}4\)`,
      sol: R`<p>\(\sin2\theta\) ranges from \(-1\) to 1, so \(r\) ranges from 0 to 2 and is never negative.</p>
<ul><li>\(r=2\) when \(\sin2\theta=1\): \(\theta=\frac\pi4,\frac{5\pi}4\) (big lobes in quadrants I and III).</li>
<li>\(r=0\) when \(\sin2\theta=-1\): \(\theta=\frac{3\pi}4,\frac{7\pi}4\) (the curve pinches into the origin).</li>
<li>\(r=1\) on the axes (\(\theta=0,\frac\pi2,\pi,\frac{3\pi}2\)).</li></ul>
<p>So it looks like a propeller with two big lobes along \(y=x\). Use the polar plotter to check.</p>` },
    { src: F25 + ', 1(d)', note: 'Rebuilt from a hard-to-read scan; the idea is the same.',
      q: R`True or false: the polar curve \(r=2.1+\sqrt2\sin\left(\theta-\frac\pi4\right)\) passes through the origin.`,
      ans: R`False`,
      sol: R`<p>The curve hits the origin only if \(r=0\) for some \(\theta\). The smallest \(r\) can be is \(2.1-\sqrt2\approx0.69>0\), so it never does.</p>` },
    { src: S22 + ', 5(a)', note: 'Rebuilt from a hard-to-read scan.',
      q: R`Sketch \(r=1+2\cos\theta\) for \(0\le\theta\le2\pi\), and give the Cartesian points at \(\theta=0,\frac\pi2,\frac{2\pi}3,\pi,\frac{4\pi}3,\frac{3\pi}2\).`,
      ans: R`\((3,0),\ (0,1),\ (0,0),\ (1,0),\ (0,0),\ (0,-1)\): a limaçon with an inner loop`,
      sol: R`<ul><li>\(\theta=0\): \(r=3\), point \((3,0)\).</li><li>\(\theta=\frac\pi2\): \(r=1\), \((0,1)\).</li><li>\(\theta=\frac{2\pi}3\): \(r=0\), origin.</li><li>\(\theta=\pi\): \(r=-1\). Negative \(r\) means go the opposite way: \((1,0)\).</li><li>\(\theta=\frac{4\pi}3\): \(r=0\), origin.</li><li>\(\theta=\frac{3\pi}2\): \(r=1\), \((0,-1)\).</li></ul>
<p>Between \(\frac{2\pi}3\) and \(\frac{4\pi}3\), \(r\lt 0\), and that traces a small inner loop on the right side, inside the big loop.</p>` },
    { gen: true, like: 'Practice problem 33', q: R`(a) Convert \(r=4\sin\theta\) to Cartesian. (b) Convert \(x^2+y^2=6x\) to polar.`,
      ans: R`(a) \(x^2+(y-2)^2=4\) (b) \(r=6\cos\theta\)`,
      sol: R`<p><b>(a)</b> Multiply by \(r\): \(x^2+y^2=4y\Rightarrow x^2+(y-2)^2=4\), a circle of radius 2 centered at \((0,2)\).</p>
<p><b>(b)</b> \(r^2=6r\cos\theta\Rightarrow r=6\cos\theta\).</p>` },
  ]},
  { id: 'area', name: 'Polar area', formulas: ['arc/polar-area', 'arc/standard-polar-curves'], problems: [
    { src: TL, q: R`Find the area:
<ol><li>inside the 4-leaf rose \(r=2\cos(2\theta)\)</li><li>inside both \(r=1\) and \(r=1+\cos\theta\)</li><li>inside \(r=1+\cos\theta\) and outside \(r=1\)</li></ol>`,
      ans: R`(1) \(2\pi\) (2) \(\frac{5\pi}4-2\) (3) \(\frac\pi4+2\)`,
      sol: R`<p>Formula: \(A=\frac12\int_\alpha^\beta r^2\,d\theta\).</p>
<p><b>1.</b> \(\frac12\int_0^{2\pi}4\cos^2(2\theta)\,d\theta=2\cdot\pi=2\pi\). (Going once around traces all four petals once.)</p>
<p><b>2.</b> The curves meet when \(1+\cos\theta=1\): \(\theta=\pm\frac\pi2\). On the right (\(-\frac\pi2\) to \(\frac\pi2\)) the circle is inside; on the left the cardioid is inside.</p>
\[A=\underbrace{\tfrac12\cdot\pi\cdot1^2}_{\text{right half disk}}+\tfrac12\int_{\pi/2}^{3\pi/2}(1+\cos\theta)^2\,d\theta=\frac\pi2+\frac12\left(\frac{3\pi}{2}-2\right)=\frac{5\pi}{4}-2.\]
<p><b>3.</b> \(\frac12\int_{-\pi/2}^{\pi/2}\left[(1+\cos\theta)^2-1\right]d\theta=\frac12\int_{-\pi/2}^{\pi/2}\left(2\cos\theta+\cos^2\theta\right)d\theta=\frac12\left(4+\frac\pi2\right)=2+\frac\pi4\).</p>` },
    { src: PP + ', 21', q: R`Find the area inside both \(r=1\) and \(r=1+\cos\theta\).`,
      ans: R`\(\frac{5\pi}{4}-2\)`,
      sol: R`<p>Same as topics list (2): half of the unit disk on the right, plus the cardioid's left part, \(\frac12\int_{\pi/2}^{3\pi/2}(1+\cos\theta)^2d\theta=\frac{3\pi}4-1\). Total \(\frac{5\pi}4-2\approx1.93\).</p>` },
    { src: S23 + ', 5', q: R`Find the area inside both \(r=1\) and \(r=1-\cos\theta\).`,
      ans: R`\(\frac{5\pi}{4}-2\)`,
      sol: R`<p>\(1-\cos\theta\) is the same cardioid flipped to point left, so the picture is a mirror image of the last problem and the area is the same, \(\frac{5\pi}4-2\). Directly: the left half disk gives \(\frac\pi2\), and \(\frac12\int_{-\pi/2}^{\pi/2}(1-\cos\theta)^2d\theta=\frac{3\pi}{4}-2\).</p>` },
    { src: PP + ', 24', q: R`Graph \(r=2\sin(3\theta)\) and find the area inside it.`,
      ans: R`\(\pi\)`,
      sol: R`<p>A 3-petal rose with petals of length 2. Going from 0 to \(\pi\) traces all three petals once.</p>
\[A=\frac12\int_0^{\pi}4\sin^2(3\theta)\,d\theta=2\cdot\frac\pi2=\pi.\]` },
    { src: PP + ', 27', q: R`Graph \(r=2+2\cos\theta\) and \(r=2+2\sin\theta\), and label the point at \(\theta=\frac\pi4\) on each. Find the area in the first quadrant inside \(r=2+2\cos\theta\) and outside \(r=2+2\sin\theta\).`,
      ans: R`\(4\sqrt2-3\)`,
      sol: R`<p>Both curves pass through \(\theta=\frac\pi4\) with \(r=2+\sqrt2\), so that is where they cross. In the first quadrant, \(\cos\theta>\sin\theta\) for \(0\le\theta\lt \frac\pi4\), so the region is there.</p>
\[A=\frac12\int_0^{\pi/4}\left[(2+2\cos\theta)^2-(2+2\sin\theta)^2\right]d\theta=\int_0^{\pi/4}\left[4(\cos\theta-\sin\theta)+2\cos2\theta\right]d\theta.\]
<p>\(=4\left[\sin\theta+\cos\theta\right]_0^{\pi/4}+\left[\sin2\theta\right]_0^{\pi/4}=4(\sqrt2-1)+1=4\sqrt2-3\approx2.66\).</p>` },
    { src: PP + ', 30', q: R`Graph and find the area inside \(r=2\cos(2\theta)\) but outside \(r=2\sin(2\theta)\) in the first quadrant.`,
      ans: R`\(\dfrac12\)`,
      sol: R`<p>In the first quadrant they cross where \(\cos2\theta=\sin2\theta\): \(\theta=\frac\pi8\). Before that the cos-petal is outside.</p>
\[A=\frac12\int_0^{\pi/8}4\left(\cos^22\theta-\sin^22\theta\right)d\theta=2\int_0^{\pi/8}\cos4\theta\,d\theta=\frac12\sin4\theta\Big|_0^{\pi/8}=\frac12.\]` },
    { src: PP + ', 34', q: R`Find the area inside: (a) \(r=a+a\cos\theta\), (b) \(r=a\sin(n\theta)\) for a positive integer \(n\).`,
      ans: R`(a) \(\frac{3\pi a^2}2\) (b) \(\frac{\pi a^2}4\) if \(n\) odd, \(\frac{\pi a^2}2\) if \(n\) even`,
      sol: R`<p><b>(a)</b> \(\frac12\int_0^{2\pi}a^2(1+\cos\theta)^2d\theta=\frac{a^2}2\left(2\pi+0+\pi\right)=\frac{3\pi a^2}2\).</p>
<p><b>(b)</b> One petal: \(\frac12\int_0^{\pi/n}a^2\sin^2(n\theta)\,d\theta=\frac{\pi a^2}{4n}\).</p>
<ul><li>\(n\) odd: \(n\) petals, total \(\frac{\pi a^2}4\).</li><li>\(n\) even: \(2n\) petals, total \(\frac{\pi a^2}2\).</li></ul>` },
    { src: F25 + ', 7', note: 'Rebuilt from a hard-to-read scan; same curve as Q6.',
      q: R`Find the area inside \(r=1+\sin(2\theta)\).`,
      ans: R`\(\frac{3\pi}2\)`,
      sol: R`<p>\(r\ge0\) everywhere, so one pass from 0 to \(2\pi\) traces it once.</p>
\[A=\frac12\int_0^{2\pi}\left(1+2\sin2\theta+\sin^22\theta\right)d\theta=\frac12\left(2\pi+0+\pi\right)=\frac{3\pi}2.\]` },
    { src: S22 + ', 5(b)', note: 'Rebuilt from a hard-to-read scan.',
      q: R`For \(r=1+2\cos\theta\): (a) What does \(\frac12\int_0^{2\pi}(1+2\cos\theta)^2d\theta\) give, and why isn't it the area inside the outer loop? (b) Find the area of the inner loop.`,
      ans: R`(a) \(3\pi\), which counts the inner loop twice (b) \(\pi-\frac{3\sqrt3}{2}\)`,
      sol: R`<p><b>(a)</b> \(\frac12\int_0^{2\pi}(1+4\cos\theta+4\cos^2\theta)\,d\theta=\frac12(2\pi+4\pi)=3\pi\). But the inner loop is traced too (for \(\frac{2\pi}3\lt \theta\lt \frac{4\pi}3\)), so its area is counted on top of the big loop's area, which already includes it.</p>
<p><b>(b)</b> The inner loop is traced for \(\theta\in\left[\frac{2\pi}{3},\frac{4\pi}{3}\right]\):</p>
\[A=\frac12\int_{2\pi/3}^{4\pi/3}(1+2\cos\theta)^2\,d\theta=\frac12\Big[3\theta+4\sin\theta+\sin2\theta\Big]_{2\pi/3}^{4\pi/3}=\pi-\frac{3\sqrt3}{2}\approx0.544.\]` },
    { gen: true, like: 'Practice problem 24', q: R`Find the area of one petal of \(r=3\sin(2\theta)\).`,
      ans: R`\(\dfrac{9\pi}{8}\)`,
      sol: R`<p>One petal runs from \(\theta=0\) to \(\frac\pi2\).</p>
\[\frac12\int_0^{\pi/2}9\sin^2(2\theta)\,d\theta=\frac92\cdot\frac\pi4=\frac{9\pi}8.\]` },
    { gen: true, like: 'Topics list (3)', q: R`Find the area inside \(r=3\cos\theta\) and outside \(r=1+\cos\theta\).`,
      ans: R`\(\pi\)`,
      sol: R`<p>Intersect: \(3\cos\theta=1+\cos\theta\Rightarrow\cos\theta=\frac12\), \(\theta=\pm\frac\pi3\).</p>
\[A=\frac12\int_{-\pi/3}^{\pi/3}\left(9\cos^2\theta-(1+\cos\theta)^2\right)d\theta=\int_0^{\pi/3}\left(8\cos^2\theta-2\cos\theta-1\right)d\theta\]
\[=\Big[4\theta+2\sin2\theta-2\sin\theta-\theta\Big]_0^{\pi/3}=\pi+\sqrt3-\sqrt3=\pi.\]` },
    { gen: true, like: 'Practice problem 34(a)', q: R`Find the area inside \(r=2+\cos\theta\).`,
      ans: R`\(\dfrac{9\pi}{2}\)`,
      sol: R`\[\frac12\int_0^{2\pi}\left(4+4\cos\theta+\cos^2\theta\right)d\theta=\frac12\left(8\pi+0+\pi\right)=\frac{9\pi}2.\]` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'series', name: 'Sequences and series',
  blurb: 'Limits of sequences, telescoping and geometric series, convergence tests.',
  subs: [
  { id: 'sequences', name: 'Sequences', formulas: ['series/monotone-convergence', 'improper/lhopital'], problems: [
    { gen: true, like: 'Topics list (sequences)', q: R`Decide whether each sequence converges, and find the limit if it does.
<ol type="a"><li>\(a_n=\dfrac{3n^2+1}{2n^2-n}\)</li><li>\(a_n=\left(1+\dfrac2n\right)^n\)</li><li>\(a_n=\dfrac{(-1)^nn}{n+1}\)</li></ol>`,
      ans: R`(a) \(\frac32\) (b) \(e^2\) (c) diverges`,
      sol: R`<p><b>(a)</b> Divide top and bottom by \(n^2\): \(\frac{3+1/n^2}{2-1/n}\to\frac32\).</p>
<p><b>(b)</b> Use the function \(f(x)=(1+\frac2x)^x\); this is topics list L'Hôpital problem 4 with \(a=2\), so the limit is \(e^2\).</p>
<p><b>(c)</b> \(\frac n{n+1}\to1\), so the terms get close to \(+1\) for even \(n\) and \(-1\) for odd \(n\). They can't settle on one value, so it diverges.</p>` },
  ]},
  { id: 'telescoping', name: 'Telescoping and geometric series', formulas: ['series/geometric-series'], problems: [
    { src: TL, note: 'The scan of (3) is hard to read; it is worked here as \(\frac{2}{k^2-2k}\), which telescopes cleanly.',
      q: R`Handle these telescoping series:
<ol><li>\(\displaystyle\sum_{k=1}^\infty\left(\frac1{3^k}-\frac1{3^{k+1}}\right)\)</li><li>\(\displaystyle\sum_{k=1}^\infty\ln\frac{k+1}{k+3}\)</li><li>\(\displaystyle\sum_{k=3}^\infty\frac2{k^2-2k}\)</li></ol>`,
      ans: R`(1) \(\frac13\) (2) diverges to \(-\infty\) (3) \(\frac32\)`,
      sol: R`<p><b>1.</b> \(S_n=\left(\frac13-\frac19\right)+\left(\frac19-\frac1{27}\right)+\dots+\left(\frac1{3^n}-\frac1{3^{n+1}}\right)=\frac13-\frac1{3^{n+1}}\to\frac13\).</p>
<p><b>2.</b> \(\ln\frac{k+1}{k+3}=\ln(k+1)-\ln(k+3)\). Terms cancel two apart:</p>
\[S_n=\ln2+\ln3-\ln(n+2)-\ln(n+3)=\ln6-\ln\big((n+2)(n+3)\big)\to-\infty.\]
<p><b>3.</b> \(\frac2{k(k-2)}=\frac1{k-2}-\frac1k\). Again cancelling two apart, from \(k=3\):</p>
\[S_n=\left(1+\frac12\right)-\frac1{n-1}-\frac1n\to\frac32.\]` },
    { src: S23 + ', 1(d)', note: 'Rebuilt from a hard-to-read scan; the idea is the same.',
      q: R`Find \(\displaystyle\sum_{k=1}^\infty\frac{3}{k(k+2)}\).`,
      ans: R`\(\frac94\)`,
      sol: R`<p>\(\frac{3}{k(k+2)}=\frac32\left(\frac1k-\frac1{k+2}\right)\). Partial sums leave \(\frac32\left(1+\frac12-\frac1{n+1}-\frac1{n+2}\right)\to\frac32\cdot\frac32=\frac94\).</p>` },
    { gen: true, like: 'Topics list telescoping (3)', q: R`Find \(\displaystyle\sum_{k=1}^\infty\frac{1}{k^2+3k}\).`,
      ans: R`\(\dfrac{11}{18}\)`,
      sol: R`<p>\(\frac1{k(k+3)}=\frac13\left(\frac1k-\frac1{k+3}\right)\). Cancelling three apart leaves the first three positives:</p>
\[S=\frac13\left(1+\frac12+\frac13\right)=\frac13\cdot\frac{11}6=\frac{11}{18}.\]` },
    { gen: true, like: 'Topics list (geometric series)', q: R`Find \(\displaystyle\sum_{k=1}^\infty\left(\frac25\right)^k\).`,
      ans: R`\(\dfrac23\)`,
      sol: R`<p>Geometric with first term \(\frac25\) and ratio \(\frac25\) (\(|r|\lt 1\), so it converges): \(\frac{\text{first}}{1-r}=\frac{2/5}{3/5}=\frac23\).</p>` },
  ]},
  { id: 'tests', name: 'Convergence tests', formulas: ['series'], problems: [
    { src: S23 + ', 3(a)', note: 'Rebuilt from a hard-to-read scan; the idea is the same.',
      q: R`Does \(\displaystyle\sum_{k=2}^\infty\frac{1}{k\ln k}\) converge?`,
      ans: R`Diverges (integral test)`,
      sol: R`<p>\(f(x)=\frac1{x\ln x}\) is positive, continuous and decreasing for \(x\ge2\). Using \(\int\frac{dx}{x\ln x}=\ln|\ln x|\) (practice problem 5(vi)):</p>
\[\int_2^\infty\frac{dx}{x\ln x}=\lim_{b\to\infty}\Big[\ln(\ln x)\Big]_2^b=\infty.\]
<p>The integral diverges, so the series diverges.</p>` },
    { src: S23 + ', 1(e)', note: 'Rebuilt from a hard-to-read scan; the idea is the same.',
      q: R`True or false: if \(\lim_{k\to\infty}a_k=0\), then \(\sum a_k\) converges.`,
      ans: R`False`,
      sol: R`<p>The divergence test only works one way: if the terms don't go to 0, the series diverges. Terms going to 0 is not enough. The harmonic series \(\sum\frac1k\) has terms going to 0 and still diverges.</p>` },
    { gen: true, like: 'Topics list (convergence tests)', q: R`Decide whether each converges, and name the test.
<ol type="a"><li>\(\displaystyle\sum_{k=1}^\infty\frac{k}{k^2+1}\)</li><li>\(\displaystyle\sum_{k=1}^\infty\frac1{k^3+1}\)</li><li>\(\displaystyle\sum_{k=1}^\infty\frac{k+1}{2k+5}\)</li><li>\(\displaystyle\sum_{k=1}^\infty\frac{k^2}{3^k}\)</li></ol>`,
      ans: R`(a) diverges (b) converges (c) diverges (d) converges`,
      sol: R`<p><b>(a)</b> Limit comparison with \(\frac1k\): \(\frac{k/(k^2+1)}{1/k}=\frac{k^2}{k^2+1}\to1\). Harmonic diverges, so this diverges. (Integral test works too: \(\frac12\ln(x^2+1)\to\infty\).)</p>
<p><b>(b)</b> \(\frac1{k^3+1}\lt \frac1{k^3}\), and \(\sum\frac1{k^3}\) is a p-series with \(p=3>1\). Converges by comparison.</p>
<p><b>(c)</b> Terms \(\to\frac12\ne0\). Diverges by the divergence test.</p>
<p><b>(d)</b> Ratio test: \(\frac{(k+1)^2/3^{k+1}}{k^2/3^k}=\frac13\left(\frac{k+1}k\right)^2\to\frac13\lt 1\). Converges.</p>` },
  ]},
]},

/* ------------------------------------------------------------------ */
{ id: 'power', name: 'Power series and Taylor',
  blurb: 'Intervals of convergence, building series from known ones, Taylor polynomials.',
  subs: [
  { id: 'interval', name: 'Interval of convergence', formulas: ['power/radius-of-convergence', 'series/p-series', 'series/alternating-series-test'], problems: [
    { src: TL, q: R`Find the interval of convergence.
<ol><li>\(\displaystyle\sum_{k=0}^\infty\frac{x^k}{k!}\)</li><li>\(\displaystyle\sum_{k=0}^\infty k!\,x^k\)</li><li>\(\displaystyle\sum_{k=0}^\infty\frac{(-1)^k(x-2)^k}{4^k}\)</li><li>\(\displaystyle\sum_{k=1}^\infty\frac{(x-2)^k}{\sqrt k}\)</li></ol>`,
      ans: R`(1) all \(x\) (2) only \(x=0\) (3) \((-2,6)\) (4) \([1,3)\)`,
      sol: R`<p><b>1.</b> Ratio: \(\frac{|x|}{k+1}\to0\lt 1\) for every \(x\). Converges on \((-\infty,\infty)\).</p>
<p><b>2.</b> Ratio: \((k+1)|x|\to\infty\) unless \(x=0\). Converges only at \(x=0\).</p>
<p><b>3.</b> Geometric with ratio \(-\frac{x-2}{4}\). Need \(\left|\frac{x-2}4\right|\lt 1\): \(-2\lt x\lt 6\). At the ends the terms are \(\pm1\) and don't go to 0, so both ends diverge. \((-2,6)\).</p>
<p><b>4.</b> Ratio: \(|x-2|\sqrt{\frac k{k+1}}\to|x-2|\), so radius 1: \(1\lt x\lt 3\). Ends:</p>
<ul><li>\(x=3\): \(\sum\frac1{\sqrt k}\), p-series with \(p=\frac12\), diverges.</li><li>\(x=1\): \(\sum\frac{(-1)^k}{\sqrt k}\), alternating with terms decreasing to 0, converges.</li></ul>
<p>Interval \([1,3)\).</p>` },
    { gen: true, like: 'Topics list (4)', q: R`Find the interval of convergence of \(\displaystyle\sum_{k=1}^\infty\frac{(x+1)^k}{k\,3^k}\).`,
      ans: R`\([-4,2)\)`,
      sol: R`<p>Ratio: \(\frac{|x+1|}{3}\cdot\frac{k}{k+1}\to\frac{|x+1|}3\lt 1\), so \(-4\lt x\lt 2\).</p>
<ul><li>\(x=2\): \(\sum\frac1k\), harmonic, diverges.</li><li>\(x=-4\): \(\sum\frac{(-1)^k}k\), alternating harmonic, converges.</li></ul>
<p>Interval \([-4,2)\).</p>` },
    { gen: true, like: 'Topics list (3)', q: R`Find the interval of convergence of \(\displaystyle\sum_{k=1}^\infty\frac{k\,x^k}{2^k}\).`,
      ans: R`\((-2,2)\)`,
      sol: R`<p>Ratio: \(\frac{|x|}2\cdot\frac{k+1}k\to\frac{|x|}2\), so \(|x|\lt 2\). At \(x=\pm2\) the terms are \(\pm k\), which don't go to 0. Interval \((-2,2)\).</p>` },
  ]},
  { id: 'representations', name: 'Building power series', formulas: ['power/building-from-geometric'], problems: [
    { src: TL, q: R`Find power series for these, with the interval of convergence:
<ol><li>\(\dfrac{x^2}{2+x^2}\)</li><li>\(\ln(1-x^2)\)</li></ol>`,
      ans: R`(1) \(\displaystyle\sum_{n=0}^\infty\frac{(-1)^nx^{2n+2}}{2^{n+1}}\), \(|x|\lt \sqrt2\) (2) \(\displaystyle-\sum_{n=1}^\infty\frac{x^{2n}}n\), \(|x|\lt 1\) (the ends \(\pm1\) also diverge)`,
      sol: R`<p>Start from \(\frac1{1-u}=\sum u^n\) for \(|u|\lt 1\).</p>
<p><b>1.</b> \(\frac{x^2}{2+x^2}=\frac{x^2}{2}\cdot\frac{1}{1-\left(-\frac{x^2}2\right)}=\frac{x^2}2\sum_{n=0}^\infty\left(-\frac{x^2}{2}\right)^n=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+2}}{2^{n+1}}\).</p>
<p>Need \(\left|\frac{x^2}2\right|\lt 1\): \(|x|\lt \sqrt2\).</p>
<p><b>2.</b> \(\ln(1-u)=-\sum_{n=1}^\infty\frac{u^n}n\) (integrate \(\frac{-1}{1-u}\)). Put \(u=x^2\): \(\ln(1-x^2)=-\sum_{n=1}^\infty\frac{x^{2n}}n\) for \(|x|\lt 1\). At \(x=\pm1\) it is \(-\sum\frac1n\), which diverges (and \(\ln0\) isn't defined anyway).</p>` },
    { gen: true, like: 'Topics list (1)', q: R`Find a power series for \(\dfrac{x}{4+x^2}\) and its interval of convergence.`,
      ans: R`\(\displaystyle\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{4^{n+1}}\), \(|x|\lt 2\)`,
      sol: R`\[\frac{x}{4+x^2}=\frac x4\cdot\frac1{1+\frac{x^2}4}=\frac x4\sum_{n=0}^\infty\left(-\frac{x^2}4\right)^n=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{4^{n+1}}.\]
<p>Need \(\frac{x^2}4\lt 1\): \(|x|\lt 2\).</p>` },
  ]},
  { id: 'taylor', name: 'Taylor polynomials', formulas: ['power/taylor-polynomial', 'power/know-these-series'], problems: [
    { src: TL, q: R`Give the Taylor polynomials:
<ol><li>\(e^x\) at 0, degree \(n\)</li><li>\(\ln x\) at 1, degree \(n\)</li><li>\(\sin x\) at 0, degree 5 and degree 6</li></ol>`,
      ans: R`(1) \(\sum_{k=0}^n\frac{x^k}{k!}\) (2) \(\sum_{k=1}^n\frac{(-1)^{k+1}(x-1)^k}{k}\) (3) both are \(x-\frac{x^3}6+\frac{x^5}{120}\)`,
      sol: R`<p>Formula: \(p_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k\).</p>
<p><b>1.</b> Every derivative of \(e^x\) is \(e^x\), which is 1 at 0: \(p_n=1+x+\frac{x^2}{2!}+\dots+\frac{x^n}{n!}\).</p>
<p><b>2.</b> \(f'=\frac1x\), \(f''=-\frac1{x^2}\), \(f'''=\frac{2}{x^3}\), and in general \(f^{(k)}(x)=\frac{(-1)^{k+1}(k-1)!}{x^k}\). At 1, divided by \(k!\), that is \(\frac{(-1)^{k+1}}{k}\). And \(f(1)=0\):</p>
\[p_n=(x-1)-\frac{(x-1)^2}2+\frac{(x-1)^3}3-\dots\]
<p><b>3.</b> Derivatives at 0 cycle \(0,1,0,-1\). The \(x^6\) coefficient is \(\frac{-\sin0}{6!}=0\), so the degree 6 polynomial equals the degree 5 one: \(x-\frac{x^3}{6}+\frac{x^5}{120}\).</p>` },
    { src: S22 + ', 8', note: 'Rebuilt from a hard-to-read scan; the idea is the same.',
      q: R`Let \(f(x)=e^x\cos x\).<br>(a) Find the third-degree Taylor polynomial \(p_3\) at 0.<br>(b) Compare \(p_3(1)\) to \(f(1)\).<br>(c) Use \(p_3\) to estimate \(\int_0^1f(x)\,dx\).`,
      ans: R`(a) \(1+x-\frac{x^3}3\) (b) \(\frac53\approx1.667\) vs \(1.469\) (c) \(\frac{17}{12}\approx1.417\) vs exact \(1.378\)`,
      sol: R`<p><b>(a)</b> Multiply the series: \(\left(1+x+\frac{x^2}2+\frac{x^3}6\right)\left(1-\frac{x^2}2\right)\), keeping terms up to \(x^3\):</p>
\[1+x+\left(\tfrac12-\tfrac12\right)x^2+\left(\tfrac16-\tfrac12\right)x^3=1+x-\frac{x^3}3.\]
<p>(Or by derivatives: \(f(0)=1\), \(f'(0)=1\), \(f''(0)=0\), \(f'''(0)=-2\).)</p>
<p><b>(b)</b> \(p_3(1)=\frac53\approx1.667\); \(e\cos1\approx1.469\). Not great that far from 0.</p>
<p><b>(c)</b> \(\int_0^1\left(1+x-\frac{x^3}3\right)dx=1+\frac12-\frac1{12}=\frac{17}{12}\approx1.417\). The exact value is \(\frac{e(\sin1+\cos1)-1}{2}\approx1.378\).</p>` },
    { gen: true, like: 'Topics list (2)', q: R`Find the second-degree Taylor polynomial of \(\sqrt x\) centered at 4, and use it to estimate \(\sqrt{4.2}\).`,
      ans: R`\(2+\frac{x-4}{4}-\frac{(x-4)^2}{64}\); \(\sqrt{4.2}\approx2.049375\)`,
      sol: R`<p>\(f=x^{1/2}\), \(f'=\frac12x^{-1/2}\), \(f''=-\frac14x^{-3/2}\). At 4: \(2\), \(\frac14\), \(-\frac1{32}\).</p>
\[p_2=2+\frac{x-4}4-\frac{1}{32}\cdot\frac{(x-4)^2}{2}=2+\frac{x-4}4-\frac{(x-4)^2}{64}.\]
<p>\(p_2(4.2)=2+0.05-0.000625=2.049375\). (Actual \(\approx2.04939\).)</p>` },
    { gen: true, like: 'Topics list (3)', q: R`Find the degree 4 Taylor polynomial of \(\cos x\) at 0. What is the degree 5 one?`,
      ans: R`\(1-\frac{x^2}2+\frac{x^4}{24}\); the same`,
      sol: R`<p>Derivatives at 0 cycle \(1,0,-1,0\): \(p_4=1-\frac{x^2}{2!}+\frac{x^4}{4!}\). The \(x^5\) coefficient is \(\frac{-\sin0}{5!}=0\), so \(p_5=p_4\).</p>` },
  ]},
]},

]};
})();

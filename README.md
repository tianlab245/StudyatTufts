# StudyatTufts
Study material for my classes


A study site for the physics final (Dec 21) and the Calc 2 final (Dec 22).

- Start page with a countdown to both exams.
- Physics and Calc 2 sections: topics, then subtopics, each with course problems (labeled with their source) and new practice problems in the same style, with answers and worked solutions.
- A Key concepts page per subject with interactive models and a formula sheet that says when each formula works.

It is plain HTML, CSS and JavaScript with no build step. Math is rendered with KaTeX from a CDN.

## Run it locally

Open `index.html` in a browser, or run any static server in this folder, for example `python3 -m http.server`.

## Publish with GitHub Pages

1. In the repository on GitHub, open **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Editing problems

Problems live in `data/math.js` and `data/physics.js`. Each problem is an object with `q` (question), `ans` (short answer), `sol` (worked solution, HTML), and either `src` (where a course problem came from) or `gen: true` with `like` (the course problem it imitates). Write math between `\( \)` or `\[ \]`, and use `\lt` instead of `<` inside math.

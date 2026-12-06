# StageFitness

A four-page website for **StageFitness**, a fictional student gym at Moi University Main Campus.
Built for the CSC 114 *Introduction to Web Development* lab with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Pages

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Hero with time-of-day greeting, why join, class cards, testimonials, opening hours |
| Classes | `classes.html` | Weekly timetable (`colspan`, `rowspan`, `tfoot`), description, ordered and nested lists |
| Membership | `membership.html` | Fees table, FAQ (`details`/`summary`), registration form with built-in validation |
| BMI Calculator | `bmi.html` | Working BMI calculator with colour-coded result and healthy weight range |
| Trainers | `trainers.html` | Extension challenge: a fifth page with three trainer `<article>` cards |

Also included: a dark-mode toggle (remembered between visits), a Kiswahili greeting on the Home page, and `answers.txt` with the lab's review questions.

## The three ways of adding CSS and JavaScript

| Method | CSS | JavaScript |
|---|---|---|
| External | `css/style.css` on every page | `js/main.js` on every page |
| Internal | `<style>` in `bmi.html` | `<script>` in `bmi.html` |
| Inline | Offer banner (`index.html`), "Best value" cell (`membership.html`) | `onclick` on Back to top and BMI Clear buttons |

## Project structure

```
index.html  classes.html  trainers.html  membership.html  bmi.html  404.html
answers.txt  (review questions)
css/style.css
js/main.js
images/      (Unsplash photos, Unsplash License)
favicon.svg
vercel.json  (clean URLs and caching headers for Vercel)
```

## Run locally

Open `index.html` in any browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy

The site is static. On Vercel, import the repository with **Framework preset: Other** and no build command.

## Credits

Photos from Unsplash, used under the Unsplash License. Trainer portraits by 150 Billi (`trainer-brian.jpg`), Sarah Cervantes (`trainer-mercy.jpg`) and Amanjam Joshua (`trainer-kevin.jpg`); the trainer names are fictional. StageFitness, its prices, staff and testimonials are fictional.

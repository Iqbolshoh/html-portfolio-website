# 💼 HTML Portfolio Website

A multi-page personal portfolio for a full-stack developer, built with plain **HTML**, **SCSS** and **vanilla JavaScript** on top of **Bootstrap 5** and **Font Awesome**. The interface text is in Uzbek (new Latin alphabet). There is no build step to run it: open `index.html` in a browser.

![Home page](screenshots/desktop-index.webp)

## ✨ Features

- 🏠 **Home** – gradient hero with an intro and links to the portfolio and contact pages
- 👤 **About** – short bio, info cards (education, experience, languages, goals), a résumé button and an experience/education timeline
- 💼 **Projects** – 4 project cards linking to real GitHub repositories, with a JavaScript category filter (All / Web / Mobile / Backend / Open Source)
- 🛠️ **Skills** – progress bars for technical skills, soft-skill chips and a technology grid
- 📝 **Blog** – 3 article preview cards
- 📚 **Courses** – 3 course cards with level badges
- 📩 **Contact** – form with HTML5 validation and an inline thank-you message (front-end only, nothing is sent anywhere)
- 📱 **Responsive** – hamburger menu below 768px, grids collapse to one column
- ♿ Social icons and the menu button have `aria-label`s; the menu button reports `aria-expanded`

## 🖼️ Screenshots

| Desktop | |
| --- | --- |
| ![About](screenshots/desktop-about.webp) | ![Projects](screenshots/desktop-portfolio.webp) |
| ![Skills](screenshots/desktop-skills.webp) | ![Blog](screenshots/desktop-blog.webp) |
| ![Courses](screenshots/desktop-courses.webp) | ![Contact](screenshots/desktop-contact.webp) |

| Mobile | | | |
| --- | --- | --- | --- |
| ![Home](screenshots/mobile-index.webp) | ![Menu](screenshots/mobile-menu.webp) | ![Projects](screenshots/mobile-portfolio.webp) | ![Contact](screenshots/mobile-contact.webp) |

## 🧰 Tech Stack

| Layer | Used |
| --- | --- |
| Markup | HTML5 (7 pages) |
| Styles | SCSS partials in `scss/`, compiled to `css/styles.css`; Bootstrap 5.3.3 (CDN) |
| Icons | Font Awesome 6.4.0 (CDN) |
| Script | Vanilla JavaScript (`js/script.js`) |

## 📁 Project Structure

```
.
├── index.html        # Home
├── about.html        # About me + timeline
├── portfolio.html    # Projects with category filter
├── skills.html       # Skills and technologies
├── blog.html         # Blog previews
├── courses.html      # Courses
├── contact.html      # Contact form
├── css/
│   ├── styles.css    # Compiled stylesheet (committed)
│   └── styles.css.map
├── scss/
│   ├── styles.scss   # Entry file, imports the partials below
│   ├── _variables.scss, _mixins.scss, _base.scss
│   └── _navigation.scss, _hero.scss, _about.scss, _portfolio.scss,
│       _skills.scss, _blog.scss, _contact.scss, _courses.scss, _footer.scss
├── js/
│   └── script.js     # Smooth scroll, project filter, contact form, mobile menu
└── screenshots/      # README images
```

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/html-portfolio-website.git
cd html-portfolio-website
```

Open `index.html` directly, or serve the folder locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Bootstrap and Font Awesome load from CDNs, so an internet connection is needed for the full look.

### Editing the styles

`css/styles.css` is generated from `scss/`. After changing a partial, recompile with [Dart Sass](https://sass-lang.com/dart-sass/):

```bash
npx sass scss/styles.scss css/styles.css
```

## 📝 Notes

- The contact form has no backend; submitting it only shows a confirmation message in the page.
- The résumé button and the blog/course "read more" links are placeholders (`href="#"`).
- The bio, timeline and course texts are sample content.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 🤝 Connect with Me

- 🌐 GitHub: [github.com/iqbolshoh](https://github.com/iqbolshoh)
- 💼 LinkedIn: [linkedin.com/in/iqbolshoh](https://linkedin.com/in/iqbolshoh)
- 📸 Instagram: [instagram.com/iqbolshoh.dev](https://instagram.com/iqbolshoh.dev)
- 🐦 X (Twitter): [x.com/iqbolshoh_dev](https://x.com/iqbolshoh_dev)
- ▶️ YouTube: [youtube.com/@iqbolshoh_dev](https://www.youtube.com/@iqbolshoh_dev)
- ✈️ Telegram: [t.me/+998997799333](https://t.me/+998997799333)
- 💬 WhatsApp: [wa.me/998997799333](https://wa.me/998997799333)
- 📧 Email: [iilhomjonov777@gmail.com](mailto:iilhomjonov777@gmail.com)
- 📞 Phone: [+998 99 779 93 33](tel:+998997799333)

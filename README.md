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

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>

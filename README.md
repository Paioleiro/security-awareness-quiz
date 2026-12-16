# 🛡️ Security Awareness Quiz

A multilingual quiz that trains people to spot **phishing, weak passwords, and social engineering** — ten questions, instant feedback, and a short explanation after every answer.

**Languages:** English 🇬🇧 · Português 🇧🇷 · Français 🇫🇷 · Español 🇪🇸

## Why I built this

I work in operational security and training, and I am studying cybersecurity and software engineering. This project bridges the two: the same security-awareness basics I teach in person, turned into a small web app anyone can try in two minutes.

All content is generic, publicly known security guidance. This is a personal learning project and is **not affiliated with or endorsed by the United Nations**. It contains no internal procedures, scenarios, or data from any organization.

## Features

- 10 questions covering phishing emails, suspicious links, passwords, multi-factor authentication, unknown USB devices, verification-code scams, public Wi-Fi, impersonation scams, and software updates
- Instant feedback with an explanation of *why* each answer is right or wrong
- Progress bar and final score with a result message
- Language switcher (English / Português / Français / Español), structured so new languages are easy to add
- Mobile-friendly, no frameworks, no build step

## Run it locally

Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/Paioleiro/security-awareness-quiz.git
cd security-awareness-quiz
open index.html   # or just double-click the file
```

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Page structure: start, quiz, and result screens |
| `style.css` | Styling and responsive layout |
| `app.js` | Quiz logic: language selection, scoring, feedback |
| `questions.js` | Question bank, one block per language |

## Roadmap

- [x] Add French and Spanish question banks
- [ ] Question categories (phishing, passwords, physical security)
- [ ] Trainer mode with discussion notes for each question
- [ ] Screenshot and live demo link

## License

MIT — see [LICENSE](LICENSE).

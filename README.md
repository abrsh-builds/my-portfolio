# 👋 Hey, I'm Abreham Abyu

**Frontend Developer | Software Engineering Student**

I'm a curious, continuous learner who enjoys designing and building things people can use. I love exploring web technologies, solving real-world problems, and turning ideas into practical digital experiences.

## 🚀 What I Do

- 💻 Build responsive, user-friendly web interfaces.
- 🧩 Turn ideas into practical projects.
- 🌱 Keep learning, experimenting, and improving.

## 🛠️ Tech Stack

**Frontend:** HTML · CSS · JavaScript · React · Bootstrap  
**Programming:** Java · C++  
**Tools:** Git · GitHub · Vite · VS Code · Vercel

## 💻 Featured Projects

| Project | Description | Links |
|---|---|---|
| 🎮 **Simon Game** | A memory game built around repeating color sequences. | [Live Demo](https://simon-game-taupe-phi.vercel.app/) · [Source Code](https://github.com/abrsh-builds/simon-game-) |
| 🧮 **Calculator** | A calculator for everyday mathematical operations. | [Live Demo](https://calculator-app-sigma-three-28.vercel.app/) · [Source Code](https://github.com/abrsh-builds/calculator-app) |
| 📝 **Quiz App** | An interactive quiz that checks answers and tracks scores. | [Live Demo](https://quiz-app-phi-pink-47.vercel.app/) · [Source Code](https://github.com/abrsh-builds/quiz-app) |
| ✅ **To-Do List** | A simple task manager for organizing daily tasks. | [Live Demo](https://to-do-list-lilac-three-17k8uu83xo.vercel.app/) · [Source Code](https://github.com/abrsh-builds/to-do-list-) |

## 🤝 Connect With Me

- 🐙 [GitHub](https://github.com/abrsh-builds)
- 💼 [LinkedIn](https://www.linkedin.com/in/abreham-abyu-081906394/)
- ✈️ [Telegram](https://t.me/begenaye)
- 𝕏 [X](https://x.com/begenaye7)
- 📧 [Email](mailto:abrehamabyu731@gmail.com)

---

✨ **Always learning. Always building.**

## Run locally with XAMPP

1. Extract the project into `C:\xampp\htdocs\portfolio`. Keep `index.html`, `process_message.php`, `conn.php`, and the `assets` folder together.
2. Start **Apache** and **MySQL** in the XAMPP Control Panel.
3. Open [phpMyAdmin](http://localhost/phpmyadmin). From the home page, select **Import**, choose `database/schema.sql`, and run the import.
4. Open [the portfolio](http://localhost/portfolio/index.html) and submit the contact form.
5. In phpMyAdmin, open **portfolio → messages → Browse** to see the saved message.

`conn.php` uses the local XAMPP defaults for MySQL: host `localhost`, user `root`, and an empty password. If your local MySQL account uses a different username or password, update those values in your local `conn.php`.

The form saves messages to MySQL. It does not send email.

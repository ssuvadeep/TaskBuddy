# 📝 TaskBuddy

A clean, fast task management app built with React — add, edit, filter, and search your tasks, with dark mode and automatic saving.

🔗 **Live Demo:** [task-buddy-kappa.vercel.app](https://task-buddy-kappa.vercel.app)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- ✅ **Add, edit, and delete tasks** with priority (High/Medium/Low) and category tags
- 📅 **Due dates** with automatic overdue highlighting
- 🔍 **Live search** to quickly find any task
- 🗂️ **Filter tasks** by All / Active / Completed
- 📊 **Progress tracker** showing completion percentage
- 🌙 **Dark mode** toggle, remembered across visits
- 💾 **Persistent storage** — your tasks are saved locally and survive page refreshes
- 📱 Responsive, clean UI

## 🛠️ Tech Stack

- **React 19** — component-based UI
- **Vite** — fast dev server and build tool
- **CSS3** — custom styling, no framework
- **localStorage API** — client-side persistence

## 🚀 Getting Started

Clone the repo and run it locally:

\`\`\`bash
git clone https://github.com/ssuvadeep/TaskBuddy.git
cd TaskBuddy
npm install
npm run dev
\`\`\`

Then open `http://localhost:5173` in your browser.

### Build for production

\`\`\`bash
npm run build
\`\`\`

## 📂 Project Structure

\`\`\`
TaskBuddy/
├── src/
│   ├── Components/
│   │   ├── Taskform.jsx       # Add new tasks
│   │   ├── TaskList.jsx       # Display, edit, complete, delete tasks
│   │   └── Progresstracker.jsx # Completion progress bar
│   ├── App.jsx                 # Main app logic & state
│   ├── Style.css                # Global styles + dark mode
│   └── main.jsx                 # Entry point
├── public/
└── package.json
\`\`\`

## 📌 Roadmap

- [ ] Drag-and-drop task reordering
- [ ] Task categories with color tags
- [ ] Export tasks to CSV/JSON

## 📄 License

This project is open source under the [MIT License](LICENSE).

---

Made with ❤️ by [ssuvadeep](https://github.com/ssuvadeep)

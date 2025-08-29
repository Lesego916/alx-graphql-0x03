# ReactGuard: Mastering Error Handling

## 📖 Overview
This project implements an **Error Boundary** in a Next.js application using **TypeScript**.  
It gracefully handles JavaScript runtime errors during rendering, prevents full app crashes, and provides a fallback UI with recovery options.  
Additionally, it integrates with **Sentry** for production error monitoring.

---

## 🎯 Learning Objectives
- Understand how **React Error Boundaries** work  
- Implement a **class component** in TypeScript  
- Handle runtime errors gracefully in **Next.js**  
- Integrate **Sentry** for error monitoring and debugging  
- Provide a user-friendly **fallback UI** with error recovery  

---

## 🛠️ Tools & Libraries
- [React](https://react.dev/) – Frontend UI library  
- [TypeScript](https://www.typescriptlang.org/) – Strongly typed JavaScript  
- [Next.js](https://nextjs.org/) – React framework for server rendering  
- [Sentry](https://sentry.io/) – Error monitoring & reporting  
- [Node.js](https://nodejs.org/) & npm – Runtime and package manager  

---

## 📂 Project Structure
```bash
alx-rick-and-morty-app/
├── components/
│   ├── ErrorBoundary.tsx          # ErrorBoundary class component
│   ├── ErrorProneComponent.tsx    # Component that intentionally throws an error
│
├── pages/
│   ├── _app.tsx                   # Custom App wrapped with ErrorBoundary
│   ├── index.tsx                  # Example page using ErrorProneComponent
│
├── public/                        # Static assets (if any)
├── styles/                        # Global and module CSS files
│
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── next.config.js                 # Next.js configuration
├── README.md                      # Project documentation

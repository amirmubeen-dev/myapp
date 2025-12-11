import React from 'react';
import './App.css';
import reactLogo from './images/react-logo.png';
import githubLogo from './images/github-logo.png';
import vercelLogo from './images/vercel-logo.png';
import nodeLogo from './images/node-logo.png';

function App() {
  const slides = [
    {
      title: "Title Slide",
      content: "React Frontend Project & Vercel Deployment\nStep-by-Step for Beginners",
      image: reactLogo
    },
    {
      title: "Install Node.js & npm",
      content: "Install Node.js from nodejs.org. Verify installation using `node -v` and `npm -v`.",
      image: nodeLogo
    },
    {
      title: "Create React Project",
      content: "Run `npx create-react-app my-app` then `cd my-app` and `npm start`. Website opens at localhost:3000.",
      image: null
    },
    {
      title: "Open in Code Editor",
      content: "Use VS Code. Open folder `my-app`. Edit App.js and customize content.",
      image: null
    },
    {
      title: "Initialize Git",
      content: "Run `git init`, `git add .`, `git commit -m 'Initial commit'` inside project folder.",
      image: githubLogo
    },
    {
      title: "Create GitHub Repository",
      content: "Go to github.com → New Repository → Name: my-app → Create repository.",
      image: githubLogo
    },
    {
      title: "Push Project to GitHub",
      content: "Link repo using `git remote add origin <url>` → `git branch -M main` → `git push -u origin main`.",
      image: githubLogo
    },
    {
      title: "Deploy on Vercel",
      content: "Go to vercel.com → New Project → Import Git Repository → Deploy.",
      image: vercelLogo
    },
    {
      title: "Add Environment Variables (Optional)",
      content: "Settings → Environment Variables → Add variables → Save",
      image: vercelLogo
    },
    {
      title: "Live Website",
      content: "After deployment, Vercel gives a live URL. Open URL to see your React app live!",
      image: vercelLogo
    }
  ];

  return (
    <div className="App">
      <header className="App-header">
        <h1>React MERN Deployment Slides</h1>
        <div className="slides-container">
          {slides.map((slide, index) => (
            <div key={index} className="slide">
              {slide.image && <img src={slide.image} alt="logo" className="slide-logo" />}
              <h2>{index + 1}. {slide.title}</h2>
              <p>{slide.content}</p>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;

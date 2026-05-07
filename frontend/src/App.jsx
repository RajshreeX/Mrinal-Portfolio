import { useState } from 'react'
import LoadingPage from "./pages/LoadingPage";
import HeroPage from "./pages/HeroPage";
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <div className="relative">
      <LoadingPage />
      <HeroPage />
      <AboutPage/>
    </div>
  );
}

export default App;
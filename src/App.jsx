import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Home,Picture,Card,Cake,Present } from "./components"
import MusicPlayer from "./components/MusicPlayer";
import './index.css'

function App() {

  return (
    <Router basename="/birthday-website-for-karan">
      <MusicPlayer />
      <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/pictures" element={<Picture/>}/>
          <Route path="/card" element={<Card/>}/>
          <Route path="/cake" element={<Cake/>}/>
          <Route path="/present" element={<Present/>}/>
      </Routes>

    </Router>
  )
}

export default App

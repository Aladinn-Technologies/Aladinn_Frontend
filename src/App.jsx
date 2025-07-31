import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/LayOut";
import Homepage from "./pages/Homepage";
import About from "./pages/Aboutpage"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage/>} />
        <Route element={<Layout/>}>
          <Route path="/aboutpage" element={<About/>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
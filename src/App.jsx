
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './components/home';
import Profile from './components/profile';
import Addcompaign from './components/addcampaign';
import Campaignlist from './components/campaignlist';
function App() {


  return (

  <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Profile />} />
        <Route path="/add-campaign" element={<Addcompaign />} />
        <Route path="/campaign-list" element={<Campaignlist />} />
      </Routes>
    </BrowserRouter>

  )
}

export default App

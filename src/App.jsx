import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Assessment from './pages/Assessment'
import PlanResult from './pages/PlanResult'
import RoutePage from './pages/RoutePage'
import HerbalDietPage from './pages/HerbalDietPage'
import Resources from './pages/Resources'
import DetailPage from './pages/detail/DetailPage'
import { AssessmentProvider } from './context/AssessmentContext'

function App() {
  return (
    <AssessmentProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/plan" element={<PlanResult />} />
            <Route path="/route" element={<RoutePage />} />
            <Route path="/herbal" element={<HerbalDietPage />} />
            <Route path="/resources" element={<Resources />} />
          </Route>
          <Route path="/detail/:id" element={<DetailPage />} />
        </Routes>
      </BrowserRouter>
    </AssessmentProvider>
  )
}

export default App


import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ArticleList from './pages/ArticleList'
import ArticleDetails from './pages/ArticleDetails'

function App() {
 

  return (
   <div className='app'>
      <header className='header'>
        <Navbar/>
      </header>

      <Routes>
        <Route path='/' element={<Home/>}/>

        <Route path='/articleList' element={<ArticleList/>}/>

        <Route path='/articleList/:articleId' element={<ArticleDetails/>}/>
      </Routes>

   </div>
  )
}

export default App



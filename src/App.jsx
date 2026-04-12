import { Route, Routes } from 'react-router';
import Header from './components/Header/Header.jsx';
import Main from './components/Main/Main.jsx';
import SearchResult from './components/SearchResult/SearchResult.jsx';
import ModalPosts from './components/ModalPosts/ModalPosts.jsx'; 

import './App.css'

function App() {
  return (
    <div className='generalContainer'>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/search_result" element={<SearchResult />} />
        <Route path="/post/:id" element={<ModalPosts />} />
      </Routes>
    </div>
  )
}

export default App
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookList from './components/booklist';
import BookDetail from './components/bookdetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>Digital Book Catalog</h1>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<BookList />} />
            
            <Route path="/books/:id" element={<BookDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { Link } from 'react-router-dom';
import { books } from './bookdata.js';

const BookList = () => {
  return (
    <div className="section">
      <h2 className="section-title">Available Books</h2>
      <div className="book-grid">
        {books.map((book) => (
          <div key={book.id} className="book-item">
            <h3>{book.title}</h3>
            <p className="author-name">By {book.author}</p>
            <Link to={`/books/${book.id}`} className="read-more-btn">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
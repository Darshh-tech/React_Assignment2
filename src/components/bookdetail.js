import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { books } from './bookdata.js';

const BookDetail = () => {
  const { id } = useParams();

  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="section">
        <h2>Book Not Found</h2>
        <Link to="/" className="back-link">Return to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="section">
      <Link to="/" className="back-link">← Back to Catalog</Link>
      <div className="detail-container">
        <div className="detail-image">
          <img src={book.imageUrl} alt={book.title} />
        </div>
        <div className="detail-info">
          <h2>{book.title}</h2>
          <h4>Author: {book.author}</h4>
          <p className="description">{book.description}</p>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
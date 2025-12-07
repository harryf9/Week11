import React from "react";
import { Link } from "react-router-dom";

// This renders each row of the table
function Showbooks({ Books }) {
  if (!Books || Books.length === 0) {
    return (
      <tr>
        <td colSpan="7">No books found</td>
      </tr>
    );
  }

  return Books.map((book) => (
    <tr key={book._id}>
      <td>{book.booktitle}</td>
      <td>{book.author}</td>
      <td>{book.Topic}</td>
      <td>{book.formate}</td>
      <td>{book.PubYear}</td>
      <td>
        <Link to={"/edit/" + book._id}>Edit</Link>
      </td>
      <td>
        <Link to={"/Delete/" + book._id}>Delete</Link>
      </td>
    </tr>
  ));
}

// Main component that shows the table
export default function DisplayData(props) {
  const Books = props.Books;

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Book Title</th>
          <th>Author</th>
          <th>Topic</th>
          <th>Format</th>
          <th>Year</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        <Showbooks Books={Books} />
      </tbody>
    </table>
  );
}

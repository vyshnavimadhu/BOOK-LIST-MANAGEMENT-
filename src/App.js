import React, { useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ name: "", author: "", date: "" });
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const addBook = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Book name cannot be empty!");
    const newBook = {
      id: books.length + 1,
      ...form,
    };
    setBooks([...books, newBook]);
    setForm({ name: "", author: "", date: "" });
  };

  
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  
  const startEdit = (id, currentName) => {
    setEditId(id);
    setEditName(currentName);
  };

  
  const saveEdit = (id) => {
    if (!editName.trim()) return alert("Book name cannot be empty!");
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, name: editName } : book
      )
    );
    setEditId(null);
    setEditName("");
  };

  
  const filteredBooks = books.filter(
    (book) =>
      book.name.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ margin: "20px" }}>
      <h2>📚 Book List Management App</h2>

      
      <form onSubmit={addBook}>
        <input
          type="text"
          name="name"
          placeholder="Book Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={form.author}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
        <button type="submit">Book ADD</button>
      </form>

      
      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Search by name or author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Book Name</th>
            <th>Author</th>
            <th>Publish Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredBooks.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No books found
              </td>
            </tr>
          ) : (
            filteredBooks.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>
                  {editId === book.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    book.name
                  )}
                </td>
                <td>{book.author}</td>
                <td>{book.date}</td>
                <td>
                  {editId === book.id ? (
                    <>
                      <button onClick={() => saveEdit(book.id)}>Save</button>
                      <button onClick={() => setEditId(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(book.id, book.name)}>
                        Edit
                      </button>
                      <button onClick={() => deleteBook(book.id)}>
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;

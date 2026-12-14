import './App.css';
import { useState } from 'react';
import { Formik } from 'formik';

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', number: '' });
  const [indexSelected, setIndexSelected] = useState(-1);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleValidate = (values) => {
    const errors = {};

    if (!values.title || !String(values.title).trim()) {
      errors.title = 'Required!';
    }

    if (values.number === '' || values.number === undefined || values.number === null) {
      errors.number = 'Required!';
    } else if (isNaN(Number(values.number))) {
      errors.number = 'Only numbers allowed!';
    }

    return errors;
  };

  const handleSelect = (book, index) => {
    setForm({
      title: book.title,
      number: book.number,
    });
    setIndexSelected(index);
  };

  const handleDelete = (index) => {
    const newBooks = JSON.parse(JSON.stringify(books));
    newBooks.splice(index, 1);
    setBooks(newBooks);

    if (indexSelected === index) {
      setIndexSelected(-1);
      setForm({ title: '', number: '' });
    }
  };

  const handleSubmit = (values) => {
    const newBooks = JSON.parse(JSON.stringify(books));
    const bookData = {
      title: String(values.title).trim(),
      number: Number(values.number),
    };

    if (indexSelected > -1) {
      newBooks.splice(indexSelected, 1, bookData);
    } else {
      newBooks.push(bookData);
    }

    setBooks(newBooks);
    setForm({ title: '', number: '' });
    setIndexSelected(-1);
  };

  return (
    <div className="container">
      <h1>Book Management</h1>

      <Formik
        initialValues={form}
        enableReinitialize
        validate={handleValidate}
        onSubmit={(values, { resetForm }) => {
          handleSubmit(values);
          resetForm();
        }}
      >
        {({ values, errors, touched, handleBlur, handleSubmit, handleChange: formikHandleChange }) => (
          <form onSubmit={handleSubmit}>
            <div
              className={`custom-input ${touched.title && errors.title ? 'custom-input-error' : ''}`}
            >
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                type="text"
                value={values.title ?? ''}
                onChange={(e) => {
                  formikHandleChange(e);
                  handleChange(e);
                }}
                onBlur={handleBlur}
              />
            </div>
            {touched.title && errors.title && (
              <p className="error">{errors.title}</p>
            )}

            <div
              className={`custom-input ${touched.number && errors.number ? 'custom-input-error' : ''}`}
            >
              <label htmlFor="number">Number</label>
              <input
                id="number"
                name="number"
                type="number"
                value={values.number ?? ''}
                onChange={(e) => {
                  formikHandleChange(e);
                  handleChange(e);
                }}
                onBlur={handleBlur}
              />
            </div>
            {touched.number && errors.number && (
              <p className="error">{errors.number}</p>
            )}

            <button type="submit">
              {indexSelected > -1 ? 'Update' : 'Submit'}
            </button>
          </form>
        )}
      </Formik>

      <h2 style={{ marginTop: '24px' }}>Book List</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan={3}>No books yet</td>
            </tr>
          ) : (
            books.map((book, index) => (
              <tr key={index}>
                <td>{book.title}</td>
                <td>{book.number}</td>
                <td>
                  <div className="flex">
                    <button
                      type="button"
                      className="width-auto"
                      onClick={() => handleSelect(book, index)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="width-auto"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
                  </div>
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
const BooksHandler = require("../handler/books");

/**
 * Routes untuk Books API
 */
const booksRoutes = [
  {
    method: "POST",
    path: "/books",
    handler: BooksHandler.addBookHandler,
  },
  {
    method: "GET",
    path: "/books",
    handler: BooksHandler.getBooksHandler,
  },
  {
    method: "GET",
    path: "/books/{bookId}",
    handler: BooksHandler.getBookDetailHandler,
  },
  {
    method: "PUT",
    path: "/books/{bookId}",
    handler: BooksHandler.updateBookHandler,
  },
  {
    method: "DELETE",
    path: "/books/{bookId}",
    handler: BooksHandler.deleteBookHandler,
  },
];

module.exports = booksRoutes;

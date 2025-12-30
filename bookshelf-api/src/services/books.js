const BooksModel = require("../models/books");
const { isValidName, isValidReadPage } = require("../utils/helpers");

/**
 * Service untuk menambah buku baru
 * @param {object} bookData - Data buku
 * @returns {object} Result dengan status dan data atau error message
 */
const addBookService = (bookData) => {
  // Validasi name
  if (!isValidName(bookData.name)) {
    return {
      status: "fail",
      statusCode: 400,
      message: "Gagal menambahkan buku. Mohon isi nama buku",
    };
  }

  // Validasi readPage tidak lebih besar dari pageCount
  if (
    bookData.pageCount &&
    bookData.readPage &&
    !isValidReadPage(bookData.readPage, bookData.pageCount)
  ) {
    return {
      status: "fail",
      statusCode: 400,
      message:
        "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
    };
  }

  const book = BooksModel.addBook(bookData);

  return {
    status: "success",
    statusCode: 201,
    data: {
      bookId: book.id,
    },
  };
};

/**
 * Service untuk mendapatkan semua buku dengan filter
 * @param {object} filters - Filter criteria
 * @returns {object} Result dengan list buku
 */
const getBooksService = (filters = {}) => {
  let books = BooksModel.getAllBooks();

  // Apply filters jika ada
  if (Object.keys(filters).length > 0) {
    books = BooksModel.filterBooks(filters);
  }

  // Map ke format response (hanya id, name, publisher)
  const bookList = books.map((book) => ({
    id: book.id,
    name: book.name,
    publisher: book.publisher,
  }));

  return {
    status: "success",
    statusCode: 200,
    data: {
      books: bookList,
    },
  };
};

/**
 * Service untuk mendapatkan detail buku
 * @param {string} bookId - ID buku
 * @returns {object} Result dengan detail buku atau error
 */
const getBookDetailService = (bookId) => {
  const book = BooksModel.getBookById(bookId);

  if (!book) {
    return {
      status: "fail",
      statusCode: 404,
      message: "Buku tidak ditemukan",
    };
  }

  return {
    status: "success",
    statusCode: 200,
    data: {
      book,
    },
  };
};

/**
 * Service untuk update buku
 * @param {string} bookId - ID buku
 * @param {object} bookData - Data buku yang diupdate
 * @returns {object} Result dengan status update atau error
 */
const updateBookService = (bookId, bookData) => {
  // Validasi name
  if (!isValidName(bookData.name)) {
    return {
      status: "fail",
      statusCode: 400,
      message: "Gagal memperbarui buku. Mohon isi nama buku",
    };
  }

  // Validasi readPage tidak lebih besar dari pageCount
  if (
    bookData.pageCount &&
    bookData.readPage &&
    !isValidReadPage(bookData.readPage, bookData.pageCount)
  ) {
    return {
      status: "fail",
      statusCode: 400,
      message:
        "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
    };
  }

  // Update buku
  const updatedBook = BooksModel.updateBook(bookId, bookData);

  if (!updatedBook) {
    return {
      status: "fail",
      statusCode: 404,
      message: "Gagal memperbarui buku. Id tidak ditemukan",
    };
  }

  return {
    status: "success",
    statusCode: 200,
    message: "Buku berhasil diperbarui",
  };
};

/**
 * Service untuk delete buku
 * @param {string} bookId - ID buku
 * @returns {object} Result dengan status delete atau error
 */
const deleteBookService = (bookId) => {
  const isDeleted = BooksModel.deleteBook(bookId);

  if (!isDeleted) {
    return {
      status: "fail",
      statusCode: 404,
      message: "Buku gagal dihapus. Id tidak ditemukan",
    };
  }

  return {
    status: "success",
    statusCode: 200,
    message: "Buku berhasil dihapus",
  };
};

module.exports = {
  addBookService,
  getBooksService,
  getBookDetailService,
  updateBookService,
  deleteBookService,
};

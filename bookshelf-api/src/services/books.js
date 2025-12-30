const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  filterBooks,
  transformBooksResponse,
} = require("../models/books");

/**
 * Service untuk menambah buku baru
 * @param {object} bookData - Data buku
 * @returns {object} Result object dengan status, message, dan data
 */
const addBookService = (bookData) => {
  // Validasi: name harus ada
  if (!bookData.name) {
    return {
      status: "fail",
      message: "Gagal menambahkan buku. Mohon isi nama buku",
      statusCode: 400,
    };
  }

  // Validasi: readPage tidak boleh lebih besar dari pageCount
  if (bookData.readPage > bookData.pageCount) {
    return {
      status: "fail",
      message:
        "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
      statusCode: 400,
    };
  }

  const book = addBook(bookData);
  return {
    status: "success",
    data: {
      bookId: book.id,
    },
    statusCode: 201,
  };
};

/**
 * Service untuk mengambil semua buku dengan filter optional
 * @param {object} filters - Filter criteria (name, reading, finished)
 * @returns {object} Result object dengan status, data
 */
const getBooksService = (filters) => {
  let books = getAllBooks();

  // Apply filters jika ada
  if (Object.keys(filters).length > 0) {
    books = filterBooks(filters);
  }

  // Transform response: hanya id, name, publisher
  const transformedBooks = transformBooksResponse(books);

  return {
    status: "success",
    data: {
      books: transformedBooks,
    },
    statusCode: 200,
  };
};

/**
 * Service untuk mengambil detail buku berdasarkan ID
 * @param {string} bookId - ID buku
 * @returns {object} Result object dengan status, message, dan data
 */
const getBookDetailService = (bookId) => {
  const book = getBookById(bookId);

  if (!book) {
    return {
      status: "fail",
      message: "Buku tidak ditemukan",
      statusCode: 404,
    };
  }

  return {
    status: "success",
    data: {
      book,
    },
    statusCode: 200,
  };
};

/**
 * Service untuk mengupdate buku berdasarkan ID
 * @param {string} bookId - ID buku
 * @param {object} bookData - Data buku yang diupdate
 * @returns {object} Result object dengan status, message
 */
const updateBookService = (bookId, bookData) => {
  // Validasi: name harus ada
  if (!bookData.name) {
    return {
      status: "fail",
      message: "Gagal memperbarui buku. Mohon isi nama buku",
      statusCode: 400,
    };
  }

  // Validasi: readPage tidak boleh lebih besar dari pageCount
  if (bookData.readPage > bookData.pageCount) {
    return {
      status: "fail",
      message:
        "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
      statusCode: 400,
    };
  }

  // Check apakah buku ada
  const book = updateBook(bookId, bookData);

  if (!book) {
    return {
      status: "fail",
      message: "Gagal memperbarui buku. Id tidak ditemukan",
      statusCode: 404,
    };
  }

  return {
    status: "success",
    message: "Buku berhasil diperbarui",
    statusCode: 200,
  };
};

/**
 * Service untuk menghapus buku berdasarkan ID
 * @param {string} bookId - ID buku
 * @returns {object} Result object dengan status, message
 */
const deleteBookService = (bookId) => {
  const isDeleted = deleteBook(bookId);

  if (!isDeleted) {
    return {
      status: "fail",
      message: "Buku gagal dihapus. Id tidak ditemukan",
      statusCode: 404,
    };
  }

  return {
    status: "success",
    message: "Buku berhasil dihapus",
    statusCode: 200,
  };
};

module.exports = {
  addBookService,
  getBooksService,
  getBookDetailService,
  updateBookService,
  deleteBookService,
};

const { generateId } = require("../utils/helpers");

/**
 * In-memory database untuk menyimpan buku
 */
let books = [];

/**
 * Tambah buku baru
 * @param {object} bookData - Data buku
 * @returns {object} Buku yang baru ditambahkan
 */
const addBook = (bookData) => {
  const id = generateId();
  const now = new Date().toISOString();

  const book = {
    id,
    name: bookData.name,
    year: bookData.year,
    author: bookData.author,
    summary: bookData.summary,
    publisher: bookData.publisher,
    pageCount: bookData.pageCount,
    readPage: bookData.readPage,
    finished: bookData.pageCount === bookData.readPage,
    reading: bookData.reading,
    insertedAt: now,
    updatedAt: now,
  };

  books.push(book);
  return book;
};

/**
 * Ambil semua buku
 * @returns {array} Daftar semua buku
 */
const getAllBooks = () => books;

/**
 * Ambil buku berdasarkan ID
 * @param {string} id - ID buku
 * @returns {object|null} Buku yang ditemukan atau null
 */
const getBookById = (id) => {
  return books.find((book) => book.id === id) || null;
};

/**
 * Update buku berdasarkan ID
 * @param {string} id - ID buku
 * @param {object} bookData - Data buku yang diupdate
 * @returns {object|null} Buku yang diupdate atau null jika tidak ditemukan
 */
const updateBook = (id, bookData) => {
  const bookIndex = books.findIndex((book) => book.id === id);

  if (bookIndex === -1) {
    return null;
  }

  const now = new Date().toISOString();

  books[bookIndex] = {
    ...books[bookIndex],
    name: bookData.name,
    year: bookData.year,
    author: bookData.author,
    summary: bookData.summary,
    publisher: bookData.publisher,
    pageCount: bookData.pageCount,
    readPage: bookData.readPage,
    finished: bookData.pageCount === bookData.readPage,
    reading: bookData.reading,
    updatedAt: now,
  };

  return books[bookIndex];
};

/**
 * Hapus buku berdasarkan ID
 * @param {string} id - ID buku
 * @returns {boolean} True jika berhasil dihapus, false jika tidak ditemukan
 */
const deleteBook = (id) => {
  const bookIndex = books.findIndex((book) => book.id === id);

  if (bookIndex === -1) {
    return false;
  }

  books.splice(bookIndex, 1);
  return true;
};

/**
 * Filter buku berdasarkan kriteria
 * @param {object} filters - Filter criteria
 * @param {string} filters.name - Nama buku (partial match, case-insensitive)
 * @param {number} filters.reading - 0 atau 1 untuk filter reading status
 * @param {number} filters.finished - 0 atau 1 untuk filter finished status
 * @returns {array} Buku yang sesuai filter
 */
const filterBooks = (filters) => {
  let result = [...books];

  // Filter berdasarkan name (case-insensitive)
  if (filters.name) {
    const nameFilter = filters.name.toLowerCase();
    result = result.filter((book) =>
      book.name.toLowerCase().includes(nameFilter)
    );
  }

  // Filter berdasarkan reading status
  if (filters.reading !== undefined && filters.reading !== null) {
    const readingStatus = filters.reading === 1;
    result = result.filter((book) => book.reading === readingStatus);
  }

  // Filter berdasarkan finished status
  if (filters.finished !== undefined && filters.finished !== null) {
    const finishedStatus = filters.finished === 1;
    result = result.filter((book) => book.finished === finishedStatus);
  }

  return result;
};

/**
 * Transform books untuk response - hanya id, name, publisher
 * @param {array} booksList - Daftar buku
 * @returns {array} Buku dengan hanya id, name, publisher
 */
const transformBooksResponse = (booksList) => {
  return booksList.map((book) => ({
    id: book.id,
    name: book.name,
    publisher: book.publisher,
  }));
};

/**
 * Reset semua buku (untuk testing)
 */
const resetBooks = () => {
  books = [];
};

module.exports = {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  filterBooks,
  transformBooksResponse,
  resetBooks,
};

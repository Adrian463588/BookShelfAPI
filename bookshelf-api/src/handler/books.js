const BooksService = require('../services/books');

/**
 * Handler untuk POST /books
 * @param {object} request - Hapi request object
 * @param {object} h - Hapi response toolkit
 * @returns {object} Response
 */
const addBookHandler = (request, h) => {
  const { payload } = request;
  const result = BooksService.addBookService(payload);

  if (result.status === 'fail') {
    return h
      .response({
        status: result.status,
        message: result.message,
      })
      .code(result.statusCode);
  }

  return h
    .response({
      status: result.status,
      message: 'Buku berhasil ditambahkan',
      data: result.data,
    })
    .code(result.statusCode);
};

/**
 * Handler untuk GET /books
 * @param {object} request - Hapi request object
 * @param {object} h - Hapi response toolkit
 * @returns {object} Response
 */
const getBooksHandler = (request, h) => {
  const { query } = request;

  // Parse query parameters
  const filters = {};

  if (query.name) {
    filters.name = query.name;
  }

  if (query.reading !== undefined) {
    const reading = parseInt(query.reading, 10);
    if (reading === 0 || reading === 1) {
      filters.reading = reading;
    }
  }

  if (query.finished !== undefined) {
    const finished = parseInt(query.finished, 10);
    if (finished === 0 || finished === 1) {
      filters.finished = finished;
    }
  }

  const result = BooksService.getBooksService(filters);
  return h.response(result).code(result.statusCode);
};

/**
 * Handler untuk GET /books/{bookId}
 * @param {object} request - Hapi request object
 * @param {object} h - Hapi response toolkit
 * @returns {object} Response
 */
const getBookDetailHandler = (request, h) => {
  const { params } = request;
  const { bookId } = params;
  const result = BooksService.getBookDetailService(bookId);

  if (result.status === 'fail') {
    return h
      .response({
        status: result.status,
        message: result.message,
      })
      .code(result.statusCode);
  }

  return h.response(result).code(result.statusCode);
};

/**
 * Handler untuk PUT /books/{bookId}
 * @param {object} request - Hapi request object
 * @param {object} h - Hapi response toolkit
 * @returns {object} Response
 */
const updateBookHandler = (request, h) => {
  const { params, payload } = request;
  const { bookId } = params;
  const result = BooksService.updateBookService(bookId, payload);

  if (result.status === 'fail') {
    return h
      .response({
        status: result.status,
        message: result.message,
      })
      .code(result.statusCode);
  }

  return h
    .response({
      status: result.status,
      message: 'Buku berhasil diperbarui',
    })
    .code(result.statusCode);
};

/**
 * Handler untuk DELETE /books/{bookId}
 * @param {object} request - Hapi request object
 * @param {object} h - Hapi response toolkit
 * @returns {object} Response
 */
const deleteBookHandler = (request, h) => {
  const { params } = request;
  const { bookId } = params;
  const result = BooksService.deleteBookService(bookId);

  if (result.status === 'fail') {
    return h
      .response({
        status: result.status,
        message: result.message,
      })
      .code(result.statusCode);
  }

  return h
    .response({
      status: result.status,
      message: 'Buku berhasil dihapus',
    })
    .code(result.statusCode);
};

module.exports = {
  addBookHandler,
  getBooksHandler,
  getBookDetailHandler,
  updateBookHandler,
  deleteBookHandler,
};
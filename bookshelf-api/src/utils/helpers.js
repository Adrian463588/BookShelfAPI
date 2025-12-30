const { nanoid } = require("nanoid");

/**
 * Generate unique ID untuk buku
 * @returns {string} Unique ID
 */
const generateId = () => nanoid(16);

/**
 * Format respons sukses
 * @param {string} message - Pesan kesuksesan
 * @param {any} data - Data yang akan dikembalikan
 * @returns {object} Formatted success response
 */
const responseSuccess = (message, data = null) => ({
  status: "success",
  message,
  ...(data && { data }),
});

/**
 * Format respons gagal
 * @param {string} message - Pesan error
 * @returns {object} Formatted error response
 */
const responseFail = (message) => ({
  status: "fail",
  message,
});

/**
 * Validasi properti name
 * @param {string} name - Nama buku
 * @returns {boolean} Valid atau tidak
 */
const isValidName = (name) => {
  return name && typeof name === "string" && name.trim() !== "";
};

/**
 * Validasi readPage tidak melebihi pageCount
 * @param {number} readPage - Halaman yang dibaca
 * @param {number} pageCount - Total halaman
 * @returns {boolean} Valid atau tidak
 */
const isValidReadPage = (readPage, pageCount) => {
  return readPage <= pageCount;
};

module.exports = {
  generateId,
  responseSuccess,
  responseFail,
  isValidName,
  isValidReadPage,
};

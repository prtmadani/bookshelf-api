const { nanoid } = require('nanoid');
const books = require('./books');

const addBookHandler = (req, res) => {
    const {
        name, year, author, summary, publisher,
        pageCount, readPage, reading,
    } = req.body;

    if (!name) {
        return res.status(400).json({
            status: 'fail',
            message: 'Gagal menambahkan buku. Mohon isi nama buku',
        });
    }

    if (readPage > pageCount) {
        return res.status(400).json({
            status: 'fail',
            message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount',
        });
    }

    const id = nanoid(16);
    const finished = pageCount === readPage;
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;

    const newBook = {
        id, name, year, author, summary, publisher,
        pageCount, readPage, reading,
        finished, insertedAt, updatedAt,
    };

    books.push(newBook);

    return res.status(201).json({
        status: 'success',
        message: 'Buku berhasil ditambahkan',
        data: { bookId: id },
    });
};

const getAllBooksHandler = (req, res) => {
    const { name, reading, finished } = req.query;

    let filteredBooks = books;

    if (name) {
        filteredBooks = filteredBooks.filter((book) =>
            book.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    if (reading !== undefined) {
        filteredBooks = filteredBooks.filter(
            (book) => book.reading === (reading === '1')
        );
    }

    if (finished !== undefined) {
        filteredBooks = filteredBooks.filter(
            (book) => book.finished === (finished === '1')
        );
    }

    const result = filteredBooks.map((book) => ({
        id: book.id,
        name: book.name,
        publisher: book.publisher,
    }));

    res.status(200).json({
        status: 'success',
        data: { books: result },
    });
};

const getBookByIdHandler = (req, res) => {
    const { bookId } = req.params;

    const book = books.find((b) => b.id === bookId);

    if (!book) {
        return res.status(404).json({
            status: 'fail',
            message: 'Buku tidak ditemukan',
        });
    }

    res.status(200).json({
        status: 'success',
        data: { book },
    });
};

const updateBookHandler = (req, res) => {
    const { bookId } = req.params;
    const {
        name, year, author, summary, publisher,
        pageCount, readPage, reading,
    } = req.body;

    if (!name) {
        return res.status(400).json({
            status: 'fail',
            message: 'Gagal memperbarui buku. Mohon isi nama buku',
        });
    }

    if (readPage > pageCount) {
        return res.status(400).json({
            status: 'fail',
            message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
        });
    }

    const index = books.findIndex((b) => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'Gagal memperbarui buku. Id tidak ditemukan',
        });
    }

    const updatedAt = new Date().toISOString();
    const finished = pageCount === readPage;

    books[index] = {
        ...books[index],
        name, year, author, summary, publisher,
        pageCount, readPage, reading,
        finished,
        updatedAt,
    };

    res.status(200).json({
        status: 'success',
        message: 'Buku berhasil diperbarui',
    });
};

const deleteBookHandler = (req, res) => {
    const { bookId } = req.params;

    const index = books.findIndex((b) => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'Buku gagal dihapus. Id tidak ditemukan',
        });
    }

    books.splice(index, 1);

    res.status(200).json({
        status: 'success',
        message: 'Buku berhasil dihapus',
    });
};

module.exports = {
    addBookHandler,
    getAllBooksHandler,
    getBookByIdHandler,
    updateBookHandler,
    deleteBookHandler,
};
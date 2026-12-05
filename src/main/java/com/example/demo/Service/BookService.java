package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.BookDAO;
import com.example.demo.Model.BookEntity;

@Service
public class BookService {

    private final BookDAO dao;

    public BookService(BookDAO dao) {
        this.dao = dao;
    }

    public BookEntity addBook(BookEntity book) {
        return dao.save(book);
    }

    public List<BookEntity> getAllBooks() {
        return dao.findAll();
    }

    public BookEntity getBookById(Long id) {
        return dao.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }

    public BookEntity updateBook(Long id, BookEntity book) {
        BookEntity existing = getBookById(id);

        existing.setTitle(book.getTitle());
        existing.setAuthor(book.getAuthor());
        existing.setIsbn(book.getIsbn());
        existing.setCategory(book.getCategory());
        existing.setPrice(book.getPrice());
        existing.setAvailableCopies(book.getAvailableCopies());

        return dao.save(existing);
    }

    public String deleteBook(Long id) {
        getBookById(id);
        dao.delete(id);
        return "Book deleted successfully";
    }
}
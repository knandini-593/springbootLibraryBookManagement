package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.BookEntity;
import com.example.demo.Service.BookService;
@CrossOrigin (origins="*")
@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService service;

    public BookController(BookService service) {
        this.service = service;
    }

    @PostMapping
    public BookEntity addBook(@RequestBody BookEntity book) {
        return service.addBook(book);
    }

    @GetMapping
    public List<BookEntity> getAllBooks() {
        return service.getAllBooks();
    }

    @GetMapping("/apibooks/{id}")
    public BookEntity getBookById(@PathVariable Long id) {
        return service.getBookById(id);
    }

    @PutMapping("/apibooks/{id}")
    public BookEntity updateBook(@PathVariable Long id,
                                 @RequestBody BookEntity book) {
        return service.updateBook(id, book);
    }

    @DeleteMapping("/apibooks/{id}")
    public String deleteBook(@PathVariable Long id) {
        return service.deleteBook(id);
    }
}
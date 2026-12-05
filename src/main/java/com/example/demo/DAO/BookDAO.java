package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.Model.BookEntity;
import com.example.demo.Repository.BookRepository;

@Component
public class BookDAO {

    private final BookRepository repository;

    public BookDAO(BookRepository repository) {
        this.repository = repository;
    }

    public BookEntity save(BookEntity book) {
        return repository.save(book);
    }

    public List<BookEntity> findAll() {
        return repository.findAll();
    }

    public Optional<BookEntity> findById(Long id) {
        return repository.findById(id);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
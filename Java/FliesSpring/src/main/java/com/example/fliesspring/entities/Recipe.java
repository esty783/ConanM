package com.example.fliesspring.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

import java.util.List;

@Entity
public class Recipe {
    @Id
    private Long id;
    private String name;
    @OneToMany
    private List<Product> products;
    private String instructions;
    private String image;
    private String author;
    private int rating;
    private String preparationTime;
}

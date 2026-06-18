package com.example.fliesspring.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Product {
    @Id
    private String id;
    private String name;
    private double amount;
    private Benchmark benchmark;
}

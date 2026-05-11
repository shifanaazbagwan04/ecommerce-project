package com.ecommerceproject.controller;

import com.ecommerceproject.model.Product;
import com.ecommerceproject.repository.ProductRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    // ADD PRODUCT

    @PostMapping
    public Product addProduct(@RequestBody Product product) {

        return productRepository.save(product);

    }

    // GET ALL PRODUCTS

    @GetMapping
    public List<Product> getProducts() {

        return productRepository.findAll();

    }

}
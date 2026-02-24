package com.app.ecommerce.service;
import org.springframework.stereotype.Service;
import com.app.ecommerce.repository.ProductsRepository;
import com.app.ecommerce.entity.Products;
import java.util.List;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductsService {
    private final ProductsRepository productsRepository;

    public List<Products> getAllProducts() {
        return productsRepository.findAll();
    }

    public Products getProductById(Long id) {
        return productsRepository.findById(id).orElse(null);
    }

    public Products createProduct(Products product) {
        return productsRepository.save(product);
    }

    public Products updateProduct(Long id, Products productDetails) {
        Products product = productsRepository.findById(id).orElse(null);
        if (product != null) {
            product.setName(productDetails.getName());
            product.setDescription(productDetails.getDescription());
            product.setPrice(productDetails.getPrice());
            product.setStockQuantity(productDetails.getStockQuantity());
            return productsRepository.save(product);
        }
        return null;
    }

    public void deleteProduct(Long id) {
        productsRepository.deleteById(id);
    }
}

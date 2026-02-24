package com.app.ecommerce.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.app.ecommerce.entity.Products;

public interface ProductsRepository extends JpaRepository<Products, Long> {

}

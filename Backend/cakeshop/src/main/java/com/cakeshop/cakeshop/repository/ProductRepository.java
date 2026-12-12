
package com.cakeshop.cakeshop.repository;

import com.cakeshop.cakeshop.entity.Product;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Find all available products
    List<Product> findByAvailableTrue();

    // Find available products by category
    List<Product> findByCategoryIgnoreCaseAndAvailableTrue(String category);

    // Search products by name
    List<Product> findByNameContainingIgnoreCaseAndAvailableTrue(String name);
}

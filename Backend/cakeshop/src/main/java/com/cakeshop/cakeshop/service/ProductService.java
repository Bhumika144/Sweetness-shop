
package com.cakeshop.cakeshop.service;

import com.cakeshop.cakeshop.dto.ProductResponse;
import com.cakeshop.cakeshop.entity.Product;
import com.cakeshop.cakeshop.repository.ProductRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Get all available products
    public List<ProductResponse> getAllProducts() {

        return productRepository.findByAvailableTrue()
                .stream()
                .map(this::convertToProductResponse)
                .toList();
    }

    // Get available products by category
    public List<ProductResponse> getProductsByCategory(
            String category) {

        return productRepository
                .findByCategoryIgnoreCaseAndAvailableTrue(category)
                .stream()
                .map(this::convertToProductResponse)
                .toList();
    }

    // Search available products by name
    public List<ProductResponse> searchProducts(String name) {

        return productRepository
                .findByNameContainingIgnoreCaseAndAvailableTrue(name)
                .stream()
                .map(this::convertToProductResponse)
                .toList();
    }

    // Get one product by its ID
    public ProductResponse getProductById(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Product not found"
                        )
                );

        if (!product.isAvailable()) {
            throw new IllegalArgumentException(
                    "This product is currently unavailable"
            );
        }

        return convertToProductResponse(product);
    }

    // Convert Product entity into ProductResponse DTO
    private ProductResponse convertToProductResponse(
            Product product) {

        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getImageUrl(),
                product.getCategory(),
                product.isAvailable(),
                product.getRating(),
                product.getStockQuantity()
        );
    }
}


package com.cakeshop.cakeshop.config;

import com.cakeshop.cakeshop.entity.Product;
import com.cakeshop.cakeshop.repository.ProductRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeProducts(
            ProductRepository productRepository) {

        return args -> {

            if (productRepository.count() > 0) {
                return;
            }

            List<Product> products = List.of(

                    createProduct(
                            "Chocolate Truffle Cake",
                            "Rich chocolate cake layered with smooth chocolate ganache.",
                            "899.00",
                            "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
                            "Chocolate",
                            4.9,
                            20
                    ),

                    createProduct(
                            "Classic Vanilla Cake",
                            "Soft vanilla sponge with a delicate whipped cream frosting.",
                            "699.00",
                            "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3",
                            "Classic",
                            4.8,
                            15
                    ),

                    createProduct(
                            "Red Velvet Cake",
                            "A beautiful red velvet cake with smooth cream cheese frosting.",
                            "999.00",
                            "https://images.unsplash.com/photo-1586788680434-30d324b2d46f",
                            "Premium",
                            4.9,
                            12
                    ),

                    createProduct(
                            "Black Forest Cake",
                            "Chocolate sponge layered with cream and cherry filling.",
                            "799.00",
                            "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
                            "Chocolate",
                            4.7,
                            18
                    ),

                    createProduct(
                            "Strawberry Cake",
                            "Light sponge cake with fresh strawberry flavour and cream.",
                            "849.00",
                            "https://images.unsplash.com/photo-1565958011703-44f9829ba187",
                            "Fruit",
                            4.8,
                            10
                    ),

                    createProduct(
                            "Butterscotch Cake",
                            "Delicious butterscotch cake with crunchy caramel pieces.",
                            "749.00",
                            "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
                            "Classic",
                            4.6,
                            14
                    )
            );

            productRepository.saveAll(products);

            System.out.println("Sample cake products added successfully!");
        };
    }

    private Product createProduct(
            String name,
            String description,
            String price,
            String imageUrl,
            String category,
            double rating,
            int stockQuantity) {

        Product product = new Product();

        product.setName(name);
        product.setDescription(description);
        product.setPrice(new BigDecimal(price));
        product.setImageUrl(imageUrl);
        product.setCategory(category);
        product.setAvailable(true);
        product.setRating(rating);
        product.setStockQuantity(stockQuantity);

        return product;
    }
}

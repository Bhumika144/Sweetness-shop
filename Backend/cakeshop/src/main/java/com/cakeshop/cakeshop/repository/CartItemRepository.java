
package com.cakeshop.cakeshop.repository;

import com.cakeshop.cakeshop.entity.CartItem;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    // Find a particular product inside a customer's cart
    Optional<CartItem> findByCartIdAndProductId(
            Long cartId,
            Long productId
    );

    // Check whether a product already exists in a cart
    boolean existsByCartIdAndProductId(
            Long cartId,
            Long productId
    );
}

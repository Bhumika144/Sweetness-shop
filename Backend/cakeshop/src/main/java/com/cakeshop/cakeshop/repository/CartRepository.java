
package com.cakeshop.cakeshop.repository;

import com.cakeshop.cakeshop.entity.Cart;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {

    // Find a customer's cart using their user ID
    Optional<Cart> findByUserId(Long userId);

    // Check whether a customer already has a cart
    boolean existsByUserId(Long userId);
}

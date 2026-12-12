
package com.cakeshop.cakeshop.repository;

import com.cakeshop.cakeshop.entity.Order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // Find an order using its unique order number
    Optional<Order> findByOrderNumber(String orderNumber);

    // Get all orders belonging to a customer
    List<Order> findByUserIdOrderByCreatedAtDesc(Long userId);

    // Check whether an order number already exists
    boolean existsByOrderNumber(String orderNumber);
}

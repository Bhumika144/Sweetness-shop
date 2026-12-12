
package com.cakeshop.cakeshop.controller;

import com.cakeshop.cakeshop.dto.CheckoutRequest;
import com.cakeshop.cakeshop.dto.OrderResponse;

import com.cakeshop.cakeshop.service.CartService;
import com.cakeshop.cakeshop.service.OrderService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer/orders")
public class OrderController {

    private final OrderService orderService;
    private final CartService cartService;

    public OrderController(
            OrderService orderService,
            CartService cartService) {

        this.orderService = orderService;
        this.cartService = cartService;
    }

    // Place a new order
    @PostMapping("/checkout")
    public ResponseEntity<OrderResponse> checkout(
            Authentication authentication,
            @Valid @RequestBody CheckoutRequest request) {

        Long userId = getAuthenticatedUserId(authentication);

        OrderResponse response = orderService.placeOrder(
                userId,
                request
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all orders belonging to the logged-in customer
    @GetMapping
    public ResponseEntity<List<OrderResponse>> getCustomerOrders(
            Authentication authentication) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                orderService.getCustomerOrders(userId)
        );
    }

    // Get one order by ID
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getCustomerOrder(
            Authentication authentication,
            @PathVariable Long orderId) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                orderService.getCustomerOrder(userId, orderId)
        );
    }

    // Get authenticated customer's database ID
    private Long getAuthenticatedUserId(
            Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            throw new IllegalArgumentException(
                    "Please log in to access your orders"
            );
        }

        return cartService.getUserIdByEmail(
                authentication.getName()
        );
    }
}

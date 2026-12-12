
package com.cakeshop.cakeshop.controller;

import com.cakeshop.cakeshop.dto.AddToCartRequest;
import com.cakeshop.cakeshop.dto.CartResponse;
import com.cakeshop.cakeshop.dto.UpdateCartItemRequest;
import com.cakeshop.cakeshop.service.CartService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customer/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // Get the logged-in customer's cart
    @GetMapping
    public ResponseEntity<CartResponse> getCart(
            Authentication authentication) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                cartService.getCart(userId)
        );
    }

    // Add a product to the cart
    @PostMapping("/items")
    public ResponseEntity<CartResponse> addToCart(
            Authentication authentication,
            @Valid @RequestBody AddToCartRequest request) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                cartService.addToCart(userId, request)
        );
    }

    // Update the quantity of a cart item
    @PutMapping("/items/{cartItemId}")
    public ResponseEntity<CartResponse> updateCartItem(
            Authentication authentication,
            @PathVariable Long cartItemId,
            @Valid @RequestBody UpdateCartItemRequest request) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                cartService.updateCartItem(
                        userId,
                        cartItemId,
                        request
                )
        );
    }

    // Remove one item from the cart
    @DeleteMapping("/items/{cartItemId}")
    public ResponseEntity<CartResponse> removeCartItem(
            Authentication authentication,
            @PathVariable Long cartItemId) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                cartService.removeCartItem(userId, cartItemId)
        );
    }

    // Clear the entire cart
    @DeleteMapping
    public ResponseEntity<CartResponse> clearCart(
            Authentication authentication) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                cartService.clearCart(userId)
        );
    }

    // Get the authenticated user's database ID
    private Long getAuthenticatedUserId(
            Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            throw new IllegalArgumentException(
                    "Please log in to access your cart"
            );
        }

        String email = authentication.getName();

        return cartService.getUserIdByEmail(email);
    }
}

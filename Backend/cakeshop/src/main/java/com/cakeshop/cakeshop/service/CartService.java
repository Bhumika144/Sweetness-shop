
package com.cakeshop.cakeshop.service;

import com.cakeshop.cakeshop.dto.AddToCartRequest;
import com.cakeshop.cakeshop.dto.CartItemResponse;
import com.cakeshop.cakeshop.dto.CartResponse;
import com.cakeshop.cakeshop.dto.UpdateCartItemRequest;

import com.cakeshop.cakeshop.entity.Cart;
import com.cakeshop.cakeshop.entity.CartItem;
import com.cakeshop.cakeshop.entity.Product;
import com.cakeshop.cakeshop.entity.User;

import com.cakeshop.cakeshop.repository.CartItemRepository;
import com.cakeshop.cakeshop.repository.CartRepository;
import com.cakeshop.cakeshop.repository.ProductRepository;
import com.cakeshop.cakeshop.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // Find database user ID using authenticated email
    @Transactional(readOnly = true)
    public Long getUserIdByEmail(String email) {

        return userRepository.findByEmail(
                email.trim().toLowerCase()
        ).orElseThrow(() ->
                new IllegalArgumentException(
                        "User account not found"
                )
        ).getId();
    }

    // Get an existing cart or create a new one
    private Cart getOrCreateCart(Long userId) {

        return cartRepository.findByUserId(userId)
                .orElseGet(() -> {

                    User user = userRepository.findById(userId)
                            .orElseThrow(() ->
                                    new IllegalArgumentException(
                                            "User account not found"
                                    )
                            );

                    Cart cart = new Cart();
                    cart.setUser(user);

                    return cartRepository.save(cart);
                });
    }

    // Add a product to the cart
    public CartResponse addToCart(
            Long userId,
            AddToCartRequest request) {

        Cart cart = getOrCreateCart(userId);

        Product product = productRepository
                .findById(request.getProductId())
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

        CartItem cartItem = cartItemRepository
                .findByCartIdAndProductId(
                        cart.getId(),
                        product.getId()
                )
                .orElse(null);

        int newQuantity = request.getQuantity();

        if (cartItem != null) {
            newQuantity += cartItem.getQuantity();
        }

        if (newQuantity > product.getStockQuantity()) {
            throw new IllegalArgumentException(
                    "Requested quantity exceeds available stock"
            );
        }

        if (cartItem != null) {

            cartItem.setQuantity(newQuantity);

        } else {

            cartItem = new CartItem();

            cartItem.setCart(cart);
            cartItem.setProduct(product);
            cartItem.setQuantity(newQuantity);
            cartItem.setPrice(product.getPrice());

            cart.addItem(cartItem);
        }

        cartItemRepository.save(cartItem);

        return getCart(userId);
    }

    // Get the customer's complete cart
    public CartResponse getCart(Long userId) {

        Cart cart = getOrCreateCart(userId);

        List<CartItemResponse> items = cart.getItems()
                .stream()
                .map(this::convertToCartItemResponse)
                .toList();

        int totalItems = items.stream()
                .mapToInt(CartItemResponse::getQuantity)
                .sum();

        BigDecimal totalPrice = items.stream()
                .map(CartItemResponse::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CartResponse(
                cart.getId(),
                userId,
                items,
                totalItems,
                totalPrice
        );
    }

    // Update the quantity of a cart item
    public CartResponse updateCartItem(
            Long userId,
            Long cartItemId,
            UpdateCartItemRequest request) {

        Cart cart = getOrCreateCart(userId);

        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Cart item not found"
                        )
                );

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new IllegalArgumentException(
                    "Cart item does not belong to this customer"
            );
        }

        Product product = cartItem.getProduct();

        if (!product.isAvailable()) {
            throw new IllegalArgumentException(
                    "This product is currently unavailable"
            );
        }

        if (request.getQuantity() > product.getStockQuantity()) {
            throw new IllegalArgumentException(
                    "Requested quantity exceeds available stock"
            );
        }

        cartItem.setQuantity(request.getQuantity());

        return getCart(userId);
    }

    // Remove a product from the cart
    public CartResponse removeCartItem(
            Long userId,
            Long cartItemId) {

        Cart cart = getOrCreateCart(userId);

        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Cart item not found"
                        )
                );

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new IllegalArgumentException(
                    "Cart item does not belong to this customer"
            );
        }

        cart.removeItem(cartItem);

        return getCart(userId);
    }

    // Clear all products from the customer's cart
    public CartResponse clearCart(Long userId) {

        Cart cart = getOrCreateCart(userId);

        cart.clearItems();

        return getCart(userId);
    }

    // Convert database entity into response DTO
    private CartItemResponse convertToCartItemResponse(
            CartItem item) {

        Product product = item.getProduct();

        BigDecimal subtotal = item.getPrice()
                .multiply(BigDecimal.valueOf(item.getQuantity()));

        return new CartItemResponse(
                item.getId(),
                product.getId(),
                product.getName(),
                product.getImageUrl(),
                item.getPrice(),
                item.getQuantity(),
                subtotal
        );
    }
}

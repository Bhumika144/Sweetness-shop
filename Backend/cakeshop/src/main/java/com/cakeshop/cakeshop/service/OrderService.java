
package com.cakeshop.cakeshop.service;

import com.cakeshop.cakeshop.dto.CheckoutRequest;
import com.cakeshop.cakeshop.dto.OrderItemResponse;
import com.cakeshop.cakeshop.dto.OrderResponse;

import com.cakeshop.cakeshop.entity.Cart;
import com.cakeshop.cakeshop.entity.CartItem;
import com.cakeshop.cakeshop.entity.Order;
import com.cakeshop.cakeshop.entity.OrderItem;
import com.cakeshop.cakeshop.entity.OrderStatus;
import com.cakeshop.cakeshop.entity.PaymentMethod;
import com.cakeshop.cakeshop.entity.PaymentStatus;
import com.cakeshop.cakeshop.entity.Product;
import com.cakeshop.cakeshop.entity.User;

import com.cakeshop.cakeshop.repository.CartRepository;
import com.cakeshop.cakeshop.repository.OrderRepository;
import com.cakeshop.cakeshop.repository.ProductRepository;
import com.cakeshop.cakeshop.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
public class OrderService {

    private static final BigDecimal DELIVERY_FEE =
            new BigDecimal("50.00");

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(
            OrderRepository orderRepository,
            CartRepository cartRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // Place an order using the customer's cart
    @Transactional
    public OrderResponse placeOrder(
            Long userId,
            CheckoutRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "User account not found"
                        )
                );

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Your cart is empty"
                        )
                );

        if (cart.getItems().isEmpty()) {
            throw new IllegalArgumentException(
                    "Please add products to your cart before checkout"
            );
        }

        Order order = new Order();

        order.setOrderNumber(generateOrderNumber());
        order.setUser(user);
        order.setStatus(OrderStatus.PLACED);
        order.setPaymentMethod(request.getPaymentMethod());

if (request.getPaymentMethod() == PaymentMethod.CASH_ON_DELIVERY) {
    order.setPaymentStatus(PaymentStatus.PENDING);
} else {
    throw new IllegalArgumentException(
            "Online payment is not available yet. Please select Cash on Delivery."
    );
}
        // Delivery information
        order.setShippingName(request.getShippingName().trim());
        order.setPhone(request.getPhone().trim());
        order.setAddressLine1(request.getAddressLine1().trim());

        order.setAddressLine2(
                request.getAddressLine2() == null
                        ? null
                        : request.getAddressLine2().trim()
        );

        order.setCity(request.getCity().trim());
        order.setState(request.getState().trim());
        order.setPostalCode(request.getPostalCode().trim());

        order.setDeliveryInstructions(
                request.getDeliveryInstructions() == null
                        ? null
                        : request.getDeliveryInstructions().trim()
        );

        // Calculate subtotal using database prices
        BigDecimal subtotal = BigDecimal.ZERO;

        for (CartItem cartItem : cart.getItems()) {

            Product product = productRepository
                    .findById(cartItem.getProduct().getId())
                    .orElseThrow(() ->
                            new IllegalArgumentException(
                                    "A product in your cart no longer exists"
                            )
                    );

            if (!product.isAvailable()) {
                throw new IllegalArgumentException(
                        product.getName() + " is currently unavailable"
                );
            }

            if (cartItem.getQuantity() > product.getStockQuantity()) {
                throw new IllegalArgumentException(
                        "Insufficient stock for " + product.getName()
                );
            }

            BigDecimal itemPrice = product.getPrice();

            BigDecimal itemSubtotal = itemPrice.multiply(
                    BigDecimal.valueOf(cartItem.getQuantity())
            );

            subtotal = subtotal.add(itemSubtotal);

            // Create order item
            OrderItem orderItem = new OrderItem();

            orderItem.setProduct(product);
            orderItem.setProductName(product.getName());
            orderItem.setImageUrl(product.getImageUrl());
            orderItem.setPrice(itemPrice);
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setSubtotal(itemSubtotal);

            order.addItem(orderItem);

            // Reduce stock
            product.setStockQuantity(
                    product.getStockQuantity() - cartItem.getQuantity()
            );

            if (product.getStockQuantity() == 0) {
                product.setAvailable(false);
            }
        }

        // Calculate final amount
        order.setSubtotal(subtotal);
        order.setDeliveryFee(DELIVERY_FEE);
        order.setTotalAmount(subtotal.add(DELIVERY_FEE));

        // Save order and its items
        Order savedOrder = orderRepository.save(order);

        // Clear customer's cart
        cart.clearItems();

        return convertToOrderResponse(savedOrder);
    }

    // Get all orders belonging to a customer
    @Transactional(readOnly = true)
    public List<OrderResponse> getCustomerOrders(Long userId) {

        List<Order> orders =
                orderRepository.findByUserIdOrderByCreatedAtDesc(userId);

        return orders.stream()
                .map(this::convertToOrderResponse)
                .toList();
    }

    // Get one order belonging to a customer
    @Transactional(readOnly = true)
    public OrderResponse getCustomerOrder(
            Long userId,
            Long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Order not found"
                        )
                );

        if (!order.getUser().getId().equals(userId)) {
            throw new IllegalArgumentException(
                    "You are not authorized to view this order"
            );
        }

        return convertToOrderResponse(order);
    }

    // Generate unique order number
    private String generateOrderNumber() {

        return "CS-" +
                UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();
    }

    // Convert order entity into response DTO
    private OrderResponse convertToOrderResponse(Order order) {

        List<OrderItemResponse> items = order.getItems()
                .stream()
                .map(item -> new OrderItemResponse(
                        item.getId(),
                        item.getProduct() == null
                                ? null
                                : item.getProduct().getId(),
                        item.getProductName(),
                        item.getImageUrl(),
                        item.getPrice(),
                        item.getQuantity(),
                        item.getSubtotal()
                ))
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getOrderNumber(),
                order.getStatus(),
                order.getPaymentMethod(),
                order.getPaymentStatus(),
                order.getShippingName(),
                order.getPhone(),
                order.getAddressLine1(),
                order.getAddressLine2(),
                order.getCity(),
                order.getState(),
                order.getPostalCode(),
                order.getDeliveryInstructions(),
                order.getSubtotal(),
                order.getDeliveryFee(),
                order.getTotalAmount(),
                items,
                order.getCreatedAt()
        );
    }
}

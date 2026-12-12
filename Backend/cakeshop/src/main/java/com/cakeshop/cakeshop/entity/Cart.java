
package com.cakeshop.cakeshop.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "carts")
@Getter
@Setter
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Each customer has one cart
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    // One cart can contain multiple items
    @OneToMany(
            mappedBy = "cart",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    private List<CartItem> items = new ArrayList<>();

    // Add an item to this cart
    public void addItem(CartItem item) {
        items.add(item);
        item.setCart(this);
    }

    // Remove an item from this cart
    public void removeItem(CartItem item) {
        items.remove(item);
        item.setCart(null);
    }

    // Remove all items from this cart
    public void clearItems() {
        items.clear();
    }
}

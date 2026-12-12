
package com.cakeshop.cakeshop.dto;

import com.cakeshop.cakeshop.entity.PaymentMethod;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CheckoutRequest {

    @NotBlank(message = "Recipient name is required")
    @Size(max = 100, message = "Name cannot exceed 100 characters")
    private String shippingName;

    @NotBlank(message = "Phone number is required")
    @Pattern(
        regexp = "^[6-9]\\d{9}$",
        message = "Please enter a valid 10-digit Indian mobile number"
    )
    private String phone;

    @NotBlank(message = "Address is required")
    @Size(max = 255, message = "Address cannot exceed 255 characters")
    private String addressLine1;

    @Size(max = 255, message = "Address cannot exceed 255 characters")
    private String addressLine2;

    @NotBlank(message = "City is required")
    @Size(max = 100)
    private String city;

    @NotBlank(message = "State is required")
    @Size(max = 100)
    private String state;

    @NotBlank(message = "Postal code is required")
    @Pattern(
        regexp = "^[1-9][0-9]{5}$",
        message = "Please enter a valid 6-digit Indian PIN code"
    )
    private String postalCode;

    @Size(max = 500)
    private String deliveryInstructions;

    @NotNull(message = "Please select a payment method")
    private PaymentMethod paymentMethod;
}

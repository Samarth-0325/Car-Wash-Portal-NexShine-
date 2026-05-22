package com.example.demo.BasicInfo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "WashDatabase")
public class Basic {

    @Id
    private String id;

    private String customerName;
    private String phoneNumber;
    private String carModel;
    private String washType;
    private String address;

    private Status status;

    // ✅ FIXED FIELD
    private LocalDateTime bookAt;

    // ======================
    // GETTERS & SETTERS
    // ======================

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getCarModel() {
        return carModel;
    }

    public void setCarModel(String carModel) {
        this.carModel = carModel;
    }

    public String getWashType() {
        return washType;
    }

    public void setWashType(String washType) {
        this.washType = washType;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    // ✅ FIXED GETTER/SETTER
    public LocalDateTime getBookAt() {
        return bookAt;
    }

    public void setBookAt(LocalDateTime bookAt) {
        this.bookAt = bookAt;
    }
}
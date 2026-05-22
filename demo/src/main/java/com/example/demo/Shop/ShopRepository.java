package com.example.demo.Shop;


import com.example.demo.BasicInfo.Basic;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ShopRepository extends MongoRepository <WashShop, Integer> {


}
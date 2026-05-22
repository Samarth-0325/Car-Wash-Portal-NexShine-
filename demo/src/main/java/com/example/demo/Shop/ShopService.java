package com.example.demo.Shop;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShopService {

    @Autowired
    private ShopRepository ShopRepository;

    public List<WashShop> getAll() {

        return ShopRepository.findAll();
    }

    public WashShop getById(int id){

        return ShopRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public WashShop saveEntry(WashShop shop){

        return ShopRepository.save(shop);
    }

    public String delete(int id){

        ShopRepository.deleteById(id);

        return "Deleted Successfully";
    }

    public WashShop updateRecords(int id , WashShop write){

        write.setId(id);

        return ShopRepository.save(write);
    }
}



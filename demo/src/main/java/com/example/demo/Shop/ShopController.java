package com.example.demo.Shop;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@CrossOrigin("*")
@RequestMapping("Shop")
public class ShopController {


    @Autowired
    private ShopService ShopService;

    @GetMapping
    public List<WashShop> getAll(){

        return ShopService.getAll();
    }

    @GetMapping("/{id}")
    public WashShop getElementId(@PathVariable int id){
        return ShopService.getById(id);
    }

        @DeleteMapping("/{id}")
    public String delete(@PathVariable  int id){
        return ShopService.delete(id);
    }


    @PostMapping
    public String create(@RequestBody WashShop Entry){
        ShopService.saveEntry(Entry);
        return "Inserted Successfully";
    }


    @PutMapping("/{id}")
    public String  update(@PathVariable int id, @RequestBody WashShop fil){
         ShopService.updateRecords(id, fil);

         return "Update Successfully";
    }

//    @PutMapping("/status/{id}")
//    public Basic stateUpdate(@PathVariable int id, @RequestBody Status status){
//
//        return AppService.updateStatus(id, status);
//    }

//    @PutMapping("/status/{id}")
//    public WashShop stateUpdate(@PathVariable int id,
//                             @RequestBody Basic updated){
//
//        return WashShop.updateStatus(id, updated.getStatus());
//    }

}

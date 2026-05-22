package com.example.demo.Controller;

import com.example.demo.BasicInfo.Basic;
import com.example.demo.BasicInfo.Status;
import com.example.demo.Repository.Database;
import com.example.demo.Service.AppService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping("/Car")

public class apiControl {

    @Autowired
    private AppService AppService;

    @GetMapping
    public List <Basic> getAll(){

        return AppService.getAll();
    }

    @GetMapping("/{id}")
    public Basic getElementId(@PathVariable int id){
        return AppService.getById(id);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable  int id){
        return AppService.delete(id);
    }

    @PostMapping
    public Basic create(@RequestBody Basic Entry){

        Entry.setBookAt(java.time.LocalDateTime.now());  // 👈 HERE

        Entry.setStatus(Status.PENDING);

        return AppService.saveEntry(Entry);
    }


    @PutMapping("/{id}")
    public Basic update(@PathVariable String id, @RequestBody Basic fil){
        return AppService.updateRecords(id, fil);
    }

//    @PutMapping("/status/{id}")
//    public Basic stateUpdate(@PathVariable int id, @RequestBody Status status){
//
//        return AppService.updateStatus(id, status);
//    }

    @PutMapping("/status/{id}")
    public Basic stateUpdate(@PathVariable int id,
                             @RequestBody Basic updated){

        return AppService.updateStatus(id, updated.getStatus());
    }

}

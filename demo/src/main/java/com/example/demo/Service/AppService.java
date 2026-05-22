package com.example.demo.Service;
import java.time.LocalDateTime;
import com.example.demo.BasicInfo.Basic;
import com.example.demo.BasicInfo.Status;
import com.example.demo.Repository.Database;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class AppService {

    @Autowired
    private Database Database;

    public List <Basic> getAll() {

        return Database.findAll();
    }

    public Basic getById(int id){
        return Database.findById(id).orElseThrow(() -> new RuntimeException ( "User not found"));
    }

//    public Basic saveEntry(Basic b){
//
//       return Database.save(b);
//    }



    public Basic saveEntry(Basic b){

        b.setStatus(Status.PENDING);

        return Database.save(b);
    }
//public Basic saveEntry(Basic b){
//
//    System.out.println("Saving Data");
//
//    return Database.save(b);
//}

    public String delete(int id){
        Database.deleteById(id);

        return "Deleted Successfully";
    }

    public Basic updateRecords(String id  ,Basic update){

        update.setId(id);

        return Database.save(update);
    }
    public Basic updateStatus(int id, Status status){

        Basic booking = Database.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(status);

        return Database.save(booking);
    }
}

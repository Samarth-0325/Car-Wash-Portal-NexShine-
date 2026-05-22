package com.example.demo.Repository;

import com.example.demo.BasicInfo.Basic;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface Database extends MongoRepository <Basic, Integer> {


}

package com.example.fliesspring.service;

import com.example.fliesspring.entities.User;
import com.example.fliesspring.repositories.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class UserService {
    @Autowired
    private UserRepo userRepo;

    public List<User> getUsers() {
        List<User> lst = userRepo.findAll();
        if (lst.isEmpty()) {
            throw new RuntimeException("No users found");
        }
        return lst;
    }
}

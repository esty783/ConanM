package com.example.fliesspring.controllers;

import com.example.fliesspring.entities.User;
import com.example.fliesspring.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController

public class UserController {

    @Autowired
    private UserService userService;

//    @GetMapping("/Hello!!")

    @GetMapping("add")
    public void addUser(User user) {
        user = new User();
    }

    @GetMapping("getAll")
    public List<User> getAllUsers() {
        List<User> users = userService.getUsers();
        return users;
    }
}

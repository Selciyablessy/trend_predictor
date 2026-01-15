package com.trend.backend.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.trend.backend.model.User;
import com.trend.backend.service.UserService;   

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    // ===================== GET PROFILE =====================
    @GetMapping("/me")
    public ResponseEntity<?> getProfile(@RequestHeader("Authorization") String token) {
        User user = userService.getUserFromToken(token);
        return ResponseEntity.ok(user);
    }

    // ===================== UPDATE PROFILE =====================
@PutMapping("/update/{id}")
public ResponseEntity<?> updateProfile(@PathVariable Long id,
                                       @RequestBody User updatedUser) {
    User user = userService.updateUserById(id, updatedUser);
    return ResponseEntity.ok(user);
}

    // ===================== DELETE ACCOUNT =====================
    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteAccount(@RequestHeader("Authorization") String token) {
        userService.deleteUser(token);
        return ResponseEntity.ok("User deleted successfully");
    }
    // ===================== GET ALL USERS =====================
@GetMapping("/all")
public ResponseEntity<?> getAllUsers() {
    return ResponseEntity.ok(userService.getAllUsers());
}

}

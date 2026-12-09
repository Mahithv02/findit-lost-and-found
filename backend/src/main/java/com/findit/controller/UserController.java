
package com.findit.controller;

import com.findit.entity.User;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import com.findit.dto.RegisterUserRequest;
import com.findit.service.UserService;
import java.util.List;
import com.findit.dto.UserResponse;
import com.findit.dto.LoginRequest;
import com.findit.dto.LoginResponse;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.security.core.Authentication;
import com.findit.dto.UpdateProfileRequest;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

  public UserController(
        UserService userService) 
        {
            this.userService = userService;
        }

   
    
    @PostMapping
    public ResponseEntity<UserResponse> createUser(
            @Valid @RequestBody RegisterUserRequest request) {

        UserResponse savedUser = userService.registerUser(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedUser);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> loginUser(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse response = userService.loginUser(request);

        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {

        List<UserResponse> users = userService.getAllUsers();

        return ResponseEntity.ok(users);
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getMyProfile(
            Authentication authentication) {

        String email = authentication.getName();

        UserResponse response =
                userService.getUserByEmail(email);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/me")
    public ResponseEntity<UserResponse> updateMyProfile(
            Authentication authentication,
            @Valid @RequestBody UpdateProfileRequest request) {

        String email = authentication.getName();

        UserResponse response = userService.updateMyProfile(
                email,
                request.getName()
        );

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteMyAccount(
            Authentication authentication) {

        String email = authentication.getName();

        userService.deleteMyAccount(email);

        return ResponseEntity.noContent().build();
    }

}

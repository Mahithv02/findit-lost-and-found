
package com.findit.service;

import java.util.List;
import com.findit.dto.RegisterUserRequest;
import com.findit.entity.User;
import com.findit.repository.UserRepository;
import java.util.Optional;
import com.findit.dto.UserResponse;
import org.springframework.stereotype.Service;
import java.util.stream.Collectors;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.findit.dto.LoginRequest;
import com.findit.dto.LoginResponse;
import com.findit.exception.InvalidCredentialsException;
import com.findit.service.JwtService;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

   public UserService(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder,
        JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    
public LoginResponse loginUser(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() ->
                    new InvalidCredentialsException(
                            "Invalid email or password"));

    boolean passwordMatches = passwordEncoder.matches(
            request.getPassword(),
            user.getPassword()
    );

    if (!passwordMatches) {
        throw new InvalidCredentialsException(
                "Invalid email or password");
    }

    String token = jwtService.generateToken(user.getEmail());

    return new LoginResponse(
            "Login successful",
            user.getId(),
            user.getName(),
            user.getEmail(),
            token
    );
}

    
  
    public UserResponse registerUser(RegisterUserRequest request) {

      User user = new User(
        request.getName(),
        request.getEmail(),
        passwordEncoder.encode(request.getPassword())
    );

    if (userRepository.existsByEmail(request.getEmail())) {
        throw new IllegalArgumentException("Email is already registered");
    }

        User savedUser = userRepository.save(user);

        return new UserResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail()
        );
    }


   public List<UserResponse> getAllUsers() {

    return userRepository.findAll()
            .stream()
            .map(user -> new UserResponse(
                    user.getId(),
                    user.getName(),
                    user.getEmail()
            ))
            .toList();
}

    public Optional<UserResponse> getUserById(Long id) {

        return userRepository.findById(id)
                .map(user -> new UserResponse(
                        user.getId(),
                        user.getName(),
                        user.getEmail()
                ));
    }


    public Optional<UserResponse> updateUser(
        Long id,
        User updatedUser) {

    return userRepository.findById(id)
            .map(existingUser -> {

                existingUser.setName(updatedUser.getName());
                existingUser.setEmail(updatedUser.getEmail());

                User savedUser = userRepository.save(existingUser);

                return new UserResponse(
                        savedUser.getId(),
                        savedUser.getName(),
                        savedUser.getEmail()
                );
            });
}

        public boolean deleteUser(Long id) {

        if (!userRepository.existsById(id)) {
            return false;
        }

        userRepository.deleteById(id);

        return true;
    }

    public UserResponse getUserByEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail()
        );
    }

    public UserResponse updateMyProfile(
        String email,
        String name) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        user.setName(name);

        User updatedUser = userRepository.save(user);

        return new UserResponse(
                updatedUser.getId(),
                updatedUser.getName(),
                updatedUser.getEmail()
        );
    }
    
    public boolean deleteMyAccount(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        userRepository.delete(user);

        return true;
    }
}

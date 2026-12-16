package com.example.backend.service;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.backend.entity.User;
import com.example.backend.repository.UserRepository;

@Service
public class UserService {
  private final UserRepository userRepository;

  public UserService(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  public Optional<User> login(String loginId, String password) {
    Optional<User> found = userRepository.findByLoginId(loginId);
    if (found.isEmpty()) {
      return Optional.empty();
    }
    User user = found.get();
    if (!user.getPassword().equals(password)) {
      return Optional.empty();
    }
    return Optional.of(user);
  }
}

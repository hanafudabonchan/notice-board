package com.example.backend.controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.LoginRequest;
import com.example.backend.entity.User;
import com.example.backend.service.UserService;

@RestController
public class LoginController {
  private final UserService userService;

  public LoginController(UserService userService) {
    this.userService = userService;
  }

  @PostMapping("/login")
  public ResponseEntity<Map<String, String>> login(@RequestBody LoginRequest request) {
    Optional<User> user = userService.login(request.loginId(), request.password());
    if (user.isEmpty()) {
      return ResponseEntity.status(401)
          .body(Map.of("result", "failure", "message", "ログインIDまたはパスワードが違います"));
    }
    return ResponseEntity.ok(
        Map.of("result", "success", "message", "ログインしました", "role", user.get().getRole()));
  }
}

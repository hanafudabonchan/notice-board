package com.example.backend.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import jakarta.servlet.http.HttpSession;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.entity.Notice;
import com.example.backend.service.NoticeService;

@RestController
public class NoticeController {
  private final NoticeService noticeService;

  public NoticeController(NoticeService noticeService) {
    this.noticeService = noticeService;
  }

  @GetMapping("/notices")
  public ResponseEntity<List<Notice>> getNotices(HttpSession session) {
    if (!isLoggedIn(session)) {
      return ResponseEntity.status(401).build();
    }
    return ResponseEntity.ok(noticeService.getAllNotices());
  }

  @GetMapping("/notices/{id}")
  public ResponseEntity<Notice> getNotice(@PathVariable Integer id, HttpSession session) {
    if (!isLoggedIn(session)) {
      return ResponseEntity.status(401).build();
    }
    Optional<Notice> notice = noticeService.getNoticeById(id);
    if (notice.isPresent()) {
      return ResponseEntity.ok(notice.get());
    }
    return ResponseEntity.notFound().build();
  }

  @PostMapping("/notices")
  public ResponseEntity<Notice> createNotice(@RequestBody Notice request, HttpSession session) {
    if (!isLoggedIn(session)) {
      return ResponseEntity.status(401).build();
    }
    if (!isAdmin(session)) {
      return ResponseEntity.status(403).build();
    }
    Notice created = noticeService.createNotice(request.getTitle(), request.getBody());
    return ResponseEntity.status(201).body(created);
  }

  @PutMapping("/notices/{id}")
  public ResponseEntity<Notice> updateNotice(@PathVariable Integer id, @RequestBody Notice request,
      HttpSession session) {
    if (!isLoggedIn(session)) {
      return ResponseEntity.status(401).build();
    }
    if (!isAdmin(session)) {
      return ResponseEntity.status(403).build();
    }
    Optional<Notice> notice = noticeService.updateNotice(id, request.getTitle(), request.getBody());
    if (notice.isPresent()) {
      return ResponseEntity.ok(notice.get());
    }
    return ResponseEntity.notFound().build();
  }

  @DeleteMapping("/notices/{id}")
  public ResponseEntity<Map<String, String>> deleteNotice(@PathVariable Integer id, HttpSession session) {
    if (!isLoggedIn(session)) {
      return ResponseEntity.status(401).build();
    }
    if (!isAdmin(session)) {
      return ResponseEntity.status(403).build();
    }
    if (!noticeService.deleteNotice(id)) {
      return ResponseEntity.notFound().build();
    }
    return ResponseEntity.ok(Map.of("result", "success", "message", "お知らせを削除しました"));
  }

  private boolean isLoggedIn(HttpSession session) {
    return session.getAttribute("userId") != null;
  }

  private boolean isAdmin(HttpSession session) {
    return "ADMIN".equals(session.getAttribute("role"));
  }
}

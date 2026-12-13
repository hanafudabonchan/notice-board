package com.example.backend.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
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
  public List<Notice> getNotices() {
    return noticeService.getAllNotices();
  }

  @GetMapping("/notices/{id}")
  public ResponseEntity<Notice> getNotice(@PathVariable Integer id) {
    Optional<Notice> notice = noticeService.getNoticeById(id);
    if (notice.isPresent()) {
      return ResponseEntity.ok(notice.get());
    }
    return ResponseEntity.notFound().build();
  }

  @PostMapping("/notices")
  @ResponseStatus(HttpStatus.CREATED)
  public Notice createNotice(@RequestBody Notice request) {
    return noticeService.createNotice(request.getTitle(), request.getBody());
  }

  @PutMapping("/notices/{id}")
  public ResponseEntity<Notice> updateNotice(@PathVariable Integer id, @RequestBody Notice request) {
    Optional<Notice> notice = noticeService.updateNotice(id, request.getTitle(), request.getBody());
    if (notice.isPresent()) {
      return ResponseEntity.ok(notice.get());
    }
    return ResponseEntity.notFound().build();
  }

  @DeleteMapping("/notices/{id}")
  public ResponseEntity<Map<String, String>> deleteNotice(@PathVariable Integer id) {
    if (!noticeService.deleteNotice(id)) {
      return ResponseEntity.notFound().build();
    }
    return ResponseEntity.ok(Map.of("result", "success", "message", "お知らせを削除しました"));
  }
}

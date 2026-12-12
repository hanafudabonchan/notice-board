package com.example.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.backend.entity.Notice;
import com.example.backend.repository.NoticeRepository;

@Service
public class NoticeService {
  private final NoticeRepository noticeRepository;

  public NoticeService(NoticeRepository noticeRepository) {
    this.noticeRepository = noticeRepository;
  }

  public List<Notice> getAllNotices() {
    return noticeRepository.findAllByOrderByCreatedAtDesc();
  }

  public Optional<Notice> getNoticeById(Integer id) {
    return noticeRepository.findById(id);
  }
}

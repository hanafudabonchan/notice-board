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

  public Notice createNotice(String title, String body) {
    Notice notice = new Notice();
    notice.setTitle(title);
    notice.setBody(body);
    return noticeRepository.save(notice);
  }

  public Optional<Notice> updateNotice(Integer id, String title, String body) {
    Optional<Notice> found = noticeRepository.findById(id);
    if (found.isEmpty()) {
      return Optional.empty();
    }
    Notice notice = found.get();
    notice.setTitle(title);
    notice.setBody(body);
    return Optional.of(noticeRepository.save(notice));
  }

  public boolean deleteNotice(Integer id) {
    if (!noticeRepository.existsById(id)) {
      return false;
    }
    noticeRepository.deleteById(id);
    return true;
  }
}

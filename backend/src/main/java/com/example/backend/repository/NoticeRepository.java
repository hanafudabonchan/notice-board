package com.example.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.entity.Notice;

public interface NoticeRepository extends JpaRepository<Notice, Integer> {
  List<Notice> findAllByOrderByCreatedAtDesc();
}

package com.example.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.entity.Notice;

public interface NoticeRepository extends JpaRepository<Notice, Integer> {

}

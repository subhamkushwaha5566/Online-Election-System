package com.example.election_backend.repository;
import com.example.election_backend.model.Election;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ElectionRepository extends JpaRepository<Election, Long> {
}

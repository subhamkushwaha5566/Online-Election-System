package com.example.election_backend.repository;
import com.example.election_backend.model.Vote;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface VoteRepository extends JpaRepository<Vote, Long> {
    boolean existsByUserIdAndElectionId(Long userId, Long electionId);
    List<Vote> findByElectionId(Long electionId);
}

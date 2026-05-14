package com.example.election_backend.controller;

import com.example.election_backend.model.Candidate;
import com.example.election_backend.model.Election;
import com.example.election_backend.model.User;
import com.example.election_backend.model.Vote;
import com.example.election_backend.repository.CandidateRepository;
import com.example.election_backend.repository.ElectionRepository;
import com.example.election_backend.repository.UserRepository;
import com.example.election_backend.repository.VoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class VoteController {
    @Autowired
    private VoteRepository voteRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ElectionRepository electionRepository;
    @Autowired
    private CandidateRepository candidateRepository;

    @PostMapping("/votes")
    public Vote castVote(@RequestBody Map<String, Long> payload) {
        Long userId = payload.get("userId");
        Long electionId = payload.get("electionId");
        Long candidateId = payload.get("candidateId");

        if (voteRepository.existsByUserIdAndElectionId(userId, electionId)) {
            throw new RuntimeException("User has already voted in this election");
        }

        User user = userRepository.findById(userId).orElseThrow();
        Election election = electionRepository.findById(electionId).orElseThrow();
        Candidate candidate = candidateRepository.findById(candidateId).orElseThrow();

        Vote vote = new Vote();
        vote.setUser(user);
        vote.setElection(election);
        vote.setCandidate(candidate);

        return voteRepository.save(vote);
    }

    @GetMapping("/results/{electionId}")
    public Map<String, Long> getResults(@PathVariable Long electionId) {
        List<Vote> votes = voteRepository.findByElectionId(electionId);
        Map<String, Long> results = new HashMap<>();
        for (Vote vote : votes) {
            String candidateName = vote.getCandidate().getName();
            results.put(candidateName, results.getOrDefault(candidateName, 0L) + 1);
        }
        return results;
    }
}

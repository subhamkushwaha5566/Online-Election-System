package com.example.election_backend.controller;

import com.example.election_backend.repository.ElectionRepository;
import com.example.election_backend.repository.UserRepository;
import com.example.election_backend.repository.VoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/stats")
@CrossOrigin("*")
public class StatsController {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ElectionRepository electionRepository;
    
    @Autowired
    private VoteRepository voteRepository;

    @GetMapping
    public Map<String, Long> getDashboardStats() {
        Map<String, Long> stats = new HashMap<>();
        
        // Very basic stats for demonstration
        long totalUsers = userRepository.count();
        long totalElections = electionRepository.count();
        long totalVotes = voteRepository.count();
        
        stats.put("totalVoters", totalUsers); // In a real app, count only WHERE role='VOTER'
        stats.put("totalElections", totalElections);
        stats.put("totalVotes", totalVotes);
        
        return stats;
    }
}

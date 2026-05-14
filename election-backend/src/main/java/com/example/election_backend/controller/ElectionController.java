package com.example.election_backend.controller;

import com.example.election_backend.model.Candidate;
import com.example.election_backend.model.Election;
import com.example.election_backend.repository.CandidateRepository;
import com.example.election_backend.repository.ElectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/elections")
@CrossOrigin("*")
public class ElectionController {
    @Autowired
    private ElectionRepository electionRepository;
    @Autowired
    private CandidateRepository candidateRepository;

    @GetMapping
    public List<Election> getAllElections() {
        return electionRepository.findAll();
    }

    @PostMapping
    public Election createElection(@RequestBody Election election) {
        return electionRepository.save(election);
    }

    @GetMapping("/{id}/candidates")
    public List<Candidate> getCandidates(@PathVariable Long id) {
        return candidateRepository.findByElectionId(id);
    }

    @PostMapping("/{id}/candidates")
    public Candidate addCandidate(@PathVariable Long id, @RequestBody Candidate candidate) {
        Election election = electionRepository.findById(id).orElseThrow();
        candidate.setElection(election);
        return candidateRepository.save(candidate);
    }
}

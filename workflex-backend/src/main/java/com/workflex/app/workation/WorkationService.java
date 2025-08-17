package com.workflex.app.workation;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @Transactional(readOnly = true)
public class WorkationService {
    private final WorkationRepository repo;
    public WorkationService(WorkationRepository repo) { this.repo = repo; }
    public List<Workation> listAll() { return repo.findAll(); }
}

package com.workflex.app.workation;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/workflex/workation")
public class WorkationController {
    private final WorkationService service;
    public WorkationController(WorkationService service) { this.service = service; }

    @GetMapping
    public List<WorkationDto> list() {
        return service.listAll().stream().map(WorkationMapper::toDto).toList();
    }
}

package com.workflex.app.workation;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;

@Component
public class WorkationCsvLoader implements ApplicationRunner {
    private final WorkationRepository repo;
    public WorkationCsvLoader(WorkationRepository repo) { this.repo = repo; }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        if (repo.count() > 0) return;
        var resource = new ClassPathResource("workations.csv");
        try (var reader = new BufferedReader(new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8))) {
            String header = reader.readLine(); // skip header
            if (header == null) return;
            String line;
            while ((line = reader.readLine()) != null) {
                String[] p = line.split(",", -1);
                if (p.length < 8) continue;
                String rawRisk = p[7].trim().toUpperCase();
                String risk = switch (rawRisk) {
                    case "LOW_RISK", "LOW" -> "LOW";
                    case "NO_RISK",  "NO"  -> "NO";
                    case "HIGH_RISK","HIGH"-> "HIGH";
                    default -> rawRisk;
                };
                Workation w = Workation.builder()
                    .workationId(p[0].trim())
                    .employee(p[1].trim())
                    .origin(p[2].trim())
                    .destination(p[3].trim())
                    .start(LocalDate.parse(p[4].trim()))
                    .end(LocalDate.parse(p[5].trim()))
                    .workingDays(Integer.valueOf(p[6].trim()))
                    .risk(risk)
                    .build();
                repo.save(w);
            }
        }
    }
}

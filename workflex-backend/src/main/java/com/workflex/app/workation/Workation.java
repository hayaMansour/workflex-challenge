package com.workflex.app.workation;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity @Table(name="workations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Workation {
    @Id
    private String workationId;
    private String employee;
    private String origin;
    private String destination;
    private LocalDate start;
    private LocalDate end;
    private Integer workingDays;
    @Column(length=10)
    private String risk; // HIGH | LOW | NO
}

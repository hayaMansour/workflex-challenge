package com.workflex.app.workation;
import java.time.LocalDate;
public record WorkationDto(
    String workationId,
    String employee,
    String origin,
    String destination,
    LocalDate start,
    LocalDate end,
    Integer workingDays,
    String risk
) {}

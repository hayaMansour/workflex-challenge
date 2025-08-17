package com.workflex.app.workation;
public class WorkationMapper {
    public static WorkationDto toDto(Workation w) {
        return new WorkationDto(
            w.getWorkationId(),
            w.getEmployee(),
            w.getOrigin(),
            w.getDestination(),
            w.getStart(),
            w.getEnd(),
            w.getWorkingDays(),
            w.getRisk()
        );
    }
}

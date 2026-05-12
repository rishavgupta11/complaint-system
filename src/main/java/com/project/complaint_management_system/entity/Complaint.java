package com.project.complaint_management_system.entity;

import com.project.complaint_management_system.enums.ComplaintCategory;
import com.project.complaint_management_system.enums.ComplaintStatus;
import com.project.complaint_management_system.enums.Department;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Complaint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    private ComplaintCategory category;

    private String location;

    @Enumerated(EnumType.STRING)
    private ComplaintStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    private String createdByName;

    private String createdByEmail;

    @Enumerated(EnumType.STRING)
    private Department assignedDepartment;

}

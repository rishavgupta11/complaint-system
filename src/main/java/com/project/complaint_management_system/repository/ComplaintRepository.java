package com.project.complaint_management_system.repository;

import com.project.complaint_management_system.entity.Complaint;
import com.project.complaint_management_system.enums.ComplaintCategory;
import com.project.complaint_management_system.enums.ComplaintStatus;
import com.project.complaint_management_system.enums.Department;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByStatus(ComplaintStatus status);

    List<Complaint> findByCategory(ComplaintCategory category);

    List<Complaint> findByAssignedDepartment(Department department);
}

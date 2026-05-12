package com.project.complaint_management_system.service;

import com.project.complaint_management_system.dto.request.AssignComplaintRequest;
import com.project.complaint_management_system.dto.request.ComplaintRequest;
import com.project.complaint_management_system.entity.Complaint;
import com.project.complaint_management_system.enums.ComplaintCategory;
import com.project.complaint_management_system.enums.ComplaintStatus;
import com.project.complaint_management_system.enums.Department;
import com.project.complaint_management_system.repository.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    public Complaint createComplaint(ComplaintRequest request) {
        Complaint complaint = Complaint.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .location(request.getLocation())
                .createdByName(request.getCreatedByName())
                .createdByEmail(request.getCreatedByEmail())
                .status(ComplaintStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public List<Complaint> getComplaintsByStatus(ComplaintStatus status) {
        return complaintRepository.findByStatus(status);
    }

    public List<Complaint> getComplaintsByCategory(ComplaintCategory category) {
        return complaintRepository.findByCategory(category);
    }

    public List<Complaint> getComplaintsByDepartment(Department department) {
        return complaintRepository.findByAssignedDepartment(department);
    }


    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
    }

    public Complaint updateStatus(Long id, ComplaintStatus status) {
        Complaint complaint = getComplaintById(id);

        complaint.setStatus(status);
        complaint.setUpdatedAt(LocalDateTime.now());

        return complaintRepository.save(complaint);
    }

    public Complaint assignComplaint(Long id, AssignComplaintRequest request) {
        Complaint complaint = getComplaintById(id);

        complaint.setAssignedDepartment(request.getDepartment());
        complaint.setStatus(ComplaintStatus.IN_PROGRESS);
        complaint.setUpdatedAt(LocalDateTime.now());

        return complaintRepository.save(complaint);
    }
}

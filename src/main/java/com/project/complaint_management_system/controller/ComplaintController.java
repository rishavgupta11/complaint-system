package com.project.complaint_management_system.controller;

import com.project.complaint_management_system.dto.request.AssignComplaintRequest;
import com.project.complaint_management_system.dto.request.ComplaintRequest;
import com.project.complaint_management_system.entity.Complaint;
import com.project.complaint_management_system.enums.ComplaintCategory;
import com.project.complaint_management_system.enums.ComplaintStatus;
import com.project.complaint_management_system.enums.Department;
import com.project.complaint_management_system.service.ComplaintService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService complaintService;

    @PostMapping
    public Complaint createComplaint(@RequestBody ComplaintRequest request) {
        return complaintService.createComplaint(request);
    }

    @GetMapping
    public List<Complaint> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    @GetMapping("/{id}")
    public Complaint getComplaintById(@PathVariable Long id) {
        return complaintService.getComplaintById(id);
    }

    @PatchMapping("/{id}/status")
    public Complaint updateStatus(@PathVariable Long id, @RequestParam ComplaintStatus status) {
        return complaintService.updateStatus(id, status);
    }

    @PatchMapping("/{id}/assign")
    public Complaint assignComplaint(@PathVariable Long id, @RequestBody AssignComplaintRequest request) {
        return complaintService.assignComplaint(id, request);
    }

    @GetMapping("/filter/status")
    public List<Complaint> getComplaintsByStatus(@RequestParam ComplaintStatus status) {
        return complaintService.getComplaintsByStatus(status);
    }

    @GetMapping("/filter/category")
    public List<Complaint> getComplaintsByCategory(@RequestParam ComplaintCategory category) {
        return complaintService.getComplaintsByCategory(category);
    }

    @GetMapping("/filter/department")
    public List<Complaint> getComplaintsByDepartment(@RequestParam Department department) {
        return complaintService.getComplaintsByDepartment(department);
    }

}

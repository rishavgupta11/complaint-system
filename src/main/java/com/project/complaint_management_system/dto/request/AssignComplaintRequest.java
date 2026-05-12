package com.project.complaint_management_system.dto.request;

import com.project.complaint_management_system.enums.Department;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AssignComplaintRequest {

    private Department department;
}

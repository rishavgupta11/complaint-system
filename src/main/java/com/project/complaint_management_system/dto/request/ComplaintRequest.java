package com.project.complaint_management_system.dto.request;

import com.project.complaint_management_system.enums.ComplaintCategory;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ComplaintRequest {

    private String title;
    private String description;
    private ComplaintCategory category;
    private String location;
    private String createdByName;
    private String createdByEmail;
}

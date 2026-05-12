package com.project.complaint_management_system.dto.response;

import com.project.complaint_management_system.enums.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {

    private Long id;
    private String name;
    private String email;
    private Role role;
    private String token;
    private String message;
}

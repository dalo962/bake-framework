package com.soluvis.bake.api.system.user.application.vo;

import com.soluvis.bake.api.system.application.Application;
import lombok.Data;

import java.util.List;

@Data
public class ApplicationToUserRequest {
	private List<UserApplication> userApplicationList;
    private Long userId;
}

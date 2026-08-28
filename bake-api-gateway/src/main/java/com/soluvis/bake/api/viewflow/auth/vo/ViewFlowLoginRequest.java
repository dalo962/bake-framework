package com.soluvis.bake.api.viewflow.auth.vo;

import lombok.Data;

@Data
public class ViewFlowLoginRequest {
	private String email;
    private String password;
}

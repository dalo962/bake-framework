package com.soluvis.bake.api.viewflow.auth.vo;

import lombok.Data;

@Data
public class ViewFlowLoginResponse {
	private String accessToken;
    private ViewFlowUser user;
}

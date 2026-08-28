package com.soluvis.bake.api.system.org.user.vo;

import lombok.Data;

import java.util.List;

@Data
public class OrgUserSearchRequest {
    private Long id;
	private Long excludeId;
    List<Long> orgIdList;
    String filter;
}

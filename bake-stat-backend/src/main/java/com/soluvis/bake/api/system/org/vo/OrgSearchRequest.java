package com.soluvis.bake.api.system.org.vo;

import lombok.Data;

import java.util.List;

@Data
public class OrgSearchRequest {
    private Long id;
    private String orgCode;
    private Long companyId;
    private Long orgLevel;
    private String excludeCompany;
    private String filter;

    List<Long> orgIdList;

    private List<String> orgAuthList;
}

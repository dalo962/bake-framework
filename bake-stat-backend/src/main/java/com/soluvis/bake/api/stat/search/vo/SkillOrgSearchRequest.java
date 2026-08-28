package com.soluvis.bake.api.stat.search.vo;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SkillOrgSearchRequest {
    private Long dbid;
    private Long tenantId;
    private Long orgLevel;
    private String excludeTenant;
    private String filter;

    List<Long> skillOrgIdList;
}

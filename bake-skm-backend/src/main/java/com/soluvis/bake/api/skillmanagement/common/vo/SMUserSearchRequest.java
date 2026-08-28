package com.soluvis.bake.api.skillmanagement.common.vo;

import lombok.Data;

import java.util.List;

@Data
public class SMUserSearchRequest {
    private List<Long> orgIdList;
    private String filter;
}

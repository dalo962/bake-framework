package com.soluvis.bake.api.skillmanagement.history.vo;

import lombok.Data;

import java.util.List;

@Data
public class SMHistorySearchRequest {
    private String startDate;
    private String endDate;
    private List<Long> orgIdList;
    private String filter;
}

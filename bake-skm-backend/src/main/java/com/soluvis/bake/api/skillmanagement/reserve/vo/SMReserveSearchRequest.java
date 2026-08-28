package com.soluvis.bake.api.skillmanagement.reserve.vo;

import lombok.Data;

import java.util.List;

@Data
public class SMReserveSearchRequest {
    private String startDate;
    private String endDate;
    private List<Long> orgIdList;
    private String filter;
}

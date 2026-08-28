package com.soluvis.bake.api.stat.alarm.vo;

import lombok.Data;

import java.util.List;

@Data
public class MobileToAlarmRequest {
	private List<String> mobileList;
    private Long alarmId;
}

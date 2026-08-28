package com.soluvis.bake.api.stat.alarm.vo;

import lombok.Data;

import java.util.List;

@Data
public class FactorToAlarmRequest {
	private List<AlarmFactor> factorList;
    private Long alarmId;
}

package com.soluvis.bake.api.stat.alarm.vo;

import lombok.Data;

import java.util.List;

@Data
public class ObjectToAlarmRequest {
	private List<AlarmObject> objectList;
    private Long alarmId;
}

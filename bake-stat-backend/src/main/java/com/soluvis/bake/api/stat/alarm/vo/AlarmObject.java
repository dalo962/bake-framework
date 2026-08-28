package com.soluvis.bake.api.stat.alarm.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("AlarmObject")
public class AlarmObject {
    private Long alarmId;
    private Long objectId;
    private String objectName;
    private String typeName;
}

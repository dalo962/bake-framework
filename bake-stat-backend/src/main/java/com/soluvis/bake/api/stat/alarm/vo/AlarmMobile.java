package com.soluvis.bake.api.stat.alarm.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("AlarmMobile")
public class AlarmMobile {
    private Long alarmId;
    private String mobile;
}

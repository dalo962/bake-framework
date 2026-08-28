package com.soluvis.bake.api.stat.alarm.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("AlarmFactor")
public class AlarmFactor {
    private Long alarmId;
    private Long factorId;
    private Long factorCode;
    private String factorName;
}

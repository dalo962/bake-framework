package com.soluvis.bake.api.stat.alarm.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
@Alias("AlarmHistory")
public class AlarmHistory extends BaseVO {
    private Long alarmId;
    private String mobileCnt;
}

package com.soluvis.bake.api.stat.alarm.vo;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper = true)
@JsonIgnoreProperties(ignoreUnknown = true)
@Alias("AlarmInfo")
public class AlarmInfo extends BaseVO {
    private Long id;
    private String name;
    private String objectType;
    private String objectName;
    private Long objectId;
    private Long factorId;
    private Long threshold;
    private Long messageInterval;
    private String useYn;
    private String startTime;
    private String endTime;

    private Long registerMobile;
    private Long sendCnt;
}

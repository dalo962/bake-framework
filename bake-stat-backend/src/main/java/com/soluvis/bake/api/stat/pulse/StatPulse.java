package com.soluvis.bake.api.stat.pulse;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper = true)
@Alias("StatPulse")
public class StatPulse extends BaseVO {
    private Long userId;
    private Long sheetId;
    private String sheetName;
    private String sheetDescription;
    private String pageData;
}

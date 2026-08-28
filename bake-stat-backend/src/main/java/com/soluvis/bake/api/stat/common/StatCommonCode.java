package com.soluvis.bake.api.stat.common;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper = true)
@Alias("StatCommonCode")
public class StatCommonCode extends BaseVO {
	private long dbid;
	private String groupCode;
    private Long code;
    private String name;
    private String data1;
    private String data2;
    private String data3;
    private String data4;
    private Long sort;
}

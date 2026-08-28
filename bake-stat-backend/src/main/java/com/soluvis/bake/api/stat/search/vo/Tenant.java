package com.soluvis.bake.api.stat.search.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("Tenant")
public class Tenant extends BaseSimpleVO {
	private Long dbid;
    private String name;
    private String alias;
    private Long sort;
    private String state;
}

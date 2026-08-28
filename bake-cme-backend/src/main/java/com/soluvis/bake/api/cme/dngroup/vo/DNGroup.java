package com.soluvis.bake.api.cme.dngroup.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("DNGroup")
public class DNGroup extends BaseSimpleVO {
	private Long dbid;
    private Long dnTypeId;
    private Long tenantId;
    private String name;
    private String alias;
    private String state;
}

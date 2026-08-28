package com.soluvis.bake.api.cme.type;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("CType")
public class CType extends BaseSimpleVO {
    private long dbid;
	private String groupCode;
    private Long typeCode;
    private String typeName;
    private String alias;
    private Long sort;
}

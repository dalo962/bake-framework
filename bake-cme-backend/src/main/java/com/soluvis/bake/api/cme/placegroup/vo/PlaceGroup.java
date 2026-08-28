package com.soluvis.bake.api.cme.placegroup.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("PlaceGroup")
public class PlaceGroup extends BaseSimpleVO {
	private Long dbid;
    private Long tenantId;
    private String name;
    private String alias;
    private String state;
}

package com.soluvis.bake.api.cme.common.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("ObjectToObject")
public class ObjectToObject {
	private Long parentId;
    private Long childId;
}

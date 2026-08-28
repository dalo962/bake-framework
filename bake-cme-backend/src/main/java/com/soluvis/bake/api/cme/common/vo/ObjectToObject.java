package com.soluvis.bake.api.cme.common.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;

@Data
@Alias("ObjectToObject")
public class ObjectToObject {
	private Long parentId;
    private Long childId;
}

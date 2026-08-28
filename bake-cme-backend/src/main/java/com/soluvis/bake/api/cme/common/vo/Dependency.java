package com.soluvis.bake.api.cme.common.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("Dependency")
public class Dependency {
	private String name;
    private String type;
    private Long dbid;
}

package com.soluvis.bake.api.cme.common.vo;

import lombok.Data;
import org.apache.ibatis.type.Alias;

@Data
@Alias("Annex")
public class Annex {
    private Long dbid;
	private String section;
    private String key;
    private String value;
}

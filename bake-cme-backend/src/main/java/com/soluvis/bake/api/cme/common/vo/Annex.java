package com.soluvis.bake.api.cme.common.vo;

import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("Annex")
public class Annex extends BaseVO {
    private Long dbid;
	private String section;
    private String key;
    private String value;
}

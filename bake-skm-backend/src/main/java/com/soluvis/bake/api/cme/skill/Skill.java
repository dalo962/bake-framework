package com.soluvis.bake.api.cme.skill;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(of = {"dbid", "level"}, callSuper=false)
@Alias("Skill")
public class Skill extends BaseSimpleVO {
	private Long dbid;
    private Long tenantId;
    private String name;
    private Long level;
    private String alias;
    private String state;
}

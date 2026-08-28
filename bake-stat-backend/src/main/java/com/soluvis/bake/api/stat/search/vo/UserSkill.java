package com.soluvis.bake.api.stat.search.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("UserSkill")
public class UserSkill extends BaseSimpleVO {
	private Long skillId;
    private Long userId;
    private String name;
    private Long level;
}

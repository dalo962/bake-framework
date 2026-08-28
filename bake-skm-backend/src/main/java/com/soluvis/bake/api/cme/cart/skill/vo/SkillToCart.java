package com.soluvis.bake.api.cme.cart.skill.vo;

import com.soluvis.bake.core.common.vo.BaseSimpleVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("SkillToCart")
public class SkillToCart extends BaseSimpleVO {
	private Long cartDbid;
    private Long skillDbid;
    private Long skillLevel;
}

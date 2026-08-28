package com.soluvis.bake.api.cme.cart.skill.vo;

import com.soluvis.bake.api.cme.skill.Skill;
import lombok.Data;

import java.util.List;

@Data
public class SkillToCartRequest {
	private List<Skill> skillList;
    private Long cartId;
}

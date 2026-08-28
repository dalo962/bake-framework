package com.soluvis.bake.api.cme.cart.skill;

import com.soluvis.bake.api.cme.cart.skill.vo.SkillToCart;
import com.soluvis.bake.api.cme.skill.Skill;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface SkillToCartMapper {
	List<Skill> selectSkillToCartById(Long dbid);
    int insertSkillToCart(SkillToCart skillToCart, String userCd);
    int updateSkillToCart(SkillToCart skillToCart, String userCd);
    int deleteSkillToCart(SkillToCart skillToCart);
}
package com.soluvis.bake.api.cme.cart;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface SkillCartMapper {
	List<SkillCart> selectSkillCartList(SkillCart skillCart);
    SkillCart selectSkillCartById(SkillCart skillCart);
    SkillCart selectSkillCartByName(SkillCart skillCart);
	int insertSkillCart(SkillCart skillCart, String userCd);
	int updateSkillCart(SkillCart skillCart, String userCd);
	int deleteSkillCart(SkillCart skillCart, String userCd);
}
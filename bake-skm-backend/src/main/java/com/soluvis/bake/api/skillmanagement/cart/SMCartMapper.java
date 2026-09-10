package com.soluvis.bake.api.skillmanagement.cart;

import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface SMCartMapper {
    List<SMUser> selectUserList(Map<String, Object> params);

    List<SkillCart> selectDefaultCart(Long userId);
    int deleteDefaultCart(Long userId);
    int insertDefaultCart(Long userId, List<SkillCart> cartList, String userCd);
    int deleteApplyCart(Long userId);
    int insertApplyCart(Long userId, List<SkillCart> cartList, String userCd);

    int mergeDefaultCart(SMUser user, String userCd);
    int mergeApplyCart(SMUser user, String userCd);
}
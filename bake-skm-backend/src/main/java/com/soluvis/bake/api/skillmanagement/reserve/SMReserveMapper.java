package com.soluvis.bake.api.skillmanagement.reserve;

import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUserSearchRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserve;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveDetailRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveSearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface SMReserveMapper {
    List<SMReserve> selectReserveList(SMReserveSearchRequest params);
    SMReserve selectReserveById(SMReserve skillCart);
    int insertReserve(SMReserve reserve, String userCd);
    int updateReserve(SMReserve reserve, String userCd);
    int deleteReserve(SMReserve reserve, String userCd);

    List<SMUser> selectReserveDetailUser(Long reserveId);
    int insertReserveDetailUser(SMReserveDetailRequest detail, String userCd);
    int deleteReserveDetailUser(SMReserveDetailRequest detail);

    List<Skill> selectReserveDetailSkill(Long reserveId);
    int insertReserveDetailSkill(SMReserveDetailRequest detail, String userCd);
    int deleteReserveDetailSkill(SMReserveDetailRequest detail);

    List<SkillCart> selectReserveDetailCart(Long reserveId);
    int insertReserveDetailCart(SMReserveDetailRequest detail, String userCd);
    int deleteReserveDetailCart(SMReserveDetailRequest detail);

    List<SMUser> selectUserReserveAt(SMReserveRequest params);
}

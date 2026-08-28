package com.soluvis.bake.api.stat.pulse;

import com.soluvis.bake.api.stat.realtime.vo.CAgent;
import com.soluvis.bake.api.stat.realtime.vo.CSkill;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface StatPulseMapper {
    List<StatPulse> selectStatPulse(StatPulse statPulse);
    int insertStatPulse(StatPulse statPulse, String userCd);
    int updateStatPulse(StatPulse statPulse, String userCd);
    int deleteStatPulse(StatPulse statPulse, String userCd);
}
package com.soluvis.bake.api.stat.realtime;

import com.soluvis.bake.api.stat.realtime.vo.CAgent;
import com.soluvis.bake.api.stat.realtime.vo.CSkill;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface StatRealtimeMapper {
    List<CAgent> selectCAgent();
    List<CSkill> selectCSkill();
}
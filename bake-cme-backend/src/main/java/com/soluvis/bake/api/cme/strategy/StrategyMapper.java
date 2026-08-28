package com.soluvis.bake.api.cme.strategy;

import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.cme.strategy.vo.Strategy;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface StrategyMapper {
	List<Strategy> selectStrategyList(Strategy strategy, String routingPoint);
    Strategy selectStrategyById(Strategy strategy);
	int updateStrategy(Strategy strategy, String userCd);
}
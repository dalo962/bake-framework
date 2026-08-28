package com.soluvis.bake.api.viewflow.ivr;

import com.soluvis.bake.api.viewflow.ivr.vo.IvrStrategy;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ViewFlowIvrMapper {
    List<IvrStrategy> selectIvrStrategy();
    
    int insertIvrStrategy(IvrStrategy strategy, String userCd);
    int updateIvrStrategy(IvrStrategy strategy, String userCd);
	int deleteIvrStrategy(String id);
}
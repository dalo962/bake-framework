package com.soluvis.bake.api.stat.realtime;

import com.soluvis.bake.api.stat.realtime.vo.CAgent;
import com.soluvis.bake.api.stat.realtime.vo.CSkill;
import com.soluvis.bake.core.common.ResponseTemplate;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StatRealtimeService {
    private final static Logger logger = LoggerFactory.getLogger(StatRealtimeService.class);

	private final StatRealtimeMapper statRealtimeMapper;

	public ResponseTemplate searchCAgentList(){
        ResponseTemplate rt = new ResponseTemplate();

        List<CAgent> search = statRealtimeMapper.selectCAgent();
        rt.setList(search);
        return rt;
	}
    
    public ResponseTemplate searchCSkillList(){
        ResponseTemplate rt = new ResponseTemplate();

        List<CSkill> search = statRealtimeMapper.selectCSkill();
        rt.setList(search);
        return rt;
	}
}
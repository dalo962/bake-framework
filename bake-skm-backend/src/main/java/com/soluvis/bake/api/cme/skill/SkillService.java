package com.soluvis.bake.api.cme.skill;

import com.soluvis.bake.core.common.ResponseTemplate;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillService {
    private final static Logger logger = LoggerFactory.getLogger(SkillService.class);

	private final SkillMapper skillMapper;

    public ResponseTemplate searchSkillList(Skill params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> search = skillMapper.selectSkillList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<Skill> filter(List<Skill> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}

    public ResponseTemplate searchChildSkill(long parentId) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Skill> search = skillMapper.selectChildSkill(parentId);
        rt.setList(search);
        return rt;
    }
}
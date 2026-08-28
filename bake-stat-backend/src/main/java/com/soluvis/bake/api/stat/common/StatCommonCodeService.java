package com.soluvis.bake.api.stat.common;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.CommonUtils;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class StatCommonCodeService {

	private final StatCommonCodeMapper statCommonCodeMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchStatCommonCodeList(Map<String, Object> params) {
        ResponseTemplate rt = new ResponseTemplate();
        String groupCode = CommonUtils.getOrDefault(params, "groupCode", "");
        String useYn = CommonUtils.getOrDefault(params, "useYn", "");
        String filter = CommonUtils.getOrDefault(params, "filter", "");

        Map<String, Object> dbParams = new HashMap<>();
        dbParams.put("groupCode", groupCode);
        dbParams.put("useYn", useYn);

        List<StatCommonCode> list = statCommonCodeMapper.selectStatCommonCode(dbParams);

        if(StringUtils.isNotEmpty(filter)) {
        	list = filter(list, filter);
        }
        rt.setList(list);

        return rt;
    }

	public ResponseTemplate searchCodeGroupList() {
        ResponseTemplate rt = new ResponseTemplate();
        rt.setList(statCommonCodeMapper.selectCodeGroup());
		return rt;
	}

    public ResponseTemplate searchAgentStatusPrivate() {
        ResponseTemplate rt = new ResponseTemplate();
        Long userId = sessionUtils.getId();

        List<StatCommonCode> list = statCommonCodeMapper.selectAgentStatusPrivate(userId);
        rt.setList(list);
        return rt;
    }

	@Transactional
	public ResponseTemplate saveStatCommonCodeList(List<StatCommonCode> list) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
		list.forEach(c -> {
			if(Boolean.TRUE.equals(c.getDeleted())) {
				statCommonCodeMapper.deleteStatCommonCode(c);
			} else {
				statCommonCodeMapper.mergeStatCommonCode(c, userCd);
			}
		});
        return rt;
	}

	private List<StatCommonCode> filter(List<StatCommonCode> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getGroupCode() != null && item.getGroupCode().toLowerCase().contains(keyword)) ||
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getData1() != null && item.getData1().toLowerCase().contains(keyword)) ||
	            (item.getData2() != null && item.getData2().toLowerCase().contains(keyword)) ||
	            (item.getData3() != null && item.getData3().toLowerCase().contains(keyword)) ||
	            (item.getData4() != null && item.getData4().toLowerCase().contains(keyword))
	        ).toList();
	}
}

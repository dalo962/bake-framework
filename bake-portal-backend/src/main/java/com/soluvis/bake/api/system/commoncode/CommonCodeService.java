package com.soluvis.bake.api.system.commoncode;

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
public class CommonCodeService {

	private final CommonCodeMapper commonCodeMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchCommonCodeList(Map<String, Object> params) {
        ResponseTemplate rt = new ResponseTemplate();
        String groupCd = CommonUtils.getOrDefault(params, "groupCd", "");
        String useYn = CommonUtils.getOrDefault(params, "useYn", "");
        String filter = CommonUtils.getOrDefault(params, "filter", "");

        Map<String, Object> dbParams = new HashMap<>();
        dbParams.put("groupCd", groupCd);
        dbParams.put("useYn", useYn);

        List<CommonCode> list = commonCodeMapper.selectCommonCode(dbParams);

        if(StringUtils.isNotEmpty(filter)) {
        	list = filter(list, filter);
        }
        rt.setList(list);

        return rt;
    }

	public ResponseTemplate searchCodeGroupList() {
        ResponseTemplate rt = new ResponseTemplate();
        rt.setList(commonCodeMapper.selectCodeGroup());
		return rt;
	}

	@Transactional
	public ResponseTemplate saveCommonCodeList(List<CommonCode> list) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
		list.forEach(c -> {
			if(Boolean.TRUE.equals(c.getDeleted())) {
				commonCodeMapper.deleteCommonCode(c);
			} else {
				commonCodeMapper.mergeCommonCode(c, userCd);
			}
		});
        return rt;
	}

	private List<CommonCode> filter(List<CommonCode> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getGroupCd() != null && item.getGroupCd().toLowerCase().contains(keyword)) ||
	            (item.getGroupNm() != null && item.getGroupNm().toLowerCase().contains(keyword)) ||
	            (item.getCode() != null && item.getCode().toLowerCase().contains(keyword)) ||
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getRemark() != null && item.getRemark().toLowerCase().contains(keyword)) ||
	            (item.getData1() != null && item.getData1().toLowerCase().contains(keyword)) ||
	            (item.getData2() != null && item.getData2().toLowerCase().contains(keyword)) ||
	            (item.getData3() != null && item.getData3().toLowerCase().contains(keyword)) ||
	            (item.getData4() != null && item.getData4().toLowerCase().contains(keyword)) ||
	            (item.getData5() != null && item.getData5().toLowerCase().contains(keyword))
	        ).toList();
	}
}

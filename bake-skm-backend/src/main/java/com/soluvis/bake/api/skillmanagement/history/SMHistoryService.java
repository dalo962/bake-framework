package com.soluvis.bake.api.skillmanagement.history;

import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistory;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistoryDetail;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistorySearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SMHistoryService {
    private final static Logger logger = LoggerFactory.getLogger(SMHistoryService.class);

	private final SMHistoryMapper smHistoryMapper;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchHistoryList(SMHistorySearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<SMHistory> list = smHistoryMapper.selectHistoryList(params);

        if(StringUtils.isNotEmpty(params.getFilter())){
            list = filter(list, params.getFilter());
        }

        rt.setList(list);

        return rt;
	}
    private List<SMHistory> filter(List<SMHistory> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getActionType() != null && item.getActionType().toLowerCase().contains(keyword)) ||
	            (item.getObjectType() != null && item.getObjectType().toLowerCase().contains(keyword)) ||
                (item.getUserNm() != null && item.getUserNm().toLowerCase().contains(keyword)) ||
                (item.getHistoryDetail() != null && item.getHistoryDetail().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
    public ResponseTemplate saveHistory(SMHistory history, SMHistoryDetail historyDetail) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        int executeCnt = 0;
        executeCnt += smHistoryMapper.insertHistory(history, userCd);
        if(historyDetail != null) {
            historyDetail.setHistoryId(history.getId());
            historyDetail.setObjectType(history.getObjectType());
            smHistoryMapper.insertHistoryDetail(historyDetail, userCd);
        }
        rt.setExecuteCnt(executeCnt);
        return rt;
    }

    public ResponseTemplate searchHistoryDetail(Long historyId) {
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> list = smHistoryMapper.selectHistoryDetail(historyId);
        rt.setList(list);

        return rt;
	}
}
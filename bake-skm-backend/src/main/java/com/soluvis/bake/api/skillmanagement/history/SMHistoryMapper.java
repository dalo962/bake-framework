package com.soluvis.bake.api.skillmanagement.history;

import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistory;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistoryDetail;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistorySearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface SMHistoryMapper {
    List<SMHistory> selectHistoryList(SMHistorySearchRequest params);
    int insertHistory(SMHistory history, String userCd);

    List<Skill> selectHistoryDetail(Long historyId);
    int insertHistoryDetail(SMHistoryDetail historyDetail, String userCd);
}
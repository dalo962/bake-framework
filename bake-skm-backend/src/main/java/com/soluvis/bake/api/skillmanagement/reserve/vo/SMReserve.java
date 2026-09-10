package com.soluvis.bake.api.skillmanagement.reserve.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;
import java.util.List;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("SMReserve")
public class SMReserve extends BaseVO {
	private Long id;
    private String name;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm")
    private LocalDateTime reserveAt;
    private String reserveDate;
    private String reserveTime;
    private String actionType;
    private String state;
    private List<String> userIdList;
    private Long cartId;
    private List<Skill> skillList;

    private Long userCnt;
    private Long targetCnt;
}
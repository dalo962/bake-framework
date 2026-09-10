package com.soluvis.bake.api.skillmanagement.reserve.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import com.soluvis.bake.core.common.vo.BaseVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;
import java.util.List;

@Data
@EqualsAndHashCode(callSuper=false)
@Alias("SMReserveRequest")
public class SMReserveRequest extends BaseVO {
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm")
    private LocalDateTime reserveAt;
    private String actionType;
    private List<SMUser> userList;
    private List<Skill> skillList;
    private List<SkillCart> cartList;
}
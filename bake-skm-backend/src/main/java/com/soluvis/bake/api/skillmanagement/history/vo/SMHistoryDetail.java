package com.soluvis.bake.api.skillmanagement.history.vo;

import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.cme.skill.Skill;
import lombok.Data;
import org.apache.ibatis.type.Alias;

import java.util.List;

@Data
@Alias("SMHistoryDetail")
public class SMHistoryDetail {
    private Long historyId;
    private List<Skill> skillList;
    private List<SkillCart> cartList;
    private String objectType;
}

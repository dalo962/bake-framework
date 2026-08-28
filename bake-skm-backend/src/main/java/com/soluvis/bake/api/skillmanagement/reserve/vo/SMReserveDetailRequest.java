package com.soluvis.bake.api.skillmanagement.reserve.vo;

import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import lombok.Data;

import java.util.List;

@Data
public class SMReserveDetailRequest {
    private Long reserveId;
    private List<Skill> skillList;
    private List<SkillCart> cartList;
    private List<SMUser> userList;
}

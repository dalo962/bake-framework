package com.soluvis.bake.api.skillmanagement.cart;

import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import lombok.Data;

import java.util.List;

@Data
public class SMCartRequest {
	private List<SkillCart> cartList;
    private List<SMUser> userList;
}

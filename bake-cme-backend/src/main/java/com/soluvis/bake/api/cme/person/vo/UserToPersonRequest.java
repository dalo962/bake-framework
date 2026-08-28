package com.soluvis.bake.api.cme.person.vo;

import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.system.user.User;
import lombok.Data;

import java.util.List;

@Data
public class UserToPersonRequest {
	private List<User> userList;
    private Long personId;
}

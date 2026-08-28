package com.soluvis.bake.api.stat.search.vo;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.soluvis.bake.api.system.user.vo.User;
import lombok.Data;

import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SkillSearchRequest {
    List<User> userList;
    List<Long> skillOrgIdList;
}

package com.soluvis.bake.api.system.user.vo;

import lombok.Data;

import java.util.List;

@Data
public class UserSearchRequest {
    Long id;
    String userCd;
    List<Long> orgIdList;
    String filter;
    boolean hasOrg;
}

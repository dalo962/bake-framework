package com.soluvis.bake.api.system.user;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserService {

	private static final Logger logger = LoggerFactory.getLogger(UserService.class);

	private final UserMapper userMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchUserList(List<Long> orgIdList, String filter) {
        ResponseTemplate rt = new ResponseTemplate();

        Map<String,Object> dbParams = new HashMap<>();
        dbParams.put("orgIdList", orgIdList);

        List<User> list = userMapper.selectUser(dbParams);

        if(StringUtils.isNotEmpty(filter)) {
        	list = filter(list, filter);
        }
        rt.setList(list);
        return rt;
    }

	public ResponseTemplate searchUser(Long userId) {
        ResponseTemplate rt = new ResponseTemplate();

        Map<String,Object> dbParams = new HashMap<>();
        dbParams.put("userId", userId);

		List<User> list = userMapper.selectUser(dbParams);

        User user;
		if(!list.isEmpty()) {
			user = list.getFirst();
		} else {
            user = new User();
        }

        rt.setList(List.of(user));
        return rt;
	}

	private List<User> filter(List<User> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getUserCd() != null && item.getUserCd().toLowerCase().contains(keyword)) ||
	            (item.getUserNm() != null && item.getUserNm().toLowerCase().contains(keyword))
	        ).toList();
	}
}

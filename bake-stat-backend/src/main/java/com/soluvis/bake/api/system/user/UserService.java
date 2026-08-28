package com.soluvis.bake.api.system.user;

import com.soluvis.bake.api.system.user.vo.User;
import com.soluvis.bake.api.system.user.vo.UserSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

	private static final Logger logger = LoggerFactory.getLogger(UserService.class);

	private final UserMapper userMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchUserList(UserSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<User> list = userMapper.selectUser(params);
        logger.info("{}",  list);

        if(StringUtils.isNotEmpty(params.getFilter())) {
        	list = filter(list, params.getFilter());
        }
        rt.setList(list);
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

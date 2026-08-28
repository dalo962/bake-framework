package com.soluvis.bake.api.stat.setting;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserSettingService {

    private final static Logger logger = LoggerFactory.getLogger(UserSettingService.class);

	private final UserSettingMapper userSettingMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchAgentStatusColorList() {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        Long userId = sessionUtils.getId();

        UserSetting userSetting = new UserSetting();
        userSetting.setUserId(userId);
        userSetting.setGroupCode("AGENT_STATUS_COLOR");
        List<UserSetting> list = userSettingMapper.selectUserSetting(userSetting);

        if(list.isEmpty()){
            logger.info("Initialize agent status color for: {}", userCd);
            userSettingMapper.insertInitializeUserSettingColor(userSetting, userCd);
            list = userSettingMapper.selectUserSetting(userSetting);
        }
        rt.setList(list);

        return rt;
    }

    public ResponseTemplate searchAgentStatusThresholdList() {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        Long userId = sessionUtils.getId();

        UserSetting userSetting = new UserSetting();
        userSetting.setUserId(userId);
        userSetting.setGroupCode("AGENT_STATUS_THRESHOLD");
        List<UserSetting> list = userSettingMapper.selectUserSetting(userSetting);

        if(list.isEmpty()){
            logger.info("Initialize agent status threshold for: {}", userCd);
            userSettingMapper.insertInitializeUserSettingThreshold(userSetting, userCd);
            list = userSettingMapper.selectUserSetting(userSetting);
        }
        rt.setList(list);

        return rt;
    }

	@Transactional
	public ResponseTemplate saveAgentStatusList(List<UserSetting> list) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
		list.forEach(n -> {
            if(Boolean.TRUE.equals(n.getModified())) {
                userSettingMapper.updateUserSetting(n, userCd);
            }
		});
        return rt;
	}
}

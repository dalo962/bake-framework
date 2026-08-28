package com.soluvis.bake.api.stat.setting;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface UserSettingMapper {
    List<UserSetting> selectUserSetting(UserSetting userSetting);
    int insertInitializeUserSettingColor(UserSetting userSetting, String userCd);
    int insertInitializeUserSettingThreshold(UserSetting userSetting, String userCd);
	int updateUserSetting(UserSetting userSetting, String userCd);

    int deleteUserSetting(UserSetting userSetting);
}

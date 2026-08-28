package com.soluvis.bake.api.system.application;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ApplicationMapper {
	List<Application> selectApplicationList(Application application);
    List<Application> selectApplicationExcludeList(Long userId);
    Application selectApplicationById(Application application);
    Application selectApplicationByName(Application application);
    List<Application> selectOwnApplicationList(Long userId);
	int insertApplication(Application application, String userCd);
	int updateApplication(Application application, String userCd);
	int deleteApplication(Application application, String userCd);
}
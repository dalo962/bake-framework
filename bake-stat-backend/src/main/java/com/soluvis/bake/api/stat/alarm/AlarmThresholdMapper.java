package com.soluvis.bake.api.stat.alarm;

import com.soluvis.bake.api.stat.alarm.vo.*;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface AlarmThresholdMapper {
	List<AlarmInfo> selectAlarmInfoList(AlarmInfo alarmInfo);
    AlarmInfo selectAlarmInfoById(AlarmInfo alarmInfo);

	int insertAlarmInfo(AlarmInfo alarmInfo, String userCd);
	int updateAlarmInfo(AlarmInfo alarmInfo, String userCd);
	int deleteAlarmInfo(AlarmInfo alarmInfo, String userCd);

    List<AlarmObject> selectObjectToAlarm(Long alarmId);
    int insertObjectToAlarm(AlarmObject alarmObject, String userCd);
    int deleteObjectToAlarm(AlarmObject alarmObject);

    List<AlarmMobile> selectMobileToAlarm(Long alarmId);
    int insertMobileToAlarm(AlarmMobile alarmMobile, String userCd);
    int deleteMobileToAlarm(AlarmMobile alarmMobile);

    List<AlarmHistory> selectAlarmHistory(Long alarmId);
    int insertAlarmHistory(AlarmHistory alarmHistory);
}
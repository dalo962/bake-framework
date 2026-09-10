package com.soluvis.bake.api.stat.alarm;

import com.soluvis.bake.api.stat.alarm.vo.*;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface AlarmThresholdMapper {
	List<AlarmInfo> selectAlarmInfoList(AlarmInfo alarmInfo);
    AlarmInfo selectAlarmInfoById(AlarmInfo alarmInfo);
    AlarmInfo selectAlarmInfoByName(AlarmInfo alarmInfo);

	int insertAlarmInfo(AlarmInfo alarmInfo, String userCd);
	int updateAlarmInfo(AlarmInfo alarmInfo, String userCd);
	int deleteAlarmInfo(AlarmInfo alarmInfo, String userCd);

    List<AlarmObject> selectObjectToAlarm(Long alarmId);
    int insertObjectToAlarm(AlarmObject AlarmObject, String userCd);
    int deleteObjectToAlarm(AlarmObject AlarmObject);

    List<AlarmFactor> selectFactorToAlarm(Long alarmId);
    int insertFactorToAlarm(AlarmFactor AlarmFactor, String userCd);
    int deleteFactorToAlarm(AlarmFactor AlarmFactor);

    List<AlarmMobile> selectMobileToAlarm(Long alarmId);
    int insertMobileToAlarm(AlarmMobile AlarmMobile, String userCd);
    int deleteMobileToAlarm(AlarmMobile AlarmMobile);

    List<AlarmHistory> selectAlarmHistory(Long alarmId);
    int insertAlarmHistory(AlarmHistory AlarmHistory);
}
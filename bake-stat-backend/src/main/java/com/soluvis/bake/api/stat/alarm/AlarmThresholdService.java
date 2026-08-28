package com.soluvis.bake.api.stat.alarm;

import com.soluvis.bake.api.stat.alarm.vo.*;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class AlarmThresholdService {
    private final static Logger logger = LoggerFactory.getLogger(AlarmThresholdService.class);

	private final AlarmThresholdMapper alarmThresholdMapper;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchAlarmThresholdList(AlarmInfo params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<AlarmInfo> search = alarmThresholdMapper.selectAlarmInfoList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<AlarmInfo> filter(List<AlarmInfo> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchAlarmThreshold(AlarmInfo params){
        ResponseTemplate rt = new ResponseTemplate();
        AlarmInfo search = alarmThresholdMapper.selectAlarmInfoById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
	public ResponseTemplate addAlarmThreshold(AlarmInfo params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        AlarmInfo search = alarmThresholdMapper.selectAlarmInfoByName(params);

        if(search == null){
            int executeCnt = alarmThresholdMapper.insertAlarmInfo(params, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 이름입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateAlarmThreshold(AlarmInfo params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        AlarmInfo search = alarmThresholdMapper.selectAlarmInfoByName(params);

        if(search != null && !Objects.equals(search.getId(), params.getId())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 이름입니다.");
            rt.setDetailMsg("ID:"+search.getId()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = alarmThresholdMapper.updateAlarmInfo(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1) {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 AlarmInfo가 없습니다.");
            rt.setDetailMsg("name:"+params.getName());
            return rt;
        }

		return rt;
	}

    @Transactional
    public ResponseTemplate removeAlarmThreshold(List<AlarmInfo> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        int executeCnt = 0;
        for (AlarmInfo dnGroup : params) {
            executeCnt += alarmThresholdMapper.deleteAlarmInfo(dnGroup, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        if(params.size() != executeCnt) {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("some");
            rt.setResponseMessage("일부를 제외하고 삭제가 완료되었습니다.");
            rt.setDetailMsg("요청:"+params.size()+" 실행:"+executeCnt);
        }

		return rt;
	}

    public ResponseTemplate searchObjectToAlarmThreshold(long id){
        ResponseTemplate rt = new ResponseTemplate();
        List<AlarmObject> search = alarmThresholdMapper.selectObjectToAlarm(id);
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addObjectToAlarmThreshold(ObjectToAlarmRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<AlarmObject> objectList = params.getObjectList();
        long alarmId = params.getAlarmId();

        AlarmObject alarmObject = new AlarmObject();
        alarmObject.setAlarmId(alarmId);
        alarmThresholdMapper.deleteObjectToAlarm(alarmObject);

        int executeCnt = 0;
        for (AlarmObject object : objectList) {
            object.setAlarmId(alarmId);
            executeCnt += alarmThresholdMapper.insertObjectToAlarm(object, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeObjectToAlarmThreshold(ObjectToAlarmRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<AlarmObject> objectList = params.getObjectList();
        long alarmId = params.getAlarmId();

        int executeCnt = 0;
        for (AlarmObject object : objectList) {
            object.setAlarmId(alarmId);
            executeCnt += alarmThresholdMapper.deleteObjectToAlarm(object);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchFactorToAlarmThreshold(long id){
        ResponseTemplate rt = new ResponseTemplate();
        List<AlarmFactor> search = alarmThresholdMapper.selectFactorToAlarm(id);
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addFactorToAlarmThreshold(FactorToAlarmRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<AlarmFactor> factorList = params.getFactorList();
        long alarmId = params.getAlarmId();

        AlarmFactor alarmFactor = new AlarmFactor();
        alarmFactor.setAlarmId(alarmId);
        alarmThresholdMapper.deleteFactorToAlarm(alarmFactor);

        int executeCnt = 0;
        for (AlarmFactor factor : factorList) {
            factor.setAlarmId(alarmId);
            executeCnt += alarmThresholdMapper.insertFactorToAlarm(factor, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeFactorToAlarmThreshold(FactorToAlarmRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<AlarmFactor> factorList = params.getFactorList();
        long alarmId = params.getAlarmId();

        int executeCnt = 0;
        for (AlarmFactor factor : factorList) {
            factor.setAlarmId(alarmId);
            executeCnt += alarmThresholdMapper.deleteFactorToAlarm(factor);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchMobileToAlarmThreshold(long id){
        ResponseTemplate rt = new ResponseTemplate();
        List<AlarmMobile> search = alarmThresholdMapper.selectMobileToAlarm(id);
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addMobileToAlarmThreshold(MobileToAlarmRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<String> mobileList = params.getMobileList();
        long alarmId = params.getAlarmId();

        int executeCnt = 0;
        for (String mobile : mobileList) {
            AlarmMobile alarmMobile = new AlarmMobile();
            alarmMobile.setAlarmId(alarmId);
            alarmMobile.setMobile(mobile);
            executeCnt += alarmThresholdMapper.insertMobileToAlarm(alarmMobile, userCd);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeMobileToAlarmThreshold(MobileToAlarmRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<String> mobileList = params.getMobileList();
        long alarmId = params.getAlarmId();

        int executeCnt = 0;
        for (String mobile : mobileList) {
            AlarmMobile alarmMobile = new AlarmMobile();
            alarmMobile.setAlarmId(alarmId);
            alarmMobile.setMobile(mobile);
            executeCnt += alarmThresholdMapper.deleteMobileToAlarm(alarmMobile);
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchAlarmThresholdHistory(long id){
        ResponseTemplate rt = new ResponseTemplate();
        List<AlarmHistory> search = alarmThresholdMapper.selectAlarmHistory(id);
        rt.setList(search);
        return rt;
	}
}
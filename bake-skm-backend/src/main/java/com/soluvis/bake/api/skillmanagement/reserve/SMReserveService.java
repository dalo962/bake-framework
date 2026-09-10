package com.soluvis.bake.api.skillmanagement.reserve;

import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUserSearchRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserve;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveDetailRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SMReserveService {
    private final static Logger logger = LoggerFactory.getLogger(SMReserveService.class);

	private final SMReserveMapper smReserveMapper;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchSMReserveList(SMReserveSearchRequest params){
        ResponseTemplate rt = new ResponseTemplate();

        List<SMReserve> search = smReserveMapper.selectReserveList(params);

        if(StringUtils.isNotEmpty(params.getFilter())){
            rt.setList(filter(search, params.getFilter()));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchSMReserve(SMReserve params){
        ResponseTemplate rt = new ResponseTemplate();
        SMReserve search = smReserveMapper.selectReserveById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<SMReserve> filter(List<SMReserve> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getActionType() != null && item.getActionType().toLowerCase().contains(keyword)) ||
	            (item.getState() != null && item.getState().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addSMReserve(SMReserve params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

//        SMReserve search = smReserveMapper.selectSMReserveByName(params);
//        // 해당 예약 시간에 다른데에 예약 된 상담사가 있는지 확인
//
//        if(search == null){
            int executeCnt = smReserveMapper.insertReserve(params, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
//        } else {
//            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
//            rt.setResponseCode("duplicated");
//            rt.setResponseMessage("이미 존재하는 SMReserve입니다.");
//            rt.setDetailMsg("name:"+params.getName());
//        }
		return rt;
	}

    @Transactional
	public ResponseTemplate addSMReserveDirect(SMReserveRequest params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        List<SMUser> searchUser = smReserveMapper.selectUserReserveAt(params);
        // 해당 예약 시간에 다른데에 예약 된 상담사가 있는지 확인

        if(searchUser.isEmpty()){
            SMReserve smReserve = new SMReserve();
            smReserve.setActionType(params.getActionType());
            smReserve.setReserveAt(params.getReserveAt());
            int executeCnt = smReserveMapper.insertReserve(smReserve, userCd);

            SMReserveDetailRequest smReserveDetailRequest = new SMReserveDetailRequest();
            smReserveDetailRequest.setReserveId(smReserve.getId());
            smReserveDetailRequest.setUserList(params.getUserList());
            saveReserveDetailUser(smReserveDetailRequest);

            if(params.getActionType().contains("SKILL")) {
                smReserveDetailRequest.setSkillList(params.getSkillList());
                saveReserveDetailSkill(smReserveDetailRequest);
            } else {
                smReserveDetailRequest.setCartList(params.getCartList());
                saveReserveDetailCart(smReserveDetailRequest);
            }

            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("해당 시간에 이미 예약되어있는 상담사가 있습니다.");
            rt.setDetailMsg("list:"+searchUser.stream().map(SMUser::getUserNm).collect(Collectors.joining(", ")));
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateSMReserve(SMReserve params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

//        SMReserve search = smReserveMapper.selectSMReserveByName(params);
//        // 해당 예약 시간에 다른데에 예약 된 상담사가 있는지 확인
//
//        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
//            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
//            rt.setResponseCode("duplicated");
//            rt.setResponseMessage("이미 이름이 존재하는 SMReserve입니다.");
//            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
//            return rt;
//        }

        int executeCnt = smReserveMapper.updateReserve(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 예약이 없습니다.");
            return rt;
        }

		return rt;
	}

    @Transactional
    public ResponseTemplate removeSMReserve(List<SMReserve> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        int executeCnt = 0;
        for (SMReserve skillReserve : params) {
            executeCnt += smReserveMapper.deleteReserve(skillReserve, userCd);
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

    public ResponseTemplate searchReserveDetailUser(Long reserveId) {
        ResponseTemplate rt = new ResponseTemplate();

        List<SMUser> list = smReserveMapper.selectReserveDetailUser(reserveId);

        rt.setList(list);

        return rt;
	}
    @Transactional
    public ResponseTemplate saveReserveDetailUser(SMReserveDetailRequest params) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        smReserveMapper.deleteReserveDetailUser(params);
        if(params.getUserList() != null && !params.getUserList().isEmpty()) {
            int executeCnt =  smReserveMapper.insertReserveDetailUser(params, userCd);
            rt.setExecuteCnt(executeCnt);
        }
        return rt;
    }

    public ResponseTemplate searchReserveDetailSkill(Long reserveId) {
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> list = smReserveMapper.selectReserveDetailSkill(reserveId);

        rt.setList(list);

        return rt;
	}
    @Transactional
    public ResponseTemplate saveReserveDetailSkill(SMReserveDetailRequest params) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        smReserveMapper.deleteReserveDetailSkill(params);
        if(params.getSkillList() != null && !params.getSkillList().isEmpty()) {
            int executeCnt =  smReserveMapper.insertReserveDetailSkill(params, userCd);
            rt.setExecuteCnt(executeCnt);
        }
        return rt;
    }

    public ResponseTemplate searchReserveDetailCart(Long reserveId) {
        ResponseTemplate rt = new ResponseTemplate();

        List<SkillCart> list = smReserveMapper.selectReserveDetailCart(reserveId);

        rt.setList(list);

        return rt;
	}
    @Transactional
    public ResponseTemplate saveReserveDetailCart(SMReserveDetailRequest params) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        smReserveMapper.deleteReserveDetailCart(params);
        logger.info("{}", params);
         if(params.getCartList() != null && !params.getCartList().isEmpty()) {
            int executeCnt =  smReserveMapper.insertReserveDetailCart(params, userCd);
            rt.setExecuteCnt(executeCnt);
        }
        return rt;
    }
}
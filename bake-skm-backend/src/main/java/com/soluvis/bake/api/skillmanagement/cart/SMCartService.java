package com.soluvis.bake.api.skillmanagement.cart;

import com.soluvis.bake.api.cme.cart.skill.SkillToCartService;
import com.soluvis.bake.api.cme.person.PersonService;
import com.soluvis.bake.api.cme.person.vo.SkillToPersonRequest;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUser;
import com.soluvis.bake.api.skillmanagement.history.SMHistoryService;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistory;
import com.soluvis.bake.api.skillmanagement.history.vo.SMHistoryDetail;
import com.soluvis.bake.api.skillmanagement.common.vo.SMUserSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SMCartService {
    private final static Logger logger = LoggerFactory.getLogger(SMCartService.class);

    private final PersonService personService;
    private final SkillToCartService  skillToCartService;
	private final SMCartMapper smCartMapper;
    private final SMHistoryService smHistoryService;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchUserList(SMUserSearchRequest params) {
        ResponseTemplate rt = new ResponseTemplate();

        Map<String,Object> dbParams = new HashMap<>();
        dbParams.put("orgIdList", params.getOrgIdList());

        List<SMUser> list = smCartMapper.selectUserList(dbParams);

        if(StringUtils.isNotEmpty(params.getFilter())){
            list = userFilter(list, params.getFilter());
        }

        rt.setList(list);

        return rt;
	}
    private List<SMUser> userFilter(List<SMUser> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getUserCd() != null && item.getUserCd().toLowerCase().contains(keyword)) ||
	            (item.getUserNm() != null && item.getUserNm().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addDefaultCart(SMCartRequest cartRequest) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        Long cartId = cartRequest.getCartId();

        SMHistory history = new SMHistory();
        history.setOrderedAt(LocalDateTime.now());
        history.setActionType("대표카트등록");
        history.setCartId(cartId);



        int excuteCnt = 0;
        for (SMUser user : cartRequest.getUserList()) {
            user.setDefaultCartId(cartId);
            excuteCnt += smCartMapper.mergeDefaultCart(user, userCd);

            history.setUserId(user.getId());
            smHistoryService.saveHistory(history, null);
        }
        rt.setExecuteCnt(excuteCnt);

        return rt;
	}

    @Transactional
	public ResponseTemplate recoveryDefaultCart(SMCartRequest cartRequest) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();

        SMHistory history = new SMHistory();
        history.setOrderedAt(LocalDateTime.now());
        history.setActionType("대표카트원복");

        int excuteCnt = 0;
        for (SMUser user : cartRequest.getUserList()) {
            List<Skill> skillList = skillToCartService.searchSkillToCart(user.getDefaultCartId()).getList()
                .stream()
                .map(n->(Skill)n)
                .toList();

            SkillToPersonRequest req = new SkillToPersonRequest();
            req.setPersonId(user.getPersonId());
            req.setSkillList(skillList);
            personService.removeSkillToPersonAll(req);
            personService.addSkillToPerson(req);

            user.setApplyCartId(user.getDefaultCartId());
            excuteCnt += smCartMapper.mergeApplyCart(user, userCd);

            history.setCartId(user.getDefaultCartId());
            history.setUserId(user.getId());
            SMHistoryDetail historyDetail = new SMHistoryDetail();
            historyDetail.setSkillList(skillList);
            smHistoryService.saveHistory(history, historyDetail);
        }
        rt.setExecuteCnt(excuteCnt);

        return rt;
	}

    @Transactional
	public ResponseTemplate addApplyCart(SMCartRequest cartRequest) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();

        SMHistory history = new SMHistory();
        history.setOrderedAt(LocalDateTime.now());
        history.setActionType("카트부여");
        history.setCartId(cartRequest.getCartId());
        SMHistoryDetail historyDetail = new SMHistoryDetail();


        List<Skill> skillList = skillToCartService.searchSkillToCart(cartRequest.getCartId()).getList()
                .stream()
                .map(n->(Skill)n)
                .toList();

        historyDetail.setSkillList(skillList);

        int excuteCnt = 0;
        for (SMUser user : cartRequest.getUserList()) {
            SkillToPersonRequest req = new SkillToPersonRequest();
            req.setPersonId(user.getPersonId());
            req.setSkillList(skillList);

            personService.removeSkillToPersonAll(req);
            personService.addSkillToPerson(req);

            user.setApplyCartId(cartRequest.getCartId());
            excuteCnt += smCartMapper.mergeApplyCart(user, userCd);

            history.setUserId(user.getId());
            smHistoryService.saveHistory(history, historyDetail);
        }
        rt.setExecuteCnt(excuteCnt);

        return rt;
	}
}
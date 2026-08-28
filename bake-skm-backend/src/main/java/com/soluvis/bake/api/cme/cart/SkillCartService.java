package com.soluvis.bake.api.cme.cart;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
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
public class SkillCartService {
    private final static Logger logger = LoggerFactory.getLogger(SkillCartService.class);

	private final SkillCartMapper skillCartMapper;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchSkillCartList(SkillCart params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<SkillCart> search = skillCartMapper.selectSkillCartList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchSkillCart(SkillCart params){
        ResponseTemplate rt = new ResponseTemplate();
        SkillCart search = skillCartMapper.selectSkillCartById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<SkillCart> filter(List<SkillCart> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}

    @Transactional
	public ResponseTemplate addSkillCart(SkillCart params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        SkillCart search = skillCartMapper.selectSkillCartByName(params);

        if(search == null){
            int executeCnt = skillCartMapper.insertSkillCart(params, userCd);
            logger.info("SkillCart {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Skill Cart");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 SkillCart입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateSkillCart(SkillCart params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        SkillCart search = skillCartMapper.selectSkillCartByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 SkillCart입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = skillCartMapper.updateSkillCart(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 SkillCart가 없습니다.");
            rt.setDetailMsg("name:"+params.getName());
            return rt;
        }

        Obj obj = new Obj();
        obj.setDbid(params.getDbid());
        obj.setName(params.getName());
        commonService.saveObject(obj, userCd);

		return rt;
	}

    @Transactional
    public ResponseTemplate removeSkillCart(List<SkillCart> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (SkillCart skillCart : params) {
            if(commonService.checkDependency(skillCart.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(skillCart.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (SkillCart skillCart : params) {
            executeCnt += skillCartMapper.deleteSkillCart(skillCart, userCd);

            Obj obj = new Obj();
            obj.setDbid(skillCart.getDbid());
            commonService.removeObject(obj, userCd);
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
}
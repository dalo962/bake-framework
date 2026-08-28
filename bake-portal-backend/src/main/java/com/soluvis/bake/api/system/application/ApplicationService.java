package com.soluvis.bake.api.system.application;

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
public class ApplicationService {
    private final static Logger logger = LoggerFactory.getLogger(ApplicationService.class);

	private final ApplicationMapper applicationMapper;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchApplicationList(Application params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Application> search = applicationMapper.selectApplicationList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchApplicationExcludeList(Long userId, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Application> search = applicationMapper.selectApplicationExcludeList(userId);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    public ResponseTemplate searchApplication(Application params){
        ResponseTemplate rt = new ResponseTemplate();
        Application search = applicationMapper.selectApplicationById(params);

        rt.setList(List.of(search));
        return rt;
	}
    private List<Application> filter(List<Application> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getDisplay() != null && item.getDisplay().toLowerCase().contains(keyword)) ||
                (item.getDescription() != null && item.getDescription().toLowerCase().contains(keyword)) ||
                (item.getTooltip() != null && item.getTooltip().toLowerCase().contains(keyword)) ||
                (item.getUrl() != null && item.getUrl().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchOwnApplicationList(){
        Long userId = sessionUtils.getId();
        ResponseTemplate rt = new ResponseTemplate();

        List<Application> search = applicationMapper.selectOwnApplicationList(userId);
        rt.setList(search);
        return rt;
	}

    @Transactional
	public ResponseTemplate addApplication(Application params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Application search = applicationMapper.selectApplicationByName(params);

        if(search == null){
            int executeCnt = applicationMapper.insertApplication(params, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 Application입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateApplication(Application params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Application search = applicationMapper.selectApplicationByName(params);

        if(search != null && !Objects.equals(search.getId(), params.getId())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 Application입니다.");
            rt.setDetailMsg("dbid:"+search.getId()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = applicationMapper.updateApplication(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 Application가 없습니다.");
            rt.setDetailMsg("name:"+params.getName());
            return rt;
        }

		return rt;
	}

    @Transactional
    public ResponseTemplate removeApplication(List<Application> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        int executeCnt = 0;
        for (Application application : params) {
            executeCnt += applicationMapper.deleteApplication(application, userCd);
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
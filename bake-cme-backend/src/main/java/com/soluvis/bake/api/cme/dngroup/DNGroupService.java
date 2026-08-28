package com.soluvis.bake.api.cme.dngroup;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.dn.DNService;
import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.api.cme.dngroup.vo.DNGroup;
import com.soluvis.bake.api.cme.dngroup.vo.DNToDNGroupRequest;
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
public class DNGroupService {
    private final static Logger logger = LoggerFactory.getLogger(DNGroupService.class);

	private final DNGroupMapper dnGroupMapper;
    private final DNService dnService;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchDNGroupList(DNGroup params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<DNGroup> search = dnGroupMapper.selectDNGroupList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<DNGroup> filter(List<DNGroup> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchDNGroup(DNGroup params){
        ResponseTemplate rt = new ResponseTemplate();
        DNGroup search = dnGroupMapper.selectDNGroupById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
	public ResponseTemplate addDNGroup(DNGroup params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        DNGroup search = dnGroupMapper.selectDNGroupByName(params);

        if(search == null){
            int executeCnt = dnGroupMapper.insertDNGroup(params, userCd);
            logger.info("DNGroup {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("DN Group");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 DNGroup입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updateDNGroup(DNGroup params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        DNGroup search = dnGroupMapper.selectDNGroupByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 DNGroup입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = dnGroupMapper.updateDNGroup(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 DNGroup가 없습니다.");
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
    public ResponseTemplate removeDNGroup(List<DNGroup> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (DNGroup dnGroup : params) {
            if(commonService.checkDependency(dnGroup.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(dnGroup.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (DNGroup dnGroup : params) {
            executeCnt += dnGroupMapper.deleteDNGroup(dnGroup, userCd);

            Obj obj = new Obj();
            obj.setDbid(dnGroup.getDbid());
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

    public ResponseTemplate searchDNGroupDN(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<DN> search = dnService.searchChildDN(dbid).getList().stream()
                .map(DN.class::cast)
                .toList();
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addDNToDNGroup(DNToDNGroupRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<DN> dnList = params.getDnList();
        long dnGroupId = params.getDnGroupId();

        int executeCnt = 0;
        for (DN dn : dnList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(dnGroupId);
            oto.setChildId(dn.getDbid());
            executeCnt += commonService.saveObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeDNToDNGroup(DNToDNGroupRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<DN> dnList = params.getDnList();
        long dnGroupId = params.getDnGroupId();

        int executeCnt = 0;
        for (DN dn : dnList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(dnGroupId);
            oto.setChildId(dn.getDbid());
            executeCnt += commonService.removeObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}
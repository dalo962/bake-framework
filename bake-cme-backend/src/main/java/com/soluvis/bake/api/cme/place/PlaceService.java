package com.soluvis.bake.api.cme.place;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.dn.DNService;
import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.api.cme.place.vo.DNToPlaceRequest;
import com.soluvis.bake.api.cme.place.vo.Place;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PlaceService {
    private final static Logger logger = LoggerFactory.getLogger(PlaceService.class);

	private final PlaceMapper placeMapper;
    private final DNService dnService;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchPlaceList(Place params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<Place> search = placeMapper.selectPlaceList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<Place> filter(List<Place> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchPlace(Place params){
        ResponseTemplate rt = new ResponseTemplate();
        Place search = placeMapper.selectPlaceById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
	public ResponseTemplate addPlace(Place params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Place search = placeMapper.selectPlaceByName(params);

        if(search == null){
            int executeCnt = placeMapper.insertPlace(params, userCd);
            logger.info("Place {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Place");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 Place입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updatePlace(Place params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        Place search = placeMapper.selectPlaceByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 Place입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = placeMapper.updatePlace(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 Place가 없습니다.");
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
    public ResponseTemplate removePlace(List<Place> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (Place place : params) {
            if(commonService.checkDependency(place.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(place.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (Place place : params) {
            executeCnt += placeMapper.deletePlace(place, userCd);

            Obj obj = new Obj();
            obj.setDbid(place.getDbid());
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

    public ResponseTemplate searchPlaceDN(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<DN> search = dnService.searchChildDN(dbid).getList().stream()
                .map(DN.class::cast)
                .toList();
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addDNToPlace(DNToPlaceRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<DN> dnList = params.getDnList();
        long placeId = params.getPlaceId();

        int executeCnt = 0;
        for (DN dn : dnList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(placeId);
            oto.setChildId(dn.getDbid());
            executeCnt += commonService.saveObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeDNToPlace(DNToPlaceRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<DN> dnList = params.getDnList();
        long placeId = params.getPlaceId();

        int executeCnt = 0;
        for (DN dn : dnList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(placeId);
            oto.setChildId(dn.getDbid());
            executeCnt += commonService.removeObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchChildPlace(long parentId) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Place> search = placeMapper.selectChildPlace(parentId);
        rt.setList(search);
        return rt;
    }
}
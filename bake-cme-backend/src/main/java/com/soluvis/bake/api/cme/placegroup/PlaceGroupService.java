package com.soluvis.bake.api.cme.placegroup;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.place.PlaceService;
import com.soluvis.bake.api.cme.place.vo.Place;
import com.soluvis.bake.api.cme.placegroup.vo.PlaceGroup;
import com.soluvis.bake.api.cme.placegroup.vo.PlaceToPlaceGroupRequest;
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
public class PlaceGroupService {
    private final static Logger logger = LoggerFactory.getLogger(PlaceGroupService.class);

	private final PlaceGroupMapper placeGroupMapper;
    private final PlaceService placeService;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchPlaceGroupList(PlaceGroup params, String filter){
        ResponseTemplate rt = new ResponseTemplate();

        List<PlaceGroup> search = placeGroupMapper.selectPlaceGroupList(params);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<PlaceGroup> filter(List<PlaceGroup> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchPlaceGroup(PlaceGroup params){
        ResponseTemplate rt = new ResponseTemplate();
        PlaceGroup search = placeGroupMapper.selectPlaceGroupById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
	public ResponseTemplate addPlaceGroup(PlaceGroup params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        PlaceGroup search = placeGroupMapper.selectPlaceGroupByName(params);

        if(search == null){
            int executeCnt = placeGroupMapper.insertPlaceGroup(params, userCd);
            logger.info("PlaceGroup {}", params);
            Obj obj = new Obj();
            obj.setDbid(params.getDbid());
            obj.setTypeName("Place Group");
            obj.setName(params.getName());
            commonService.saveObject(obj, userCd);
            rt.setExecuteCnt(executeCnt);
            rt.setList(List.of(params));
        } else {
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 존재하는 PlaceGroup입니다.");
            rt.setDetailMsg("name:"+params.getName());
        }
		return rt;
	}

    @Transactional
    public ResponseTemplate updatePlaceGroup(PlaceGroup params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        PlaceGroup search = placeGroupMapper.selectPlaceGroupByName(params);

        if(search != null && !Objects.equals(search.getDbid(), params.getDbid())){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("duplicated");
            rt.setResponseMessage("이미 이름이 존재하는 PlaceGroup입니다.");
            rt.setDetailMsg("dbid:"+search.getDbid()+" name:"+params.getName());
            return rt;
        }

        int executeCnt = placeGroupMapper.updatePlaceGroup(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 PlaceGroup가 없습니다.");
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
    public ResponseTemplate removePlaceGroup(List<PlaceGroup> params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        for (PlaceGroup placeGroup : params) {
            if(commonService.checkDependency(placeGroup.getDbid())){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 삭제해 주시기 바랍니다.");
                rt.setDetailMsg(placeGroup.getName());
                return rt;
            }
        }

        int executeCnt = 0;
        for (PlaceGroup placeGroup : params) {
            executeCnt += placeGroupMapper.deletePlaceGroup(placeGroup, userCd);

            Obj obj = new Obj();
            obj.setDbid(placeGroup.getDbid());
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

    public ResponseTemplate searchPlaceGroupPlace(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<Place> search = placeService.searchChildPlace(dbid).getList().stream()
                .map(Place.class::cast)
                .toList();
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addPlaceToPlaceGroup(PlaceToPlaceGroupRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Place> placeList = params.getPlaceList();
        long placeGroupId = params.getPlaceGroupId();

        int executeCnt = 0;
        for (Place place : placeList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(placeGroupId);
            oto.setChildId(place.getDbid());
            executeCnt += commonService.saveObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removePlaceToPlaceGroup(PlaceToPlaceGroupRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Place> placeList = params.getPlaceList();
        long placeGroupId = params.getPlaceGroupId();

        int executeCnt = 0;
        for (Place place : placeList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(placeGroupId);
            oto.setChildId(place.getDbid());
            executeCnt += commonService.removeObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}
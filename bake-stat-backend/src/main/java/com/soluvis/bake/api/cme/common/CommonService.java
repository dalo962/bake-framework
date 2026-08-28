package com.soluvis.bake.api.cme.common;

import com.soluvis.bake.api.cme.common.vo.*;
import com.soluvis.bake.api.cme.type.CType;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommonService {

    private final CommonMapper commonMapper;
    private final SessionUtils sessionUtils;

    public ResponseTemplate searchType(String groupCode) {
        ResponseTemplate rt = new ResponseTemplate();
        CType type = new CType();
        type.setGroupCode(groupCode);
        List<CType> search = commonMapper.selectType(type);
        rt.setList(search);
        return rt;
    }

    public ResponseTemplate searchDependency(Long dbid) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Dependency> search = commonMapper.selectDependency(dbid);
        rt.setList(search);
        return rt;
    }

    public boolean checkDependency(Long dbid) {
        ResponseTemplate rt = searchDependency(dbid);
        return !rt.getList().isEmpty();
    }

    public ResponseTemplate saveObject(Obj params, String userCd) {
        ResponseTemplate rt = new ResponseTemplate();

        int executeCnt = commonMapper.mergeObject(params, userCd);
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    /**
     * Object 삭제
     * 1. Object 삭제
     * 2. ObjectToObject Child 삭제
     * 3. ObjectToObject Parent 삭제
     */
    public ResponseTemplate removeObject(Obj params, String userCd) {
        ResponseTemplate rt = new ResponseTemplate();

        int executeCnt = commonMapper.deleteObject(params, userCd);
        ObjectToObject oto = new ObjectToObject();
        oto.setChildId(params.getDbid());
        commonMapper.deleteObjectToObject(oto, userCd);

        ObjectToObject oto2 = new ObjectToObject();
        oto.setParentId(params.getDbid());
        commonMapper.deleteObjectToObject(oto2, userCd);

        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate saveObjectToObject(ObjectToObject params, String userCd) {
        ResponseTemplate rt = new ResponseTemplate();

        int executeCnt = commonMapper.insertObjectToObject(params, userCd);
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate removeObjectToObject(ObjectToObject params, String userCd) {
        ResponseTemplate rt = new ResponseTemplate();

        int executeCnt = commonMapper.deleteObjectToObject(params, userCd);
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    public ResponseTemplate searchAnnex(Long dbid) {
        ResponseTemplate rt = new ResponseTemplate();
        List<Annex> search = commonMapper.selectAnnex(dbid);
        rt.setList(search);
        return rt;
    }

    public ResponseTemplate saveAnnex(Annex params) {
        ResponseTemplate rt = new ResponseTemplate();
        String userCd = sessionUtils.getUserCd();
        int executeCnt = commonMapper.mergeAnnex(params, userCd);
        rt.setExecuteCnt(executeCnt);
        return rt;
    }

    public ResponseTemplate removeAnnex(List<Annex> params) {
        ResponseTemplate rt = new ResponseTemplate();
        int executeCnt = 0;
        for (Annex annex : params) {
            executeCnt += commonMapper.deleteAnnex(annex);
        }
        rt.setExecuteCnt(executeCnt);
        return rt;
    }
}
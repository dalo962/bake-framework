package com.soluvis.bake.api.cme.type;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CTypeService {
    private final static Logger logger = LoggerFactory.getLogger(CTypeService.class);

	private final CTypeMapper typeMapper;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchTypeList(CType type, String filter){
        ResponseTemplate rt = new ResponseTemplate();
        List<CType> search = typeMapper.selectTypeList(type);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<CType> filter(List<CType> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getGroupCode() != null && item.getGroupCode().toLowerCase().contains(keyword)) ||
	            (item.getTypeName() != null && item.getTypeName().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchGroupCode(){
        ResponseTemplate rt = new ResponseTemplate();
        List<CType> search = typeMapper.selectGroupCode();

        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate saveTypeList(List<CType> types) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
        int executeCnt = 0;
		if(!types.isEmpty()) {
            for(CType type : types) {
                if(type.getCreated()) {
                    executeCnt += typeMapper.insertType(type, userCd);
                } else if(type.getDeleted()) {
                    executeCnt += typeMapper.deleteType(type);
                } else if(type.getModified()) {
                    executeCnt += typeMapper.updateType(type, userCd);
                }
            }
		}
        rt.setExecuteCnt(executeCnt);
        return rt;
    }
}
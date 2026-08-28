package com.soluvis.bake.api.cme.tenant;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TenantService {
    private final static Logger logger = LoggerFactory.getLogger(TenantService.class);

	private final TenantMapper tenantMapper;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchTenantList(String filter){
        ResponseTemplate rt = new ResponseTemplate();
        List<Tenant> search = tenantMapper.selectTenantList();

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<Tenant> filter(List<Tenant> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getAlias() != null && item.getAlias().toLowerCase().contains(keyword))
	        ).toList();
	}
}
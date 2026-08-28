package com.soluvis.bake.api.test;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DNService {

	private final DNMapper dnMapper;

    public ResponseTemplate searchDNList(){
        ResponseTemplate rt = new ResponseTemplate();
        rt.setList(dnMapper.schemeTest());
        return rt;
	}
}
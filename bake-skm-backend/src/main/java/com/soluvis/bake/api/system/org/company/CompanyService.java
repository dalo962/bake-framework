package com.soluvis.bake.api.system.org.company;

import com.soluvis.bake.api.system.org.OrgMapper;
import com.soluvis.bake.api.system.org.vo.Org;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CompanyService {

	private static final Logger logger = LoggerFactory.getLogger(CompanyService.class);

    private final CompanyMapper companyMapper;
	private final OrgMapper orgMapper;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchCompanyList(Map<String, Object> params) {
        ResponseTemplate rt = new ResponseTemplate();

        List<Org> orgList = companyMapper.selectCompany(params);

        rt.setList(orgList);
        return rt;
    }
}

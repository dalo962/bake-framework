package com.soluvis.bake.api.system.org.company;

import com.soluvis.bake.api.system.org.vo.Org;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface CompanyMapper {
    List<Org> selectCompany(Map<String, Object> params);
    int insertCompany(Org org, String userCd);
    int deleteCompany(Org org, String userCd);
}

package com.soluvis.bake.api.cme.dn;

import com.soluvis.bake.api.cme.dn.vo.DN;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface DNMapper {
	List<DN> selectDNList(DN dn);
    DN selectDNById(DN dn);
    DN selectDNByNumber(DN dn);
	int insertDN(DN dn, String userCd);
	int updateDN(DN dn, String userCd);
	int deleteDN(DN dn, String userCd);

    List<String> selectDNDuplicateCheck(Map<String,Object> params);

    List<DN> selectChildDN(long parentId);
}
package com.soluvis.bake.api.cme.dngroup;

import com.soluvis.bake.api.cme.dngroup.vo.DNGroup;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface DNGroupMapper {
	List<DNGroup> selectDNGroupList(DNGroup dnGroup);
    DNGroup selectDNGroupById(DNGroup dnGroup);
    DNGroup selectDNGroupByName(DNGroup dnGroup);

	int insertDNGroup(DNGroup dnGroup, String userCd);
	int updateDNGroup(DNGroup dnGroup, String userCd);
	int deleteDNGroup(DNGroup dnGroup, String userCd);
}
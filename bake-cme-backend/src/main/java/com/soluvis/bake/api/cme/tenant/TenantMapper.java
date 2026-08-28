package com.soluvis.bake.api.cme.tenant;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface TenantMapper {
	List<Tenant> selectTenantList();
    Tenant selectTenantById(Tenant tenant);
    Tenant selectTenantByName(Tenant tenant);
	int insertTenant(Tenant tenant, String userCd);
	int updateTenant(Tenant tenant, String userCd);
	int deleteTenant(Tenant tenant, String userCd);
}
package com.soluvis.bake.api.cme.tenant;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface TenantMapper {
	List<Tenant> selectTenantList();
}
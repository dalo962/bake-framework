package com.soluvis.bake.core.common.attribute;

import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ModelAttribute;

import java.util.HashMap;
import java.util.Map;

@ControllerAdvice("com.soluvis.bake.view")
public class GlobalModelAttribute {

	static final Logger logger = LoggerFactory.getLogger(GlobalModelAttribute.class);

	@ModelAttribute
	public void addGlobalAttributes(Model model, HttpServletRequest request,
			CommonAttribute ca) {
		Map<String, Object> authGroupMenu = new HashMap<>();
		authGroupMenu.put("schAh", ca.getSchAh());
		authGroupMenu.put("savAh", ca.getSavAh());
		authGroupMenu.put("exlAh", ca.getExlAh());
		authGroupMenu.put("delAh", ca.getDelAh());
		authGroupMenu.put("fn1Ah", ca.getFn1Ah());
		authGroupMenu.put("fn2Ah", ca.getFn2Ah());
		authGroupMenu.put("fn3Ah", ca.getFn3Ah());
		authGroupMenu.put("fn4Ah", ca.getFn4Ah());
		authGroupMenu.put("fn5Ah", ca.getFn5Ah());
		model.addAttribute("authGroupMenu", authGroupMenu);
		model.addAttribute("page_auto_height", "true");
        model.addAttribute("pageName", ca.getMenuNm());
        model.addAttribute("pageRemark", ca.getPageRemark());
        model.addAttribute("contextPath", request.getContextPath());
        model.addAttribute("menuId", ca.getMenuId());
        model.addAttribute("ref", ca.getRef());
	}
}

package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/view/system")
public class ViewSystemController {

	static final Logger logger = LoggerFactory.getLogger(ViewSystemController.class);

    @PostMapping("/sy-application")
    public String application(Model model) {
        logger.info("{}", model.getAttribute("menuId"));
        return "pages/system/sy-application";
    }
    @PostMapping("/sy-auth")
    public String auth(Model model) {
        return "pages/system/sy-auth";
    }
    @PostMapping("/sy-common-code")
    public String commonCode(Model model) {
        return "pages/system/sy-common-code";
    }
    @PostMapping("/sy-error-log")
    public String log(Model model) {
        return "pages/system/sy-error-log";
    }
	@PostMapping("/sy-menu")
    public String menu(Model model) {
        return "pages/system/sy-menu";
    }
    @PostMapping("/sy-org")
    public String org(Model model) {
        return "pages/system/sy-org";
    }
	@PostMapping("/sy-program")
    public String program(Model model) {
        return "pages/system/sy-program";
    }
    @PostMapping("/sy-query")
    public String query(Model model) {
        return "pages/system/sy-query";
    }
	@PostMapping("/sy-user")
    public String user(Model model) {
        return "pages/system/sy-user";
    }

    @PostMapping("/sy-application-modal")
    public String applicationModal(Model model) {
        return "pages/system/modal/sy-application-modal";
    }
    @PostMapping("/sy-auth-modal")
    public String authModal(Model model) {
        return "pages/system/modal/sy-auth-modal";
    }
    @PostMapping("/sy-company-modal")
    public String companyModal(Model model) {
        return "pages/system/modal/sy-company-modal";
    }
    @PostMapping("/sy-feather-icon-modal")
    public String featherIconModal(Model model) {
        model.addAttribute("page_auto_height", "false");
        return "pages/system/modal/sy-feather-icon-modal";
    }
    @PostMapping("/sy-org-modal")
    public String orgModal(Model model) {
        return "pages/system/modal/sy-org-modal";
    }
    @PostMapping("/sy-user-modal")
    public String userModal(Model model) {
        return "pages/system/modal/sy-user-modal";
    }

}
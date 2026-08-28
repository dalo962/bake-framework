package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/view/common")
public class ViewCommonController {

	static final Logger logger = LoggerFactory.getLogger(ViewCommonController.class);

	@PostMapping("/cu-org-search-modal")
    public String orgSearchModal(Model model) {
        return "pages/common/modal/cu-org-search-modal";
    }
    @PostMapping("/cu-skill-org-search-modal")
    public String skillOrgSearchModal(Model model) {
        return "pages/common/modal/cu-skill-org-search-modal";
    }

    @PostMapping("/cu-theme-modal")
    public String themeModal(Model model) {
        model.addAttribute("page_auto_height", "false");
        return "pages/common/modal/cu-theme-modal";
    }
}
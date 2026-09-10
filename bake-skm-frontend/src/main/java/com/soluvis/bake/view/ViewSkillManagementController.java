package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/view/skill-management")
public class ViewSkillManagementController {

	static final Logger logger = LoggerFactory.getLogger(ViewSkillManagementController.class);

    @PostMapping("/sm-unit")
    public String unit(Model model) {
        return "pages/skill-management/sm-unit";
    }
    @PostMapping("/sm-cart-config")
    public String cartConfig(Model model) {
        return "pages/skill-management/sm-cart-config";
    }
    @PostMapping("/sm-cart")
    public String cart(Model model) {
        return "pages/skill-management/sm-cart";
    }
    @PostMapping("/sm-history")
    public String history(Model model) {
        return "pages/skill-management/sm-history";
    }
    @PostMapping("/sm-reserve")
    public String reserve(Model model) {
        return "pages/skill-management/sm-reserve";
    }
    @PostMapping("/sm-reserve-history")
    public String reserveHistory(Model model) {
        return "pages/skill-management/sm-reserve-history";
    }

    @PostMapping("/sm-user-skill-modal")
    public String userSkillModal(Model model) {
        return "pages/skill-management/modal/sm-user-skill-modal";
    }
    @PostMapping("/sm-user-skill-apply-modal")
    public String userSkillApplyModal(Model model) {
        model.addAttribute("apply", "Y");
        return "pages/skill-management/modal/sm-user-skill-modal";
    }
    @PostMapping("/sm-cart-management-modal")
    public String cartManagementModal(Model model) {
        return "pages/skill-management/modal/sm-cart-management-modal";
    }
    @PostMapping("/sm-cart-skill-modal")
    public String cartSkillModal(Model model) {
        return "pages/skill-management/modal/sm-cart-skill-modal";
    }
    @PostMapping("/sm-history-detail-modal")
    public String historyDetailModal(Model model) {
        return "pages/skill-management/modal/sm-history-detail-modal";
    }
    @PostMapping("/sm-reserve-user-modal")
    public String reserveUserModal(Model model) {
        return "pages/skill-management/modal/sm-reserve-user-modal";
    }
    @PostMapping("/sm-reserve-skill-modal")
    public String reserveSkillModal(Model model) {
        return "pages/skill-management/modal/sm-reserve-skill-modal";
    }
    @PostMapping("/sm-reserve-cart-modal")
    public String reserveCartModal(Model model) {
        return "pages/skill-management/modal/sm-reserve-cart-modal";
    }
}
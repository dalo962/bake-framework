package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/view/cme")
public class ViewCmeController {

	static final Logger logger = LoggerFactory.getLogger(ViewCmeController.class);

    @PostMapping("/cm-agent-group")
    public String agentGroup(Model model) {
        return "pages/cme/cm-agent-group";
    }
    @PostMapping("/cm-agent-login")
    public String agentLogin(Model model) {
        return "pages/cme/cm-agent-login";
    }
    @PostMapping("/cm-dn")
    public String dn(Model model) {
        return "pages/cme/cm-dn";
    }
    @PostMapping("/cm-dn-group")
    public String dnGroup(Model model) {
        return "pages/cme/cm-dn-group";
    }
    @PostMapping("/cm-person")
    public String person(Model model) {
        return "pages/cme/cm-person";
    }
    @PostMapping("/cm-place")
    public String place(Model model) {
        return "pages/cme/cm-place";
    }
    @PostMapping("/cm-place-group")
    public String placeGroup(Model model) {
        return "pages/cme/cm-place-group";
    }
    @PostMapping("/cm-skill")
    public String skill(Model model) {
        return "pages/cme/cm-skill";
    }
    @PostMapping("/cm-skill-channel")
    public String skillChannel(Model model) {
        return "pages/cme/cm-skill-channel";
    }
    @PostMapping("/cm-switch")
    public String switches(Model model) {
        return "pages/cme/cm-switch";
    }
    @PostMapping("/cm-tenant")
    public String tenant(Model model) {
        return "pages/cme/cm-tenant";
    }
    @PostMapping("/cm-strategy")
    public String strategy(Model model) {
        return "pages/cme/cm-strategy";
    }
    @PostMapping("/cm-type")
    public String type(Model model) {
        return "pages/cme/cm-type";
    }

    @PostMapping("/cm-agent-login-modal")
    public String agentLoginModal(Model model) {
        return "pages/cme/modal/cm-agent-login-modal";
    }
    @PostMapping("/cm-dn-modal")
    public String dnModal(Model model) {
        return "pages/cme/modal/cm-dn-modal";
    }
    @PostMapping("/cm-person-modal")
    public String personModal(Model model) {
        return "pages/cme/modal/cm-person-modal";
    }
    @PostMapping("/cm-place-modal")
    public String placeModal(Model model) {
        return "pages/cme/modal/cm-place-modal";
    }
    @PostMapping("/cm-skill-modal")
    public String skillModal(Model model) {
        return "pages/cme/modal/cm-skill-modal";
    }
    @PostMapping("/cm-user-modal")
    public String userModal(Model model) {
        return "pages/cme/modal/cm-user-modal";
    }
}
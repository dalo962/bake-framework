package com.soluvis.bake.view;

import com.soluvis.bake.core.security.SessionUser;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
@RequiredArgsConstructor
public class ViewLoginController {

    private final SessionUtils sessionUtils;
	static final Logger logger = LoggerFactory.getLogger(ViewLoginController.class);

	@GetMapping("/")
    public String indexPage(Authentication auth) {
        if (auth != null && auth.isAuthenticated()) {
            return "redirect:/portal";
        } else {
            return "redirect:/login";
        }
    }

    @GetMapping("/login")
    public String loginPage(Authentication auth) {
        if (auth != null && auth.isAuthenticated()) {
            return "redirect:/portal";
        } else {
            return "index";
        }
    }

	@GetMapping("/portal")
    public String portal(Model model) {
		SessionUser user = sessionUtils.getCurrentUser();
        model.addAttribute("name", user.getUserNm());
        return "portal";
    }
}
package com.soluvis.bake.view;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewMainController {

    @GetMapping("/")
    public String indexPage(Authentication auth) {
        return "redirect:/main";
    }

	@GetMapping("/main")
    public String mains(Model model) {
        return "main";
    }

    @GetMapping("/dash-board")
    public String dashBoard(Model model) {
        return "pages/dash-board";
    }
}
package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class ViewMainController {

	static final Logger logger = LoggerFactory.getLogger(ViewMainController.class);


	@GetMapping("/")
    public String home(@RequestParam(required = false) String token, Model model) {
        return "main";
    }

    @GetMapping("/dash-board")
    public String dashBoard(@RequestParam(required = false) String token, Model model) {
        return "pages/dash-board";
    }
}
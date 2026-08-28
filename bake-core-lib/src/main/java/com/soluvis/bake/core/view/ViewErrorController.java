package com.soluvis.bake.core.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class ViewErrorController {

	static final Logger logger = LoggerFactory.getLogger(ViewErrorController.class);

	@GetMapping("/error/auth-fail")
    public String home(@RequestParam(required = false) String token, Model model) {
        return "error/auth-fail";
    }
}
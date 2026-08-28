package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/view/wallboard")
public class ViewWallboardController {

	static final Logger logger = LoggerFactory.getLogger(ViewWallboardController.class);

    @PostMapping("/wb-wshopping")
    public String wShopping(Model model) {
        return "pages/wallboard/wb-wshopping";
    }

    @PostMapping("/wb-ssgtvshopping")
    public String ssgTvShopping(Model model) {
        return "pages/wallboard/wb-ssgtvshopping";
    }
    @PostMapping("/wb-ssgtvshopping1")
    public String ssgTvShopping1(Model model) {
        return "pages/wallboard/wb-ssgtvshopping1";
    }
    @PostMapping("/wb-ssgtvshopping2")
    public String ssgTvShopping2(Model model) {
        return "pages/wallboard/wb-ssgtvshopping2";
    }
}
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
    @PostMapping("/wb-ssgtvshopping3")
    public String ssgTvShopping3(Model model) {
        return "pages/wallboard/wb-ssgtvshopping3_preview";
    }
    @PostMapping("/wb-ssgtvshopping4")
    public String ssgTvShopping4(Model model) {
        return "pages/wallboard/wb-ssgtvshopping4_preview";
    }
    @PostMapping("/wb-ssgtvshopping5")
    public String ssgTvShopping5(Model model) {
        return "pages/wallboard/wb-ssgtvshopping5_preview";
    }
    @PostMapping("/wb-ssgtvshopping6")
    public String ssgTvShopping6(Model model) {
        return "pages/wallboard/wb-ssgtvshopping6_preview";
    }
    @PostMapping("/wb-ssgtvshopping7")
    public String ssgTvShopping7(Model model) {
        return "pages/wallboard/wb-ssgtvshopping7_preview";
    }

    @PostMapping("/wb-ssgliveshopping")
    public String ssgTvShoppingNew(Model model) {
        return "pages/wallboard/wb-ssgliveshopping";
    }
}
package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/view/stat-alarm")
public class ViewStatAlarmController {

	static final Logger logger = LoggerFactory.getLogger(ViewStatAlarmController.class);

	@PostMapping("/sl-threshold")
    public String thresholdAlarm(Model model) {
        model.addAttribute("page_auto_height", "false");
        return "pages/alarm/sl-threshold";
    }

    @PostMapping("/sl-threshold-detail-modal")
    public String thresholdDetailModal(Model model) {
        return "pages/stat-realtime/modal/sl-threshold-detail-modal";
    }
}
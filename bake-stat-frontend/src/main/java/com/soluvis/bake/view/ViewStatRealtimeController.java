package com.soluvis.bake.view;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
@RequestMapping("/view/stat-realtime")
public class ViewStatRealtimeController {

	static final Logger logger = LoggerFactory.getLogger(ViewStatRealtimeController.class);

	@PostMapping("/sr-agent-monitoring")
    public String agentMonitoring(Model model) {
        return "pages/stat-realtime/sr-agent-monitoring";
    }
    @PostMapping("/sr-agent-status-monitoring")
    public String statusMonitoring(Model model) {
        model.addAttribute("page_auto_height", false);
        return "pages/stat-realtime/sr-agent-status-monitoring";
    }
    @PostMapping("/sr-agent-team-monitoring")
    public String teamMonitoring(Model model) {
        model.addAttribute("page_auto_height", false);
        return "pages/stat-realtime/sr-agent-team-monitoring";
    }
    @PostMapping("/sr-agent-skill-monitoring")
    public String skillMonitoring(Model model) {
        model.addAttribute("page_auto_height", false);
        return "pages/stat-realtime/sr-agent-skill-monitoring";
    }

    @PostMapping("/sr-skill-channel-monitoring")
    public String skillChannelMonitoring(Model model) {
        model.addAttribute("page_auto_height", false);
        return "pages/stat-realtime/sr-skill-channel-monitoring";
    }

    @PostMapping("/sr-pulse")
    public String pulse(Model model) {
        return "pages/stat-realtime/sr-pulse";
    }

    @PostMapping("/sr-user-setting-color-modal")
    public String userSettingColorModal(Model model) {
        return "pages/stat-realtime/modal/sr-user-setting-color-modal";
    }
    @PostMapping("/sr-user-setting-threshold-modal")
    public String userSettingThresholdModal(Model model) {
        return "pages/stat-realtime/modal/sr-user-setting-threshold-modal";
    }
    @PostMapping("/sr-pulse-modal")
    public String pulseModal(Model model) {
        model.addAttribute("page_auto_height", false);
        return "pages/stat-realtime/modal/sr-pulse-modal";
    }
    @PostMapping("/sr-pulse-sheet-modal")
    public String pulseSheetModal(Model model) {
        return "pages/stat-realtime/modal/sr-pulse-sheet-modal";
    }
    @PostMapping("/sr-factor-modal")
    public String factorModal(Model model) {
        return "pages/stat-realtime/modal/sr-factor-modal";
    }
    @PostMapping("/sr-object-modal")
    public String objectModal(Model model) {
        return "pages/stat-realtime/modal/sr-object-modal";
    }
}
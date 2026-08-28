package com.soluvis.bake.api.stat.alarm;

import com.soluvis.bake.api.stat.alarm.vo.AlarmInfo;
import com.soluvis.bake.api.stat.alarm.vo.FactorToAlarmRequest;
import com.soluvis.bake.api.stat.alarm.vo.MobileToAlarmRequest;
import com.soluvis.bake.api.stat.alarm.vo.ObjectToAlarmRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/stat/alarm/threshold")
@RequiredArgsConstructor
public class AlarmThresholdController {
    private final static Logger logger = LoggerFactory.getLogger(AlarmThresholdController.class);

	private final AlarmThresholdService alarmThresholdService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAlarmThresholdList(
			@RequestParam(required = false) String filter,
            AlarmInfo params
    ) {
		ResponseTemplate rt = alarmThresholdService.searchAlarmThresholdList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAlarmThreshold(
            @PathVariable Long id
    ) {
        AlarmInfo params = new AlarmInfo();
        params.setId(id);
		ResponseTemplate rt = alarmThresholdService.searchAlarmThreshold(params);
		return ResponseUtil.response(rt);
	}

	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addAlarmThreshold(
			@RequestBody AlarmInfo body
    ) {
		ResponseTemplate rt = alarmThresholdService.addAlarmThreshold(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateAlarmThreshold(
			@RequestBody AlarmInfo body
    ) {
		ResponseTemplate rt = alarmThresholdService.updateAlarmThreshold(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeAlarmThreshold(
			@RequestBody List<AlarmInfo> body
    ) {
		ResponseTemplate rt = alarmThresholdService.removeAlarmThreshold(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/object", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchObjectToAlarmThreshold(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = alarmThresholdService.searchObjectToAlarmThreshold(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/object", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addObjectToAlarmThreshold(
			@RequestBody ObjectToAlarmRequest body
    ) {
		ResponseTemplate rt = alarmThresholdService.addObjectToAlarmThreshold(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/object", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeObjectToAlarmThreshold(
			@RequestBody ObjectToAlarmRequest body
    ) {
		ResponseTemplate rt = alarmThresholdService.removeObjectToAlarmThreshold(body);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/factor", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchFactorToAlarmThreshold(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = alarmThresholdService.searchFactorToAlarmThreshold(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/factor", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addFactorToAlarmThreshold(
			@RequestBody FactorToAlarmRequest body
    ) {
		ResponseTemplate rt = alarmThresholdService.addFactorToAlarmThreshold(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/factor", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeFactorToAlarmThreshold(
			@RequestBody FactorToAlarmRequest body
    ) {
		ResponseTemplate rt = alarmThresholdService.removeFactorToAlarmThreshold(body);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/mobile", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchMobileToAlarmThreshold(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = alarmThresholdService.searchMobileToAlarmThreshold(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/mobile", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addMobileToAlarmThreshold(
			@RequestBody MobileToAlarmRequest body
    ) {
		ResponseTemplate rt = alarmThresholdService.addMobileToAlarmThreshold(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/mobile", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeMobileToAlarmThreshold(
			@RequestBody MobileToAlarmRequest body
    ) {
		ResponseTemplate rt = alarmThresholdService.removeMobileToAlarmThreshold(body);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/history", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchAlarmThresholdHistory(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = alarmThresholdService.searchAlarmThresholdHistory(id);
		return ResponseUtil.response(rt);
	}
}
package com.soluvis.bake.api.skillmanagement.reserve;

import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserve;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveDetailRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveRequest;
import com.soluvis.bake.api.skillmanagement.reserve.vo.SMReserveSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/skill-management/reserve")
@RequiredArgsConstructor
public class SMReserveController {
    private final static Logger logger = LoggerFactory.getLogger(SMReserveController.class);

	private final SMReserveService smReserveService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSMReserveList(
			SMReserveSearchRequest params
    ) {
		ResponseTemplate rt = smReserveService.searchSMReserveList(params);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSMReserve(
            @PathVariable Long id
    ) {
        SMReserve params = new SMReserve();
        params.setId(id);
		ResponseTemplate rt = smReserveService.searchSMReserve(params);
		return ResponseUtil.response(rt);
	}
	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSMReserve(
			@RequestBody SMReserve body
    ) {
		ResponseTemplate rt = smReserveService.addSMReserve(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updateSMReserve(
			@RequestBody SMReserve body
    ) {
		ResponseTemplate rt = smReserveService.updateSMReserve(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeSMReserve(
			@RequestBody List<SMReserve> body
    ) {
		ResponseTemplate rt = smReserveService.removeSMReserve(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/user/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchSMReserveList(
            @PathVariable Long id
    ) {
		ResponseTemplate rt = smReserveService.searchReserveDetailUser(id);

		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/user", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> saveSMReserveDetailUser(
			@RequestBody SMReserveDetailRequest body
    ) {
		ResponseTemplate rt = smReserveService.saveReserveDetailUser(body);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/skill/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchSMReserveDetailSkill(
            @PathVariable Long id
    ) {
        ResponseTemplate rt = smReserveService.searchReserveDetailSkill(id);

        return ResponseUtil.response(rt);
    }
    @PostMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> saveSMReserveDetailSkill(
			@RequestBody SMReserveDetailRequest body
    ) {
		ResponseTemplate rt = smReserveService.saveReserveDetailSkill(body);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/cart/{id}", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchSMReserveDetailCart(
            @PathVariable Long id
    ) {
        ResponseTemplate rt = smReserveService.searchReserveDetailCart(id);

        return ResponseUtil.response(rt);
    }
    @PostMapping(value = "/cart", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> saveSMReserveDetailCart(
			@RequestBody SMReserveDetailRequest body
    ) {
		ResponseTemplate rt = smReserveService.saveReserveDetailCart(body);

		return ResponseUtil.response(rt);
	}

    @PostMapping(value = "/direct", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSMReserveDirect(
			@RequestBody SMReserveRequest body
    ) {
        ResponseTemplate rt = smReserveService.addSMReserveDirect(body);

		return ResponseUtil.response(rt);
	}
}
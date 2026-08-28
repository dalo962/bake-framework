package com.soluvis.bake.api.skillmanagement.cart;

import com.soluvis.bake.api.skillmanagement.common.vo.SMUserSearchRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/skill-management/cart")
@RequiredArgsConstructor
public class SMCartController {
    private final static Logger logger = LoggerFactory.getLogger(SMCartController.class);

    private final SMCartService smCartService;

    @GetMapping(value = "/user", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchUserList (
            SMUserSearchRequest params
    ) {
        ResponseTemplate rt = smCartService.searchUserList(params);

        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "/default", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addDefaultCart(
            @RequestBody SMCartRequest cartRequest
    ) {
        ResponseTemplate rt = smCartService.addDefaultCart(cartRequest);

        return ResponseUtil.response(rt);
    }
    @PutMapping(value = "/default", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> recoveryDefaultCart(
            @RequestBody SMCartRequest cartRequest
    ) {
        ResponseTemplate rt = smCartService.recoveryDefaultCart(cartRequest);

        return ResponseUtil.response(rt);
    }

    @PostMapping(value = "/apply", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> addApplyCart(
            @RequestBody SMCartRequest cartRequest
    ) {
        ResponseTemplate rt = smCartService.addApplyCart(cartRequest);

        return ResponseUtil.response(rt);
    }
}
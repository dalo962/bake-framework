package com.soluvis.bake.api.cme.person;

import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/cme/person")
@RequiredArgsConstructor
public class PersonController {
    private final static Logger logger = LoggerFactory.getLogger(PersonController.class);

    private final PersonService personService;

    @GetMapping(value = "", produces = "application/json; charset=UTF-8")
    public ResponseEntity<ResponseTemplate> searchPersonList(
            @RequestParam(required = false) String filter, Person params
    ) {
        ResponseTemplate rt = personService.searchPersonList(params, filter);

        return ResponseUtil.response(rt);
    }
}
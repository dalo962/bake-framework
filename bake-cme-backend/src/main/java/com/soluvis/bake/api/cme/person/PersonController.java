package com.soluvis.bake.api.cme.person;

import com.soluvis.bake.api.cme.person.vo.AgentLoginToPersonRequest;
import com.soluvis.bake.api.cme.person.vo.Person;
import com.soluvis.bake.api.cme.person.vo.SkillToPersonRequest;
import com.soluvis.bake.api.cme.person.vo.UserToPersonRequest;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.ResponseUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/cme/person")
@RequiredArgsConstructor
public class PersonController {
    private final static Logger logger = LoggerFactory.getLogger(PersonController.class);

	private final PersonService personService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPersonList(
			@RequestParam(required = false) String filter,
            Person params
    ) {
		ResponseTemplate rt = personService.searchPersonList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPerson(
            @PathVariable Long id
    ) {
        Person params = new Person();
        params.setDbid(id);
		ResponseTemplate rt = personService.searchPerson(params);
		return ResponseUtil.response(rt);
	}

	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addPerson(
			@RequestBody Person body
    ) {
		ResponseTemplate rt = personService.addPerson(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updatePerson(
			@RequestBody Person body
    ) {
		ResponseTemplate rt = personService.updatePerson(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removePerson(
			@RequestBody List<Person> body
    ) {
		ResponseTemplate rt = personService.removePerson(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/agent-login", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPersonAgentLogin(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = personService.searchPersonAgentLogin(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/agent-login", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addAgentLoginToPerson(
			@RequestBody AgentLoginToPersonRequest body
    ) {
		ResponseTemplate rt = personService.addAgentLoginToPerson(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/agent-login", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeAgentLoginToPerson(
			@RequestBody AgentLoginToPersonRequest body
    ) {
		ResponseTemplate rt = personService.removeAgentLoginToPerson(body);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPersonSkill(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = personService.searchPersonSkill(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addSkillToPerson(
			@RequestBody SkillToPersonRequest body
    ) {
		ResponseTemplate rt = personService.addSkillToPerson(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/skill", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeSkillToPerson(
			@RequestBody SkillToPersonRequest body
    ) {
		ResponseTemplate rt = personService.removeSkillToPerson(body);

		return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/user", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPersonUser(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = personService.searchPersonUser(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/user", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addUserToPerson(
			@RequestBody UserToPersonRequest body
    ) {
		ResponseTemplate rt = personService.addUserToPerson(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/user", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeUserToPerson(
			@RequestBody UserToPersonRequest body
    ) {
		ResponseTemplate rt = personService.removeUserToPerson(body);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/user/dependency/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchUserDependency(
            @PathVariable Long id
    ) {
		ResponseTemplate rt = personService.searchDependencyUser(id);
		return ResponseUtil.response(rt);
	}
}
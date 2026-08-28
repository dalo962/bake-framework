package com.soluvis.bake.api.cme.placegroup;

import com.soluvis.bake.api.cme.placegroup.vo.PlaceGroup;
import com.soluvis.bake.api.cme.placegroup.vo.PlaceToPlaceGroupRequest;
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
@RequestMapping("/api/v1/cme/place-group")
@RequiredArgsConstructor
public class PlaceGroupController {
    private final static Logger logger = LoggerFactory.getLogger(PlaceGroupController.class);

	private final PlaceGroupService placeGroupService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPlaceGroupList(
			@RequestParam(required = false) String filter,
            PlaceGroup params
    ) {
		ResponseTemplate rt = placeGroupService.searchPlaceGroupList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPlaceGroup(
            @PathVariable Long id
    ) {
        PlaceGroup params = new PlaceGroup();
        params.setDbid(id);
		ResponseTemplate rt = placeGroupService.searchPlaceGroup(params);
		return ResponseUtil.response(rt);
	}

	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addPlaceGroup(
			@RequestBody PlaceGroup body
    ) {
		ResponseTemplate rt = placeGroupService.addPlaceGroup(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updatePlaceGroup(
			@RequestBody PlaceGroup body
    ) {
		ResponseTemplate rt = placeGroupService.updatePlaceGroup(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removePlaceGroup(
			@RequestBody List<PlaceGroup> body
    ) {
		ResponseTemplate rt = placeGroupService.removePlaceGroup(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/place", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPlaceGroupPlace(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = placeGroupService.searchPlaceGroupPlace(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/place", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addPlaceToPlaceGroup(
			@RequestBody PlaceToPlaceGroupRequest body
    ) {
		ResponseTemplate rt = placeGroupService.addPlaceToPlaceGroup(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/place", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removePlaceToPlaceGroup(
			@RequestBody PlaceToPlaceGroupRequest body
    ) {
		ResponseTemplate rt = placeGroupService.removePlaceToPlaceGroup(body);

		return ResponseUtil.response(rt);
	}
}
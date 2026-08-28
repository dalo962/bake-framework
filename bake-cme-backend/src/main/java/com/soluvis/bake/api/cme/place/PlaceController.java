package com.soluvis.bake.api.cme.place;

import com.soluvis.bake.api.cme.place.vo.DNToPlaceRequest;
import com.soluvis.bake.api.cme.place.vo.Place;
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
@RequestMapping("/api/v1/cme/place")
@RequiredArgsConstructor
public class PlaceController {
    private final static Logger logger = LoggerFactory.getLogger(PlaceController.class);

	private final PlaceService placeService;
	
	@GetMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPlaceList(
			@RequestParam(required = false) String filter,
            Place params
    ) {
		ResponseTemplate rt = placeService.searchPlaceList(params, filter);

		return ResponseUtil.response(rt);
	}
    @GetMapping(value = "/{id}", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPlace(
            @PathVariable Long id
    ) {
        Place params = new Place();
        params.setDbid(id);
		ResponseTemplate rt = placeService.searchPlace(params);
		return ResponseUtil.response(rt);
	}

	@PostMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addPlace(
			@RequestBody Place body
    ) {
		ResponseTemplate rt = placeService.addPlace(body);

		return ResponseUtil.response(rt);
	}
    @PutMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> updatePlace(
			@RequestBody Place body
    ) {
		ResponseTemplate rt = placeService.updatePlace(body);

        return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removePlace(
			@RequestBody List<Place> body
    ) {
		ResponseTemplate rt = placeService.removePlace(body);

        return ResponseUtil.response(rt);
	}

    @GetMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> searchPlaceDN(
            @RequestParam Long id
    ) {
		ResponseTemplate rt = placeService.searchPlaceDN(id);
		return ResponseUtil.response(rt);
	}
    @PostMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> addDNToPlace(
			@RequestBody DNToPlaceRequest body
    ) {
		ResponseTemplate rt = placeService.addDNToPlace(body);

		return ResponseUtil.response(rt);
	}
    @DeleteMapping(value = "/dn", produces = "application/json; charset=UTF-8")
	public ResponseEntity<ResponseTemplate> removeDNToPlace(
			@RequestBody DNToPlaceRequest body
    ) {
		ResponseTemplate rt = placeService.removeDNToPlace(body);

		return ResponseUtil.response(rt);
	}
}
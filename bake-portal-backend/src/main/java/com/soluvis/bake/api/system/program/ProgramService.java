package com.soluvis.bake.api.system.program;

import com.soluvis.bake.api.system.menu.MenuService;
import com.soluvis.bake.api.system.menu.vo.AuthGroupMap;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.io.FilenameUtils;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ProgramService {

	private static final Logger logger = LoggerFactory.getLogger(ProgramService.class);

	private final ProgramMapper programMapper;
	private final MenuService menuService;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchProgramList(Map<String, Object> params) {
        ResponseTemplate rt = new ResponseTemplate();
		List<Program> list = programMapper.selectProgram(params);

		String filter = (String) params.getOrDefault("filter", "");
		logger.info("{}",filter);
		if(StringUtils.isNotEmpty(filter)) {
			list = filter(list,filter);
		}
        rt.setList(list);

        return rt;
    }

	@Transactional
	public ResponseTemplate saveProgramList(List<Program> programs) {
        ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();
		programs = programs.stream().filter(p->p.getCreated() || p.getDeleted() || p.getModified()).toList();
		programs.forEach(program -> {
			if(Boolean.TRUE.equals(program.getDeleted())) {
				Map<String, Object> dbParams = new HashMap<>();
				dbParams.put("progCd", program.getProgCd());
				List<Long> menuIdList = menuService.searchMenuIdList(dbParams);
				if(!menuIdList.isEmpty()) {
					programMapper.deleteAuthGroupMap(menuIdList);
				}
				programMapper.updateMenuProgCdNull(program, userCd);
				programMapper.deleteProgram(program);
			} else {
				String progCd = program.getProgCd();
				if(StringUtils.isEmpty(progCd)) {
					program.setProgCd(FilenameUtils.getBaseName(program.getProgPh()));
					programMapper.saveProgram(program, userCd);
				} else {
					Map<String, Object> dbParams = new HashMap<>();
					dbParams.put("progCd", program.getProgCd());
					List<Long> menuIdList = menuService.searchMenuIdList(dbParams);
					if(!menuIdList.isEmpty()) {
						dbParams.put("list", menuIdList);
						List<AuthGroupMap> authGroupMapList = programMapper.selectAuthGroupMap(dbParams);

						if(!authGroupMapList.isEmpty()) {
							authGroupMapList.forEach(agm ->{
								agm.updateAuthorization(program);
								menuService.saveAuthGroupMap(agm);
							});
						}
					}

					dbParams.put("progCd", program.getProgCd());
					Program existProgram = programMapper.selectProgram(dbParams).get(0);

					if(!program.getProgPh().equals(existProgram.getProgPh())) {
						program.setProgCd(FilenameUtils.getBaseName(program.getProgPh()));

						programMapper.deleteProgram(existProgram);

						dbParams.put("asisProgCd", existProgram);
						dbParams.put("tobeProgCd", userCd);
						dbParams.put("userCd", userCd);
						programMapper.updateMenuProgCd(existProgram, program, userCd);
					}
					programMapper.saveProgram(program, userCd);
				}
			}
		});
        return rt;
	}

	private List<Program> filter(List<Program> origin, String filter){
		return origin.stream().filter(p ->
			p.getProgNm().contains(filter) ||
			p.getProgPh().contains(filter)
		).toList();
	}
}

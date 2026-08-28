package com.soluvis.bake.api.cme.strategy;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Dependency;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.dn.DNService;
import com.soluvis.bake.api.cme.dn.vo.DN;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.api.cme.strategy.vo.DNToStrategyRequest;
import com.soluvis.bake.api.cme.strategy.vo.Strategy;
import com.soluvis.bake.core.common.DsException;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.CommonEx;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StrategyService {
    private final static Logger logger = LoggerFactory.getLogger(StrategyService.class);

	private final StrategyMapper strategyMapper;
    private final StrategyFeignClient strategyFeignClient;
    private final DNService dnService;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;
	
	public ResponseTemplate searchStrategyList(Strategy params, String filter, String routingPoint){
        ResponseTemplate rt = new ResponseTemplate();
        try {
            strategyFeignClient.setIvrStrategies();
        } catch (Exception e) {
            CommonEx.ex(e);
            rt.setResponseCode("FailRefresh");
            rt.setResponseMessage("ViewFlow API Request Fail");
        }

        List<Strategy> search = strategyMapper.selectStrategyList(params, routingPoint);

        if(StringUtils.isNotEmpty(filter)){
            rt.setList(filter(search, filter));
        } else {
            rt.setList(search);
        }
        return rt;
	}
    private List<Strategy> filter(List<Strategy> list, String filter) {
	    String keyword = filter.toLowerCase();

	    return list.stream()
	        .filter(item ->
	            (item.getName() != null && item.getName().toLowerCase().contains(keyword)) ||
	            (item.getDescription() != null && item.getDescription().toLowerCase().contains(keyword))
	        ).toList();
	}
    public ResponseTemplate searchStrategy(Strategy params){
        ResponseTemplate rt = new ResponseTemplate();
        Strategy search = strategyMapper.selectStrategyById(params);

        rt.setList(List.of(search));
        return rt;
	}

    @Transactional
    public ResponseTemplate updateStrategy(Strategy params) {
		ResponseTemplate rt = new ResponseTemplate();
		String userCd = sessionUtils.getUserCd();

        int executeCnt = strategyMapper.updateStrategy(params, userCd);
        rt.setExecuteCnt(executeCnt);

        if(executeCnt < 1){
            rt.setHttpStatus(HttpStatus.BAD_REQUEST);
            rt.setResponseCode("empty");
            rt.setResponseMessage("해당되는 Strategy가 없습니다.");
            rt.setDetailMsg("name:"+params.getName());
            return rt;
        }

		return rt;
	}


    public ResponseTemplate searchStrategyDN(long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<DN> search = dnService.searchChildDN(dbid).getList().stream()
                .map(DN.class::cast)
                .toList();
        rt.setList(search);
        return rt;
	}

    @Transactional
    public ResponseTemplate addDNToStrategy(DNToStrategyRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<DN> dnList = params.getDnList();
        long strategyId = params.getStrategyId();

        int executeCnt = 0;
        for (DN dn : dnList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(strategyId);
            oto.setChildId(dn.getDbid());
            List<Dependency> dependency = commonService.searchDependency(dn.getDbid()).getList()
                    .stream().map(n -> (Dependency) n).toList();
            if(!dependency.isEmpty()){
                rt.setHttpStatus(HttpStatus.BAD_REQUEST);
                rt.setResponseCode("dependency");
                rt.setResponseMessage("해당 자원은 사용되고 있습니다. 사용 해제 후 등록해 주시기 바랍니다.");
                rt.setDetailMsg(dependency.stream().map(Dependency::getName).collect(Collectors.joining(", ")));
                throw new DsException(rt);
            }
            executeCnt += commonService.saveObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }

    @Transactional
    public ResponseTemplate removeDNToStrategy(DNToStrategyRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<DN> dnList = params.getDnList();
        long strategyId = params.getStrategyId();

        int executeCnt = 0;
        for (DN dn : dnList) {
            ObjectToObject oto = new ObjectToObject();
            oto.setParentId(strategyId);
            oto.setChildId(dn.getDbid());
            executeCnt += commonService.removeObjectToObject(oto, userCd).getExecuteCnt();
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}
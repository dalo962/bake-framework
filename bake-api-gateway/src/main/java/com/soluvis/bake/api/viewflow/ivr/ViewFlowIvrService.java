package com.soluvis.bake.api.viewflow.ivr;

import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.Obj;
import com.soluvis.bake.api.viewflow.ivr.vo.IvrStrategy;
import com.soluvis.bake.api.viewflow.ivr.vo.IvrStrategyResponse;
import com.soluvis.bake.core.common.ResponseTemplate;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ViewFlowIvrService {
    private final static Logger logger = LoggerFactory.getLogger(ViewFlowIvrService.class);

    private final ViewFlowIvrFeignClient viewFlowIvrFeignClient;
    private final ViewFlowIvrMapper viewFlowIvrMapper;
    private final CommonService commonService;

    public ResponseTemplate setViewFlowIvrStrategies(){
        ResponseTemplate rt = new ResponseTemplate();
        IvrStrategyResponse res = viewFlowIvrFeignClient.getIvrStrategies();
        rt.setList(res.getStrategies());
        saveCmeIvrStrategies(res.getStrategies());
        return rt;
    }

    /**
     * 받아온 전략 리스트와 적재된 전략 리스트를 비교하여 데이터 적재
     * 1. [id, name, description] 필드를 비교
     * 2. id가 없을 경우 insert
     * 3. name이나 description이 변경 되었을 경우 update
     * 4. 받아온 리스트에 없는 데이터 delete
     */
    private void saveCmeIvrStrategies(List<IvrStrategy> currentList){
        String userCd = "API GATEWAY";
        List<IvrStrategy> originList = viewFlowIvrMapper.selectIvrStrategy();
        
        Set<IvrStrategy> originSet = new HashSet<>(originList);
        Set<String> originIdSet = originList.stream().map(IvrStrategy::getId).collect(Collectors.toSet());
        
        for(IvrStrategy current : currentList){
            if(!originSet.contains(current)) {
                if(!originIdSet.contains(current.getId())) {
                    viewFlowIvrMapper.insertIvrStrategy(current, userCd);
                    Obj obj = new Obj();
                    obj.setDbid(current.getDbid());
                    obj.setTypeName("Strategy");
                    obj.setName(current.getName());
                    commonService.saveObject(obj, userCd);
                } else {
                    viewFlowIvrMapper.updateIvrStrategy(current, userCd);
                    IvrStrategy strategy = originSet.stream().filter(i -> i.getId().equals(current.getId())).findFirst().orElse(null);
                    if(strategy != null) {
                        Obj obj = new Obj();
                        obj.setDbid(strategy.getDbid());
                        obj.setTypeName("Strategy");
                        obj.setName(current.getName());
                        commonService.saveObject(obj, userCd);
                    }
                }
            }
            originIdSet.remove(current.getId());
        }

        for(String originId : originIdSet){
            viewFlowIvrMapper.deleteIvrStrategy(originId);
            IvrStrategy strategy = originSet.stream().filter(i -> i.getId().equals(originId)).findFirst().orElse(null);
            if(strategy != null){
                Obj obj = new Obj();
                obj.setDbid(strategy.getDbid());
                commonService.removeObject(obj, "API GATEWAY");
            }
        }
    }
	
}
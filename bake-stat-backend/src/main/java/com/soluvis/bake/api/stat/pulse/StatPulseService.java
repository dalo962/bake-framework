package com.soluvis.bake.api.stat.pulse;

import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StatPulseService {

	private final StatPulseMapper statPulseMapper;
	private final SessionUtils sessionUtils;

	public ResponseTemplate searchStatPulseList() {
        Long userId = sessionUtils.getId();

        ResponseTemplate rt = new ResponseTemplate();

        StatPulse statPulse = new StatPulse();
        statPulse.setUserId(userId);

        List<StatPulse> list = statPulseMapper.selectStatPulse(statPulse);
        rt.setList(list);

        return rt;
    }

	@Transactional
	public ResponseTemplate saveStatPulseList(List<StatPulse> list) {
        Long userId = sessionUtils.getId();
		String userCd = sessionUtils.getUserCd();

        ResponseTemplate rt = new ResponseTemplate();

		list.forEach(stat -> {
            stat.setUserId(userId);
			if(Boolean.TRUE.equals(stat.getDeleted())) {
				statPulseMapper.deleteStatPulse(stat, userCd);
			} else if (Boolean.TRUE.equals(stat.getCreated())) {
				statPulseMapper.insertStatPulse(stat, userCd);
			} else if (Boolean.TRUE.equals(stat.getModified())) {
                statPulseMapper.updateStatPulse(stat, userCd);
            }
		});
        return rt;
	}

    @Transactional
	public ResponseTemplate savePulsePage(StatPulse params) {
        Long userId = sessionUtils.getId();
		String userCd = sessionUtils.getUserCd();

        ResponseTemplate rt = new ResponseTemplate();

        params.setUserId(userId);

        int executeCnt = statPulseMapper.updateStatPulse(params, userCd);
        rt.setExecuteCnt(executeCnt);

        return rt;
	}

}

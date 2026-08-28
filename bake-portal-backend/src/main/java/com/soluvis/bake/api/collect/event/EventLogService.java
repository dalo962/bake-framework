package com.soluvis.bake.api.collect.event;

import com.soluvis.bake.api.system.application.Application;
import com.soluvis.bake.api.system.application.ApplicationMapper;
import com.soluvis.bake.core.common.ResponseTemplate;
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

@Service
@RequiredArgsConstructor
public class EventLogService {
    private final static Logger logger = LoggerFactory.getLogger(EventLogService.class);

	private final EventLogMapper eventLogMapper;
	private final SessionUtils sessionUtils;

    @Transactional
	public ResponseTemplate saveEventLog(EventLog params) {
		ResponseTemplate rt = new ResponseTemplate();
		params.setUserId(sessionUtils.getId());
        eventLogMapper.insertEventLog(params);
		return rt;
	}
}
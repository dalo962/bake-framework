package com.soluvis.bake.api.skillmanagement.history.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
import org.apache.ibatis.type.Alias;

import java.time.LocalDateTime;

@Data
@Alias("SMHistory")
public class SMHistory {
    private Long id;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime orderedAt;
    private String actionType;
    private Long cartId;
    private String cartName;
    private Long userId;
    private String userCd;
    private String userNm;
    private String pathName;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;
    private String createdBy;

    private String historyDetail;
}

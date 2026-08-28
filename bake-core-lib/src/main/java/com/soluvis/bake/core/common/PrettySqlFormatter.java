package com.soluvis.bake.core.common;

import com.p6spy.engine.spy.appender.MessageFormattingStrategy;

public class PrettySqlFormatter implements MessageFormattingStrategy {
    @Override
    public String formatMessage(int connectionId, String now, long elapsed,
                               String category, String prepared, String sql, String url) {
        if (sql == null || sql.trim().isEmpty()) {
            return "";
        }

        String formattedSql = org.hibernate.engine.jdbc.internal.FormatStyle.BASIC.getFormatter().format(sql);

        return String.format("[%dms] %s%s", elapsed, category, formattedSql);
    }
}

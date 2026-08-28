package com.soluvis.bake.core.util;

import com.github.f4b6a3.tsid.TsidCreator;

import java.util.UUID;

public class IdGenerator {

    //    01226N0693HDH
    //    |-------|---|
    //    time    random
    //    13length time ordered id
    public static String generateTSID() {
        return TsidCreator.getTsid().toString();
    }

    public static String generateUUID() {
        return UUID.randomUUID().toString();
    }
}

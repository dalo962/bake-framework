function time_set() {
    var select = $("[data-ax5select='interval']").ax5select("getValue")[0].value;
    var opt_time = [];

    if (select == "5m") {
        for (var i = 0; i < 24; i++) {
            for (var j = 0; j < 12; j++) {
                var hour = "";
                var min = "";
                if (i < 10) hour = "0" + i;
                else hour = i;
                if (j == 0) min = "00";
                else if (j < 2) min = "0" + (j * 5)
                else min = (j * 5);
                opt_time.push({value: hour + ":" + min, text: hour + ":" + min});
            }
        }
    } else if (select == "15m") {
        for (var i = 0; i < 24; i++) {
            for (var j = 0; j < 4; j++) {
                var hour = "";
                var min = "";
                if (i < 10) hour = "0" + i;
                else hour = i;
                if (j == 0) min = "00";
                else
                    min = (j * 15);
                opt_time.push({value: hour + ":" + min, text: hour + ":" + min});
            }
        }
    } else if (select == "30m") {
        for (var i = 0; i < 24; i++) {
            for (var j = 0; j < 2; j++) {
                var hour = "";
                var min = "";
                if (i < 10) hour = "0" + i;
                else hour = i;
                if (j == 0) min = "00";
                else
                    min = (j * 30);
                opt_time.push({value: hour + ":" + min, text: hour + ":" + min});
            }
        }
    } else {
        for (var i = 0; i < 24; i++) {
            var hour = "";
            var min = "00";
            if (i < 10) hour = "0" + i;
            else hour = i;
            opt_time.push({value: hour + ":" + min, text: hour + ":" + min});
        }
    }

    $("[data-ax5select='startTime']").ax5select({
        theme: 'primary',
        options: opt_time,
        onChange: function () {
            var stime = $("[data-ax5select='startTime']").ax5select("getValue")[0].value;
            var etime = $("[data-ax5select='endTime']").ax5select("getValue")[0].value;

            var starttime = stime.substring(0, 2) + stime.substring(3, 5);
            var endtime = etime.substring(0, 2) + etime.substring(3, 5);

            if (starttime > endtime) {
                $("[data-ax5select='endTime']").ax5select("setValue", stime);
            }
        }
    });

    $("[data-ax5select='endTime']").ax5select({
        theme: 'primary',
        options: opt_time,
        onChange: function () {
            var stime = $("[data-ax5select='startTime']").ax5select("getValue")[0].value;
            var etime = $("[data-ax5select='endTime']").ax5select("getValue")[0].value;

            var starttime = stime.substring(0, 2) + stime.substring(3, 5);
            var endtime = etime.substring(0, 2) + etime.substring(3, 5);

            if (starttime > endtime) {
                $("[data-ax5select='startTime']").ax5select("setValue", etime);
            }

        }
    });

    axboot.ajax({
        type: "GET",
        url: "/api/statLstMng/historytimeget",
        cache: false,
        data: {comSelect: info.comcd, codeSelect: select + "_" + info.comcd},
        callback: function (res) {
            var com_stime = "";
            var com_etime = "";

            if (res.length != 0) {
                com_stime = res[0].data1;
                com_etime = res[0].data2;
            } else {
                com_stime = "00:00";

                if (select == "5m") {
                    com_etime = "23:55";
                } else if (select == "15m") {
                    com_etime = "23:45";
                } else if (select == "30m") {
                    com_etime = "23:30";
                } else {
                    com_etime = "23:00";
                }
            }

            $("[data-ax5select='startTime']").ax5select("setValue", com_stime);
            $("[data-ax5select='endTime']").ax5select("setValue", com_etime);
        }
    });
}

ax5.info.weekNames = [
    {label: "일"},
    {label: "월"},
    {label: "화"},
    {label: "수"},
    {label: "목"},
    {label: "금"},
    {label: "토"}
];

ax5.info.months = ['01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];

/**
 * Search Area 공통 함수
 */
const searchObj = {
    orgIdList: [],
    orgInit: function () {
        const _self = this;
        $("#searchOrgWrap").on("click", function (e) {
            dsModal({
                progCd: 'cu-org-search-modal',
                width: 400,
                height: 1000,
                sendData: {},
                callback: function (data) {
                    if (data.length === 0) {
                        _self.orgIdList = [];
                        $("#searchOrg").val('');
                    } else {
                        _self.orgIdList = data.map(n => n.id);
                        $("#searchOrg").val(`${data[0].name} 및 총 ${data.length}개`);
                    }
                }
            });
        });
    },
    skillOrgIdList: [],
    skillOrgInit: function () {
        const _self = this;
        $("#searchSkillOrgWrap").on("click", function (e) {
            dsModal({
                progCd: 'cu-skill-org-search-modal',
                width: 400,
                height: 1000,
                sendData: {},
                callback: function (data) {
                    if (data.length === 0) {
                        _self.skillOrgIdList = [];
                        $("#searchSkillOrg").val('');
                    } else {
                        _self.skillOrgIdList = data.map(n => n.dbid);
                        $("#searchSkillOrg").val(`${data[0].name} 및 총 ${data.length}개`);
                    }
                }
            });
        });
    },
    dateInit: function () {
        const $interval = $("[data-ax5select='interval']");
        const $startDate = $("#startDate");
        const $endDate = $("#endDate");

        let dateType = "";
        let pattern = "";
        let dateString = "";

        if ($interval.length > 0) {
            if ($interval.ax5select("getValue")[0].value === 'month') {
                dateType = "month";
                pattern = "yyyy-MM";
            } else if ($interval.ax5select("getValue")[0].value === 'year') {
                dateType = "year";
                pattern = "yyyy";
            } else {
                dateType = "day";
                pattern = "yyyy-MM-dd";
            }
        } else {
            dateType = "day";
            pattern = "yyyy-MM-dd";
        }
        dateString = getDateString(pattern);
        $startDate.val(dateString);
        $endDate.val(dateString);

        $('[data-ax5picker="date"]').ax5picker({
            direction: "auto",
            content: {
                type: 'date',
                config: {
                    selectMode: dateType,
                    control: {
                        yearTmpl: "%s년",
                        dayTmpl: "%s"
                    },
                    lang: {
                        yearTmpl: "%s년",
                        months: ['01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'],
                        dayTmpl: "%s"
                    },
                    marker: (function () {
                        const marker = {};
                        marker[ax5.util.date(new Date(), {'return': pattern, 'add': {d: 0}})] = true;

                        return marker;
                    })()
                }
            },
            btns: {
                today: {
                    label: "Today", onClick: function () {
                        this.self
                            .setContentValue(this.item.id, 0, ax5.util.date(dateString, {"return": pattern}))
                            .setContentValue(this.item.id, 1, ax5.util.date(dateString, {"return": pattern}))
                            .close()
                        ;
                    }
                },
                ok: {label: "Close", theme: "default"}
            }
        });
        this.dateFocusOut();
    },
    dateFocusOut: function () {
        $("#startDate, #endDate").on('focusout', function () {
            const $interval = $("[data-ax5select='interval']");
            const sourceName = $(this)[0].name;
            const targetName = sourceName === "startDate" ? "endDate" : "startDate";
            const $sourceDate = $(`#${sourceName}`);
            const $targetDate = $(`#${targetName}`);

            let dateType = $interval.length > 0 ? $interval.ax5select("getValue")[0].value : "day";
            let pattern = "";
            let dateString = "";

            let sourceDate = $sourceDate.val();

            if (dateType === "month") {
                pattern = "yyyy-MM";
                dateString = getDateString(pattern);
                sourceDate = sourceDate.replace(/-/g, "");

                if (/^\d{6}$/.test(sourceDate)) {
                    const year = sourceDate.substring(0, 4);
                    const month = sourceDate.substring(4, 6);

                    const date = new Date(`${year}-${month}`);

                    const isValid =
                        date.getFullYear() === Number(year) &&
                        date.getMonth() + 1 === Number(month);

                    if (isValid) {
                        $sourceDate.val(`${year}-${month}`);
                    } else {
                        $sourceDate.val(dateString);
                    }
                } else {
                    $sourceDate.val(dateString);
                }
            } else if (dateType === "year") {
                pattern = "yyyy";
                dateString = getDateString(pattern);
                sourceDate = sourceDate.replace(/-/g, "");

                if (/^\d{4}$/.test(sourceDate)) {
                    const year = sourceDate.substring(0, 4);

                    const date = new Date(`${year}`);

                    const isValid =
                        date.getFullYear() === Number(year);

                    if (isValid) {
                        $sourceDate.val(`${year}`);
                    } else {
                        $sourceDate.val(dateString);
                    }
                } else {
                    $sourceDate.val(dateString);
                }
            } else {
                pattern = "yyyy-MM-dd";
                dateString = getDateString(pattern);
                sourceDate = sourceDate.replace(/-/g, "");

                if (/^\d{8}$/.test(sourceDate)) {
                    const year = sourceDate.substring(0, 4);
                    const month = sourceDate.substring(4, 6);
                    const day = sourceDate.substring(6, 8);

                    const date = new Date(`${year}-${month}-${day}`);

                    const isValid =
                        date.getFullYear() === Number(year) &&
                        date.getMonth() + 1 === Number(month) &&
                        date.getDate() === Number(day);

                    if (isValid) {
                        $("#sourceDate").val(`${year}-${month}-${day}`);
                    } else {
                        $sourceDate.val(dateString);
                    }
                } else {
                    $sourceDate.val(dateString);
                }
            }
            if (sourceName === "startDate") {
                if ($sourceDate.val() > $targetDate.val()) {
                    $targetDate.val($sourceDate.val());
                }
            } else {
                if ($sourceDate.val() < $targetDate.val()) {
                    $targetDate.val($sourceDate.val());
                }
            }

        });
    }
};

function getOrg(orgList, orgId) {
    for(const n of orgList) {
        if(n.id == orgId) return n;

        if(n.children && n.children.length>0) {
            const result = getOrg(n.children, orgId);

            if (result) {
                return result;
            }
        }
    }

    return null;
}

function orgSpread(orgList) {
    let result = [];
    for(const n of orgList) {
        result.push(n);
        if(n.children && n.children.length>0) {
            let childResult = orgSpread(n.children);
            result = [...result, ...childResult];
        }
    }

    return result;
}

function getDateString(pattern = "yyyyMMddHHmmss") {
    const date = new Date();

    const formatMap = {
        yyyy: String(date.getFullYear()),
        MM: String(date.getMonth() + 1).padStart(2, "0"),
        dd: String(date.getDate()).padStart(2, "0"),
        HH: String(date.getHours()).padStart(2, "0"),
        mm: String(date.getMinutes()).padStart(2, "0"),
        ss: String(date.getSeconds()).padStart(2, "0"),
    };

    return pattern.replace(/yyyy|MM|dd|HH|mm|ss/g, match => formatMap[match]);
}

function ax5selectVal(name) {
    if ($(`[data-ax5select="${name}"]`).length < 1) {
        return '';
    }

    if ($(`[data-ax5select="${name}"]`).ax5select('getValue').length < 1) {
        return '';
    }

    if ($(`[data-ax5select="${name}"]`).ax5select('getValue')[0].value == '0') { // 전체 선택 시
        return '';
    }

    return $(`[data-ax5select="${name}"]`).ax5select('getValue')[0].value;
}

function getHis(time) {
    time = toNumber(time);

    var hour = Math.floor(time / 3600);
    var min  = Math.floor(time % 3600 / 60);
    var sec  = Math.floor(time % 60);

    hour = String(hour).padStart(2,'0');
    min = String(min).padStart(2,'0');
    sec = String(sec).padStart(2,'0');

    return hour + ':' + min + ':' + sec;
}

function getSS(time) {
    var arr = time.split(':');
    return (Number(arr[0]) * 3600) + (Number(arr[1]) * 60) + Number(arr[2]);
}

function toNumber(value) {
    return isNaN(value) || !isFinite(value) ? 0 : Number(value);
}

function executeAction(name, data) {
    return ACTIONS.dispatch(ACTIONS[name], data);
}
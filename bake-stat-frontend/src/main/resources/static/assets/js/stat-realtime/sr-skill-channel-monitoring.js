let userList = [];
let orgList = [];
let agentStatusList = [];
let reasonCodeList = [];

let channelList = [];
let skillList = [];
/**
 * CS 팀별모니터링
 */
var fnObj = {
    type: 'TEAM',
    pageActive: true,
    gridView: {},
    dbID  : [],
    statID: [111, 112, 113, 114, 122, 124]
};

var ACTIONS = axboot.actionExtend(fnObj, {
    pageSearch: function(caller, act, data) {
        const search = caller.searchView.getData();
        axboot.call({
            type: "POST",
            url: "/api/v1/stat/search/skill/org",
            cache: false,
            data: JSON.stringify({orgLevel: 3, ...search}),
            callback: function (res) {
                skillList = res.list;
            }
        }).call({
            type: "POST",
            url: "/api/v1/stat/search/skill/org",
            cache: false,
            data: JSON.stringify({orgLevel: 2}),
            callback: function (res) {
                channelList = res.list;
            }
        }).done(function(){
            if (!(skillList && skillList.length > 0)) {
                axToast.push('스킬이 없습니다');
                return;
            }
            // winkerstart
            createGrid();
            executeAction("searchSkillStat");
        });
    },
    /*
     * 상담사 통계데이터 조회
     */
    searchSkillStat: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/realtime/skill",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                res.list.forEach(n => {
                    executeAction("setStatData", {statData: n});
                });
            }
        });
    },
    setStatData: function (caller, act, data) {
        const statData = data.statData;
        var skill = skillList.find(function(skill) { return skill.dbid == statData.split });
        if(!skill) return;

        var row = {
            dbid : skill.dbid,
            name : skill.name,
            channelId : skill.parentId,
            inqueue : statData.inqueue,
            inbound : statData.onacd,
            outbound : statData.onauxout + statData.onacwout,
            callsoffered : statData.callsoffered,
            acdcalls : statData.acdcalls,
            available : statData.available,
            staffed : statData.staffed,
            onauxin : statData.onauxin,
            onacwin : statData.onacwin,
            acdcalls4 : statData.acdcalls4,
        };

        skill.skillStatus = statData;

        if (!$(`[data-ax5grid="${skill.parentId}"]`).is(':visible')) {
            $(`[data-ax5grid="${skill.parentId}"]`).parent().show();
        }
        console.log(skill);
        console.log(fnObj.gridView);
        fnObj.gridView[skill.parentId].addRow(row);

        // IB건수 내림차순 정렬
        fnObj.gridView[skill.parentId].sort({name: {seq: 0, orderBy: 'desc'}});

        $(`[data-channel="${skill.parentId}"] .cnt`).text(fnObj.gridView[skill.parentId].getSize());

        executeAction("updateSummary");
    },
    updateSummary: function (caller, act, data) {
        var inqueueAll = 0, callsofferedAll = 0, acdcallsAll = 0, acdcalls4All = 0, answerRateAll = 0, serviceLevelAll = 0;

        $('.summ').each(function(i, summ) {
            var skills = skillList.filter(function(skill) { return skill.parentId == $(summ).attr('data-channel') });
            if(!skills) return;
            var inqueue = 0, callsoffered = 0, acdcalls = 0, acdcalls4 = 0, answerRate = 0, serviceLevel = 0;

            skills.forEach(function(skill) {
                if(!skill.skillStatus) return;
                var skillStatus = skill.skillStatus;
                inqueue += Number(skillStatus.inqueue);
                callsoffered += Number(skillStatus.callsoffered);
                acdcalls += Number(skillStatus.acdcalls);
                acdcalls4 += Number(skillStatus.acdcalls4);

                inqueueAll += Number(skillStatus.inqueue);
                callsofferedAll += Number(skillStatus.callsoffered);
                acdcallsAll += Number(skillStatus.acdcalls);
                acdcalls4All += Number(skillStatus.acdcalls4);
            });
            if(callsoffered && callsoffered > 0) {
                answerRate = (Math.round(acdcalls/callsoffered * 10000) / 100);
                serviceLevel = (Math.round(acdcalls4/callsoffered * 10000) / 100);
            } else {
                answerRate = '0';
                serviceLevel = '0';
            }
            $(summ).find('.inqueue').text((inqueue).toLocaleString());
            $(summ).find('.callsoffered').text((callsoffered).toLocaleString());
            $(summ).find('.acdcalls').text((acdcalls).toLocaleString());
            $(summ).find('.answerRate').text((answerRate).toLocaleString());
            $(summ).find('.serviceLevel').text((serviceLevel).toLocaleString());
        });

        if(callsofferedAll && callsofferedAll > 0) {
            answerRateAll = (Math.round(acdcallsAll/callsofferedAll * 10000) / 100);
            serviceLevelAll = (Math.round(acdcalls4All/callsofferedAll * 10000) / 100);
        } else {
            answerRateAll = '0';
            serviceLevelAll = '0';
        }
         $('.summ[data-channel="all"').find('.inqueue').text((inqueueAll).toLocaleString());
         $('.summ[data-channel="all"').find('.callsoffered').text((callsofferedAll).toLocaleString());
         $('.summ[data-channel="all"').find('.acdcalls').text((acdcallsAll).toLocaleString());
         $('.summ[data-channel="all"').find('.answerRate').text((answerRateAll).toLocaleString());
         $('.summ[data-channel="all"').find('.serviceLevel').text((serviceLevelAll).toLocaleString());
    },
});

fnObj.pageStart = function () {
    var _this = this;
    setTimeout(function(){
        _this.pageButtonView.initView();
        _this.searchView.initView();

        executeAction("pageSearch");
    },100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                executeAction("pageSearch");
            },
            "threshold": function () {
                executeAction("thresholdChangeModal");
            },
            "color": function () {
                executeAction("colorChangeModal");
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.skillOrgInit();
    },
    getData: function () {
        return {
            skillOrgIdList: searchObj.skillOrgIdList, // 조직
            adminFlag: $('#adminFlag').prop('checked'),             // 관리자포함
            rtFlag: $('#rtFlag').prop('checked')                    // 자동조회
        }
    }
});

/*
 * grid 생성
 */
function createGrid() {
    const search = fnObj.searchView.getData();

    Object.keys(fnObj.gridView).forEach(function(key) {
        fnObj.gridView[key].target.destroy();
        delete fnObj.gridView[key];
        $(`[data-channel="${key}"]`).remove();
    });
    
    const channelCnt = skillList.reduce((acc,skill) => {
        acc[skill.parentId] = (acc[skill.parentId] ?? 0) +1;
        return acc;
    }, {});
    $(".sum-container").html('');
    channelList.forEach(function(channel) {
        if (channelCnt[channel.dbid] > 0) {
            $(".sum-container").append(
                `<div data-ax-tr>
                    <div class="summ" data-channel="${channel.dbid}">
                        <div data-ax-td style="width: 180px;">
                            <div data-ax-td-label>${channel.name}</div>
                            <div data-ax-td-wrap="">
                                <em class="inqueue">0</em>
                            </div>
                        </div>
                        <div data-ax-td style="width: 160px;">
                            <div data-ax-td-label>인입호</div>
                            <div data-ax-td-wrap="">
                                <em class="callsoffered">0</em>
                            </div>
                        </div>
                        <div data-ax-td style="width: 160px;">
                            <div data-ax-td-label>응대호</div>
                            <div data-ax-td-wrap="">
                                <em class="acdcalls">0</em>
                            </div>
                        </div>
                        <div data-ax-td style="width: 160px;">
                            <div data-ax-td-label>응대율</div>
                            <div data-ax-td-wrap="">
                                <em class="answerRate">0</em>%
                            </div>
                        </div>
                        <div data-ax-td style="width: 160px;">
                            <div data-ax-td-label>S/L</div>
                            <div data-ax-td-wrap="">
                                <em class="serviceLevel">0</em>%
                            </div>
                        </div>
                    </div>
                </div>`
            );
            $('.grid-container').append(`<div class="grid-wrapper" data-channel="${channel.dbid}">
                                           <div class="grid-title">${channel.name} (<span class="cnt">0</span>)</div>
                                           <div data-ax5grid="${channel.dbid}"></div>
                                        </div>`);
            
            fnObj.gridView[channel.dbid] = axboot.viewExtend(axboot.gridView, {
                initView: function () {
                    this.target = axboot.gridBuilder({
                        showLineNumber: false,
                        showRowSelector: false,
                        multipleSelect: false,
                        page: {display: false},
                        target: $(`[data-ax5grid="${channel.dbid}"]`),
                        columns: [
                            {key: "dbid", width: 0, align: 'center', label: "DBID"},
                            {key: "channelId", width: 0, align: 'center', label: "channelId"},
                            {key: "name", width: '*', align: 'center', label: "스킬"},
                            {key: "inqueue", width: 70, align: 'center', label: "대기호"},
                            {key: "callsoffered", width: 70, align: 'center', label: "인입호"},
                            {key: "acdcalls", width: 70, align: 'center', label: "응대호"},
                            {key: "answerRate", width: 70, align: 'center', label: "응대율",
                                formatter: function() {
                                    const callsoffered = this.item["callsoffered"];
                                    const acdcalls = this.item["acdcalls"];
                                    if(callsoffered && callsoffered > 0) {
                                        return (Math.round(acdcalls/callsoffered * 10000) / 100) + '%';
                                    } else {
                                        return '0%';
                                    }
                                }
                            },
                            {key: "serviceLevel", width: 70, align: 'center', label: "S/L",
                                formatter: function() {
                                    const callsoffered = this.item["callsoffered"];
                                    const acdcalls4 = this.item["acdcalls4"];
                                    if(callsoffered && callsoffered > 0) {
                                        return (Math.round(acdcalls4/callsoffered * 10000) / 100) + '%';
                                    } else {
                                        return '0%';
                                    }
                                }
                            },
                            {key: "dummy", width: 5, align: 'center', label: ""},
                            {key: "available", width: 70, align: 'center', label: "로그인"},
                            {key: "staffed", width: 70, align: 'center', label: "대기"},
                            {key: "inbound", width: 70, align: 'center', label: "IN통화중"},
                            {key: "outbound", width: 70, align: 'center', label: "OUT통화중"},
                            {key: "onacwin", width: 70, align: 'center', label: "후처리"},
                            {key: "onauxin", width: 70, align: 'center', label: "이석"},
                        ],
                        body: {
                            onClick: function () {
                                this.self.select(this.dindex, {selectedClear: true});
                                this.seletedIndex = this.dindex;
                            }
                        }
                    });
                },
                getSize: function() {
                    return this.target.list.length;
                },
                getRow: function(_data) {
                    var result = this.target.list;
                    Object.keys(_data).forEach(function(key) {
                        result = result.filter(function(row) {return row[key] === _data[key]});
                    });
                    return result;
                },
                addRow: function(_data) {
                    this.target.addRow(_data, "last");
                    const size = this.getSize();
                    const wrapperSize = (size+1)*28 +32;
                    const containerSize = (size+1)*28;
                    $(`.grid-wrapper[data-channel='${_data.channelId}']`).height(wrapperSize+'px');
                    $(`.grid-wrapper [data-ax5grid='${_data.channelId}'] [data-ax5grid-container='root']`).height(containerSize+'px');
                },
                deleteRow: function(_data) {
                    var _this = this;
                    var rows = _this.getRow(_data);
                    if (rows.length > 0) {
                        rows.forEach(function(row) {
                            _this.target.deleteRow(row.__index);
                        });
                    }
                },
                getValue: function(_data, key) {
                    var rows = this.getRow(_data);
                    if (rows.length == 1) {
                        return rows[0][key];
                        
                    } else if (rows.length < 1) {
                        return '';
                        
                    } else {
                        console.error('getValue for 1 row');
                    }
                },
                setValue: function(_data, key, value) {
                    var _this = this;
                    var rows = _this.getRow(_data);
                    rows.forEach(function(row) {
                        _this.target.setValue(row.__index, key, value);
                    });
                },
                sort: function(_sortInfo) {
                    this.target.setColumnSort(_sortInfo);
                },
                updateRow: function(_data, row) {
                    var rows = this.getRow(_data);
                    
                    if (rows.length == 1) {
                        var idx = rows[0].__index;
                        this.target.updateRow($.extend(rows[0], row), idx);
                        
                    } else if (rows.length < 1) {
                        this.addRow(row);
                        
                    } else {
                        console.error('updateRow for 1 row');
                    }
                }
            });
            
            fnObj.gridView[channel.dbid].initView();
        }
    });
}
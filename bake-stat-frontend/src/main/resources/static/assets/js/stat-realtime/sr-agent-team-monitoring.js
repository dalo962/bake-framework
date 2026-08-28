let userList = [];
let orgList = [];
let agentStatusList = [];
let reasonCodeList = [];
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
            type: "GET",
            url: "/api/v1/system/org",
            cache: false,
            data: {orgLevel: 3, ...search},
            callback: function (res) {
                orgList = res.list;
            }
        }).call({
            type: "GET",
            url: "/api/v1/system/user",
            cache: false,
            data: {hasOrg:true, ...search},
            callback: function (res) {
                userList = res.list;
            }
        }).done(function(){
            if (!(userList && userList.length > 0)) {
                axToast.push('소속 상담사가 없습니다');
                return;
            }
            // winkerstart
            createGrid();
            executeAction("searchAgentStat");
        });
    },
    /*
     * 상담사 통계데이터 조회
     */
    searchAgentStat: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/realtime/agent",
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
        var ag = userList.find(function(ag) { return ag.id == statData.logid });
        if(!ag) return;
        const isLevel3 = orgList.find(n => n.id == ag.orgId);
        if(!isLevel3) return;

        const agentStatus = executeAction("getAgStatus", {workmode: statData.workmode, reason: statData.auxreason});
        const agentReason = executeAction("getAgReason", {reason: statData.auxreason});

        ag.agentStatus = agentStatus;
        ag.agentReason = agentReason;

        var row = {
            userId    : ag.id,
            userName  : ag.userNm,
            orgCd     : ag.orgId,
            workmode  : statData.workmode,
            auxreason : statData.auxreason,
            agtime    : statData.agtime,
            acdcalls  : statData.acdcalls,
            outoffcalls: statData.acwoutoffcalls + statData.auxoutoffcalls
        };

        if (agentStatus.mark == 'logout') {
            fnObj.gridView[ag.orgId].deleteRow({userId: ag.id}); // 로그아웃 인원 제외

            if (fnObj.gridView[ag.orgId].getData().length < 1) {
                $(`[data-ax5grid="${ag.orgId}"]`).parent().hide();
            }
        } else {
            if (!$(`[data-ax5grid="${ag.orgId}"]`).is(':visible')) {
                $(`[data-ax5grid="${ag.orgId}"]`).parent().show();
            }
            fnObj.gridView[ag.orgId].addRow(row);
        }

        // IB건수 내림차순 정렬
        fnObj.gridView[ag.orgId].sort({acdcalls: {seq: 0, orderBy: 'desc'}});

        $(`[data-org="${ag.orgId}"] .cnt`).text(fnObj.gridView[ag.orgId].getSize());

        executeAction("updateSummary");
    },
    updateSummary: function (caller, act, data) {
        $('.summ').each(function(i, summ) {
            var agents = userList.filter(function(ag) { return ag.divCode == $(summ).attr('data-divcd') });
            var total = 0, talk = 0, acw = 0, ready = 0, aux = 0;

            agents.forEach(function(ag) {
                if(!ag.agentStatus) return;
                var statusMark = ag.agentStatus.mark;

                if (statusMark == 'ib' || statusMark == 'ob') {
                    talk++;

                } else if (statusMark == 'acw') {
                    acw++;

                } else if (statusMark == 'ready') {
                    ready++;

                } else if (statusMark == 'aux') {
                    aux++;

                }

                if (statusMark != 'logout') {
                    total++;
                }
            });

            $(summ).find('.total').text((total).toLocaleString());
            $(summ).find('.talk').text((talk).toLocaleString());
            $(summ).find('.acw').text((acw).toLocaleString());
            $(summ).find('.ready').text((ready).toLocaleString());
            $(summ).find('.aux').text((aux).toLocaleString());
        });
    },
    getAgStatus: function (caller, act, data) {
        const workmode = data.workmode;
        const reason = data.reason;
        var st = agentStatusList.find(function(e) { return e.code == workmode });
        if (!st) {
            return agentStatusList.find(function(e) { return e.code == '23' });
        }

        // 이석이면서 사유가 없는 경우, 로그인 상태
        const reasonObj = executeAction("getAgReason", {reason: reason});
        if (st.code == '8' && reason != undefined && reasonObj.code == '0') {
            return {code: '0', text: '로그인', mark: 'login', tmText: '이석', tmMark: 'aux'};
        }

        return st;
    },
    getAgReason: function (caller, act, data) {
        const reason = data.reason;
        var st = reasonCodeList.find(function(e) { return e.code == reason });
        if (!st) {
            return {code: '0', text: '로그인'};
        }

        return st;
    },

    colorChangeModal: function(caller, act, data) {
        dsModal({
            progCd: 'sr-user-setting-color-modal',
            width: 600,
            height: 900,
            sendData: {
            },
            callback: function (data) {
            }
        });
    },

    thresholdChangeModal: function(caller, act, data) {
        dsModal({
            progCd: 'sr-user-setting-threshold-modal',
            width: 600,
            height: 900,
            sendData: {
            },
            callback: function (data) {
            }
        });
    },
});

fnObj.pageStart = function () {
    var _this = this;
    axboot.call({
        type: "GET",
        url: "/api/v1/stat/common-code/agent-status/private",
        data: {},
        callback: function (res) {
            res.list.forEach(n => {
                agentStatusList.push({
                    code: n.code,
                    text: n.data1,
                    mark: n.data2,
                    color: n.data3,
                    threshold: n.data4,
                    tmText: n.data1,
                    tmMark: n.data2
                });
            });
        }
    }).call({
        type: "GET",
        url: "/api/v1/cme/common/type",
        data: {groupCode: 'ReasonCode'},
        callback: function (res) {
            res.list.forEach(n => {
                reasonCodeList.push({
                    code: n.typeCode,
                    text: n.alias,
                });
            });
        }
    }).done(function(){
        _this.pageButtonView.initView();
        _this.searchView.initView();

        executeAction("pageSearch");
    });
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
        searchObj.orgInit();
    },
    getData: function () {
        return {
            orgIdList: searchObj.orgIdList, // 조직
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
        $(`[data-org="${key}"]`).remove();
    });
    
    const userCnt = userList.reduce((acc,user) => {
        acc[user.orgId] = (acc[user.orgId] ?? 0) +1;
        return acc;
    }, {});
    orgList.forEach(function(org) {
        if (userCnt[org.id] > 0) {

            $('.grid-container').append(`<div class="grid-wrapper" data-org="${org.id}" data-divcd="${org.divCode}">
                                           <div class="grid-title">${org.pathName} (<span class="cnt">0</span>)</div>
                                           <div data-ax5grid="${org.id}"></div>
                                        </div>`);
            
            fnObj.gridView[org.id] = axboot.viewExtend(axboot.gridView, {
                initView: function () {
                    this.target = axboot.gridBuilder({
                        showLineNumber: false,
                        showRowSelector: false,
                        multipleSelect: false,
                        page: {display: false},
                        target: $(`[data-ax5grid="${org.id}"]`),
                        columns: [
                            {key: "userName", width: '*', align: 'center', label: "상담사"},
                            {key: "workmode",      width: 70,  align: 'center', label: "상태", styleClass: 'td-status'
                                ,formatter: function() {
                                    var agentStatus = executeAction("getAgStatus", {workmode:this.value , reason:this.item['auxreason']});

                                    return `<div class="status" style="background-color: ${agentStatus.color}">${agentStatus.text}</div>`;
                                }
                            },
                            {key: "agtime",      width: 75,  align: 'center', label: "유지시간"
                                ,formatter: function() {
                                    // 로그아웃인 경우 상태유지시간 미표기
                                    var agentStatus = executeAction("getAgStatus", {workmode:this.item['workmode'] , reason:this.item['auxreason']});
                                    if (agentStatus.mark == 'logout') {
                                        return '--:--:--';
                                    }
                                    
                                    // 임계치
                                    const th = agentStatus.threshold;
                                    if (th &&toNumber(th) > 0) {
                                        if (toNumber(this.value) >= toNumber(th)) {
                                            return `<div class="timeout">${getHis(this.value)}</div>`;
                                        }
                                    }
                                    
                                    return getHis(this.value);
                                }
                            },
                            {key: "auxreason",      width: 70,  align: 'center', label: "사유"
                                ,formatter: function() {
                                    var agentStatus = executeAction("getAgStatus", {workmode:this.item['workmode'] , reason:this.value});
                                    if (agentStatus.code != '4' || !this.value) {
                                        return ''; // 이석 아닌 경우 사유 미노출
                                    }
                                    const agentReason = executeAction("getAgReason", {reason: this.value});
                                    return agentReason.text;
                                }
                            },
                            {key: "acdcalls",     width: 45, align: 'center',    label: "IB"},
                            {key: "outoffcalls",     width: 45, align: 'center',    label: "OB"}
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
            
            fnObj.gridView[org.id].initView();
        }
    });
}
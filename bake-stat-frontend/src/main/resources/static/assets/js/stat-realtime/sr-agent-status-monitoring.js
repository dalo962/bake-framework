let userList = [];
let userIdList = [];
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
            data: {orgLevel: 2, ...search},
            callback: function (res) {
                orgList = res.list;
            }
        }).call({
            type: "GET",
            url: "/api/v1/system/user",
            cache: false,
            data: search,
            callback: function (res) {
                userList = res.list;
            }
        }).done(function(){
            if (!(userList && userList.length > 0)) {
                axToast.push('소속 상담사가 없습니다');
                return;
            }

            $('.total').text(0);

            // 대기중 그룹별 summary
            var grpSumm = ``;
            orgList.forEach(function(e) {
                grpSumm += `${e.orgName} (<em class="cnt" data-key="${e.id}">0</em>) `;
            });
            $('#grp-summ').html(grpSumm);

            var grpSumm2 = '';
            orgList.forEach(function(e) {
                grpSumm2 += `<div class="summary-card"><div class="label">${e.orgName}</div><div class="count" data-key="${e.id}">0</div></div>`;
            });
            $('.summary-bar').html(grpSumm2);



            // 이석 상세 사유별 summary
            var auxSumm = ``;
            reasonCodeList.forEach(function(e){
                auxSumm += `${e.text} (<em class="cnt" data-key="${e.code}">0</em>) `;
            });
            $('#aux-summ').html(auxSumm);

            Object.values(fnObj.gridView).forEach(function(grid) {
                grid.clear();
            });

            // winkerstart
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
        // 개별 갱신
        var newStatus = executeAction("getAgStatus", {workmode: statData.workmode, reason: statData.auxreason});
        const oldStatus = ag.statData && executeAction("getAgStatus", {workmode: ag.statData.workmode, reason: ag.statData.auxreason});

        if(oldStatus && newStatus.mark != oldStatus.mark) {
            fnObj.gridView[oldStatus.mark].deleteRow({userId: ag.id});
            executeAction("updateSummary", {key:oldStatus.mark});
        }
        const arrPath = ag.pathName && ag.pathName.split('>');
        const arrId = ag.pathId && ag.pathId.split('>');
        fnObj.gridView[newStatus.mark].addRow({
            userId  : ag.id,
            level1Cd: arrId?.[0] ?? 0,
            level2Cd: arrId?.[1] ?? 0,
            level3Cd: arrId?.[2] ?? 0,
            level1Nm: arrPath?.[0] ?? '',
            level2Nm: arrPath?.[1] ?? '',
            level3Nm: arrPath?.[2] ?? '',
            userName: ag.userNm,
            workmode: statData.workmode,
            auxreason: statData.auxreason,
            agtime: statData.agtime
        });
        executeAction("updateSummary", {key:newStatus.mark});

        ag.statData = statData;

        fnObj.gridView[newStatus.mark].sort({agtime: {seq: 0, orderBy: 'desc'}});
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
    updateSummary: function (caller, act, data) {
        const key = data.key
        var grid = fnObj.gridView[key];
        var cnt = grid.getSize();
        $(`.summ.${key}`).find('.total').text(cnt);

        // 대기 그룹별 summary
        if (key == 'ready') {
            $('#grp-summ [data-key]').each(function(i, summ) {
                var level2Cd = $(summ).attr('data-key');
                $(summ).text(grid.getRow({level2Cd: level2Cd}).length);
            });
            $('.summary-bar [data-key]').each(function(i, summ) {
                var level2Cd = $(summ).attr('data-key');
                $(summ).text(grid.getRow({level2Cd: level2Cd}).length);
            });
        }

        // 이석 사유별 summary
        if (key == 'aux') {
            $('#aux-summ [data-key]').each(function(i, summ) {
                var reason = $(summ).attr('data-key');
                $(summ).text(grid.getRow({auxreason: toNumber(reason)}).length);
            });
        }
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

    //    getThreshold(fnObj.type);
        createGrid();
        ACTIONS.dispatch(ACTIONS.pageSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.pageSearch);
            },
            "threshold": function () {
                executeAction("thresholdChangeModal");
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
//            agent: zTreeCheckValues(fnObj.treeView.agent, 2),    // 상담사
            adminFlag: $('#adminFlag').prop('checked'),          // 관리자포함
            rtFlag: $('#rtFlag').prop('checked')                 // 자동조회
        }
    }
});

/*
 * grid 생성
 */
function createGrid() {
    var columns = {
        default: [
            {key: 'level2Nm', width: '*', label: '그룹'},
            {key: 'level3Nm', width: '*', label: '팀'},
            {key: 'userName',   width: '*', label: '상담사'},
            {key: 'agtime',        width: 100, label: '유지시간'
                ,formatter: function() {
                    // 임계치
                    var st = executeAction("getAgStatus", {workmode: this.item['workmode'], reason: this.item['auxreason']});
                    var th = st.threshold;
                    if (th && th > 0) {
                        if (toNumber(this.value) >= toNumber(th)) {
                            return `<div class="timeout">${getHis(this.value)}</div>`;
                        }
                    }

                    return getHis(this.value);
                }
            }
        ],
        aux: [
            {key: 'level2Nm', width: '*', label: '그룹'},
            {key: 'level3Nm', width: '*', label: '팀'},
            {key: 'userName',   width: '*', label: '상담사'},
            {key: 'auxreason',        width: 120, label: '상세사유'
                ,formatter: function() {
                    return executeAction("getAgReason", {reason: this.value}).text;
                }
            },
            {key: 'agtime',        width: 100, label: '유지시간'
                ,formatter: function() {
                    // 임계치
                    var st = executeAction("getAgStatus", {workmode: this.item['workmode'], reason: this.item['auxreason']});
                    var th = st.threshold;
                    if (th && th > 0) {
                        if (toNumber(this.value) >= toNumber(th)) {
                            return `<div class="timeout">${getHis(this.value)}</div>`;
                        }
                    }

                    return getHis(this.value);
                }
            }
        ],
        logout: [
            {key: 'level2Nm', width: '*', label: '그룹'},
            {key: 'level3Nm', width: '*', label: '팀'},
            {key: 'userName',   width: '*', label: '상담사'}
        ]
    };

    ['ready', 'ib', 'ob', 'acw', 'aux', 'logout'].forEach(function(e) {
        fnObj.gridView[`${e}`] = axboot.viewExtend(axboot.gridView, {
            initView: function() {
                this.target = axboot.gridBuilder({
                    showLineNumber: false,
                    showRowSelector: false,
                    multipleSelect: false,
                    page: {display: false},
                    target: $(`[data-ax5grid="${e}"]`),
                    columns: columns[e] || columns['default'],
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
            sort: function(_sortInfo) {
                this.target.setColumnSort(_sortInfo);
            },
            setValue: function(_data, key, value) {
                var _this = this;
                var rows = _this.getRow(_data);
                rows.forEach(function(row) {
                    _this.target.setValue(row.__index, key, value);
                });
            }
        });

        fnObj.gridView[`${e}`].initView();
    });
}
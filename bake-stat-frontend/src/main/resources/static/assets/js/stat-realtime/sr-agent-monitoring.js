let userList = [];
let orgList = [];
let agentStatusList = [];
let reasonCodeList = [];
/**
 * CS 상담사모니터링
 */
var fnObj = {
    type: 'AGENT',
    pageActive: true,
    dbID  : [],
    statID: [105, 111, 112, 113, 114],
//    statID: [105],
    done: false,
    mrGrid: null,
    resizeTimer: null,
};

var ACTIONS = axboot.actionExtend(fnObj, {
    pageSearch: function (caller, act, data) {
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
            data: search,
            callback: function (res) {
                userList = res.list;
            }
        }).done(function(){
            if (!(userList && userList.length > 0)) {
                $('.no-data').show();
                $('.grid').addClass('transparent');
                axToast.push('소속 상담사가 없습니다');
                return;
            }
            executeAction("createOrgBox");
            executeAction("searchAgentStat");
        });
    },
    /*
     * 조직 box DOM 생성
     */
    createOrgBox: function (caller, act, data) {
        if (fnObj.mrGrid && !fnObj.mrGrid._isDestroyed) {
            fnObj.mrGrid.destroy(true);
        }

        if (!(orgList && orgList.length > 0)) {
            wsClose();
            $('.no-data').show();
            $('.grid').addClass('transparent');

            return;
        }

        orgList.forEach(function(o) {
            var user = userList.find(function(ag) {return ag.orgId == o.id});
            if (!user) {
                return; // 소속 상담사 없는 경우 return
            }

            if ($('.no-data').is(':visible')) {
                $('.no-data').hide();
            }

            $('.box-container > .grid').append(
                `<div class="grid-item">
                    <div class="item-content">
                        <div class="box-wrapper" id="box-${o.id}">
                            <div class="box">
                                <div class="title">${o.pathName}</div>
                                <div>
                                    <span class="summ" data-value="all">로그인 <em class="cnt">0</em></span>
                                    <span class="summ" data-value="ready">대기 <em class="cnt">0</em></span>
                                    <span class="summ" data-value="ib">I/B <em class="cnt">0</em></span>
                                    <span class="summ" data-value="ob">O/B <em class="cnt">0</em></span>
                                    <span class="summ" data-value="acw">후처리 <em class="cnt">0</em></span>
                                    <span class="summ" data-value="aux">이석 <em class="cnt">0</em></span>
                                </div>
                                <div class="item-wrapper"></div>
                            </div>
                        </div>
                    </div>
                </div>`
            );
        });
        executeAction("createGrid");
    },
    /*
     * 상담사 DOM 생성
     */
    setItem: function (caller, act, data) {
        const ag = data.ag;
        const statData = data.statData;

        const _this = this;
        const search = fnObj.searchView.getData();

        var $box = $(`#box-${ag.orgId}`);
        if ($(`#item-${ag.id}`).length < 1) {
            // item 생성
            var $item = $(`<div class="item" id="item-${ag.id}" title="${statData.extension}">
                               <p class="status" data-stat-id="workmode"></p>
                               <p class="agtime" data-stat-id="agtime"></p>
                               <p class="name">${ag.userNm}</p>
                           </div>`);

            $box.find('.item-wrapper').append($item);

            // 조회항목 조건에 따라 데이터 show/hide
            $('.viewdata').each(function() {
                $item.find('.' + $(this).val()).toggle($(this).prop('checked'));
            });
        }

        var $item = $(`#item-${ag.id}`);
        // 내선
        $item.attr('title', statData.extension);

        // 상태
        var $p = $item.find(`[data-stat-id="workmode"]`);
        const agentStatus = executeAction("getAgStatus", {workmode: statData.workmode, reason: statData.auxreason});
        const agentReason = executeAction("getAgReason", {reason: statData.auxreason});

        if (agentStatus.code == 4) {
            $p.text(agentReason.text); // 이석인 경우 상세사유 표기
        } else {
            $p.text(agentStatus.text);
        }
        $p.attr('data-status-color', agentStatus.mark);
        if ($item.attr('data-status-mark') == "logout" && agentStatus.mark != "logout") {
            $item.find('.agtime').text(getHis(0));
        }

        if (agentStatus.mark == "logout") { // 로그오프포함인 경우
            $item.find('.agtime').text('--:--:--');
            if (search.logoffFlag) {
                $item.show();
            }
        }

        // 이석 상세 사유
        if (agentStatus.code == 4) {
            $item.find('.status').text(agentReason.text); // 이석인 경우 상세사유 표기
        } else {
            $item.find('.status').text(agentStatus.text);
        }

        if(agentStatus.mark) {
            $item.find('.status').css("background-color", agentStatus.color);
        }

        $item.attr('data-status', agentStatus.code);
        $item.attr('data-status-mark', agentStatus.mark);
        $item.attr('data-reason', agentReason.code);

        // 상태 유지 시간
        const $agTime = $item.find(`[data-stat-id="agtime"]`);
        if ($item.attr('data-status-mark') == "logout") {
            // 로그아웃인 경우 시간 미표기
            $agTime.text('--:--:--');
            $item.attr('data-agtime', '0');
        } else {
            $agTime.text(getHis(statData.agtime));
            $item.attr('data-agtime', statData.agtime);
        }

        // 임계치
        var th = agentStatus.threshold;
//         fnObj.threshold[$item.attr('data-status-mark')];
        if (th && toNumber(th) > 0 && statData.agtime >= toNumber(th)) {
            $p.addClass('timeout');
        } else {
            $p.removeClass('timeout');
        }
    },
    /*
     * Muuri Grid - create
     */
    createGrid: function (caller, act, data) {
        if (fnObj.mrGrid && !fnObj.mrGrid._isDestroyed) {
            fnObj.mrGrid.destroy(true);
        }

        fnObj.mrGrid = new Muuri('.grid', {
            items         : '.grid-item',
            dragEnabled   : true, // 드래그 가능 설정
            layoutOnInit  : true, // 초기 레이아웃에서 바로 정렬되도록 설정
            layoutDuration: 0,    // 레이아웃 변경 시 지속 시간 설정
            layoutOnResize: 0     // 창 크기 변경 시 레이아웃 재정렬
        });

        fnObj.mrGrid.on('dragStart', function(item) {
            // 시작 위치값
            item._pX = item._tX;
            item._pY = item._tY;

        }).on('dragReleaseEnd', function(item) {
            // 시작 위치값과 drag 후 위치값 다른 경우 sync&layout
            if (!(item._pX == item._tX && item._pY == item._tY)) {
                fnObj.mrGrid.synchronize(); // item 순서가 달라졌으므로 현재 DOM과 sync
                executeAction("mrGridLayout");
            }
        });

        window.removeEventListener('resize', this.mrGridLayout);
        window.addEventListener('resize', this.mrGridLayout);
    },

    updateBox: function (caller, act, data) {
        const $target = data.target;

        const search = fnObj.searchView.getData();

        if (!$target) {
            $target = $('.box-wrapper');
        }

        var doLayout = false;

        $target.each(function() {
            var $this = $(this);
            var loginCnt = $this.find('.item:not([data-status-mark="logout"])').length;

            // summary
            $this.find('.summ[data-value="all"] .cnt').text(loginCnt);
            $this.find('.summ:not([data-value="all"])').each(function(i, summ) {
                var cnt = 0;
                var mark = $(summ).attr('data-value');
                if (mark == 'aux') {
                    cnt = $this.find(`.item[data-status-mark="${mark}"][data-reason!="0"]`).length;
                } else {
                    cnt = $this.find(`.item[data-status-mark="${mark}"]`).length;
                }
                $(summ).find('.cnt').text(cnt);
            });

            // sort (상태, 상태유지시간)
            var items = $this.find('.item').sort(function(a, b) {
                var s1 = toNumber($(a).attr('data-status'));
                var s2 = toNumber($(b).attr('data-status'));
                var n1 = toNumber($(a).attr('data-agtime'));
                var n2 = toNumber($(b).attr('data-agtime'));

                return s1 - s2 || n1 - n2;
            });

            $this.find('.item-wrapper').html(items);

            // 보여지는 item 개수가 달라진 경우 grid layout refresh
            var cnt = search.logoffFlag ? items.length : loginCnt;

            if (cnt > 0) {
                if (!$this.is(':visible')) {
                    $this.closest('.item-content').show();
                    fnObj.mrGrid.refreshItems().layout();
                    doLayout = true;
                }
            } else {
                if ($this.is(':visible')) {
                    $this.closest('.item-content').hide();
                    fnObj.mrGrid.refreshItems().layout();
                    doLayout = true;
                }
            }

            if (toNumber($this.attr('data-cnt')) != cnt) {
                doLayout = true;
            }

            $this.attr('data-cnt', cnt);
        });

        if (doLayout) {
            executeAction("mrGridLayout");
        }
    },
    /*
     * Muuri Grid - layout
     * 동일한 라인의 item(box)은 동일한 높이로 맞춰주기 위함 (가시성)
     */
    mrGridLayout: function (caller, act, data) {
        var $items = $('.box:visible');

        clearTimeout(fnObj.resizeTimer);

        if (!fnObj.mrGrid || fnObj.mrGrid._isDestroyed) {
            return;
        }

        fnObj.resizeTimer = setTimeout(function() {
            if ($items.length > 0) {
                // 라인당 box 개수
                var top0 = $items.eq(0).offset().top;
                var size = $items.filter(function(i, e) { return $(e).offset().top == top0 }).length;

                // 각 라인마다 max height를 구해서 나머지 box도 동일하게 높이 지정
                for (var i=0; i<$items.length; i+=size) {
                    var arr = $items.slice(i, i+size);
                    var maxH = arr.sort(function(a, b) { return b.offsetHeight - a.offsetHeight })[0].offsetHeight;

                    arr.each(function(i, box) {
                        $(box).parent().height(maxH);
                    });
                }

                // grid layout
                fnObj.mrGrid.refreshItems().layout();
            }

        }, 300);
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
        const ag = userList.find(function(ag) { return ag.id == statData.logid });
        if(ag) {
            executeAction("setItem", {ag: ag, statData: statData});
            executeAction("updateBox", {target: $(`#box-${ag.orgId}`)});
        }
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
        fnObj.pageButtonView.initView();
        fnObj.searchView.initView();

        // 조회항목 변경 이벤트
        $('.viewdata').on('change', function() {
            if ($('.viewdata:checked').length < 1) {
                axToast.push('1개 이상 선택하세요');
                $(this).prop('checked', true);

                return;
            }

            $('.' + $(this).val()).toggle($(this).prop('checked'));
            executeAction("mrGridLayout");
        });

        ACTIONS.dispatch(ACTIONS.pageSearch);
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
        const filter = $("#filter").val();
        return {
            orgIdList: searchObj.orgIdList, // 조직
            filter: filter, // 상담사
            logoffFlag: $('#logoffFlag').prop('checked'),                              // 로그오프포함
            rtFlag: $('#rtFlag').prop('checked'),                                      // 자동조회
        }
    }
    
});
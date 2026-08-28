let ref = '';

let objectIdList = [];
let factorIdList = [];
let statType = '';
let firstFlag = false;

let factorList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    statSearch: function (caller, act, data) {
        if(statType === "org") {
            axboot.ajax({
                type: "GET",
                url: "/api/v1/system/user",
                cache: false,
                data: {orgIdList: objectIdList},
                callback: function (res) {
                    if(res.list.length > 0) {
                        const userList = res.list;
                        axboot.ajax({
                            type: "GET",
                            url: "/api/v1/stat/realtime/agent",
                            cache: false,
                            data: {},
                            callback: function (res) {
                                const list = [];
                                res.list.forEach(n => {
                                    const agent = userList.find(m => (n.logid == m.id));
                                    if(agent) {
                                        list.push({...agent, dbid: agent.id});
                                        parent.pulseObj[agent.id] = parent.pulseObj[agent.id] ?? {};
                                        factorIdList.forEach(m => {
                                            parent.pulseObj[agent.id][m] = parent.pulseObj[agent.id][m] ?? [];
                                            parent.pulseObj[agent.id][m].push(ref);
                                        });
                                    }
                                });

                                caller.gridView01.setData(list);
                                if(firstFlag === true) {
                                    const gridSize = caller.gridView01.getData().length;
                                    let layoutHeight = (27* gridSize) + 20;
                                    layoutHeight = (layoutHeight+10)+"px";
                                    $('.ax-body-modal [data-ax5layout]').css("height", layoutHeight);
                                    caller.gridView01.target.setHeight(layoutHeight);

                                    $(parent.window.modalObj[ref].target)
                                }
                            }
                        });
                    }
                }
            });

        } else if (statType === "skill") {
            axboot.ajax({
                type: "POST",
                url: "/api/v1/stat/search/skill/org",
                cache: false,
                data: JSON.stringify({skillOrgIdList: objectIdList}),
                callback: function (res) {
                    if(res.list.length > 0) {
                        const skillList = res.list.filter(n => objectIdList.includes(n.dbid));
                        axboot.ajax({
                            type: "GET",
                            url: "/api/v1/stat/realtime/skill",
                            cache: false,
                            data: {},
                            callback: function (res) {
                                const list = [];
                                orgSpread(skillList).forEach(n => {
                                    const skillStat = res.list.find(m => (m.split == n.dbid));
                                    if(skillStat) {
                                        list.push({...skillStat, dbid: n.dbid, name: n.name});
                                        parent.pulseObj[n.dbid] = parent.pulseObj[n.dbid] ?? {};
                                        factorIdList.forEach(m => {
                                            parent.pulseObj[n.dbid][m] = parent.pulseObj[n.dbid][m] ?? [];
                                            parent.pulseObj[n.dbid][m].push(ref);
                                        });
                                    }
                                });
                                caller.gridView01.setData(list);
                            }
                        });
                    }
                }
            });
        }
    },
    sendObjDataToParent: function (caller, act, data) {

    }
});

fnObj.pageStart = function () {
    const _this = this;

    ref = $("#v-ref").val();
    $(".ax-body").on("click", function() {
        if((Number(parent.modalObj[ref].target.css("z-index"))+1 != parent.modalZIndex)) {
            parent.modalObj[ref].target.css("z-index", parent.modalZIndex++);
        }
    });

    objectIdList = parent.modalObj[ref].getData().objectIdList;
    factorIdList = parent.modalObj[ref].getData().factorIdList;
    statType = parent.modalObj[ref].getData().statType;
    firstFlag = parent.modalObj[ref].getData().firstFlag;

    let groupCode = "N";
    if(statType === "org") {
        groupCode = "CAGENT";
    } else if (statType === "skill") {
        groupCode = "CSKILL";
    }
    axboot.call({
        type: "GET",
        url: "/api/v1/stat/common-code",
        data: {groupCode: groupCode},
        callback: function (res) {
            factorList = res.list;
        }
    }).call({
        type: "GET",
        url: "/api/v1/system/user",
        data: {orgIdList: objectIdList},
        callback: function (res) {
            userList = res.list;
        }
    }).done(function() {
        _this.gridView01.initView();

        _this.gridView01.resize();

        executeAction("statSearch");
    });
};

/**
 * gridView
 */
fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function (data) {
        this.target = axboot.gridBuilder({
            showRowSelector: false,
            sortable: true,
            showLineNumber: false,
            virtualScrollY: false,
            virtualScrollX: false,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: this.createColumns(),
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.dependencySearch, this.item);
                    } else {
                        this.self.select(this.dindex);
                    }
                }
            }
        });
    },
    createColumns: function () {
        const columns = [
            {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true}
        ];
        if(statType === "org") {
            columns.push({key: "userNm", label: "상담사", width: 100, align: "center", sortable: true});
        } else if (statType === "skill") {
            columns.push({key: "name", label: "스킬", width: 100, align: "center", sortable: true});
        }
        factorIdList.forEach(n => {
            const factor = factorList.find(m => (n==m.dbid));
            if(factor) {
                columns.push({key: factor.dbid, label: factor.name, width: 100, align: "center", sortable: true});
            }
        });

        return columns;
    },
    setData: function (_data) {
        this.target.setData(_data);
    },
    setValue: function (index, key, value) {
        this.target.setValue(index, key, value);
    },
    resize: function () {
        let layoutHeight = $('.ax-body-modal [data-ax5layout]').css("height");
        layoutHeight = layoutHeight.replace("px", "");
        layoutHeight = (Number(layoutHeight)+10)+"px";
        $('.ax-body-modal [data-ax5layout]').css("height", layoutHeight);
        this.target.setHeight(layoutHeight);
    },
});
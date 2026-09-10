let tenantList = [];
let skillLevelList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    pageSearch: function (caller, act, data) {
        ACTIONS.dispatch(ACTIONS.userSearch);
        ACTIONS.dispatch(ACTIONS.skillSearch);
    },
    userSearch: function (caller, act, data) {
        console.log(caller.searchView01.getData());
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/unit/user",
            cache: false,
            data: caller.searchView01.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    skillSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill",
            cache: false,
            data: caller.searchView02.getData(),
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },
    userSkillSearchModal: function (caller, act, data) {
        const dbid = data.personId;
        const name = data.userNm;

        dsModal({
            progCd: 'sm-user-skill-apply-modal',
            width: 600,
            height: 900,
            sendData: {
                parentId: dbid,
                parentName: name
            },
            callback: function (data) {
                const skillGrid = fnObj.gridView02.getData();

                fnObj.gridView02.target.clearSelect();
                data.forEach(function (n) {
                    const skillIndex = skillGrid.findIndex(m => n.dbid === m.dbid);
                    if (skillIndex > -1) {
                        fnObj.gridView02.target.select(skillIndex);
                        fnObj.gridView02.target.setValue(skillIndex, "level", n.level);
                    }
                });
            }
        });
    },
    skillAdd: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");
        const skillList = caller.gridView02.getData("selected");

        if (userList.length === 0) {
            dsToast("Person을 선택해 주세요.");
            return;
        }
        if (skillList.length === 0) {
            dsToast("SKill을 선택해 주세요.");
            return;
        }

        skillList.forEach(function (obj) {
            if (obj.level == null) {
                obj.level = 1;
            }
        });

        dsConfirm("스킬을 추가하시겠습니까?", function () {
            const body = {
                userList: userList,
                skillList: skillList
            };
            axboot.ajax({
                type: "POST",
                url: "/api/v1/skill-management/unit",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("스킬이 정상적으로 등록되었습니다.");
                }
            });
        });
    },
    skillRemove: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");
        const skillList = caller.gridView02.getData("selected");

        if (userList.length === 0) {
            dsToast("Person을 선택해 주세요.");
            return;
        }
        if (skillList.length === 0) {
            dsToast("SKill을 선택해 주세요.");
            return;
        }

        dsConfirm("스킬을 삭제하시겠습니까?", function () {
            const body = {
                userList: userList,
                skillList: skillList
            };
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/skill-management/unit",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("스킬이 정상적으로 삭제되었습니다.");
                }
            });
        });
    },
    addSkillReserve: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");
        const skillList = caller.gridView02.getData("selected");

        if(userList.length === 0) {
            dsToast("상담사를 선택해주세요.");
            return;
        }
        if(skillList.length === 0) {
            dsToast("스킬을 선택해주세요.");
            return;
        }
        const search = caller.searchView03.getData();
        dsConfirm("스킬 추가를 예약하시겠습니까?", function () {
            const body = {
                skillList: skillList,
                userList: userList,
                reserveAt: search.reserveAt,
                actionType: 'SKILL_ADD'
            };
            console.log(body);
            axboot.ajax({
                type: "POST",
                url: "/api/v1/skill-management/reserve/direct",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("정상적으로 예약되었습니다.");
                }
            });
        });
    },
    removeSkillReserve: function (caller, act, data) {
        const userList = caller.gridView01.getData("selected");
        const skillList = caller.gridView02.getData("selected");

        if(userList.length === 0) {
            dsToast("상담사를 선택해주세요.");
            return;
        }
        if(skillList.length === 0) {
            dsToast("스킬을 선택해주세요.");
            return;
        }
        const search = caller.searchView03.getData();
        dsConfirm("스킬 삭제를 예약하시겠습니까?", function () {
            const body = {
                skillList: skillList,
                userList: userList,
                reserveAt: search.reserveAt,
                actionType: 'SKILL_REMOVE'
            };
            console.log(body);
            axboot.ajax({
                type: "POST",
                url: "/api/v1/skill-management/reserve/direct",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("정상적으로 예약되었습니다.");
                }
            });
        });
    },
});

fnObj.pageStart = function () {
    const _this = this;
    axboot.call({
        type: "GET",
        url: "/api/v1/cme/tenant",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                tenantList.push({text: n.name, value: n.dbid});
            });
        }
    }).call({
        type: "GET",
        url: "/api/v1/cme/common/type",
        data: {groupCode: 'Skill Level'},
        callback: function (res) {
            res.list.forEach(function (n) {
                skillLevelList.push({text: n.typeName, value: Number(n.typeCode)});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView01.initView();
        _this.searchView02.initView();
        _this.searchView03.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.userSearch);
        ACTIONS.dispatch(ACTIONS.skillSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.pageSearch);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.userSearch);
            },
            "add": function () {
                ACTIONS.dispatch(ACTIONS.skillAdd);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.skillRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-02-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.skillSearch);
            },
        });
        axboot.buttonClick(this, "data-search-view-03-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.addSkillReserve);
            },
            "remove": function () {
                ACTIONS.dispatch(ACTIONS.removeSkillReserve);
            },
        });
    }
});

fnObj.searchView01 = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.orgInit();
    },
    setData: function (data) {
    },
    getData: function () {
        const orgId = searchObj.orgIdList;
        const filter = $("#filter01").val();
        return {
            orgIdList: orgId,
            filter: filter
        }
    }
});

fnObj.searchView02 = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.skillSearch);
                }
            },
            options: tenantList,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchTenant']").ax5select("setValue", data.tenantId);
    },
    getData: function () {
        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
        const filter = $("#filter").val();
        return {
            tenantId: tenantId,
            filter: filter
        }
    }
});

fnObj.searchView03 = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        searchObj.dateInit();

        let hourList = [];
        let minuteList = [];
        for(let i = 0; i<24; i++) {
            hourList.push({
                text:String(i).padStart(2,'0'),
                value:i
            });
        }
        for(let i = 0; i<60; i++) {
            if(i%5 === 0) {
                minuteList.push({
                    text:String(i).padStart(2,'0'),
                    value:i
                });
            }
        }
        $("[data-ax5select='reserveHour']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: hourList,
        });
        $("[data-ax5select='reserveMinute']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: minuteList,
        });
    },
    setData: function (data) {
    },
    getData: function () {
        const reserveDate = $("#startDate").val();
        const reserveHour = $("[data-ax5select='reserveHour']").ax5select("getValue")[0].value;
        const reserveMinute = $("[data-ax5select='reserveMinute']").ax5select("getValue")[0].value;
        return {
            reserveAt: `${reserveDate} ${String(reserveHour).padStart(2,'0')}:${String(reserveMinute).padStart(2,'0')}`,
        }
    }
});

fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            scroll: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "id", label: "id", width: 0, align: "center", sortable: true},
                {key: "personId", label: "personId", width: 0, align: "center", sortable: true},
                {key: "pathName", label: "조직", width: 200, align: "center", sortable: true},
                {key: "userCd", label: "ID", width: 130, align: "center", sortable: true, styleClass: "column-highlight"},
                {key: "userNm", label: "이름", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 3) {
                        ACTIONS.dispatch(ACTIONS.userSkillSearchModal, this.item);
                    } else {
                        this.self.select(this.dindex);
                    }
                }
            }
        });
    },
    setData: function (_data) {
        this.target.setData(_data);
    },
    setValue: function (index, key, value) {
        this.target.setValue(index, key, value);
    },
    getData: function (_type) {
        return this.target.getList(_type);
    }
});

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "name", label: "Name", width: 130, align: "center", sortable: true},
                {key: "level", label: "Level", width: 130, align: "center", editor: {
                        type: "select", config: {
                            columnKeys: {
                                optionValue: "value", optionText: "text"
                            },
                            options: skillLevelList
                        }
                    },
                    formatter: function () {
                        const _this = this;
                        const formatResult = '';
                        if (_this.value == null) {
                            return "<div style='position: relative; text-align: center;'>Lv1 <span class='cqc-triangle-down' style='position: absolute; right: 8px; top: 50%; transform: translateY(-50%);'></span></div>";
                        } else {
                            const skill = skillLevelList.find(n => n.value === this.value);
                            return "<div style='position: relative; text-align: center;'>" + skill.text + " <span class='cqc-triangle-down' style='position: absolute; right: 8px; top: 50%; transform: translateY(-50%);'></span></div>";
                        }
                    }
                },
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    this.self.select(this.dindex);
                }
            }
        });
    },
    setData: function (_data) {
        this.target.setData(_data);
    },
    setValue: function (index, key, value) {
        this.target.setValue(index, key, value);
    },
    getData: function (_type) {
        return this.target.getList(_type);
    }
});
let ref = '';
let parentName = "";
let parentTenantId = 0;

let tenantList = [];
let skillLevelList = [];

let levelOff = false;

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    skillSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },

    dependencySearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/common/dependency/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },
});

fnObj.pageStart = function () {
    const _this = this;

    ref = $("#v-ref").val();
    $(".ax-body").on("click", function() {
        if((Number(parent.modalObj[ref].target.css("z-index"))+1 != parent.modalZIndex)) {
            console.log(parent.modalZIndex);
            parent.modalObj[ref].target.css("z-index", parent.modalZIndex++);
        }
    });

    $("input[type=text]").keypress(function (e) {
        if (e.keyCode === 13) {
            ACTIONS.dispatch(ACTIONS.skillSearch);
        }
    });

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
                skillLevelList.push({text: n.typeName, value: n.typeCode});
            });
        }
    }).done(function () {
        parentTenantId = parent.modalObj[ref].getData().tenantId;
        parentName = parent.modalObj[ref].getData().parentName;
        levelOff = parent.modalObj[ref].getData().levelOff;
        $("#pageName").text(parentName);

        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.skillSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.skillSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                dsConfirm(`선택한 대상을 ${parentName}에 추가하시겠습니까?`, function () {
                    ACTIONS.dispatch(ACTIONS.modalCallback, fnObj.gridView01.getData("selected"));
                    ACTIONS.dispatch(ACTIONS.modalClose);
                });
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: tenantList.filter(n => n.value === parentTenantId),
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

fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "tenantId", label: "Tenant", width: 0, align: "center"},
                {key: "name", label:"Name", width: 130, align:"center", sortable: true, styleClass: "column-highlight"},
                {key: "level", label: "Level", width: 130, align: "center", editor: {
                        type: "select", config: {
                            columnKeys: {
                                optionValue: "value", optionText: "text"
                            },
                            options: skillLevelList
                        }, disabled: function() {return levelOff;}
                    },
                    formatter: function () {
                        const _this = this;
                        const formatResult = '';
                        if(levelOff) {
                            return '-';
                        }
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
                    const colIndex = this.colIndex;
                    if (colIndex === 2) {
                        ACTIONS.dispatch(ACTIONS.dependencySearch, this.item);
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
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "name", label: "Name", width: 120, align: "center", sortable: true},
                {key: "type", label: "Type", width: 120, align: "center", sortable: true},
                {key: "dbid", label: "DBID", width: 100, align: "center", sortable: true},
            ],
            body: {
                onClick: function (event) {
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
    },
});
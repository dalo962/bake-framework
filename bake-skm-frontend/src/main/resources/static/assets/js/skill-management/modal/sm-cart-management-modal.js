let ref = '';
let parentName = "";
let parentTenantId = 0;
let parentId = 0;

let tenantList = [];
let skillLevelList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    pageSearch: function (caller, act, data) {
        axboot
            .call({
                type: "GET",
                url: "/api/v1/cme/skill",
                cache: false,
                data: caller.searchView.getData(),
                callback: function (res) {
                    caller.gridView02.setData(res.list);
                }
            })
            .call({
                type: "GET",
                url: "/api/v1/cme/skill-cart/skill/"+parentId,
                cache: false,
                data: {},
                callback: function (res) {
                    caller.gridView01.setData(res.list);
                }
            })
            .done(function(){
                const skillList = caller.gridView02.getData();
                const ownList = caller.gridView01.getData();

                ownList.forEach(n => {
                    const skill = skillList.find(m => n.dbid === m.dbid);
                    caller.gridView02.target.select(skill.__index);
                });

                caller.gridView02.removeRow();
            });
    },
    cartSkillSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill-cart/skill/"+parentId,
            cache: false,
            data: {},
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
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },

    addSkillToCart: function (caller, act, data) {
        const addSkillList = caller.gridView02.getData("selected");
        if(addSkillList.length === 0) {
            dsToast("추가할 스킬을 선택해주세요.");
            return;
        }

        addSkillList.forEach(n => {
            caller.gridView01.addRow(n);
        });
        caller.gridView02.removeRow();

        caller.gridView01.clearSelect();
        caller.gridView02.clearSelect();
    },
    removeSkillToCart: function (caller, act, data) {
        const removeSkillList = caller.gridView01.getData("selected");
        if(removeSkillList.length === 0) {
            dsToast("제거할 스킬을 선택해주세요.");
            return;
        }

        removeSkillList.forEach(n => {
            caller.gridView02.addRow(n);
        });
        caller.gridView01.removeRow();

        caller.gridView01.clearSelect();
        caller.gridView02.clearSelect();
    },
    saveSkillToCart: function (caller, act, data) {
        const skillList = caller.gridView01.getData();
        const deleteList = caller.gridView01.getData("deleted");
        skillList.forEach(n => {
            n.level ||= 1;
        });
        const body = {
            cartId: parentId,
            skillList: skillList.concat(deleteList)
        };
        ACTIONS.dispatch(ACTIONS.modalCallback, body);
        ACTIONS.dispatch(ACTIONS.modalClose);
//        axboot.ajax({
//            type: "POST",
//            url: "/api/v1/cme/skill-cart/skill",
//            cache: false,
//            data: JSON.stringify(body),
//            callback: function (res) {
//                dsToast("저장 되었습니다.")
//                ACTIONS.dispatch(ACTIONS.pageSearch);
//            }
//        });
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
        parentTenantId = parent.modalObj[ref].getData().tenantId;
        parentName = parent.modalObj[ref].getData().parentName;
        parentId = parent.modalObj[ref].getData().parentId;
        $("#pageName").text(parentName);

        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.pageSearch);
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
                ACTIONS.dispatch(ACTIONS.addSkillToCart);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.removeSkillToCart);
            },
            "save": function () {
                dsConfirm(`${parentName}의 변경사항을 저장하시겠습니까?`, function () {
                    ACTIONS.dispatch(ACTIONS.saveSkillToCart);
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
                {key: "name", label:"Name", width: 130, align:"center", sortable: true},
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
    addRow: function (_data) {
        this.target.addRow({__created__: true, dbid: _data.dbid, tenantId: _data.tenantId, name: _data.name, level: _data.level, alias: _data.alias}, "last");
        this.target.focus("END");
    },
    removeRow: function () {
        this.target.deleteRow("selected");
    },
    clearSelect: function () {
        this.target.clearSelect();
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
                {key: "tenantId", label: "Tenant", width: 0, align: "center"},
                {key: "name", label:"Name", width: 130, align:"center", sortable: true},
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
    addRow: function (_data) {
        this.target.addRow({__created__: true, dbid: _data.dbid, tenantId: _data.tenantId, name: _data.name, level: _data.level, alias: _data.alias}, "last");
        this.target.focus("END");
    },
    removeRow: function () {
        this.target.deleteRow("selected");
    },
    clearSelect: function () {
        this.target.clearSelect();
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
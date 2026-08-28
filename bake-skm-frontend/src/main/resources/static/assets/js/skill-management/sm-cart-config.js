let tenantList = [];
let skillLevelList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    cartSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill-cart",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
                caller.formView01.clearData();
                caller.formView01.clearComponent();
                caller.gridView02.clear();
                if(data) {
                    data();
                }
            }
        });
    },
    cartSave: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (form["formName"].trim() === "") {
            dsAlert("Name을 입력하세요.", "danger");
            return;
        }

        const body = {
            dbid: form["formDbid"],
            tenantId: form["formTenant"],
            name: form["formName"],
            alias: form["formAlias"],
            state: form["formState"]
        };
        dsConfirm("저장하시겠습니까?", function () {
            let method = "PUT";
            if (!form["formDbid"]) {
                method = 'POST';
            }
            axboot.ajax({
                type: method,
                url: "/api/v1/cme/skill-cart",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.cartSearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.cartDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.cartDetailSearch, form);
                        }
                    });
                }
            });
        });
    },
    cartRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/skill-cart",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.cartSearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clearData();
            caller.formView01.clearComponent();
            caller.gridView02.clear();
        });
    },
    cartDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill-cart/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.childSkillSearch, data);
    },

    childSkillSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/skill-cart/skill/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },
    childSkillAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["dbid"]) {
            dsToast("카트를 선택해주세요", "danger");
            return;
        }

        dsModal({
            progCd: 'sm-cart-management-modal',
            width: 1000,
            height: 900,
            sendData: {
                tenantId: form["formTenant"],
                parentName: form["formName"],
                parentId: form["formDbid"]
            },
            callback: function (data) {
                if (data.length === 0) return;

                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/cme/skill-cart/skill",
                    cache: false,
                    data: JSON.stringify(data),
                    callback: function (res) {
                        dsToast("저장 되었습니다.")
                        ACTIONS.dispatch(ACTIONS.childSkillSearch, form);
                    }
                });
            }
        });
    },

    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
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
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();

        ACTIONS.dispatch(ACTIONS.cartSearch);

        if (parent.$("[data-ax5select='headerTenant']").length > 0) {
            const tenantId = parent.$("[data-ax5select='headerTenant']").ax5select("getValue")[0].value;
            $("[data-ax5select='searchTenant']").ax5select("setValue", tenantId, true);
            $("[data-ax5select='formTenant']").ax5select("setValue", tenantId, true);
        }
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.cartSearch);
            },
            "excel": function () {
                ACTIONS.dispatch(ACTIONS.excelExport);
            },
        });
        axboot.buttonClick(this, "data-form-view-01-btn", {
            "form-clear": function () {
                ACTIONS.dispatch(ACTIONS.formClear);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.cartSave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.formView01.clearComponent();
                $("#formName").focus();
                dsToast("Skill properties를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.cartRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-02-btn", {
            "modify": function () {
                ACTIONS.dispatch(ACTIONS.childSkillAddModal);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.cartSearch);
                    const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
                    $("[data-ax5select='formTenant']").ax5select("setValue", tenantId);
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

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formDbid: "",
            formTenant: tenantList[0].value,
            formName: "",
            formAlias: "",
            formState: "Y"
        };
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model);

        $("[data-ax5select='formTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: tenantList,
        });
        $("[data-ax5select='formTenant']").ax5select("disable", true);
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.formTenant = $("[data-ax5select='formTenant']").ax5select("getValue")[0].value;
        return data;
    },
    setData: function (data) {
        $("[data-ax5select='formTenant']").ax5select("setValue", data.tenantId);

        data.formDbid = data.dbid;
        data.formTenant = data.tenantId;
        data.formName = data.name;
        data.formAlias = data.alias;
        data.formState = data.state;

        this.model.setModel(data);
        this.modelFormatter.formatting();
    },
    clearData: function () {
        this.model.setModel(this.getDefaultData());
    },
    clearComponent: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.dbid = "";
        data.formDbid = data.dbid;
        this.model.setModel(data);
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
                {key: "tenantId", label: "Tenant", width: 130, align: "center", sortable: true,
                    formatter: function () {
                        const tenant = tenantList.find(n => n.value === this.value);
                        return tenant ? tenant.text : "";
                    }
                },
                {key: "name", label:"Name", width: 130, align:"center", sortable: true, styleClass: "column-highlight"},
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 2) {
                        ACTIONS.dispatch(ACTIONS.cartDetailSearch, this.item);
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
    },
    exportExcel: function () {
        this.target.exportExcel("Skill List" + getDateString() + ".xls");
    }
});

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "tenantId", label: "Tenant", width: 0, align: "center"},
                {key: "name", label:"Name", width: 130, align:"center", sortable: true},
                {key: "level", label: "Level", width: 130, align: "center",
                    formatter: function () {
                        const _this = this;
                        const formatResult = '';
                        if (_this.value == null) {
                            return "<div style='position: relative; text-align: center;'>Lv1</div>";
                        } else {
                            const skill = skillLevelList.find(n => n.value === this.value);
                            return "<div style='position: relative; text-align: center;'>" + skill.text + "</div>";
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
    },
});
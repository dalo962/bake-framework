let tenantList = [];
let switchList = [];
let dnTypeList = [];
let strategyTypeList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    strategySearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/strategy",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                if(res.responseMessage != "Success") {
                    dsToast(res.responseMessage, "danger");
                }
                caller.gridView01.setData(res.list);
                if(data) {
                    data();
                }
            }
        });
    },
    strategySave: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (form["formName"].trim() === "") {
            dsAlert("Name을 입력하세요.", "danger");
            return;
        }

        const body = {
            dbid: form["formDbid"],
            tenantId: form["formTenant"],
            name: form["formName"],
            strategyTypeId: form["formStrategyType"],
            description: form["formDescription"],
            state: form["formState"]
        };
        const isConfirm = data?.confirm ?? true;
        if(isConfirm) {
            dsConfirm("저장하시겠습니까?", function () {
                save();
            });
        } else {
            save();
        }

        function save() {
            let method = "PUT";
            if (!form["formDbid"]) {
                method = 'POST';
            }
            axboot.ajax({
                type: method,
                url: "/api/v1/cme/strategy",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.strategySearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.strategyDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.strategyDetailSearch, form);
                        }
                    });
                }
            });
        }
    },
    strategyRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/strategy",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.strategySearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clearData();
            caller.formView01.clearComponent();
            caller.gridView02.clear();
            caller.gridView03.clear();
            caller.gridView10.clear();
        });
    },
    strategyDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/strategy/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.dependencySearch, data);
        ACTIONS.dispatch(ACTIONS.dnSearch, data);
        ACTIONS.dispatch(ACTIONS.annexSearch, data);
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

    dnSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: '/api/v1/cme/strategy/dn',
            cache: false,
            data: {id: data.dbid},
            callback: function (res) {
                console.log(res);
                caller.gridView03.setData(res.list);
            }
        });
    },
    dnAddModal: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["dbid"]) {
            dsToast("Strategy를 선택해주세요", "danger");
            return;
        }
        const strategy = strategyTypeList.find(n => n.value == form["formStrategyType"]);
        if (strategy && strategy.text != "strategy") {
            dsToast("Strategy만 DN등록이 가능합니다.", "danger");
            return;
        }

        dsModal({
            progCd: 'cm-dn-modal',
            width: 1000,
            height: 900,
            sendData: {
                tenantId: form["formTenant"],
                parentName: form["formName"],
                dnType: dnTypeList.find(n => n.text === 'Routing Point')
            },
            callback: function (data) {
                const params = {
                    dnList: data,
                    strategyId: form["dbid"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/cme/strategy/dn",
                    cache: false,
                    data: JSON.stringify(params),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        executeAction("strategySave", {confirm: false});
                        ACTIONS.dispatch(ACTIONS.dnSearch, {dbid: form["dbid"]});
                    }
                });
            }
        });
    },
    dnRemove: function (caller, act, data) {
        const list = caller.gridView03.getData("selected");
        const form = caller.formView01.getData();

        const body = {
            dnList: list,
            strategyId: form["dbid"]
        };
        const isConfirm = data?.confirm ?? true;
        if(isConfirm) {
            dsConfirm("정말 삭제하시겠습니까?", function () {
                remove();
            });
        } else {
            remove();
        }

        function remove() {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/strategy/dn",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.dnSearch, {dbid: form["dbid"]});
                }
            });
        }
    },

    annexSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/common/annex/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView10.setData(res.list);
            }
        });
    },
    annexPopup: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (!form["dbid"]) {
            dsToast("대상을 선택해주세요", "danger");
            return;
        }

        const promptDialog = new ax5.ui.dialog();
        promptDialog.setConfig({
            title: "Annex",
            theme: "primary",
            onStateChanged: function (e) {
                if (this.state === "open") {
                    data?.section && $('input[data-dialog-prompt="section"]').prop('readonly', true);
                    data?.key && $('input[data-dialog-prompt="key"]').prop('readonly', true);
                }
            }
        });
        promptDialog.prompt({
            input: {
                section: {label: "1. Section", placeholder: "*Section", required: true, value: data?.section ?? ''},
                key: {label: "2. Key", placeholder: "*Key", required: true, value: data?.key ?? ''},
                value: {label: "3. Value", placeholder: "-", required: false, value: data?.value ?? ''},
            },
        }, function () {
            console.log(this);
            if (this.key === "ok") {
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/cme/common/annex/" + form["dbid"],
                    cache: false,
                    data: JSON.stringify(this.input),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.annexSearch, form);
                    }
                });
            }
        });
    },
    annexRemove: function (caller, act, data) {
        const form = caller.formView01.getData();
        const list = caller.gridView10.getData("selected");
        if(list.length === 0) {
            dsToast("삭제할 대상을 선택해 주세요.", "warning");
            return;
        }
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/common/annex",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.annexSearch, form);
                }
            });
        });
    },

    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    },
});

// fnObj 기본 함수 스타트와 리사이즈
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
        url: "/api/v1/cme/switch",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                switchList.push({text: n.name, value: n.dbid, tenantId: n.tenantId});
            });
        }
    }).call({
        type: "GET",
        url: "/api/v1/cme/common/type",
        data: {groupCode: "DN"},
        callback: function (res) {
            res.list.forEach(function (n) {
                dnTypeList.push({text: n.typeName, value: n.typeCode});
            });
        }
    }).call({
        type: "GET",
        url: "/api/v1/cme/common/type",
        data: {groupCode: "Strategy"},
        callback: function (res) {
            res.list.forEach(function (n) {
                strategyTypeList.push({text: n.typeName, value: n.typeCode});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();
        _this.gridView03.initView();
        _this.gridView10.initView();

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
                ACTIONS.dispatch(ACTIONS.strategySearch);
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
                ACTIONS.dispatch(ACTIONS.strategySave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.formView01.clearComponent();
                fnObj.gridView02.clear();
                fnObj.gridView03.clear();
                fnObj.gridView10.clear();
                $("#formName").focus();
                dsToast("Strategy properties를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.strategyRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-03-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.dnAddModal);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.dnRemove);
            }
        });
        axboot.buttonClick(this, "data-grid-view-10-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.annexPopup);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.annexRemove);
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
                    ACTIONS.dispatch(ACTIONS.strategySearch);
                    const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
                    $("[data-ax5select='formTenant']").ax5select("setValue", tenantId);
                }
            },
            options: tenantList,
        });

        $("[data-ax5select='searchStrategyType']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: [{text: "전체", value: ""}, ...strategyTypeList],
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchTenant']").ax5select("setValue", data.tenantId);
        $("[data-ax5select='searchStrategyType']").ax5select("setValue", data.strategyTypeId);
    },
    getData: function () {
        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
        const strategyTypeId = $("[data-ax5select='searchStrategyType']").ax5select("getValue")[0].value;
        const filter = $("#filter").val();
        const routingPoint = $("#searchRoutingPoint").val();

        return {
            tenantId: tenantId,
            filter: filter,
            strategyTypeId: strategyTypeId,
            routingPoint: routingPoint
        }
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formDbid: "",
            formTenant: tenantList[0].value,
            formStrategyType: strategyTypeList[0].value,
            formName: "",
            formDescription: "",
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
//        $("[data-ax5select='formTenant']").ax5select("disable", true);

        $("[data-ax5select='formStrategyType']").ax5select({
            theme: 'primary',
            onStateChanged: function () {
            },
            options: strategyTypeList,
        });

        $("[data-ax5select='formStrategyType']").on('change', function () {
            const value = $("[data-ax5select='formStrategyType']").ax5select("getValue")[0].value;
            const form = fnObj.formView01.getData();
            const strategy = strategyTypeList.find(n => n.value == value);
            if(form["formDbid"] && strategy.text !== 'strategy' && fnObj.gridView03.getSize() > 0) {
                dsConfirm("strategy에서 다른 타입으로 변경 시 RP 매핑이 삭제됩니다. 변경후 저장하시겠습니까?",
                    function() {
                        executeAction("strategySave", {confirm: false});
                        fnObj.gridView03.target.selectAll();
                        executeAction("dnRemove", {confirm: false});
                    },
                    function() {
                        const strategy = strategyTypeList.find(n => n.text == 'strategy');
                        $("[data-ax5select='formStrategyType']").ax5select("setValue", strategy.value);
                    }
                )
            }
        });
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.formTenant = $("[data-ax5select='formTenant']").ax5select("getValue")[0].value;
        data.formStrategyType = $("[data-ax5select='formStrategyType']").ax5select("getValue")[0].value;
        return data;
    },
    setData: function (data) {
        $("[data-ax5select='formTenant']").ax5select("setValue", data.tenantId);
        $("[data-ax5select='formStrategyType']").ax5select("setValue", data.strategyTypeId);

        data.formDbid = data.dbid;
        data.formTenant = data.tenantId;
        data.formStrategyType = data.strategyTypeId;
        data.formName = data.name;
        data.formDescription = data.description;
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
                {key: "strategyTypeId", label: "Type", width: 120, align: "center", sortable: true,
                    formatter: function () {
                        const strategyType = strategyTypeList.find(n => n.value == this.value);
                        return strategyType ? strategyType.text : "";
                    }
                },
                {key: "description", label: "Description", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 2) {
                        ACTIONS.dispatch(ACTIONS.strategyDetailSearch, this.item);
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
        this.target.exportExcel("Place List" + getDateString() + ".xls");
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

fnObj.gridView03 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-03"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "number", label: "Number", width: 130, align: "center", sortable: true},
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
                {key: "dnTypeId", label: "Type", width: 120, align: "center", sortable: true,
                    formatter: function () {
                        const dnType = dnTypeList.find(n => n.value == this.value);
                        return dnType ? dnType.text : "";
                    }
                },
                {key: "switchId", label: "Switch", width: 120, align: "center", sortable: true,
                    formatter: function () {
                        const switches = switchList.find(n => n.value === this.value);
                        return switches ? switches.text : "";
                    }
                },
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
    getSize: function() {
        return this.target.list.length;
    },
});

fnObj.gridView10 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-10"]'),
            columns: [
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "section", label: "Section", width: 120, align: "center", sortable: true},
                {key: "key", label: "Key", width: 120, align: "center", sortable: true, styleClass: "column-highlight"},
                {key: "value", label: "Value", width: 120, align: "center", sortable: true}
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 2) {
                        ACTIONS.dispatch(ACTIONS.annexPopup, this.item);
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
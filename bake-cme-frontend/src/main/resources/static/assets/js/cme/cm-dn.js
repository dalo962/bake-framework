let tenantList = [];
let switchList = [];
let dnTypeList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    dnSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/dn",
            cache: false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
                if(data) {
                    data();
                }
            }
        });
    },
    dnSave: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (form["formNumber"].trim() === "") {
            dsAlert("Number를 입력하세요.", "danger");
            return;
        }

        const body = {
            dbid: form["formDbid"],
            tenantId: form["formTenant"],
            switchId: form["formSwitch"],
            dnTypeId: form["formDnType"],
            number: form["formNumber"],
            alias: form["formAlias"],
            register: form["formRegister"],
            state: form["formState"]
        };
        dsConfirm("저장하시겠습니까?", function () {
            let method = "PUT";
            if (form["formDbid"] === '') {
                method = 'POST';
            }
            axboot.ajax({
                type: method,
                url: "/api/v1/cme/dn",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.dnSearch, function(){
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.dnDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.dnDetailSearch, form);
                        }
                    });
                }
            });
        });
    },
    dnRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/cme/dn",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.dnSearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clearData();
            caller.formView01.clearComponent();
            caller.gridView02.clear();
            caller.gridView10.clear();
        });
    },
    dnDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/cme/dn/" + data.dbid,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.dependencySearch, data);
        ACTIONS.dispatch(ACTIONS.annexSearch, data);
    },

    dnAddRange: function (caller, act, data) {
        const promptDialog = new ax5.ui.dialog();
        promptDialog.setConfig({
            title: "Range of DN",
            theme: "primary"
        });
        promptDialog.prompt({
            input: {
                prefix: {label: "1. Prefix", placeholder: "Input prefix", required: false},
                suffix: {label: "2. Suffix", placeholder: "Input suffix", required: false},
                start: {label: "3. Start", type: "number", placeholder: "*Input start number", required: true},
                count: {label: "4. Count", type: "number", value: 1, required: true},
                increment: {label: "5. Increment", type: "number", value: 1, required: true},
            },
            additionalContent: function () {
                return "<div style='border:1px solid #ccc;border-radius: 5px;background: #eee;padding: 10px;'> DNType/Tenant/Switch은 상단 검색조건 정보를 사용합니다. </div>";
            }
        }, function () {
            if (this.key === "ok") {
                const m = this.input;
                const prefix = m.prefix;
                const suffix = m.suffix;

                const start = m.start;
                const lenStart = start.length;
                const count = m.count;
                let end = String(Number(m.start) + (Number(count - 1) * Number(m.increment)));
                const lenEnd = end.length;

                if (lenEnd > lenStart) {
                    dsToast(`${end}가 ${start}보다 길이가 깁니다. 초기 범위를 늘려주세요.`, "danger")
                    return;
                }
                end = end.padStart(lenStart, '0');

                const startDN = `${prefix}${start}${suffix}`;
                const endDN = `${prefix}${end}${suffix}`;

                const searchData = fnObj.searchView.getData();
                const switchId = searchData["switchId"];
                const tenantId = searchData["tenantId"];
                const dnTypeId = searchData["dnTypeId"];

                if (!switchId) {
                    dsToast('Switch를 선택해 주세요', "danger")
                    return;
                }

                if (!dnTypeId) {
                    dsToast('DN Type을 선택해 주세요', "danger")
                    return;
                }

                const switchName = switchList.find(n => n.value === switchId)?.text || "";
                const tenantName = tenantList.find(n => n.value === tenantId)?.text || "";
                const dnTypeName = dnTypeList.find(n => n.value === dnTypeId)?.text || "";

                const confirmMessage = `Range: ${startDN} ~ ${endDN}\nCount: ${count}\n${dnTypeName}\n${tenantName}\n${switchName}`

                dsConfirm(confirmMessage, function () {
                    const body = {
                        prefix: prefix,
                        suffix: suffix,
                        start: start,
                        count: count,
                        increment: m.increment,
                        tenantId: tenantId,
                        switchId: switchId,
                        dnTypeId: dnTypeId,

                    };
                    axboot.ajax({
                        type: "POST",
                        url: "/api/v1/cme/dn/range",
                        cache: false,
                        data: JSON.stringify(body),
                        callback: function (res) {
                            dsToast("저장이 완료되었습니다.");
                            ACTIONS.dispatch(ACTIONS.dnSearch);
                        }
                    });
                });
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
    }
});

fnObj.pageStart = function () {
    const _this = this;

    $("input[type=text]").keypress(function (e) {
        if (e.keyCode === 13) {
            ACTIONS.dispatch(ACTIONS.dnSearch);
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
                dnTypeList.push({text: n.typeName, value: Number(n.typeCode)});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();
        _this.gridView10.initView();

        if (parent.$("[data-ax5select='headerTenant']").length > 0) {
            const tenantId = parent.$("[data-ax5select='headerTenant']").ax5select("getValue")[0].value;
            $("[data-ax5select='searchTenant']").ax5select("setValue", tenantId, true);
            $("[data-ax5select='formTenant']").ax5select("setValue", tenantId, true);
        }
//        ACTIONS.dispatch(ACTIONS.dnSearch);
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.dnSearch);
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
                ACTIONS.dispatch(ACTIONS.dnSave);
            }
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "addRange": function () {
                ACTIONS.dispatch(ACTIONS.dnAddRange);
            },
            "add": function () {
                fnObj.formView01.clearComponent();
                fnObj.gridView02.clear();
                fnObj.gridView10.clear();
                $("#formNumber").focus();
                dsToast("DN properties를 입력 후 저장하세요.");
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
        const _self = this;
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
                    $("[data-ax5select='formTenant']").ax5select("setValue", tenantId, true);
                    _self.setSwitchSelect();
                    ACTIONS.dispatch(ACTIONS.dnSearch);
                }
            },
            options: tenantList,
        });
        _self.setSwitchSelect();

        $("[data-ax5select='searchDnType']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: [{text: "전체", value: ""}, ...dnTypeList],
        });
    },
    setSwitchSelect: function () {
        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
        const filterSwitchList = switchList.filter(n => n.tenantId === tenantId);
        $("[data-ax5select='searchSwitch']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: [{text: "전체", value: ""}, ...filterSwitchList],
        });
        $("[data-ax5select='searchSwitch']").ax5select("setValue", "", true);
    },
    setData: function (data) {
        $("[data-ax5select='searchTenant']").ax5select("setValue", data.tenantId);
        $("[data-ax5select='searchSwitch']").ax5select("setValue", data.switchId);
        $("[data-ax5select='searchDnType']").ax5select("setValue", data.dnTypeId);
    },
    getData: function () {
        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].value;
        const switchId = $("[data-ax5select='searchSwitch']").ax5select("getValue")[0].value;
        const dnTypeId = $("[data-ax5select='searchDnType']").ax5select("getValue")[0].value;
        const filter = $("#filter").val();
        return {
            tenantId: tenantId,
            switchId: switchId,
            dnTypeId: dnTypeId,
            filter: filter
        }
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formDbid: "",
            formDnType: dnTypeList[0].value,
            formTenant: tenantList[0].value,
            formSwitch: switchList[0].value,
            formNumber: "",
            formAlias: "",
            formRegister: "Y",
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
                if (event.state === "setValue") {
                    const tenantId = $("[data-ax5select='formTenant']").ax5select("getValue")[0].value;
                    const options = switchList.filter(n => n.tenantId === tenantId);
                    $("[data-ax5select='formSwitch']").ax5select("setOptions", options);
                }
            },
            options: tenantList,
        });
        $("[data-ax5select='formTenant']").ax5select("disable", true);

        const tenantId = $("[data-ax5select='formTenant']").ax5select("getValue")[0].value;
        $("[data-ax5select='formSwitch']").ax5select({
            theme: 'primary',
            onStateChanged: function () {
            },
            options: switchList.filter(n => n.tenantId === tenantId),
        });

        $("[data-ax5select='formDnType']").ax5select({
            theme: 'primary',
            onStateChanged: function () {
            },
            options: dnTypeList,
        });
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.formTenant = $("[data-ax5select='formTenant']").ax5select("getValue")[0].value;
        data.formSwitch = $("[data-ax5select='formSwitch']").ax5select("getValue")[0].value;
        data.formDnType = $("[data-ax5select='formDnType']").ax5select("getValue")[0].value;
        return data;
    },
    setData: function (data) {
        $("[data-ax5select='formDnType']").ax5select("setValue", data.dnTypeId);
        $("[data-ax5select='formTenant']").ax5select("setValue", data.tenantId);
        $("[data-ax5select='formSwitch']").ax5select("setValue", data.switchId);

        data.formDbid = data.dbid;
        data.formDnType = data.dnTypeId;
        data.formTenant = data.tenantId;
        data.formSwitch = data.switchId;
        data.formNumber = data.number;
        data.formRegister = data.register;
        data.formAlias = data.alias;
        data.formState = data.state;

        this.model.setModel(data);
        this.modelFormatter.formatting();

        $("[data-ax5select='formDnType']").ax5select("disable", true);
        $("[data-ax5select='formSwitch']").ax5select("disable", true);
    },
    clearData: function () {
        $("[data-ax5select='formDnType']").ax5select("setValue", dnTypeList[0].value);
        $("[data-ax5select='formSwitch']").ax5select("setValue", switchList[0].value);

        this.model.setModel(this.getDefaultData());
    },
    clearComponent: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.dbid = "";
        data.formDbid = data.dbid;
        this.model.setModel(data);

        $("[data-ax5select='formDnType']").ax5select("enable", true);
        $("[data-ax5select='formSwitch']").ax5select("enable", true);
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
                {key: "number", label: "Number", width: 130, align: "center", sortable: true, styleClass: "column-highlight"},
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
                {key: "register", label: "Register", width: 130, align: "center", sortable: true},
                {key: "alias", label: "Alias", width: 130, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.dnDetailSearch, this.item);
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
        this.target.exportExcel("DN List" + getDateString() + ".xls");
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
    }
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
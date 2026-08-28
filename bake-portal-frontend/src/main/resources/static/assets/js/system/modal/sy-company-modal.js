let ref = '';
var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    companySearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/org/company",
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    companySave: function (caller, act, data) {
        const form = caller.formView01.getData();
        if (form["formOrgName"].trim() === "") {
            dsAlert("Name을 입력하세요.", "danger");
            return;
        }

        const body = {
            id: form["formId"],
            name: form["formOrgName"],
            sort: form["formSort"]
        };
        dsConfirm("저장하시겠습니까?", function () {
            let method = "PUT";
            if (form["formId"] === '') {
                method = 'POST';
            }
            axboot.ajax({
                type: method,
                url: "/api/v1/system/org/company",
                cache: false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.companySearch);
                }
            });
        });
    },
    companyRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("하위 조직까지 모두 삭제 됩니다. 정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/org/company",
                cache: false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.companySearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function () {
            caller.formView01.clear();
        });
    },
    companyDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/org/company/" + data.id,
            cache: false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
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

    $("#pageName").text("Company Management");

    setTimeout(function (){
        _this.pageButtonView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.companySearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.companySearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                fnObj.formView01.clear();
                $("#formOrgName").focus();
                dsToast("Company properties를 입력 후 저장하세요.");
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.companyRemove);
            }
        });
        axboot.buttonClick(this, "data-form-view-01-btn", {
            "form-clear": function () {
                ACTIONS.dispatch(ACTIONS.formClear);
            },
            "save": function () {
                ACTIONS.dispatch(ACTIONS.companySave);
            }
        });
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formOrgName: "",
            formOrgCode: "",
            formSort: "Y"
        };
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model); // 모델 포메터 시작
    },
    getData: function () {
        return this.modelFormatter.getClearData(this.model.get());
    },
    setData: function (data) {
        data.formId = data.id;
        data.formOrgName = data.orgName;
        data.formOrgCode = data.orgCode;
        data.formSort = data.sort;

        this.model.setModel(data);
        this.modelFormatter.formatting();
    },
    clear: function () {
        this.model.setModel(this.getDefaultData());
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
                {key: "id", label: "ID", width: 0, align: "center", sortable: true},
                {key: "orgName", label: "Name", width: 120, align: "center",sortable: true, styleClass: "column-highlight"},
                {key: "orgCode", label: "Name", width: 120, align: "center", sortable: true},
                {key: "sort", label: "Sort", width: 50, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.companyDetailSearch, this.item);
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

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    alarmSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/alarm/threshold",
            cache : false,
            data: caller.searchView.getData(),
            callback: function (res) {
                caller.gridView01.setData(res.list);
                if(data) {
                    data();
                }
            }
        });
    },
    alarmSave: function (caller, act, data) {
    	const form = caller.formView01.getData();
    	if(!form["formThreshold"]) {
    	    dsAlert("임계치를 입력하세요.", "danger");
    	    return;
    	}
    	if(!form["formMessageInterval"]) {
    	    dsAlert("발송간격 입력하세요.", "danger");
    	    return;
    	}
    	if(Number(form["formStartTime"]) > Number(form["formEndTime"])) {
    	    dsAlert("시작시간은 종료시간보다 빨라야합니다.", "danger");
    	    return;
    	}

    	const body = {
    	    id: form["formId"],
    	    name: form["formName"],
    	    objectType: form["formObjectType"],
    	    objectName: form["formObjectName"],
    	    factorId: form["formFactorId"],
    	    threshold: form["formThreshold"],
    	    messageInterval: form["formMessageInterval"],
    	    useYn: form["formUseYn"],
    	    startTime: form["formStartTime"],
    	    endTime: form["formEndTime"]
    	};
    	dsConfirm("저장하시겠습니까?", function(){
    	    let method = "PUT";
    	    if(!form["formId"]) {
    	        method = 'POST';
    	    }
    	    axboot.ajax({
                type: method,
                url: "/api/v1/stat/alarm/threshold",
                cache : false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("저장이 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.alarmSearch, function() {
                        if(res.list) {
                            ACTIONS.dispatch(ACTIONS.alarmDetailSearch, res.list[0]);
                        } else {
                            ACTIONS.dispatch(ACTIONS.alarmDetailSearch, form);
                        }
                    });
                }
            });
    	});
    },
    alarmRemove: function (caller, act, data) {
        const list = caller.gridView01.getData("selected");
        dsConfirm("정말 삭제하시겠습니까?", function(){
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/stat/search/factor",
                cache : false,
                data: JSON.stringify(list),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.alarmSearch);
                }
            });
        });
    },

    formClear: function (caller, act, data) {
        dsConfirm("입력 정보를 초기화 하시겠습니까?", function(){
            caller.formView01.clearData();
            caller.formView01.clearComponent();
            caller.gridView02.clear();
            caller.gridView04.clear();
            caller.gridView05.clear();
        });
    },
    alarmDetailSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/alarm/threshold/" + data.id,
            cache : false,
            data: {},
            callback: function (res) {
                caller.formView01.setData(res.list[0]);
            }
        });
        ACTIONS.dispatch(ACTIONS.objectSearch, data);
        ACTIONS.dispatch(ACTIONS.mobileSearch, data);
        ACTIONS.dispatch(ACTIONS.alarmSendHistorySearch, data);
    },

    objectSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/alarm/threshold/object",
            cache : false,
            data: {id: data.id},
            callback: function (res) {
                caller.gridView02.setData(res.list);
            }
        });
    },
    objectModal: function(caller, act, data) {
        const form = caller.formView01.getData();
        if(!form["id"]){
            if(form["formName"]) {
                dsToast("알람 저장 후 선택 가능합니다. 먼저 저장해주세요.", "danger");
            } else {
                dsToast("알람을 선택해주세요", "danger");
            }
            return;
        }

        dsModal({
            progCd: 'sl-threshold-detail-modal',
            width: 600,
            height: 900,
            sendData: {
                parentType: form["formObjectType"],
                parentName: form["formName"],
            },
            callback: function (data) {
                caller.gridView02.setData(data);
            }
        });
    },

    mobileSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/alarm/threshold/mobile",
            cache : false,
            data: {id: data.id},
            callback: function (res) {
                caller.gridView04.setData(res.list);
            }
        });
    },
    mobileAddPopup: function (caller, act, data) {
        const form = caller.formView01.getData();
        if(!form["id"]){
            if(form["formName"]) {
                dsToast("알람 저장 후 추가 가능합니다. 먼저 저장해주세요.", "danger");
            } else {
                dsToast("알람을 선택해주세요", "danger");
            }
            return;
        }

        const promptDialog = new ax5.ui.dialog();
        promptDialog.setConfig({
            title: "번호입력",
            theme: "primary",
            onStateChanged: function (e) {
            }
        });
        promptDialog.prompt({
            input: {
                mobile: {label: "1. 번호", placeholder: "-를 제외하고 입력해주세요.", required: true},
            },
        }, function () {
            if (this.key === "ok") {
                if(isValidPhoneNumber(this.input.mobile) === false){
                    dsToast("번호를 정상적으로 입력해주세요", "danger");
                    return;
                }
                const body = {
                    mobileList: [this.input.mobile],
                    alarmId: form["id"]
                };
                axboot.ajax({
                    type: "POST",
                    url: "/api/v1/stat/alarm/threshold/mobile",
                    cache: false,
                    data: JSON.stringify(body),
                    callback: function (res) {
                        dsToast("저장이 완료되었습니다.");
                        ACTIONS.dispatch(ACTIONS.mobileSearch, form);
                    }
                });
            }
        });
    },
    mobileRemove: function (caller, act, data) {
        const list = caller.gridView04.getData("selected");
        const form = caller.formView01.getData();

        const body = {
            mobileList: list,
            alarmId: form["id"]
        };
        dsConfirm("정말 삭제하시겠습니까?", function(){
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/stat/alarm/threshold/mobile",
                cache : false,
                data: JSON.stringify(body),
                callback: function (res) {
                    dsToast("삭제가 완료되었습니다.");
                    ACTIONS.dispatch(ACTIONS.mobileSearch, {id: form["id"]});
                }
            });
        });
    },

    alarmSendHistorySearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/alarm/threshold/history",
            cache : false,
            data: {id: data.id},
            callback: function (res) {
                caller.gridView05.setData(res.list);
            }
        });
    },

    excelExport: function (caller, act, data) {
        caller.gridView01.exportExcel();
    },
});

// fnObj 기본 함수 스타트와 리사이즈
fnObj.pageStart = function () {
    const _this = this;
    setTimeout(function() {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.formView01.initView();
        _this.gridView01.initView();
        _this.gridView02.initView();
        _this.gridView04.initView();
        _this.gridView05.initView();

        ACTIONS.dispatch(ACTIONS.alarmSearch)
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.alarmSearch);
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
        		ACTIONS.dispatch(ACTIONS.alarmSave);
        	}
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
        	"add": function () {
        	    fnObj.formView01.clearComponent();
        	    fnObj.gridView02.clear();
        	    fnObj.gridView04.clear();
        	    fnObj.gridView05.clear();
                $("#formName").focus();
                dsToast("임계치 알람 상세를 입력 후 저장하세요.");
        	},
        	"delete": function () {
        		ACTIONS.dispatch(ACTIONS.alarmRemove);
        	}
        });
        axboot.buttonClick(this, "data-grid-view-02-btn", {
        	"add": function () {
        	    ACTIONS.dispatch(ACTIONS.objectModal);
        	},
        });
        axboot.buttonClick(this, "data-grid-view-04-btn", {
            "add": function () {
                ACTIONS.dispatch(ACTIONS.mobileAddPopup);
            },
            "delete": function () {
                ACTIONS.dispatch(ACTIONS.mobileRemove);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
    },
    setData: function (data){
    },
    getData: function () {
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            formId: "",
            formName: "",
            formStartHour: 0,
            formStartMin: 0,
            formEndHour: 0,
            formEndMin: 0,
            formObjectType: "IN",
            formThreshold: "",
            formMessageInterval: "",
            formUseYn: "Y"
        };
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model);

        let hourList = [];
        let minuteList = [];
        for(let i = 0; i<24; i++) {
            hourList.push({
                text:String(i).padStart(2,'0'),
                value:String(i).padStart(2,'0'),
            });
        }
        for(let i = 0; i<60; i++) {
            if(i%1 === 0) {
                minuteList.push({
                    text:String(i).padStart(2,'0'),
                    value:String(i).padStart(2,'0'),
                });
            }
        }
        $("[data-ax5select='formStartHour']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: hourList,
        });
        $("[data-ax5select='formStartMin']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: minuteList,
        });
        $("[data-ax5select='formEndHour']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: hourList,
        });
        $("[data-ax5select='formEndMin']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
            },
            options: minuteList,
        });

//        const reserveHour = $("[data-ax5select='reserveHour']").ax5select("getValue")[0].value;
//        const reserveMinute = $("[data-ax5select='reserveMinute']").ax5select("getValue")[0].value;
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.formStartHour = $("[data-ax5select='formStartHour']").ax5select("getValue")[0].value;
        data.formStartMin = $("[data-ax5select='formStartMin']").ax5select("getValue")[0].value;
        data.formStartTime = data.formStartHour + data.formStartMin;
        data.formEndHour = $("[data-ax5select='formEndHour']").ax5select("getValue")[0].value;
        data.formEndMin = $("[data-ax5select='formEndMin']").ax5select("getValue")[0].value;
        data.formEndTime = data.formEndHour + data.formEndMin;
        return data;
    },
    setData: function (data) {
        data.formId = data.id;
        data.formName = data.name;
        data.formObjectType = data.objectType;
        data.formThreshold = data.threshold;
        data.formMessageInterval = data.messageInterval;
        data.formUseYn = data.useYn;
        data.formStartHour = data.startTime.substr(0,2);
        data.formStartMin = data.startTime.substr(2,2);
        data.formEndHour = data.endTime.substr(0,2);
        data.formEndMin = data.endTime.substr(2,2);

        this.model.setModel(data);
        this.modelFormatter.formatting();

        $("[data-ax5select='formStartHour']").ax5select("setValue", data.formStartHour);
        $("[data-ax5select='formStartMin']").ax5select("setValue", data.formStartMin);
        $("[data-ax5select='formEndHour']").ax5select("setValue", data.formEndHour);
        $("[data-ax5select='formEndMin']").ax5select("setValue", data.formEndMin);
    },
    clearData: function () {
        this.model.setModel(this.getDefaultData());
    },
    clearComponent: function() {
        const data = this.modelFormatter.getClearData(this.model.get());
        data.id = "";
        data.formId = data.id;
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
                {key: "id", label:"ID", width: 0, align:"center", sortable: true},
                {key: "name", label:"이름", width: 130, align:"center", sortable: true, styleClass: "column-highlight"},
                {key: "objectType", label: "타입", width: 80, align: "center", sortable: true,
                    formatter: function () {
                        if(this.value == "IN") {
                            return "인입호";
                        } else if(this.value == "WAIT"){
                            return "대기호";
                        } else {
                            return this.value;
                        }
                    }
                },
                {key: "startTime", label:"시작시간", width: 80, align:"center", sortable: true,
                    formatter: function () {
                        return `${this.value.substr(0,2)}:${this.value.substr(2, 2)}`;
                    }
                },
                {key: "endTime", label:"종료시간", width: 80, align:"center", sortable: true,
                    formatter: function () {
                        return `${this.value.substr(0,2)}:${this.value.substr(2, 2)}`;
                    }
                },
                {key: "registerMobile", label:"등록번호", width: 80, align:"center", sortable: true},
                {key: "sendCnt", label:"발송횟수", width: 80, align:"center", sortable: true},
                {key: "useYn", label:"사용여부", width: 80, align:"center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if(colIndex === 1){
                        ACTIONS.dispatch(ACTIONS.alarmDetailSearch, this.item);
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
    	this.target.exportExcel("DN Group List" +getDateString()+ ".xls");
    }
});

fnObj.gridView02 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: false,
            sortable: false,
            multipleSelect: false,
            target: $('[data-ax5grid="grid-view-02"]'),
            columns: [
                {key: "dbid", label:"DBID", width: 0, align:"center", sortable: true},
                {key: "name", label:"이름", width: 130, align:"center", sortable: true},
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
    getData: function (_type) {
        return this.target.getList(_type);
    },
});


fnObj.gridView04 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-04"]'),
            columns: [
                {key: "alarmId", label:"ID", width: 0, align:"center", sortable: true},
                {key: "mobile", label:"번호", width: 200, align:"center", sortable: true,
                    formatter:function(){
                        const mobile = this.value;
                        return mobile.substr(0,3)+"****"+mobile.substr(7);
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
    getData: function (_type) {
        return this.target.getList(_type);
    },
    exportExcel: function () {
    	this.target.exportExcel("DN Group List" +getDateString()+ ".xls");
    }
});

fnObj.gridView05 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            sortable: true,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-05"]'),
            columns: [
                {key: "createdAt", label:"발생일시", width: 130, align:"center", sortable: true},
                {key: "memberCnt", label: "대상수", width: 120, align: "center", sortable: true,
                    formatter: function () {
                        return this.value+"명";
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
    exportExcel: function () {
    	this.target.exportExcel("DN Group List" +getDateString()+ ".xls");
    }
});

function isValidPhoneNumber(phone) {
    if (!phone) {
        return false;
    }

    if (!/^[0-9-]+$/.test(phone)) {
        return false;
    }

    const number = phone.replace(/-/g, '');

    return /^010\d{8}$/.test(number);
}
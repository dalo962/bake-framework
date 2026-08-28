let ref = '';
let parentType = "";

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    factorSearch: function (caller, act, data) {
        const groupCode = parentType=="org"?"CAGENT":"CSKILL";
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/common-code",
            data: {groupCode: groupCode},
            callback: function (res) {
                caller.gridView01.setData(res.list);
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

    parentType = parent.modalObj[ref].getData().parentType;
    if(parentType === "org") {
        $("#pageName").text("상담사 통계항목");
    } else {
        $("#pageName").text("스킬 통계항목");
    }

    setTimeout(function() {
        _this.pageButtonView.initView();
        _this.gridView01.initView();
        ACTIONS.dispatch(ACTIONS.factorSearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "apply": function () {
                ACTIONS.dispatch(ACTIONS.modalCallback, fnObj.gridView01.getData("selected"));
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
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
                {key: "name", label: "Name", width: 130, align: "center", sortable: true},
                {key: "data1", label: "Name", width: 130, align: "center", sortable: true},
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
let ref = '';
let parentName = '';
let userId = 0;

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    applicationSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/application/exclude/" + userId,
            cache: false,
            data: caller.searchView.getData(),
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

    $("input[type=text]").keypress(function (e) {
        if (e.keyCode === 13) {
            ACTIONS.dispatch(ACTIONS.applicationSearch);
        }
    });

    userId = parent.modalObj[ref].getData().userId;
    parentName = parent.modalObj[ref].getData().parentName;
    $("#pageName").text(parentName);

    setTimeout(function (){
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.applicationSearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.applicationSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "add": function () {
                dsConfirm(`선택한 어플리케이션을 ${parentName}에 추가하시겠습니까?`, function () {
                    ACTIONS.dispatch(ACTIONS.modalCallback, fnObj.gridView01.getData("selected"));
                    ACTIONS.dispatch(ACTIONS.modalClose);
                });
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
    },
    setData: function (data) {
    },
    getData: function () {
        const filter = $("#filter").val();
        return {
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
                {key: "id", label: "ID", width: 0, align: "center", sortable: true},
                {key: "name", label: "Name", width: 180, align: "center", sortable: true},
                {key: "display", label: "Display", width: 180, align: "center", sortable: true},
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
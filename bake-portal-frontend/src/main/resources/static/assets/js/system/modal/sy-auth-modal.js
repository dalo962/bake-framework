let ref = '';
let parentName = '';
let applicationId = '';

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalCallback: function (caller, act, data) {
        parent.modalObj[ref].callback(data)
    },
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    authSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/auth/application/" + applicationId,
            cache: false,
            data: {},
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    authSave: function (caller, act, data) {
        ACTIONS.dispatch(ACTIONS.modalCallback, data);
        ACTIONS.dispatch(ACTIONS.modalClose);
    }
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

    applicationId = parent.modalObj[ref].getData().applicationId;
    parentName = parent.modalObj[ref].getData().parentName;
    $("#pageName").text(parentName);

    setTimeout(function (){
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.authSearch);
    }, 100);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.authSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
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
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "id", label: "ID", width: 0, align: "center", sortable: true},
                {key: "name", label: "Name", width: 120, align: "center", sortable: true, styleClass: "column-highlight"},
                {key: "alias", label: "Alias", width: 120, align: "center", sortable: true},
            ],
            body: {
                onClick: function () {
                    const colIndex = this.colIndex;
                    if (colIndex === 1) {
                        ACTIONS.dispatch(ACTIONS.authSave, this.item);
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
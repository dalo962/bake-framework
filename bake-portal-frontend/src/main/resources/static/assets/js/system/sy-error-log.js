var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    errorSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/system/error-log",
            cache: false,
            data: $.extend({}, this.searchView.getData(), this.gridView01.getPageData()),
            callback: function (res) {
                caller.gridView01.setData(res.list);
            }
        });
    },
    errorRemove: function (caller, act, data) {
        const deleteList = caller.gridView01.getData("selected");
        if (deleteList.length === 0) {
            dsToast("삭제할 목록을 선택해주세요", "danger");
            return;
        }
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/error-log",
                data: JSON.stringify(deleteList),
                cache: false,
                callback: function (res) {
                    dsToast("삭제 처리 되었습니다.");
                    ACTIONS.dispatch(ACTIONS.errorSearch);
                },
            });
        });
    },
    errorRemoveAll: function (caller, act, data) {
        dsConfirm("정말 삭제하시겠습니까?", function () {
            axboot.ajax({
                type: "DELETE",
                url: "/api/v1/system/error-log/all",
                cache: false,
                data: "",
                callback: function (res) {
                    dsToast("삭제 처리 되었습니다.");
                    ACTIONS.dispatch(ACTIONS.errorSearch);
                }
            });
        });
    },

    errorDetailSearch: function (caller, act, data) {
        caller.formView01.setData(data);
    }
});

fnObj.pageStart = function () {
    this.pageButtonView.initView();
    this.searchView.initView();
    this.formView01.initView();
    this.gridView01.initView();

    ACTIONS.dispatch(ACTIONS.errorSearch);
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.errorSearch);
            },
        });
        axboot.buttonClick(this, "data-grid-view-01-btn", {
            "remove": function () {
                ACTIONS.dispatch(ACTIONS.errorRemove);
            },
            "removeAll": function () {
                ACTIONS.dispatch(ACTIONS.errorRemoveAll);
            }
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        this.target = $(document["searchView0"]);
        this.target.attr("onsubmit", "return ACTIONS.dispatch(ACTIONS.errorSearch);");
        searchObj.dateInit();
    },
    getData: function () {
        const startDate = $("#startDate").val().replaceAll("-", "");
        const endDate = $("#endDate").val().replaceAll("-", "");
        const filter = $("#filter").val();
        return {
            filter: filter,
            startDate: startDate,
            endDate: endDate
        }
    }
});

fnObj.formView01 = axboot.viewExtend(axboot.formView, {
    getDefaultData: function () {
        return {
            trace: ""
        };
    },
    initView: function () {
        this.target = $("#formView01");
        this.model = new ax5.ui.binder();
        this.model.setModel(this.getDefaultData(), this.target);
        this.modelFormatter = new axboot.modelFormatter(this.model); // 모델 포메터 시작
        this.prettify();
    },
    getData: function () {
        const data = this.modelFormatter.getClearData(this.model.get()); // 모델의 값을 포멧팅 전 값으로 치환.
        return $.extend({}, data);
    },
    setData: function (data) {
        if (typeof data === "undefined") data = this.getDefaultData();
        data = $.extend({}, data);

        this.model.setModel(data);
        this.modelFormatter.formatting(); // 입력된 값을 포메팅 된 값으로 변경
        this.prettify();
    },
    validate: function () {
        const rs = this.model.validate();
        if (rs.error) {
            dsToast(rs.error[0].jquery.attr("title") + '을(를) 입력해주세요.', "danger");
            rs.error[0].jquery.focus();
            return false;
        }
        return true;
    },
    clear: function () {
        this.model.setModel(this.getDefaultData());
    },
    prettify: function () {
        this.target.find(".for-prettify").each(function () {
            const $this = $(this);
            const path = $this.attr("data-ax-path");
            const po = [];

            if (path === "parameterMap" || path === "headerMap" || path === "userInfo") {
                po.push('<pre class="prettyprint linenums lang-js" style="margin:0;">');
                try {
                    po.push(JSON.stringify(JSON.parse($this.text()), null, '    '));
                } catch (e) {
                    po.push($this.html());
                }
            } else {
                po.push('<pre class="prettyprint linenums" style="margin:0;">');
                po.push($this.html());
            }
            po.push('</pre>');
            $this.html(po.join(''));
        });
        if (window["prettyPrint"]) window["prettyPrint"]();
    }
});

fnObj.gridView01 = axboot.viewExtend(axboot.gridView, {
    initView: function () {
        const _this = this;
        this.target = axboot.gridBuilder({
            showRowSelector: true,
            frozenColumnIndex: 0,
            multipleSelect: true,
            target: $('[data-ax5grid="grid-view-01"]'),
            columns: [
                {key: "id", label: "ID", width: 60, align: "center"},
                {key: "phase", label: "Phase", width: 80, align: "center"},
                {key: "system", label: "System", width: 70, align: "center"},
                {key: "serverName", label: "Server Name", width: 100, align: "center"},
                {key: "hostName", label: "Host Name", width: 100, align: "center"},
                {key: "path", label: "URL", width: 300, align: "center"},
                {key: "message", label: "Message", width: 650, align: "left"},
                {
                    key: "errorDatetime", label: "Time", width: 140, align: "center", formatter: function () {
                        return ax5.util.date(new Date(this.value || ""), {"return": 'yyyy/MM/dd hh:mm:ss'});
                    }
                }
            ],
            body: {
                onClick: function () {
                    this.self.select(this.dindex, {selectedClear: true});
                    ACTIONS.dispatch(ACTIONS.errorDetailSearch, this.list[this.dindex]);
                }
            },
        });
    },
    getData: function (_type) {
        return this.target.getList(_type);
    }
});

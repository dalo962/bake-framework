let ref = '';
let parentName = 0;
let parentPersonId = 0;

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

    agentSkillSearch: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/skill-management/unit/person/skill/" + parentPersonId,
            cache: false,
            data: {},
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

    axboot.call({
        type: "GET",
        url: "/api/v1/cme/common/type",
        data: {groupCode: 'Skill Level'},
        callback: function (res) {
            res.list.forEach(function (n) {
                skillLevelList.push({text: n.typeName, value: Number(n.typeCode)});
            });
        }
    }).done(function () {
        parentPersonId = parent.modalObj[ref].getData().parentId;
        parentName = parent.modalObj[ref].getData().parentName;
        $("#pageName").text(parentName);

        _this.pageButtonView.initView();
        _this.gridView01.initView();

        ACTIONS.dispatch(ACTIONS.agentSkillSearch);
    });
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
                dsConfirm(`선택한 스킬을 선택하시겠습니까?`, function () {
                    ACTIONS.dispatch(ACTIONS.modalCallback, fnObj.gridView01.getData("selected"));
                    ACTIONS.dispatch(ACTIONS.modalClose);
                });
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
                {key: "dbid", label: "DBID", width: 0, align: "center", sortable: true},
                {key: "name", label: "Name", width: 130, align: "center", sortable: true},
                {key: "level", label: "Level", width: 130, align: "center",
                    formatter: function () {
                    console.log(skillLevelList);
                        const skillLevel = skillLevelList.find(n => n.value === this.value);
                        return skillLevel ? skillLevel.text : "";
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
    }
});
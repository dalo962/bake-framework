let ref = '';
let parentId = 0;
let parentName = "";
const pageName = parent.$("#v-pageName").val();

let tenantList = [];

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    modalClose: function (caller, act, data) {
        parent.modalObj[ref].close();
    },

    skillOrgSearch: function (caller, act, data) {
        const searchData = caller.searchView.getData();
        console.log(searchData);
        axboot.ajax({
            type: "POST",
            url: "/api/v1/stat/search/skill/org",
            cache: false,
            data: JSON.stringify(searchData),
            callback: function (res) {
                caller.treeView01.setData(searchData, res.list, data);
                ACTIONS.dispatch(ACTIONS.skillOrgLSSearch);
            }
        });
    },

    skillOrgLSSearch: function (caller, act, data) {
        const search = caller.searchView.getData();

        let sm = localStorage.getItem("sm");
        sm = JSON.parse(sm);
        const list = sm.searchSkillOrg[pageName][search.tenantId] || [];
        list.forEach(n => caller.treeView01.checkById(n));
    },
    skillOrgLSSave: function (caller, act, data) {
        const search = caller.searchView.getData();
        let list = caller.treeView01.getCheckedList();
        const idList = list.map(n => n.dbid);

        let sm = localStorage.getItem("sm");
        sm = JSON.parse(sm);
        sm.searchSkillOrg[pageName][search.tenantId] = idList;
        localStorage.setItem("sm", JSON.stringify(sm));
        parent.modalObj[ref].callback(list);

        ACTIONS.dispatch(ACTIONS.modalClose);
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

    $("#pageName").text("스킬선택");

    axboot.call({
        type: "GET",
        url: "/api/v1/stat/search/tenant",
        data: {},
        callback: function (res) {
            res.list.forEach(function (n) {
                tenantList.push({...n, text: n.name, value: n.dbid});
            });
        }
    }).done(function () {
        _this.pageButtonView.initView();
        _this.searchView.initView();
        _this.treeView01.initView();

        ACTIONS.dispatch(ACTIONS.skillOrgSearch);

        let sm = localStorage.getItem("sm");
        sm = JSON.parse(sm);
        if(!sm.searchSkillOrg) sm.searchSkillOrg = {};
        sm.searchSkillOrg[pageName] ??= {};
        localStorage.setItem("sm", JSON.stringify(sm));
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "search": function () {
                ACTIONS.dispatch(ACTIONS.skillOrgSearch);
            },
            "close": function () {
                ACTIONS.dispatch(ACTIONS.modalClose);
            },
        });
        axboot.buttonClick(this, "data-tree-view-01-btn", {
            "apply": function () {
                ACTIONS.dispatch(ACTIONS.skillOrgLSSave);
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-ax5select='searchTenant']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    ACTIONS.dispatch(ACTIONS.skillOrgSearch);
                }
            },
            options: tenantList,
        });
    },
    setData: function (data) {
        $("[data-ax5select='searchTenant']").ax5select("setValue", data.dbid);
    },
    getData: function () {
        const tenantId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].dbid;
        return {
            tenantId: tenantId
        }
    }
});

fnObj.treeView01 = axboot.viewExtend(axboot.treeView, {
    param: {},
    deletedList: [],
    newCount: 0,
    addRootNode: function () {
        const _this = this;
        const parentId = $("[data-ax5select='searchTenant']").ax5select("getValue")[0].dbid;
        const treeNode = _this.target.zTree.addNodes(null, {
            dbid: 0,
            pId: 0,
            name: "New Item",
            __created__: true,
            parentId: parentId
        });

        if (treeNode) {
            _this.target.zTree.editName(treeNode[0]);
        }
        fnObj.treeView01.deselectNode();
    },
    initView: function () {
        const _this = this;

        this.target = axboot.treeBuilder($('[data-z-tree="tree-view-01"]'), {
            view: {
                dblClickExpand: false,
                addHoverDom: null,
                removeHoverDom: null
            },
            edit: {
                enable: false,
                editNameSelectAll: false
            },
            check: {
                enable: true,
                chkboxType: {
                    "Y": "",
                    "N": ""
                },
            },
            callback: {
                onCheck: _this.onCheck
            }
        }, []);
    },
    onCheck: function (event, treeId, treeNode) {
        const treeObj = $.fn.zTree.getZTreeObj(treeId);

        const children = treeNode.children || [];

        if (treeNode.checked && treeNode.isParent) {

            children.forEach(child => {
                treeObj.checkNode(child, false, true);
                treeObj.setChkDisabled(child, true, false, true);
            });

        } else if (!treeNode.checked && treeNode.isParent) {

            children.forEach(child => {
                treeObj.setChkDisabled(child, false, true, true);
            });
        }
    },
    checkById: function (orgId) {
        const treeObj = fnObj.treeView01.target.zTree;
        const node = treeObj.getNodeByParam("dbid", orgId);

        if (node) {
            treeObj.checkNode(node, true, true, true);
        }
    },
    setData: function (_searchData, _tree, _data) {
        this.param = $.extend({}, _searchData);
        this.target.setData(_tree);

        if (_data) {
            (function (_tree, _keyName, _key) {
                const nodes = _tree.getNodes();
                const findNode = function (_arr) {
                    let i = _arr.length;
                    while (i--) {
                        if (_arr[i][_keyName] === _key) {
                            _tree.selectNode(_arr[i]);
                        }
                        if (_arr[i].children && _arr[i].children.length > 0) {
                            findNode(_arr[i].children);
                        }
                    }
                };
                findNode(nodes);
            })(this.target.zTree, "dbid", _data.dbid);
        }
    },
    getCheckedList: function () {
        return this.target.zTree.getCheckedNodes();
    }
});
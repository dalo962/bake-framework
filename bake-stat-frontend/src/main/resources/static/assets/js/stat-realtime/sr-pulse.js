let sheetList = [];
let factorIdList = [];

var pulseObj = {};

var fnObj = {};
var ACTIONS = axboot.actionExtend(fnObj, {
    initLocalStorage: function (caller, act, data) {
        let pulse = localStorage.getItem("pulse");
        if(!pulse) {
            localStorage.setItem("pulse", "{}");
        }
    },
    createModal: function (caller, act, data) {
        const search = caller.searchView.getData();
        if(search.objectIdList.length < 1) {
            dsToast("조직을 선택해 주세요","warning");
            return;
        }
        if(search.factorIdList.length < 1) {
            dsToast("통계항목을 선택해 주세요","warning");
            return;
        }

        const width = 100 * (search.factorIdList.length+1) + 2;
        dsModal({
            progCd: 'sr-pulse-modal',
            width: width,
            height: 500,
            sendData: {
                objectIdList: search.objectIdList,
                factorIdList: search.factorIdList,
                statType: search.statType,
                firstFlag: true
            },
            callback: function (data) {
            }
        });
    },
    searchSheet: function (caller, act, data) {
        axboot.ajax({
            type: "GET",
            url: "/api/v1/stat/pulse/sheet",
            data: {},
            callback: function(res) {
                sheetList = res.list;
                $("[data-ax5select='searchSheet']").ax5select({
                    theme: 'primary',
                    onStateChanged: function (event) {
                        if (event.state === "setValue") {
                            const searchSheet = $("[data-ax5select='searchSheet']").ax5select("getValue")[0];
                            executeAction("loadPage");
                        }
                    },
                    options: sheetList,
                });
            }
        });
    },
    savePage: function (caller, act, data) {
        const saveObj = $("[data-ax5select='searchSheet']").ax5select('getValue')[0];
        const pageData = {};
        Object.keys(window.modalObj).forEach(n => {
            pageData[n] = {
                height: window.modalObj[n].target.find("iframe").contents().find(".ax-body-modal [data-ax5layout]")[0].clientHeight,
                width: window.modalObj[n].target.find("iframe").contents().find(".ax-body-modal [data-ax5layout]")[0].clientWidth,
                top: window.modalObj[n].target[0].offsetTop,
                left: window.modalObj[n].target[0].offsetLeft,
                objectIdList: window.modalObj[n].getData().objectIdList,
                factorIdList: window.modalObj[n].getData().factorIdList,
                statType: window.modalObj[n].getData().statType,
            };
            if(window.modalRef <= n) {
                window.modalRef = n+1;
            }
        });
        saveObj.pageData = JSON.stringify(pageData);
        axboot.ajax({
            type: "POST",
            url: "/api/v1/stat/pulse",
            data: JSON.stringify(saveObj),
            callback: function(res) {
                dsToast("저장이 완료되었습니다.");
                executeAction("searchSheet");
            }
        });
    },
    setValue: function (caller, act, data) {
//        const data = data.statData;
        let statData = {objectId: 48, factorId: 78, value: 10};
        const modalList = pulseObj[statData.objectId][statData.factorId];
        console.log("modalList");
        console.log(modalList);
        modalList.forEach(n => {
            const grid = $(window.modalObj[n].target).find('iframe')[0].contentWindow.fnObj.gridView01;
            const list = grid.getData();
            console.log("list");
            console.log(list);
            const row = list.find(m => (m.dbid == statData.objectId));
            console.log("row");
            console.log(row);
            grid.setValue(row.__index, statData.factorId, statData.value);
        });

    },
    loadPage: function (caller, act, data) {
        executeAction("closeAllModal");

        const sheet = $("[data-ax5select='searchSheet']").ax5select("getValue")[0];
        let pageData = sheet.pageData || "{}";
        pageData = JSON.parse(pageData);

        Object.keys(pageData).forEach(n => {
            const saveData = pageData[n];
            dsModal({
                progCd: 'sr-pulse-modal',
                width: saveData.width,
                height: saveData.height,
                left: saveData.left,
                top: saveData.top,
                sendData: {
                    objectIdList: saveData.objectIdList,
                    factorIdList: saveData.factorIdList,
                    statType: saveData.statType,
                },
                callback: function (data) {
                }
            });
        });

    },
    closeAllModal: function (caller, act, data) {
        Object.keys(window.modalObj).forEach(n => {
            window.modalObj[n].close();
        });
    },
    openSheetManagement: function (caller, act, data) {
        dsModal({
            progCd: 'sr-pulse-sheet-modal',
            width: 470,
            height: 500,
            sendData: {
            },
            callback: function (data) {
            }
        });
    },
});

fnObj.pageStart = function () {
    var _this = this;
    executeAction("initLocalStorage");

    axboot.call({
        type: "GET",
        url: "/api/v1/stat/pulse/sheet",
        data: {},
        callback: function(res) {
            if(res.list.length < 1) {
                dsAlert("시트를 생성 후 사용해 주세요.");
            } else {
                sheetList = [];
                res.list.forEach(function(n) {
                    sheetList.push({...n, text: n.sheetName, value: n.sheetId});
                });
            }
        }
    }).done(function() {
        fnObj.pageButtonView.initView();
        fnObj.searchView.initView();

        executeAction("loadPage");
    });
};

fnObj.pageButtonView = axboot.viewExtend({
    initView: function () {
        axboot.buttonClick(this, "data-page-btn", {
            "save": function () {
                executeAction("savePage");
            }
        });

        axboot.buttonClick(this, "data-search-view-01-btn", {
            "add": function () {
                executeAction("createModal");
            },
            "load": function () {
                executeAction("loadPage");
            },
            "sheet": function () {
                executeAction("openSheetManagement");
            },
        });
    }
});

fnObj.searchView = axboot.viewExtend(axboot.searchView, {
    initView: function () {
        $("[data-stat-type='skill']").hide();

        $("[data-ax5select='searchType']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    const searchType = $("[data-ax5select='searchType']").ax5select("getValue")[0].value;
                    if(searchType == "org") {
                        $("[data-stat-type='skill']").hide();
                        $("[data-stat-type='org']").show();
                    } else {
                        $("[data-stat-type='skill']").show();
                        $("[data-stat-type='org']").hide();
                    }
                    factorIdList = [];
                    $("#searchFactor").val('');
                }
            },
            options: [{text:"조직",value:"org"}, {text:"스킬",value:"skill"}],
        });

        $("[data-ax5select='searchSheet']").ax5select({
            theme: 'primary',
            onStateChanged: function (event) {
                if (event.state === "setValue") {
                    const searchSheet = $("[data-ax5select='searchSheet']").ax5select("getValue")[0];
                    executeAction("loadPage");
                }
            },
            options: sheetList,
        });

        searchObj.orgInit();
        searchObj.skillOrgInit();
        $("#searchFactorWrap").on("click", function (e) {
            dsModal({
                progCd: 'sr-factor-modal',
                width: 450,
                height: 800,
                sendData: {
                    parentType: ax5selectVal("searchType")
                },
                callback: function (data) {
                    console.log(data);
                    if (data.length === 0) {
                        factorIdList = [];
                        $("#searchFactor").val('');
                    } else {
                        factorIdList = data.map(n => n.dbid);
                        $("#searchFactor").val(`${data[0].name} 및 총 ${data.length}개`);
                    }
                }
            });
        });
    },
    getData: function () {
        const objectIdList = (ax5selectVal("searchType") == "org")? searchObj.orgIdList: searchObj.skillOrgIdList;
        return {
            objectIdList: objectIdList, // 조직 or 스킬
            factorIdList: factorIdList,
            statType: ax5selectVal("searchType")
        }
    }

});
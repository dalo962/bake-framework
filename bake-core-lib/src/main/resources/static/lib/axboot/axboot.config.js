(function () {
    if (axboot && axboot.def) {

        axboot.def["DEFAULT_TAB_LIST"] = [
        	{menuId: "00-menu", id: "menu", progNm: '메뉴관리', menuNm: '메뉴관리', progPh: '/menu', url: '/menu?progCd=dashboard', status: "on", fixed: false},        	
        ];

        axboot.def["API"] = {
            "users": "/api/v1/users",
            "commonCodes": "/api/v1/commonCodes",
            "programs": "/api/v1/programs",
            "menu": "/api/v2/menu",
            "manual": "/api/v1/manual",
            "errorLogs": "/api/v1/errorLogs",
            "files": "/api/v1/files",
            "samples": "/api/v1/samples",
        };

        axboot.def["MODAL"] = {
            "ZIPCODE": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/common/zipcode.jsp"
                }
            },
            "SAMPLE-MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/_samples/modal.jsp"
                },
                header: false
            },
            "COMMON_CODE_MODAL": {
                width: 600,
                height: 400,
                iframe: {
                    url: "/jsp/system/system-config-common-code-modal.jsp"
                },
                header: false
            },
            "STAT_MENU_MANAGER": {
                width: 700,
                height: 800,
                iframe: {
                	url: "/jsp/jsp_create/systemManager/statListMenuManager.jsp"
                },
                header: false
            },
            "SKCALL_FACTOR_MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/historyStat/skCallStatTab.jsp"
                },
                header: false
            },
            "SKCALLHR_FACTOR_MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/historyStat/skCallHrStatTab.jsp"
                },
                header: false
            },
            "AGCALL_FACTOR_MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/historyStat/agCallStatTab.jsp"
                },
                header: false
            },
            "AGSTATUS_FACTOR_MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/historyStat/agStatusStatTab.jsp"
                },
                header: false
            },
            "AGSKILL_FACTOR_MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/historyStat/agSkillStatTab.jsp"
                },
                header: false
            },
            "CALLTRACE_INFO_MODAL": {
                width: 1650,
                height: 800,
                iframe: {
                    url: "/jsp/jsp_create/historyStat/callTraceTab.jsp"
                },
                header: false
            },
			"CTI_COMP_MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/systemManager/ctiMapCompModal.jsp"
                },
                header: false
            },
            "SKSUMMARY_INFO_MODAL": {
                width: 1110,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/skManagement/skillLvlSummaryTab.jsp"
                },
                header: false
            },
            "SKMAIN_INFO_MODAL": {
                width: 750,
                height: 450,
                iframe: {
                    url: "/jsp/jsp_create/skManagement/skillLvlChnMainTab.jsp"
                },
                header: false
            },
            "SKGMAIN_INFO_MODAL": {
                width: 650,
                height: 450,
                iframe: {
                    url: "/jsp/jsp_create/skManagement/skillGrpTab.jsp"
                },
                header: false
            },
            "USER_UP_MODAL": {
                width: 350,
                height: 290,
                iframe: {
                	url: "/jsp/userUpdate.jsp"
                },
                header: false
            },
            "BGCALL_FACTOR_MODAL": {
                width: 500,
                height: 500,
                iframe: {
                    url: "/jsp/jsp_create/historyStat/bcsCallStatTab.jsp"
                },
                header: false
            }
        };
    }


    var preDefineUrls = {
        "manual_downloadForm": "/api/v1/manual/excel/downloadForm",
        "manual_viewer": "/jsp/system/system-help-manual-view.jsp"
    };
    axboot.getURL = function (url) {
        if (ax5.util.isArray(url)) {
            if (url[0] in preDefineUrls) {
                url[0] = preDefineUrls[url[0]];
            }
            return url.join('/');

        } else {
            return url;
        }
    }


})();
chrome.runtime.onInstalled.addListener(() => {

    chrome.contextMenus.create({
        id: "saveNote",
        title: "Save To Learning Vault",
        contexts: ["selection"]
    });

});

chrome.contextMenus.onClicked.addListener(
    async (info, tab) => {

        if (info.menuItemId !== "saveNote") {
            return;
        }

        try {

            const payload = {
                pageId: 1,
                note: info.selectionText
            };

            const response = await fetch(
                "http://localhost:8080/api/notes",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                }
            );

            const result = await response.json();

            console.log(
                "Note Saved:",
                result
            );

        } catch (error) {

            console.error(
                "Save Note Error:",
                error
            );

        }
    }
);

chrome.tabs.onUpdated.addListener(
    async (tabId, changeInfo, tab) => {

        if (
            changeInfo.status !== "complete" ||
            !tab.url
        ) {
            return;
        }

        try {

            await fetch(
                "http://localhost:8080/api/pages",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json"
                    },
                    body: JSON.stringify({
                        title: tab.title,
                        url: tab.url
                    })
                }
            );

        } catch (error) {

            console.error(
                "Page Track Error",
                error
            );

        }
    }
);
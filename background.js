chrome.tabs.onUpdated.addListener(
  (tabId, changeInfo, tab) => {

    if (
      changeInfo.status === "complete" &&
      tab.url &&
      tab.url.startsWith("http")
    ) {

      const hostname =
        new URL(tab.url).hostname;

      const pageData = {
        title: tab.title || "No Title",
        hostname: hostname,
        url: tab.url,
        visitedAt: new Date().toLocaleString(),
        visitCount: 1
      };

      chrome.storage.local.get(
        ["history"],
        (result) => {

          const history =
            result.history || [];

          const existing =
            history.find(
              item => item.url === tab.url
            );

          if (existing) {

            existing.visitCount += 1;

            existing.visitedAt =
              new Date().toLocaleString();

          } else {

            history.push(pageData);

            if (history.length > 1000) {
              history.shift();
            }
          }

          chrome.storage.local.set({
            history: history
          });
        }
      );
    }
  }
);
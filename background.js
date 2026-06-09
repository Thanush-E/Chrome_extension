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
        visitedAt: new Date().toISOString(),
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
              new Date().toISOString();

            pageData.visitCount =
              existing.visitCount;

          } else {

            history.push(pageData);

            if (history.length > 1000) {
              history.shift();
            }
          }

          chrome.storage.local.set({
            history: history
          });

          // Save into PostgreSQL via Node API
          fetch(
            "http://localhost:3000/visited",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json"
              },
              body: JSON.stringify({
                title: pageData.title,
                hostname: pageData.hostname,
                url: pageData.url,
                visit_time:
                  pageData.visitedAt,
                visit_count:
                  pageData.visitCount
              })
            }
          )
          .then(response =>
            response.json()
          )
          .then(data =>
            console.log(
              "Saved to DB:",
              data
            )
          )
          .catch(error =>
            console.error(
              "DB Error:",
              error
            )
          );
        }
      );
    }
  }
);
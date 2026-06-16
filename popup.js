document
.getElementById("saveBtn")
.addEventListener(
    "click",
    async () => {

        const note =
            document
            .getElementById("note")
            .value;

        if (!note.trim()) {
            return;
        }

        try {

            const response =
                await fetch(
                    "http://localhost:8080/api/notes",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body: JSON.stringify({
                            pageId: 1,
                            note: note
                        })
                    }
                );

            await response.json();

            document
                .getElementById("message")
                .innerHTML =
                "✅ Note Saved";

            document
                .getElementById("note")
                .value = "";

        } catch (error) {

            document
                .getElementById("message")
                .innerHTML =
                "❌ Error Saving";

            console.error(error);
        }
    }
);
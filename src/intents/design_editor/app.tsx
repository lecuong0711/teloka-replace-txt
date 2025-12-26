import React, { useState } from "react";
import translations from "./translations.json";

export const App = () => {
    const [findText, setFindText] = useState("");
    const [replaceText, setReplaceText] = useState("");

    async function handleReplace(){
        if (!findText) {
            alert(translations.empty_find_alert.text);
            return;
        }

        try {
            // Get the current design
            const design = await canva.design.getDesign();
            const pages = design.pages;

            // Loop through all pages and elements
            for (const page of pages) {
                for (const el of page.elements) {
                    if (el.type === "TEXT") {
                        // Replace all occurrences of findText with replaceText
                        const regex = new RegExp(findText, "gi");
                        el.text = el.text.replace(regex, replaceText);
                    }
                }
            }

            // Apply the changes
            await canva.design.updateElements({
                elements: pages.flatMap((page) => page.elements),
            });
            
            alert(translations.success_alert.text);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h2>{translations.app_heading.text}</h2>
            <div style={{ marginBottom: 10 }}>
                <label>
                    {translations.find_label.text}
                    <input
                        type="text"
                        value={findText}
                        onChange={(e) => setFindText(e.target.value)}
                        style={{ marginLeft: 10, padding: 5, width: "200px" }}
                    />
                </label>
            </div>

            <div style={{ marginBottom: 10 }}>
                <label>
                    {translations.replace_label.text}
                    <input
                        type="text"
                        value={replaceText}
                        onChange={(e) => setReplaceText(e.target.value)}
                        style={{ marginLeft: 10, padding: 5, width: "200px" }}
                    />
                </label>
            </div>

            <button
                onClick={handleReplace}>
                {translations.replace_all_button.text}
            </button>
        </div>
    );
};

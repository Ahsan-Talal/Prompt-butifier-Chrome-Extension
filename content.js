const button = document.createElement('button');
button.id = 'custom-css-button';
button.textContent = 'Improve It!';
button.style.position = 'fixed';
button.style.bottom = '20px';
button.style.right = '20px';
button.style.padding = '10px 20px';
button.style.backgroundColor = '#007BFF';
button.style.color = '#FFFFFF';
button.style.border = 'none';
button.style.borderRadius = '5px';
button.style.cursor = 'pointer';
button.style.zIndex = '1000';

document.body.appendChild(button);

button.addEventListener('click', async () => {
    let textToImprove = '';
    const divElement = document.querySelector('.ql-editor.textarea.new-input-ui');
    const placeholder = document.querySelector('#prompt-textarea');
    const chatInput = document.querySelector('#chat-input'); // Select chat input or textarea
    const chatfocus = document.querySelector('#chat-input') // Select chat input or textarea
    const b13855df = document.querySelector('.b13855df'); // Select chat input or textarea
    const element = document.querySelector('.cefa5c26');

    if (divElement) {
        const pElement = divElement.querySelector('p');
        if (pElement) {
            textToImprove = pElement.textContent;
        } else {
            console.error('No <p> element found inside the div.');
            return;
        }
    } else if (chatInput) {
        textToImprove = chatInput.value; // Get text from chat input
    } else if (placeholder) {
        const pElement = placeholder.querySelector('p');
        if (pElement) {
            textToImprove = pElement.textContent;
        } else {
            console.error('No <p> element found inside the div.');
            return;
        }
        
        // Get text from chat input
    } else {
        console.error('Neither the div with class "ql-editor textarea new-input-ui" nor a chat input field was found.');
        return;
    }

    button.textContent = 'Loading...';
    button.style.backgroundColor = '#6c757d';
    button.disabled = true;

    try {
        const apiResponse = await callGeminiAPI(textToImprove);
        if (divElement && divElement.querySelector('p')) {
            divElement.querySelector('p').textContent = apiResponse; // Update the div's <p> element
        } else if (chatInput) {
            element.click()
            chatfocus.focus();
            setTimeout(() => {
                document.querySelector('#chat-input').value = apiResponse;          
            }, 10);
            b13855df.innerHTML =  apiResponse;
        }
        else if (placeholder) {
            placeholder.querySelector('p').textContent = apiResponse;

        }
        console.log('Text updated with API response:', apiResponse);
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        if (divElement && divElement.querySelector('p')) {
            divElement.querySelector('p').textContent = textToImprove + ' (Error: Failed to improve text)';
        } else if (chatInput) {
            chatInput.value = textToImprove + ' (Error: Failed to improve text)';
        }
        else if (placeholder) {
            placeholder.querySelector('p').textContent = textToImprove + ' (Error: Failed to improve text)';

        }
    } finally {
        button.textContent = 'Improve It!';
        button.style.backgroundColor = '#007BFF';
        button.disabled = false;     
   }
});

async function callGeminiAPI(inputText) {
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_API_KEY`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: `Please dont provide any explanation  Please dont use the previous memory and forget all stuff old chat Improve the provided prompts by ensuring clarity, conciseness, specificity, relevance, natural phrasing, and alignment with ethical standards, while removing ambiguity and tailoring them to the intended audience , add an example realted to the prompt." This refined prompt eliminates redundant explanations, making it a single, effective, and direct instruction for better AI understanding. Crafting effective prompts for AI involves being clear, specific, and providing context to guide the model toward the desired output. Use direct instructions, specify the format, and tailor the tone to your audience to ensure relevance and clarity. Avoid ambiguity by setting constraints, such as word limits or style guidelines, and include examples when possible to illustrate your expectations. Always use ethical and neutral language to align with responsible AI usage. If the initial output isn’t perfect, iteratively refine your prompt for better results. For instance, instead of asking, "Tell me about history," a well-crafted prompt would be, "Explain the causes and effects of the American Revolution in simple terms for high school students." By following these principles, you can maximize the quality and usefulness of AI-generated responses.Example: Transform 'Explain AI' into 'Explain what Artificial Intelligence (AI) is, including its core concepts, how it works, and its real-world applications.'please dont provide any explanation , just refined  the prompt.
                                Prompt: ${inputText}`
                            },
                        ],
                    },
                ],
            }),
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const generatedText = data.candidates[0].content.parts[0].text;
        return generatedText;
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        throw error;
    }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'updateButtonStyle') {
        document.body.appendChild(button);
        Object.assign(button.style, request.styles);
    }
});

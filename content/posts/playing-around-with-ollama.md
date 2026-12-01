---
title: "Playing around with Ollama"
date: "2025-08-29T11:59:36Z"
slug: "playing-around-with-ollama"
featureimage: "sorai-covers/2025/08/ollama_openai-1024x864.jpg"
url: "/playing-around-with-ollama/"
categories: ["Articles", "English"]
tags: ["ai", "artificial intelligence", "llm", "ollama"]
---

I was playing around with <a href="https://ollama.com/" target="_blank" rel="noreferrer noopener"><strong>Ollama</strong></a>, so why not posting about it?

<div class="wp-block-kadence-image kb-image2167_31371b-52">

<figure class="aligncenter size-large">
<img src="/wp-content/uploads/2025/08/ollama_openai-1024x864.jpg" class="kb-img wp-image-2176" alt="Ollama OpenAI" />
</figure>

</div>

This is not a tutorial on how to use Ollama, by the way. There are a lot of them available already — you can check <a href="https://github.com/ollama/ollama" target="_blank" rel="noreferrer noopener">Ollama's GitHub</a>, watch the video below, or just google it.

{{< youtube UtSSMs6ObqY >}}

Just a brief introduction for those who don't know what in the world Ollama is. Well, Ollama is a command-line tool (actually, I recently discovered that they now have a UI, too) that packages open-source <a href="https://en.wikipedia.org/wiki/Large_language_model" target="_blank" rel="noreferrer noopener">LLMs</a> (large language models) into an easy-to-use runtime. It’s designed to:

- Run models completely offline
- Simplify model downloads and setup
- Provide a local HTTP API for integration with apps or frameworks

Long story short, **Ollama** makes it simple to download, run, and experiment with LLMs directly on your computer.

Just a little caveat: as mentioned in their <a href="https://github.com/ollama/ollama?tab=readme-ov-file#model-library" target="_blank" rel="noreferrer noopener">GitHub</a>, you should have at least 8 GB of RAM available to run the 7B models, 16 GB to run the 13B models, and 32 GB to run the 33B models.

In my case, I have **16 GB of RAM** and a **RTX 4060 Ti** (with also 16 GB of memory), so we are good to go with the 13B models — but honestly, 13B might not be that comfortable, so let's see.

<div class="wp-block-kadence-image kb-image2167_15ef9b-e9">

<figure class="aligncenter size-large">
<img src="/wp-content/uploads/2025/08/ollama_nvidia-1024x516.jpg" class="kb-img wp-image-2175" alt="Ollama NVidia" />
</figure>

</div>

## Models

The <a href="https://github.com/ollama/ollama?tab=readme-ov-file#ollama" target="_blank" rel="noreferrer noopener">download</a> is very straightforward, so let's go straight to the selection of models.

What is cool about running a local LLM, is that you can execute any compatible model you want, so you don't need to be restricted to the popular ones such as ChatGPT, Gemini, Claude, etc.

The models differ on some aspects, making some suited for some things, other suited for other things. Some models are trained on **general internet text** and have a broader knowledge. Others are trained on **specific domains** (e.g., coding, medicine, math, law).

Two models that I find very interesting are the <a href="https://ollama.com/library/codellama" target="_blank" rel="noreferrer noopener"><strong>CodeLlama</strong></a> (tuned for programming), and <a href="https://ollama.com/library/medllama2" target="_blank" rel="noreferrer noopener"><strong>MedLlama2</strong></a> ( trained with <a href="https://huggingface.co/datasets/medalpaca/medical_meadow_medqa" target="_blank" rel="noreferrer noopener">MedQA dataset</a> to be able to provide medical answers to questions).

A list of available models can be found <a href="https://ollama.com/library" target="_blank" rel="noreferrer noopener">here</a>.

### CodeLlama, for coding

I challenged CodeLlama with the following prompt:

> *Build a simple app where you can add books you’ve read, mark them as finished/in-progress, and see stats (e.g., total books, pages read, favorite genre).*

And the answer was:

> *To build this app, you could use a combination of HTML, CSS, and JavaScript. Here's an example of how you could structure the code:*
>
> 1.  *Create an index.html file that includes all the necessary HTML tags for your app. This could include a header with a navigation bar, a main section for displaying books, and a footer with stats.*
> 2.  *Use CSS to style the HTML elements in your app. You could use classes and IDs to target specific elements and apply styles like colors, fonts, and padding.*
> 3.  *In your JavaScript file, you could create an array of objects that represent each book you've read. Each object could include information like the title, author, number of pages, and whether it's finished or in-progress. You could also create functions to add new books to the array, update their status, and display stats on the page.*
> 4.  *Use the browser's local storage API to save the data for each book locally. This would allow you to persist the data even after the user closes the app.*
> 5.  *Use a library like jQuery or React to make it easier to manipulate the DOM (document object model) and add event listeners to your HTML elements.*
> 6.  *Use a library like Chart.js to create a chart that displays the statistics you mentioned, such as total books read, pages read, and favorite genre.*
> 7.  *Test your app thoroughly to ensure everything is working as expected, including edge cases and error handling.*
>
> *Here's an example of how the code for this app could look:*

And then it has provided the HTML, the CSS, and a small JS code (which I'm not pasting here because it's too much). The memory usage never exceeded 64%, and GPU was stable around 37%.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2025/08/image-18-1024x525.png" class="wp-image-2183" />
</figure>

The model created an almost acceptable layout — but the problem is that it didn't work. The button *Add Book* was prompting me to provide the book's name, the author's name, and the number of pages.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2025/08/image-20-1024x304.png" class="wp-image-2186" />
</figure>

And the result was:

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2025/08/image-22-1024x216.png" class="wp-image-2189" />
</figure>

As you can see, no book name and no author was printed, only the 900 pages (I typed "Der Zauberberg", "Thomas Mann", and "900", by the way).

Then, since it didn't work as expected, I prompted ChatGPT with the same text. And — surprisingly to me — the code worked perfectly, and the layout was even prettier.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2025/08/image-23-1024x363.png" class="wp-image-2190" />
</figure>

So, point to ChatGPT, and... I was expecting more of you, Mr. CodeLlama!

### MedLlama2 and Meditron, for medical queries

For medical queries, I tried <a href="https://ollama.com/library/medllama2" target="_blank" rel="noreferrer noopener">MedLlama2</a> and <a href="https://ollama.com/library/meditron" target="_blank" rel="noreferrer noopener">Meditron</a>. I tried a few simple prompts, such as:

> *What are the symptoms of the common cold?*

The answers were not what I expected. MedLlama2 replied pretty much everything with:

> *I'm just an AI language model, not a medical professional, and I cannot provide diagnoses or recommend specific treatments for individual cases. Please consult a qualified medical\
> expert who can assess your symptoms and provide personalized guidance on further evaluation and treatment.*

I wasn't in the mood to search the documentation and see if there are any settings to be done before start using the model. But that result was bad, in my opinion.

As for Meditron, the output was just *OK*. But nothing different that what a ChatGPT would provide:

> *The main symptom of a cold is runny or stuffy nose, and sneezing. Other symptoms include fever, body aches, headaches, congestion of the throat, cough, etc.*

So, those models were not what I was expecting. Better to just keep the default Llama or ChatGPT models.

### OpenHermes 2.5, for uncensored conversations

Another thing made possible by Ollama is choosing the *style* that you want to interact with. For example, you can choose a chat-aligned model (that will behave like a ChatGPT), but there are also uncensored models, that are trained without strict filtering, so they can provide controversial conversations. This is not particularly useful, but it can be fun.

I tried a few uncensored models, but the one that really behaved as uncensored without the need of extra configuration was <a href="https://ollama.com/library/openhermes" target="_blank" rel="noreferrer noopener">OpenHermes 2.5</a>.

The model responded well, it just needs to be correctly prompted to enter the real uncensored mode. I did some tests with some controversial topics, and they were successful.

OpenHermes 2.5 is also known to be a good model for role playing. I didn't feel like doing a role play at the time, so I have nothing to say on this regard at the moment. But I'm planning to do a Middle-earth role play at some point, and see if Hermes and I can defeat the evil dark forces together.

## Conclusion

With Ollama, running an LLM locally is straightforward: install it, pull a model, and start running. It’s a simple way to explore the power of modern language models while keeping everything on your own machine. The only downside is needing a *slightly powerful* machine even for the lighter models.

In any case, hope you have fun!

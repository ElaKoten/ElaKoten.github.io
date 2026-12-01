**Ela Köten \- Project Note**  
[ElaKoten.github.io](http://ElaKoten.github.io) \- is a personal portfolio website that connects code, sound, and visual art through interactive experiments.

**Interaction Promise**  
Visitors can watch the site gain colour and trace their visit over time, and can explore my work, send ripples, and play with an audio-reactive sand plate. It’s a small digital system that detects human presence and responds to it.

**Premises & Theory**

* **Reciprocity:** The ripples in the hero section answer how fast and how far you move. The strip under the first screen records your movement. In the Contact section, the lines get brighter near your mouse. On the Sand page (an “easter egg” you can access by clicking the “I make the systems that notice you” in the about me section), the sand reacts according to the title and the sound of a song chosen by the visitor. *What is interaction? Are there different types? (*Dubberly, H., Pangaro, P., & Haque, U. 2009\) Explores how responsive systems move beyond simple triggers into dynamic, conversational feedback loops.  
* **Temporality:** The website tracks how long you stay on the page and how many times you return. Over time, the colour warmth increases and a trace of your visit is recorded. This connects to *Slow Technology* (Hallnäs & Redström, 2001), inviting visitors to slow down and spend time with the work instead of rushing through it.  
* **Agency:** Visitors have control over how they experience the site. They can open different folder tabs, turn motion on or off, trigger visual ripples, and enter a hidden standalone experiment (sand.html) where song titles or microphone audio vibrate sand particles. This reflects *Agency Reconsidered* (Wardrip-Fruin et al., 2009), where user actions lead to meaningful system responses.

**Credits:**

* **Fonts:** *Unbounded* and *Schibsted Grotesk* from Google Fonts (OFL licence).  
* **Sand:** The sand section was inspired by @[rivmccall](https://www.instagram.com/rivmccall/) on Instagram, a designer who creates tattoo designs by the shape sand takes to the vibration of music

**Library:**

* Meyda (Sound / Audio Analysis)  
  * Used on the Sand page (sand.html) to extract real-time audio features directly in the browser so the sand particles respond to live music and microphone input.

**AI Note:** 

Claude and Gemini were used for my code structures, and help me fix my problem with “Art” sections pictures not uploading onto the site

**What I Rejected/Changed:** 

At first, AI put the sand plate experiment directly inside the main index.html page. I rejected this because it made the home page feel too crowded and distracts people away from the site's other qualities, so I moved it to its own separate page as a fun easter egg that you can stumble onto accidentally. For the sand section to work, first I tried to use [wavesurfer.js](http://wavesurfer.js) but when it didnt work I switched over to meyda.js.
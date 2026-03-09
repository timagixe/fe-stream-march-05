React 19.2 Activity Component
Frontend Highlights
Frontend Highlights

Follow
6 min read
·
Oct 13, 2025
25

2

The <Activity> component in React 19.2 solves a critical problem: how to hide parts of your UI without losing state. It's like putting components to sleep while keeping their memory intact.

From official documentation:

<Activity> lets you break your app into “activities” that can be controlled and prioritized.

You can use Activity as an alternative to conditionally rendering parts of your app. You can pre-render and keep rendering hidden parts of the app without impacting the performance of anything visible on screen.

You can use Activity to render hidden parts of the app that a user is likely to navigate to next, or to save the state of parts the user navigates away from. This helps make navigations quicker by loading data, css, and images in the background, and allows back navigations to maintain state such as input fields.

What Problem Does Activity Solve? 🪓
Imagine you’re building a music player. When users switch to another tab, you want to pause the music but remember the playback position. Or consider a complex form where users might navigate away but shouldn’t lose their draft.

Traditionally, hiding components meant unmounting them, which destroyed state. <Activity> changes that.

The Core Concept 📋
At its heart, Activity implements a selective unmounting strategy — it unmounts Effects and deprioritizes rendering while preserving both React state and DOM state. This is fundamentally different from both traditional conditional rendering and CSS-based hiding.

Basic Concept 🧩
import { useState, useEffect } from "react";
import { Activity } from "react";

const MusicApp = () => {
const [currentView, setCurrentView] = useState("library");

console.log("MusicApp render - currentView:", currentView);

return (
<>
<nav style={{ marginBottom: 10 }}>
<button onClick={() => setCurrentView("library")}>Library</button>
<button onClick={() => setCurrentView("player")}>Now Playing</button>
</nav>

      <Activity mode={currentView === "library" ? "visible" : "hidden"}>
        <MusicLibrary />
      </Activity>

      <Activity mode={currentView === "player" ? "visible" : "hidden"}>
        <NowPlaying />
      </Activity>
    </>

);
};

const MusicLibrary = () => {
const [search, setSearch] = useState("");
const [favorites, setFavorites] = useState(["Dreamscape", "Ocean Eyes"]);

useEffect(() => {
console.log("MusicLibrary mounted");
return () => console.log("MusicLibrary hidden (cleanup)");
}, []);

const addFavorite = () => {
if (search.trim()) {
setFavorites([...favorites, search]);
setSearch("");
}
};

return (
<div style={{ padding: 10, border: "1px solid #ccc" }}>
<h2>Music Library</h2>
<p>Type a song name to add to favorites:</p>
<input
value={search}
onChange={(e) => setSearch(e.target.value)}
placeholder="Search song..."
/>
<button onClick={addFavorite}>Add</button>

      <ul>
        {favorites.map((song, i) => (
          <li key={i}>{song}</li>
        ))}
      </ul>
    </div>

);
};

const NowPlaying = () => {
const [track, setTrack] = useState("Dreamscape");
const [position, setPosition] = useState(0);
const [isPlaying, setIsPlaying] = useState(false);

useEffect(() => {
console.log("NowPlaying mounted");
return () => console.log("NowPlaying hidden (cleanup)");
}, []);

useEffect(() => {
if (!isPlaying) return;
const interval = setInterval(() => {
setPosition((p) => p + 1);
console.log(`Playing "${track}" - ${position + 1}s`);
}, 1000);

    return () => {
      clearInterval(interval);
      console.log("Paused / hidden — interval cleared");
    };

}, [isPlaying, track, position]);

const onTrackChange = () => {
setTrack("Ocean Eyes");
setPosition(0);
};

return (
<div style={{ padding: 10, border: "1px solid #ccc" }}>
<h2>Now Playing</h2>
<p>
Track: <strong>{track}</strong>
</p>
<p>Position: {position}s</p>
<button onClick={() => setIsPlaying((p) => !p)}>
{isPlaying ? "Pause" : "Play"}
</button>
<button onClick={onTrackChange}>Change Track</button>
</div>
);
};

export default MusicApp;
CodeSandbox

Press enter or click to view image in full size

What’s Happening
In MusicLibrary, you can add new songs to favorites.
→ When you switch away and return, your list stays the same.
In NowPlaying, toggle play/pause or change track.
→ When you go back to the library and return, playback state (paused/playing, current time, track) is preserved.
Open DevTools → Console
→ You’ll see logs like:
MusicLibrary mounted
MusicLibrary hidden (cleanup)
NowPlaying mounted
Paused / hidden — interval cleared
We can animate <Activity/> with css:

// jsx

......

<div className="activity-container">
    <Activity name="library" hidden={currentView !== "library"}>
        <div
            className={`fade ${
              currentView === "library" ? "fade-in" : "fade-out"
            }`}
          >
            <MusicLibrary />
        </div>
    </Activity>
    <Activity name="player" hidden={currentView !== "player"}>
        <div
            className={`fade ${
              currentView === "player" ? "fade-in" : "fade-out"
            }`}
          >
            <NowPlaying />
       </div>
    </Activity>
</div>

......

// css
.activity-container {
position: relative;
}

.fade {
position: absolute;
width: 100%;
transition: opacity 0.5s ease, transform 0.5s ease;
}

.fade-in {
opacity: 1;
transform: translateY(0);
z-index: 2;
}

.fade-out {
opacity: 0;
transform: translateY(20px);
z-index: 1;
pointer-events: none;
}
Example: Interactive Recipe Builder 🧩
Let’s build a recipe app where users can customize ingredients without losing progress when exploring other recipes.

import { useState, useEffect } from "react";
import { Activity } from "react";

const RecipeBuilder = () => {
const [selectedRecipe, setSelectedRecipe] = useState("pasta");
const recipes = ["pasta", "soup", "salad"];

console.log("Active recipe:", selectedRecipe);

return (
<div className="recipe-app">
<div className="recipe-tabs">
{recipes.map((recipe) => (
<button
key={recipe}
onClick={() => setSelectedRecipe(recipe)}
className={selectedRecipe === recipe ? "active" : ""} >
{recipe.toUpperCase()}
</button>
))}
</div>

      <Activity mode={selectedRecipe === "pasta" ? "visible" : "hidden"}>
        <RecipeCustomizer
          name="Creamy Pasta"
          defaultIngredients={["pasta", "cream", "garlic", "parmesan"]}
        />
      </Activity>

      <Activity mode={selectedRecipe === "soup" ? "visible" : "hidden"}>
        <RecipeCustomizer
          name="Tomato Soup"
          defaultIngredients={["tomatoes", "onion", "basil", "stock"]}
        />
      </Activity>

      <Activity mode={selectedRecipe === "salad" ? "visible" : "hidden"}>
        <RecipeCustomizer
          name="Caesar Salad"
          defaultIngredients={["lettuce", "croutons", "caesar dressing"]}
        />
      </Activity>
    </div>

);
};

const RecipeCustomizer = ({ name, defaultIngredients }) => {
const [ingredients, setIngredients] = useState(defaultIngredients);
const [servings, setServings] = useState(2);
const [notes, setNotes] = useState("");

useEffect(() => {
console.log(`${name} mounted with ${ingredients.length} ingredients`);
return () => console.log(`${name} hidden (Activity cleanup)`);
}, []);

const addIngredient = () => {
const newItem = prompt("Add ingredient:");
if (newItem) setIngredients([...ingredients, newItem]);
};

return (
<div className="recipe-card">
<h2>{name}</h2>
<p>Servings: {servings}</p>
<button onClick={addIngredient}>+ Add Ingredient</button>
<textarea
value={notes}
onChange={(e) => setNotes(e.target.value)}
placeholder="Notes..."
/>
<ul>{ingredients.join(", ")}</ul>
</div>
);
};

export default RecipeBuilder;
Internal Architecture Basics 🔍
Three Rendering States
Activity manages components in three distinct internal states:

1. Visible State (mode=”visible”)

Component renders normally at standard priority
All Effects are mounted and running
Updates happen synchronously with other visible content
Included in SSR output
Fully interactive 2. Hidden State (mode=”hidden”)

Component remains in React’s fiber tree (state preserved)
DOM nodes stay in the document (DOM state preserved)
All Effects are unmounted (cleanup functions run)
Updates are deferred to lower priority
Not interactive (hidden from view)
NOT included in SSR output 3. Pre-rendering State (hidden on first mount)

Renders at lower priority than visible content
Only Suspense-enabled data sources are fetched
Effects are not created until becomes visible
Allows preparing UI before user needs it
What happens when mode changes from “visible” to “hidden”?
React marks the Activity fiber as “hidden”
Traverses child fibers and destroys all Effects
Preserves fiber nodes and their state
Marks updates as low priority
Removes from layout calculations
And it quite obvious what now happens, when mode changes from “hidden” to “visible”:
React marks the Activity fiber as “visible”
Re-creates all Effects (runs setup functions)
Restores normal update priority
Re-includes in layout calculations
Quick note on how Activity handles Effects differently from normal mounting/unmounting:

Get Frontend Highlights’s stories in your inbox
Join Medium for free to get updates from this writer.

Enter your email
Subscribe
Traditional Unmounting:

Mount → setState → setState → Unmount
↓ ↓ ↓ ↓
Effect Runs Runs Cleanup
Create + Destroy State
Activity Hidden:

Visible → setState → Hidden → Visible
↓ ↓ ↓ ↓
Effect Runs Cleanup Effect Create
Create ONLY (State intact!)
Key Difference: Activity calls cleanup functions (conceptual unmount) but doesn’t destroy the fiber nodes or state.

But what about memory? 🧠
Activity keeps state in memory, which raises the question: what about memory usage? Activity trades memory for speed. However, memory consumption is increased (~2x), so the React team is considering adding automatic state destruction for the least recently used hidden Activities if too much memory is being consumed:

Identify least recently used hidden Activities
Destroy their state (allow GC)
Keep the fiber structure for fast remounting
Re-fetch data when user returns
Comparison with Similar Patterns
Press enter or click to view image in full size

Future Enhancements 🚀
The React team is exploring additional modes for Activity, including a mode that would keep content visible but unmounted and deprioritized for use cases like modals where background content should be visible but inactive. Another consideration is automatic state destruction based on memory pressure.

Conclusion 🗂
The <Activity> component is one of React's most sophisticated features, involving deep integration with React's rendering pipeline, scheduling system, and effects management.

✅ State preserved
✅ DOM nodes preserved
✅ Effects properly cleaned up
✅ Timers stopped
✅ Subscriptions cancelled
✅ Lower priority rendering
Activity works by:

Leveraging React’s fiber architecture to preserve component trees
Using React’s scheduler to deprioritize hidden content
Managing Effects independently from state/DOM preservation
Integrating with Suspense for intelligent pre-rendering
Optimizing SSR by excluding hidden content from initial HTML
The result is an API that feels simple (mode="visible" or mode="hidden") but hides enormous complexity underneath - making it possible to pause components while keeping their memory alive, something previously impossible in React.

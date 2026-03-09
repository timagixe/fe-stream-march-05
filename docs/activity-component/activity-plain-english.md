Tried React 19’s Activity Component Here’s What I Learned [ With Code Examples ]
Partha Roy
Partha Roy

Follow
5 min read
·
Oct 22, 2025
313

6

Last week, I explored the changelogs of React v19.2, and the update that most intrigued me was the inclusion of this new component, Activity. Took some time out to build a small code snippet in a project to understand its capability and use cases, and oh boy, it’s good!

Here’s my take on this with examples and edge cases

What is the React 19 Activity Component
<Activity> lets you hide and restore the UI and internal state of its children. Official Docs

The Activity component helps in two very important things,

It helps us to hide/show any component from a parent component in a native way. Previously, for this, we would either depend on logical conjunction ( && ) operators or conditional operators or on a conditional style ( display property). [ More on this in the next section ]
When hidden, the re-render responses due to prop changes are deprioritised and any effects are removed.
Why React Needed an Activity Component
Traditionally, in React, for the problem of conditional rendering, we used below solutions

Logical Conjunction
Where a boolean flag will be used in a logical conjunction with a component in order to show/hide that,

...
{ showComponent && <Component/> }
...
Conditional Operators
We will be using conditional operators or conditional returns for similar behaviour,

...
// First way
if(showComponent) return <Component/>;
...
// Second way
return (
<>
{
showComponent ? <Component/> : <></>
}
</>
)
Now with both the solutions, the component gets removed from the component/dom tree, i.e. unmounted, and all states of the component get lost.

Therefore, if our component <Component/> had some internal state, like let's say the value of an input element, then when the component gets hidden using the above options, the value gets lost.

Conditional styles ( display property)
To deal with the above issue, we used to approach the solution in a different way, rather than unmounting the component, we would depend on the stylesheet to hide it in the UI, while the component stays mounted, it's the CSS which does its magic and hides it in the browser/viewport from the users.

...
return (

  <div style={{
    display: showComponent ? 'block' : 'none'
  }}>
    <Component/>
  </div>
)
...
But the problem with this approach is that even though we have managed to hide the element with its state intact, React would still go through all the DOM updates / re-renders for this component, keep listening to events and effects along with other components in the tree. This will result in an exponential performance issue if the number of components like this increases.

The Solution, React’s New Activity Component
The native Activity component by React bridges the gap between the conditional rendering and styling solution.

When we wrap our component with the Activity component gives us the power to hide or show the component using its sole prop mode ( besides the obvious children ) of which the value can be either visible or hidden and when it's visible it acts like React.Fragment component, i.e. just acts as a wrapper, and doesn’t add anything to the document element tree.

Get Partha Roy’s stories in your inbox
Join Medium for free to get updates from this writer.

Enter your email
Subscribe
When the value of mode becomes hidden That's when the magic starts

Press enter or click to view image in full size

Activity can be thought of as a mechanism for rendering “background activity”. Rather than completely discarding content that’s likely to become visible again, you can use Activity to maintain and restore that content’s UI and internal state, while ensuring that your hidden content has no unwanted side effects. Official Docs

Also read, React Suspense and Lazy: Simplified Guide with Code Examples

How it Works
To demonstrate how the new React19 Activity Component fairs with the traditional approaches and the way of using it, I have created a page with different component rendering techniques. This will surely help you to understand how it works.

Press enter or click to view image in full size

I have done this comparative analysis with different previous approaches and witht he Activity component
Here’s the code snippet for a simple counter component being rendered from the App component with the help of the Activity Component and traditional approaches

Full Code with Preview available here https://codesandbox.io/p/devbox/youthful-jang-cdhp5r

Some confusion cleared
Some people were referring to the Activity Component as it's similar tong-show or ng-hide directive of Angular 1 days, which I think is a completely wrong way of describing it.

Let me break it down for you: those directives are used to mark the shown or hidden by removing or adding the .ng-hide CSS class onto the element, nothing else, no additional perf boost/optimisation, similar to our conditional styling solution mentioned in the section before.

Activity Component does way more optimisations in the background,
destroying their Effects,
cleaning up any active subscriptions,
re-renders to the component will happen at a lower priority than the rest of the content.
attaching the effects and restoring the state when the component becomes visible again
Also, the decision behind making the prop mode makes me hopeful, in future, there may be more options for this other than just visible/hidden ! [ Personal Opinion ]

Also, check out, I Tried React’s use() Hook in My Project — Here’s What Blew My Mind

One Interesting point with Activity Component ( Next Tricky Interview Question )
If a text content ( only text content, no HTML element ) is being rendered within the Activity Component, then it won’t get hidden by the Activity component even if we pass the mode prop value “hidden”, as there’s no element to apply the display: none style.

...
return (
<Activity mode="hidden">Hello World</Activity>
)
...
// it doesn't hide the text
Press enter or click to view image in full size

Just a random pic of this stray coming to my place some days for food, it seems like he is wrapped by the Activity component and the flag for being visible for him is ‘isHungry’
That’s all I had to say about the amazing new entry in ReactJS, I really like the value of the Activity component and planning to modify some of the places in my projects to use it and reap the performance benefits.

Check my other articles on JS & React —

21 JavaScript Tricky Interview Questions/Concepts in 2026
Advanced Redux Toolkit APIs: skip, refetch, invalidateCache, tags, retries & More
Make React’s createBrowserRouter Work in Node/Apache/Static Hosts
Share your thoughts, and if this was helpful, don’t forget to clap and forward to friends/colleagues.

ciao!

A message from our Founder
Hey, Sunil here. I wanted to take a moment to thank you for reading until the end and for being a part of this community.

Did you know that our team run these publications as a volunteer effort to over 3.5m monthly readers? We don’t receive any funding, we do this to support the community. ❤️

If you want to show some love, please take a moment to follow me on LinkedIn, TikTok, Instagram. You can also subscribe to our weekly newsletter.

And before you go, don’t forget to clap and follow the writer️!

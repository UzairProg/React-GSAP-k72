Why position: relative Makes the Red Div Appear Above the Fixed Video Div
Key idea: Stacking Contexts and Layering in CSS
position: fixed creates a new stacking context for the video div, placing it on a high layer covering the viewport.

By default, the red div without position: relative is in the root stacking context, so it is layered below the fixed video div.

When you add position: relative to the red div (even without offsets), it creates a new stacking context for itself.

This new stacking context allows the red div to be layered above the fixed element, depending on document order and default stacking rules.

Why does position: relative do this?
Although relative positioning positions the element relative to its own normal place (with no offsets here, so no movement), it also can create a stacking context especially when combined with z-index (even if not explicitly set, browsers may treat it to manage layering).

This stacking context isolates the red div from the root stacking context, making it layer autonomously above fixed elements that share the root stacking context.

2.
The reason your red div does not display with h-full but displays with h-screen comes down to how CSS height inheritance works:

h-full means height: 100% of the parent’s height.

If the parent itself doesn't have a defined height, 100% of undefined means 0 height, so the red div collapses—not visible.

Usually, parents have height defined by content, which doesn't count for h-full.

h-screen means 100% of viewport height (100vh) — this is always defined as the height of visible screen.

3.

## Problem Statement

The vanilla YouTube app's algorithm is too good at recommending videos to users. Users can waste hours of their life, daily, stuck in this soul-destroying loop:  
_Watch video_ -> _Click appealing video on the sidebar recommendations_ -> _Watch video_ -> _..._

Alternatives such as [NoSuggest](https://www.nosuggest.com/) provide an algorithm-free YouTube experience. Users search the videos and channels they want and watch them without any suggestions for further viewing.  
This is an improvement, but the inherent lack of discoverability will inevitably drive a user back to vanilla YouTube once they run out of ideas for their next video to watch.

## Concept

YTPaper provides a middle ground between these two extremes. The user gets recommended videos, allowing them to discover new content, but it is intentionally limited in amount.

The user is shown a few recommendations at a time. From this list, they choose the videos they're interested in to add to a playlist. One of the chosen videos becomes the basis for the next set of recommendations, and so on, until the playlist hits its maximum of 10 videos (by default). _(could also limit by total video length?)_  
The user is then free to watch their constructed playlist. They only get one per day (by default).

It's like reading the morning newspaper. You never know what you're going to get, but there's only so much on the page before you have to wait until tomorrow.
